/* ==========================================================================
   THẨM KHUYNH HÒA — LOGIC TƯƠNG TÁC, GATE VIDEO AUDIO, VOICE & CANVAS TUYẾT
   (Đã tối ưu đầy đủ cho Android & iOS Safari/WebKit)
   ========================================================================== */

(function () {
  'use strict';

  const CONFIG = window.SITE_CONFIG || {};

  // Kiểm tra trình duyệt có cho phép chỉnh volume bằng JS không (iOS khóa read-only = 1)
  const canControlMediaVolume = (() => {
    try {
      const probe = document.createElement('audio');
      probe.volume = 0.5;
      return Math.abs(probe.volume - 0.5) < 0.01;
    } catch (err) {
      return false;
    }
  })();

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

  function formatDuration(seconds) {
    if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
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
  // 1. ĐƯỜNG DẪN NGOÀI, VIDEO NỀN CÓ TIẾNG Ở GATE & ẢNH NHÂN VẬT CHÍNH
  // ========================================================================
  function hydrateLinks() {
    const links = CONFIG.links || {};
    $$('[data-link]').forEach((el) => {
      const key = el.dataset.link;
      const targetUrl = links[key];

      if (targetUrl && targetUrl.trim()) {
        el.setAttribute('href', targetUrl.trim());
        el.addEventListener('click', (e) => {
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
    const gate = $('#gate-overlay');
    const soundBtn = $('#gate-video-sound-btn');

    const mediaCfg = CONFIG.media || {};
    const videoUrl = mediaCfg.bgVideo ? mediaCfg.bgVideo.trim() : '';
    const rawVol = Number(mediaCfg.bgVideoVolume);
    const targetVolume = Number.isFinite(rawVol) ? Math.min(1, Math.max(0, rawVol)) : 0.75;
    const gateOnly = mediaCfg.bgVideoGateOnly !== false;

    let userMuted = false;
    let fadeFrameId = null;
    let disarmAutoUnmute = null;

    if (video) {
      video.playsInline = true;
      video.setAttribute('playsinline', '');
      video.setAttribute('webkit-playsinline', '');
    }

    function updateSoundButton(isSoundOn, isWaitingTap = false) {
      if (!soundBtn) return;
      const glyph = $('.pill-glyph', soundBtn);
      const label = $('.sound-label', soundBtn);

      soundBtn.classList.toggle('is-active', isSoundOn);
      if (glyph) glyph.textContent = isSoundOn ? '♫' : '♪';
      if (label) {
        if (!videoUrl) {
          label.textContent = 'Tiếng video';
        } else if (isSoundOn) {
          label.textContent = 'Đang bật tiếng';
        } else {
          label.textContent = isWaitingTap ? 'Bật tiếng video' : 'Đã tắt tiếng';
        }
      }
    }

    function fadeVideoVolume(toVolume, durationMs, onComplete) {
      if (fadeFrameId) {
        cancelAnimationFrame(fadeFrameId);
        fadeFrameId = null;
      }

      if (!video || !canControlMediaVolume || durationMs <= 0) {
        if (video && canControlMediaVolume) video.volume = toVolume;
        if (onComplete) onComplete();
        return;
      }

      const fromVolume = video.volume;
      const startTime = performance.now();

      function step(now) {
        const progress = Math.min(1, (now - startTime) / durationMs);
        video.volume = Math.min(1, Math.max(0, fromVolume + (toVolume - fromVolume) * progress));
        if (progress < 1) {
          fadeFrameId = requestAnimationFrame(step);
        } else {
          fadeFrameId = null;
          if (onComplete) onComplete();
        }
      }

      fadeFrameId = requestAnimationFrame(step);
    }

    function clearAutoUnmute() {
      if (typeof disarmAutoUnmute === 'function') {
        disarmAutoUnmute();
        disarmAutoUnmute = null;
      }
    }

    function setVideoMutedState(shouldMute) {
      if (!video) return;
      video.muted = shouldMute;
      if (shouldMute) {
        video.setAttribute('muted', '');
      } else {
        video.removeAttribute('muted');
      }
    }

    function armAutoUnmute() {
      clearAutoUnmute();
      if (!gate || !video || !videoUrl) return;

      const onFirstGateInteraction = (e) => {
        if (gate.classList.contains('is-leaving') || userMuted) {
          clearAutoUnmute();
          return;
        }

        if (e.target.closest('#enter-site-btn, #enter-silent-btn')) {
          clearAutoUnmute();
          return;
        }

        if (e.target.closest('#gate-video-sound-btn')) {
          clearAutoUnmute();
          return;
        }

        clearAutoUnmute();
        setVideoMutedState(false);
        if (canControlMediaVolume) video.volume = 0;

        video
          .play()
          .then(() => {
            fadeVideoVolume(targetVolume, 320);
            updateSoundButton(true, false);
          })
          .catch(() => {
            // Một số bản iOS yêu cầu click trực tiếp thay vì touchend -> tiếp tục gắn nếu chưa mở được
            setVideoMutedState(true);
            video.play().catch(() => {});
          });
      };

      // Dùng click + touchend + keydown để tương thích chuẩn gesture trên cả iOS Safari & Android
      gate.addEventListener('click', onFirstGateInteraction);
      gate.addEventListener('touchend', onFirstGateInteraction, { passive: true });
      gate.addEventListener('keydown', onFirstGateInteraction);

      disarmAutoUnmute = () => {
        gate.removeEventListener('click', onFirstGateInteraction);
        gate.removeEventListener('touchend', onFirstGateInteraction);
        gate.removeEventListener('keydown', onFirstGateInteraction);
      };
    }

    if (soundBtn) {
      soundBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        clearAutoUnmute();

        if (!video || !videoUrl) {
          showToast('Chưa chèn đường dẫn video nền trong js/config.js.');
          return;
        }

        const currentlySilent =
          video.muted || video.paused || (canControlMediaVolume && video.volume === 0);

        if (currentlySilent) {
          userMuted = false;
          setVideoMutedState(false);
          if (canControlMediaVolume) video.volume = 0;

          video
            .play()
            .then(() => {
              fadeVideoVolume(targetVolume, 280);
              updateSoundButton(true, false);
            })
            .catch(() => {
              setVideoMutedState(true);
              showToast('Không thể phát tiếng video lúc này.');
            });
        } else {
          userMuted = true;
          fadeVideoVolume(0, 220, () => {
            setVideoMutedState(true);
          });
          updateSoundButton(false, false);
        }
      });
    }

    if (video && source && videoUrl) {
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

      // Thử phát có tiếng ngay khi vào Gate
      setVideoMutedState(false);
      if (canControlMediaVolume) video.volume = targetVolume;

      const playPromise = video.play();
      if (playPromise && typeof playPromise.then === 'function') {
        playPromise
          .then(() => {
            updateSoundButton(true, false);
          })
          .catch(() => {
            // Trình duyệt chặn tự phát có tiếng khi chưa tương tác -> chạy nền tắt tiếng và chờ chạm đầu tiên
            setVideoMutedState(true);
            if (canControlMediaVolume) video.volume = 0;
            video.play().catch(() => {});
            updateSoundButton(false, true);
            armAutoUnmute();
          });
      }
    } else {
      updateSoundButton(false, false);
    }

    return {
      onEnterMain(withMusic) {
        clearAutoUnmute();
        if (!video || !videoUrl) return;

        if (gateOnly || withMusic) {
          if (!video.muted) {
            fadeVideoVolume(0, 520, () => {
              setVideoMutedState(true);
            });
          }
          updateSoundButton(false, false);
        } else if (!userMuted) {
          setVideoMutedState(false);
          video.play().catch(() => {});
          fadeVideoVolume(targetVolume, 400);
          updateSoundButton(true, false);
        }
      },
      onReturnToGate() {
        if (!video || !videoUrl) return;

        if (!userMuted) {
          setVideoMutedState(false);
          if (canControlMediaVolume) video.volume = 0;
          video
            .play()
            .then(() => {
              fadeVideoVolume(targetVolume, 500);
              updateSoundButton(true, false);
            })
            .catch(() => {
              setVideoMutedState(true);
              video.play().catch(() => {});
              updateSoundButton(false, true);
              armAutoUnmute();
            });
        } else {
          updateSoundButton(false, false);
        }
      },
      muteForMedia() {
        if (!video || video.muted) return;
        fadeVideoVolume(0, 320, () => {
          setVideoMutedState(true);
        });
        updateSoundButton(false, false);
      }
    };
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
        { threshold: 0.1, rootMargin: '0px 0px -30px 0px' }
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
  // 9. TRÌNH PHÁT AUDIO TRÊN THANH HEADER (TƯƠNG THÍCH ANDROID & iOS)
  // ========================================================================
  function createRadioController(videoAudioController) {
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
    let userVolume = Number(volEl ? volEl.value : 0.65) || 0.65;
    let isDucked = false;
    let pausedByVoice = false;

    if (dock && !canControlMediaVolume) {
      dock.classList.add('is-volume-locked');
    }

    function applyEffectiveVolume() {
      if (!audio || !canControlMediaVolume) return;
      audio.volume = isDucked ? Math.min(userVolume, 0.14) : userVolume;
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

      pausedByVoice = false;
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
      applyEffectiveVolume();

      if (autoPlay) {
        if (videoAudioController) videoAudioController.muteForMedia();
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

      pausedByVoice = false;

      if (audio.paused) {
        if (videoAudioController) videoAudioController.muteForMedia();
        applyEffectiveVolume();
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
      applyEffectiveVolume();
      volEl.addEventListener('input', () => {
        userVolume = Number(volEl.value);
        applyEffectiveVolume();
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
        if (Number.isFinite(audio.duration) && audio.duration > 0) {
          const preview = (Number(seekEl.value) / 100) * audio.duration;
          if (curTimeEl) curTimeEl.textContent = formatDuration(preview);
        }
      });

      const commitSeek = () => {
        if (Number.isFinite(audio.duration) && audio.duration > 0) {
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
        if (durationEl && Number.isFinite(audio.duration)) {
          durationEl.textContent = formatDuration(audio.duration);
        }
      });

      audio.addEventListener('timeupdate', () => {
        if (!isSeeking && Number.isFinite(audio.duration) && audio.duration > 0 && seekEl) {
          seekEl.value = (audio.currentTime / audio.duration) * 100;
          if (curTimeEl) curTimeEl.textContent = formatDuration(audio.currentTime);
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
      pause() {
        pausedByVoice = false;
        if (audio && !audio.paused) {
          audio.pause();
          updatePlayingState(false);
        }
      },
      collapse() {
        setDropdownOpen(false);
      },
      duckForVoice() {
        if (canControlMediaVolume) {
          isDucked = true;
          applyEffectiveVolume();
        } else if (audio && !audio.paused) {
          // Trên iOS không giảm volume được bằng JS -> tạm dừng Radio để Voice không bị đè tiếng
          pausedByVoice = true;
          audio.pause();
          updatePlayingState(false);
        }
      },
      restoreFromVoice() {
        if (canControlMediaVolume) {
          isDucked = false;
          applyEffectiveVolume();
        } else if (pausedByVoice && audio) {
          pausedByVoice = false;
          audio
            .play()
            .then(() => updatePlayingState(true))
            .catch(() => updatePlayingState(false));
        }
      }
    };
  }

  // ========================================================================
  // 10. VOICE CỦA THẨM KHUYNH HÒA (Mục 柒 · 声韵)
  // ========================================================================
  function initVoiceShowcase(radioController, videoAudioController) {
    const grid = $('#voice-grid');
    const audio = $('#voice-audio');
    const playAllBtn = $('#voice-play-all-btn');
    const stopBtn = $('#voice-stop-btn');
    const samples = Array.isArray(CONFIG.voiceSamples) ? CONFIG.voiceSamples : [];

    if (!grid || !audio) return { stopAll() {} };

    grid.innerHTML = samples
      .map((item, idx) => {
        const delay = (idx % 3) * 85;
        return `
          <article class="voice-card glass-block reveal-item" data-delay="${delay}" data-voice-idx="${idx}">
            <div class="voice-card-head">
              <div class="voice-meta">
                <span class="voice-hanzi-tag">${escapeHtml(item.hanzi || '声')}</span>
                <span class="voice-context-tag">${escapeHtml(item.context || '')}</span>
              </div>
              <div class="voice-bars" aria-hidden="true">
                <i></i><i></i><i></i><i></i><i></i>
              </div>
            </div>

            <h4 class="voice-title">${escapeHtml(item.title)}</h4>
            <p class="voice-transcript">“${escapeHtml(item.transcript)}”</p>

            <div class="voice-player-bar">
              <button type="button" class="voice-play-btn" data-voice-toggle="${idx}">▶ Nghe thoại</button>
              <input type="range" class="radio-slider voice-seek" min="0" max="100" value="0" aria-label="Tiến độ đoạn thoại" />
              <span class="voice-time">0:00</span>
            </div>
          </article>
        `;
      })
      .join('');

    const cards = $$('.voice-card', grid);
    observeRevealItems(cards);

    let activeIdx = -1;
    let playQueueMode = false;
    let isSeekingVoice = false;

    function resetCardUI(idx) {
      if (idx < 0 || !cards[idx]) return;
      const card = cards[idx];
      card.classList.remove('is-playing');
      const btn = $('[data-voice-toggle]', card);
      const seek = $('.voice-seek', card);
      const timeEl = $('.voice-time', card);
      if (btn) btn.textContent = '▶ Nghe thoại';
      if (seek) seek.value = 0;
      if (timeEl) timeEl.textContent = '0:00';
    }

    function stopAllVoice() {
      playQueueMode = false;
      audio.pause();
      audio.removeAttribute('src');
      audio.load();
      if (activeIdx !== -1) {
        resetCardUI(activeIdx);
        activeIdx = -1;
      }
      if (radioController) radioController.restoreFromVoice();
    }

    function playVoiceAt(idx) {
      const item = samples[idx];
      if (!item || !cards[idx]) return;

      if (!item.src || !item.src.trim()) {
        showToast('Chưa chèn đường dẫn file thoại cho câu này trong js/config.js.');
        return;
      }

      if (activeIdx !== -1 && activeIdx !== idx) {
        resetCardUI(activeIdx);
      }

      const card = cards[idx];
      const btn = $('[data-voice-toggle]', card);

      if (activeIdx === idx && audio.getAttribute('src')) {
        if (audio.paused) {
          if (videoAudioController) videoAudioController.muteForMedia();
          if (radioController) radioController.duckForVoice();
          audio
            .play()
            .then(() => {
              card.classList.add('is-playing');
              if (btn) btn.textContent = '❚❚ Tạm dừng';
            })
            .catch(() => showToast('Không thể phát file thoại lúc này.'));
        } else {
          audio.pause();
          card.classList.remove('is-playing');
          if (btn) btn.textContent = '▶ Tiếp tục';
          if (radioController) radioController.restoreFromVoice();
        }
        return;
      }

      activeIdx = idx;
      audio.src = item.src.trim();
      audio.load();

      if (videoAudioController) videoAudioController.muteForMedia();
      if (radioController) radioController.duckForVoice();

      audio
        .play()
        .then(() => {
          card.classList.add('is-playing');
          if (btn) btn.textContent = '❚❚ Tạm dừng';
        })
        .catch(() => {
          resetCardUI(idx);
          activeIdx = -1;
          if (radioController) radioController.restoreFromVoice();
          showToast('Không thể phát file thoại này, hãy kiểm tra lại đường dẫn.');
        });
    }

    cards.forEach((card, idx) => {
      const toggleBtn = $('[data-voice-toggle]', card);
      const seekEl = $('.voice-seek', card);
      const timeEl = $('.voice-time', card);

      if (toggleBtn) {
        toggleBtn.addEventListener('click', () => {
          playQueueMode = false;
          playVoiceAt(idx);
        });
      }

      if (seekEl) {
        seekEl.addEventListener('mousedown', () => {
          isSeekingVoice = true;
        });
        seekEl.addEventListener('touchstart', () => {
          isSeekingVoice = true;
        }, { passive: true });

        seekEl.addEventListener('input', () => {
          if (activeIdx !== idx || !Number.isFinite(audio.duration) || audio.duration <= 0) {
            seekEl.value = 0;
            return;
          }
          const preview = (Number(seekEl.value) / 100) * audio.duration;
          if (timeEl) timeEl.textContent = formatDuration(preview);
        });

        const commitVoiceSeek = () => {
          if (activeIdx === idx && Number.isFinite(audio.duration) && audio.duration > 0) {
            audio.currentTime = (Number(seekEl.value) / 100) * audio.duration;
          }
          isSeekingVoice = false;
        };

        seekEl.addEventListener('change', commitVoiceSeek);
        seekEl.addEventListener('mouseup', commitVoiceSeek);
        seekEl.addEventListener('touchend', commitVoiceSeek);
      }
    });

    audio.addEventListener('loadedmetadata', () => {
      if (activeIdx !== -1 && cards[activeIdx] && Number.isFinite(audio.duration)) {
        const timeEl = $('.voice-time', cards[activeIdx]);
        if (timeEl) timeEl.textContent = formatDuration(audio.duration);
      }
    });

    audio.addEventListener('timeupdate', () => {
      if (
        isSeekingVoice ||
        activeIdx === -1 ||
        !cards[activeIdx] ||
        !Number.isFinite(audio.duration) ||
        audio.duration <= 0
      ) {
        return;
      }
      const seekEl = $('.voice-seek', cards[activeIdx]);
      const timeEl = $('.voice-time', cards[activeIdx]);
      if (seekEl) seekEl.value = (audio.currentTime / audio.duration) * 100;
      if (timeEl) timeEl.textContent = formatDuration(audio.currentTime);
    });

    audio.addEventListener('ended', () => {
      const finishedIdx = activeIdx;
      resetCardUI(finishedIdx);

      if (playQueueMode) {
        const nextIdx = samples.findIndex((s, i) => i > finishedIdx && s && s.src && s.src.trim());
        if (nextIdx !== -1) {
          playVoiceAt(nextIdx);
          return;
        }
      }

      activeIdx = -1;
      playQueueMode = false;
      if (radioController) radioController.restoreFromVoice();
    });

    if (playAllBtn) {
      playAllBtn.addEventListener('click', () => {
        const firstValid = samples.findIndex((s) => s && s.src && s.src.trim());
        if (firstValid === -1) {
          showToast('Chưa có file thoại nào được gắn link trong js/config.js.');
          return;
        }
        playQueueMode = true;
        playVoiceAt(firstValid);
      });
    }

    if (stopBtn) {
      stopBtn.addEventListener('click', stopAllVoice);
    }

    return { stopAll: stopAllVoice };
  }

  // ========================================================================
  // 11. HƯỚNG DẪN ĐIỀN & MẪU HỒ SƠ USER SẴN ĐỂ SAO CHÉP (Mục 捌 · 笺注)
  // ========================================================================
  function copyTextSafely(text) {
    // Dùng phần tử tạm ngoài màn hình để không kích hoạt bàn phím ảo trên iPhone/Android
    const helper = document.createElement('textarea');
    helper.value = text;
    helper.setAttribute('readonly', '');
    helper.style.position = 'fixed';
    helper.style.top = '-9999px';
    helper.style.left = '-9999px';
    helper.style.fontSize = '16px';
    helper.style.opacity = '0';
    document.body.appendChild(helper);

    helper.focus({ preventScroll: true });
    helper.select();
    helper.setSelectionRange(0, text.length);

    let ok = false;
    try {
      ok = document.execCommand('copy');
    } catch (err) {
      ok = false;
    }

    document.body.removeChild(helper);
    if (window.getSelection) {
      window.getSelection().removeAllRanges();
    }
    return ok;
  }

  function initGuideAndTemplate() {
    const editor = $('#profile-template-editor');
    const toggleEditBtn = $('#toggle-edit-template-btn');
    const resetBtn = $('#reset-template-btn');
    const copyBtn = $('#copy-template-btn');

    if (!editor) return;

    const defaultTemplate = CONFIG.userProfileTemplate || '';
    editor.value = defaultTemplate;

    if (toggleEditBtn) {
      toggleEditBtn.addEventListener('click', () => {
        const willEdit = editor.readOnly;
        editor.readOnly = !willEdit;
        editor.classList.toggle('is-editing', willEdit);
        toggleEditBtn.classList.toggle('is-active', willEdit);

        const spans = $$('span', toggleEditBtn);
        if (spans[1]) {
          spans[1].textContent = willEdit ? 'Khóa chỉnh sửa' : 'Điền trực tiếp';
        }

        if (willEdit) {
          editor.focus();
          showToast('Bạn có thể điền trực tiếp vào khung hồ sơ rồi bấm Sao chép.');
        }
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        editor.value = defaultTemplate;
        showToast('Đã khôi phục lại mẫu hồ sơ ban đầu.');
      });
    }

    if (copyBtn) {
      let copyTimer = null;

      copyBtn.addEventListener('click', async () => {
        const textToCopy = editor.value || '';
        if (!textToCopy.trim()) return;

        let copied = false;
        if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
          try {
            await navigator.clipboard.writeText(textToCopy);
            copied = true;
          } catch (err) {
            copied = false;
          }
        }

        if (!copied) {
          copied = copyTextSafely(textToCopy);
        }

        if (copied) {
          copyBtn.classList.add('is-copied');
          const labelSpan = $$('span', copyBtn)[1];
          if (labelSpan) labelSpan.textContent = '✓ Đã sao chép';

          if (copyTimer) clearTimeout(copyTimer);
          copyTimer = setTimeout(() => {
            copyBtn.classList.remove('is-copied');
            if (labelSpan) labelSpan.textContent = 'Sao chép mẫu';
          }, 2000);

          showToast('Đã sao chép mẫu hồ sơ vào bộ nhớ tạm.');
        } else {
          showToast('Trình duyệt không hỗ trợ tự sao chép, bạn hãy chọn toàn bộ rồi copy.');
        }
      });
    }
  }

  // ========================================================================
  // 12. CỔNG GATE & NÚT MỞ LẠI GATE INTRO
  // ========================================================================
  function initGate(radioController, voiceController, videoAudioController) {
    const gate = $('#gate-overlay');
    const enterBtn = $('#enter-site-btn');
    const silentBtn = $('#enter-silent-btn');
    const reopenBtn = $('#reopen-gate-btn');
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

      if (videoAudioController) {
        videoAudioController.onEnterMain(withMusic);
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
      if (radioController) {
        radioController.collapse();
        radioController.pause();
      }
      if (voiceController) {
        voiceController.stopAll();
      }

      gate.style.display = 'flex';
      void gate.offsetWidth;
      gate.classList.remove('is-leaving');
      document.body.classList.add('is-locked');

      if (videoAudioController) {
        videoAudioController.onReturnToGate();
      }
    }

    if (enterBtn) enterBtn.addEventListener('click', () => openGate(true));
    if (silentBtn) silentBtn.addEventListener('click', () => openGate(false));
    if (reopenBtn) reopenBtn.addEventListener('click', reopenGate);
  }

  // ========================================================================
  // 13. HIỆU ỨNG CON TRỎ & CANVAS TUYẾT RƠI NHIỀU TẦNG (CHUẨN RETINA MOBILE)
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
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    readThemeColors();
    resize();

    window.addEventListener('resize', resize);
    window.addEventListener('orientationchange', () => {
      setTimeout(resize, 150);
    });
    window.addEventListener('themechange', () => {
      setTimeout(readThemeColors, 60);
    });

    if (window.matchMedia('(hover: hover)').matches) {
      window.addEventListener('mousemove', (e) => {
        const norm = (e.clientX / (width || 1)) - 0.5;
        mouseDrift = norm * 0.65;
      }, { passive: true });
    }

    const isMobileViewport = width <= 768;
    const count = isMobileViewport
      ? Math.min(62, Math.max(36, Math.floor(width / 10)))
      : Math.min(115, Math.max(60, Math.floor(width / 15)));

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
    const videoAudioController = initBackgroundVideo();
    hydrateCharacterImages();
    initWardrobeFilter();
    initLocations();
    renderNPCs();
    initQuotes();
    initLightbox();
    initScrollIndicators();
    initMobileMenu();

    observeRevealItems($$('.reveal-item'));

    const radioController = createRadioController(videoAudioController);
    const voiceController = initVoiceShowcase(radioController, videoAudioController);
    initGuideAndTemplate();
    initGate(radioController, voiceController, videoAudioController);

    initCursorGlow();
    initSnowCanvas();
  });
})();