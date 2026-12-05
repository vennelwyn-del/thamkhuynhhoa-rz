/* ==========================================================================
   FILE 8/11 · js/audio.js
   Thẩm Khuynh Hòa (沈倾禾) · Web Audio API Lounge Quốc Mậu & Soundboard
   ========================================================================== */

(function () {
  "use strict";

  let audioCtx = null;
  let masterGain = null;
  let noiseBuffer = null;

  let isAmbientPlaying = false;
  let ambientTimer = null;
  let ambientWindGain = null;
  let ambientWindSrc = null;
  let chordStep = 0;
  let masterVolume = 0.48;
  let pulseTimer = null;
  let initialized = false;

  const LOUNGE_PROGRESSION = [
    { name: "Dm9", notes: [293.66, 349.23, 440.0, 523.25, 659.25] },
    { name: "G13", notes: [246.94, 349.23, 440.0, 493.88, 659.25] },
    { name: "Cmaj9", notes: [261.63, 329.63, 392.0, 493.88, 587.33] },
    { name: "Am9", notes: [220.0, 261.63, 329.63, 392.0, 493.88] }
  ];

  /* ------------------------------------------------------------------------
     1. KHỞI TẠO AUDIO CONTEXT AN TOÀN CHO PC / ANDROID / SAFARI IOS
  ------------------------------------------------------------------------ */
  function ensureContext() {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) {
      if (window.TKH_UI) {
        window.TKH_UI.showToast("Trình duyệt hiện tại không hỗ trợ Web Audio API.");
      }
      return null;
    }

    if (!audioCtx) {
      audioCtx = new AudioContextClass();
      masterGain = audioCtx.createGain();
      masterGain.gain.value = masterVolume * 0.55;
      masterGain.connect(audioCtx.destination);
      noiseBuffer = createSoftNoiseBuffer(audioCtx);
    }

    if (audioCtx.state === "suspended") {
      audioCtx.resume().catch(() => {});
    }

    return audioCtx;
  }

  function createSoftNoiseBuffer(ctx) {
    const length = ctx.sampleRate * 3;
    const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    let b0 = 0;
    let b1 = 0;
    let b2 = 0;

    for (let i = 0; i < length; i += 1) {
      const white = Math.random() * 2 - 1;
      b0 = 0.99765 * b0 + white * 0.099046;
      b1 = 0.96300 * b1 + white * 0.2965164;
      b2 = 0.57000 * b2 + white * 1.0526913;
      data[i] = (b0 + b1 + b2 + white * 0.1848) * 0.14;
    }

    return buffer;
  }

  /* ------------------------------------------------------------------------
     2. CẬP NHẬT GIAO DIỆN TRẠNG THÁI SOUNDBOARD & NAVBAR
  ------------------------------------------------------------------------ */
  function updateAudioUI(playing, statusMessage) {
    const miniBtn = document.getElementById("mini-audio-toggle");
    const miniIcon = document.getElementById("mini-audio-icon");
    const miniText = document.getElementById("mini-audio-text");

    const sbBtn = document.getElementById("sb-master-toggle");
    const sbIcon = document.getElementById("sb-master-icon");
    const sbLabel = document.getElementById("sb-master-label");
    const sbPanel = document.querySelector(".soundboard-panel");
    const vizStatus = document.getElementById("viz-status-text");

    if (miniBtn) miniBtn.setAttribute("aria-pressed", String(playing));
    if (miniIcon) miniIcon.textContent = playing ? "⏸" : "▶";
    if (miniText) miniText.textContent = playing ? "Đang phát" : "Lounge";

    if (sbBtn) sbBtn.setAttribute("aria-pressed", String(playing));
    if (sbIcon) sbIcon.textContent = playing ? "⏸" : "▶";
    if (sbLabel) sbLabel.textContent = playing ? "Tạm Dừng Nền" : "Bật Nhạc Nền";
    if (sbPanel) sbPanel.classList.toggle("is-playing", playing);

    if (vizStatus && statusMessage) {
      vizStatus.textContent = statusMessage;
    }
  }

  function pulseVisualizerOnce(label, durationMs) {
    const sbPanel = document.querySelector(".soundboard-panel");
    const vizStatus = document.getElementById("viz-status-text");
    if (vizStatus && label) vizStatus.textContent = label;
    if (!sbPanel || isAmbientPlaying) return;

    sbPanel.classList.add("is-playing");
    if (pulseTimer) window.clearTimeout(pulseTimer);
    pulseTimer = window.setTimeout(() => {
      if (!isAmbientPlaying) {
        sbPanel.classList.remove("is-playing");
        if (vizStatus) {
          vizStatus.textContent = "Sẵn sàng · Chạm nút bên dưới để kích hoạt âm thanh";
        }
      }
    }, durationMs || 1400);
  }

  /* ------------------------------------------------------------------------
     3. CÁC BỘ TỔNG HỢP ÂM SẮC CHI TIẾT
  ------------------------------------------------------------------------ */
  function playPadChord(notes, durationSec, gainAmount) {
    const ctx = ensureContext();
    if (!ctx || !masterGain) return;

    const now = ctx.currentTime;
    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(1150, now);
    filter.Q.value = 0.7;

    const chordGain = ctx.createGain();
    chordGain.gain.setValueAtTime(0.0001, now);
    chordGain.gain.linearRampToValueAtTime(gainAmount || 0.16, now + 0.32);
    chordGain.gain.exponentialRampToValueAtTime(0.0008, now + durationSec);

    filter.connect(chordGain);
    chordGain.connect(masterGain);

    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      osc.type = idx % 2 === 0 ? "sine" : "triangle";
      osc.frequency.setValueAtTime(freq, now);
      osc.detune.setValueAtTime((idx - 2) * 3.5, now);

      const noteGain = ctx.createGain();
      noteGain.gain.value = 1 / notes.length;

      osc.connect(noteGain);
      noteGain.connect(filter);
      osc.start(now);
      osc.stop(now + durationSec + 0.05);
    });
  }

  function playIceClink() {
    const ctx = ensureContext();
    if (!ctx || !masterGain) return;

    const triggerHit = (offset, scale) => {
      const t = ctx.currentTime + offset;
      const partials = [2140, 3260, 4590, 5810];

      partials.forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = i === 0 ? "sine" : "triangle";
        osc.frequency.setValueAtTime(freq * scale, t);

        const amp = (0.14 / (i + 1)) * scale;
        g.gain.setValueAtTime(0.0001, t);
        g.gain.linearRampToValueAtTime(amp, t + 0.004);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 0.42 - i * 0.06);

        osc.connect(g);
        g.connect(masterGain);
        osc.start(t);
        osc.stop(t + 0.48);
      });
    };

    triggerHit(0, 1);
    triggerHit(0.085, 0.72);
    pulseVisualizerOnce("🍸 Đá lạnh chạm nhẹ thành ly thủy tinh Quốc Mậu", 1200);
  }

  function playVoiceChime() {
    const ctx = ensureContext();
    if (!ctx || !masterGain) return;
    const now = ctx.currentTime;
    const notes = [880, 1174.66];

    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now + i * 0.05);

      g.gain.setValueAtTime(0.0001, now + i * 0.05);
      g.gain.linearRampToValueAtTime(0.06, now + i * 0.05 + 0.01);
      g.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.05 + 0.35);

      osc.connect(g);
      g.connect(masterGain);
      osc.start(now + i * 0.05);
      osc.stop(now + i * 0.05 + 0.38);
    });
  }

  function playSnowWindBurst() {
    const ctx = ensureContext();
    if (!ctx || !masterGain || !noiseBuffer) return;

    const now = ctx.currentTime;
    const src = ctx.createBufferSource();
    src.buffer = noiseBuffer;
    src.loop = true;

    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(420, now);
    filter.frequency.linearRampToValueAtTime(760, now + 1.8);
    filter.frequency.linearRampToValueAtTime(340, now + 4.2);
    filter.Q.value = 1.9;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.28, now + 1.1);
    gain.gain.exponentialRampToValueAtTime(0.0005, now + 4.3);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(masterGain);
    src.start(now);
    src.stop(now + 4.4);

    pulseVisualizerOnce("❄ Gió tuyết cuối đông lướt qua cửa kính tầng cao", 4200);
  }

  function playWarmRoomHum() {
    const ctx = ensureContext();
    if (!ctx || !masterGain || !noiseBuffer) return;

    const now = ctx.currentTime;
    const src = ctx.createBufferSource();
    src.buffer = noiseBuffer;
    src.loop = true;

    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(220, now);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.32, now + 0.7);
    gain.gain.exponentialRampToValueAtTime(0.0005, now + 3.9);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(masterGain);
    src.start(now);
    src.stop(now + 4.0);

    pulseVisualizerOnce("🕯 Tiếng sưởi sàn & nước nóng trong căn hộ kín gió", 3800);
  }

  function playChordByRoot(rootFreq, label) {
    const notes = [
      rootFreq,
      rootFreq * 1.1892,
      rootFreq * 1.4983,
      rootFreq * 1.7818,
      rootFreq * 2.2449
    ];
    playPadChord(notes, 2.5, 0.24);
    pulseVisualizerOnce(`🎹 Hợp âm Lounge: ${label || "Đêm Quốc Mậu"}`, 2200);
  }

  /* ------------------------------------------------------------------------
     4. NHẠC NỀN LOUNGE LIÊN TỤC (AMBIENT LOOP)
  ------------------------------------------------------------------------ */
  function startAmbient() {
    const ctx = ensureContext();
    if (!ctx || !masterGain) return;
    if (isAmbientPlaying) return;

    isAmbientPlaying = true;
    chordStep = 0;

    // Lớp gió tuyết rất khẽ làm nền
    if (noiseBuffer) {
      const now = ctx.currentTime;
      ambientWindSrc = ctx.createBufferSource();
      ambientWindSrc.buffer = noiseBuffer;
      ambientWindSrc.loop = true;

      const windFilter = ctx.createBiquadFilter();
      windFilter.type = "lowpass";
      windFilter.frequency.setValueAtTime(340, now);

      ambientWindGain = ctx.createGain();
      ambientWindGain.gain.setValueAtTime(0.0001, now);
      ambientWindGain.gain.linearRampToValueAtTime(0.08, now + 1.2);

      ambientWindSrc.connect(windFilter);
      windFilter.connect(ambientWindGain);
      ambientWindGain.connect(masterGain);
      ambientWindSrc.start(now);
    }

    const playStep = () => {
      if (!isAmbientPlaying) return;
      const chord = LOUNGE_PROGRESSION[chordStep % LOUNGE_PROGRESSION.length];
      playPadChord(chord.notes, 3.6, 0.16);
      updateAudioUI(true, `Đang phát · Hợp âm ${chord.name} · Lounge Quốc Mậu`);
      chordStep += 1;
    };

    playStep();
    ambientTimer = window.setInterval(playStep, 3400);
  }

  function stopAmbient() {
    isAmbientPlaying = false;
    if (ambientTimer) {
      window.clearInterval(ambientTimer);
      ambientTimer = null;
    }

    if (ambientWindSrc && audioCtx) {
      try {
        ambientWindSrc.stop();
        ambientWindSrc.disconnect();
      } catch (_) {
        /* Đã dừng */
      }
    }
    ambientWindSrc = null;
    ambientWindGain = null;

    updateAudioUI(false, "Đã tạm dừng · Chạm nút để bật lại không gian Lounge");
  }

  function toggleAmbient() {
    if (isAmbientPlaying) {
      stopAmbient();
    } else {
      startAmbient();
    }
  }

  /* ------------------------------------------------------------------------
     5. GẮN SỰ KIỆN CHO NÚT BẤM, SLIDER & PHÍM HỢP ÂM
  ------------------------------------------------------------------------ */
  function bindEvents() {
    const miniToggle = document.getElementById("mini-audio-toggle");
    const sbToggle = document.getElementById("sb-master-toggle");

    if (miniToggle) miniToggle.addEventListener("click", toggleAmbient);
    if (sbToggle) sbToggle.addEventListener("click", toggleAmbient);

    const slider = document.getElementById("audio-volume-slider");
    const valText = document.getElementById("audio-volume-val");
    if (slider) {
      slider.addEventListener("input", (event) => {
        const pct = Number(event.target.value) || 0;
        masterVolume = pct / 100;
        if (valText) valText.textContent = `${pct}%`;
        if (masterGain && audioCtx) {
          masterGain.gain.setTargetAtTime(masterVolume * 0.55, audioCtx.currentTime, 0.04);
        }
      });
    }

    document.querySelectorAll(".sfx-btn[data-sfx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const type = btn.getAttribute("data-sfx");
        btn.classList.add("is-active");
        window.setTimeout(() => btn.classList.remove("is-active"), 500);

        if (type === "snowWind") playSnowWindBurst();
        else if (type === "iceClink") playIceClink();
        else if (type === "warmRoom") playWarmRoomHum();
        else if (type === "loungeChord") {
          const chord = LOUNGE_PROGRESSION[chordStep % LOUNGE_PROGRESSION.length];
          chordStep += 1;
          playPadChord(chord.notes, 3.2, 0.22);
          pulseVisualizerOnce(`🎹 Hợp âm đêm muộn: ${chord.name}`, 2800);
        }
      });
    });

    document.querySelectorAll(".chord-key[data-note]").forEach((keyBtn) => {
      keyBtn.addEventListener("click", () => {
        const freq = parseFloat(keyBtn.getAttribute("data-note")) || 293.66;
        const chordName = keyBtn.querySelector("strong")?.textContent || "Lounge";
        keyBtn.classList.add("is-pressed");
        window.setTimeout(() => keyBtn.classList.remove("is-pressed"), 240);
        playChordByRoot(freq, chordName);
      });
    });
  }

  function init() {
    if (initialized) return;
    initialized = true;
    bindEvents();
    updateAudioUI(false, "Sẵn sàng · Chạm nút bên dưới để kích hoạt âm thanh");
  }

  window.TKH_AUDIO = {
    init,
    startAmbient,
    stopAmbient,
    toggleAmbient,
    playIceClink,
    playVoiceChime,
    playChordByRoot
  };
})();