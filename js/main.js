/* ==========================================================================
   THẨM KHUYNH HÒA — LOGIC TƯƠNG TÁC, GATE, AUDIO TRÊN CÙNG & CANVAS TUYẾT
   ========================================================================== */

(function () {
  'use strict';

  const CONFIG = window.SITE_CONFIG || {};

  // ========================================================================
  // TIỆN ÍCH CHUNG
  // ========================================================================
  const $ = (selector, parent = document) => parent.querySelector(selector);
  const $$ = (selector, parent = document) => Array.from(parent.querySelectorAll(selector));

  function escapeHtml(str) {
    if (typeof str !== 'string') return '';
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  let toastTimer = null;
  function showToast(message) {
    const toast = $('#toast-notify');
    if (!toast || !message) return;

    toast.textContent = message;
    toast.classList.add('is-visible');

    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('is-visible');
    }, 2800);
  }

  function applyImageWithFallback(imgEl, src) {
    if (!imgEl) return;

    if (!src || !src.trim()) {
      imgEl.classList.add('is-empty');
      imgEl.classList.remove('is-loaded');
      imgEl.setAttribute('src', '');
      return;
    }

    imgEl.onload = () => {
      imgEl.classList.remove('is-empty');
      imgEl.classList.add('is-loaded');
    };

    imgEl.onerror = () => {
      imgEl.classList.add('is-empty');
      imgEl.classList.remove('is-loaded');
      imgEl.setAttribute('src', '');
    };

    imgEl.src = src.trim();
  }

  // ========================================================================
  // 1. ĐƯỜNG DẪN NGOÀI, VIDEO NỀN & ẢNH NHÂN VẬT CHÍNH
  // ========================================================================
  function hydrateLinks() {
    const links = CONFIG.links || {};
    $$('[data-link]').forEach((el) => {
      const key = el.dataset.link;
      const targetUrl = links[key];

      if (targetUrl && targetUrl.trim()) {
        el.setAttribute('href', targetUrl.trim());
        el.addEventListener('click', (e) => {
          // Ngăn sự kiện nổi bọt khi link nằm trên khung ảnh chân dung
          e.stopPropagation();
        });
      } else {
        el.setAttribute('href', '#');
        el.addEventListener('click', (e) => {
          e.preventDefault();
          e.stopPropagation();
          showToast('Chưa điền đường dẫn trong tệp js/config.js.');
        });
      }
    });
  }

  function initBackgroundVideo() {
    const video = $('#bg-video');
    const source = $('#bg-video-source');
    const videoUrl = CONFIG.media && CONFIG.media.bgVideo ? CONFIG.media.bgVideo.trim() : '';

    if (!video || !source || !videoUrl) return;

    source.src = videoUrl;
    video.load();

    const markReady = () => {
      video.classList.add('is-ready');
    };

    video.addEventListener('canplay', markReady, { once: true });
    video.addEventListener('loadeddata', markReady, { once: true });
    video.addEventListener('error', () => {
      video.classList.remove('is-ready');
    });

    const playPromise = video.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        // Trình duyệt có thể chờ người dùng tương tác ở Gate
      });
    }
  }

  function hydrateCharacterImages() {
    const charImages = CONFIG.characterImages || {};
    $$('[data-char-img]').forEach((img) => {
      const key = img.dataset.charImg;
      applyImageWithFallback(img, charImages[key] || '');
    });
  }

  // ========================================================================
  // 2. CHẾ ĐỘ SÁNG / TỐI (LIGHT & DARK MODE)
  // ========================================================================
  function initThemeSwitcher() {
    const root = document.documentElement;
    const gateThemeBtn = $('#gate-theme-toggle');
    const headerThemeBtn = $('#theme-toggle');

    function updateThemeButtons(theme) {
      const isDark = theme === 'dark';
      if (gateThemeBtn) {
        const label = $('.theme-label', gateThemeBtn);
        const glyph = $('.pill-glyph', gateThemeBtn);
        if (label) label.textContent = isDark ? 'Chế độ Sáng' : 'Chế độ Tối';
        if (glyph) glyph.textContent = isDark ? '☀' : '☾';
      }
      if (headerThemeBtn) {
        const icon = $('.theme-icon', headerThemeBtn);
        if (icon) icon.textContent = isDark ? '☾' : '☀';
        headerThemeBtn.setAttribute(
          'title',
          isDark ? 'Chuyển sang chế độ Sáng' : 'Chuyển sang chế độ Tối'
        );
      }
    }

    function setTheme(theme, withTransition = true) {
      if (withTransition) {
        root.classList.add('theme-transitioning');
        setTimeout(() => root.classList.remove('theme-transitioning'), 620);
      }
      root.setAttribute('data-theme', theme);
      try {
        localStorage.setItem('tkh_theme', theme);
      } catch (err) {
        // Bỏ qua nếu trình duyệt chặn localStorage
      }
      updateThemeButtons(theme);
      window.dispatchEvent(new CustomEvent('themechange', { detail: { theme } }));
    }

    let savedTheme = 'dark';
    try {
      const stored = localStorage.getItem('tkh_theme');
      if (stored === 'light' || stored === 'dark') savedTheme = stored;
    } catch (err) {
      savedTheme = 'dark';
    }

    setTheme(savedTheme, false);

    const toggleTheme = () => {
      const current = root.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
      const next = current === 'dark' ? 'light' : 'dark';
      setTheme(next, true);
      showToast(next === 'light' ? 'Đã chuyển sang chế độ Sáng.' : 'Đã chuyển sang chế độ Tối.');
    };

    if (gateThemeBtn) gateThemeBtn.addEventListener('click', toggleTheme);
    if (headerThemeBtn) headerThemeBtn.addEventListener('click', toggleTheme);
  }

  // ========================================================================
  // 3. SCROLL REVEAL, THANH TIẾN TRÌNH CUỘN & MENU MOBILE
  // ========================================================================
  let revealObserver = null;

  function observeRevealItems(items) {
    if (!items || !items.length) return;

    if (!('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    if (!revealObserver) {
      revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const delay = Number(entry.target.dataset.delay || 0);
              if (delay > 0) {
                entry.target.style.transitionDelay = `${delay}ms`;
              }
              entry.target.classList.add('is-visible');
              revealObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
      );
    }

    items.forEach((el) => revealObserver.observe(el));
  }

  function initScrollIndicators() {
    const progressEl = $('#scroll-progress');
    const sections = $$('main section[id]');
    const navLinks = $$('.main-nav .nav-link');

    function onScroll() {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const percent = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;

      if (progressEl) {
        progressEl.style.width = `${percent.toFixed(2)}%`;
      }

      let currentId = '';
      const offsetTop = scrollTop + 160;
      sections.forEach((sec) => {
        if (sec.offsetTop <= offsetTop) {
          currentId = sec.id;
        }
      });

      navLinks.forEach((link) => {
        const href = link.getAttribute('href') || '';
        link.classList.toggle('is-active', href === `#${currentId}`);
      });
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  function initMobileMenu() {
    const btn = $('#mobile-menu-btn');
    const nav = $('#main-nav');
    const radioDock = $('#radio-dock');
    const togglePanelBtn = $('#radio-toggle-panel');
    if (!btn || !nav) return;

    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const willOpen = !nav.classList.contains('is-open');
      nav.classList.toggle('is-open', willOpen);

      if (willOpen && radioDock && !radioDock.classList.contains('is-collapsed')) {
        radioDock.classList.add('is-collapsed');
        if (togglePanelBtn) togglePanelBtn.setAttribute('aria-expanded', 'false');
      }
    });

    $$('.nav-link', nav).forEach((link) => {
      link.addEventListener('click', () => {
        nav.classList.remove('is-open');
      });
    });

    document.addEventListener('click', (e) => {
      if (nav.classList.contains('is-open') && !nav.contains(e.target) && e.target !== btn && !btn.contains(e.target)) {
        nav.classList.remove('is-open');
      }
    });
  }

  // ========================================================================
  // 4. BỘ LỌC TỦ ĐỒ & SƯỜN XÁM
  // ========================================================================
  function initWardrobeFilter() {
    const filterButtons = $$('[data-wardrobe-filter]');
    const cards = $$('.wardrobe-card');
    if (!filterButtons.length || !cards.length) return;

    let filterTimer = null;

    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const category = btn.dataset.wardrobeFilter;

        filterButtons.forEach((b) => b.classList.remove('is-active'));
        btn.classList.add('is-active');

        if (filterTimer) clearTimeout(filterTimer);

        cards.forEach((card) => {
          const match = category === 'all' || card.dataset.category === category;
          if (!match) {
            card.classList.add('is-filtered-out');
          } else {
            card.classList.remove('is-hidden-slot');
            requestAnimationFrame(() => {
              card.classList.remove('is-filtered-out');
            });
          }
        });

        filterTimer = setTimeout(() => {
          cards.forEach((card) => {
            const match = category === 'all' || card.dataset.category === category;
            if (!match) {
              card.classList.add('is-hidden-slot');
            }
          });
        }, 320);
      });
    });
  }

  // ========================================================================
  // 5. KHÔNG GIAN BẮC KINH
  // ========================================================================
  function initLocations() {
    const tabs = $$('.loc-tab');
    const stage = $('#location-stage');
    const locations = CONFIG.locations || {};
    if (!tabs.length || !stage) return;

    function renderLocation(key) {
      const loc = locations[key];
      if (!loc) return;

      tabs.forEach((tab) => {
        tab.classList.toggle('is-active', tab.dataset.loc === key);
      });

      const highlightsHtml = (loc.highlights || [])
        .map((item) => `<span>${escapeHtml(item)}</span>`)
        .join('');

      stage.innerHTML = `
        <div class="loc-stage-card location-panel-anim">
          <div class="loc-media" data-loc-lightbox="true">
            <img src="" alt="${escapeHtml(loc.name)}" />
            <div class="img-monogram-fallback" aria-hidden="true">
              <span>${escapeHtml(loc.hanzi)}</span>
              <small>${escapeHtml(loc.name)}</small>
            </div>
          </div>
          <div class="loc-details">
            <span class="loc-district">${escapeHtml(loc.district)}</span>
            <h4>${escapeHtml(loc.name)}</h4>
            <p>${escapeHtml(loc.description)}</p>
            <div class="loc-highlights">${highlightsHtml}</div>
          </div>
        </div>
      `;

      const locImg = $('img', stage);
      applyImageWithFallback(locImg, loc.image || '');

      const mediaBox = $('.loc-media', stage);
      if (mediaBox) {
        mediaBox.addEventListener('click', () => {
          openLightboxFromImage(locImg, `${loc.name} · ${loc.district}`);
        });
      }
    }

    tabs.forEach((tab) => {
      tab.addEventListener('click', () => renderLocation(tab.dataset.loc));
    });

    renderLocation(tabs[0].dataset.loc);
  }

  // ========================================================================
  // 6. NHÂN VẬT LIÊN QUAN (NPC)
  // ========================================================================
  function renderNPCs() {
    const grid = $('#npc-grid');
    const npcs = Array.isArray(CONFIG.npcs) ? CONFIG.npcs : [];
    if (!grid) return;

    grid.innerHTML = npcs
      .map((npc, idx) => {
        const delay = (idx % 3) * 90;
        return `
          <article class="npc-card glass-block reveal-item" data-delay="${delay}">
            <div class="npc-head">
              <div class="npc-avatar" data-npc-id="${escapeHtml(npc.id)}">
                <img src="" alt="${escapeHtml(npc.name)}" />
                <div class="img-monogram-fallback" aria-hidden="true">
                  <span>${escapeHtml(npc.monogram || '人')}</span>
                </div>
              </div>
              <div>
                <h4 class="npc-name">${escapeHtml(npc.name)}</h4>
                <span class="npc-hanzi">${escapeHtml(npc.hanzi)}</span>
                <span class="npc-role">${escapeHtml(npc.role)}</span>
              </div>
            </div>
            <p class="npc-desc">${escapeHtml(npc.description)}</p>
          </article>
        `;
      })
      .join('');

    npcs.forEach((npc) => {
      const avatarBox = $(`.npc-avatar[data-npc-id="${npc.id}"]`, grid);
      if (!avatarBox) return;
      const img = $('img', avatarBox);
      applyImageWithFallback(img, npc.image || '');
      avatarBox.addEventListener('click', () => {
        openLightboxFromImage(img, `${npc.name} — ${npc.role}`);
      });
    });

    observeRevealItems($$('.reveal-item', grid));
  }

  // ========================================================================
  // 7. LỜI THOẠI ĐỜI THƯỜNG
  // ========================================================================
  function initQuotes() {
    const tabs = $$('.quote-tab');
    const quoteDisplay = $('#quote-display');
    const quoteText = $('#quote-text');
    const quoteContext = $('#quote-context');
    const quotes = Array.isArray(CONFIG.quotes) ? CONFIG.quotes : [];

    if (!tabs.length || !quoteDisplay || !quoteText || !quoteContext || !quotes.length) return;

    function showQuote(index) {
      const q = quotes[index];
      if (!q) return;

      tabs.forEach((tab) => {
        tab.classList.toggle('is-active', Number(tab.dataset.quoteIdx) === index);
      });

      quoteDisplay.classList.remove('quote-fade-anim');
      void quoteDisplay.offsetWidth;
      quoteText.textContent = `“${q.text}”`;
      quoteContext.textContent = q.context;
      quoteDisplay.classList.add('quote-fade-anim');
    }

    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        showQuote(Number(tab.dataset.quoteIdx || 0));
      });
    });

    showQuote(0);
  }

  // ========================================================================
  // 8. LIGHTBOX PHÓNG TO ẢNH (KHÔNG CHẶN LINK TRÊN ẢNH)
  // ========================================================================
  function openLightboxFromImage(imgEl, captionText) {
    const modal = $('#lightbox-modal');
    const modalImg = $('#lightbox-img');
    const modalCaption = $('#lightbox-caption');
    if (!modal || !modalImg) return;

    const src = imgEl ? imgEl.getAttribute('src') : '';
    if (!src || imgEl.classList.contains('is-empty')) {
      showToast('Chưa chèn đường dẫn ảnh cho mục này trong js/config.js.');
      return;
    }

    modalImg.src = src;
    modalImg.alt = captionText || imgEl.alt || '';
    if (modalCaption) modalCaption.textContent = captionText || imgEl.alt || '';

    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
  }

  function initLightbox() {
    const modal = $('#lightbox-modal');
    const closeBtn = $('#lightbox-close');
    if (!modal) return;

    $$('[data-lightbox-trigger]').forEach((box) => {
      box.addEventListener('click', (e) => {
        // Nếu bấm vào link overlay hoặc nút bên trong khung ảnh thì không mở Lightbox
        if (e.target.closest('a, button')) return;
        const img = $('img', box);
        const caption = img ? img.alt : '';
        openLightboxFromImage(img, caption);
      });
    });

    function closeModal() {
      modal.classList.remove('is-open');
      modal.setAttribute('aria-hidden', 'true');
    }

    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('is-open')) {
        closeModal();
      }
    });
  }

  // ========================================================================
  // 9. TRÌNH PHÁT AUDIO TRÊN THANH HEADER (DROPDOWN + PHÁT NHANH)
  // ========================================================================
  function createRadioController() {
    const dock = $('#radio-dock');
    const quickPlayBtn = $('#radio-quick-play');
    const togglePanelBtn = $('#radio-toggle-panel');
    const collapseBtn = $('#radio-collapse-btn');
    const audio = $('#radio-audio');
    const titleEl = $('#radio-track-title');
    const artistEl = $('#radio-track-artist');
    const curTimeEl = $('#radio-current-time');
    const durationEl = $('#radio-duration');
    const seekEl = $('#radio-seek');
    const volEl = $('#radio-volume');
    const playBtn = $('#radio-play-btn');
    const prevBtn = $('#radio-prev-btn');
    const nextBtn = $('#radio-next-btn');
    const playlistEl = $('#radio-playlist');
    const nav = $('#main-nav');

    const tracks = Array.isArray(CONFIG.radioTracks) ? CONFIG.radioTracks : [];
    let currentIndex = 0;
    let isSeeking = false;

    function formatTime(seconds) {
      if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
      const mins = Math.floor(seconds / 60);
      const secs = Math.floor(seconds % 60);
      return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
    }

    function setDropdownOpen(open) {
      if (!dock) return;
      dock.classList.toggle('is-collapsed', !open);
      if (togglePanelBtn) {
        togglePanelBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      }
      if (open && nav) {
        nav.classList.remove('is-open');
      }
    }

    function renderPlaylist() {
      if (!playlistEl) return;
      if (!tracks.length) {
        playlistEl.innerHTML = '<li class="playlist-item">Chưa có bài nhạc nào.</li>';
        return;
      }

      playlistEl.innerHTML = tracks
        .map((track, idx) => {
          const activeClass = idx === currentIndex ? ' is-active' : '';
          return `
            <li>
              <button type="button" class="playlist-item${activeClass}" data-track-idx="${idx}">
                <span>${idx + 1}. ${escapeHtml(track.title)}</span>
                <small>${track.src ? '♪' : 'Trống'}</small>
              </button>
            </li>
          `;
        })
        .join('');

      $$('.playlist-item[data-track-idx]', playlistEl).forEach((btn) => {
        btn.addEventListener('click', () => {
          const idx = Number(btn.dataset.trackIdx || 0);
          loadTrack(idx, true);
        });
      });
    }

    function updatePlayingState(playing) {
      if (!dock || !playBtn) return;
      dock.classList.toggle('is-playing', playing);
      playBtn.textContent = playing ? '❚❚' : '▶';
    }

    function loadTrack(index, autoPlay = false) {
      if (!tracks.length || !audio) return;

      currentIndex = (index + tracks.length) % tracks.length;
      const track = tracks[currentIndex];

      if (titleEl) titleEl.textContent = track.title || 'Không rõ tên bài';
      if (artistEl) {
        artistEl.textContent = track.src
          ? (track.artist || 'Bắc Kinh FM')
          : 'Chưa chèn đường dẫn nhạc trong js/config.js';
      }

      renderPlaylist();

      if (seekEl) seekEl.value = 0;
      if (curTimeEl) curTimeEl.textContent = '0:00';
      if (durationEl) durationEl.textContent = '0:00';

      if (!track.src || !track.src.trim()) {
        audio.removeAttribute('src');
        audio.load();
        updatePlayingState(false);
        if (autoPlay) {
          showToast('Hãy chèn đường dẫn .mp3 vào radioTracks trong js/config.js.');
        }
        return;
      }

      audio.src = track.src.trim();
      audio.load();

      if (autoPlay) {
        const playPromise = audio.play();
        if (playPromise && typeof playPromise.catch === 'function') {
          playPromise
            .then(() => updatePlayingState(true))
            .catch(() => {
              updatePlayingState(false);
              showToast('Không thể phát bài nhạc này, kiểm tra lại đường dẫn.');
            });
        } else {
          updatePlayingState(true);
        }
      } else {
        updatePlayingState(false);
      }
    }

    function togglePlay() {
      if (!audio || !tracks.length) return;
      const currentTrack = tracks[currentIndex];
      if (!currentTrack || !currentTrack.src || !currentTrack.src.trim()) {
        showToast('Chưa có đường dẫn nhạc trong js/config.js.');
        setDropdownOpen(true);
        return;
      }

      if (audio.paused) {
        audio
          .play()
          .then(() => updatePlayingState(true))
          .catch(() => showToast('Không thể phát nhạc lúc này.'));
      } else {
        audio.pause();
        updatePlayingState(false);
      }
    }

    if (quickPlayBtn) {
      quickPlayBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        togglePlay();
      });
    }

    if (togglePanelBtn && dock) {
      togglePanelBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const isClosed = dock.classList.contains('is-collapsed');
        setDropdownOpen(isClosed);
      });
    }

    if (collapseBtn) {
      collapseBtn.addEventListener('click', () => setDropdownOpen(false));
    }

    document.addEventListener('click', (e) => {
      if (dock && !dock.classList.contains('is-collapsed') && !dock.contains(e.target)) {
        setDropdownOpen(false);
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && dock && !dock.classList.contains('is-collapsed')) {
        setDropdownOpen(false);
      }
    });

    if (playBtn) playBtn.addEventListener('click', togglePlay);
    if (prevBtn) prevBtn.addEventListener('click', () => loadTrack(currentIndex - 1, true));
    if (nextBtn) nextBtn.addEventListener('click', () => loadTrack(currentIndex + 1, true));

    if (volEl && audio) {
      audio.volume = Number(volEl.value || 0.65);
      volEl.addEventListener('input', () => {
        audio.volume = Number(volEl.value);
      });
    }

    if (seekEl && audio) {
      seekEl.addEventListener('mousedown', () => {
        isSeeking = true;
      });
      seekEl.addEventListener('touchstart', () => {
        isSeeking = true;
      }, { passive: true });

      seekEl.addEventListener('input', () => {
        if (audio.duration) {
          const preview = (Number(seekEl.value) / 100) * audio.duration;
          if (curTimeEl) curTimeEl.textContent = formatTime(preview);
        }
      });

      const commitSeek = () => {
        if (audio.duration) {
          audio.currentTime = (Number(seekEl.value) / 100) * audio.duration;
        }
        isSeeking = false;
      };

      seekEl.addEventListener('change', commitSeek);
      seekEl.addEventListener('mouseup', commitSeek);
      seekEl.addEventListener('touchend', commitSeek);
    }

    if (audio) {
      audio.addEventListener('loadedmetadata', () => {
        if (durationEl) durationEl.textContent = formatTime(audio.duration);
      });

      audio.addEventListener('timeupdate', () => {
        if (!isSeeking && audio.duration && seekEl) {
          seekEl.value = (audio.currentTime / audio.duration) * 100;
          if (curTimeEl) curTimeEl.textContent = formatTime(audio.currentTime);
        }
      });

      audio.addEventListener('ended', () => {
        loadTrack(currentIndex + 1, true);
      });
    }

    loadTrack(0, false);

    return {
      playFirstValid() {
        const validIdx = tracks.findIndex((t) => t && t.src && t.src.trim());
        if (validIdx !== -1) {
          loadTrack(validIdx, true);
        }
      },
      collapse() {
        setDropdownOpen(false);
      }
    };
  }

  // ========================================================================
  // 10. CỔNG GATE & NÚT MỞ LẠI GATE INTRO Ở GÓC TRÊN TRÁI
  // ========================================================================
  function initGate(radioController) {
    const gate = $('#gate-overlay');
    const enterBtn = $('#enter-site-btn');
    const silentBtn = $('#enter-silent-btn');
    const reopenBtn = $('#reopen-gate-btn');
    const video = $('#bg-video');
    const nav = $('#main-nav');

    if (!gate) {
      document.body.classList.remove('is-locked');
      return;
    }

    let hideTimer = null;

    function openGate(withMusic) {
      if (hideTimer) clearTimeout(hideTimer);
      gate.classList.add('is-leaving');
      document.body.classList.remove('is-locked');

      if (video && video.paused && CONFIG.media && CONFIG.media.bgVideo) {
        video.play().catch(() => {});
      }

      if (withMusic && radioController) {
        radioController.playFirstValid();
      }

      hideTimer = setTimeout(() => {
        gate.style.display = 'none';
      }, 900);
    }

    function reopenGate() {
      if (hideTimer) clearTimeout(hideTimer);
      if (nav) nav.classList.remove('is-open');
      if (radioController) radioController.collapse();

      gate.style.display = 'flex';
      void gate.offsetWidth;
      gate.classList.remove('is-leaving');
      document.body.classList.add('is-locked');
    }

    if (enterBtn) enterBtn.addEventListener('click', () => openGate(true));
    if (silentBtn) silentBtn.addEventListener('click', () => openGate(false));
    if (reopenBtn) reopenBtn.addEventListener('click', reopenGate);
  }

  // ========================================================================
  // 11. HIỆU ỨNG CON TRỎ & CANVAS TUYẾT RƠI NHIỀU TẦNG (BÔNG TUYẾT + ÁNH SÁNG)
  // ========================================================================
  function initCursorGlow() {
    const glow = $('#cursor-glow');
    if (!glow || window.matchMedia('(hover: none)').matches) return;

    let targetX = window.innerWidth / 2;
    let targetY = window.innerHeight / 2;
    let currentX = targetX;
    let currentY = targetY;
    let active = false;

    document.addEventListener('mousemove', (e) => {
      targetX = e.clientX;
      targetY = e.clientY;
      if (!active) {
        active = true;
        glow.style.opacity = '1';
      }
    }, { passive: true });

    document.addEventListener('mouseleave', () => {
      active = false;
      glow.style.opacity = '0';
    });

    function animateCursor() {
      currentX += (targetX - currentX) * 0.12;
      currentY += (targetY - currentY) * 0.12;
      glow.style.left = `${currentX}px`;
      glow.style.top = `${currentY}px`;
      requestAnimationFrame(animateCursor);
    }

    requestAnimationFrame(animateCursor);
  }

  function initSnowCanvas() {
    const canvas = $('#snow-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let particleRgb = '224, 244, 255';
    let glowRgb = '138, 210, 248';
    let mouseDrift = 0;

    function readThemeColors() {
      const styles = getComputedStyle(document.documentElement);
      particleRgb = styles.getPropertyValue('--particle-color').trim() || '224, 244, 255';
      glowRgb = styles.getPropertyValue('--particle-glow').trim() || '138, 210, 248';
    }

    function resize() {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    }

    readThemeColors();
    resize();

    window.addEventListener('resize', resize);
    window.addEventListener('themechange', () => {
      setTimeout(readThemeColors, 60);
    });

    window.addEventListener('mousemove', (e) => {
      const norm = (e.clientX / (width || 1)) - 0.5;
      mouseDrift = norm * 0.65;
    }, { passive: true });

    const count = Math.min(115, Math.max(55, Math.floor(window.innerWidth / 15)));
    const particles = Array.from({ length: count }, (_, idx) => {
      const typeRoll = idx % 10;
      const isOrb = typeRoll === 0;
      const isCrystal = typeRoll === 3 || typeRoll === 7;
      const depth = isOrb ? 0.55 : isCrystal ? 0.95 : 0.4 + Math.random() * 0.6;

      return {
        x: Math.random() * width,
        y: Math.random() * height,
        r: isOrb
          ? 2.8 + Math.random() * 2.4
          : isCrystal
          ? 3.2 + Math.random() * 2.5
          : 0.9 + depth * 1.9,
        vy: 0.28 + depth * 0.58,
        vx: (Math.random() - 0.5) * 0.3,
        phase: Math.random() * Math.PI * 2,
        rot: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.015,
        alpha: isOrb
          ? 0.28 + Math.random() * 0.24
          : isCrystal
          ? 0.35 + Math.random() * 0.32
          : 0.22 + depth * 0.42,
        depth,
        isOrb,
        isCrystal
      };
    });

    function drawSnowCrystal(x, y, radius, rotation, alpha) {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rotation);
      ctx.strokeStyle = `rgba(${particleRgb}, ${alpha})`;
      ctx.lineWidth = 0.9;
      ctx.beginPath();
      for (let arm = 0; arm < 3; arm++) {
        const angle = (arm * Math.PI) / 3;
        const dx = Math.cos(angle) * radius;
        const dy = Math.sin(angle) * radius;
        ctx.moveTo(-dx, -dy);
        ctx.lineTo(dx, dy);
      }
      ctx.stroke();
      ctx.restore();
    }

    function draw() {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.phase += 0.015;
        p.rot += p.rotSpeed;
        p.y += p.vy;
        p.x += p.vx + Math.sin(p.phase) * 0.32 + mouseDrift * p.depth;

        if (p.y > height + 14) {
          p.y = -14;
          p.x = Math.random() * width;
        }
        if (p.x > width + 14) p.x = -14;
        if (p.x < -14) p.x = width + 14;

        if (p.isOrb) {
          const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 3.6);
          grad.addColorStop(0, `rgba(${particleRgb}, ${p.alpha})`);
          grad.addColorStop(0.5, `rgba(${glowRgb}, ${p.alpha * 0.42})`);
          grad.addColorStop(1, `rgba(${glowRgb}, 0)`);
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r * 3.6, 0, Math.PI * 2);
          ctx.fill();
        } else if (p.isCrystal) {
          drawSnowCrystal(p.x, p.y, p.r, p.rot, p.alpha);
        } else {
          ctx.fillStyle = `rgba(${particleRgb}, ${p.alpha})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      requestAnimationFrame(draw);
    }

    requestAnimationFrame(draw);
  }

  // ========================================================================
  // KHỞI CHẠY ỨNG DỤNG
  // ========================================================================
  document.addEventListener('DOMContentLoaded', () => {
    initThemeSwitcher();
    hydrateLinks();
    initBackgroundVideo();
    hydrateCharacterImages();
    initWardrobeFilter();
    initLocations();
    renderNPCs();
    initQuotes();
    initLightbox();
    initScrollIndicators();
    initMobileMenu();

    observeRevealItems($$('.reveal-item'));

    const radioController = createRadioController();
    initGate(radioController);

    initCursorGlow();
    initSnowCanvas();
  });
})();