/* ==========================================================================
   Yoga Setyawan Purwanto - Editorial Interactive Portfolio Controller v3
   ========================================================================== */

(function () {
  'use strict';

  const DATA = window.PORTFOLIO_DATA;
  if (!DATA) return;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hasFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const projectMap = new Map(DATA.projects.map((p) => [p.id, p]));

  /* ------------------------------------------------------------------------
     1. Theme Management (Default: Matte Charcoal & Titanium Grey)
     ------------------------------------------------------------------------ */
  const THEME_KEY = 'yoga_portfolio_proto_theme_v3';
  const themeToggleBtn = document.getElementById('themeToggle');

  function applyTheme(theme) {
    const resolved = theme === 'light' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', resolved);
    try {
      localStorage.setItem(THEME_KEY, resolved);
    } catch (_) {
      // Ignore storage errors in sandboxed frames
    }
    if (themeToggleBtn) {
      themeToggleBtn.setAttribute(
        'aria-label',
        resolved === 'dark' ? 'Ganti ke mode abu terang' : 'Ganti ke mode abu gelap'
      );
      themeToggleBtn.innerHTML =
        resolved === 'dark'
          ? '<i data-lucide="sun" style="width:18px;height:18px;"></i>'
          : '<i data-lucide="moon" style="width:18px;height:18px;"></i>';
      refreshIcons();
    }
  }

  function initTheme() {
    const urlTheme = new URLSearchParams(window.location.search).get('theme');
    let saved = null;
    try {
      saved = localStorage.getItem(THEME_KEY);
    } catch (_) {
      saved = null;
    }
    applyTheme(urlTheme || saved || 'dark');

    if (themeToggleBtn) {
      themeToggleBtn.addEventListener('click', () => {
        const current = document.documentElement.getAttribute('data-theme');
        applyTheme(current === 'dark' ? 'light' : 'dark');
      });
    }

    window.addEventListener('message', (event) => {
      if (event.data && event.data.type === 'SET_THEME') {
        applyTheme(event.data.theme);
      }
    });
  }

  function refreshIcons() {
    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons({ attrs: { 'stroke-width': 1.75 } });
    }
  }

  /* ------------------------------------------------------------------------
     2. Shared Physics Sliding Pill Helper
     ------------------------------------------------------------------------ */
  const pillSyncCallbacks = [];

  function positionSlidingPill(container, pillEl, activeBtn) {
    if (!container || !pillEl || !activeBtn) return;
    const cRect = container.getBoundingClientRect();
    const bRect = activeBtn.getBoundingClientRect();
    if (bRect.width === 0) {
      pillEl.style.opacity = '0';
      return;
    }
    const left = bRect.left - cRect.left;
    pillEl.style.opacity = '1';
    pillEl.style.width = `${bRect.width}px`;
    pillEl.style.transform = `translate3d(${left}px, 0, 0)`;
  }

  window.addEventListener('resize', () => {
    pillSyncCallbacks.forEach((fn) => fn());
  });

  /* ------------------------------------------------------------------------
     3. Smooth Volumetric Studio Spotlight & Surface Sheen
     ------------------------------------------------------------------------ */
  function initPointerAtmosphere() {
    if (!hasFinePointer || prefersReducedMotion) return;

    const spotlight = document.getElementById('studioSpotlight');
    if (spotlight) {
      let targetX = window.innerWidth * 0.5;
      let targetY = window.innerHeight * 0.22;
      let curX = targetX;
      let curY = targetY;

      window.addEventListener(
        'pointermove',
        (e) => {
          targetX = e.clientX;
          targetY = e.clientY;
        },
        { passive: true }
      );

      function tick() {
        curX += (targetX - curX) * 0.08;
        curY += (targetY - curY) * 0.08;
        spotlight.style.setProperty('--px', `${curX.toFixed(1)}px`);
        spotlight.style.setProperty('--py', `${curY.toFixed(1)}px`);
        window.requestAnimationFrame(tick);
      }
      window.requestAnimationFrame(tick);
    }

    document.querySelectorAll('.bezel-interactive').forEach((outer) => {
      const inner = outer.querySelector('.sheen-card');
      outer.addEventListener('pointermove', (e) => {
        const rect = outer.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        outer.style.setProperty('--mx', `${x}px`);
        outer.style.setProperty('--my', `${y}px`);
        if (inner) {
          inner.style.setProperty('--mx', `${x}px`);
          inner.style.setProperty('--my', `${y}px`);
        }
      });
    });

    document.querySelectorAll('[data-magnetic]').forEach((btn) => {
      btn.addEventListener('pointermove', (e) => {
        const rect = btn.getBoundingClientRect();
        const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.14;
        const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.18;
        btn.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
      });
      btn.addEventListener('pointerleave', () => {
        btn.style.transform = '';
      });
    });
  }

  /* ------------------------------------------------------------------------
     4. Hero Count-Up Metrics
     ------------------------------------------------------------------------ */
  function initCountUp() {
    const counters = document.querySelectorAll('[data-count-to]');
    if (!counters.length || prefersReducedMotion) return;

    counters.forEach((el) => {
      const target = parseInt(el.getAttribute('data-count-to'), 10);
      const suffix = el.getAttribute('data-count-suffix') || '';
      if (Number.isNaN(target)) return;

      const duration = 900;
      const start = performance.now();

      function step(now) {
        const p = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = `${Math.round(target * eased)}${suffix}`;
        if (p < 1) window.requestAnimationFrame(step);
      }

      window.requestAnimationFrame(step);
    });
  }

  /* ------------------------------------------------------------------------
     5. Scroll Progress, Scroll-Linked Timeline Rail & Subtle Device Parallax
     ------------------------------------------------------------------------ */
  function initScrollMechanics() {
    const progressEl = document.getElementById('scrollProgress');
    const timelineTrack = document.getElementById('timelineTrack');
    const timelineFill = document.getElementById('timelineRailFill');
    const parallaxEls = document.querySelectorAll('[data-parallax]');

    let ticking = false;

    function updateOnScroll() {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = docHeight > 0 ? Math.min(Math.max(scrollTop / docHeight, 0), 1) : 0;

      if (progressEl) {
        progressEl.style.transform = `scaleX(${ratio})`;
      }

      if (timelineTrack && timelineFill) {
        const rect = timelineTrack.getBoundingClientRect();
        const viewH = window.innerHeight;
        const startOffset = viewH * 0.72;
        const progress = Math.min(Math.max((startOffset - rect.top) / Math.max(rect.height, 1), 0), 1);
        timelineFill.style.height = `${Math.round(progress * 100)}%`;
      }

      if (!prefersReducedMotion && window.innerWidth >= 1024) {
        const viewH = window.innerHeight;
        parallaxEls.forEach((el) => {
          const speed = parseFloat(el.getAttribute('data-parallax')) || 0;
          const rect = el.getBoundingClientRect();
          const centerDelta = (rect.top + rect.height / 2 - viewH / 2) / viewH;
          const shift = Math.max(Math.min(centerDelta * speed, 24), -24);
          const baseY = el.classList.contains('back-device') ? 22 : 0;
          el.style.transform = `translate3d(0, ${(baseY + shift).toFixed(1)}px, 0)`;
        });
      } else {
        parallaxEls.forEach((el) => {
          el.style.transform = '';
        });
      }

      ticking = false;
    }

    window.addEventListener(
      'scroll',
      () => {
        if (!ticking) {
          window.requestAnimationFrame(updateOnScroll);
          ticking = true;
        }
      },
      { passive: true }
    );

    updateOnScroll();
  }

  /* ------------------------------------------------------------------------
     6. Scroll Reveal & Nav / Mobile Dock Active Tracking with Sliding Pill
     ------------------------------------------------------------------------ */
  function initObservers() {
    const revealEls = document.querySelectorAll('[data-reveal]');
    if (!prefersReducedMotion && 'IntersectionObserver' in window) {
      const revealObs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('revealed');
              revealObs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.1, rootMargin: '0px 0px -30px 0px' }
      );
      revealEls.forEach((el) => revealObs.observe(el));
    } else {
      revealEls.forEach((el) => el.classList.add('revealed'));
    }

    const desktopNav = document.getElementById('desktopNav');
    const navPill = document.getElementById('navSlidingPill');
    const sections = document.querySelectorAll('section[data-nav-section]');
    const navLinks = document.querySelectorAll('.nav-item[data-target]');
    const dockBtns = document.querySelectorAll('.dock-btn[data-target]');

    function syncNavPill() {
      const active = desktopNav ? desktopNav.querySelector('.nav-item.active') : null;
      positionSlidingPill(desktopNav, navPill, active);
    }

    pillSyncCallbacks.push(syncNavPill);
    window.setTimeout(syncNavPill, 60);

    navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        navLinks.forEach((l) => l.classList.toggle('active', l === link));
        syncNavPill();
      });
    });

    if ('IntersectionObserver' in window && sections.length) {
      const sectionObs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const id = entry.target.getAttribute('data-nav-section');
              navLinks.forEach((l) => l.classList.toggle('active', l.getAttribute('data-target') === id));
              dockBtns.forEach((b) => b.classList.toggle('active', b.getAttribute('data-target') === id));
              syncNavPill();
            }
          });
        },
        { threshold: 0.28 }
      );
      sections.forEach((sec) => sectionObs.observe(sec));
    }

    dockBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = btn.getAttribute('data-target');
        if (target === 'cmd') {
          openCommandPalette();
          return;
        }
        scrollToSection(target);
      });
    });
  }

  /* ------------------------------------------------------------------------
     7. Vetra Upright Dual-Phone Gallery
     ------------------------------------------------------------------------ */
  function initVetraStage() {
    const proj = projectMap.get('vetra');
    const thumbBar = document.getElementById('vetraThumbBar');
    const mainDev = document.getElementById('vetraMainDevice');
    const backDev = document.getElementById('vetraBackDevice');
    if (!proj || !proj.stageScreens || !thumbBar || !mainDev || !backDev) return;

    let currentIdx = 0;

    thumbBar.innerHTML = proj.stageScreens
      .map(
        (scr, idx) =>
          `<button type="button" class="thumb-btn ${idx === 0 ? 'active' : ''}" data-vetra-idx="${idx}">${escapeHtml(scr.label)}</button>`
      )
      .join('');

    const btns = thumbBar.querySelectorAll('.thumb-btn');

    function setScreen(idx) {
      currentIdx = (idx + proj.stageScreens.length) % proj.stageScreens.length;
      const scr = proj.stageScreens[currentIdx];
      btns.forEach((b, i) => b.classList.toggle('active', i === currentIdx));

      mainDev.classList.add('is-swapping');
      backDev.classList.add('is-swapping');
      window.setTimeout(() => {
        mainDev.querySelector('img').src = scr.main;
        backDev.querySelector('img').src = scr.left;
        mainDev.classList.remove('is-swapping');
        backDev.classList.remove('is-swapping');
      }, 150);
    }

    btns.forEach((btn) => {
      btn.addEventListener('click', () => setScreen(parseInt(btn.getAttribute('data-vetra-idx'), 10)));
    });

    backDev.style.cursor = 'pointer';
    backDev.addEventListener('click', () => setScreen(currentIdx + 1));
  }

  /* ------------------------------------------------------------------------
     8. Nomi Interactive Light / Dark Drag-Compare Showcase
     ------------------------------------------------------------------------ */
  function initNomiCompare() {
    const viewport = document.getElementById('nomiCompareViewport');
    const overlay = document.getElementById('nomiCompareOverlay');
    const divider = document.getElementById('nomiCompareDivider');
    const knob = document.getElementById('nomiCompareKnob');
    const baseImg = document.getElementById('nomiBaseImg');
    const hintEl = document.getElementById('nomiCompareHint');
    const modeBar = document.getElementById('nomiModeBar');

    if (!viewport || !overlay || !divider || !knob || !baseImg || !modeBar) return;

    let pct = 50;
    let dragging = false;
    let compareEnabled = true;

    function updatePosition(nextPct) {
      pct = Math.max(6, Math.min(94, nextPct));
      overlay.style.clipPath = `inset(0 ${(100 - pct).toFixed(2)}% 0 0)`;
      divider.style.left = `${pct.toFixed(2)}%`;
      knob.style.left = `${pct.toFixed(2)}%`;
    }

    function updateFromClientX(clientX) {
      const rect = viewport.getBoundingClientRect();
      const raw = ((clientX - rect.left) / Math.max(rect.width, 1)) * 100;
      updatePosition(raw);
    }

    viewport.addEventListener('pointerdown', (e) => {
      if (!compareEnabled) return;
      dragging = true;
      viewport.setPointerCapture(e.pointerId);
      updateFromClientX(e.clientX);
    });

    viewport.addEventListener('pointermove', (e) => {
      if (!dragging || !compareEnabled) return;
      updateFromClientX(e.clientX);
    });

    function endDrag() {
      dragging = false;
    }

    viewport.addEventListener('pointerup', endDrag);
    viewport.addEventListener('pointercancel', endDrag);

    // Switch between Compare Light/Dark, Dompet Kartu, and Scan Nota OCR
    const modeBtns = modeBar.querySelectorAll('[data-nomi-mode]');
    modeBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const mode = btn.getAttribute('data-nomi-mode');
        modeBtns.forEach((b) => b.classList.toggle('active', b === btn));

        if (mode === 'compare') {
          compareEnabled = true;
          baseImg.src = 'assets/screens/nomi-beranda-dark.webp';
          overlay.style.display = 'block';
          divider.style.display = 'block';
          knob.style.display = 'flex';
          viewport.style.cursor = 'ew-resize';
          updatePosition(50);
          if (hintEl) hintEl.querySelector('span').textContent = 'Geser garis pada layar untuk bandingkan Morning Mist Light / Dark';
        } else {
          compareEnabled = false;
          overlay.style.display = 'none';
          divider.style.display = 'none';
          knob.style.display = 'none';
          viewport.style.cursor = 'default';
          baseImg.src = mode === 'rekening' ? 'assets/screens/nomi-rekening.webp' : 'assets/screens/nomi-ocr.webp';
          if (hintEl) {
            hintEl.querySelector('span').textContent =
              mode === 'rekening'
                ? 'Tampilan Stacked-Card dompet rekening fisik Nomi'
                : 'Pemindaian nota otomatis berbasis Google ML Kit OCR';
          }
        }
      });
    });

    // Gentle one-time intro glide when scrolled into view so user notices draggability
    if (!prefersReducedMotion && 'IntersectionObserver' in window) {
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting && compareEnabled) {
              const start = performance.now();
              const dur = 1100;
              function glide(now) {
                if (dragging || !compareEnabled) return;
                const t = Math.min((now - start) / dur, 1);
                const wave = Math.sin(t * Math.PI * 2) * 14 * (1 - t * 0.4);
                updatePosition(50 + wave);
                if (t < 1) window.requestAnimationFrame(glide);
                else updatePosition(50);
              }
              window.requestAnimationFrame(glide);
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.4 }
      );
      obs.observe(viewport);
    }

    updatePosition(50);
  }

  /* ------------------------------------------------------------------------
     9. Kivlo Full-Width Stage with Physics Sliding Tab Pill
     ------------------------------------------------------------------------ */
  function initKivloStage() {
    const tabRail = document.getElementById('kivloTabRail');
    const slidingPill = document.getElementById('kivloSlidingPill');
    const imgEl = document.getElementById('kivloStageImg');
    const listEl = document.getElementById('kivloLayerList');
    const proj = projectMap.get('kivlo');
    if (!tabRail || !slidingPill || !imgEl || !listEl || !proj || !proj.stageViews) return;

    proj.stageViews.forEach((v, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `kivlo-tab-btn ${idx === 0 ? 'active' : ''}`;
      btn.textContent = v.label;
      btn.setAttribute('data-kivlo-idx', String(idx));
      tabRail.appendChild(btn);
    });

    const tabBtns = tabRail.querySelectorAll('.kivlo-tab-btn');

    function syncKivloPill() {
      const active = tabRail.querySelector('.kivlo-tab-btn.active');
      positionSlidingPill(tabRail, slidingPill, active);
    }

    pillSyncCallbacks.push(syncKivloPill);

    function renderView(idx) {
      const view = proj.stageViews[idx];
      if (!view) return;
      tabBtns.forEach((b, i) => b.classList.toggle('active', i === idx));
      syncKivloPill();

      imgEl.style.opacity = '0.25';
      imgEl.style.transform = 'scale(0.95)';
      window.setTimeout(() => {
        imgEl.src = view.img;
        imgEl.style.opacity = '1';
        imgEl.style.transform = 'scale(1)';
      }, 150);

      listEl.innerHTML = view.layers
        .map(
          (l) => `
          <div class="layer-card">
            <strong>${escapeHtml(l.title)}</strong>
            <span>${escapeHtml(l.desc)}</span>
          </div>
        `
        )
        .join('');
    }

    tabBtns.forEach((btn) => {
      btn.addEventListener('click', () => renderView(parseInt(btn.getAttribute('data-kivlo-idx'), 10)));
    });

    renderView(0);
    window.setTimeout(syncKivloPill, 80);
  }

  /* ------------------------------------------------------------------------
     10. Noxint & Vulnex Live Streaming CLI Runners
     ------------------------------------------------------------------------ */
  function initCliStages() {
    document.querySelectorAll('[data-cli-stage]').forEach((stageEl) => {
      const projectId = stageEl.getAttribute('data-cli-stage');
      const proj = projectMap.get(projectId);
      if (!proj || !proj.stageRuns) return;

      const pillGroup = stageEl.querySelector('.stage-pill-group');
      const bodyEl = stageEl.querySelector('.cli-runner-body');
      const replayBtn = stageEl.querySelector('[data-replay-cli]');
      if (!pillGroup || !bodyEl) return;

      let activeIdx = 0;
      let timers = [];

      pillGroup.innerHTML = proj.stageRuns
        .map(
          (run, idx) =>
            `<button type="button" class="stage-pill ${idx === 0 ? 'active' : ''}" data-run-idx="${idx}">${escapeHtml(run.label)}</button>`
        )
        .join('');

      const pills = pillGroup.querySelectorAll('.stage-pill');

      function clearTimers() {
        timers.forEach((id) => window.clearTimeout(id));
        timers = [];
      }

      function playRun(idx) {
        clearTimers();
        activeIdx = idx;
        const run = proj.stageRuns[idx];
        if (!run) return;

        pills.forEach((p, i) => p.classList.toggle('active', i === idx));
        bodyEl.innerHTML = '';

        const cmdLine = document.createElement('div');
        cmdLine.className = 'cli-line cmd';
        cmdLine.textContent = `$ ${run.cmd}`;
        bodyEl.appendChild(cmdLine);

        if (prefersReducedMotion) {
          run.lines.forEach((text, i) => {
            const line = document.createElement('div');
            line.className = `cli-line ${i === run.lines.length - 1 ? 'highlight' : 'meta'}`;
            line.textContent = text;
            bodyEl.appendChild(line);
          });
          return;
        }

        run.lines.forEach((text, i) => {
          const tid = window.setTimeout(() => {
            const line = document.createElement('div');
            line.className = `cli-line ${i === run.lines.length - 1 ? 'highlight' : 'meta'}`;
            line.textContent = text;
            if (i === run.lines.length - 1) {
              const cursor = document.createElement('span');
              cursor.className = 'cli-cursor';
              cursor.setAttribute('aria-hidden', 'true');
              line.appendChild(cursor);
            }
            bodyEl.appendChild(line);
          }, 200 + i * 220);
          timers.push(tid);
        });
      }

      pills.forEach((pill) => {
        pill.addEventListener('click', () => playRun(parseInt(pill.getAttribute('data-run-idx'), 10)));
      });

      if (replayBtn) {
        replayBtn.addEventListener('click', () => playRun(activeIdx));
      }

      if ('IntersectionObserver' in window) {
        const obs = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                playRun(0);
                obs.unobserve(entry.target);
              }
            });
          },
          { threshold: 0.25 }
        );
        obs.observe(stageEl);
      } else {
        playRun(0);
      }
    });
  }

  /* ------------------------------------------------------------------------
     11. Archive Index with Sliding Filter Pill
     ------------------------------------------------------------------------ */
  function initArchiveExplorer() {
    const grid = document.getElementById('archiveGrid');
    const filterRail = document.getElementById('archiveFilterRail');
    const filterPill = document.getElementById('filterSlidingPill');
    const filterBtns = document.querySelectorAll('.filter-btn');
    const searchInput = document.getElementById('archiveSearch');
    const emptyNotice = document.getElementById('archiveEmpty');
    const countLabel = document.getElementById('archiveCount');

    if (!grid) return;

    function syncFilterPill() {
      const active = filterRail ? filterRail.querySelector('.filter-btn.active') : null;
      positionSlidingPill(filterRail, filterPill, active);
    }

    pillSyncCallbacks.push(syncFilterPill);

    grid.innerHTML = DATA.projects
      .map((p) => {
        const topTags = p.stack
          .slice(0, 3)
          .map((t) => `<span class="tag-pill">${escapeHtml(t)}</span>`)
          .join('');
        return `
          <button type="button" class="archive-index-row" data-open-project="${escapeHtml(p.id)}" data-category="${escapeHtml(p.category)}" data-search="${escapeHtml((p.name + ' ' + p.subtitle + ' ' + p.summary + ' ' + p.stack.join(' ')).toLowerCase())}">
            <div>
              <div class="archive-name">${escapeHtml(p.name)}</div>
              <div class="bento-category">${escapeHtml(p.categoryLabel)}</div>
            </div>
            <div>
              <p class="archive-summary">${escapeHtml(p.summary)}</p>
              <div class="bento-tags" style="margin-top:8px;">${topTags}</div>
            </div>
            <div class="archive-row-right">
              <span class="archive-year">${escapeHtml(p.year)}</span>
              <span class="archive-arrow-pill" aria-hidden="true">
                <i data-lucide="arrow-up-right" style="width:16px;height:16px;"></i>
              </span>
            </div>
          </button>
        `;
      })
      .join('');

    refreshIcons();

    let currentCategory = 'all';

    function applyFilter() {
      const q = (searchInput ? searchInput.value : '').trim().toLowerCase();
      const rows = grid.querySelectorAll('.archive-index-row');
      let visible = 0;

      rows.forEach((row) => {
        const cat = row.getAttribute('data-category');
        const hay = row.getAttribute('data-search') || '';
        const show = (currentCategory === 'all' || cat === currentCategory) && (!q || hay.includes(q));
        row.classList.toggle('hidden', !show);
        if (show) visible += 1;
      });

      if (emptyNotice) emptyNotice.style.display = visible === 0 ? 'block' : 'none';
      if (countLabel) countLabel.textContent = `${visible} proyek ditampilkan`;
    }

    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        currentCategory = btn.getAttribute('data-filter') || 'all';
        filterBtns.forEach((b) => b.classList.toggle('active', b === btn));
        syncFilterPill();
        applyFilter();
      });
    });

    if (searchInput) searchInput.addEventListener('input', applyFilter);
    applyFilter();
    window.setTimeout(syncFilterPill, 80);
  }

  /* ------------------------------------------------------------------------
     12. Capabilities Matrix
     ------------------------------------------------------------------------ */
  function initCraftMatrix() {
    const tabs = document.querySelectorAll('.craft-tab');
    const titleEl = document.getElementById('craftTitle');
    const badgeEl = document.getElementById('craftBadge');
    const descEl = document.getElementById('craftDesc');
    const pointsEl = document.getElementById('craftPoints');
    const proofsEl = document.getElementById('craftProofs');

    if (!tabs.length || !pointsEl) return;

    function selectDomain(key) {
      const dom = DATA.domains[key];
      if (!dom) return;

      tabs.forEach((t) => {
        const active = t.getAttribute('data-domain') === key;
        t.classList.toggle('active', active);
        t.setAttribute('aria-selected', active ? 'true' : 'false');
      });

      if (titleEl) titleEl.textContent = dom.title;
      if (badgeEl) badgeEl.textContent = dom.badge;
      if (descEl) descEl.textContent = dom.description;

      pointsEl.innerHTML = dom.points
        .map(
          (pt) => `
          <div class="craft-point">
            <strong>${escapeHtml(pt.title)}</strong>
            <p>${escapeHtml(pt.text)}</p>
          </div>
        `
        )
        .join('');

      if (proofsEl) {
        proofsEl.innerHTML = dom.proofIds
          .map((pid) => {
            const proj = projectMap.get(pid);
            if (!proj) return '';
            return `<button type="button" class="proof-chip" data-open-project="${escapeHtml(proj.id)}">${escapeHtml(proj.name)}</button>`;
          })
          .join('');
      }
    }

    tabs.forEach((t) => t.addEventListener('click', () => selectDomain(t.getAttribute('data-domain'))));
    selectDomain('erp');
  }

  /* ------------------------------------------------------------------------
     13. Slide-Over Case Study Drawer
     ------------------------------------------------------------------------ */
  const drawerBackdrop = document.getElementById('drawerBackdrop');
  const drawerPanel = document.getElementById('drawerPanel');
  const drawerTitle = document.getElementById('drawerTitle');
  const drawerMeta = document.getElementById('drawerMeta');
  const drawerBody = document.getElementById('drawerBody');
  const drawerFooter = document.getElementById('drawerFooter');
  const drawerCloseBtn = document.getElementById('drawerClose');

  function openProjectDrawer(projectId) {
    const p = projectMap.get(projectId);
    if (!p || !drawerPanel || !drawerBackdrop) return;

    if (drawerTitle) drawerTitle.textContent = p.name;
    if (drawerMeta) drawerMeta.textContent = `${p.categoryLabel} | ${p.year}`;

    let galleryHtml = '';
    if (p.screenshots && p.screenshots.length) {
      galleryHtml = `
        <div>
          <div class="drawer-section-label">Tampilan Aktual</div>
          <div class="drawer-gallery">
            ${p.screenshots
              .map((shot) => `<img src="${escapeHtml(shot.src)}" alt="${escapeHtml(shot.alt)}" loading="lazy">`)
              .join('')}
          </div>
        </div>
      `;
    }

    let cliHtml = '';
    if (p.stageRuns && p.stageRuns.length) {
      cliHtml = `
        <div>
          <div class="drawer-section-label">Alur Perintah Utama</div>
          <ul class="drawer-list">
            ${p.stageRuns
              .map(
                (r) => `
                <li>
                  <div style="font-family:var(--font-mono);font-size:0.8rem;color:var(--ink-primary);margin-bottom:4px;">$ ${escapeHtml(r.cmd)}</div>
                  <div>${escapeHtml(r.lines[r.lines.length - 1] || '')}</div>
                </li>
              `
              )
              .join('')}
          </ul>
        </div>
      `;
    }

    const highlightsHtml = `
      <div>
        <div class="drawer-section-label">Arsitektur &amp; Fitur Utama</div>
        <ul class="drawer-list">
          ${p.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join('')}
        </ul>
      </div>
    `;

    const stackHtml = `
      <div>
        <div class="drawer-section-label">Teknologi Inti</div>
        <div class="bento-tags">
          ${p.stack.map((t) => `<span class="tag-pill">${escapeHtml(t)}</span>`).join('')}
        </div>
      </div>
    `;

    if (drawerBody) {
      drawerBody.innerHTML = `
        <p style="font-size:0.95rem;color:var(--ink-secondary);line-height:1.65;">${escapeHtml(p.summary)}</p>
        ${galleryHtml}
        ${cliHtml}
        ${highlightsHtml}
        ${stackHtml}
      `;
    }

    if (drawerFooter) {
      if (p.links && p.links.length) {
        drawerFooter.innerHTML = `
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            ${p.links
              .map(
                (l, i) => `
                <a href="${escapeHtml(l.url)}" target="_blank" rel="noopener noreferrer" class="btn ${i === 0 ? 'btn-primary' : 'btn-secondary'}" style="min-height:40px;font-size:0.84rem;${i === 0 ? 'padding:4px 4px 4px 16px;' : 'padding:8px 14px;'}">
                  <span>${escapeHtml(l.label)}</span>
                  ${i === 0 ? '<span class="btn-capsule" style="width:30px;height:30px;"><i data-lucide="arrow-up-right" style="width:14px;height:14px;"></i></span>' : `<i data-lucide="${escapeHtml(l.icon || 'external-link')}" style="width:14px;height:14px;"></i>`}
                </a>
              `
              )
              .join('')}
          </div>
        `;
      } else {
        drawerFooter.innerHTML = `
          <span style="font-size:0.82rem;color:var(--ink-muted);">Repositori internal / terikat NDA. Hubungi langsung untuk diskusi teknis.</span>
          <a href="#kontak" class="btn btn-secondary" id="drawerContactJump" style="min-height:38px;padding:8px 14px;font-size:0.82rem;">Diskusi Sistem</a>
        `;
        const jumpBtn = document.getElementById('drawerContactJump');
        if (jumpBtn) jumpBtn.addEventListener('click', closeProjectDrawer);
      }
    }

    drawerBackdrop.classList.add('open');
    drawerPanel.classList.add('open');
    drawerPanel.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    refreshIcons();
  }

  function closeProjectDrawer() {
    if (!drawerPanel || !drawerBackdrop) return;
    drawerBackdrop.classList.remove('open');
    drawerPanel.classList.remove('open');
    drawerPanel.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  function initDrawerTriggers() {
    document.addEventListener('click', (e) => {
      const trigger = e.target.closest('[data-open-project]');
      if (trigger) {
        const pid = trigger.getAttribute('data-open-project');
        if (pid) openProjectDrawer(pid);
      }
    });

    if (drawerCloseBtn) drawerCloseBtn.addEventListener('click', closeProjectDrawer);
    if (drawerBackdrop) drawerBackdrop.addEventListener('click', closeProjectDrawer);
  }

  /* ------------------------------------------------------------------------
     14. Command Palette (Ctrl+K) & CV Modal
     ------------------------------------------------------------------------ */
  const cmdModal = document.getElementById('cmdModal');
  const cmdInput = document.getElementById('cmdInput');
  const cmdResults = document.getElementById('cmdResults');
  const cmdOpenBtn = document.getElementById('cmdOpenBtn');

  const cmdItems = [
    ...DATA.projects.map((p) => ({
      title: p.name,
      sub: p.subtitle,
      badge: 'Proyek',
      icon: 'folder-code',
      action: () => openProjectDrawer(p.id)
    })),
    {
      title: 'Karya Pilihan',
      sub: 'Lompat ke panggung showcase',
      badge: 'Bagian',
      icon: 'layout-grid',
      action: () => scrollToSection('karya')
    },
    {
      title: 'Arsip Lengkap Proyek',
      sub: 'Filter dan cari seluruh 12 proyek',
      badge: 'Bagian',
      icon: 'archive',
      action: () => scrollToSection('arsip')
    },
    {
      title: 'Preview CV (PDF)',
      sub: 'Buka dokumen CV Yoga Setyawan Purwanto',
      badge: 'Aksi',
      icon: 'file-text',
      action: () => openCvModal()
    },
    {
      title: 'Salin Alamat Email',
      sub: 'astdnn48@gmail.com',
      badge: 'Aksi',
      icon: 'copy',
      action: () => copyEmail('astdnn48@gmail.com')
    },
    {
      title: 'Ganti Tema Abu Gelap / Terang',
      sub: 'Ubah mode tampilan antarmuka',
      badge: 'Tema',
      icon: 'contrast',
      action: () => {
        const cur = document.documentElement.getAttribute('data-theme');
        applyTheme(cur === 'dark' ? 'light' : 'dark');
      }
    }
  ];

  let filteredCmds = cmdItems.slice();
  let selectedCmdIdx = 0;

  function renderCmdList() {
    if (!cmdResults) return;
    if (!filteredCmds.length) {
      cmdResults.innerHTML =
        '<div style="padding:20px;text-align:center;font-size:0.86rem;color:var(--ink-muted);">Tidak ada perintah atau proyek yang cocok.</div>';
      return;
    }

    cmdResults.innerHTML = filteredCmds
      .map(
        (item, idx) => `
        <button type="button" class="cmd-item ${idx === selectedCmdIdx ? 'selected' : ''}" data-cmd-idx="${idx}">
          <div class="cmd-item-left">
            <i data-lucide="${escapeHtml(item.icon)}" style="width:16px;height:16px;color:var(--ink-muted);flex-shrink:0;"></i>
            <div>
              <div class="cmd-item-title">${escapeHtml(item.title)}</div>
              <div class="cmd-item-sub">${escapeHtml(item.sub)}</div>
            </div>
          </div>
          <span class="cmd-badge">${escapeHtml(item.badge)}</span>
        </button>
      `
      )
      .join('');

    refreshIcons();

    cmdResults.querySelectorAll('.cmd-item').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = parseInt(btn.getAttribute('data-cmd-idx'), 10);
        const target = filteredCmds[idx];
        closeCommandPalette();
        if (target && target.action) target.action();
      });
    });
  }

  function openCommandPalette() {
    if (!cmdModal) return;
    cmdModal.classList.add('open');
    cmdModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    if (cmdInput) {
      cmdInput.value = '';
      filteredCmds = cmdItems.slice();
      selectedCmdIdx = 0;
      renderCmdList();
      window.setTimeout(() => cmdInput.focus(), 40);
    }
  }

  function closeCommandPalette() {
    if (!cmdModal) return;
    cmdModal.classList.remove('open');
    cmdModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  function initCommandPalette() {
    if (cmdOpenBtn) cmdOpenBtn.addEventListener('click', openCommandPalette);
    if (cmdModal) {
      cmdModal.addEventListener('click', (e) => {
        if (e.target === cmdModal) closeCommandPalette();
      });
    }

    if (cmdInput) {
      cmdInput.addEventListener('input', () => {
        const q = cmdInput.value.trim().toLowerCase();
        filteredCmds = cmdItems.filter(
          (i) =>
            i.title.toLowerCase().includes(q) ||
            i.sub.toLowerCase().includes(q) ||
            i.badge.toLowerCase().includes(q)
        );
        selectedCmdIdx = 0;
        renderCmdList();
      });

      cmdInput.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowDown') {
          e.preventDefault();
          selectedCmdIdx = Math.min(selectedCmdIdx + 1, Math.max(filteredCmds.length - 1, 0));
          renderCmdList();
        } else if (e.key === 'ArrowUp') {
          e.preventDefault();
          selectedCmdIdx = Math.max(selectedCmdIdx - 1, 0);
          renderCmdList();
        } else if (e.key === 'Enter' && filteredCmds[selectedCmdIdx]) {
          e.preventDefault();
          const chosen = filteredCmds[selectedCmdIdx];
          closeCommandPalette();
          chosen.action();
        }
      });
    }

    document.addEventListener('keydown', (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (cmdModal && cmdModal.classList.contains('open')) closeCommandPalette();
        else openCommandPalette();
      } else if (e.key === 'Escape') {
        closeCommandPalette();
        closeProjectDrawer();
        closeCvModal();
      }
    });
  }

  const cvModal = document.getElementById('cvModal');
  const cvFrame = document.getElementById('cvFrame');
  const cvCloseBtn = document.getElementById('cvCloseBtn');

  function openCvModal() {
    if (!cvModal || !cvFrame) return;
    if (!cvFrame.src || cvFrame.src === window.location.href) {
      cvFrame.src = 'https://drive.google.com/file/d/1Rk5Mdu3G75TwLHxBnJttavgqscBvGUX7/preview';
    }
    cvModal.classList.add('open');
    cvModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeCvModal() {
    if (!cvModal) return;
    cvModal.classList.remove('open');
    cvModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  function initCvModal() {
    document.querySelectorAll('[data-open-cv]').forEach((btn) => btn.addEventListener('click', openCvModal));
    if (cvCloseBtn) cvCloseBtn.addEventListener('click', closeCvModal);
    if (cvModal) {
      cvModal.addEventListener('click', (e) => {
        if (e.target === cvModal) closeCvModal();
      });
    }
  }

  /* ------------------------------------------------------------------------
     15. Contact Form & Copy Email
     ------------------------------------------------------------------------ */
  function copyEmail(email, btn) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(email).catch(() => {});
    }
    if (btn) {
      const original = btn.innerHTML;
      btn.innerHTML = '<i data-lucide="check" style="width:14px;height:14px;"></i> Tersalin';
      refreshIcons();
      window.setTimeout(() => {
        btn.innerHTML = original;
        refreshIcons();
      }, 1800);
    }
  }

  function initContact() {
    document.querySelectorAll('[data-copy-email]').forEach((btn) => {
      btn.addEventListener('click', () => {
        copyEmail(btn.getAttribute('data-copy-email') || 'astdnn48@gmail.com', btn);
      });
    });

    const form = document.getElementById('contactForm');
    const statusEl = document.getElementById('contactStatus');
    if (!form || !statusEl) return;

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const submitBtn = form.querySelector('button[type="submit"]');
      const name = (form.elements.name.value || '').trim();
      const email = (form.elements.email.value || '').trim();
      const message = (form.elements.message.value || '').trim();
      const gotcha = form.elements._gotcha ? form.elements._gotcha.value : '';

      if (name.length < 2) {
        showStatus('error', 'Nama harus diisi minimal 2 karakter.');
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showStatus('error', 'Format alamat email tidak valid.');
        return;
      }
      if (message.length < 8) {
        showStatus('error', 'Pesan minimal 8 karakter.');
        return;
      }

      if (submitBtn) submitBtn.disabled = true;

      try {
        const res = await fetch('/api/contact', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name, email, message, _gotcha: gotcha })
        });
        const payload = await res.json().catch(() => ({}));
        if (res.ok && payload.success) {
          showStatus('success', payload.message || 'Pesan berhasil terkirim.');
          form.reset();
        } else {
          showStatus(
            'error',
            payload.message || 'Endpoint /api/contact belum aktif di mode statis. Hubungi via WhatsApp atau Email langsung.'
          );
        }
      } catch (_) {
        showStatus(
          'success',
          'Validasi form berhasil (mode preview prototype statis). Saat dijalankan dengan server/index.js, pesan terkirim ke astdnn48@gmail.com.'
        );
        form.reset();
      } finally {
        if (submitBtn) submitBtn.disabled = false;
      }
    });

    function showStatus(type, text) {
      statusEl.className = `form-status ${type}`;
      statusEl.textContent = text;
    }
  }

  function scrollToSection(id) {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' });
    }
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initPointerAtmosphere();
    initCountUp();
    initScrollMechanics();
    initObservers();
    initVetraStage();
    initNomiCompare();
    initKivloStage();
    initCliStages();
    initArchiveExplorer();
    initCraftMatrix();
    initDrawerTriggers();
    initCommandPalette();
    initCvModal();
    initContact();
    refreshIcons();
  });
})();
