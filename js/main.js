/* ==========================================================================
   FILE 11/11 · js/main.js
   Thẩm Khuynh Hòa (沈倾禾) · Khởi Tạo Ứng Dụng & Render Nội Dung Động
   ========================================================================== */

(function () {
  "use strict";

  let activeVoiceCat = "all";
  let activeStageId = "stage-1";
  let activeNpcCat = "all";
  let activeTierId = "tier-1";

  /* ------------------------------------------------------------------------
     1. SECTION 01 · RENDER 4 TRAIT CARDS & KHÓA CANON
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

        const h4 = document.createElement("h3");
        h4.className = "trait-title";
        h4.textContent = tr.title;

        titleWrap.appendChild(kicker);
        titleWrap.appendChild(h4);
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

    const lockList = document.getElementById("canon-lock-list");
    if (lockList && Array.isArray(data.canonLocks)) {
      lockList.innerHTML = "";
      data.canonLocks.forEach((rule) => {
        const li = document.createElement("li");
        li.textContent = rule;
        lockList.appendChild(li);
      });
    }

    const tagCloud = document.getElementById("dossier-tag-cloud");
    if (tagCloud && Array.isArray(data.tags)) {
      tagCloud.innerHTML = "";
      data.tags.forEach((tagText) => {
        const span = document.createElement("span");
        span.className = "canon-tag";
        span.textContent = tagText;
        tagCloud.appendChild(span);
      });
    }
  }

  /* ------------------------------------------------------------------------
     2. SECTION 02 · RENDER VOICE BENCHMARKS & BỘ LỌC TÌNH HUỐNG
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
      hint.textContent = "♪ Chạm nghe âm ly";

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
     3. SECTION 03 · SLOWBURN 4 CHẶNG & ACCORDION LUẬT / ĐỊA ĐIỂM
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
    [st.num, st.turns, st.timeReq].forEach((txt) => {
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
    c1h.textContent = "Tâm thế & Ứng xử đời thường";
    const c1p = document.createElement("p");
    c1p.textContent = st.mindset;
    card1.appendChild(c1h);
    card1.appendChild(c1p);

    const card2 = document.createElement("div");
    card2.className = "stage-detail-card";
    const c2h = document.createElement("h4");
    c2h.textContent = "Thân mật & Ranh giới bên ngoài";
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

  function renderAccordions(data) {
    const stack = document.getElementById("rules-accordion");
    if (!stack || !Array.isArray(data.accordions)) return;
    stack.innerHTML = "";

    data.accordions.forEach((acc) => {
      const item = document.createElement("div");
      item.className = "accordion-item" + (acc.open ? " is-open" : "");

      const trigger = document.createElement("button");
      trigger.type = "button";
      trigger.className = "accordion-trigger";
      trigger.setAttribute("aria-expanded", String(Boolean(acc.open)));

      const titleGroup = document.createElement("div");
      titleGroup.className = "accordion-title-group";

      const tag = document.createElement("span");
      tag.className = "accordion-tag";
      tag.textContent = acc.tag;

      const title = document.createElement("strong");
      title.textContent = acc.title;

      titleGroup.appendChild(tag);
      titleGroup.appendChild(title);

      const chevron = document.createElement("span");
      chevron.className = "accordion-chevron";
      chevron.setAttribute("aria-hidden", "true");
      chevron.textContent = "▾";

      trigger.appendChild(titleGroup);
      trigger.appendChild(chevron);

      const panel = document.createElement("div");
      panel.className = "accordion-panel";
      panel.hidden = !acc.open;

      const inner = document.createElement("div");
      inner.className = "accordion-inner";

      if (acc.type === "list" && Array.isArray(acc.items)) {
        const ul = document.createElement("ul");
        ul.className = "rule-list";
        acc.items.forEach((text) => {
          const li = document.createElement("li");
          li.textContent = text;
          ul.appendChild(li);
        });
        inner.appendChild(ul);
      } else if (acc.type === "events" && Array.isArray(acc.events)) {
        const grid = document.createElement("div");
        grid.className = "timeline-event-grid";
        acc.events.forEach((ev) => {
          const card = document.createElement("div");
          card.className = "timeline-event-card";
          const t = document.createElement("span");
          t.textContent = ev.time;
          const st = document.createElement("strong");
          st.textContent = ev.title;
          const p = document.createElement("p");
          p.textContent = ev.detail;
          card.appendChild(t);
          card.appendChild(st);
          card.appendChild(p);
          grid.appendChild(card);
        });
        inner.appendChild(grid);
      } else if (acc.type === "locations" && Array.isArray(acc.locations)) {
        const grid = document.createElement("div");
        grid.className = "location-grid";
        acc.locations.forEach((loc) => {
          const card = document.createElement("div");
          card.className = "location-card";
          const t = document.createElement("span");
          t.textContent = loc.tag;
          const st = document.createElement("strong");
          st.textContent = loc.name;
          const p = document.createElement("p");
          p.textContent = loc.detail;
          card.appendChild(t);
          card.appendChild(st);
          card.appendChild(p);
          grid.appendChild(card);
        });
        inner.appendChild(grid);
      }

      panel.appendChild(inner);

      trigger.addEventListener("click", () => {
        const nextOpen = panel.hidden;
        panel.hidden = !nextOpen;
        item.classList.toggle("is-open", nextOpen);
        trigger.setAttribute("aria-expanded", String(nextOpen));
      });

      item.appendChild(trigger);
      item.appendChild(panel);
      stack.appendChild(item);
    });
  }

  /* ------------------------------------------------------------------------
     4. SECTION 04 · 7 NPC CANON & MA TRẬN 3 TẦNG LỚP XÃ HỘI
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
      strong.textContent = "Động cơ thực tế: ";
      motive.appendChild(strong);
      motive.appendChild(document.createTextNode(npc.motive));

      card.appendChild(top);
      card.appendChild(desc);
      card.appendChild(motive);
      grid.appendChild(card);
    });
  }

  function renderClassMatrixTabs(data) {
    const tabs = document.getElementById("class-matrix-tabs");
    if (!tabs || !Array.isArray(data.classMatrix)) return;
    tabs.innerHTML = "";

    data.classMatrix.forEach((tier) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "pill-btn" + (tier.id === activeTierId ? " active" : "");
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", String(tier.id === activeTierId));
      btn.textContent = tier.label;

      btn.addEventListener("click", () => {
        activeTierId = tier.id;
        renderClassMatrixTabs(data);
        renderClassMatrixBody(data);
      });

      tabs.appendChild(btn);
    });
  }

  function renderClassMatrixBody(data) {
    const body = document.getElementById("class-matrix-body");
    if (!body || !Array.isArray(data.classMatrix)) return;

    const tier =
      data.classMatrix.find((item) => item.id === activeTierId) || data.classMatrix[0];
    if (!tier) return;

    body.innerHTML = "";
    const wrap = document.createElement("div");
    wrap.className = "panel-enter";

    const grid = document.createElement("div");
    grid.className = "matrix-grid";

    const col1 = document.createElement("div");
    col1.className = "matrix-col";
    const c1h = document.createElement("h4");
    c1h.textContent = `${tier.subtitle} · Vỏ bọc & Phản ứng khi lộ`;

    const facadeP = document.createElement("p");
    facadeP.style.fontSize = "var(--text-sm)";
    facadeP.style.color = "var(--text-secondary)";
    facadeP.style.marginBottom = "10px";
    const fStrong = document.createElement("strong");
    fStrong.style.color = "var(--text-primary)";
    fStrong.textContent = "Bề ngoài: ";
    facadeP.appendChild(fStrong);
    facadeP.appendChild(document.createTextNode(tier.facade));

    const expP = document.createElement("p");
    expP.style.fontSize = "var(--text-sm)";
    expP.style.color = "var(--text-secondary)";
    const eStrong = document.createElement("strong");
    eStrong.style.color = "var(--text-primary)";
    eStrong.textContent = "Khi bị lật tẩy: ";
    expP.appendChild(eStrong);
    expP.appendChild(document.createTextNode(tier.exposure));

    col1.appendChild(c1h);
    col1.appendChild(facadeP);
    col1.appendChild(expP);

    const col2 = document.createElement("div");
    col2.className = "matrix-col";
    const c2h = document.createElement("h4");
    c2h.textContent = "Thủ đoạn thực tế theo giai cấp";
    const ul = document.createElement("ul");
    ul.className = "rule-list";
    tier.tricks.forEach((tr) => {
      const li = document.createElement("li");
      li.textContent = tr;
      ul.appendChild(li);
    });
    col2.appendChild(c2h);
    col2.appendChild(ul);

    grid.appendChild(col1);
    grid.appendChild(col2);
    wrap.appendChild(grid);

    if (Array.isArray(data.classLaws)) {
      data.classLaws.forEach((law) => {
        const callout = document.createElement("div");
        callout.className = "matrix-callout";
        callout.textContent = law;
        wrap.appendChild(callout);
      });
    }

    body.appendChild(wrap);
  }

  /* ------------------------------------------------------------------------
     5. KHỞI TẠO TOÀN HỆ THỐNG KHI DOM SẴN SÀNG
  ------------------------------------------------------------------------ */
  function bootstrap() {
    const data = window.TKH_DATA;

    if (window.TKH_UI && typeof window.TKH_UI.init === "function") {
      window.TKH_UI.init();
    }

    if (data) {
      renderDossierSection(data);
      renderVoiceFilters(data);
      renderVoiceCards(data);
      renderStageTabs(data);
      renderStageViewport(data);
      renderAccordions(data);
      renderNpcFilters(data);
      renderNpcGrid(data);
      renderClassMatrixTabs(data);
      renderClassMatrixBody(data);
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