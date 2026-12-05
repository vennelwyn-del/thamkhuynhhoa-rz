/* ==========================================================================
   FILE 6/6 (JS) · js/main.js
   Thẩm Khuynh Hòa (沈倾禾) · Khởi Tạo Ứng Dụng & Tinh Gọn Nội Dung Giới Thiệu
   ========================================================================== */

(function () {
  "use strict";

  let activeVoiceCat = "all";
  let activeStageId = "stage-1";
  let activeNpcCat = "all";

  /* ------------------------------------------------------------------------
     1. TINH GỌN CÁC TIÊU ĐỀ TĨNH TRÊN HTML CHO ĐÚNG VIBE CĂN HỘ CAO CẤP
  ------------------------------------------------------------------------ */
  function polishStaticCopy(data) {
    // Tiêu đề 6 Section
    const copyMap = data.sectionCopy || {};
    const updateSectionHeader = (sectionId, cfg) => {
      if (!cfg) return;
      const sec = document.getElementById(sectionId);
      if (!sec) return;
      const eyebrow = sec.querySelector(".section-eyebrow");
      const title = sec.querySelector(".section-title");
      const lead = sec.querySelector(".section-lead");
      if (eyebrow) eyebrow.textContent = cfg.eyebrow;
      if (title) {
        title.textContent = cfg.title;
        if (cfg.hanzi) {
          const span = document.createElement("span");
          span.className = "title-hanzi";
          span.textContent = ` ${cfg.hanzi}`;
          title.appendChild(span);
        }
      }
      if (lead) lead.textContent = cfg.lead;
    };

    updateSectionHeader("dossier", copyMap.dossier);
    updateSectionHeader("audio-lounge", copyMap.lounge);
    updateSectionHeader("slowburn", copyMap.slowburn);
    updateSectionHeader("society", copyMap.society);
    updateSectionHeader("pinboard", copyMap.pinboard);
    updateSectionHeader("generator", copyMap.generator);

    // Gate Intro gọn nhẹ
    const gateEyebrow = document.querySelector(".gate-eyebrow");
    if (gateEyebrow) {
      gateEyebrow.textContent = "⋆. 𐙚 ̊ BẮC KINH CUỐI ĐÔNG · QUỐC MẬU CBD";
    }

    const bentoUpdates = {
      "#dossier": ["Hồ Sơ Hòa", "26 tuổi · 1m72"],
      "#audio-lounge": ["Lounge & Thoại", "Âm sắc căn hộ đêm"],
      "#slowburn": ["Bốn Chặng Chậm", "Hợp đồng & Nơi chốn"],
      "#society": ["Vòng Tròn Bắc Kinh", "7 gương mặt quen"],
      "#pinboard": ["Sơ Đồ Kết Nối", "Các sợi dây liên kết"],
      "#generator": ["Hồ Sơ {{user}}", "Điền & sao chép mẫu"]
    };
    document.querySelectorAll(".gate-bento-card[data-jump]").forEach((card) => {
      const target = card.getAttribute("data-jump");
      const info = bentoUpdates[target];
      if (!info) return;
      const t = card.querySelector(".bento-title");
      const m = card.querySelector(".bento-meta");
      if (t) t.textContent = info[0];
      if (m) m.textContent = info[1];
    });

    // Nhãn điều hướng gọn
    const navSlow = document.querySelector('.nav-link[data-section="slowburn"]');
    if (navSlow) navSlow.textContent = "03 · Câu chuyện";
    const navGen = document.querySelector('.nav-link[data-section="generator"]');
    if (navGen) navGen.textContent = "06 · Hồ sơ";

    const drSlow = document.querySelector('.drawer-link[data-section="slowburn"]');
    if (drSlow) drSlow.innerHTML = "<span>03</span> Bốn Chặng &amp; Không Gian";
    const drSoc = document.querySelector('.drawer-link[data-section="society"]');
    if (drSoc) drSoc.innerHTML = "<span>04</span> Vòng Tròn Quan Hệ";
    const drGen = document.querySelector('.drawer-link[data-section="generator"]');
    if (drGen) drGen.innerHTML = "<span>06</span> Tạo Hồ Sơ {{user}}";

    // Card chân dung trái
    const portraitBadges = document.querySelectorAll(".portrait-badges .badge-pill");
    if (portraitBadges[0]) portraitBadges[0].textContent = "Nữ · 26 Tuổi · 1m72";
    if (portraitBadges[1]) portraitBadges[1].textContent = "Quỹ Nghệ Thuật Kinh Hoa";

    const metaGrid = document.querySelector(".portrait-meta-grid");
    if (metaGrid && Array.isArray(data.portraitMeta)) {
      metaGrid.innerHTML = "";
      data.portraitMeta.forEach((m) => {
        const item = document.createElement("div");
        item.className = "meta-item";
        const lbl = document.createElement("span");
        lbl.className = "meta-label";
        lbl.textContent = m.label;
        const val = document.createElement("strong");
        val.className = "meta-value";
        val.textContent = m.value;
        item.appendChild(lbl);
        item.appendChild(val);
        metaGrid.appendChild(item);
      });
    }

    const portraitBtn = document.querySelector(".portrait-actions a span");
    if (portraitBtn) portraitBtn.textContent = "𐙚 Tạo Hồ Sơ {{user}}";

    // Section 02 nhãn gọn
    const voiceTitle = document.querySelector(".voice-panel .panel-title");
    const voiceSub = document.querySelector(".voice-panel .panel-sub");
    if (voiceTitle) voiceTitle.textContent = "𝄞 Nhịp Thoại Đời Thường";
    if (voiceSub) voiceSub.textContent = "Chạm từng thẻ để nghe âm chuông thủy tinh";

    const sbKicker = document.querySelector(".soundboard-panel .sb-kicker");
    const sbSub = document.querySelector(".soundboard-panel .panel-sub");
    if (sbKicker) sbKicker.textContent = "GUOMAO PENTHOUSE AMBIENCE";
    if (sbSub) sbSub.textContent = "Âm thanh không gian căn hộ tầng cao";

    // Footer gọn
    const footerSub = document.querySelector(".footer-brand p");
    if (footerSub) {
      footerSub.textContent = "Quốc Mậu CBD & Tĩnh Viên Hậu Hải · Bắc Kinh";
    }
  }

  /* ------------------------------------------------------------------------
     2. SECTION 01 · RENDER 4 THẺ ĐẶC ĐIỂM & TAG TỐI GIẢN
  ------------------------------------------------------------------------ */
  function renderDossierSection(data) {
    const traitGrid = document.getElementById("trait-cards-grid");
    if (traitGrid && Array.isArray(data.traits)) {
      traitGrid.innerHTML = "";
      data.traits.forEach((tr) => {
        const card = document.createElement("article");
        card.className = "trait-card";

        const head = document.createElement("div");
        head.className = "trait-card-head";

        const icon = document.createElement("span");
        icon.className = "trait-icon";
        icon.setAttribute("aria-hidden", "true");
        icon.textContent = tr.icon;

        const titleWrap = document.createElement("div");
        const kicker = document.createElement("span");
        kicker.className = "trait-kicker";
        kicker.textContent = tr.kicker;

        const h3 = document.createElement("h3");
        h3.className = "trait-title";
        h3.textContent = tr.title;

        titleWrap.appendChild(kicker);
        titleWrap.appendChild(h3);
        head.appendChild(icon);
        head.appendChild(titleWrap);

        const body = document.createElement("p");
        body.className = "trait-body";
        body.textContent = tr.body;

        card.appendChild(head);
        card.appendChild(body);
        traitGrid.appendChild(card);
      });
    }

    // Chèn dải tag nhẹ phía dưới trait grid nếu muốn gọn
    const detailsCol = document.querySelector(".dossier-details");
    if (detailsCol && Array.isArray(data.tags) && !document.getElementById("tkh-clean-tags")) {
      const tagBox = document.createElement("div");
      tagBox.id = "tkh-clean-tags";
      tagBox.className = "glass-panel";
      tagBox.style.padding = "14px 18px";

      const cloud = document.createElement("div");
      cloud.className = "tag-cloud";
      cloud.style.borderTop = "none";
      cloud.style.paddingTop = "0";

      data.tags.forEach((t) => {
        const span = document.createElement("span");
        span.className = "canon-tag";
        span.textContent = t;
        cloud.appendChild(span);
      });

      tagBox.appendChild(cloud);
      detailsCol.appendChild(tagBox);
    }
  }

  /* ------------------------------------------------------------------------
     3. SECTION 02 · VOICE BENCHMARKS
  ------------------------------------------------------------------------ */
  function renderVoiceFilters(data) {
    const wrap = document.getElementById("voice-filter-pills");
    if (!wrap || !Array.isArray(data.voiceFilters)) return;
    wrap.innerHTML = "";

    data.voiceFilters.forEach((f) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "pill-btn" + (f.id === activeVoiceCat ? " active" : "");
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", String(f.id === activeVoiceCat));
      btn.textContent = f.label;

      btn.addEventListener("click", () => {
        activeVoiceCat = f.id;
        renderVoiceFilters(data);
        renderVoiceCards(data);
      });

      wrap.appendChild(btn);
    });
  }

  function renderVoiceCards(data) {
    const list = document.getElementById("voice-cards-list");
    if (!list || !Array.isArray(data.voiceBenchmarks)) return;
    list.innerHTML = "";

    const filtered = data.voiceBenchmarks.filter(
      (item) => activeVoiceCat === "all" || item.cat === activeVoiceCat
    );

    filtered.forEach((item) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "voice-card panel-enter";

      const meta = document.createElement("div");
      meta.className = "voice-card-meta";

      const badge = document.createElement("span");
      badge.className = "voice-ctx-badge";
      badge.textContent = item.ctxLabel;

      const hint = document.createElement("span");
      hint.className = "voice-play-hint";
      hint.textContent = "♪ Nghe âm ly";

      meta.appendChild(badge);
      meta.appendChild(hint);

      const quote = document.createElement("p");
      quote.className = "voice-quote";
      quote.textContent = item.quote;

      const note = document.createElement("span");
      note.className = "voice-note";
      note.textContent = item.note;

      btn.appendChild(meta);
      btn.appendChild(quote);
      btn.appendChild(note);

      btn.addEventListener("click", () => {
        document.querySelectorAll(".voice-card.is-playing").forEach((c) => {
          c.classList.remove("is-playing");
        });
        btn.classList.add("is-playing");
        window.setTimeout(() => btn.classList.remove("is-playing"), 900);

        if (window.TKH_AUDIO && typeof window.TKH_AUDIO.playVoiceChime === "function") {
          window.TKH_AUDIO.playVoiceChime();
        }
      });

      list.appendChild(btn);
    });
  }

  /* ------------------------------------------------------------------------
     4. SECTION 03 · 4 CHẶNG CÂU CHUYỆN & 3 KHÔNG GIAN BẮC KINH
  ------------------------------------------------------------------------ */
  function renderStageTabs(data) {
    const tabs = document.getElementById("stage-tabs");
    if (!tabs || !Array.isArray(data.stages)) return;
    tabs.innerHTML = "";

    data.stages.forEach((st) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "stage-tab-btn" + (st.id === activeStageId ? " active" : "");
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", String(st.id === activeStageId));

      const turns = document.createElement("span");
      turns.className = "stage-tab-turns";
      turns.textContent = `${st.num} · ${st.turns}`;

      const name = document.createElement("strong");
      name.className = "stage-tab-name";
      name.textContent = st.title;

      btn.appendChild(turns);
      btn.appendChild(name);

      btn.addEventListener("click", () => {
        activeStageId = st.id;
        renderStageTabs(data);
        renderStageViewport(data);
      });

      tabs.appendChild(btn);
    });
  }

  function renderStageViewport(data) {
    const viewport = document.getElementById("stage-viewport");
    if (!viewport || !Array.isArray(data.stages)) return;

    const st = data.stages.find((item) => item.id === activeStageId) || data.stages[0];
    if (!st) return;

    viewport.innerHTML = "";
    const wrap = document.createElement("div");
    wrap.className = "panel-enter";
    wrap.style.display = "flex";
    wrap.style.flexDirection = "column";
    wrap.style.gap = "14px";

    const head = document.createElement("div");
    head.className = "stage-detail-head";

    const h3 = document.createElement("h3");
    h3.textContent = st.title;

    const badges = document.createElement("div");
    badges.className = "stage-badges-row";
    [st.num, st.timeReq].forEach((txt) => {
      const b = document.createElement("span");
      b.className = "stage-badge";
      b.textContent = txt;
      badges.appendChild(b);
    });

    head.appendChild(h3);
    head.appendChild(badges);

    const grid = document.createElement("div");
    grid.className = "stage-detail-grid";

    const card1 = document.createElement("div");
    card1.className = "stage-detail-card";
    const c1h = document.createElement("h4");
    c1h.textContent = "Nhịp tâm lý";
    const c1p = document.createElement("p");
    c1p.textContent = st.mindset;
    card1.appendChild(c1h);
    card1.appendChild(c1p);

    const card2 = document.createElement("div");
    card2.className = "stage-detail-card";
    const c2h = document.createElement("h4");
    c2h.textContent = "Khoảng cách & Hơi ấm";
    const c2p = document.createElement("p");
    c2p.textContent = st.intimacy;
    card2.appendChild(c2h);
    card2.appendChild(c2p);

    grid.appendChild(card1);
    grid.appendChild(card2);

    const note = document.createElement("div");
    note.className = "stage-unlock-note";
    note.textContent = st.unlockNote;

    wrap.appendChild(head);
    wrap.appendChild(grid);
    wrap.appendChild(note);
    viewport.appendChild(wrap);
  }

  function renderSpacesGrid(data) {
    const stack = document.getElementById("rules-accordion");
    if (!stack || !Array.isArray(data.spaces)) return;
    stack.innerHTML = "";

    const panel = document.createElement("div");
    panel.className = "glass-panel";
    panel.style.padding = "20px";

    const title = document.createElement("h3");
    title.className = "panel-title";
    title.style.marginBottom = "14px";
    title.textContent = "⌖ Không Gian Bắc Kinh";

    const grid = document.createElement("div");
    grid.className = "location-grid";

    data.spaces.forEach((loc) => {
      const card = document.createElement("div");
      card.className = "location-card";

      const tag = document.createElement("span");
      tag.textContent = loc.tag;

      const name = document.createElement("strong");
      name.textContent = loc.name;

      const detail = document.createElement("p");
      detail.textContent = loc.detail;

      card.appendChild(tag);
      card.appendChild(name);
      card.appendChild(detail);
      grid.appendChild(card);
    });

    panel.appendChild(title);
    panel.appendChild(grid);
    stack.appendChild(panel);
  }

  /* ------------------------------------------------------------------------
     5. SECTION 04 · 7 GƯƠNG MẶT BẮC KINH
  ------------------------------------------------------------------------ */
  function renderNpcFilters(data) {
    const wrap = document.getElementById("npc-filter-pills");
    if (!wrap || !Array.isArray(data.npcFilters)) return;
    wrap.innerHTML = "";

    data.npcFilters.forEach((f) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "pill-btn" + (f.id === activeNpcCat ? " active" : "");
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", String(f.id === activeNpcCat));
      btn.textContent = f.label;

      btn.addEventListener("click", () => {
        activeNpcCat = f.id;
        renderNpcFilters(data);
        renderNpcGrid(data);
      });

      wrap.appendChild(btn);
    });
  }

  function renderNpcGrid(data) {
    const grid = document.getElementById("npc-grid");
    if (!grid || !Array.isArray(data.npcs)) return;
    grid.innerHTML = "";

    const filtered = data.npcs.filter(
      (npc) => activeNpcCat === "all" || npc.cat === activeNpcCat
    );

    filtered.forEach((npc) => {
      const card = document.createElement("article");
      card.className = "npc-card panel-enter";

      const top = document.createElement("div");
      top.className = "npc-card-top";

      const avatarWrap = document.createElement("div");
      avatarWrap.className = "npc-avatar-wrap";

      const avatar = document.createElement("span");
      avatar.className = "npc-avatar-badge";
      avatar.textContent = npc.initial;

      const nameWrap = document.createElement("div");
      const h3 = document.createElement("h3");
      h3.className = "npc-name";
      h3.textContent = npc.name;

      const role = document.createElement("p");
      role.className = "npc-role";
      role.textContent = npc.meta;

      nameWrap.appendChild(h3);
      nameWrap.appendChild(role);
      avatarWrap.appendChild(avatar);
      avatarWrap.appendChild(nameWrap);

      const chip = document.createElement("span");
      chip.className = "npc-tier-chip";
      chip.textContent = npc.tier;

      top.appendChild(avatarWrap);
      top.appendChild(chip);

      const desc = document.createElement("p");
      desc.className = "npc-desc";
      desc.textContent = npc.desc;

      const motive = document.createElement("div");
      motive.className = "npc-motive-box";
      const strong = document.createElement("strong");
      strong.textContent = "Nhịp sống: ";
      motive.appendChild(strong);
      motive.appendChild(document.createTextNode(npc.motive));

      card.appendChild(top);
      card.appendChild(desc);
      card.appendChild(motive);
      grid.appendChild(card);
    });
  }

  /* ------------------------------------------------------------------------
     6. KHỞI CHẠY TOÀN HỆ THỐNG
  ------------------------------------------------------------------------ */
  function bootstrap() {
    const data = window.TKH_DATA;

    if (window.TKH_UI && typeof window.TKH_UI.init === "function") {
      window.TKH_UI.init();
    }

    if (data) {
      polishStaticCopy(data);
      renderDossierSection(data);
      renderVoiceFilters(data);
      renderVoiceCards(data);
      renderStageTabs(data);
      renderStageViewport(data);
      renderSpacesGrid(data);
      renderNpcFilters(data);
      renderNpcGrid(data);
    }

    if (window.TKH_AUDIO && typeof window.TKH_AUDIO.init === "function") {
      window.TKH_AUDIO.init();
    }

    if (window.TKH_PINBOARD && typeof window.TKH_PINBOARD.init === "function") {
      window.TKH_PINBOARD.init();
    }

    if (window.TKH_PROFILE && typeof window.TKH_PROFILE.init === "function") {
      window.TKH_PROFILE.init();
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bootstrap);
  } else {
    bootstrap();
  }
})();