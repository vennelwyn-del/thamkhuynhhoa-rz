/* ==========================================================================
   FILE 5/6 (JS) · js/profile.js
   Thẩm Khuynh Hòa (沈倾禾) · Trình Tạo Hồ Sơ {{user}} Gọn Nhẹ
   ========================================================================== */

(function () {
  "use strict";

  let currentViewMode = "formatted"; // "formatted" | "raw"
  let initialized = false;
  const DEFAULT_AGE = 22;

  function clampAge(rawAge) {
    let age = parseInt(rawAge, 10);
    if (Number.isNaN(age)) return DEFAULT_AGE;
    if (age < 18) return 18;
    if (age > 25) return 25;
    return age;
  }

  /* ------------------------------------------------------------------------
     1. TINH CHỈNH NHÃN FORM CHO SẠCH CHỮ GIỚI THIỆU
  ------------------------------------------------------------------------ */
  function polishFormLabels() {
    const ageLabel = document.querySelector('label[for="inp-age-text"]');
    if (ageLabel) ageLabel.textContent = "Tuổi (từ 18 đến 25)";

    const openingLabel = document.querySelector("#opening-presets")?.previousElementSibling;
    if (openingLabel && openingLabel.tagName === "LABEL") {
      openingLabel.textContent = "Bối cảnh mở màn";
    }
  }

  /* ------------------------------------------------------------------------
     2. ĐỌC DỮ LIỆU FORM & TẠO BẢN HỒ SƠ
  ------------------------------------------------------------------------ */
  function readFormValues() {
    const getVal = (id, fallback) => {
      const el = document.getElementById(id);
      const val = el ? el.value.trim() : "";
      return val || fallback;
    };

    const ageInput = document.getElementById("inp-age-text");
    const age = clampAge(ageInput ? ageInput.value : DEFAULT_AGE);

    return {
      name: getVal("inp-name", "[Tự động]"),
      age,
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

⊹ ᵎ‎ꫂ᭪݁ᵎ ˚˚ Tuổi (18–25 tuổi): ${data.age} tuổi

⊹ ᵎ‎ꫂ᭪݁ᵎ ˚˚ Giới tính & Vai trò: Nữ · TOP (Niên hạ)

⊹ ᵎ‎ꫂ᭪݁ᵎ ˚˚ Thân phận & Gia thế hiện tại:
   ${data.status}

⊹ ᵎ‎ꫂ᭪݁ᵎ ˚˚ Ngoại hình & Mùi hương đặc trưng:
   • Chiều cao & Vóc dáng: ${data.height}
   • Đường nét gương mặt: ${data.face}
   • Mùi hương cơ thể: ${data.scent}

˚────୨ৎ────ִֶָ

,｡‎ꫂ᭪݁｡ II. TÍNH CÁCH & BỐI CẢNH MỞ MÀN ,,🪽་༘

⊹ ᵎ‎ꫂ᭪݁ᵎ ˚˚ Tính cách hiện tại & Cách đối xử với Khuynh Hòa:
   ${data.personality}

⊹ ᵎ‎ꫂ᭪݁ᵎ ˚˚ Điều giữ trong lòng năm xưa & Lý do muốn tán lại:
   ${data.secret}

⊹ ᵎ‎ꫂ᭪݁ᵎ ˚˚ Bối cảnh mở màn:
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
      bStrong.textContent = "𐙚 HỒ SƠ ĐỊNH DANH HÔN NHÂN — BẮC KINH (GL)";
      const bSub = document.createElement("span");
      bSub.textContent = `{{user}} (${data.age} tuổi · Nữ) × Thẩm Khuynh Hòa (26 tuổi · Nữ)`;
      banner.appendChild(bStrong);
      banner.appendChild(bSub);
      formattedBox.appendChild(banner);

      const sec1 = document.createElement("div");
      sec1.className = "formatted-section";
      const h1 = document.createElement("h4");
      h1.textContent = "I. THÔNG TIN CƠ BẢN";
      sec1.appendChild(h1);

      const rows1 = [
        ["Họ và tên", data.name],
        ["Tuổi", `${data.age} tuổi · Nữ (Niên hạ)`],
        ["Gia thế hiện tại", data.status],
        ["Ngoại hình & Hương", `${data.height} · ${data.face} · ${data.scent}`]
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
      h2.textContent = "II. TÍNH CÁCH & MỞ MÀN";
      sec2.appendChild(h2);

      const rows2 = [
        ["Cách đối xử với Khuynh Hòa", data.personality],
        ["Điều giữ trong lòng", data.secret],
        ["Bối cảnh mở màn", data.opening]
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
     3. SAO CHÉP CLIPBOARD (PC / ANDROID / SAFARI IOS)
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
          ? "📋 Đã sao chép Hồ Sơ {{user}}."
          : "⚠ Trình duyệt chặn sao chép nhanh — hãy chuyển sang tab Văn Bản Thô."
      );
    }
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
    if (numInput) numInput.value = String(DEFAULT_AGE);
    renderProfilePreview();

    if (window.TKH_UI) {
      window.TKH_UI.showToast("↺ Đã đặt lại toàn bộ trường về [Tự động].");
    }
  }

  /* ------------------------------------------------------------------------
     4. GẮN SỰ KIỆN
  ------------------------------------------------------------------------ */
  function bindEvents() {
    const numInput = document.getElementById("inp-age-text");
    if (numInput) {
      numInput.addEventListener("input", renderProfilePreview);
      numInput.addEventListener("blur", (e) => {
        e.target.value = String(clampAge(e.target.value));
        renderProfilePreview();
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
  }

  function init() {
    if (initialized) return;
    initialized = true;
    polishFormLabels();
    renderProfilePreview();
    bindEvents();
  }

  window.TKH_PROFILE = {
    init,
    copyProfileText,
    resetForm
  };
})();