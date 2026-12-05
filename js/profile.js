/* ==========================================================================
   FILE 10/11 · js/profile.js
   Thẩm Khuynh Hòa (沈倾禾) · Khóa Tuổi 18–25, Tạo Hồ Sơ {{user}} & HUD Preview
   ========================================================================== */

(function () {
  "use strict";

  let currentViewMode = "formatted"; // "formatted" | "raw"
  let currentHudTab = "block2"; // "block2" | "block1" | "filter6"
  let initialized = false;

  const DEFAULT_STATE = {
    name: "",
    age: 22,
    status: "",
    height: "",
    face: "",
    scent: "",
    personality: "",
    secret: "",
    opening: ""
  };

  /* ------------------------------------------------------------------------
     1. KHÓA TOÁN HỌC VỀ TUỔI (18–25 TUỔI, KHNH HÒA 26 TUỔI)
  ------------------------------------------------------------------------ */
  function computeAgeMath(rawAge) {
    let userAge = parseInt(rawAge, 10);
    if (Number.isNaN(userAge)) userAge = 22;
    if (userAge < 18) userAge = 18;
    if (userAge > 25) userAge = 25;

    const hoaCurrent = 26;
    const ageDiff = hoaCurrent - userAge; // 1–8 tuổi
    const hoaAtConfession = 26 - (userAge - 18); // Công thức canon
    const yearsApart = userAge - 18;

    const separationText =
      yearsApart === 0
        ? "~6–8 tháng (Từ mùa hè năm ngoái)"
        : `${yearsApart} năm cắt đứt liên lạc`;

    const schoolLogicNote =
      ageDiff >= 4
        ? `Chênh nhau ${ageDiff} tuổi: Khi bạn học cấp 3 (15–18 tuổi), Thẩm Khuynh Hòa lúc đó ${hoaAtConfession - 3}–${hoaAtConfession} tuổi (đã học đại học hoặc đi làm) — tuyệt đối KHÔNG viết nhầm thành hai người mặc đồng phục học chung cấp 3.`
        : `Chênh nhau ${ageDiff} tuổi: Thời điểm bạn vừa tốt nghiệp cấp 3 (18 tuổi), Khuynh Hòa ${hoaAtConfession} tuổi. Mốc từ chối luôn cố định vào kỳ nghỉ hè năm bạn 18 tuổi chuẩn bị vào đại học.`;

    return {
      userAge,
      hoaCurrent,
      ageDiff,
      hoaAtConfession,
      separationText,
      schoolLogicNote
    };
  }

  function renderAgeMath(ageVal) {
    const math = computeAgeMath(ageVal);
    const badge = document.getElementById("user-age-output");
    const grid = document.getElementById("age-math-result");

    if (badge) badge.textContent = String(math.userAge);
    if (!grid) return;

    grid.innerHTML = "";

    const stats = [
      {
        label: "Chênh lệch tuổi hiện tại",
        val: `Nhỏ hơn Khuynh Hòa ${math.ageDiff} tuổi (${math.userAge} vs 26)`
      },
      {
        label: "Tuổi Khuynh Hòa lúc tỏ tình",
        val: `${math.hoaAtConfession} tuổi (lúc bạn 18t tốt nghiệp cấp 3)`
      },
      {
        label: "Thời gian cắt đứt liên lạc",
        val: math.separationText
      }
    ];

    stats.forEach((st) => {
      const card = document.createElement("div");
      card.className = "math-stat-card";

      const lbl = document.createElement("span");
      lbl.className = "math-stat-label";
      lbl.textContent = st.label;

      const val = document.createElement("strong");
      val.className = "math-stat-val";
      val.textContent = st.val;

      card.appendChild(lbl);
      card.appendChild(val);
      grid.appendChild(card);
    });

    const note = document.createElement("div");
    note.className = "math-note-bar";
    note.textContent = math.schoolLogicNote;
    grid.appendChild(note);
  }

  /* ------------------------------------------------------------------------
     2. ĐỌC FORM & DỰNG BẢN HỒ SƠ CHUẨN SYSTEM PROMPT
  ------------------------------------------------------------------------ */
  function readFormValues() {
    const getVal = (id, fallback) => {
      const el = document.getElementById(id);
      const val = el ? el.value.trim() : "";
      return val || fallback;
    };

    const ageSlider = document.getElementById("user-age-slider");
    const ageInput = document.getElementById("inp-age-text");
    const math = computeAgeMath(ageInput?.value || ageSlider?.value || 22);

    return {
      name: getVal("inp-name", "[Tự động]"),
      age: math.userAge,
      math,
      status: getVal("inp-status", "[Tự động]"),
      height: getVal("inp-height", "[Tự động]"),
      face: getVal("inp-face", "[Tự động]"),
      scent: getVal("inp-scent", "[Tự động]"),
      personality: getVal("inp-personality", "[Tự động]"),
      secret: getVal("inp-secret", "[Tự động]"),
      opening: getVal("inp-opening", "[Tự động khớp theo hồ sơ]")
    };
  }

  function buildRawProfileText(data) {
    return `      ‿̩͙⊱༒︎༻♱༺༒︎⊰‿̩͙
║ 𐙚 HỒ SƠ ĐỊNH DANH HÔN NHÂN — BẮC KINH (GL) 𐙚 ║
      ˚────୨ৎ────ִֶָ

,˚˙✧˖° I. THÔNG TIN CỦA {{USER}} 𓂃 ࣪ ִֶָ🪽་༘࿐

⊹ ᵎ‎ꫂ᭪݁ᵎ ˚˚ Họ và tên: ${data.name}

⊹ ᵎ‎ꫂ᭪݁ᵎ ˚˚ Tuổi (18–25 tuổi, nhỏ hơn Khuynh Hòa 26 tuổi): ${data.age} tuổi (Nhỏ hơn ${data.math.ageDiff} tuổi | Khuynh Hòa ${data.math.hoaAtConfession} tuổi vào năm bạn 18 tuổi)

⊹ ᵎ‎ꫂ᭪݁ᵎ ˚˚ Giới tính & Vị trí cố định: Nữ | Mặc định TOP (Công)

⊹ ᵎ‎ꫂ᭪݁ᵎ ˚˚ Thân phận & Gia thế hiện tại (Sau thời gian xa cách):
   ${data.status}

⊹ ᵎ‎ꫂ᭪݁ᵎ ˚˚ Ngoại hình & Mùi hương đặc trưng:
   • Chiều cao & Vóc dáng: ${data.height}
   • Đường nét gương mặt: ${data.face}
   • Mùi hương cơ thể: ${data.scent}

˚────୨ৎ────ִֶָ

,｡‎ꫂ᭪݁｡ II. TÍNH CÁCH HIỆN TẠI & BỐI CẢNH MỞ MÀN ,,🪽་༘

⊹ ᵎ‎ꫂ᭪݁ᵎ ˚˚ Tính cách hiện tại & Cách đối xử với Khuynh Hòa:
   ${data.personality}

⊹ ᵎ‎ꫂ᭪݁ᵎ ˚˚ Lý do thật sự năm xưa từ chối & Lý do hiện tại muốn tán lại (Khuynh Hòa chưa biết):
   ${data.secret}

⊹ ᵎ‎ꫂ᭪݁ᵎ ˚˚ Bối cảnh Mở màn:
   ${data.opening}

      ‿̩͙⊱༒︎༻♱༺༒︎⊰‿̩͙`;
  }

  function renderProfilePreview() {
    const data = readFormValues();
    const formattedBox = document.getElementById("profile-formatted-view");
    const rawBox = document.getElementById("profile-raw-view");

    if (rawBox) {
      rawBox.textContent = buildRawProfileText(data);
    }

    if (formattedBox) {
      formattedBox.innerHTML = "";

      const banner = document.createElement("div");
      banner.className = "formatted-banner";
      const bStrong = document.createElement("strong");
      bStrong.textContent = "║ 𐙚 HỒ SƠ ĐỊNH DANH HÔN NHÂN — BẮC KINH (GL) 𐙚 ║";
      const bSub = document.createElement("span");
      bSub.textContent = `Nữ TOP (${data.age} tuổi) × Thẩm Khuynh Hòa Nữ BOT (26 tuổi) · ${data.math.separationText}`;
      banner.appendChild(bStrong);
      banner.appendChild(bSub);
      formattedBox.appendChild(banner);

      const sec1 = document.createElement("div");
      sec1.className = "formatted-section";
      const h1 = document.createElement("h4");
      h1.textContent = "I. THÔNG TIN CỦA {{USER}}";
      sec1.appendChild(h1);

      const rows1 = [
        ["Họ và tên", data.name],
        ["Tuổi & Vị trí", `${data.age} tuổi · Nữ · TOP (Công)`],
        ["Gia thế hiện tại", data.status],
        ["Ngoại hình & Mùi hương", `${data.height} · ${data.face} · ${data.scent}`]
      ];
      rows1.forEach(([k, v]) => {
        const row = document.createElement("p");
        row.className = "formatted-kv-row";
        const strong = document.createElement("strong");
        strong.textContent = `${k}: `;
        row.appendChild(strong);
        row.appendChild(document.createTextNode(v));
        sec1.appendChild(row);
      });
      formattedBox.appendChild(sec1);

      const sec2 = document.createElement("div");
      sec2.className = "formatted-section";
      const h2 = document.createElement("h4");
      h2.textContent = "II. TÍNH CÁCH & BỐI CẢNH MỞ MÀN";
      sec2.appendChild(h2);

      const rows2 = [
        ["Cách đối xử hiện tại", data.personality],
        ["Bí mật năm xưa & Lý do tán lại", data.secret],
        ["Bối cảnh Mở màn (Turn 1)", data.opening]
      ];
      rows2.forEach(([k, v]) => {
        const row = document.createElement("p");
        row.className = "formatted-kv-row";
        const strong = document.createElement("strong");
        strong.textContent = `${k}: `;
        row.appendChild(strong);
        row.appendChild(document.createTextNode(v));
        sec2.appendChild(row);
      });
      formattedBox.appendChild(sec2);
    }

    syncPreviewTabDisplay();
  }

  function syncPreviewTabDisplay() {
    const formattedBox = document.getElementById("profile-formatted-view");
    const rawBox = document.getElementById("profile-raw-view");
    const tabFormatted = document.getElementById("tab-formatted");
    const tabRaw = document.getElementById("tab-raw");

    const isRaw = currentViewMode === "raw";
    if (formattedBox) formattedBox.hidden = isRaw;
    if (rawBox) rawBox.hidden = !isRaw;

    if (tabFormatted) {
      tabFormatted.classList.toggle("active", !isRaw);
      tabFormatted.setAttribute("aria-selected", String(!isRaw));
    }
    if (tabRaw) {
      tabRaw.classList.toggle("active", isRaw);
      tabRaw.setAttribute("aria-selected", String(isRaw));
    }
  }

  /* ------------------------------------------------------------------------
     3. SAO CHÉP CLIPBOARD CHUẨN PC / ANDROID / SAFARI IOS
  ------------------------------------------------------------------------ */
  async function copyProfileText() {
    const data = readFormValues();
    const text = buildRawProfileText(data);

    let success = false;
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(text);
        success = true;
      } catch (_) {
        success = false;
      }
    }

    if (!success) {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "fixed";
      textarea.style.top = "-9999px";
      textarea.style.left = "-9999px";
      document.body.appendChild(textarea);
      textarea.focus();
      textarea.select();
      try {
        success = document.execCommand("copy");
      } catch (_) {
        success = false;
      }
      document.body.removeChild(textarea);
    }

    if (window.TKH_UI) {
      window.TKH_UI.showToast(
        success
          ? "📋 Đã sao chép Hồ Sơ {{user}}! Dán trực tiếp vào khung chat để bắt đầu Turn 1."
          : "⚠ Trình duyệt chặn tự động copy — hãy chuyển sang tab Văn Bản Thô để tự bôi đen."
      );
    }
  }

  /* ------------------------------------------------------------------------
     4. XEM TRƯỚC HỆ THỐNG HUD (BLOCK 2 / BLOCK 1 / BỘ LỌC 6 ĐIỂM)
  ------------------------------------------------------------------------ */
  function renderHudPreview() {
    const viewport = document.getElementById("hud-preview-viewport");
    const hudData = window.TKH_DATA && window.TKH_DATA.hudPreviews;
    if (!viewport || !hudData) return;

    viewport.innerHTML = "";

    if (currentHudTab === "filter6") {
      const list = document.createElement("div");
      list.className = "filter6-list panel-enter";

      hudData.filter6.forEach((item) => {
        const card = document.createElement("div");
        card.className = "filter6-item";

        const num = document.createElement("span");
        num.className = "filter6-num";
        num.textContent = item.num;

        const body = document.createElement("div");
        const strong = document.createElement("strong");
        strong.style.display = "block";
        strong.style.color = "var(--text-primary)";
        strong.textContent = item.title;

        const desc = document.createElement("span");
        desc.textContent = item.detail;

        body.appendChild(strong);
        body.appendChild(desc);
        card.appendChild(num);
        card.appendChild(body);
        list.appendChild(card);
      });

      viewport.appendChild(list);
      return;
    }

    const block = currentHudTab === "block1" ? hudData.block1 : hudData.block2;
    if (!block) return;

    const details = document.createElement("details");
    details.className = "hud-details-block panel-enter";
    details.open = true; // Mở sẵn trong khung minh họa để người dùng xem nhanh cấu trúc

    const summary = document.createElement("summary");
    summary.className = "hud-details-summary";
    summary.textContent = block.summary;

    const body = document.createElement("div");
    body.className = "hud-details-body";

    const heading = document.createElement("div");
    heading.className = "hud-block-heading";
    heading.textContent = block.heading;
    body.appendChild(heading);

    block.sections.forEach((sec) => {
      const subH = document.createElement("div");
      subH.className = "hud-sub-heading";
      subH.textContent = sec.title;
      body.appendChild(subH);

      const ul = document.createElement("ul");
      ul.className = "hud-bullet-list";

      sec.items.forEach((it) => {
        const li = document.createElement("li");
        const kSpan = document.createElement("strong");
        kSpan.textContent = `⊹ ${it.k} `;
        li.appendChild(kSpan);
        li.appendChild(document.createTextNode(it.v));
        ul.appendChild(li);
      });

      body.appendChild(ul);
    });

    details.appendChild(summary);
    details.appendChild(body);
    viewport.appendChild(details);
  }

  /* ------------------------------------------------------------------------
     5. ĐỒNG BỘ TUỔI & GẮN SỰ KIỆN
  ------------------------------------------------------------------------ */
  function syncAgeControls(rawVal) {
    const math = computeAgeMath(rawVal);
    const slider = document.getElementById("user-age-slider");
    const numInput = document.getElementById("inp-age-text");

    if (slider) slider.value = String(math.userAge);
    if (numInput && document.activeElement !== numInput) {
      numInput.value = String(math.userAge);
    }

    renderAgeMath(math.userAge);
    renderProfilePreview();
  }

  function resetForm() {
    const ids = [
      "inp-name",
      "inp-status",
      "inp-height",
      "inp-face",
      "inp-scent",
      "inp-personality",
      "inp-secret",
      "inp-opening"
    ];
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.value = "";
    });

    document.querySelectorAll(".chip-btn.is-selected").forEach((chip) => {
      chip.classList.remove("is-selected");
    });

    const numInput = document.getElementById("inp-age-text");
    if (numInput) numInput.value = String(DEFAULT_STATE.age);
    syncAgeControls(DEFAULT_STATE.age);

    if (window.TKH_UI) {
      window.TKH_UI.showToast("↺ Đã đặt lại toàn bộ trường hồ sơ về [Tự động].");
    }
  }

  function bindEvents() {
    const slider = document.getElementById("user-age-slider");
    const numInput = document.getElementById("inp-age-text");

    if (slider) {
      slider.addEventListener("input", (e) => {
        if (numInput) numInput.value = e.target.value;
        syncAgeControls(e.target.value);
      });
    }

    if (numInput) {
      numInput.addEventListener("input", (e) => {
        const val = parseInt(e.target.value, 10);
        if (!Number.isNaN(val) && val >= 18 && val <= 25) {
          syncAgeControls(val);
        }
      });
      numInput.addEventListener("blur", (e) => {
        const math = computeAgeMath(e.target.value);
        e.target.value = String(math.userAge);
        syncAgeControls(math.userAge);
      });
    }

    const inputIds = [
      "inp-name",
      "inp-status",
      "inp-height",
      "inp-face",
      "inp-scent",
      "inp-personality",
      "inp-secret",
      "inp-opening"
    ];
    inputIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.addEventListener("input", renderProfilePreview);
    });

    document.querySelectorAll(".chip-btn[data-target]").forEach((chip) => {
      chip.addEventListener("click", () => {
        const targetId = chip.getAttribute("data-target");
        const val = chip.getAttribute("data-val") || "";
        const targetEl = document.getElementById(targetId);

        if (chip.parentElement) {
          chip.parentElement.querySelectorAll(".chip-btn").forEach((sibling) => {
            sibling.classList.toggle("is-selected", sibling === chip);
          });
        }

        if (targetEl) {
          targetEl.value = val;
          renderProfilePreview();
        }
      });
    });

    const tabFormatted = document.getElementById("tab-formatted");
    const tabRaw = document.getElementById("tab-raw");

    if (tabFormatted) {
      tabFormatted.addEventListener("click", () => {
        currentViewMode = "formatted";
        syncPreviewTabDisplay();
      });
    }

    if (tabRaw) {
      tabRaw.addEventListener("click", () => {
        currentViewMode = "raw";
        syncPreviewTabDisplay();
      });
    }

    const copyBtn = document.getElementById("copy-profile-btn");
    const resetBtn = document.getElementById("reset-profile-btn");
    if (copyBtn) copyBtn.addEventListener("click", copyProfileText);
    if (resetBtn) resetBtn.addEventListener("click", resetForm);

    document.querySelectorAll("#hud-tabs .pill-btn[data-hud]").forEach((btn) => {
      btn.addEventListener("click", () => {
        currentHudTab = btn.getAttribute("data-hud") || "block2";
        document.querySelectorAll("#hud-tabs .pill-btn").forEach((b) => {
          b.classList.toggle("active", b === btn);
        });
        renderHudPreview();
      });
    });
  }

  function init() {
    if (initialized) return;
    initialized = true;
    syncAgeControls(DEFAULT_STATE.age);
    renderHudPreview();
    bindEvents();
  }

  window.TKH_PROFILE = {
    init,
    copyProfileText,
    resetForm
  };
})();