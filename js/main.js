
/* =========================================================
   LOGIC CHÍNH: THEME DARK/LIGHT, GATE, RENDER DỮ LIỆU, MODAL
   ========================================================= */

(function () {
  const config = window.SITE_CONFIG;
  if (!config) return;

  // 1. TOAST HELPER
  const toastEl = document.getElementById("toast");
  let toastTimer = null;
  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 3000);
  }
  window.SHOW_TOAST = showToast;

  // 2. THEME DARK / LIGHT TOGGLE
  const htmlEl = document.documentElement;
  const savedTheme = localStorage.getItem("tkh-theme");
  if (savedTheme === "light" || savedTheme === "dark") {
    htmlEl.setAttribute("data-theme", savedTheme);
  }

  function toggleTheme() {
    const current = htmlEl.getAttribute("data-theme") || "dark";
    const next = current === "dark" ? "light" : "dark";
    htmlEl.setAttribute("data-theme", next);
    localStorage.setItem("tkh-theme", next);
    showToast(next === "dark" ? "Chế độ Đêm Tuyết Hậu Hải" : "Chế độ Bạch Trà Ban Mai");
  }

  const themeBtn = document.getElementById("theme-toggle-btn");
  const gateThemeBtn = document.getElementById("gate-theme-toggle");
  if (themeBtn) themeBtn.addEventListener("click", toggleTheme);
  if (gateThemeBtn) gateThemeBtn.addEventListener("click", toggleTheme);

  // 3. BACKGROUND VIDEO SETUP
  const bgVideo = document.getElementById("bg-video");
  if (bgVideo && config.media && config.media.bgVideoUrl) {
    bgVideo.src = config.media.bgVideoUrl;
    bgVideo.addEventListener("canplay", () => {
      bgVideo.classList.add("is-ready");
    });
    bgVideo.addEventListener("error", () => {
      bgVideo.classList.remove("is-ready");
    });
  }

  // Làm dịu nền video để tăng độ rõ chữ
  const dimBtn = document.getElementById("toggle-video-dim-btn");
  let extraDim = false;
  if (dimBtn) {
    dimBtn.addEventListener("click", () => {
      extraDim = !extraDim;
      document.documentElement.style.setProperty("--video-dim", extraDim ? "0.68" : "0.42");
      dimBtn.classList.toggle("is-active", extraDim);
      showToast(extraDim ? "Đã tăng độ mờ bảo vệ chữ trên video" : "Đã khôi phục độ sáng video nền");
    });
  }

  const snowBtn = document.getElementById("toggle-snow-btn");
  if (snowBtn && window.WINTER_EFFECTS) {
    snowBtn.classList.add("is-active");
    snowBtn.addEventListener("click", () => {
      const enabled = window.WINTER_EFFECTS.toggleSnow();
      snowBtn.classList.toggle("is-active", enabled);
      showToast(enabled ? "Đã bật hiệu ứng tuyết rơi" : "Đã tạm dừng tuyết rơi");
    });
  }

  // 4. ĐỒNG HỒ BẮC KINH (UTC+8)
  const clockEl = document.getElementById("beijing-clock");
  function updateBeijingClock() {
    if (!clockEl) return;
    try {
      const now = new Date();
      const timeText = new Intl.DateTimeFormat("vi-VN", {
        timeZone: "Asia/Shanghai",
        hour: "2-digit",
        minute: "2-digit"
      }).format(now);
      clockEl.textContent = `Bắc Kinh ${timeText}`;
    } catch {
      clockEl.textContent = "Bắc Kinh · Mùa Đông";
    }
  }
  updateBeijingClock();
  setInterval(updateBeijingClock, 30000);

  // 5. GATE SCREEN TRANSITION
  const gateScreen = document.getElementById("gate-screen");
  const mainApp = document.getElementById("main-app");
  const enterBtn = document.getElementById("enter-site-btn");
  const enterMusicBtn = document.getElementById("enter-with-music-btn");

  const gateEyebrow = document.getElementById("gate-eyebrow");
  const gatePoem = document.getElementById("gate-poem");
  if (gateEyebrow) gateEyebrow.textContent = config.gate.eyebrow;
  if (gatePoem) gatePoem.textContent = config.gate.poem;

  function openMainApp(startMusic = false) {
    if (!gateScreen || !mainApp) return;
    gateScreen.classList.add("is-leaving");
    document.body.classList.remove("is-gated");

    setTimeout(() => {
      gateScreen.hidden = true;
      mainApp.hidden = false;
      mainApp.classList.add("is-entering");
      if (window.WINTER_EFFECTS) {
        window.WINTER_EFFECTS.refreshReveals();
      }
      if (startMusic && window.WINTER_RADIO) {
        window.WINTER_RADIO.playFromGate();
      }
    }, 620);
  }

  if (enterBtn) enterBtn.addEventListener("click", () => openMainApp(false));
  if (enterMusicBtn) enterMusicBtn.addEventListener("click", () => openMainApp(true));

  // 6. GÁN TOÀN BỘ LINK BÁO ỨNG & GOOGLE AI STUDIO
  const baoUngAnchors = [
    "gate-bao-ung-link",
    "nav-bao-ung-link",
    "connect-baoung-link",
    "footer-baoung-link"
  ];
  baoUngAnchors.forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.href = config.links.mainWebsiteBaoUng;
  });

  const aiAnchors = ["hero-ai-btn", "connect-ai-link", "footer-ai-link"];
  aiAnchors.forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.href = config.links.aiStudioChatbot;
  });

  // 7. IMAGE FALLBACK HELPER
  function bindImageWithFallback(imgEl, containerEl, src, onValidClick) {
    if (!imgEl || !containerEl) return;
    if (!src) {
      containerEl.classList.remove("has-image");
      imgEl.removeAttribute("src");
      return;
    }

    containerEl.classList.remove("has-image");
    imgEl.onload = () => {
      containerEl.classList.add("has-image");
    };
    imgEl.onerror = () => {
      containerEl.classList.remove("has-image");
    };
    imgEl.src = src;

    if (onValidClick) {
      containerEl.onclick = () => {
        if (containerEl.classList.contains("has-image")) {
          onValidClick();
        }
      };
    }
  }

  // 8. RENDER HERO & PROFILE
  document.getElementById("hero-name").textContent = config.character.name;
  document.getElementById("hero-role").textContent = config.character.role;
  document.getElementById("hero-lead").textContent = config.character.lead;

  const factsWrap = document.getElementById("hero-facts");
  factsWrap.innerHTML = config.character.facts
    .map((item) => `<span class="fact-pill">${item}</span>`)
    .join("");

  const heroPortraitFrame = document.querySelector("#hero-portrait-frame .portrait-box");
  const heroPortraitImg = document.getElementById("hero-portrait-img");
  bindImageWithFallback(heroPortraitImg, heroPortraitFrame, config.media.heroPortrait, () => {
    openLightbox(config.media.heroPortrait, `${config.character.name} · ${config.character.hanzi}`);
  });

  const proseContainer = document.getElementById("profile-paragraphs");
  proseContainer.innerHTML = config.character.paragraphs
    .map((p) => `<p>${p}</p>`)
    .join("");

  const specsContainer = document.getElementById("profile-specs");
  specsContainer.innerHTML = config.character.specs
    .map(
      (s) => `
      <div class="spec-row">
        <dt>${s.label}</dt>
        <dd>${s.value}</dd>
      </div>`
    )
    .join("");

  // 9. RENDER WARDROBE & SƯỜN XÁM SWITCHER
  const tabsWrap = document.getElementById("wardrobe-tabs");
  const wardrobeWrap = document.getElementById("wardrobe-image-wrap");
  const wardrobeImg = document.getElementById("wardrobe-img");
  const wardrobeZh = document.getElementById("wardrobe-fallback-zh");
  const wardrobeNote = document.getElementById("wardrobe-fallback-note");
  const wardrobeTag = document.getElementById("wardrobe-tag");
  const wardrobeTitle = document.getElementById("wardrobe-title");
  const wardrobeDesc = document.getElementById("wardrobe-desc");
  const wardrobeSwatches = document.getElementById("wardrobe-swatches");
  const wardrobeMeta = document.getElementById("wardrobe-meta");

  function selectWardrobe(idx) {
    const item = config.wardrobe[idx];
    if (!item) return;

    tabsWrap.querySelectorAll(".tab-btn").forEach((btn, i) => {
      btn.classList.toggle("is-active", i === idx);
    });

    wardrobeTag.textContent = item.tag;
    wardrobeTitle.textContent = item.title;
    wardrobeDesc.textContent = item.desc;
    wardrobeZh.textContent = item.fallbackHanzi;
    wardrobeNote.textContent = item.tabLabel;

    wardrobeSwatches.innerHTML = item.colors
      .map((c) => `<span class="swatch-dot" style="background:${c}" title="${c}"></span>`)
      .join("");

    wardrobeMeta.innerHTML = item.tags
      .map((t) => `<span class="fact-pill">${t}</span>`)
      .join("");

    bindImageWithFallback(wardrobeImg, wardrobeWrap, item.image, () => {
      openLightbox(item.image, `${item.tabLabel} · ${item.title}`);
    });

    const stage = document.querySelector(".wardrobe-stage");
    if (stage) {
      stage.classList.remove("swap-anim");
      void stage.offsetWidth;
      stage.classList.add("swap-anim");
    }
  }

  tabsWrap.innerHTML = "";
  config.wardrobe.forEach((item, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "tab-btn";
    btn.textContent = item.tabLabel;
    btn.addEventListener("click", () => selectWardrobe(idx));
    tabsWrap.appendChild(btn);
  });
  selectWardrobe(0);

  // 10. RENDER LOCATIONS (MOON MEDALLIONS)
  const locationsGrid = document.getElementById("locations-grid");
  locationsGrid.innerHTML = "";
  config.locations.forEach((loc) => {
    const card = document.createElement("article");
    card.className = "location-card glass-panel spotlight-card stagger-item";
    card.innerHTML = `
      <div class="location-medallion">
        <img alt="${loc.name}" loading="lazy" />
        <div class="portrait-fallback">
          <span class="fallback-hanzi">${loc.hanzi}</span>
        </div>
      </div>
      <div>
        <p class="location-district">${loc.district}</p>
        <h3 class="location-name">${loc.name}</h3>
        <p class="location-desc">${loc.desc}</p>
      </div>
    `;
    const imgEl = card.querySelector("img");
    const boxEl = card.querySelector(".location-medallion");
    bindImageWithFallback(imgEl, boxEl, loc.image, () => {
      openLightbox(loc.image, `${loc.name} · ${loc.district}`);
    });
    locationsGrid.appendChild(card);
  });

  // 11. RENDER NPC DIRECTORY & FILTER
  const npcFilters = document.getElementById("npc-filters");
  const npcGrid = document.getElementById("npc-grid");
  const filterOptions = [
    { id: "all", label: "Tất Cả" },
    { id: "family-work", label: "Thân Cận & Công Việc" },
    { id: "art-social", label: "Nghệ Thuật & Giao Tế" }
  ];
  let activeNpcFilter = "all";

  function renderNpcFilters() {
    npcFilters.innerHTML = "";
    filterOptions.forEach((opt) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `tab-btn ${activeNpcFilter === opt.id ? "is-active" : ""}`;
      btn.textContent = opt.label;
      btn.addEventListener("click", () => {
        activeNpcFilter = opt.id;
        renderNpcFilters();
        renderNpcs();
      });
      npcFilters.appendChild(btn);
    });
  }

  function renderNpcs() {
    npcGrid.innerHTML = "";
    const list =
      activeNpcFilter === "all"
        ? config.npcs
        : config.npcs.filter((n) => n.group === activeNpcFilter);

    list.forEach((npc) => {
      const card = document.createElement("article");
      card.className = "npc-card glass-panel spotlight-card stagger-item";
      card.innerHTML = `
        <div class="npc-top">
          <div class="npc-avatar-wrap">
            <img alt="${npc.name}" loading="lazy" />
            <div class="portrait-fallback">
              <span class="fallback-hanzi">${npc.hanzi}</span>
            </div>
          </div>
          <div>
            <h3 class="npc-name">${npc.name}</h3>
            <p class="npc-role">${npc.role} · ${npc.age}</p>
          </div>
        </div>
        <p class="npc-summary">${npc.summary}</p>
        <div class="npc-footer">
          <span>${npc.groupLabel}</span>
          <span>Xem chi tiết →</span>
        </div>
      `;

      const imgEl = card.querySelector("img");
      const wrapEl = card.querySelector(".npc-avatar-wrap");
      bindImageWithFallback(imgEl, wrapEl, npc.avatar);

      card.addEventListener("click", () => openNpcModal(npc));
      npcGrid.appendChild(card);
    });

    if (window.WINTER_EFFECTS) {
      window.WINTER_EFFECTS.refreshReveals();
    }
  }

  renderNpcFilters();
  renderNpcs();

  // 12. RENDER GALLERY
  const galleryGrid = document.getElementById("gallery-grid");
  galleryGrid.innerHTML = "";
  config.gallery.forEach((item) => {
    const card = document.createElement("figure");
    card.className = "gallery-card glass-panel spotlight-card stagger-item";
    card.innerHTML = `
      <img alt="${item.title}" loading="lazy" />
      <div class="portrait-fallback">
        <span class="fallback-hanzi">${item.hanzi}</span>
        <span class="fallback-note">${item.title}</span>
      </div>
      <figcaption class="gallery-caption">
        <strong>${item.title}</strong>
        <span>${item.caption}</span>
      </figcaption>
    `;
    const imgEl = card.querySelector("img");
    bindImageWithFallback(imgEl, card, item.image, () => {
      openLightbox(item.image, `${item.title} — ${item.caption}`);
    });
    galleryGrid.appendChild(card);
  });

})();