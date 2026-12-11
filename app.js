/* ==========================================================================
   Radian v1.2.4 — Commercial Website Controller
   Configure your direct Setup.exe download link & Telegram URL below
   ========================================================================== */

(() => {
  'use strict';

  // === SITE CONFIGURATION (exact installers shipped with Radian v1.2.4) ===
  const SITE_CONFIG = {
    platforms: {
      win: {
        url: './downloads/Radian-1.2.4-Setup.exe',
        filename: 'Radian-1.2.4-Setup.exe'
      },
      mac: {
        url: './downloads/Radian-1.2.4-macOS.dmg',
        filename: 'Radian-1.2.4-macOS.dmg'
      }
    },
    hasDirectFile: true, // 1-click download on Desktop, Telegram/copy-link kept for mobile
    telegramUrl: 'https://t.me/sillkiin'
  };

  const i18n = window.RADIAN_I18N;
  const t = (key) => (i18n ? i18n.t(key) : key);

  // --- Detect Mobile / Threads In-App Context & Desktop OS ---
  const isMobileUA = /Android|iPhone|iPad|iPod|Mobile|Threads|Instagram/i.test(navigator.userAgent);
  const isMacDesktopUA = !isMobileUA && /Mac|Macintosh/i.test(navigator.platform || navigator.userAgent || '');
  let activeOS = isMacDesktopUA ? 'mac' : 'win';
  const isMobileScreen = () => window.matchMedia('(max-width: 680px)').matches;
  const isMobileContext = () => isMobileUA || isMobileScreen();

  function syncPlatformUI() {
    const isMac = activeOS === 'mac';
    document.querySelectorAll('[data-os-tab]').forEach((tab) => {
      const selected = tab.dataset.osTab === activeOS;
      tab.setAttribute('aria-selected', String(selected));
      tab.setAttribute('tabindex', selected ? '0' : '-1');
    });

    const heroDlLabel = document.getElementById('hero-dl-label');
    if (heroDlLabel) {
      heroDlLabel.textContent = t(isMac ? 'hero.ctaDownloadMac' : 'hero.ctaDownloadWin');
    }

    const offerWinBtn = document.getElementById('offer-dl-win');
    const offerMacBtn = document.getElementById('offer-dl-mac');
    if (offerWinBtn && offerMacBtn) {
      offerWinBtn.classList.toggle('btn-primary', !isMac);
      offerWinBtn.classList.toggle('btn-secondary', isMac);
      offerMacBtn.classList.toggle('btn-primary', isMac);
      offerMacBtn.classList.toggle('btn-secondary', !isMac);
    }

    const st1Title = document.getElementById('offer-st1-title');
    const st1Text = document.getElementById('offer-st1-text');
    if (st1Title) st1Title.textContent = t(isMac ? 'offer.st1TitleMac' : 'offer.st1TitleWin');
    if (st1Text) st1Text.textContent = t(isMac ? 'offer.st1TextMac' : 'offer.st1TextWin');

    const modalWin = document.getElementById('dl-direct-win');
    const modalMac = document.getElementById('dl-direct-mac');
    if (modalWin && modalMac) {
      modalWin.classList.toggle('btn-primary', !isMac);
      modalWin.classList.toggle('btn-secondary', isMac);
      modalMac.classList.toggle('btn-primary', isMac);
      modalMac.classList.toggle('btn-secondary', !isMac);
    }
  }

  function setActiveOS(osKey) {
    activeOS = osKey === 'mac' ? 'mac' : 'win';
    syncPlatformUI();
    syncDeviceCTA();
  }

  // Accessible OS tablists with roving keyboard navigation
  document.querySelectorAll('[data-os-switcher]').forEach((group) => {
    const tabs = Array.from(group.querySelectorAll('[data-os-tab]'));
    tabs.forEach((tab, idx) => {
      tab.addEventListener('click', () => setActiveOS(tab.dataset.osTab));
      tab.addEventListener('keydown', (e) => {
        let nextIdx = -1;
        if (e.key === 'ArrowRight') nextIdx = (idx + 1) % tabs.length;
        else if (e.key === 'ArrowLeft') nextIdx = (idx - 1 + tabs.length) % tabs.length;
        else if (e.key === 'Home') nextIdx = 0;
        else if (e.key === 'End') nextIdx = tabs.length - 1;
        if (nextIdx >= 0) {
          e.preventDefault();
          tabs[nextIdx].focus();
          setActiveOS(tabs[nextIdx].dataset.osTab);
        }
      });
    });
  });

  function syncDeviceCTA() {
    const mobile = isMobileContext();
    document.body.classList.toggle('is-mobile-device', mobile);

    const heroSubnote = document.getElementById('hero-subnote');
    if (heroSubnote) {
      heroSubnote.textContent = t(mobile ? 'hero.subnoteMobile' : (activeOS === 'mac' ? 'hero.subnoteMac' : 'hero.subnoteWin'));
    }

    const dlDesc = document.getElementById('dl-modal-desc');
    if (dlDesc) {
      dlDesc.textContent = t(mobile ? 'dlModal.descMobile' : 'dlModal.descDesktop');
    }

    // Highlight Telegram as primary luminous button on mobile, Download on desktop
    const heroRow = document.getElementById('hero-cta-row');
    if (heroRow) {
      const dlBtn = heroRow.querySelector('[data-cta="download"]');
      const tgBtn = heroRow.querySelector('[data-cta="telegram"]');
      if (dlBtn && tgBtn) {
        dlBtn.classList.toggle('btn-primary', !mobile);
        dlBtn.classList.toggle('btn-secondary', mobile);
        tgBtn.classList.toggle('btn-primary', mobile);
        tgBtn.classList.toggle('btn-secondary', !mobile);
      }
    }
  }

  // --- Theme Switcher (Midnight Studio Dark default) ---
  const btnTheme = document.getElementById('btn-theme');

  function setTheme(theme) {
    const valid = theme === 'light' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', valid);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute('content', valid === 'dark' ? '#141833' : '#eef2f8');
    try { localStorage.setItem('radian_site_theme', valid); } catch (_) {}
  }

  btnTheme?.addEventListener('click', () => {
    const cur = document.documentElement.getAttribute('data-theme') || 'dark';
    setTheme(cur === 'dark' ? 'light' : 'dark');
  });

  try {
    const savedTheme = localStorage.getItem('radian_site_theme');
    if (savedTheme === 'light' || savedTheme === 'dark') setTheme(savedTheme);
  } catch (_) {}

  // --- Language Switcher ---
  const btnLang = document.getElementById('btn-lang');
  btnLang?.addEventListener('click', () => {
    if (!i18n) return;
    const next = i18n.getLang() === 'ru' ? 'en' : 'ru';
    i18n.applyLang(next, { persist: true, updateUrl: true });
  });

  // --- Interactive Screenshot Galleries ---
  document.querySelectorAll('.seg-tabs[data-gallery]').forEach((group) => {
    const key = group.dataset.gallery;
    const buttons = Array.from(group.querySelectorAll('.seg-tab'));
    const imgEl = document.getElementById(`img-${key}`);
    const capEl = document.getElementById(`cap-${key}`);

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        buttons.forEach((b) => {
          b.classList.remove('active');
          b.setAttribute('aria-selected', 'false');
        });
        btn.classList.add('active');
        btn.setAttribute('aria-selected', 'true');

        if (imgEl) {
          imgEl.classList.add('is-switching');
          const nextSrc = btn.dataset.img;
          const nextCap = btn.dataset.cap || '';
          const stage = imgEl.closest('.shot-stage');
          const isDialog = /02_search_source_drawer|04_dialog_|06_dialog_/.test(nextSrc);
          setTimeout(() => {
            if (stage) stage.classList.toggle('is-dialog', isDialog);
            imgEl.setAttribute('src', nextSrc);
            if (capEl) capEl.textContent = nextCap;
            requestAnimationFrame(() => imgEl.classList.remove('is-switching'));
          }, 150);
        }
      });
    });
  });

  // --- Interactive Flow Stepper + Guided Cycle Tour (How It Works) ---
  const flowButtons = Array.from(document.querySelectorAll('[data-step]'));
  const flowDetailText = document.getElementById('flow-detail-text');
  const btnFlowTour = document.getElementById('btn-flow-tour');
  const flowOrder = ['query', 'understand', 'verify', 'verified', 'clarify', 'source', 'guard'];
  let activeFlowKey = 'query';
  let flowTourTimer = null;
  let flowAutoPlayed = false;

  function updateFlowTourButton() {
    if (!btnFlowTour) return;
    const playing = Boolean(flowTourTimer);
    btnFlowTour.classList.toggle('is-playing', playing);
    btnFlowTour.textContent = t(playing ? 'how.tourStop' : 'how.tourPlay');
  }

  function stopFlowTour() {
    if (flowTourTimer) {
      clearInterval(flowTourTimer);
      flowTourTimer = null;
      updateFlowTourButton();
    }
  }

  function selectFlowStep(key, { animate = true } = {}) {
    activeFlowKey = key;
    flowButtons.forEach((btn) => {
      const match = btn.dataset.step === key;
      if (btn.classList.contains('flow-step')) {
        btn.classList.toggle('active', match);
        btn.setAttribute('aria-selected', String(match));
      } else if (btn.classList.contains('status-card')) {
        btn.classList.toggle('active-status', match);
      }
    });
    const details = i18n ? i18n.getFlowDetails() : {};
    if (flowDetailText && details[key]) {
      if (!animate) {
        flowDetailText.innerHTML = details[key];
      } else {
        flowDetailText.classList.add('is-fading');
        setTimeout(() => {
          flowDetailText.innerHTML = details[key];
          flowDetailText.classList.remove('is-fading');
        }, 120);
      }
    }
  }

  function startFlowTour(sequence = flowOrder) {
    stopFlowTour();
    let idx = 0;
    selectFlowStep(sequence[0]);
    flowTourTimer = setInterval(() => {
      idx += 1;
      if (idx >= sequence.length) {
        stopFlowTour();
        return;
      }
      selectFlowStep(sequence[idx]);
    }, 1500);
    updateFlowTourButton();
  }

  flowButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      stopFlowTour();
      selectFlowStep(btn.dataset.step);
    });
  });

  btnFlowTour?.addEventListener('click', () => {
    if (flowTourTimer) stopFlowTour();
    else startFlowTour(flowOrder);
  });

  // --- Mobile Comparison Competitor Switcher ---
  const cmpTable = document.getElementById('compare-table');
  const cmpTabs = Array.from(document.querySelectorAll('#mobile-cmp-tabs .seg-tab'));
  cmpTabs.forEach((btn) => {
    btn.addEventListener('click', () => {
      cmpTabs.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      if (cmpTable) cmpTable.setAttribute('data-mobile-col', btn.dataset.col);
    });
  });

  // --- Lightbox Modal ---
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCap = document.getElementById('lightbox-cap');
  const lightboxClose = document.getElementById('lightbox-close');
  let lightboxSourceFrame = null;

  function openLightbox(src, caption, sourceFrame = null) {
    lightboxSourceFrame = sourceFrame;
    lightboxImg.setAttribute('src', src);
    lightboxCap.textContent = caption || '';
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
    lightboxSourceFrame = null;
    document.body.style.overflow = '';
  }

  lightboxClose?.addEventListener('click', closeLightbox);
  lightbox?.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  document.querySelectorAll('.shot-frame').forEach((frame) => {
    frame.addEventListener('click', () => {
      const img = frame.querySelector('img[src*="assets/screenshots/"]') || frame.querySelector('img');
      const capEl = frame.querySelector('.shot-caption span');
      if (img) openLightbox(img.getAttribute('src'), capEl ? capEl.textContent : img.alt, frame);
    });
  });

  document.querySelectorAll('[data-zoom-for]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-zoom-for');
      const frame = document.querySelector(`.shot-frame[data-lightbox-target="${target}"]`);
      if (frame) frame.click();
    });
  });

  // --- Download Helper Modal (Windows & macOS) ---
  const dlModal = document.getElementById('download-modal');
  const dlModalClose = document.getElementById('dl-modal-close');
  const dlDirectWin = document.getElementById('dl-direct-win');
  const dlDirectMac = document.getElementById('dl-direct-mac');
  const btnCopyLink = document.getElementById('btn-copy-link');
  const dlCopyStatus = document.getElementById('dl-copy-status');

  if (dlDirectWin) {
    dlDirectWin.setAttribute('href', SITE_CONFIG.platforms.win.url);
    dlDirectWin.setAttribute('download', SITE_CONFIG.platforms.win.filename);
  }
  if (dlDirectMac) {
    dlDirectMac.setAttribute('href', SITE_CONFIG.platforms.mac.url);
    dlDirectMac.setAttribute('download', SITE_CONFIG.platforms.mac.filename);
  }

  function openDownloadModal(osOverride = null) {
    const targetOs = osOverride === 'mac' || osOverride === 'win' ? osOverride : activeOS;
    if (SITE_CONFIG.hasDirectFile && !isMobileContext() && osOverride !== 'modal') {
      const fileCfg = SITE_CONFIG.platforms[targetOs] || SITE_CONFIG.platforms.win;
      window.location.href = fileCfg.url;
      return;
    }
    if (dlCopyStatus) dlCopyStatus.textContent = '';
    syncPlatformUI();
    dlModal.classList.add('open');
    dlModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeDownloadModal() {
    dlModal.classList.remove('open');
    dlModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('.js-download-trigger').forEach((btn) => {
    btn.addEventListener('click', () => {
      const explicitOs = btn.dataset.os || null;
      if (explicitOs === 'win' || explicitOs === 'mac') {
        activeOS = explicitOs;
        syncPlatformUI();
      }
      openDownloadModal(explicitOs);
    });
  });

  dlModalClose?.addEventListener('click', closeDownloadModal);
  dlModal?.addEventListener('click', (e) => {
    if (e.target === dlModal) closeDownloadModal();
  });

  btnCopyLink?.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      if (dlCopyStatus) dlCopyStatus.textContent = t('dlModal.copied');
    } catch (_) {
      if (dlCopyStatus) dlCopyStatus.textContent = t('dlModal.copyFail');
    }
  });

  // --- Legal & Privacy Modal ---
  const legalModal = document.getElementById('legal-modal');
  const legalOpen = document.getElementById('btn-legal-open');
  const legalClose = document.getElementById('legal-modal-close');

  function openLegalModal() {
    if (!legalModal) return;
    legalModal.classList.add('open');
    legalModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeLegalModal() {
    if (!legalModal) return;
    legalModal.classList.remove('open');
    legalModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  legalOpen?.addEventListener('click', openLegalModal);
  legalClose?.addEventListener('click', closeLegalModal);
  legalModal?.addEventListener('click', (e) => {
    if (e.target === legalModal) closeLegalModal();
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (lightbox?.classList.contains('open')) closeLightbox();
      if (dlModal?.classList.contains('open')) closeDownloadModal();
      if (legalModal?.classList.contains('open')) closeLegalModal();
    }
  });

  // --- Smart Auto-Hiding Header (Headroom: hide on scroll down, reveal on scroll up) ---
  const siteHeader = document.getElementById('site-header');
  if (siteHeader) {
    let lastY = window.scrollY || 0;
    let ticking = false;

    function updateHeaderVisibility() {
      ticking = false;
      const y = window.scrollY || 0;
      const delta = y - lastY;
      const anyModalOpen = Boolean(document.querySelector('.modal-backdrop.open'));
      const headerFocused = siteHeader.matches(':focus-within');

      if (y < 90 || anyModalOpen || headerFocused) {
        siteHeader.classList.remove('is-hidden');
      } else if (delta > 8) {
        siteHeader.classList.add('is-hidden');
      } else if (delta < -6) {
        siteHeader.classList.remove('is-hidden');
      }
      lastY = y;
    }

    window.addEventListener('scroll', () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updateHeaderVisibility);
      }
    }, { passive: true });
  }

  // --- Sticky Mobile CTA Bar (appears after scrolling past Hero CTAs) ---
  const stickyBar = document.getElementById('mobile-sticky-bar');
  const heroSection = document.getElementById('hero');
  if (stickyBar && heroSection && 'IntersectionObserver' in window) {
    const heroObs = new IntersectionObserver(
      (entries) => {
        const passedHero = !entries[0].isIntersecting;
        stickyBar.classList.toggle('visible', passedHero);
        stickyBar.setAttribute('aria-hidden', String(!passedHero));
      },
      { threshold: 0.15 }
    );
    heroObs.observe(heroSection);
  }

  // --- Cursor-Reactive Spotlight Borders & Damped 3D Hero Tilt (Desktop Hover) ---
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hasFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  if (hasFinePointer && !prefersReducedMotion) {
    document.querySelectorAll('.glass-card').forEach((card) => {
      card.addEventListener('pointermove', (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
        card.style.setProperty('--my', `${e.clientY - rect.top}px`);
      }, { passive: true });
    });

    const heroShell = document.querySelector('.hero-window-shell');
    const heroStage = document.querySelector('.hero-stage');
    if (heroShell && heroStage) {
      heroStage.addEventListener('pointermove', (e) => {
        const rect = heroStage.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / rect.width - 0.5;
        const ny = (e.clientY - rect.top) / rect.height - 0.5;
        const rx = (-ny * 3.2).toFixed(2);
        const ry = (nx * 3.8).toFixed(2);
        heroShell.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg)`;
      }, { passive: true });

      heroStage.addEventListener('pointerleave', () => {
        heroShell.style.transform = '';
      });
    }
  }

  // --- GSAP 3 + ScrollTrigger Choreography (with safe IntersectionObserver fallback) ---
  function animateKpiCounters() {
    document.querySelectorAll('.kpi-num[data-count]').forEach((el) => {
      if (el.dataset.counted === '1') return;
      el.dataset.counted = '1';
      const target = Number(el.dataset.count);
      const prefix = el.dataset.prefix || '';
      const suffix = el.dataset.suffix || '';
      const lang = i18n ? i18n.getLang() : 'ru';
      const localizedSuffix = suffix === ' мс' && lang === 'en' ? ' ms' : suffix;
      if (prefersReducedMotion || !target) {
        el.textContent = `${prefix}${target}${localizedSuffix}`;
        return;
      }
      const obj = { val: 0 };
      if (window.gsap) {
        window.gsap.to(obj, {
          val: target,
          duration: 0.9,
          ease: 'power3.out',
          onUpdate: () => {
            el.textContent = `${prefix}${Math.round(obj.val)}${localizedSuffix}`;
          }
        });
      }
    });
  }

  function initMotion() {
    const reveals = Array.from(document.querySelectorAll('.reveal'));
    if (prefersReducedMotion) {
      reveals.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    if (window.gsap && window.ScrollTrigger) {
      const { gsap, ScrollTrigger } = window;
      gsap.registerPlugin(ScrollTrigger);

      // Make CSS reveal transition defer to GSAP so there is zero double-animation
      reveals.forEach((el) => {
        el.classList.add('is-visible');
        el.style.transition = 'none';
      });

      // Hero entrance: full cycle < 1.2s; product UI animates in from the first frame.
      // Only GPU-friendly properties (transform, opacity) are used.
      const heroTl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      heroTl
        .from('.hero-window-shell', { y: 18, scale: 0.995, opacity: 0, duration: 0.55, clearProps: 'transform' }, 0)
        .from('.hero-pill', { y: 10, opacity: 0, duration: 0.30 }, 0)
        .from('.hero-title', { y: 18, opacity: 0, duration: 0.38 }, 0.05)
        .from('.hero-lead', { y: 14, opacity: 0, duration: 0.34 }, 0.12)
        .from('.hero-cta-row', { y: 12, opacity: 0, duration: 0.32 }, 0.20)
        .from('.float-chip-left', { x: -16, opacity: 0, duration: 0.30 }, 0.40)
        .from('.float-chip-right', { x: 16, opacity: 0, duration: 0.30 }, 0.40);

      // KPI counters + stagger
      const kpiGrid = document.querySelector('.kpi-grid');
      if (kpiGrid) {
        gsap.from('.kpi-card', {
          y: 22,
          opacity: 0,
          duration: 0.52,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: kpiGrid,
            start: 'top 88%',
            once: true,
            onEnter: animateKpiCounters
          }
        });
      }

      // Reading progress bar (GPU scaleX, zero layout thrash)
      const progressBar = document.getElementById('scroll-progress-bar');
      if (progressBar) {
        gsap.to(progressBar, {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: document.documentElement,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 0.2
          }
        });
      }

      // Subtle scroll parallax on Hero floating chips (desktop only)
      if (hasFinePointer) {
        gsap.to('.float-chip-left', {
          y: -18,
          ease: 'none',
          scrollTrigger: { trigger: '#hero', start: 'top top', end: 'bottom top', scrub: 0.6 }
        });
        gsap.to('.float-chip-right', {
          y: 18,
          ease: 'none',
          scrollTrigger: { trigger: '#hero', start: 'top top', end: 'bottom top', scrub: 0.6 }
        });
      }

      // Auto-play a single gentle 1 -> 2 -> 3 -> Verified walkthrough when #how-it-works enters view
      const flowBox = document.getElementById('flow-box');
      if (flowBox) {
        ScrollTrigger.create({
          trigger: flowBox,
          start: 'top 76%',
          once: true,
          onEnter: () => {
            if (!flowAutoPlayed) {
              flowAutoPlayed = true;
              startFlowTour(['query', 'understand', 'verify', 'verified']);
            }
          }
        });
      }

      // Balanced staggered micro-reveals on key card groups
      const staggerGroups = [
        { parent: '.roles-grid', items: '.role-card', stagger: 0.08 },
        { parent: '.privacy-cards', items: '.mini-card', stagger: 0.07 },
        { parent: '.offer-steps', items: '.mini-step', stagger: 0.09 }
      ];
      staggerGroups.forEach(({ parent, items, stagger }) => {
        const container = document.querySelector(parent);
        if (!container) return;
        gsap.from(container.querySelectorAll(items), {
          y: 18,
          opacity: 0,
          duration: 0.48,
          stagger,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: { trigger: container, start: 'top 86%', once: true }
        });
      });

      // Section reveals via ScrollTrigger (never stuck at opacity 0 on fast jumps)
      document.querySelectorAll('section:not(#hero) .reveal:not(.kpi-grid)').forEach((el) => {
        gsap.from(el, {
          y: 22,
          opacity: 0,
          duration: 0.55,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 90%',
            once: true
          }
        });
      });

      window.addEventListener('load', () => ScrollTrigger.refresh(), { once: true });
      return;
    }

    // Fallback IntersectionObserver if GSAP CDN is blocked/offline
    if ('IntersectionObserver' in window) {
      const revealObs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              revealObs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.06, rootMargin: '0px 0px -20px 0px' }
      );
      reveals.forEach((el) => revealObs.observe(el));
    } else {
      reveals.forEach((el) => el.classList.add('is-visible'));
    }
  }

  initMotion();

  // --- React to Language & Resize Events ---
  window.addEventListener('radian:langchange', (e) => {
    const lang = e?.detail?.lang || 'ru';
    selectFlowStep(activeFlowKey, { animate: false });
    updateFlowTourButton();
    syncPlatformUI();
    syncDeviceCTA();
    if (lightbox?.classList.contains('open') && lightboxSourceFrame) {
      const img = lightboxSourceFrame.querySelector('img[src*="assets/screenshots/"]');
      const capEl = lightboxSourceFrame.querySelector('.shot-caption span');
      if (img && i18n) lightboxImg.setAttribute('src', i18n.localizeScreenshotPath(img.getAttribute('src'), lang));
      if (capEl) lightboxCap.textContent = capEl.textContent;
    }
  });

  window.addEventListener('resize', syncDeviceCTA, { passive: true });

  // --- Init ---
  if (i18n) {
    i18n.applyLang(i18n.getInitialLang(), { persist: false });
  }
  selectFlowStep('query');
  syncPlatformUI();
  syncDeviceCTA();
})();
