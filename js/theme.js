/* ==========================================================================
   FILE 7/11 · js/theme.js
   Thẩm Khuynh Hòa (沈倾禾) · Light/Dark Mode, Noir Filter, Gate & Navigation
   ========================================================================== */

(function () {
  "use strict";

  const STORAGE_THEME = "tkh_theme_mode";
  const STORAGE_NOIR = "tkh_noir_mode";
  let initialized = false;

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
      /* Bỏ qua nếu trình duyệt chặn storage ở chế độ ẩn danh */
    }
  }

  /* ------------------------------------------------------------------------
     1. TOAST THÔNG BÁO (PC / ANDROID / IOS)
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
     2. CHẾ ĐỘ SÁNG / TỐI & ĐỒNG BỘ MÀU THANH ĐỊA CHỈ MOBILE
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
      if (gateLabel) gateLabel.textContent = "Tuyết Ban Ngày";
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
          ? "☀ Đã chuyển sang chế độ Tuyết Ban Ngày (Light)"
          : "☾ Đã chuyển sang chế độ Đêm Quốc Mậu (Dark)"
      );
    }
  }

  function toggleTheme() {
    const current = document.documentElement.getAttribute("data-theme") || "dark";
    applyTheme(current === "dark" ? "light" : "dark", true);
  }

  /* ------------------------------------------------------------------------
     3. BỘ LỌC TỬ VỤ NOIR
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
      showToast(isOn ? "✦ Đã bật bộ lọc Tử Vụ Noir" : "✦ Đã tắt bộ lọc Tử Vụ Noir");
    }
  }

  function toggleNoir() {
    const current = document.documentElement.getAttribute("data-noir") || "off";
    applyNoir(current === "on" ? "off" : "on", true);
  }

  /* ------------------------------------------------------------------------
     4. GATE INTRO (MÀN MỞ ĐẦU)
  ------------------------------------------------------------------------ */
  function openGate() {
    const gate = document.getElementById("gate-intro");
    if (!gate) return;
    closeDrawer();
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

    if (jumpSelector) {
      const target = document.querySelector(jumpSelector);
      if (target) {
        window.setTimeout(() => {
          target.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 120);
      }
    }
  }

  /* ------------------------------------------------------------------------
     5. MOBILE DRAWER (ANDROID & IOS)
  ------------------------------------------------------------------------ */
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

  /* ------------------------------------------------------------------------
     6. SCROLLSPY ĐỒNG BỘ THANH TRÊN, DRAWER & BOTTOM NAV MOBILE
  ------------------------------------------------------------------------ */
  function setActiveSectionNav(sectionId) {
    const allItems = document.querySelectorAll(
      ".nav-link[data-section], .drawer-link[data-section], .mb-item[data-section]"
    );
    allItems.forEach((el) => {
      el.classList.toggle("active", el.getAttribute("data-section") === sectionId);
    });
  }

  function setupScrollspy() {
    const sections = document.querySelectorAll("main section[id]");
    if (!sections.length) return;

    if ("IntersectionObserver" in window) {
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
  }

  /* ------------------------------------------------------------------------
     7. TUYẾT CUỐI ĐÔNG BẮC KINH (NHẸ & TIẾT KIỆM PIN MOBILE)
  ------------------------------------------------------------------------ */
  function buildSnowfall() {
    const container = document.getElementById("ambient-snow");
    if (!container) return;
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    container.innerHTML = "";
    const count = window.innerWidth <= 767 ? 14 : 26;
    const frag = document.createDocumentFragment();

    for (let i = 0; i < count; i += 1) {
      const flake = document.createElement("span");
      flake.className = "snowflake";
      const size = (2.2 + Math.random() * 2.8).toFixed(1);
      const x = (Math.random() * 100).toFixed(1);
      const dur = (11 + Math.random() * 11).toFixed(1);
      const delay = (-Math.random() * 14).toFixed(1);
      const drift = (-22 + Math.random() * 44).toFixed(1);
      const alpha = (0.28 + Math.random() * 0.42).toFixed(2);

      flake.style.setProperty("--x", `${x}%`);
      flake.style.setProperty("--size", `${size}px`);
      flake.style.setProperty("--dur", `${dur}s`);
      flake.style.setProperty("--delay", `${delay}s`);
      flake.style.setProperty("--drift", `${drift}px`);
      flake.style.setProperty("--alpha", alpha);
      frag.appendChild(flake);
    }

    container.appendChild(frag);
  }

  /* ------------------------------------------------------------------------
     8. KHỞI TẠO & GẮN SỰ KIỆN
  ------------------------------------------------------------------------ */
  function bindEvents() {
    const themeBtns = ["theme-toggle-btn", "gate-theme-toggle"];
    themeBtns.forEach((id) => {
      const btn = document.getElementById(id);
      if (btn) btn.addEventListener("click", toggleTheme);
    });

    const noirBtns = ["noir-toggle-btn", "gate-noir-toggle"];
    noirBtns.forEach((id) => {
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
        const jump = card.getAttribute("data-jump");
        closeGate(jump);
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
      }
    });
  }

  function init() {
    if (initialized) return;
    initialized = true;

    const savedTheme = safeGet(STORAGE_THEME, "dark");
    const savedNoir = safeGet(STORAGE_NOIR, "off");

    applyTheme(savedTheme, false);
    applyNoir(savedNoir, false);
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