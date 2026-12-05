/* ==========================================================================
   FILE 2/6 (JS) · js/theme.js
   Thẩm Khuynh Hòa (沈倾禾) · Kính Bóng Mờ Căn Hộ, Video Nền, Light/Dark & Gate
   ========================================================================== */

(function () {
  "use strict";

  const STORAGE_THEME = "tkh_theme_mode";
  const STORAGE_NOIR = "tkh_noir_mode";
  let initialized = false;
  let videoMuted = true;

  function safeGet(key, fallback) {
    try {
      const val = window.localStorage.getItem(key);
      return val !== null ? val : fallback;
    } catch (_) {
      return fallback;
    }
  }

  function safeSet(key, value) {
    try {
      window.localStorage.setItem(key, value);
    } catch (_) {
      /* Bỏ qua nếu trình duyệt chặn storage */
    }
  }

  function getMediaConfig() {
    return window.TKH_MEDIA || {
      mainWebsiteUrl: "#",
      mainWebsiteLabel: "Website chính",
      gateVideoUrl: "",
      afterGateVideoUrl: "",
      gatePosterUrl: "",
      afterGatePosterUrl: ""
    };
  }

  /* ------------------------------------------------------------------------
     1. TIÊM STYLE KÍNH BÓNG MỜ CĂN HỘ CAO CẤP (FROSTED GLOSSY GLASS)
  ------------------------------------------------------------------------ */
  function injectLuxuryGlassStyles() {
    if (document.getElementById("tkh-luxury-glass-style")) return;

    const style = document.createElement("style");
    style.id = "tkh-luxury-glass-style";
    style.textContent = `
      /* Nền video / không gian căn hộ cố định phía sau toàn trang */
      .tkh-main-bg-layer,
      .tkh-gate-video-layer {
        position: fixed;
        inset: 0;
        overflow: hidden;
        pointer-events: none;
      }

      .tkh-main-bg-layer {
        z-index: 0;
        background:
          radial-gradient(circle at 78% 20%, rgba(124, 118, 157, 0.24) 0%, transparent 46%),
          radial-gradient(circle at 18% 80%, rgba(82, 74, 119, 0.22) 0%, transparent 48%),
          linear-gradient(160deg, #1b1a24 0%, #131316 100%);
      }

      [data-theme="light"] .tkh-main-bg-layer {
        background:
          radial-gradient(circle at 78% 20%, rgba(193, 192, 211, 0.55) 0%, transparent 48%),
          radial-gradient(circle at 18% 80%, rgba(220, 220, 224, 0.65) 0%, transparent 50%),
          linear-gradient(160deg, #f5f5f7 0%, #e4e4ec 100%);
      }

      .tkh-gate-video-layer {
        position: fixed;
        z-index: 0;
      }

      .tkh-bg-video {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        object-fit: cover;
        transform: scale(1.03);
        filter: blur(4px) brightness(0.84) saturate(0.95);
        transition: filter 420ms ease, opacity 420ms ease;
      }

      [data-theme="light"] .tkh-bg-video {
        filter: blur(4px) brightness(1.04) saturate(0.88);
      }

      body.tkh-cinema-mode .tkh-bg-video {
        filter: blur(0px) brightness(1) saturate(1.02);
        transform: scale(1);
      }

      .tkh-video-scrim {
        position: absolute;
        inset: 0;
        background: linear-gradient(
          180deg,
          rgba(19, 19, 22, 0.36) 0%,
          rgba(19, 19, 22, 0.50) 100%
        );
      }

      [data-theme="light"] .tkh-video-scrim {
        background: linear-gradient(
          180deg,
          rgba(245, 245, 247, 0.34) 0%,
          rgba(245, 245, 247, 0.52) 100%
        );
      }

      /* Cho phép Gate và các Section để lộ lớp video căn hộ qua kính mờ */
      .gate-intro {
        background: transparent !important;
      }

      .section-alt {
        background: rgba(19, 19, 24, 0.24) !important;
        backdrop-filter: blur(6px);
        -webkit-backdrop-filter: blur(6px);
      }

      [data-theme="light"] .section-alt {
        background: rgba(245, 245, 247, 0.26) !important;
      }

      .site-footer {
        background: rgba(19, 19, 24, 0.62) !important;
        backdrop-filter: blur(18px);
        -webkit-backdrop-filter: blur(18px);
      }

      [data-theme="light"] .site-footer {
        background: rgba(245, 245, 247, 0.72) !important;
      }

      /* CHẤT LIỆU KÍNH BÓNG MỜ (GIỐNG ẢNH MẪU CĂN HỘ CAO CẤP) */
      .glass-panel,
      .gate-quote,
      .gate-bento-card,
      .accordion-item,
      .top-navbar {
        background: linear-gradient(
          145deg,
          rgba(38, 36, 48, 0.54) 0%,
          rgba(20, 20, 26, 0.44) 100%
        ) !important;
        border: 1px solid rgba(255, 255, 255, 0.20) !important;
        box-shadow:
          inset 0 1px 0 rgba(255, 255, 255, 0.22),
          inset 0 0 0 1px rgba(255, 255, 255, 0.04),
          0 18px 44px rgba(0, 0, 0, 0.32) !important;
        backdrop-filter: blur(26px) saturate(1.22) !important;
        -webkit-backdrop-filter: blur(26px) saturate(1.22) !important;
      }

      .top-navbar {
        border-top: none !important;
        border-left: none !important;
        border-right: none !important;
        border-radius: 0 !important;
      }

      [data-theme="light"] .glass-panel,
      [data-theme="light"] .gate-quote,
      [data-theme="light"] .gate-bento-card,
      [data-theme="light"] .accordion-item,
      [data-theme="light"] .top-navbar {
        background: linear-gradient(
          145deg,
          rgba(255, 255, 255, 0.64) 0%,
          rgba(240, 240, 246, 0.48) 100%
        ) !important;
        border: 1px solid rgba(255, 255, 255, 0.78) !important;
        box-shadow:
          inset 0 1px 0 rgba(255, 255, 255, 0.90),
          inset 0 0 0 1px rgba(82, 74, 119, 0.06),
          0 16px 38px rgba(47, 43, 73, 0.12) !important;
      }

      /* Thẻ lồng bên trong (kính mờ lớp thứ 2 tinh tế như góc dưới ảnh mẫu) */
      .trait-card,
      .npc-card,
      .voice-card,
      .stage-viewport,
      .stage-tab-btn,
      .sfx-btn,
      .chord-key,
      .pinboard-inspector,
      .meta-item,
      .location-card {
        background: rgba(255, 255, 255, 0.05) !important;
        border: 1px solid rgba(255, 255, 255, 0.14) !important;
        box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.12) !important;
        backdrop-filter: blur(16px);
        -webkit-backdrop-filter: blur(16px);
      }

      [data-theme="light"] .trait-card,
      [data-theme="light"] .npc-card,
      [data-theme="light"] .voice-card,
      [data-theme="light"] .stage-viewport,
      [data-theme="light"] .stage-tab-btn,
      [data-theme="light"] .sfx-btn,
      [data-theme="light"] .chord-key,
      [data-theme="light"] .pinboard-inspector,
      [data-theme="light"] .meta-item,
      [data-theme="light"] .location-card {
        background: rgba(255, 255, 255, 0.48) !important;
        border: 1px solid rgba(255, 255, 255, 0.75) !important;
        box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.85) !important;
      }

      /* Giảm độ gắt chữ, giữ cảm giác căn hộ tĩnh lặng */
      .section-eyebrow,
      .gate-eyebrow {
        letter-spacing: 0.09em;
        font-weight: 500;
        opacity: 0.9;
      }

      .tkh-home-link {
        text-decoration: none;
      }

      /* Chế độ ngắm nền căn hộ (Cinema Frame) */
      body.tkh-cinema-mode main,
      body.tkh-cinema-mode .site-footer,
      body.tkh-cinema-mode .top-navbar,
      body.tkh-cinema-mode .mobile-bottom-nav {
        opacity: 0;
        pointer-events: none;
        transition: opacity 320ms ease;
      }

      .tkh-cinema-exit {
        position: fixed;
        right: max(18px, var(--safe-right));
        bottom: calc(20px + var(--safe-bottom));
        z-index: 90;
        display: none;
        padding: 10px 18px;
        border-radius: 9999px;
        background: rgba(20, 20, 26, 0.72);
        color: #F5F5F7;
        border: 1px solid rgba(255, 255, 255, 0.25);
        backdrop-filter: blur(18px);
        -webkit-backdrop-filter: blur(18px);
        font-size: 0.82rem;
        font-weight: 500;
        box-shadow: 0 12px 28px rgba(0, 0, 0, 0.35);
      }

      body.tkh-cinema-mode .tkh-cinema-exit {
        display: inline-flex;
        align-items: center;
        gap: 6px;
      }

      /* Ẩn các khối kỹ thuật/prompt thừa nếu tồn tại trong HTML cũ */
      .canon-lock-box,
      .age-calc-box,
      .hud-preview-card,
      .class-matrix-box {
        display: none !important;
      }
    `;

    document.head.appendChild(style);
  }

  /* ------------------------------------------------------------------------
     2. GẮN VIDEO NỀN GATE & VIDEO NỀN SAU GATE + NÚT WEBSITE CHÍNH
  ------------------------------------------------------------------------ */
  function createVideoElement(id, url, posterUrl) {
    if (!url) return null;
    const video = document.createElement("video");
    video.id = id;
    video.className = "tkh-bg-video";
    video.src = url;
    if (posterUrl) video.poster = posterUrl;
    video.autoplay = true;
    video.loop = true;
    video.muted = true;
    video.playsInline = true;
    video.setAttribute("muted", "");
    video.setAttribute("autoplay", "");
    video.setAttribute("loop", "");
    video.setAttribute("playsinline", "");
    video.setAttribute("webkit-playsinline", "");
    return video;
  }

  function mountBackgroundVideos() {
    const media = getMediaConfig();

    // 1) Nền sau Gate (cố định phía sau toàn trang)
    if (!document.getElementById("tkh-main-bg-layer")) {
      const mainBg = document.createElement("div");
      mainBg.id = "tkh-main-bg-layer";
      mainBg.className = "tkh-main-bg-layer";
      mainBg.setAttribute("aria-hidden", "true");

      if (media.afterGateVideoUrl) {
        const mainVid = createVideoElement(
          "tkh-main-video",
          media.afterGateVideoUrl,
          media.afterGatePosterUrl
        );
        if (mainVid) mainBg.appendChild(mainVid);
      } else if (media.afterGatePosterUrl) {
        mainBg.style.backgroundImage = `url("${media.afterGatePosterUrl}")`;
        mainBg.style.backgroundSize = "cover";
        mainBg.style.backgroundPosition = "center";
      }

      const mainScrim = document.createElement("div");
      mainScrim.className = "tkh-video-scrim";
      mainBg.appendChild(mainScrim);

      document.body.insertBefore(mainBg, document.body.firstChild);
    }

    // 2) Nền riêng ở Gate Intro
    const gate = document.getElementById("gate-intro");
    if (gate && !gate.querySelector(".tkh-gate-video-layer")) {
      const gateBg = document.createElement("div");
      gateBg.className = "tkh-gate-video-layer";
      gateBg.setAttribute("aria-hidden", "true");

      if (media.gateVideoUrl) {
        const gateVid = createVideoElement(
          "tkh-gate-video",
          media.gateVideoUrl,
          media.gatePosterUrl
        );
        if (gateVid) gateBg.appendChild(gateVid);
      } else if (media.gatePosterUrl) {
        gateBg.style.backgroundImage = `url("${media.gatePosterUrl}")`;
        gateBg.style.backgroundSize = "cover";
        gateBg.style.backgroundPosition = "center";
      }

      const gateScrim = document.createElement("div");
      gateScrim.className = "tkh-video-scrim";
      gateBg.appendChild(gateScrim);

      gate.insertBefore(gateBg, gate.firstChild);
    }
  }

  function updateVideoAudioState() {
    const gateVid = document.getElementById("tkh-gate-video");
    const mainVid = document.getElementById("tkh-main-video");

    [gateVid, mainVid].forEach((vid) => {
      if (!vid) return;
      vid.muted = videoMuted;
      if (!videoMuted) {
        vid.play().catch(() => {});
      }
    });

    const gateVidAudioBtn = document.getElementById("tkh-gate-video-audio-btn");
    if (gateVidAudioBtn) {
      gateVidAudioBtn.querySelector(".btn-icon").textContent = videoMuted ? "🔇" : "🔊";
      gateVidAudioBtn.querySelector(".btn-label").textContent = videoMuted
        ? "Tiếng Video: Tắt"
        : "Tiếng Video: Bật";
    }
  }

  function mountWebsiteAndCinemaButtons() {
    const media = getMediaConfig();
    const homeUrl = media.mainWebsiteUrl || "#";
    const homeLabel = media.mainWebsiteLabel || "Website chính";

    // Nút Website chính & Tiếng Video trên Gate Intro
    const gateTopActions = document.querySelector(".gate-top-actions");
    if (gateTopActions && !document.getElementById("tkh-gate-video-audio-btn")) {
      const vidBtn = document.createElement("button");
      vidBtn.type = "button";
      vidBtn.id = "tkh-gate-video-audio-btn";
      vidBtn.className = "icon-pill-btn";
      vidBtn.innerHTML = `<span class="btn-icon" aria-hidden="true">🔇</span><span class="btn-label">Tiếng Video: Tắt</span>`;
      vidBtn.addEventListener("click", () => {
        videoMuted = !videoMuted;
        updateVideoAudioState();
        showToast(videoMuted ? "🔇 Đã tắt tiếng video nền" : "🔊 Đã bật tiếng video nền");
      });
      gateTopActions.prepend(vidBtn);
    }

    if (gateTopActions && !gateTopActions.querySelector(".tkh-home-link")) {
      const gateHome = document.createElement("a");
      gateHome.href = homeUrl;
      gateHome.className = "icon-pill-btn tkh-home-link";
      gateHome.innerHTML = `<span aria-hidden="true">←</span><span class="btn-label">${homeLabel}</span>`;
      gateTopActions.prepend(gateHome);
    }

    // Nút Website chính trên Top Navbar
    const navLeft = document.querySelector(".nav-left");
    if (navLeft && !navLeft.querySelector(".tkh-home-link")) {
      const navHome = document.createElement("a");
      navHome.href = homeUrl;
      navHome.className = "nav-gate-btn tkh-home-link";
      navHome.title = `Quay về ${homeLabel}`;
      navHome.innerHTML = `<span aria-hidden="true">⊰⊹</span><span class="hide-sm">${homeLabel}</span>`;
      navLeft.prepend(navHome);
    }

    // Nút Khung cảnh (Cinema View) trên Top Navbar
    const navControls = document.querySelector(".nav-controls");
    if (navControls && !document.getElementById("tkh-cinema-btn")) {
      const cinemaBtn = document.createElement("button");
      cinemaBtn.type = "button";
      cinemaBtn.id = "tkh-cinema-btn";
      cinemaBtn.className = "nav-ctrl-btn";
      cinemaBtn.title = "Ẩn thẻ để ngắm nền căn hộ";
      cinemaBtn.innerHTML = `<span aria-hidden="true">⌖</span><span class="ctrl-text hide-md">Khung cảnh</span>`;
      cinemaBtn.addEventListener("click", () => {
        document.body.classList.add("tkh-cinema-mode");
      });
      navControls.insertBefore(cinemaBtn, navControls.firstChild);
    }

    // Nút thoát Khung cảnh
    if (!document.getElementById("tkh-cinema-exit-btn")) {
      const exitBtn = document.createElement("button");
      exitBtn.type = "button";
      exitBtn.id = "tkh-cinema-exit-btn";
      exitBtn.className = "tkh-cinema-exit";
      exitBtn.textContent = "✕ Thoát khung cảnh";
      exitBtn.addEventListener("click", () => {
        document.body.classList.remove("tkh-cinema-mode");
      });
      document.body.appendChild(exitBtn);
    }

    // Nút Website chính trong Mobile Drawer
    const drawerFooter = document.querySelector(".drawer-footer");
    if (drawerFooter && !drawerFooter.querySelector(".tkh-home-link")) {
      const drawerHome = document.createElement("a");
      drawerHome.href = homeUrl;
      drawerHome.className = "btn-primary-glass full-width tkh-home-link";
      drawerHome.style.marginBottom = "10px";
      drawerHome.textContent = `← Quay về ${homeLabel}`;
      drawerFooter.prepend(drawerHome);
    }

    // Nút Website chính ở Footer
    const footerActions = document.querySelector(".footer-actions");
    if (footerActions && !footerActions.querySelector(".tkh-home-link")) {
      const footerHome = document.createElement("a");
      footerHome.href = homeUrl;
      footerHome.className = "pill-btn tkh-home-link";
      footerHome.textContent = `← ${homeLabel}`;
      footerActions.prepend(footerHome);
    }
  }

  /* ------------------------------------------------------------------------
     3. TOAST THÔNG BÁO
  ------------------------------------------------------------------------ */
  function showToast(message) {
    const region = document.getElementById("toast-region");
    if (!region || !message) return;

    while (region.children.length >= 3) {
      region.removeChild(region.firstElementChild);
    }

    const item = document.createElement("div");
    item.className = "toast-item";
    item.textContent = message;
    region.appendChild(item);

    window.setTimeout(() => {
      item.classList.add("is-leaving");
      window.setTimeout(() => {
        if (item.parentNode) item.parentNode.removeChild(item);
      }, 240);
    }, 2400);
  }

  /* ------------------------------------------------------------------------
     4. CHẾ ĐỘ SÁNG / TỐI & ĐỒNG BỘ MÀU THANH TRẠNG THÁI MOBILE
  ------------------------------------------------------------------------ */
  function applyTheme(mode, announce) {
    const targetMode = mode === "light" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", targetMode);
    safeSet(STORAGE_THEME, targetMode);

    const metaTheme = document.getElementById("meta-theme-color");
    if (metaTheme) {
      metaTheme.setAttribute("content", targetMode === "light" ? "#F5F5F7" : "#131316");
    }

    const navIcon = document.getElementById("theme-btn-icon");
    const navText = document.getElementById("theme-btn-text");
    const gateLabel = document.getElementById("gate-theme-label");
    const gateBtn = document.getElementById("gate-theme-toggle");

    if (targetMode === "light") {
      if (navIcon) navIcon.textContent = "☀";
      if (navText) navText.textContent = "Sáng";
      if (gateLabel) gateLabel.textContent = "Sáng · Bắc Kinh";
      if (gateBtn) {
        const iconSpan = gateBtn.querySelector(".btn-icon");
        if (iconSpan) iconSpan.textContent = "☀";
      }
    } else {
      if (navIcon) navIcon.textContent = "☾";
      if (navText) navText.textContent = "Tối";
      if (gateLabel) gateLabel.textContent = "Đêm Quốc Mậu";
      if (gateBtn) {
        const iconSpan = gateBtn.querySelector(".btn-icon");
        if (iconSpan) iconSpan.textContent = "☾";
      }
    }

    if (announce) {
      showToast(
        targetMode === "light"
          ? "☀ Đã chuyển sang kính sáng ban ngày"
          : "☾ Đã chuyển sang kính tối đêm Quốc Mậu"
      );
    }
  }

  function toggleTheme() {
    const current = document.documentElement.getAttribute("data-theme") || "dark";
    applyTheme(current === "dark" ? "light" : "dark", true);
  }

  /* ------------------------------------------------------------------------
     5. BỘ LỌC TỬ VỤ NOIR
  ------------------------------------------------------------------------ */
  function applyNoir(state, announce) {
    const isOn = state === "on";
    document.documentElement.setAttribute("data-noir", isOn ? "on" : "off");
    safeSet(STORAGE_NOIR, isOn ? "on" : "off");

    const navBtn = document.getElementById("noir-toggle-btn");
    const navText = document.getElementById("noir-btn-text");
    const gateLabel = document.getElementById("gate-noir-label");

    if (navBtn) navBtn.setAttribute("aria-pressed", String(isOn));
    if (navText) navText.textContent = isOn ? "Noir: Bật" : "Noir";
    if (gateLabel) gateLabel.textContent = isOn ? "Noir: Bật" : "Noir: Tắt";

    if (announce) {
      showToast(isOn ? "✦ Đã bật tông Tử Vụ Noir" : "✦ Đã tắt tông Tử Vụ Noir");
    }
  }

  function toggleNoir() {
    const current = document.documentElement.getAttribute("data-noir") || "off";
    applyNoir(current === "on" ? "off" : "on", true);
  }

  /* ------------------------------------------------------------------------
     6. GATE INTRO, MOBILE DRAWER & SCROLLSPY
  ------------------------------------------------------------------------ */
  function openGate() {
    const gate = document.getElementById("gate-intro");
    if (!gate) return;
    closeDrawer();
    document.body.classList.remove("tkh-cinema-mode");
    gate.scrollTop = 0;
    gate.classList.remove("is-hidden");
    gate.setAttribute("aria-hidden", "false");
    document.body.classList.add("gate-locked");
  }

  function closeGate(jumpSelector) {
    const gate = document.getElementById("gate-intro");
    if (!gate) return;
    gate.classList.add("is-hidden");
    gate.setAttribute("aria-hidden", "true");
    document.body.classList.remove("gate-locked");

    const mainVid = document.getElementById("tkh-main-video");
    if (mainVid) mainVid.play().catch(() => {});

    if (jumpSelector) {
      const target = document.querySelector(jumpSelector);
      if (target) {
        window.setTimeout(() => {
          target.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 120);
      }
    }
  }

  function openDrawer() {
    const drawer = document.getElementById("mobile-drawer");
    const backdrop = document.getElementById("mobile-drawer-backdrop");
    const menuBtn = document.getElementById("mobile-menu-btn");
    if (!drawer || !backdrop) return;

    backdrop.hidden = false;
    drawer.classList.add("is-open");
    drawer.setAttribute("aria-hidden", "false");
    if (menuBtn) menuBtn.setAttribute("aria-expanded", "true");
    document.body.classList.add("drawer-open");
  }

  function closeDrawer() {
    const drawer = document.getElementById("mobile-drawer");
    const backdrop = document.getElementById("mobile-drawer-backdrop");
    const menuBtn = document.getElementById("mobile-menu-btn");
    if (!drawer || !backdrop) return;

    drawer.classList.remove("is-open");
    drawer.setAttribute("aria-hidden", "true");
    backdrop.hidden = true;
    if (menuBtn) menuBtn.setAttribute("aria-expanded", "false");
    document.body.classList.remove("drawer-open");
  }

  function setActiveSectionNav(sectionId) {
    document
      .querySelectorAll(".nav-link[data-section], .drawer-link[data-section], .mb-item[data-section]")
      .forEach((el) => {
        el.classList.toggle("active", el.getAttribute("data-section") === sectionId);
      });
  }

  function setupScrollspy() {
    const sections = document.querySelectorAll("main section[id]");
    if (!sections.length || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        let topCandidate = null;
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (!topCandidate || entry.intersectionRatio > topCandidate.intersectionRatio) {
              topCandidate = entry;
            }
          }
        });
        if (topCandidate && topCandidate.target.id) {
          setActiveSectionNav(topCandidate.target.id);
        }
      },
      {
        rootMargin: "-22% 0px -58% 0px",
        threshold: [0.05, 0.25, 0.5]
      }
    );

    sections.forEach((sec) => observer.observe(sec));
  }

  function buildSnowfall() {
    const container = document.getElementById("ambient-snow");
    if (!container) return;
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    container.innerHTML = "";
    const count = window.innerWidth <= 767 ? 10 : 18;
    const frag = document.createDocumentFragment();

    for (let i = 0; i < count; i += 1) {
      const flake = document.createElement("span");
      flake.className = "snowflake";
      flake.style.setProperty("--x", `${(Math.random() * 100).toFixed(1)}%`);
      flake.style.setProperty("--size", `${(2 + Math.random() * 2.2).toFixed(1)}px`);
      flake.style.setProperty("--dur", `${(13 + Math.random() * 10).toFixed(1)}s`);
      flake.style.setProperty("--delay", `${(-Math.random() * 14).toFixed(1)}s`);
      flake.style.setProperty("--drift", `${(-18 + Math.random() * 36).toFixed(1)}px`);
      flake.style.setProperty("--alpha", (0.22 + Math.random() * 0.26).toFixed(2));
      frag.appendChild(flake);
    }

    container.appendChild(frag);
  }

  /* ------------------------------------------------------------------------
     7. GẮN SỰ KIỆN & KHỞI TẠO
  ------------------------------------------------------------------------ */
  function bindEvents() {
    ["theme-toggle-btn", "gate-theme-toggle"].forEach((id) => {
      const btn = document.getElementById(id);
      if (btn) btn.addEventListener("click", toggleTheme);
    });

    ["noir-toggle-btn", "gate-noir-toggle"].forEach((id) => {
      const btn = document.getElementById(id);
      if (btn) btn.addEventListener("click", toggleNoir);
    });

    const enterWithAudio = document.getElementById("enter-with-audio");
    if (enterWithAudio) {
      enterWithAudio.addEventListener("click", () => {
        closeGate();
        if (window.TKH_AUDIO && typeof window.TKH_AUDIO.startAmbient === "function") {
          window.TKH_AUDIO.startAmbient();
        }
      });
    }

    const enterMuted = document.getElementById("enter-muted");
    if (enterMuted) {
      enterMuted.addEventListener("click", () => closeGate());
    }

    document.querySelectorAll(".gate-bento-card[data-jump]").forEach((card) => {
      card.addEventListener("click", () => {
        closeGate(card.getAttribute("data-jump"));
      });
    });

    ["reopen-gate-btn", "drawer-reopen-gate", "footer-gate-btn"].forEach((id) => {
      const btn = document.getElementById(id);
      if (btn) btn.addEventListener("click", openGate);
    });

    const menuBtn = document.getElementById("mobile-menu-btn");
    const closeBtn = document.getElementById("mobile-drawer-close");
    const backdrop = document.getElementById("mobile-drawer-backdrop");

    if (menuBtn) menuBtn.addEventListener("click", openDrawer);
    if (closeBtn) closeBtn.addEventListener("click", closeDrawer);
    if (backdrop) backdrop.addEventListener("click", closeDrawer);

    document.querySelectorAll(".drawer-link").forEach((link) => {
      link.addEventListener("click", () => closeDrawer());
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        closeDrawer();
        document.body.classList.remove("tkh-cinema-mode");
      }
    });
  }

  function init() {
    if (initialized) return;
    initialized = true;

    injectLuxuryGlassStyles();
    mountBackgroundVideos();
    mountWebsiteAndCinemaButtons();

    applyTheme(safeGet(STORAGE_THEME, "dark"), false);
    applyNoir(safeGet(STORAGE_NOIR, "off"), false);
    buildSnowfall();
    bindEvents();
    setupScrollspy();
  }

  window.TKH_UI = {
    init,
    showToast,
    openGate,
    closeGate,
    toggleTheme,
    toggleNoir,
    setActiveSectionNav
  };
})();