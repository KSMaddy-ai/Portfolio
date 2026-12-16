/* ==========================================================================
   Madhesh Prasath Portfolio — Interactive Script
   Easy-to-edit data arrays at the top for Vibe-Coding updates!
   ========================================================================== */

'use strict';

// --------------------------------------------------------------------------
// 1. PUBLIC DATA: Non-NDA UI/UX Case Studies (NDA items live encrypted in nda-vault.json)
// --------------------------------------------------------------------------
const PUBLIC_CASE_STUDIES = [
  {
    index: '01',
    title: 'Musique — Music Streaming UI',
    category: 'UI Case Study · Mobile',
    coverImage: 'assets/Case Study 01.png',
    description:
      'A clean, rhythm-inspired music streaming interface focused on effortless discovery, playback clarity, and expressive audio visuals.',
    impact: 'UI Case Study · Visual System & Audio Experience',
    tags: ['UI Design', 'Mobile App', 'Visual Identity'],
    url: 'https://mycasestudy001.framer.ai/'
  },
  {
    index: '02',
    title: 'Car Connect',
    category: 'UI Case Study · Mobile App',
    coverImage: 'assets/Case Study 02.png',
    description:
      'Simplifies car transactions with its efficient design and helpful features—enabling buyers and sellers to browse, compare vehicles, and book test drives.',
    impact: 'Mobile Commerce · Vehicle Comparison & Purchase Flow',
    tags: ['UI Case Study', 'Mobile UX', 'Vehicle Marketplace'],
    url: 'https://mycasestudy002.framer.ai/'
  }
];

let ndaUnlocked = false;
let ndaCaseStudies = [];
let MEDIA_ITEMS = [];
let currentMediaFilter = 'all';
let pendingAfterUnlock = null;

// --------------------------------------------------------------------------
// 3. DOM HELPERS & INITIALIZATION
// --------------------------------------------------------------------------
document.addEventListener('DOMContentLoaded', () => {
  initThemeToggle();
  initMobileNav();
  initScrollProgress();
  initScrollSpy();
  initCursorGlow();
  initCursorPill();
  initMagneticButtons();
  restoreNdaSession();
  initHeroReelSwitcher();
  renderCaseStudies();
  renderMediaGrid('all');
  initMediaFilters();
  initTheaterModal();
  initNdaModal();
  initScrollReveals();
  initMetricCounters();
  initCopyEmail();

  const yearEl = document.getElementById('currentYear');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
});

// --------------------------------------------------------------------------
// 4. THEME TOGGLE (with transition suppression)
// --------------------------------------------------------------------------
function initThemeToggle() {
  const btn = document.getElementById('themeToggle');
  if (!btn) return;

  const updateAria = (theme) => {
    btn.setAttribute(
      'aria-label',
      theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'
    );
  };

  updateAria(document.documentElement.getAttribute('data-theme') || 'dark');

  btn.addEventListener('click', () => {
    const html = document.documentElement;
    const current = html.getAttribute('data-theme') || 'dark';
    const next = current === 'dark' ? 'light' : 'dark';

    html.classList.add('theme-switching');
    html.setAttribute('data-theme', next);
    updateAria(next);

    try {
      localStorage.setItem('mp-theme', next);
    } catch (e) {}

    // Force style flush then restore transitions on next frame
    void html.offsetHeight;
    requestAnimationFrame(() => {
      html.classList.remove('theme-switching');
      btn.classList.remove('is-spinning');
      void btn.offsetWidth;
      btn.classList.add('is-spinning');
    });
  });
}

// --------------------------------------------------------------------------
// 5. MOBILE NAVIGATION DRAWER
// --------------------------------------------------------------------------
function initMobileNav() {
  const menuBtn = document.getElementById('mobileMenuBtn');
  const drawer = document.getElementById('mobileDrawer');
  if (!menuBtn || !drawer) return;

  const setOpen = (isOpen) => {
    menuBtn.setAttribute('aria-expanded', String(isOpen));
    drawer.hidden = !isOpen;
  };

  menuBtn.addEventListener('click', () => {
    const isOpen = menuBtn.getAttribute('aria-expanded') === 'true';
    setOpen(!isOpen);
  });

  drawer.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setOpen(false));
  });
}

// --------------------------------------------------------------------------
// 6. SCROLL PROGRESS & CURSOR GLOW
// --------------------------------------------------------------------------
function initScrollProgress() {
  const bar = document.getElementById('scrollProgressBar');
  if (!bar) return;

  const update = () => {
    const doc = document.documentElement;
    const scrollable = doc.scrollHeight - window.innerHeight;
    const pct = scrollable > 0 ? Math.min(100, (window.scrollY / scrollable) * 100) : 0;
    bar.style.width = pct.toFixed(2) + '%';
  };

  window.addEventListener('scroll', update, { passive: true });
  update();
}

function initCursorGlow() {
  const glow = document.getElementById('cursorGlow');
  const canvas = document.getElementById('dotGlowCanvas');
  if (!glow && !canvas) return;
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

  const ctx = canvas ? canvas.getContext('2d') : null;
  const baseCanvas = canvas ? document.createElement('canvas') : null;
  const baseCtx = baseCanvas ? baseCanvas.getContext('2d') : null;
  const GRID = 22;
  const OFFSET = 11;
  const RADIUS = 135;
  const FADE_MS = 1400;
  const trail = [];
  let rafId = null;
  let lastAddX = -999;
  let lastAddY = -999;

  const getPalette = () => {
    const theme = document.documentElement.getAttribute('data-theme') || 'dark';
    return theme === 'light'
      ? { base: 'rgba(17, 24, 39, 0.10)', glow: '79, 70, 229' }
      : { base: 'rgba(226, 232, 240, 0.08)', glow: '129, 140, 248' };
  };

  const drawBaseGrid = () => {
    if (!canvas || !ctx || !baseCanvas || !baseCtx) return;
    const w = window.innerWidth;
    const h = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    baseCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    baseCtx.clearRect(0, 0, w, h);
    baseCtx.fillStyle = getPalette().base;
    for (let gx = OFFSET; gx <= w; gx += GRID) {
      for (let gy = OFFSET; gy <= h; gy += GRID) {
        baseCtx.beginPath();
        baseCtx.arc(gx, gy, 1.35, 0, Math.PI * 2);
        baseCtx.fill();
      }
    }
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(baseCanvas, 0, 0);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };

  const resizeCanvas = () => {
    if (!canvas || !ctx || !baseCanvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(window.innerWidth * dpr);
    canvas.height = Math.floor(window.innerHeight * dpr);
    baseCanvas.width = canvas.width;
    baseCanvas.height = canvas.height;
    drawBaseGrid();
  };

  if (canvas && ctx) {
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas, { passive: true });
    // Redraw base dots when Dark/Light theme toggles
    new MutationObserver(drawBaseGrid).observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme']
    });
  }

  const renderTrail = (now) => {
    rafId = null;
    if (!canvas || !ctx || !baseCanvas) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(baseCanvas, 0, 0);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // Time-based decay (consistent 1.4s fade across 60Hz/120Hz/144Hz displays)
    for (let i = trail.length - 1; i >= 0; i--) {
      const age = now - trail[i].t;
      const life = 1 - age / FADE_MS;
      if (life <= 0) {
        trail.splice(i, 1);
      } else {
        trail[i].life = life * life;
      }
    }

    if (!trail.length) return;

    let minX = Infinity;
    let minY = Infinity;
    let maxX = -Infinity;
    let maxY = -Infinity;
    for (let i = 0; i < trail.length; i++) {
      const p = trail[i];
      if (p.x - RADIUS < minX) minX = p.x - RADIUS;
      if (p.y - RADIUS < minY) minY = p.y - RADIUS;
      if (p.x + RADIUS > maxX) maxX = p.x + RADIUS;
      if (p.y + RADIUS > maxY) maxY = p.y + RADIUS;
    }

    const startX = Math.max(OFFSET, Math.floor((minX - OFFSET) / GRID) * GRID + OFFSET);
    const startY = Math.max(OFFSET, Math.floor((minY - OFFSET) / GRID) * GRID + OFFSET);
    const endX = Math.min(window.innerWidth, Math.ceil((maxX - OFFSET) / GRID) * GRID + OFFSET);
    const endY = Math.min(window.innerHeight, Math.ceil((maxY - OFFSET) / GRID) * GRID + OFFSET);
    const rgb = getPalette().glow;

    // Collect bare text rects once per frame for smooth per-dot feathering (no boxy CSS masks)
    const textRects = [];
    document
      .querySelectorAll('.hero-title, .hero-subtitle, .eyebrow, .section-title, .section-desc, .media-card__body')
      .forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.bottom >= startY - 32 && r.top <= endY + 32 && r.right >= startX - 32 && r.left <= endX + 32) {
          textRects.push(r);
        }
      });

    const getTextFeather = (x, y) => {
      const feather = 28;
      let minFactor = 1;
      for (let i = 0; i < textRects.length; i++) {
        const r = textRects[i];
        const dx = Math.max(r.left - x, 0, x - r.right);
        const dy = Math.max(r.top - y, 0, y - r.bottom);
        const dist = Math.hypot(dx, dy);
        if (dist < feather) {
          const f = dist / feather;
          if (f < minFactor) minFactor = f;
        }
      }
      return minFactor;
    };

    for (let gx = startX; gx <= endX; gx += GRID) {
      for (let gy = startY; gy <= endY; gy += GRID) {
        let strength = 0;
        for (let i = 0; i < trail.length; i++) {
          const p = trail[i];
          const dx = gx - p.x;
          const dy = gy - p.y;
          const dist = Math.hypot(dx, dy);
          if (dist < RADIUS) {
            const falloff = Math.pow(1 - dist / RADIUS, 1.7) * p.life;
            if (falloff > strength) strength = falloff;
          }
        }
        if (strength > 0.015) {
          const feather = getTextFeather(gx, gy);
          const alpha = Math.min(0.6, strength * 0.65) * (0.12 + 0.88 * feather);
          ctx.beginPath();
          ctx.arc(gx, gy, 1.35 + strength * 0.75 * feather, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${rgb}, ${alpha.toFixed(3)})`;
          ctx.fill();
        }
      }
    }

    rafId = requestAnimationFrame(renderTrail);
  };

  window.addEventListener(
    'mousemove',
    (e) => {
      const x = e.clientX;
      const y = e.clientY;

      if (glow) {
        glow.style.left = `${x}px`;
        glow.style.top = `${y}px`;
        glow.classList.add('is-visible');
      }

      if (canvas && ctx) {
        const now = performance.now();
        const moved = Math.hypot(x - lastAddX, y - lastAddY);
        if (moved >= 5 || !trail.length) {
          trail.push({ x, y, t: now, life: 1.0 });
          if (trail.length > 64) trail.shift();
          lastAddX = x;
          lastAddY = y;
        } else if (trail.length) {
          trail[trail.length - 1].t = now;
          trail[trail.length - 1].life = 1.0;
        }
        if (!rafId) rafId = requestAnimationFrame(renderTrail);
      }
    },
    { passive: true }
  );

  document.addEventListener('mouseleave', () => {
    if (glow) glow.classList.remove('is-visible');
  });
}

// --------------------------------------------------------------------------
// 7. HERO EXPLAINER REEL SWITCHER
// --------------------------------------------------------------------------
function initHeroReelSwitcher() {
  const stage = document.getElementById('heroReelStage');
  const titleEl = document.getElementById('heroReelTitle');
  const metaEl = document.getElementById('heroReelMeta');
  const watchBtn = document.getElementById('heroWatchReelBtn');
  const pills = document.querySelectorAll('[data-hero-video]');

  let activeIdx = 0;

  const selectReel = (key) => {
    activeIdx = key === 'marketing' ? 1 : 0;
    const item = MEDIA_ITEMS[activeIdx];
    if (!item) return;

    if (titleEl) titleEl.textContent = item.title;
    if (metaEl) metaEl.textContent = item.tags ? item.tags.join(' · ') : item.meta;
    if (stage) stage.setAttribute('aria-label', `Play ${item.title}`);

    pills.forEach((pill) => {
      const match = pill.getAttribute('data-hero-video') === key;
      pill.classList.toggle('is-active', match);
    });
  };

  pills.forEach((pill) => {
    pill.addEventListener('click', () => {
      selectReel(pill.getAttribute('data-hero-video'));
    });
  });

  const openSelected = () => {
    if (!ndaUnlocked) {
      openNdaModal(() => {
        const item = MEDIA_ITEMS[activeIdx];
        if (item) openTheater(item);
      });
      return;
    }
    const item = MEDIA_ITEMS[activeIdx];
    if (item) openTheater(item);
  };

  if (stage) stage.addEventListener('click', openSelected);
  if (watchBtn) watchBtn.addEventListener('click', openSelected);
}

// --------------------------------------------------------------------------
// 8. RENDER CASE STUDIES
// --------------------------------------------------------------------------
function renderCaseStudies() {
  const grid = document.getElementById('caseStudiesGrid');
  if (!grid) return;

  const list = [...PUBLIC_CASE_STUDIES, ...ndaCaseStudies];
  let html = list
    .map(
      (cs) => `
    <a href="${escapeHtml(cs.url)}" target="_blank" rel="noopener noreferrer" class="case-card is-in" data-cursor-label="View ↗">
      <div class="case-card__cover">
        <img
          src="${escapeHtml(cs.coverImage.startsWith('data:') ? cs.coverImage : encodeURI(cs.coverImage))}"
          alt="${escapeHtml(cs.title)} preview"
          loading="lazy"
          onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';"
        />
        <div class="case-card__cover-fallback" style="display: none;">
          <span class="mono-tag mono-tag--accent">CASE STUDY ${escapeHtml(cs.index)}</span>
          <span class="case-card__index">${escapeHtml(cs.title)}</span>
        </div>
      </div>
      <div class="case-card__body">
        <div>
          <div class="case-card__top">
            <span class="case-card__index">${escapeHtml(cs.index)}</span>
            <span class="mono-tag">${escapeHtml(cs.category)}</span>
          </div>
          <h3 class="case-card__title">${escapeHtml(cs.title)}</h3>
          <p class="case-card__desc">${escapeHtml(cs.description)}</p>
          <div class="case-card__impact">${escapeHtml(cs.impact)}</div>
          <div class="case-card__tags">
            ${cs.tags.map((t) => `<span class="mono-tag">${escapeHtml(t)}</span>`).join('')}
          </div>
        </div>
        <div class="case-card__footer">
          <span>Read Case Study on Framer</span>
          <span aria-hidden="true">↗</span>
        </div>
      </div>
    </a>
  `
    )
    .join('');

  if (!ndaUnlocked) {
    html += `
      <button type="button" class="case-card case-card--locked is-in" data-open-nda aria-label="Unlock NDA Protected Case Study">
        <div class="nda-lock-icon" aria-hidden="true">🔒</div>
        <span class="mono-tag mono-tag--accent">03 · NDA PROTECTED</span>
        <h3 class="case-card__title" style="margin-top: var(--space-3);">Enterprise &amp; Client Case Study</h3>
        <p class="case-card__desc">Protected under NDA. Enter your recruiter passcode to unlock and view this case study.</p>
        <span class="btn btn--primary btn--sm" style="margin-top: var(--space-4);">🔓 Unlock with Passcode</span>
      </button>
    `;
  }

  grid.innerHTML = html;
  grid.querySelectorAll('[data-open-nda]').forEach((el) => {
    el.addEventListener('click', () => openNdaModal());
  });
  bindInteractiveCards();
}

// --------------------------------------------------------------------------
// 9. RENDER & FILTER MOTION / VIDEO GRID
// --------------------------------------------------------------------------
function renderMediaCard(item) {
  const isVertical = item.aspect === 'vertical';
  const isSquare = item.aspect === 'square';
  const thumbClasses = [
    'media-card__thumb',
    isVertical ? 'media-card__thumb--vertical' : '',
    isSquare ? 'media-card__thumb--square' : ''
  ]
    .filter(Boolean)
    .join(' ');

  let thumbVisual = '';
  if (item.type === 'youtube' && item.youtubeId) {
    const id = escapeHtml(item.youtubeId);
    thumbVisual = `<img src="https://img.youtube.com/vi/${id}/maxresdefault.jpg" alt="${escapeHtml(item.title)}" loading="lazy" onerror="this.onerror=null; this.src='https://img.youtube.com/vi/${id}/hqdefault.jpg';" />`;
  } else if (item.type === 'gdrive' && item.localVideo) {
    thumbVisual = `<video muted playsinline preload="metadata" src="${encodeURI(item.localVideo)}#t=3"></video>`;
  } else if (item.localThumb) {
    thumbVisual = `<img src="${escapeHtml(encodeURI(item.localThumb))}" alt="${escapeHtml(item.title)}" loading="lazy" />`;
  } else if (item.type === 'instagram' && item.embedUrl) {
    thumbVisual = `<iframe class="ig-thumb-embed" src="${escapeHtml(item.embedUrl)}" title="${escapeHtml(item.title)}" loading="lazy" scrolling="no" tabindex="-1" aria-hidden="true"></iframe>`;
  } else {
    thumbVisual = `<div class="media-poster">
      <span class="media-poster__pill">${escapeHtml(item.badge)}</span>
    </div>`;
  }

  const isVideoCard = item.aspect !== 'square';

  return `
    <article class="media-card" data-cursor-label="${item.type === 'instagram' ? 'Preview ↗' : 'Play ▶'}">
      <button type="button" class="${thumbClasses}" data-play-id="${escapeHtml(item.id)}" aria-label="Open ${escapeHtml(item.title)}">
        ${thumbVisual}
        ${isVideoCard ? `<span class="play-overlay" aria-hidden="true">
          <span class="play-overlay__circle">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><polygon points="7 4 20 12 7 20 7 4"></polygon></svg>
          </span>
        </span>` : ''}
        <span class="media-card__duration">${escapeHtml(item.badge)}</span>
      </button>
      <div class="media-card__body">
        <h3 class="media-card__title">${escapeHtml(item.title)}</h3>
        <span class="media-card__sub">${escapeHtml((item.meta || '').replace(/\s*·\s*(1:1|9:16|[\d.,]+[KM]?\+?\s*views)/gi, ''))}</span>
      </div>
    </article>
  `;
}

function renderMediaGrid(filterGroup) {
  currentMediaFilter = filterGroup || 'all';
  const container = document.getElementById('mediaGrid');
  const countEl = document.getElementById('mediaCount');
  if (!container) return;

  if (!ndaUnlocked) {
    if (countEl) countEl.textContent = '🔒 NDA Locked (12 Items)';
    container.className = 'media-sections';
    container.innerHTML = `
      <div class="nda-banner">
        <div class="nda-lock-icon" aria-hidden="true">🔒</div>
        <span class="mono-tag mono-tag--accent">🔒 NDA PROTECTED</span>
        <h3 class="nda-banner__title">Commercial Campaigns, Explainer Videos &amp; Reels</h3>
        <p class="nda-banner__desc">
          12 client &amp; internal motion projects are protected under NDA. Enter your recruiter passcode to unlock them, or email <a href="mailto:mprasathks@gmail.com?subject=Requesting%20Portfolio%20NDA%20Passcode" style="color: var(--color-accent-text); text-decoration: underline; text-underline-offset: 3px;">mprasathks@gmail.com</a> to request access.
        </p>
        <div style="display:flex;flex-wrap:wrap;gap:0.75rem;justify-content:center;">
          <button type="button" class="btn btn--primary" data-open-nda>
            <span>🔓 Unlock with Passcode</span>
          </button>
          <a href="mailto:mprasathks@gmail.com?subject=Requesting%20Portfolio%20NDA%20Passcode" class="btn btn--secondary">
            <span>Request Passcode</span>
          </a>
        </div>
      </div>
    `;
    container.querySelectorAll('[data-open-nda]').forEach((el) => {
      el.addEventListener('click', () => openNdaModal());
    });
    return;
  }

  const items =
    currentMediaFilter === 'all'
      ? MEDIA_ITEMS
      : MEDIA_ITEMS.filter((item) => item.group === currentMediaFilter);

  if (countEl) {
    countEl.textContent = `${items.length} ${items.length === 1 ? 'Item' : 'Items'}`;
  }

  const landscapeItems = items.filter((item) => item.aspect === 'landscape');
  const squareItems = items.filter((item) => item.aspect === 'square');
  const verticalItems = items.filter((item) => item.aspect === 'vertical');

  let html = '';
  if (landscapeItems.length) {
    html += `<div class="media-grid">${landscapeItems.map(renderMediaCard).join('')}</div>`;
  }
  if (squareItems.length) {
    if (landscapeItems.length) {
      html += `<div class="media-section-label">🎨 Social Collaterals &amp; Carousels</div>`;
    }
    html += `<div class="media-grid">${squareItems.map(renderMediaCard).join('')}</div>`;
  }
  if (verticalItems.length) {
    if (landscapeItems.length || squareItems.length) {
      html += `<div class="media-section-label">📱 Vertical Reels &amp; Shorts</div>`;
    }
    html += `<div class="media-grid media-grid--vertical">${verticalItems.map(renderMediaCard).join('')}</div>`;
  }

  // Replace inner grid wrapper cleanly without nesting .media-grid inside .media-grid
  container.className = 'media-sections';
  container.innerHTML = html;

  // Wire play triggers on thumbnails & card clicks
  container.querySelectorAll('.media-card').forEach((card) => {
    const btn = card.querySelector('[data-play-id]');
    if (!btn) return;
    card.addEventListener('click', (e) => {
      e.preventDefault();
      const id = btn.getAttribute('data-play-id');
      const item = MEDIA_ITEMS.find((m) => m.id === id);
      if (item) openTheater(item);
    });
  });

  bindInteractiveCards();
}

function initMediaFilters() {
  const bar = document.getElementById('mediaFilterBar');
  if (!bar) return;

  const buttons = bar.querySelectorAll('[data-filter]');
  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.getAttribute('data-filter') || 'all';
      buttons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });
      renderMediaGrid(filter);
    });
  });
}

// --------------------------------------------------------------------------
// 10. ACCESSIBLE THEATER MODAL (<dialog>)
// --------------------------------------------------------------------------
let lastFocusedElement = null;

function initTheaterModal() {
  const modal = document.getElementById('theaterModal');
  const closeBtn = document.getElementById('theaterCloseBtn');
  if (!modal || !closeBtn) return;

  closeBtn.addEventListener('click', closeTheater);

  // Close when clicking backdrop outside shell
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeTheater();
  });

  // Clean up iframe on Esc or native close
  modal.addEventListener('close', () => {
    const wrap = document.getElementById('theaterFrameWrap');
    if (wrap) wrap.innerHTML = '';
    if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
      lastFocusedElement.focus();
    }
  });
}

function openTheater(item) {
  const modal = document.getElementById('theaterModal');
  const titleEl = document.getElementById('theaterTitle');
  const badgeEl = document.getElementById('theaterBadge');
  const extLink = document.getElementById('theaterExternalLink');
  const frameWrap = document.getElementById('theaterFrameWrap');
  const noteEl = document.getElementById('theaterNote');

  if (!modal || !frameWrap) return;

  lastFocusedElement = document.activeElement;

  if (titleEl) titleEl.textContent = item.title;
  if (badgeEl) badgeEl.textContent = item.badge.toUpperCase();
  if (extLink) extLink.href = item.externalUrl;
  if (noteEl) noteEl.textContent = item.note || '';

  frameWrap.classList.toggle('theater-modal__frame-wrap--ig', item.type === 'instagram');
  frameWrap.classList.toggle(
    'theater-modal__frame-wrap--vertical',
    item.aspect === 'vertical' && item.type !== 'instagram'
  );
  frameWrap.innerHTML = '';

  const mountIframe = () => {
    frameWrap.innerHTML = `<iframe src="${escapeHtml(item.embedUrl)}" title="${escapeHtml(item.title)}" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen></iframe>`;
  };

  if (item.localVideo) {
    const video = document.createElement('video');
    video.controls = true;
    video.autoplay = true;
    video.playsInline = true;
    video.preload = 'metadata';
    video.src = encodeURI(item.localVideo);
    video.addEventListener('error', mountIframe, { once: true });
    frameWrap.appendChild(video);
  } else {
    mountIframe();
  }

  if (typeof modal.showModal === 'function') {
    modal.showModal();
  } else {
    modal.setAttribute('open', '');
  }

  const closeBtn = document.getElementById('theaterCloseBtn');
  if (closeBtn) closeBtn.focus();
}

function closeTheater() {
  const modal = document.getElementById('theaterModal');
  if (!modal) return;
  if (typeof modal.close === 'function') {
    modal.close();
  } else {
    modal.removeAttribute('open');
    const wrap = document.getElementById('theaterFrameWrap');
    if (wrap) wrap.innerHTML = '';
  }
}

// --------------------------------------------------------------------------
// 11. SCROLL REVEALS & METRIC COUNTERS
// --------------------------------------------------------------------------
function initScrollReveals() {
  const els = document.querySelectorAll('.reveal');
  if (!els.length) return;

  if (
    window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
    !('IntersectionObserver' in window)
  ) {
    els.forEach((el) => el.classList.add('is-in'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -24px 0px' }
  );

  els.forEach((el) => observer.observe(el));
}

function initMetricCounters() {
  const counters = document.querySelectorAll('[data-count-to]');
  if (!counters.length) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (!('IntersectionObserver' in window)) return;

  const animateCount = (el) => {
    const target = Number(el.getAttribute('data-count-to'));
    const prefix = el.getAttribute('data-prefix') || '';
    const suffix = el.getAttribute('data-suffix') || '';
    const duration = 650;
    const start = performance.now();

    const step = (now) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      const val = Math.round(target * eased);
      el.textContent = `${prefix}${val.toLocaleString()}${suffix}`;
      if (progress < 1) requestAnimationFrame(step);
    };

    requestAnimationFrame(step);
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCount(entry.target);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.4 }
  );

  counters.forEach((c) => observer.observe(c));
}

// --------------------------------------------------------------------------
// 12. COPY EMAIL TOAST & ESCAPE HTML HELPER
// --------------------------------------------------------------------------
function showToastMsg(msg) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add('is-visible');
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => {
    toast.classList.remove('is-visible');
  }, 2400);
}

function initCopyEmail() {
  document.querySelectorAll('[data-copy-email]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const email = btn.getAttribute('data-copy-email');
      if (!email) return;
      const labelEl = btn.querySelector('span');
      const originalText = labelEl ? labelEl.textContent : '';
      try {
        await navigator.clipboard.writeText(email);
        showToastMsg(`Copied ${email} to clipboard`);
        if (labelEl) {
          labelEl.textContent = '✓ Copied!';
          clearTimeout(btn.__copyTimer);
          btn.__copyTimer = setTimeout(() => {
            labelEl.textContent = originalText;
          }, 2000);
        }
      } catch (e) {
        showToastMsg(`Email: ${email}`);
      }
    });
  });
}

// --------------------------------------------------------------------------
// 12b. AES-256-GCM NDA VAULT UNLOCK
// --------------------------------------------------------------------------
function base64ToBytes(b64) {
  const bin = atob(b64);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) {
    bytes[i] = bin.charCodeAt(i);
  }
  return bytes;
}

async function decryptNdaVault(passcode) {
  if (!window.crypto || !window.crypto.subtle) {
    throw new Error('Web Crypto requires localhost or HTTPS.');
  }
  const res = await fetch('nda-vault.json');
  if (!res.ok) throw new Error('Could not load encrypted vault.');
  const vault = await res.json();

  const enc = new TextEncoder();
  const keyMaterial = await crypto.subtle.importKey(
    'raw',
    enc.encode(passcode),
    { name: 'PBKDF2' },
    false,
    ['deriveKey']
  );

  const key = await crypto.subtle.deriveKey(
    {
      name: 'PBKDF2',
      salt: base64ToBytes(vault.salt),
      iterations: vault.iterations || 100000,
      hash: 'SHA-256'
    },
    keyMaterial,
    { name: 'AES-GCM', length: 256 },
    false,
    ['decrypt']
  );

  const decrypted = await crypto.subtle.decrypt(
    { name: 'AES-GCM', iv: base64ToBytes(vault.iv) },
    key,
    base64ToBytes(vault.data)
  );

  const jsonStr = new TextDecoder().decode(decrypted);
  return JSON.parse(jsonStr);
}

function applyUnlockedNdaData(data) {
  ndaCaseStudies = Array.isArray(data.caseStudies) ? data.caseStudies : [];
  MEDIA_ITEMS = Array.isArray(data.mediaItems) ? data.mediaItems : [];
  ndaUnlocked = true;
  renderCaseStudies();
  renderMediaGrid(currentMediaFilter);
}

function restoreNdaSession() {
  try {
    sessionStorage.removeItem('mp-nda-unlocked');
    sessionStorage.removeItem('mp-nda-unlocked-v2');
    const cached = sessionStorage.getItem('mp-nda-unlocked-v3');
    if (cached) {
      applyUnlockedNdaData(JSON.parse(cached));
    }
  } catch (e) {}
}

function openNdaModal(onUnlocked) {
  pendingAfterUnlock = typeof onUnlocked === 'function' ? onUnlocked : null;
  const modal = document.getElementById('ndaModal');
  const input = document.getElementById('ndaPasscodeInput');
  const errEl = document.getElementById('ndaError');
  if (!modal) return;
  if (errEl) errEl.textContent = '';
  if (input) input.value = '';
  if (typeof modal.showModal === 'function') {
    modal.showModal();
  } else {
    modal.setAttribute('open', '');
  }
  if (input) input.focus();
}

function initNdaModal() {
  const modal = document.getElementById('ndaModal');
  const closeBtn = document.getElementById('ndaCloseBtn');
  const form = document.getElementById('ndaForm');
  const input = document.getElementById('ndaPasscodeInput');
  const errEl = document.getElementById('ndaError');
  const submitBtn = document.getElementById('ndaSubmitBtn');

  if (!modal || !form) return;

  if (closeBtn) {
    closeBtn.addEventListener('click', () => modal.close());
  }

  modal.addEventListener('click', (e) => {
    if (e.target === modal) modal.close();
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const passcode = (input ? input.value : '').trim();
    if (!passcode) {
      if (errEl) errEl.textContent = 'Please enter the passcode.';
      return;
    }

    if (errEl) errEl.textContent = '';
    if (submitBtn) submitBtn.disabled = true;

    try {
      const data = await decryptNdaVault(passcode);
      try {
        sessionStorage.setItem('mp-nda-unlocked-v3', JSON.stringify(data));
      } catch (storageErr) {}
      applyUnlockedNdaData(data);
      modal.close();
      showToastMsg('🔓 NDA content unlocked');
      if (pendingAfterUnlock) {
        const cb = pendingAfterUnlock;
        pendingAfterUnlock = null;
        cb();
      }
    } catch (err) {
      if (errEl) errEl.textContent = 'Incorrect passcode. Please check and try again.';
      if (input) input.select();
    } finally {
      if (submitBtn) submitBtn.disabled = false;
    }
  });
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

// --------------------------------------------------------------------------
// 13. SCROLL-SPY NAV, CONTEXTUAL CURSOR PILL, 3D CARD TILT & MAGNETIC CTAS
// --------------------------------------------------------------------------
function initScrollSpy() {
  const navLinks = Array.from(document.querySelectorAll('.main-nav .nav-link'));
  const sections = navLinks
    .map((link) => {
      const id = link.getAttribute('href');
      return id && id.startsWith('#') ? document.querySelector(id) : null;
    })
    .filter(Boolean);

  if (!navLinks.length || !sections.length || !('IntersectionObserver' in window)) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const activeHref = `#${entry.target.id}`;
        navLinks.forEach((link) => {
          link.classList.toggle('is-active', link.getAttribute('href') === activeHref);
        });
      });
    },
    { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
  );

  sections.forEach((sec) => observer.observe(sec));
}

function initCursorPill() {
  const pill = document.getElementById('cursorPill');
  if (!pill) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

  let targetX = 0;
  let targetY = 0;
  let currentX = 0;
  let currentY = 0;
  let rafId = null;

  const tick = () => {
    currentX += (targetX - currentX) * 0.22;
    currentY += (targetY - currentY) * 0.22;
    pill.style.left = currentX + 'px';
    pill.style.top = currentY + 'px';
    if (Math.abs(targetX - currentX) > 0.3 || Math.abs(targetY - currentY) > 0.3) {
      rafId = requestAnimationFrame(tick);
    } else {
      rafId = null;
    }
  };

  document.addEventListener(
    'mousemove',
    (e) => {
      targetX = e.clientX + 18;
      targetY = e.clientY - 18;
      if (!rafId) rafId = requestAnimationFrame(tick);

      const card = e.target.closest('[data-cursor-label]');
      if (card) {
        pill.textContent = card.getAttribute('data-cursor-label') || 'View ↗';
        pill.classList.add('is-visible');
      } else {
        pill.classList.remove('is-visible');
      }
    },
    { passive: true }
  );

  document.addEventListener('mouseleave', () => {
    pill.classList.remove('is-visible');
  });
}

function bindInteractiveCards() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

  document.querySelectorAll('.case-card, .media-card').forEach((card) => {
    if (card.dataset.tiltBound === 'true') return;
    card.dataset.tiltBound = 'true';

    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width;
      const py = (e.clientY - rect.top) / rect.height;
      const rotateY = (px - 0.5) * 6;
      const rotateX = (0.5 - py) * 6;

      card.style.setProperty('--mouse-x', `${(px * 100).toFixed(1)}%`);
      card.style.setProperty('--mouse-y', `${(py * 100).toFixed(1)}%`);
      card.style.transform = `perspective(900px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-4px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
}

function initMagneticButtons() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

  document.querySelectorAll('[data-magnetic]').forEach((btn) => {
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.16;
      const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.16;
      btn.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
    });

    btn.addEventListener('mouseleave', () => {
      btn.style.transform = '';
    });
  });
}
