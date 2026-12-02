// Nexora Application Router, Page Renderers & Lecture Studio

import {
  SUBJECTS,
  CHAPTERS,
  TOPICS,
  getSubjectById,
  getChapterById,
  getTopicById,
  getChaptersBySubject,
  getTopicsBySubject,
  getTopicsByChapter,
  getTopicBreadcrumbPath
} from './data/catalogue.js';

import { getLectureForTopic } from './data/lectures.js';
import { mountHeroUniverse } from './three/hero-universe.js';
import {
  mountNewtonsLawsScene,
  mountCircuit3DScene,
  mountAtomScene,
  mountHeartScene,
  mountSolarSystemScene,
  mountElectricMotorScene,
  mountEarthScene
} from './three/lecture-scenes.js';

import {
  mountBattery3DScene,
  mountSolarPanel3DScene,
  mountRefrigerator3DScene,
  mountAC3DScene,
  mountCarDrivetrain3DScene,
  mountAircraft3DScene,
  mountGPS3DScene,
  mountMobileNet3DScene,
  mountInternet3DScene,
  mountCamera3DScene,
  mountFiberOptics3DScene
} from './three/everyday-scenes.js';

import {
  mountCpuLab,
  mountPhotosynthesisLab,
  mountQuadraticLab,
  mountEconomicsLab,
  mountCognitiveBiasLab,
  mountBatteryAcademyLab,
  mountConceptExplorerLab
} from './components/interactive-labs.js';
import { PHYSICS_CHEM_ANIMATIONS } from './components/physics-chem-animations.js';

import { initGlobalSearchModal, bindHeroSearch, recordRecentTopic } from './search.js';

const COMPLETED_KEY = 'nexora_completed_topics_v1';
let activeSceneHandle = null;

function esc(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function getCompletedTopics() {
  try {
    const raw = localStorage.getItem(COMPLETED_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function markTopicCompleted(topicId) {
  try {
    const list = getCompletedTopics();
    if (!list.includes(topicId)) {
      list.push(topicId);
      localStorage.setItem(COMPLETED_KEY, JSON.stringify(list));
    }
  } catch {
    // ignore storage errors
  }
}

function refreshIcons() {
  if (window.lucide && typeof window.lucide.createIcons === 'function') {
    window.lucide.createIcons();
  }
}

function cleanupActiveScene() {
  if (activeSceneHandle && typeof activeSceneHandle.dispose === 'function') {
    try {
      activeSceneHandle.dispose();
    } catch {
      // ignore disposal errors
    }
  }
  activeSceneHandle = null;
}

function navigate(route) {
  const clean = (route || 'home').replace(/^#/, '');
  if (window.location.hash !== '#' + clean) {
    window.location.hash = '#' + clean;
  } else {
    renderRoute(clean);
  }
}

function navigateTopic(topicId) {
  navigate(`topic/${topicId}`);
}

/* ==========================================================================
   LOADING GATE CONTROLLER (Ensures 3D Home Renders Before Reveal)
   ========================================================================== */
function setBootLoaderProgress(pct, label) {
  const fill = document.getElementById('nxBootFill');
  const pctEl = document.getElementById('nxBootPct');
  const labelEl = document.getElementById('nxBootLabel');
  if (fill) fill.style.width = `${Math.max(0, Math.min(100, pct))}%`;
  if (pctEl) pctEl.textContent = `${Math.round(pct)}%`;
  if (labelEl && label) labelEl.textContent = label;
}

function showBootLoader(pct = 24, label = 'Preparing 3D observatory…') {
  const loader = document.getElementById('nxBootLoader');
  if (!loader) return;
  loader.hidden = false;
  loader.classList.remove('is-ready');
  loader.setAttribute('aria-busy', 'true');
  setBootLoaderProgress(pct, label);
}

function hideBootLoader() {
  const loader = document.getElementById('nxBootLoader');
  if (!loader || loader.hidden) return;
  loader.setAttribute('aria-busy', 'false');
  loader.classList.add('is-ready');
  setTimeout(() => {
    if (loader.classList.contains('is-ready')) {
      loader.hidden = true;
    }
  }, 380);
}

/* ==========================================================================
   PAGE: HOMEPAGE (Complete Scroll-Driven Three.js Universe)
   ========================================================================== */
function renderHome(main) {
  document.body.classList.add('nx-is-home');
  showBootLoader(28, 'Preparing 3D learning environment…');

  const total3DLabs = TOPICS.filter(t => t.has3D).length;
  const totalInteractive = TOPICS.filter(t => t.has3D || t.lectureId).length;

  const actsMeta = [
    { id: 'nxAct1', label: 'Nexora', title: 'Nexora: See the mechanism. Own the idea.' },
    { id: 'nxAct2', label: 'Why 3D', title: 'Why static formulas hide the mechanism' },
    { id: 'nxAct3', label: 'Connect', title: 'Connect atomic rules to living systems' },
    { id: 'nxAct4', label: 'Method', title: 'Open, test, and verify predictions' },
    { id: 'nxAct5', label: '3 Labs', title: 'Pick one of 3 starter labs' }
  ];

  const starterTopics = [
    {
      id: 'phys-ohms-law',
      domain: 'Physics',
      title: 'Ohm’s Law & Electric Circuits',
      duration: '15 min',
      benefit: 'Set battery voltage and resistor load on a live 3D board to watch current climb and filaments heat.',
      cta: 'Open circuit lab'
    },
    {
      id: 'bio-heart',
      domain: 'Biology',
      title: 'Four-Chamber Human Heart',
      duration: '15 min',
      benefit: 'Adjust heart rate in beats per minute and isolate oxygen-poor and oxygen-rich blood circulation.',
      cta: 'Open heart model'
    },
    {
      id: 'ev-batteries',
      domain: 'Everyday Science',
      title: 'How Batteries Work',
      duration: '22 min',
      benefit: 'Watch Li⁺ ions cross a separator under load, then wire cells in series and parallel.',
      cta: 'Open battery lab'
    }
  ];

  main.innerHTML = `
    <div class="nx-scroll-universe" id="nxScrollStory">
      <!-- Fixed Full-Viewport Three.js WebGL Stage -->
      <div class="nx-fixed-stage" id="nxHeroCanvas" aria-label="Interactive scroll-animated 3D Nexora studio"></div>
      <div class="nx-fixed-scrim" aria-hidden="true"></div>

      <!-- Fixed Right-Edge Scroll Chapter Telemetry Rail -->
      <aside class="nx-scroll-rail" id="nxScrollRail" aria-label="3D Story Chapters">
        <div class="nx-rail-meter mono">
          <span id="nxScrollPct">0%</span>
        </div>
        <nav class="nx-rail-dots" aria-label="Jump to 3D chapter">
          ${actsMeta.map((act, idx) => `
            <button type="button" class="nx-rail-btn ${idx === 0 ? 'active' : ''}" data-jump-act="${act.id}" aria-label="Jump to ${esc(act.title)}">
              <span class="nx-rail-label">${esc(act.label)}</span>
              <span class="nx-rail-dot" aria-hidden="true"></span>
            </button>
          `).join('')}
        </nav>
      </aside>

      <!-- Minimal Bottom Edge 3D Subject & Playback Bar (No Card Box) -->
      <div class="nx-bottom-hud" aria-live="polite">
        <div class="nx-specimen-info">
          <span class="nx-specimen-dot" id="nxSpecimenDot"></span>
          <div class="nx-specimen-text">
            <strong id="nxSpecimenName">Mathematics</strong>
            <span id="nxSpecimenMeta" class="mono">22 topics · 3 tracks</span>
          </div>
          <a href="#subject/mathematics" class="nx-hud-inline-link" id="nxSpecimenLink">Open subject</a>
        </div>
        <div class="nx-specimen-controls">
          <button type="button" class="nx-hud-btn" id="nxSpecimenPrev" aria-label="Previous subject node">
            <i data-lucide="chevron-left" aria-hidden="true"></i>
          </button>
          <button type="button" class="nx-hud-btn" id="nxSpecimenNext" aria-label="Next subject node">
            <i data-lucide="chevron-right" aria-hidden="true"></i>
          </button>
          <button type="button" class="nx-hud-btn" id="nxHeroPauseBtn" aria-label="Pause 3D animation" aria-pressed="false">
            <i data-lucide="pause" aria-hidden="true"></i>
          </button>
        </div>
      </div>

      <!-- ===================================================================
           ACT 1: Nexora Brand Identity, Tagline & Motive (Open Editorial, Zero Cards)
           =================================================================== -->
      <section class="nx-story-chapter nx-story-left nx-story-hero" id="nxAct1" aria-label="Nexora mission and overview">
        <div class="nx-container">
          <div class="nx-story-open nx-hero-open in-view">
            <div class="nx-hero-brand-lockup">
              <span class="nx-hero-brand-word" translate="no">Nexora</span>
              <span class="nx-hero-tagline">See the mechanism. Own the idea.</span>
            </div>
            <h1 class="nx-hero-title">Nexora turns frozen textbook concepts into living 3D systems.</h1>
            <p class="nx-hero-sub">
              Most learners struggle with science and engineering because books flatten moving machines onto still paper. Nexora puts the working mechanism in your hands first, so you can rotate it, change its inputs, and see why it behaves the way it does.
            </p>

            <div class="nx-hero-search">
              <label for="nxHeroSearchInput" class="nx-sr-only">Search Nexora concepts, laws, or machines</label>
              <div class="nx-hero-search-row">
                <i data-lucide="search" aria-hidden="true"></i>
                <input
                  type="search"
                  id="nxHeroSearchInput"
                  name="heroTopicSearch"
                  placeholder="Search Nexora: e.g. Ohm’s law, human heart, or batteries…"
                  autocomplete="off"
                />
              </div>
              <div class="nx-inline-dropdown" id="nxHeroSearchDropdown" hidden></div>
            </div>

            <div class="nx-hero-actions">
              <button type="button" class="nx-btn nx-btn-primary" id="nxScrollToMethodBtn">Follow the 3D story</button>
              <a href="#explore" class="nx-btn nx-btn-ghost">Browse ${TOPICS.length} topics</a>
            </div>

            <div class="nx-scroll-cue mono">
              <i data-lucide="arrow-down" aria-hidden="true"></i>
              <span>Scroll to fly through 3D exhibits · Click any orbiting sphere</span>
            </div>
          </div>
        </div>
      </section>

      <!-- ===================================================================
           ACT 2: Script Part 1 — Static Formulas Hide the Mechanism (Open Editorial)
           =================================================================== -->
      <section class="nx-story-chapter nx-story-right" id="nxAct2" aria-labelledby="nxAct2Title">
        <div class="nx-container">
          <div class="nx-story-open">
            <span class="nx-story-act-tag mono">Why Nexora exists · Part 1</span>
            <h2 id="nxAct2Title" class="nx-story-title">Formulas tell you the answer after the work happens.</h2>
            <p class="nx-story-desc">
              Reading V = I × R on paper leaves electric current invisible. Raise the drive voltage below to accelerate instanced electrons around the copper solenoid and watch the cobalt magnetic flux expand live.
            </p>

            <div class="nx-3d-inline-control">
              <label for="nxAct2Voltage">
                <span>Drive Voltage</span>
                <strong id="nxAct2VoltageVal" class="mono">12&nbsp;V · 1.50&nbsp;A</strong>
              </label>
              <input id="nxAct2Voltage" type="range" min="4" max="24" step="1" value="12" />
            </div>

            <p class="nx-story-takeaway">
              When you watch the system respond to your own hands, the equation turns into physical intuition.
            </p>
          </div>
        </div>
      </section>

      <!-- ===================================================================
           ACT 3: Script Part 2 — Connect Scales Across Disciplines (Open Editorial)
           =================================================================== -->
      <section class="nx-story-chapter nx-story-left" id="nxAct3" aria-labelledby="nxAct3Title">
        <div class="nx-container">
          <div class="nx-story-open">
            <span class="nx-story-act-tag mono">Why Nexora exists · Part 2</span>
            <h2 id="nxAct3Title" class="nx-story-title">Stop memorizing subjects in separate boxes.</h2>
            <p class="nx-story-desc">
              Atomic orbitals in chemistry and DNA strands in biology follow the same physical geometry. Spin the Bohr nucleus beside a scroll-driven double helix to trace how tiny rules shape living structures.
            </p>

            <div class="nx-3d-inline-control">
              <label for="nxAct3Excite">
                <span>Shell Excitation</span>
                <strong id="nxAct3ExciteVal" class="mono">1.0× frequency</strong>
              </label>
              <input id="nxAct3Excite" type="range" min="0.4" max="2.4" step="0.1" value="1.0" />
            </div>

            <p class="nx-story-takeaway">
              Nexora links concepts across ${SUBJECTS.length} disciplines so every lesson reinforces the next.
            </p>
          </div>
        </div>
      </section>

      <!-- ===================================================================
           ACT 4: Script Part 3 — How Nexora Teaches (Open Editorial)
           =================================================================== -->
      <section class="nx-story-chapter nx-story-right" id="nxAct4" aria-labelledby="nxAct4Title">
        <div class="nx-container">
          <div class="nx-story-open">
            <span class="nx-story-act-tag mono">How Nexora helps you understand</span>
            <h2 id="nxAct4Title" class="nx-story-title">Open the machine, push its limits, then verify your prediction.</h2>
            <p class="nx-story-desc">
              Every lesson in Nexora follows three steps so ideas stick long after you close the window.
            </p>

            <div class="nx-3d-inline-control">
              <label for="nxAct4Flow">
                <span>Cell Load &amp; Airflow</span>
                <strong id="nxAct4FlowVal" class="mono">1.0× velocity</strong>
              </label>
              <input id="nxAct4Flow" type="range" min="0.4" max="2.4" step="0.1" value="1.0" />
            </div>

            <ol class="nx-learn-loop">
              <li>
                <strong>Rotate and split the 3D model</strong>
                <span>Inspect internal parts instead of guessing from a flat side view.</span>
              </li>
              <li>
                <strong>Change real physical parameters</strong>
                <span>Vary voltage, mass, or airflow and read live instrument telemetry.</span>
              </li>
              <li>
                <strong>Test your prediction</strong>
                <span>Answer targeted cause-and-effect checks before moving to the next topic.</span>
              </li>
            </ol>
          </div>
        </div>
      </section>

      <!-- ===================================================================
           ACT 5: Script Part 4 — 3 Starter Labs (Hairline Ledger, Zero Cards)
           =================================================================== -->
      <section class="nx-story-chapter nx-story-center" id="nxAct5" aria-labelledby="nxAct5Title">
        <div class="nx-container">
          <div class="nx-story-atlas-open">
            <div class="nx-atlas-head">
              <span class="nx-story-act-tag mono">Your first 15 minutes in Nexora</span>
              <h2 id="nxAct5Title" class="nx-story-title">Pick one of 3 labs to test the method yourself.</h2>
              <p class="nx-story-desc" style="margin-bottom:0;">
                Start with electricity, human anatomy, or electrochemistry, or browse the full ${TOPICS.length}-topic catalogue.
              </p>
            </div>

            <div class="nx-starter-ledger">
              ${starterTopics.map((item, idx) => `
                <a href="#topic/${item.id}" class="nx-starter-row">
                  <div class="nx-starter-row-meta mono">
                    <span>0${idx + 1}</span>
                    <span>${esc(item.domain)} · ${esc(item.duration)}</span>
                  </div>
                  <div class="nx-starter-row-body">
                    <h3>${esc(item.title)}</h3>
                    <p>${esc(item.benefit)}</p>
                  </div>
                  <span class="nx-starter-row-cta">${esc(item.cta)}</span>
                </a>
              `).join('')}
            </div>

            <div class="nx-starter-footer">
              <span>${TOPICS.length} structured lessons and ${total3DLabs} WebGL labs across ${SUBJECTS.length} disciplines.</span>
              <div class="nx-starter-footer-actions">
                <a href="#explore" class="nx-btn nx-btn-primary nx-btn-sm">Browse all ${TOPICS.length} topics</a>
                <a href="#discover" class="nx-btn nx-btn-ghost nx-btn-sm">See ${totalInteractive} interactive labs</a>
                <a href="#about" class="nx-btn nx-btn-ghost nx-btn-sm">About Nexora</a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  `;

  // Specimen HUD elements for Astrolabe + 3D pause/resume
  const specDot = document.getElementById('nxSpecimenDot');
  const specName = document.getElementById('nxSpecimenName');
  const specMeta = document.getElementById('nxSpecimenMeta');
  const specLink = document.getElementById('nxSpecimenLink');
  const prevBtn = document.getElementById('nxSpecimenPrev');
  const nextBtn = document.getElementById('nxSpecimenNext');
  const pauseBtn = document.getElementById('nxHeroPauseBtn');
  const pctEl = document.getElementById('nxScrollPct');
  const railBtns = main.querySelectorAll('[data-jump-act]');
  const storyCards = main.querySelectorAll('.nx-story-open, .nx-story-atlas-open');
  const storyRoot = document.getElementById('nxScrollStory');
  const scrollToMethodBtn = document.getElementById('nxScrollToMethodBtn');
  const navEl = document.getElementById('nxNav');

  function updateSpecimenHud(subj) {
    if (!subj || !specName) return;
    const count = getTopicsBySubject(subj.id).length;
    const tracks = subj.learningLevels.length > 0 ? `${subj.learningLevels.length} tracks` : 'Direct access';
    specDot.style.background = subj.color;
    specName.textContent = subj.title;
    specMeta.textContent = `${count} topics · ${tracks}`;
    specLink.setAttribute('href', `#subject/${subj.id}`);
  }

  function updateActiveRail(actIdx, progress) {
    if (pctEl) pctEl.textContent = `${Math.round(progress * 100)}%`;
    railBtns.forEach((btn, idx) => {
      btn.classList.toggle('active', idx === actIdx);
    });
  }

  let loaderReleased = false;
  let sceneReady = false;
  let fontsReady = false;

  const tryReleaseLoader = () => {
    if (loaderReleased) return;
    if (sceneReady && fontsReady) {
      loaderReleased = true;
      hideBootLoader();
    }
  };

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => {
      fontsReady = true;
      tryReleaseLoader();
    });
  } else {
    fontsReady = true;
  }

  // Fallback timer ensures loader never blocks if fonts or WebGL stall
  const loaderFallbackTimer = setTimeout(() => {
    sceneReady = true;
    fontsReady = true;
    tryReleaseLoader();
  }, 1800);

  const heroHandle = mountHeroUniverse(
    document.getElementById('nxHeroCanvas'),
    SUBJECTS,
    {
      onSelectSubject: subjectId => navigate(`subject/${subjectId}`),
      onFocusSubject: subj => updateSpecimenHud(subj),
      onActChange: (actIdx, t) => updateActiveRail(actIdx, t),
      onProgress: (pct, label) => setBootLoaderProgress(pct, label),
      onReady: () => {
        sceneReady = true;
        tryReleaseLoader();
      }
    }
  );

  // Scroll choreography listener -> drives CatmullRomCurve3 camera & nav float state
  function syncScroll() {
    if (navEl) navEl.classList.toggle('is-scrolled', window.scrollY > 36);
    if (!storyRoot || !heroHandle) return;
    const rect = storyRoot.getBoundingClientRect();
    const scrollable = Math.max(storyRoot.offsetHeight - window.innerHeight, 1);
    const scrolled = Math.max(0, -rect.top);
    const t = Math.max(0, Math.min(1, scrolled / scrollable));
    heroHandle.setScrollProgress(t);
    if (pctEl) pctEl.textContent = `${Math.round(t * 100)}%`;
  }

  window.addEventListener('scroll', syncScroll, { passive: true });
  syncScroll();

  if (scrollToMethodBtn) {
    scrollToMethodBtn.addEventListener('click', () => {
      const act2 = document.getElementById('nxAct2');
      if (act2) act2.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }

  // Chapter rail jump buttons
  railBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const target = document.getElementById(btn.dataset.jumpAct);
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  // Reveal story cards smoothly as they enter viewport
  let cardObserver = null;
  if (typeof IntersectionObserver !== 'undefined') {
    cardObserver = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
          }
        });
      },
      { threshold: 0.16 }
    );
    storyCards.forEach(card => cardObserver.observe(card));
  } else {
    storyCards.forEach(card => card.classList.add('in-view'));
  }

  // Live 3D parameter sliders inside scroll chapters
  const voltSlider = document.getElementById('nxAct2Voltage');
  const voltVal = document.getElementById('nxAct2VoltageVal');
  if (voltSlider && heroHandle) {
    voltSlider.addEventListener('input', () => {
      const v = Number(voltSlider.value);
      const amps = v / 8;
      voltVal.textContent = `${v}\u00A0V · ${amps.toFixed(2)}\u00A0A`;
      heroHandle.setVoltageFactor(v / 12);
    });
  }

  const exciteSlider = document.getElementById('nxAct3Excite');
  const exciteVal = document.getElementById('nxAct3ExciteVal');
  if (exciteSlider && heroHandle) {
    exciteSlider.addEventListener('input', () => {
      const e = Number(exciteSlider.value);
      exciteVal.textContent = `${e.toFixed(1)}× frequency`;
      heroHandle.setExcitationFactor(e);
    });
  }

  const flowSlider = document.getElementById('nxAct4Flow');
  const flowVal = document.getElementById('nxAct4FlowVal');
  if (flowSlider && heroHandle) {
    flowSlider.addEventListener('input', () => {
      const f = Number(flowSlider.value);
      flowVal.textContent = `${f.toFixed(1)}× velocity`;
      heroHandle.setFlowFactor(f);
    });
  }

  if (prevBtn && nextBtn && heroHandle) {
    prevBtn.addEventListener('click', () => heroHandle.focusSubjectIndex(heroHandle.getActiveIndex() - 1));
    nextBtn.addEventListener('click', () => heroHandle.focusSubjectIndex(heroHandle.getActiveIndex() + 1));
  }

  if (pauseBtn && heroHandle) {
    pauseBtn.addEventListener('click', () => {
      const paused = heroHandle.togglePause();
      pauseBtn.setAttribute('aria-pressed', paused ? 'true' : 'false');
      pauseBtn.setAttribute('aria-label', paused ? 'Resume 3D animation' : 'Pause 3D animation');
      pauseBtn.innerHTML = `<i data-lucide="${paused ? 'play' : 'pause'}" aria-hidden="true"></i>`;
      refreshIcons();
    });
  }

  activeSceneHandle = {
    dispose() {
      clearTimeout(loaderFallbackTimer);
      document.body.classList.remove('nx-is-home');
      if (navEl) navEl.classList.remove('is-scrolled');
      window.removeEventListener('scroll', syncScroll);
      if (cardObserver) cardObserver.disconnect();
      if (heroHandle && typeof heroHandle.dispose === 'function') heroHandle.dispose();
    }
  };

  bindHeroSearch(
    document.getElementById('nxHeroSearchInput'),
    document.getElementById('nxHeroSearchDropdown'),
    navigateTopic
  );
}

/* ==========================================================================
   PAGE: SUBJECTS & EXPLORE
   ========================================================================== */
function renderSubjectsPage(main, showTopicExplorer) {
  const completed = getCompletedTopics();
  const interactiveCount = TOPICS.filter(t => t.has3D || t.lectureId).length;

  main.innerHTML = `
    <div class="nx-page">
      <div class="nx-container">
        <div class="nx-breadcrumbs">
          <a href="#home">Home</a>
          <span>/</span>
          <strong>${showTopicExplorer ? 'Explore Topics' : 'Subjects'}</strong>
        </div>

        <div class="nx-page-header">
          <div>
            <h1 class="nx-page-title">${showTopicExplorer ? 'Explore the knowledge catalogue' : 'All subjects'}</h1>
            <p class="nx-page-subtitle">
              ${SUBJECTS.length} domains, ${CHAPTERS.length} chapters, and ${TOPICS.length} structured topics including ${interactiveCount} flagship 3D and interactive simulations.
            </p>
          </div>
          <div style="font-family:var(--font-mono);font-size:13px;color:var(--text-dark-muted);">
            Completed: <strong>${completed.length}</strong> / ${TOPICS.length}
          </div>
        </div>

        <div class="nx-subject-atlas" style="margin-bottom:44px;">
          ${SUBJECTS.map(s => {
            const count = getTopicsBySubject(s.id).length;
            return `
              <article class="nx-subject-cell" data-go="subject/${s.id}">
                <div class="nx-subject-top">
                  <div class="nx-subject-mark" style="background:${s.color}"><i data-lucide="${s.icon}"></i></div>
                  <span class="nx-subject-meta">${count} topics</span>
                </div>
                <div>
                  <h3 class="nx-subject-name">${esc(s.title)}</h3>
                  <p class="nx-subject-summary">${esc(s.description)}</p>
                </div>
              </article>
            `;
          }).join('')}
        </div>

        ${showTopicExplorer ? `
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:14px;margin-bottom:22px;">
            <h2 style="margin:0;font-size:22px;">Filter topics</h2>
            <div style="display:flex;gap:10px;flex-wrap:wrap;">
              <select id="nxExpSubj" style="height:38px;padding:0 12px;border-radius:8px;border:1px solid var(--border-strong);">
                <option value="all">All subjects</option>
                ${SUBJECTS.map(s => `<option value="${s.id}">${esc(s.title)}</option>`).join('')}
              </select>
              <select id="nxExpMode" style="height:38px;padding:0 12px;border-radius:8px;border:1px solid var(--border-strong);">
                <option value="all">All experiences</option>
                <option value="3d">3D WebGL labs only</option>
                <option value="interactive">Flagship interactive labs</option>
              </select>
            </div>
          </div>
          <div class="nx-topic-grid" id="nxExplorerGrid"></div>
        ` : ''}
      </div>
    </div>
  `;

  if (showTopicExplorer) {
    const subjSel = document.getElementById('nxExpSubj');
    const modeSel = document.getElementById('nxExpMode');
    const grid = document.getElementById('nxExplorerGrid');

    const renderFiltered = () => {
      const sVal = subjSel.value;
      const mVal = modeSel.value;
      const list = TOPICS.filter(t => {
        if (sVal !== 'all' && t.subjectId !== sVal) return false;
        if (mVal === '3d' && !t.has3D) return false;
        if (mVal === 'interactive' && !t.lectureId && !t.has3D) return false;
        return true;
      }).slice(0, 48);

      grid.innerHTML = list.map(t => {
        const path = getTopicBreadcrumbPath(t);
        return `
          <article class="nx-topic-card" data-go="topic/${t.id}">
            <div>
              <div class="nx-topic-path">${esc(path.subject?.title)} · ${esc(path.chapter?.title)}</div>
              <h3 class="nx-topic-title">${esc(t.title)}</h3>
              <p class="nx-topic-desc">${esc(t.summary)}</p>
            </div>
            <div class="nx-topic-footer">
              <span>${t.durationMin} min · ${esc(t.difficulty)}</span>
              <span class="nx-tag nx-tag-light">${t.has3D ? '3D Lab' : (t.lectureId ? 'Interactive' : 'Concept')}</span>
            </div>
          </article>
        `;
      }).join('');
    };

    subjSel.addEventListener('change', renderFiltered);
    modeSel.addEventListener('change', renderFiltered);
    renderFiltered();
  }
}

/* ==========================================================================
   PAGE: DISCOVER (3D & INTERACTIVE LABS SHOWCASE)
   ========================================================================== */
function renderDiscover(main) {
  const labs = TOPICS.filter(t => t.has3D || t.lectureId);

  main.innerHTML = `
    <div class="nx-page">
      <div class="nx-container">
        <div class="nx-breadcrumbs">
          <a href="#home">Home</a>
          <span>/</span>
          <strong>Discover Interactive Labs</strong>
        </div>

        <div class="nx-page-header">
          <div>
            <h1 class="nx-page-title">3D &amp; Interactive Laboratories</h1>
            <p class="nx-page-subtitle">Direct access to WebGL Three.js simulations and interactive experiments across physics, chemistry, biology, computer science, engineering, and astronomy.</p>
          </div>
        </div>

        <div class="nx-topic-grid">
          ${labs.map(t => {
            const path = getTopicBreadcrumbPath(t);
            return `
              <article class="nx-topic-card" data-go="topic/${t.id}">
                <div>
                  <div class="nx-topic-path">${esc(path.subject?.title)} · ${esc(path.chapter?.title)}</div>
                  <h3 class="nx-topic-title">${esc(t.title)}</h3>
                  <p class="nx-topic-desc">${esc(t.summary)}</p>
                </div>
                <div class="nx-topic-footer">
                  <span>${t.durationMin} min · ${esc(t.difficulty)}</span>
                  <span class="nx-tag nx-tag-light">${t.has3D ? '3D Three.js' : 'Interactive Lab'}</span>
                </div>
              </article>
            `;
          }).join('')}
        </div>
      </div>
    </div>
  `;
}

/* ==========================================================================
   PAGE: ABOUT
   ========================================================================== */
function renderAbout(main) {
  main.innerHTML = `
    <div class="nx-page">
      <div class="nx-container" style="max-width:860px;">
        <div class="nx-breadcrumbs">
          <a href="#home">Home</a>
          <span>/</span>
          <strong>About Nexora</strong>
        </div>

        <div class="nx-page-header">
          <div>
            <h1 class="nx-page-title">About Nexora</h1>
            <p class="nx-page-subtitle">An interactive visual encyclopedia built around manipulation, scientific accuracy, and clear explanations.</p>
          </div>
        </div>

        <div class="nx-lecture-block" style="margin-bottom:24px;">
          <h2>How content is structured</h2>
          <p>
            Subjects follow a clean hierarchy: Subject, optional Grade or Learning Level, Chapter, Topic, and Interactive Lecture. School subjects expose grades and exam tracks, while general knowledge domains like Astronomy, Psychology, and Everyday Science open directly without forced grade walls.
          </p>
        </div>

        <div class="nx-lecture-block">
          <h2>Simulation architecture</h2>
          <p>
            Every 3D experience uses WebGL via Three.js with isolated scene lifecycles, responsive resize observers, pause and reset controls, and full GPU resource disposal on navigation. Where 2D charts, graphs, or steppers explain an idea more clearly than 3D geometry, Nexora uses focused Canvas and SVG laboratories.
          </p>
        </div>
      </div>
    </div>
  `;
}

/* ==========================================================================
   PAGE: SUBJECT -> LEVEL -> CHAPTERS
   ========================================================================== */
function renderSubjectPage(main, subjectId, initialLevelId = null) {
  const subject = getSubjectById(subjectId);
  if (!subject) {
    renderSubjectsPage(main, false);
    return;
  }

  const hasLevels = subject.learningLevels && subject.learningLevels.length > 0;
  let activeLevel = hasLevels
    ? (initialLevelId || subject.learningLevels[0].id)
    : null;

  const completed = getCompletedTopics();

  function renderView() {
    const chapters = getChaptersBySubject(subject.id, activeLevel);

    main.innerHTML = `
      <div class="nx-page">
        <div class="nx-container">
          <div class="nx-breadcrumbs">
            <a href="#home">Home</a>
            <span>/</span>
            <a href="#subjects">Subjects</a>
            <span>/</span>
            <strong>${esc(subject.title)}</strong>
          </div>

          <div class="nx-page-header">
            <div style="display:flex;align-items:center;gap:16px;">
              <div class="nx-subject-mark" style="width:48px;height:48px;background:${subject.color}">
                <i data-lucide="${subject.icon}"></i>
              </div>
              <div>
                <h1 class="nx-page-title">${esc(subject.title)}</h1>
                <p class="nx-page-subtitle">${esc(subject.description)}</p>
              </div>
            </div>
            <span class="nx-tag nx-tag-light">${getTopicsBySubject(subject.id).length} topics</span>
          </div>

          ${hasLevels ? `
            <div style="margin-bottom:10px;font-family:var(--font-mono);font-size:11.5px;color:var(--text-dark-muted);text-transform:uppercase;">
              Select ${esc(subject.levelLabel || 'Learning Level')}
            </div>
            <div class="nx-level-tabs">
              ${subject.learningLevels.map(lvl => `
                <button type="button" class="nx-level-tab ${lvl.id === activeLevel ? 'active' : ''}" data-level="${lvl.id}">
                  ${esc(lvl.title)}
                </button>
              `).join('')}
            </div>
          ` : ''}

          <div class="nx-chapter-list">
            ${chapters.map(ch => {
              const chTopics = getTopicsByChapter(ch.id);
              const doneCount = chTopics.filter(t => completed.includes(t.id)).length;
              return `
                <article class="nx-chapter-card" data-go="chapter/${ch.id}">
                  <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
                    <span class="nx-tag nx-tag-light">${chTopics.length} topics</span>
                    <span class="mono" style="font-size:12px;color:var(--text-dark-muted);">${doneCount}/${chTopics.length} completed</span>
                  </div>
                  <h2 style="margin:0 0 8px;font-size:21px;">${esc(ch.title)}</h2>
                  <p style="margin:0 0 14px;font-size:14px;color:var(--text-dark-secondary);">${esc(ch.description)}</p>
                  <div style="display:flex;flex-wrap:wrap;gap:6px;">
                    ${chTopics.slice(0, 4).map(t => `<span style="font-size:12px;padding:3px 8px;background:var(--bg-surface-muted);border-radius:4px;">${esc(t.title)}</span>`).join('')}
                    ${chTopics.length > 4 ? `<span style="font-size:12px;color:var(--text-dark-muted);">+${chTopics.length - 4} more</span>` : ''}
                  </div>
                </article>
              `;
            }).join('')}
          </div>
        </div>
      </div>
    `;

    main.querySelectorAll('.nx-level-tab').forEach(btn => {
      btn.addEventListener('click', () => {
        activeLevel = btn.dataset.level;
        renderView();
        refreshIcons();
      });
    });
  }

  renderView();
}

/* ==========================================================================
   PAGE: CHAPTER -> TOPICS
   ========================================================================== */
function renderChapterPage(main, chapterId) {
  const chapter = getChapterById(chapterId);
  if (!chapter) {
    renderSubjectsPage(main, false);
    return;
  }
  const subject = getSubjectById(chapter.subjectId);
  const level = subject && chapter.learningLevelId
    ? subject.learningLevels.find(l => l.id === chapter.learningLevelId)
    : null;
  const topics = getTopicsByChapter(chapter.id);
  const completed = getCompletedTopics();

  main.innerHTML = `
    <div class="nx-page">
      <div class="nx-container">
        <div class="nx-breadcrumbs">
          <a href="#home">Home</a>
          <span>/</span>
          <a href="#subject/${subject.id}">${esc(subject.title)}</a>
          ${level ? `<span>/</span><span>${esc(level.title)}</span>` : ''}
          <span>/</span>
          <strong>${esc(chapter.title)}</strong>
        </div>

        <div class="nx-page-header">
          <div>
            <h1 class="nx-page-title">${esc(chapter.title)}</h1>
            <p class="nx-page-subtitle">${esc(chapter.description)}</p>
          </div>
          <button type="button" class="nx-btn nx-btn-secondary" data-go="subject/${subject.id}">Back to ${esc(subject.title)}</button>
        </div>

        <div class="nx-topic-grid">
          ${topics.map(t => {
            const isDone = completed.includes(t.id);
            return `
              <article class="nx-topic-card" data-go="topic/${t.id}">
                <div>
                  <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
                    <span class="nx-topic-path">${esc(t.difficulty)} · ${t.durationMin} min</span>
                    ${isDone ? '<span class="nx-tag" style="background:rgba(16,185,129,0.16);color:#047857;">Completed</span>' : ''}
                  </div>
                  <h3 class="nx-topic-title">${esc(t.title)}</h3>
                  <p class="nx-topic-desc">${esc(t.summary)}</p>
                </div>
                <div class="nx-topic-footer">
                  <span>Open interactive lecture</span>
                  <span class="nx-tag nx-tag-light">${t.has3D ? '3D Lab' : (t.lectureId ? 'Simulation' : 'Explorer')}</span>
                </div>
              </article>
            `;
          }).join('')}
        </div>
      </div>
    </div>
  `;
}

/* ==========================================================================
   SEO & AI-AGENT METADATA SYNC
   ========================================================================== */
function updatePageSeoMetadata({ title, description, schema = null }) {
  if (title) document.title = title;
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc && description) metaDesc.setAttribute('content', description);
  const ogTitle = document.querySelector('meta[property="og:title"]');
  if (ogTitle && title) ogTitle.setAttribute('content', title);
  const ogDesc = document.querySelector('meta[property="og:description"]');
  if (ogDesc && description) ogDesc.setAttribute('content', description);

  const schemaEl = document.getElementById('nxDynamicSchema');
  if (schemaEl) {
    schemaEl.textContent = schema ? JSON.stringify(schema) : '';
  }
}

/* ==========================================================================
   PAGE: INTERACTIVE LECTURE EXPERIENCE
   ========================================================================== */
function renderTopicLecturePage(main, topicId) {
  const topic = getTopicById(topicId);
  if (!topic) {
    renderSubjectsPage(main, true);
    return;
  }

  recordRecentTopic(topic.id);
  const path = getTopicBreadcrumbPath(topic);
  const lecture = getLectureForTopic(topic);
  const related = (topic.relatedTopics || []).map(getTopicById).filter(Boolean);
  const isCompleted = getCompletedTopics().includes(topic.id);

  // Sync page <title>, meta description, and extractable LearningResource + FAQPage JSON-LD
  const seoLevel = lecture.supportsDepth && lecture.levels?.medium ? lecture.levels.medium : lecture;
  updatePageSeoMetadata({
    title: `${topic.title} — ${path.subject.title} | Nexora`,
    description: `${topic.summary} Interactive 3D & 2D labeled simulations across Precise, Medium, and Detailed explanation tiers.`,
    schema: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'LearningResource',
          name: topic.title,
          description: seoLevel.intro || topic.summary,
          educationalLevel: topic.difficulty,
          learningResourceType: 'Interactive 3D & 2D Simulation Lecture',
          about: { '@type': 'Thing', name: path.chapter.title },
          isPartOf: { '@type': 'Course', name: path.subject.title },
          teaches: topic.objectives
        },
        ...(lecture.quiz && lecture.quiz.length ? [{
          '@type': 'FAQPage',
          mainEntity: lecture.quiz.map(q => ({
            '@type': 'Question',
            name: q.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: `${q.options[q.correctIndex]} — ${q.explanation}`
            }
          }))
        }] : [])
      ]
    }
  });

  const depthBarHtml = lecture.supportsDepth ? `
    <div class="nx-depth-bar" role="tablist" aria-label="Explanation depth">
      <div class="nx-depth-meta">
        <span class="nx-depth-eyebrow">Explanation depth</span>
        <span class="nx-depth-sub" id="nxDepthActiveSummary">Medium tier · ${lecture.levels.medium.animationCount} labeled simulations</span>
      </div>
      <div class="nx-depth-pills">
        ${['precise', 'medium', 'detailed'].map(key => {
          const tier = lecture.levels[key];
          const isActive = key === 'medium';
          return `
            <button type="button" role="tab" aria-selected="${isActive ? 'true' : 'false'}" class="nx-depth-btn ${isActive ? 'active' : ''}" data-depth="${key}">
              <span class="nx-depth-btn-title">${esc(tier.label)}</span>
              <span class="nx-depth-btn-count">${tier.animationCount} ${tier.animationCount === 1 ? 'model' : 'models'}</span>
            </button>
          `;
        }).join('')}
      </div>
    </div>
  ` : '';

  const renderTierIntroHtml = tier => `
    <h2>Direct definition &amp; core mental model</h2>
    <p class="nx-tier-lead">${esc(tier.intro)}</p>
    ${tier.formula ? `<div class="nx-formula-box mono">${esc(tier.formula)}</div>` : ''}
    ${tier.variables && tier.variables.length ? `
      <h3 class="nx-sub-heading">Symbol &amp; unit reference</h3>
      <div class="nx-table-scroll">
        <table class="nx-vars-table">
          <thead>
            <tr>
              <th>Symbol</th>
              <th>Physical Meaning</th>
              <th>SI / Standard Unit</th>
            </tr>
          </thead>
          <tbody>
            ${tier.variables.map(v => `
              <tr>
                <td class="mono"><strong>${esc(v.symbol)}</strong></td>
                <td>${esc(v.meaning)}</td>
                <td class="mono">${esc(v.unit)}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    ` : ''}
    ${tier.workedExample ? `
      <div class="nx-worked-box">
        <div class="nx-worked-label">Worked Example</div>
        <strong>${esc(tier.workedExample.title)}</strong>
        <p>${esc(tier.workedExample.work)}</p>
      </div>
    ` : ''}
    <h3 class="nx-sub-heading" style="margin-top:18px;">Learning objectives</h3>
    <ul class="nx-objectives-list">
      ${topic.objectives.map(obj => `<li style="font-size:14px;color:var(--text-dark-secondary);">${esc(obj)}</li>`).join('')}
    </ul>
  `;

  const renderTierStepsHtml = tier => `
    <h2>Step-by-step breakdown${tier.tagline ? ` — ${esc(tier.tagline)}` : ''}</h2>
    <div class="nx-stepper-list">
      ${tier.steps.map((s, idx) => `
        <div class="nx-step-row">
          <div class="nx-step-badge">${idx + 1}</div>
          <div>
            <strong style="display:block;margin-bottom:2px;">${esc(s.title)}</strong>
            <span style="font-size:14px;color:var(--text-dark-secondary);">${esc(s.text)}</span>
          </div>
        </div>
      `).join('')}
    </div>
    ${tier.misconceptions && tier.misconceptions.length ? `
      <h3 class="nx-sub-heading" style="margin-top:24px;">Common misconceptions vs physical reality</h3>
      <dl class="nx-misconceptions-dl">
        ${tier.misconceptions.map(m => `
          <div class="nx-misconception-item">
            <dt>Myth: ${esc(m.myth)}</dt>
            <dd>Reality: ${esc(m.reality)}</dd>
          </div>
        `).join('')}
      </dl>
    ` : ''}
  `;

  const renderTierAppHtml = tier => `
    <h2>Real-world application &amp; engineering limits</h2>
    <p style="margin:0 0 16px;">${esc(tier.application || lecture.application)}</p>
    ${(tier.realWorldLimits || lecture.realWorldLimits) ? `
      <div class="nx-limits-callout">
        <strong>Simplified model vs real hardware.</strong> ${esc(tier.realWorldLimits || lecture.realWorldLimits)}
      </div>
    ` : ''}
    <div class="nx-takeaway-callout">
      <strong>Key takeaway.</strong> ${esc(tier.summary || lecture.summary)}
    </div>
  `;

  const initialTier = lecture.supportsDepth ? lecture.levels.medium : lecture;

  main.innerHTML = `
    <div class="nx-page">
      <div class="nx-container">
        <div class="nx-breadcrumbs">
          <a href="#home">Home</a>
          <span>/</span>
          <a href="#subject/${path.subject.id}">${esc(path.subject.title)}</a>
          ${path.level ? `<span>/</span><span>${esc(path.level.title)}</span>` : ''}
          <span>/</span>
          <a href="#chapter/${path.chapter.id}">${esc(path.chapter.title)}</a>
          <span>/</span>
          <strong>${esc(topic.title)}</strong>
        </div>

        <div class="nx-page-header">
          <div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px;">
              <span class="nx-tag nx-tag-light">${esc(topic.difficulty)}</span>
              <span class="nx-tag nx-tag-light">${topic.durationMin} min</span>
              ${topic.has3D ? '<span class="nx-tag">3D Interactive Lab</span>' : ''}
              ${lecture.supportsDepth ? '<span class="nx-tag nx-tag-light">Multi-Simulation · 3 Tiers</span>' : ''}
            </div>
            <h1 class="nx-page-title">${esc(topic.title)}</h1>
            <p class="nx-page-subtitle">${esc(topic.summary)}</p>
          </div>
          <button type="button" class="nx-btn ${isCompleted ? 'nx-btn-primary' : 'nx-btn-secondary'}" id="nxMarkCompleteBtn">
            ${isCompleted ? 'Completed' : 'Mark lesson complete'}
          </button>
        </div>

        ${depthBarHtml}

        <div class="nx-lecture-layout">
          <aside class="nx-lecture-outline">
            <div class="nx-outline-title">Lecture flow</div>
            <a href="#sec-intro" class="nx-outline-link js-scroll-sec">1. Definition &amp; Objectives</a>
            <a href="#sec-lab" class="nx-outline-link js-scroll-sec">2. Interactive Simulations</a>
            <a href="#sec-steps" class="nx-outline-link js-scroll-sec">3. Step-by-Step Breakdown</a>
            <a href="#sec-app" class="nx-outline-link js-scroll-sec">4. Real-World Application</a>
            <a href="#sec-quiz" class="nx-outline-link js-scroll-sec">5. Knowledge Check</a>
            <a href="#sec-related" class="nx-outline-link js-scroll-sec">6. Related Topics</a>
          </aside>

          <div class="nx-lecture-body">
            <!-- 1. Introduction, Formula, Variables & Objectives -->
            <section id="sec-intro" class="nx-lecture-block">
              ${lecture.supportsDepth ? renderTierIntroHtml(initialTier) : `
                <h2>Introduction</h2>
                <p style="margin:0 0 18px;font-size:15.5px;">${esc(lecture.intro)}</p>
                ${lecture.formula ? `<div class="nx-formula-box mono">${esc(lecture.formula)}</div>` : ''}
                <h3 style="margin:0 0 10px;font-size:16px;">Learning objectives</h3>
                <ul class="nx-objectives-list">
                  ${topic.objectives.map(obj => `<li style="font-size:14px;color:var(--text-dark-secondary);">${esc(obj)}</li>`).join('')}
                </ul>
              `}
            </section>

            <!-- 2. Interactive Simulation / Multi-Animation Suite -->
            <section id="sec-lab">
              ${lecture.supportsDepth ? `
                <div class="nx-lab-suite-head">
                  <div>
                    <h2 style="margin:0;font-size:20px;">Interactive 3D &amp; 2D Simulation Suite</h2>
                    <p style="margin:4px 0 0;font-size:13.5px;color:var(--text-dark-secondary);">Hover over any labeled diagram part or click a part pill below each stage to inspect what it does.</p>
                  </div>
                  <span class="nx-tag" id="nxAnimCountBadge">${initialTier.animationCount} simulations active</span>
                </div>
              ` : ''}
              <div id="nxInteractiveLabMount"></div>
              <div id="nxSecondaryAcademyMount" style="margin-top:22px;"></div>
            </section>

            ${lecture.components ? `
              <section id="sec-components" class="nx-lecture-block">
                <h2>Inside the system: key components</h2>
                <div class="nx-parts-grid">
                  ${lecture.components.map(c => `
                    <div class="nx-part-item">
                      <strong>${esc(c.name)}</strong>
                      <span>${esc(c.detail)}</span>
                    </div>
                  `).join('')}
                </div>
              </section>
            ` : ''}

            <!-- 3. Step-by-Step Breakdown -->
            <section id="sec-steps" class="nx-lecture-block">
              ${lecture.supportsDepth ? renderTierStepsHtml(initialTier) : `
                <h2>Step-by-step breakdown</h2>
                <div class="nx-stepper-list">
                  ${lecture.steps.map((s, idx) => `
                    <div class="nx-step-row">
                      <div class="nx-step-badge">${idx + 1}</div>
                      <div>
                        <strong style="display:block;margin-bottom:2px;">${esc(s.title)}</strong>
                        <span style="font-size:14px;color:var(--text-dark-secondary);">${esc(s.text)}</span>
                      </div>
                    </div>
                  `).join('')}
                </div>
              `}
            </section>

            <!-- 4. Real-World Application & Engineering Limits -->
            <section id="sec-app" class="nx-lecture-block">
              ${renderTierAppHtml(initialTier)}
            </section>

            <!-- 5. Knowledge Check -->
            <section id="sec-quiz" class="nx-lecture-block">
              <h2>Knowledge check</h2>
              <div id="nxQuizContainer">
                ${lecture.quiz.map((q, qIdx) => `
                  <div class="nx-quiz-q" data-qidx="${qIdx}">
                    <strong>${qIdx + 1}. ${esc(q.question)}</strong>
                    <div class="nx-quiz-options">
                      ${q.options.map((opt, oIdx) => `
                        <button type="button" class="nx-quiz-opt" data-qidx="${qIdx}" data-oidx="${oIdx}">${esc(opt)}</button>
                      `).join('')}
                    </div>
                    <div class="js-q-feedback" style="margin-top:10px;font-size:13.5px;display:none;"></div>
                  </div>
                `).join('')}
              </div>
            </section>

            <!-- 6. Related Topics -->
            <section id="sec-related" class="nx-lecture-block">
              <h2>Continue exploring</h2>
              <div class="nx-topic-grid" style="grid-template-columns:repeat(auto-fit,minmax(220px,1fr));">
                ${related.map(r => `
                  <article class="nx-topic-card" data-go="topic/${r.id}">
                    <div>
                      <div class="nx-topic-path">${esc(r.difficulty)} · ${r.durationMin} min</div>
                      <h3 class="nx-topic-title" style="font-size:16px;">${esc(r.title)}</h3>
                      <p class="nx-topic-desc" style="font-size:13px;">${esc(r.summary)}</p>
                    </div>
                  </article>
                `).join('')}
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  `;

  // Mount the lecture's dedicated Three.js 3D scene(s) or 2D interactive simulation(s)
  const labMount = document.getElementById('nxInteractiveLabMount');
  const labFactories = {
    'three-newtons-laws': mountNewtonsLawsScene,
    'three-circuit': mountCircuit3DScene,
    'three-atom': mountAtomScene,
    'three-heart': mountHeartScene,
    'three-solar-system': mountSolarSystemScene,
    'three-motor': mountElectricMotorScene,
    'three-earth': mountEarthScene,
    'three-battery': mountBattery3DScene,
    'three-solar': mountSolarPanel3DScene,
    'three-fridge': mountRefrigerator3DScene,
    'three-ac': mountAC3DScene,
    'three-cars': mountCarDrivetrain3DScene,
    'three-aircraft': mountAircraft3DScene,
    'three-gps': mountGPS3DScene,
    'three-mobile': mountMobileNet3DScene,
    'three-internet': mountInternet3DScene,
    'three-cameras': mountCamera3DScene,
    'three-fiber': mountFiberOptics3DScene,
    'lab-cpu': mountCpuLab,
    'lab-photosynthesis': mountPhotosynthesisLab,
    'lab-quadratic': mountQuadraticLab,
    'lab-economics': mountEconomicsLab,
    'lab-bias': mountCognitiveBiasLab,
    'lab-battery-academy': mountBatteryAcademyLab,
    ...PHYSICS_CHEM_ANIMATIONS
  };

  let secondaryHandle = null;
  let depthHandles = [];

  const cleanupMountedSuite = () => {
    depthHandles.forEach(h => {
      if (h && typeof h.dispose === 'function') h.dispose();
    });
    depthHandles = [];
    if (secondaryHandle && typeof secondaryHandle.dispose === 'function') {
      secondaryHandle.dispose();
      secondaryHandle = null;
    }
  };

  if (lecture.supportsDepth) {
    const mountTierAnimations = tier => {
      cleanupMountedSuite();
      labMount.innerHTML = '<div class="nx-anim-stack"></div>';
      const stack = labMount.querySelector('.nx-anim-stack');
      tier.animations.forEach((animEntry, idx) => {
        const animObj = typeof animEntry === 'string' ? { id: animEntry } : animEntry;
        const unit = document.createElement('div');
        unit.className = 'nx-anim-unit';

        const slot = document.createElement('div');
        slot.className = 'nx-anim-slot';
        unit.appendChild(slot);
        stack.appendChild(unit);

        const factory = labFactories[animObj.id];
        const handle = factory ? factory(slot, animObj.options || {}) : mountConceptExplorerLab(slot, topic);
        if (handle) depthHandles.push(handle);

        if (animObj.observation || animObj.continuation) {
          const narrative = document.createElement('article');
          narrative.className = 'nx-anim-narrative';
          narrative.innerHTML = `
            <div class="nx-anim-narrative-head">
              <span class="nx-anim-stage-num">Simulation ${idx + 1} Walkthrough</span>
              ${animObj.bridgeTitle ? `<h3>${esc(animObj.bridgeTitle)}</h3>` : ''}
            </div>
            ${animObj.observation ? `<p class="nx-anim-obs"><strong>What to observe:</strong> ${esc(animObj.observation)}</p>` : ''}
            ${animObj.deepNote ? `<p class="nx-anim-deep"><strong>Analytical insight:</strong> ${esc(animObj.deepNote)}</p>` : ''}
            ${animObj.continuation ? `<p class="nx-anim-cont"><strong>Continuing the lecture:</strong> ${esc(animObj.continuation)}</p>` : ''}
          `;
          unit.appendChild(narrative);
        }
      });
      if (lecture.includeBatteryAcademy) {
        secondaryHandle = mountBatteryAcademyLab(document.getElementById('nxSecondaryAcademyMount'));
      }
      activeSceneHandle = { dispose: cleanupMountedSuite };
    };

    const applyDepthLevel = depthKey => {
      const tier = lecture.levels[depthKey] || lecture.levels.medium;
      const introEl = document.getElementById('sec-intro');
      const stepsEl = document.getElementById('sec-steps');
      const appEl = document.getElementById('sec-app');
      const countBadge = document.getElementById('nxAnimCountBadge');
      const summaryEl = document.getElementById('nxDepthActiveSummary');

      if (introEl) introEl.innerHTML = renderTierIntroHtml(tier);
      if (stepsEl) stepsEl.innerHTML = renderTierStepsHtml(tier);
      if (appEl) appEl.innerHTML = renderTierAppHtml(tier);
      if (countBadge) {
        countBadge.textContent = `${tier.animationCount} ${tier.animationCount === 1 ? 'simulation' : 'simulations'} active`;
      }
      if (summaryEl) {
        summaryEl.textContent = `${tier.label} tier · ${tier.animationCount} labeled ${tier.animationCount === 1 ? 'simulation' : 'simulations'}`;
      }

      main.querySelectorAll('.nx-depth-btn').forEach(btn => {
        const active = btn.dataset.depth === depthKey;
        btn.classList.toggle('active', active);
        btn.setAttribute('aria-selected', active ? 'true' : 'false');
      });

      mountTierAnimations(tier);
      refreshIcons();
    };

    mountTierAnimations(initialTier);
    main.querySelectorAll('.nx-depth-btn').forEach(btn => {
      btn.addEventListener('click', () => applyDepthLevel(btn.dataset.depth));
    });
  } else {
    const factory = labFactories[lecture.type];
    if (factory) {
      activeSceneHandle = factory(labMount);
    } else {
      activeSceneHandle = mountConceptExplorerLab(labMount, topic);
    }

    if (lecture.includeBatteryAcademy) {
      secondaryHandle = mountBatteryAcademyLab(document.getElementById('nxSecondaryAcademyMount'));
    }
  }

  // Smooth scroll for outline links without altering hash route
  main.querySelectorAll('.js-scroll-sec').forEach(link => {
    link.addEventListener('click', ev => {
      ev.preventDefault();
      const target = document.querySelector(link.getAttribute('href'));
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  // Quiz interaction
  main.querySelectorAll('.nx-quiz-opt').forEach(btn => {
    btn.addEventListener('click', () => {
      const qIdx = Number(btn.dataset.qidx);
      const oIdx = Number(btn.dataset.oidx);
      const q = lecture.quiz[qIdx];
      const box = btn.closest('.nx-quiz-q');
      const fb = box.querySelector('.js-q-feedback');

      box.querySelectorAll('.nx-quiz-opt').forEach((b, i) => {
        b.classList.remove('correct', 'wrong');
        if (i === q.correctIndex) b.classList.add('correct');
        else if (i === oIdx) b.classList.add('wrong');
      });

      fb.style.display = 'block';
      fb.style.color = oIdx === q.correctIndex ? '#047857' : '#be123c';
      fb.textContent = (oIdx === q.correctIndex ? 'Correct. ' : 'Not quite. ') + q.explanation;

      if (oIdx === q.correctIndex) {
        markTopicCompleted(topic.id);
        const completeBtn = document.getElementById('nxMarkCompleteBtn');
        completeBtn.textContent = 'Completed';
        completeBtn.className = 'nx-btn nx-btn-primary';
      }
    });
  });

  // Manual complete button
  document.getElementById('nxMarkCompleteBtn').addEventListener('click', ev => {
    markTopicCompleted(topic.id);
    ev.target.textContent = 'Completed';
    ev.target.className = 'nx-btn nx-btn-primary';
  });
}

/* ==========================================================================
   ROUTER DISPATCH & INITIALIZATION
   ========================================================================== */
function renderRoute(rawRoute) {
  cleanupActiveScene();

  const route = (rawRoute || 'home').replace(/^#/, '');
  const [head, param] = route.split('/');
  const main = document.getElementById('nxMain');

  // Update top nav active state
  document.querySelectorAll('.nx-nav-link').forEach(link => {
    const target = link.dataset.route;
    const isActive = head === target || (target === 'subjects' && (head === 'subject' || head === 'chapter' || head === 'topic'));
    link.classList.toggle('active', isActive);
  });

  // Update mobile menu aria-expanded & close on route change
  const mobileMenuBtn = document.getElementById('nxMobileMenuBtn');
  document.getElementById('nxNavLinks').classList.remove('open');
  if (mobileMenuBtn) mobileMenuBtn.setAttribute('aria-expanded', 'false');

  if (head === 'explore') {
    hideBootLoader();
    updatePageSeoMetadata({
      title: 'Explore All Interactive Labs & Topics | Nexora',
      description: 'Browse all interactive 3D and 2D STEM simulations across Physics, Chemistry, Biology, Computing, Mathematics, and Everyday Engineering on Nexora.'
    });
    renderSubjectsPage(main, true);
  } else if (head === 'subjects') {
    hideBootLoader();
    updatePageSeoMetadata({
      title: 'Subjects Catalogue — Physics, Chemistry & STEM | Nexora',
      description: 'Explore Nexora academic subjects from Foundation to University level with labeled 3D models, 2D diagrams, and multi-depth explanations.'
    });
    renderSubjectsPage(main, false);
  } else if (head === 'discover') {
    hideBootLoader();
    updatePageSeoMetadata({
      title: 'Discover Interactive Phenomena | Nexora',
      description: 'Curated featured pathways and hands-on 3D physics and chemistry simulations ready to explore in the browser.'
    });
    renderDiscover(main);
  } else if (head === 'about') {
    hideBootLoader();
    updatePageSeoMetadata({
      title: 'About Nexora — Interactive 3D & 2D Visual Learning',
      description: 'Nexora replaces passive textbooks with interactive 3D spatial models, labeled 2D simulations, and Precise-to-Detailed concept explanations.'
    });
    renderAbout(main);
  } else if (head === 'subject') {
    hideBootLoader();
    const subj = getSubjectById(param);
    updatePageSeoMetadata({
      title: subj ? `${subj.title} Interactive Lectures | Nexora` : 'Subject | Nexora',
      description: subj ? `${subj.tagline} Explore structured chapters and interactive simulations on Nexora.` : 'Nexora Subject Catalogue'
    });
    renderSubjectPage(main, param);
  } else if (head === 'chapter') {
    hideBootLoader();
    const chap = getChapterById(param);
    updatePageSeoMetadata({
      title: chap ? `${chap.title} Lessons & Labs | Nexora` : 'Chapter | Nexora',
      description: chap ? `${chap.description} Launch interactive 3D and 2D simulations for each topic.` : 'Nexora Chapter Catalogue'
    });
    renderChapterPage(main, param);
  } else if (head === 'topic') {
    hideBootLoader();
    renderTopicLecturePage(main, param);
  } else {
    updatePageSeoMetadata({
      title: 'Nexora — Interactive 3D & 2D Science Lectures | Precise to Detailed Learning',
      description: 'Explore interactive 3D and 2D simulations across Physics, Chemistry, and everyday engineering on Nexora. Switch seamlessly between Precise, Medium, and Detailed lectures.'
    });
    renderHome(main);
  }

  refreshIcons();
  window.scrollTo({ top: 0, behavior: 'instant' });
}

function init() {
  initGlobalSearchModal(navigateTopic);

  // Delegated [data-go] navigation
  document.body.addEventListener('click', ev => {
    const goEl = ev.target.closest('[data-go]');
    if (goEl) {
      ev.preventDefault();
      navigate(goEl.dataset.go);
      return;
    }
    const navEl = ev.target.closest('.nx-nav-link, .nx-brand, .nx-footer-list a');
    if (navEl && navEl.getAttribute('href')?.startsWith('#')) {
      ev.preventDefault();
      navigate(navEl.getAttribute('href'));
    }
  });

  document.getElementById('nxMobileMenuBtn').addEventListener('click', ev => {
    const isOpen = document.getElementById('nxNavLinks').classList.toggle('open');
    ev.currentTarget.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  });

  window.addEventListener('hashchange', () => {
    renderRoute(window.location.hash || 'home');
  });

  renderRoute(window.location.hash || 'home');
}

document.addEventListener('DOMContentLoaded', init);
