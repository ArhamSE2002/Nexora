// Nexora Chemistry Domain-Specific 2D Interactive Animations
// Provides distinct, labeled, hover-inspectable simulations tailored per Chemistry topic.

import { create2DAnimStage } from './physics-chem-animations.js';

/* ==========================================================================
   2D CHEMISTRY: Periodic Table Trends (Radius, Valence, Electronegativity)
   ========================================================================== */
function mount2DPeriodicTrends(container) {
  const elements = [
    { sym: 'Li', name: 'Lithium', Z: 3, shells: [2, 1], radius: 58, en: 0.98, ie: '5.39 eV' },
    { sym: 'C', name: 'Carbon', Z: 6, shells: [2, 4], radius: 44, en: 2.55, ie: '11.26 eV' },
    { sym: 'O', name: 'Oxygen', Z: 8, shells: [2, 6], radius: 39, en: 3.44, ie: '13.62 eV' },
    { sym: 'F', name: 'Fluorine', Z: 9, shells: [2, 7], radius: 36, en: 3.98, ie: '17.42 eV' },
    { sym: 'Na', name: 'Sodium', Z: 11, shells: [2, 8, 1], radius: 72, en: 0.93, ie: '5.14 eV' },
    { sym: 'Cl', name: 'Chlorine', Z: 17, shells: [2, 8, 7], radius: 52, en: 3.16, ie: '12.97 eV' }
  ];
  let sel = 0;

  const stage = create2DAnimStage(container, {
    title: '2D Periodic Trends: Atomic Radius, Valence Shell & Electronegativity',
    badge: '2D Periodicity',
    subtitle: 'Moving left-to-right pulls valence shells inward; moving down adds a full energy shell',
    controlsHtml: `
      <div class="nx-control-field">
        <label>Select Element <span class="mono js-pt-el">Lithium (Z=3)</span></label>
        <input type="range" class="js-pt-idx" min="0" max="5" step="1" value="0" />
      </div>
    `,
    telemetryHtml: `
      <div class="nx-telemetry-item"><span>Valence Electrons</span><strong class="js-pt-val">1</strong></div>
      <div class="nx-telemetry-item"><span>Electronegativity</span><strong class="js-pt-en">0.98</strong></div>
      <div class="nx-telemetry-item"><span>1st Ionization Energy</span><strong class="js-pt-ie">5.39 eV</strong></div>
    `,
    parts: [
      { label: 'Effective Nucleus (+Z)', detail: 'Higher proton count across a period pulls all occupied shells tighter toward the core.' },
      { label: 'Valence Shell Size', detail: 'Outer orbit shrinks left-to-right across Period 2 (Li → F) and jumps down to Na.' },
      { label: 'Electronegativity Meter', detail: 'Pull on shared bonding electrons peaks near Fluorine (3.98) and drops in alkali metals.' }
    ]
  });

  stage.container.querySelector('.js-pt-idx').addEventListener('input', e => {
    sel = Number(e.target.value);
    const el = elements[sel];
    stage.container.querySelector('.js-pt-el').textContent = `${el.name} (Z=${el.Z})`;
    stage.container.querySelector('.js-pt-val').textContent = `${el.shells[el.shells.length - 1]}`;
    stage.container.querySelector('.js-pt-en').textContent = `${el.en.toFixed(2)}`;
    stage.container.querySelector('.js-pt-ie').textContent = el.ie;
  });

  stage.startLoop(({ ctx, w, h, elapsed, hoveredIdx }) => {
    ctx.clearRect(0, 0, w, h);
    const el = elements[sel];
    const cx = w * 0.34, cy = h / 2 + 8;

    // Nucleus
    ctx.fillStyle = hoveredIdx === 0 ? '#fde68a' : '#f59e0b';
    ctx.beginPath(); ctx.arc(cx, cy, 14, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#09090b';
    ctx.font = '700 11px "IBM Plex Mono", monospace';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(el.sym, cx, cy);

    // Shells
    el.shells.forEach((cnt, sIdx) => {
      const r = (el.radius * (sIdx + 1)) / el.shells.length + 14;
      const isOuter = sIdx === el.shells.length - 1;
      ctx.strokeStyle = isOuter && hoveredIdx === 1 ? '#fbbf24' : 'rgba(96, 165, 250, 0.55)';
      ctx.lineWidth = isOuter ? 2.5 : 1.5;
      ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.stroke();

      for (let k = 0; k < cnt; k++) {
        const a = (k / cnt) * Math.PI * 2 + elapsed * (isOuter ? 0.9 : 1.4);
        ctx.fillStyle = isOuter ? '#10b981' : '#60a5fa';
        ctx.beginPath(); ctx.arc(cx + Math.cos(a) * r, cy + Math.sin(a) * r, isOuter ? 5.5 : 4, 0, Math.PI * 2); ctx.fill();
      }
    });

    // Right Electronegativity bar
    const rx = w * 0.64, rw = w * 0.28, gy = 64, gh = 166;
    ctx.fillStyle = '#0e1017';
    ctx.fillRect(rx, gy, rw, gh);
    const barH = (el.en / 4.2) * (gh - 36);
    ctx.fillStyle = hoveredIdx === 2 ? '#fde68a' : '#3b82f6';
    ctx.fillRect(rx + rw * 0.28, gy + gh - 16 - barH, rw * 0.44, barH);

    stage.drawCallout(cx, 28, `${el.name} (+${el.Z})`, hoveredIdx === 0);
    stage.drawCallout(cx, cy + el.radius + 26, `Valence = ${el.shells[el.shells.length - 1]} e⁻`, hoveredIdx === 1);
    stage.drawCallout(rx + rw / 2, 42, `EN = ${el.en.toFixed(2)}`, hoveredIdx === 2);

    stage.setHitZones([
      { idx: 0, x: cx - 26, y: cy - 26, w: 52, h: 52 },
      { idx: 1, x: cx - 95, y: 36, w: 190, h: h - 56 },
      { idx: 2, x: rx, y: 30, w: rw, h: gh + 40 }
    ]);
  });

  return stage;
}

/* ==========================================================================
   2D CHEMISTRY: Balancing Equations & Mass Conservation
   ========================================================================== */
function mount2DBalancingEquations(container) {
  const rxns = [
    { name: 'Water Synthesis: a H₂ + b O₂ → c H₂O', a: 2, b: 1, c: 2, rLabel: ['H₂', 'O₂'], pLabel: 'H₂O', lCount: (a, b) => ({ H: a * 2, O: b * 2 }), rCount: c => ({ H: c * 2, O: c }) },
    { name: 'Ammonia: a N₂ + b H₂ → c NH₃', a: 1, b: 3, c: 2, rLabel: ['N₂', 'H₂'], pLabel: 'NH₃', lCount: (a, b) => ({ N: a * 2, H: b * 2 }), rCount: c => ({ N: c, H: c * 3 }) }
  ];
  let rIdx = 0;
  let ca = 1, cb = 1, cc = 1;

  const stage = create2DAnimStage(container, {
    title: '2D Balancing Chemical Equations & Atom Conservation',
    badge: '2D Stoichiometry',
    subtitle: 'Adjust stoichiometric coefficients until reactant atom counts match products identically',
    controlsHtml: `
      <div class="nx-control-field">
        <label>Reaction</label>
        <select class="js-be-rxn">
          <option value="0" selected>H₂ + O₂ → H₂O</option>
          <option value="1">N₂ + H₂ → NH₃</option>
        </select>
      </div>
      <div class="nx-control-field">
        <label>Coeff a <span class="mono js-be-av">1</span></label>
        <input type="range" class="js-be-a" min="1" max="4" step="1" value="1" />
      </div>
      <div class="nx-control-field">
        <label>Coeff b <span class="mono js-be-bv">1</span></label>
        <input type="range" class="js-be-b" min="1" max="4" step="1" value="1" />
      </div>
      <div class="nx-control-field">
        <label>Coeff c <span class="mono js-be-cv">1</span></label>
        <input type="range" class="js-be-c" min="1" max="4" step="1" value="1" />
      </div>
    `,
    telemetryHtml: `
      <div class="nx-telemetry-item"><span>Equation Status</span><strong class="js-be-stat">Unbalanced</strong></div>
      <div class="nx-telemetry-item"><span>Atom Balance</span><strong class="js-be-atoms">Check Counts</strong></div>
    `,
    parts: [
      { label: 'Reactant Molecules (Left)', detail: 'Bonding groups prior to collision; coefficients scale entire molecule counts.' },
      { label: 'Conservation Balance Beam', detail: 'Tilts unless every element has identical atom tallies on both sides.' },
      { label: 'Product Molecules (Right)', detail: 'Rearranged atoms after bonds break and reform.' }
    ]
  });

  stage.container.querySelector('.js-be-rxn').addEventListener('change', e => { rIdx = Number(e.target.value); });
  stage.container.querySelector('.js-be-a').addEventListener('input', e => { ca = Number(e.target.value); stage.container.querySelector('.js-be-av').textContent = ca; });
  stage.container.querySelector('.js-be-b').addEventListener('input', e => { cb = Number(e.target.value); stage.container.querySelector('.js-be-bv').textContent = cb; });
  stage.container.querySelector('.js-be-c').addEventListener('input', e => { cc = Number(e.target.value); stage.container.querySelector('.js-be-cv').textContent = cc; });

  stage.startLoop(({ ctx, w, h, hoveredIdx }) => {
    ctx.clearRect(0, 0, w, h);
    const rxn = rxns[rIdx];
    const leftC = rxn.lCount(ca, cb);
    const rightC = rxn.rCount(cc);
    const keys = Object.keys(leftC);
    const balanced = keys.every(k => leftC[k] === rightC[k]);

    // Draw Left atom groups
    let lx = 52;
    for (let i = 0; i < ca; i++) {
      ctx.fillStyle = hoveredIdx === 0 ? '#fde68a' : '#60a5fa';
      ctx.beginPath(); ctx.arc(lx, 108 + i * 32, 9, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(lx + 18, 108 + i * 32, 9, 0, Math.PI * 2); ctx.fill();
    }
    lx = 128;
    for (let i = 0; i < cb; i++) {
      ctx.fillStyle = hoveredIdx === 0 ? '#fde68a' : '#f43f5e';
      ctx.beginPath(); ctx.arc(lx, 108 + i * 32, 11, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(lx + 20, 108 + i * 32, 11, 0, Math.PI * 2); ctx.fill();
    }

    // Center Arrow & Scale indicator
    ctx.fillStyle = balanced ? '#10b981' : '#f59e0b';
    ctx.font = '700 22px "IBM Plex Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText(balanced ? '=== Balanced →' : '≠ Unbalanced →', w / 2, 145);

    // Draw Right products
    const px = w - 130;
    for (let i = 0; i < cc; i++) {
      ctx.fillStyle = hoveredIdx === 2 ? '#fde68a' : '#10b981';
      ctx.beginPath(); ctx.arc(px, 108 + i * 32, 12, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#60a5fa';
      ctx.beginPath(); ctx.arc(px + 20, 102 + i * 32, 7, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(px + 20, 114 + i * 32, 7, 0, Math.PI * 2); ctx.fill();
    }

    const tallyStr = keys.map(k => `${k}: ${leftC[k]} vs ${rightC[k]}`).join(' | ');
    stage.drawCallout(102, 36, `${ca} ${rxn.rLabel[0]} + ${cb} ${rxn.rLabel[1]}`, hoveredIdx === 0);
    stage.drawCallout(w / 2, 36, balanced ? 'Mass Conserved!' : 'Adjust Coefficients', hoveredIdx === 1);
    stage.drawCallout(w - 110, 36, `${cc} ${rxn.pLabel}`, hoveredIdx === 2);

    stage.setHitZones([
      { idx: 0, x: 24, y: 24, w: w * 0.34, h: h - 40 },
      { idx: 1, x: w * 0.36, y: 24, w: w * 0.28, h: h - 40 },
      { idx: 2, x: w * 0.66, y: 24, w: w * 0.32, h: h - 40 }
    ]);

    stage.container.querySelector('.js-be-stat').textContent = balanced ? 'Balanced!' : 'Unbalanced';
    stage.container.querySelector('.js-be-atoms').textContent = tallyStr;
  });

  return stage;
}

/* ==========================================================================
   2D CHEMISTRY: Avogadro Mole Concept & Molar Mass Comparator (n = m / M)
   ========================================================================== */
function mount2DMoleAvogadro(container) {
  let moles = 1.0;

  const stage = create2DAnimStage(container, {
    title: '2D Mole Concept: Same Particle Count (Nₐ), Different Molar Mass',
    badge: '2D Molar Scale',
    subtitle: 'Compare 1 mole of Carbon (12 g), Water (18 g), and Iron (55.8 g) holding identical 6.022×10²³ units',
    controlsHtml: `
      <div class="nx-control-field">
        <label>Moles n <span class="mono js-ml-nv">1.0 mol</span></label>
        <input type="range" class="js-ml-n" min="0.5" max="3.0" step="0.5" value="1.0" />
      </div>
    `,
    telemetryHtml: `
      <div class="nx-telemetry-item"><span>Particles in Each</span><strong class="js-ml-cnt">6.02 × 10²³</strong></div>
      <div class="nx-telemetry-item"><span>Mass Ratio C : H₂O : Fe</span><strong class="js-ml-mass">12g : 18g : 55.8g</strong></div>
    `,
    parts: [
      { label: 'Carbon-12 Container (12 g/mol)', detail: 'Defines atomic mass units; lightest solid sample among the three.' },
      { label: 'Liquid Water Sample (18 g/mol)', detail: 'Each H₂O molecule sums 2×1 + 16 = 18 g per mole.' },
      { label: 'Iron Sample (55.8 g/mol)', detail: 'Heavier iron atoms weigh nearly 4.6× more per mole for the same particle count.' }
    ]
  });

  stage.container.querySelector('.js-ml-n').addEventListener('input', e => {
    moles = Number(e.target.value);
    stage.container.querySelector('.js-ml-nv').textContent = `${moles.toFixed(1)} mol`;
    stage.container.querySelector('.js-ml-cnt').textContent = `${(moles * 6.022).toFixed(2)} × 10²³`;
    stage.container.querySelector('.js-ml-mass').textContent = `${(12 * moles).toFixed(1)}g : ${(18 * moles).toFixed(1)}g : ${(55.8 * moles).toFixed(1)}g`;
  });

  stage.startLoop(({ ctx, w, h, elapsed, hoveredIdx }) => {
    ctx.clearRect(0, 0, w, h);
    const items = [
      { title: 'C (12 g/mol)', mass: 12 * moles, col: '#64748b', r: 5 },
      { title: 'H₂O (18 g/mol)', mass: 18 * moles, col: '#3b82f6', r: 6 },
      { title: 'Fe (55.8 g/mol)', mass: 55.8 * moles, col: '#f59e0b', r: 9 }
    ];

    const dotsPerMole = 8;
    const count = Math.round(dotsPerMole * moles);
    items.forEach((it, idx) => {
      const bx = 46 + idx * ((w - 92) / 3);
      const bw = (w - 130) / 3;
      const by = 66, bh = 160;
      ctx.strokeStyle = hoveredIdx === idx ? '#fbbf24' : 'rgba(255,255,255,0.24)';
      ctx.strokeRect(bx, by, bw, bh);

      for (let d = 0; d < count; d++) {
        const dx = bx + 18 + (d % 4) * ((bw - 36) / 3);
        const dy = by + 26 + Math.floor(d / 4) * 24 + Math.sin(elapsed * 2 + d) * 2;
        ctx.fillStyle = it.col;
        ctx.beginPath(); ctx.arc(dx, dy, it.r, 0, Math.PI * 2); ctx.fill();
      }
      stage.drawCallout(bx + bw / 2, 34, it.title, hoveredIdx === idx);
      stage.drawCallout(bx + bw / 2, by + bh + 22, `${it.mass.toFixed(1)} g`, hoveredIdx === idx);
    });

    const slotW = w / 3;
    stage.setHitZones([
      { idx: 0, x: 20, y: 20, w: slotW - 16, h: h - 30 },
      { idx: 1, x: slotW, y: 20, w: slotW - 16, h: h - 30 },
      { idx: 2, x: slotW * 2, y: 20, w: slotW - 16, h: h - 30 }
    ]);
  });

  return stage;
}

/* ==========================================================================
   2D CHEMISTRY: Thermochemistry Energy Coordinate (ΔH & Activation Eₐ)
   ========================================================================== */
function mount2DThermochemistryProfile(container) {
  let exo = true;
  let catalyzed = false;

  const stage = create2DAnimStage(container, {
    title: '2D Thermochemistry: Enthalpy Profile (ΔH) & Catalyst Barrier',
    badge: '2D Energetics',
    subtitle: 'Compare heat-releasing Exothermic (ΔH < 0) vs heat-absorbing Endothermic (ΔH > 0) pathways',
    controlsHtml: `
      <div class="nx-control-field">
        <label>Enthalpy Sign</label>
        <select class="js-tc-type">
          <option value="exo" selected>Exothermic (ΔH &lt; 0 Releases Heat)</option>
          <option value="endo">Endothermic (ΔH &gt; 0 Absorbs Heat)</option>
        </select>
      </div>
      <div class="nx-control-field">
        <label>Catalyst Pathway</label>
        <button type="button" class="nx-btn nx-btn-sm nx-btn-outline-dark js-tc-cat">Enable Catalyst</button>
      </div>
    `,
    telemetryHtml: `
      <div class="nx-telemetry-item"><span>Net Enthalpy ΔH</span><strong class="js-tc-dh">−95 kJ/mol</strong></div>
      <div class="nx-telemetry-item"><span>Activation Eₐ</span><strong class="js-tc-ea">110 kJ/mol</strong></div>
    `,
    parts: [
      { label: 'Reactants Level (H_r)', detail: 'Initial chemical potential energy stored in unreactive reactant bonds.' },
      { label: 'Transition State Peak (Eₐ)', detail: 'Activation barrier to reach before products form; catalysts lower this peak without altering ΔH.' },
      { label: 'Products & Net ΔH', detail: 'Vertical drop (exothermic) or climb (endothermic) measuring net thermal energy change.' }
    ]
  });

  const catBtn = stage.container.querySelector('.js-tc-cat');
  stage.container.querySelector('.js-tc-type').addEventListener('change', e => {
    exo = e.target.value === 'exo';
    stage.container.querySelector('.js-tc-dh').textContent = exo ? '−95 kJ/mol' : '+85 kJ/mol';
  });
  catBtn.addEventListener('click', () => {
    catalyzed = !catalyzed;
    catBtn.textContent = catalyzed ? 'Remove Catalyst' : 'Enable Catalyst';
    stage.container.querySelector('.js-tc-ea').textContent = catalyzed ? '58 kJ/mol (Lowered)' : '110 kJ/mol';
  });

  stage.startLoop(({ ctx, w, h, elapsed, hoveredIdx }) => {
    ctx.clearRect(0, 0, w, h);
    const startY = exo ? 128 : 196;
    const endY = exo ? 204 : 112;
    const peakY = catalyzed ? 88 : 48;

    // Curve
    ctx.strokeStyle = hoveredIdx === 1 ? '#34d399' : (exo ? '#f59e0b' : '#3b82f6');
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.moveTo(46, startY);
    ctx.lineTo(130, startY);
    ctx.bezierCurveTo(205, startY, 240, peakY, w * 0.5, peakY);
    ctx.bezierCurveTo(w * 0.65, peakY, w * 0.72, endY, w - 130, endY);
    ctx.lineTo(w - 46, endY);
    ctx.stroke();

    // Moving reaction packet
    const u = (elapsed * 0.35) % 1;
    const rx = 46 + u * (w - 92);
    const ry = u < 0.2 ? startY : u > 0.8 ? endY : peakY + Math.pow((u - 0.5) / 0.3, 2) * ((startY + endY) / 2 - peakY);
    ctx.fillStyle = '#fbbf24';
    ctx.beginPath(); ctx.arc(rx, ry, 7, 0, Math.PI * 2); ctx.fill();

    stage.drawCallout(88, startY - 22, 'Reactants', hoveredIdx === 0);
    stage.drawCallout(w * 0.5, peakY + 26, catalyzed ? 'Catalyzed Eₐ' : 'Activation Peak Eₐ', hoveredIdx === 1);
    stage.drawCallout(w - 88, endY - 22, exo ? 'Products (ΔH < 0)' : 'Products (ΔH > 0)', hoveredIdx === 2);

    stage.setHitZones([
      { idx: 0, x: 30, y: 20, w: w * 0.28, h: h - 30 },
      { idx: 1, x: w * 0.3, y: 20, w: w * 0.4, h: h - 30 },
      { idx: 2, x: w * 0.7, y: 20, w: w * 0.28, h: h - 30 }
    ]);
  });

  return stage;
}

/* ==========================================================================
   2D CHEMISTRY: Electrochemical Galvanic Cell (Zn / Cu Redox)
   ========================================================================== */
function mount2DElectrochemCell(container) {
  let loadClosed = true;

  const stage = create2DAnimStage(container, {
    title: '2D Galvanic Cell: Anode Oxidation, Salt Bridge & Cathode Reduction',
    badge: '2D Electrochemistry',
    subtitle: 'Electrons travel externally from Zn Anode to Cu Cathode while Salt Bridge ions balance solution charge',
    controlsHtml: `
      <div class="nx-control-field">
        <label>External Wire Switch</label>
        <button type="button" class="nx-btn nx-btn-sm nx-btn-outline-dark js-ec-sw">Open Circuit</button>
      </div>
    `,
    telemetryHtml: `
      <div class="nx-telemetry-item"><span>Standard Cell E°</span><strong class="js-ec-v">+1.10 V</strong></div>
      <div class="nx-telemetry-item"><span>Electron Flow</span><strong class="js-ec-flow">Zn → Cu Active</strong></div>
    `,
    parts: [
      { label: 'Zinc Anode (Oxidation)', detail: 'Zn loses 2 electrons: Zn(s) → Zn²⁺(aq) + 2e⁻, gradually dissolving into solution.' },
      { label: 'Salt Bridge (K⁺ / NO₃⁻)', detail: 'Maintains electrical neutrality by migrating ions between half-cells.' },
      { label: 'Copper Cathode (Reduction)', detail: 'Cu²⁺ ions capture arriving electrons: Cu²⁺ + 2e⁻ → Cu(s), plating fresh copper.' }
    ]
  });

  const swBtn = stage.container.querySelector('.js-ec-sw');
  swBtn.addEventListener('click', () => {
    loadClosed = !loadClosed;
    swBtn.textContent = loadClosed ? 'Open Circuit' : 'Close Circuit';
    stage.container.querySelector('.js-ec-flow').textContent = loadClosed ? 'Zn → Cu Active' : '0 A (Open Switch)';
  });

  stage.startLoop(({ ctx, w, h, elapsed, hoveredIdx }) => {
    ctx.clearRect(0, 0, w, h);
    const lBx = 54, rBx = w - 214, bw = 160, by = 116, bh = 136;

    // Two beakers
    ctx.fillStyle = 'rgba(148, 163, 184, 0.16)';
    ctx.fillRect(lBx, by, bw, bh);
    ctx.fillStyle = 'rgba(59, 130, 246, 0.25)';
    ctx.fillRect(rBx, by, bw, bh);
    ctx.strokeStyle = 'rgba(255,255,255,0.28)';
    ctx.strokeRect(lBx, by, bw, bh);
    ctx.strokeRect(rBx, by, bw, bh);

    // Electrodes
    ctx.fillStyle = hoveredIdx === 0 ? '#fde68a' : '#94a3b8';
    ctx.fillRect(lBx + 42, by - 26, 22, 128);
    ctx.fillStyle = hoveredIdx === 2 ? '#fde68a' : '#d97706';
    ctx.fillRect(rBx + bw - 64, by - 26, 22, 128);

    // Salt bridge
    ctx.strokeStyle = hoveredIdx === 1 ? '#34d399' : '#10b981';
    ctx.lineWidth = 14;
    ctx.beginPath();
    ctx.moveTo(lBx + 118, by + 46);
    ctx.lineTo(lBx + 118, by - 14);
    ctx.lineTo(rBx + 42, by - 14);
    ctx.lineTo(rBx + 42, by + 46);
    ctx.stroke();

    // External wire
    ctx.strokeStyle = '#fbbf24';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(lBx + 53, by - 26);
    ctx.lineTo(lBx + 53, 44);
    ctx.lineTo(rBx + bw - 53, 44);
    ctx.lineTo(rBx + bw - 53, by - 26);
    ctx.stroke();

    if (loadClosed) {
      for (let i = 0; i < 6; i++) {
        const u = ((i / 6) + elapsed * 0.45) % 1;
        const ex = (lBx + 53) + u * (rBx + bw - 106 - lBx);
        ctx.fillStyle = '#38bdf8';
        ctx.beginPath(); ctx.arc(ex, 44, 5, 0, Math.PI * 2); ctx.fill();
      }
    }

    stage.drawCallout(lBx + 53, 24, 'Zn Anode (−)', hoveredIdx === 0);
    stage.drawCallout(w / 2, by - 30, 'Salt Bridge', hoveredIdx === 1);
    stage.drawCallout(rBx + bw - 53, 24, 'Cu Cathode (+)', hoveredIdx === 2);

    stage.setHitZones([
      { idx: 0, x: lBx, y: 20, w: bw * 0.65, h: h - 30 },
      { idx: 1, x: w * 0.36, y: by - 45, w: w * 0.28, h: 120 },
      { idx: 2, x: rBx + bw * 0.35, y: 20, w: bw * 0.65, h: h - 30 }
    ]);
  });

  return stage;
}

/* ==========================================================================
   2D CHEMISTRY: Organic Chemistry Carbon Chains & Functional Groups
   ========================================================================== */
function mount2DOrganicHydrocarbons(container) {
  const specs = [
    { name: 'Methane (CH₄ · Alkane)', formula: 'CH₄', bond: 'Single sp³ (109.5°)', cCount: 1, dbl: false, fg: '' },
    { name: 'Ethene (C₂H₄ · Alkene)', formula: 'C₂H₄', bond: 'Double C=C (120°)', cCount: 2, dbl: true, fg: '' },
    { name: 'Ethanol (C₂H₅OH · Alcohol)', formula: 'CH₃CH₂OH', bond: 'Polar −OH Functional Group', cCount: 2, dbl: false, fg: 'OH' }
  ];
  let idxSpec = 0;

  const stage = create2DAnimStage(container, {
    title: '2D Organic Chemistry: Carbon Bonding & Functional Groups',
    badge: '2D Organic',
    subtitle: 'Carbon tetravalence (4 bonds) constructs saturated alkanes, double-bonded alkenes, and functional alcohols',
    controlsHtml: `
      <div class="nx-control-field">
        <label>Organic Molecule</label>
        <select class="js-og-sel">
          <option value="0" selected>Methane (Alkane · Single)</option>
          <option value="1">Ethene (Alkene · C=C Double)</option>
          <option value="2">Ethanol (−OH Functional Group)</option>
        </select>
      </div>
    `,
    telemetryHtml: `
      <div class="nx-telemetry-item"><span>Formula</span><strong class="js-og-f">CH₄</strong></div>
      <div class="nx-telemetry-item"><span>Hybridization / Bond</span><strong class="js-og-b">Single sp³ (109.5°)</strong></div>
    `,
    parts: [
      { label: 'Carbon Backbone', detail: 'Each Carbon atom forms 4 covalent bonds in chains, rings, or multiple bonds.' },
      { label: 'C=C Double / Single Bonds', detail: 'Unsaturated double bonds restrict rotation and enable addition reactions.' },
      { label: 'Hydrogen & Functional Group', detail: 'Hydroxyl (−OH) introduces polarity and hydrogen bonding.' }
    ]
  });

  stage.container.querySelector('.js-og-sel').addEventListener('change', e => {
    idxSpec = Number(e.target.value);
    const s = specs[idxSpec];
    stage.container.querySelector('.js-og-f').textContent = s.formula;
    stage.container.querySelector('.js-og-b').textContent = s.bond;
  });

  stage.startLoop(({ ctx, w, h, elapsed, hoveredIdx }) => {
    ctx.clearRect(0, 0, w, h);
    const sp = specs[idxSpec];
    const cx = w / 2, cy = h / 2 + 6;
    const wobble = Math.sin(elapsed * 2) * 3;

    if (sp.cCount === 1) {
      const hs = [[cx, cy - 68], [cx, cy + 68], [cx - 68, cy], [cx + 68, cy]];
      ctx.strokeStyle = hoveredIdx === 1 ? '#fbbf24' : '#94a3b8';
      ctx.lineWidth = 3;
      hs.forEach(([hx, hy]) => {
        ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(hx, hy + wobble); ctx.stroke();
        ctx.fillStyle = hoveredIdx === 2 ? '#fde68a' : '#60a5fa';
        ctx.beginPath(); ctx.arc(hx, hy + wobble, 13, 0, Math.PI * 2); ctx.fill();
      });
      ctx.fillStyle = hoveredIdx === 0 ? '#fde68a' : '#f59e0b';
      ctx.beginPath(); ctx.arc(cx, cy, 22, 0, Math.PI * 2); ctx.fill();
    } else {
      const c1x = cx - 55, c2x = cx + 55;
      ctx.strokeStyle = hoveredIdx === 1 ? '#fbbf24' : '#94a3b8';
      ctx.lineWidth = 3.5;
      if (sp.dbl) {
        ctx.beginPath(); ctx.moveTo(c1x, cy - 5); ctx.lineTo(c2x, cy - 5); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(c1x, cy + 5); ctx.lineTo(c2x, cy + 5); ctx.stroke();
      } else {
        ctx.beginPath(); ctx.moveTo(c1x, cy); ctx.lineTo(c2x, cy); ctx.stroke();
      }
      ctx.fillStyle = hoveredIdx === 0 ? '#fde68a' : '#f59e0b';
      ctx.beginPath(); ctx.arc(c1x, cy, 20, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(c2x, cy, 20, 0, Math.PI * 2); ctx.fill();

      const subs = [[c1x - 52, cy - 38], [c1x - 52, cy + 38], [c2x + 52, cy - 38]];
      subs.forEach(([sx, sy]) => {
        ctx.strokeStyle = '#94a3b8';
        ctx.beginPath(); ctx.moveTo(sx < cx ? c1x : c2x, cy); ctx.lineTo(sx, sy + wobble); ctx.stroke();
        ctx.fillStyle = hoveredIdx === 2 ? '#fde68a' : '#60a5fa';
        ctx.beginPath(); ctx.arc(sx, sy + wobble, 11, 0, Math.PI * 2); ctx.fill();
      });

      if (sp.fg === 'OH') {
        ctx.strokeStyle = '#ef4444';
        ctx.beginPath(); ctx.moveTo(c2x, cy); ctx.lineTo(c2x + 62, cy + 44); ctx.stroke();
        ctx.fillStyle = '#ef4444';
        ctx.beginPath(); ctx.arc(c2x + 62, cy + 44, 15, 0, Math.PI * 2); ctx.fill();
      }
    }

    stage.drawCallout(cx, 32, sp.name, hoveredIdx === 0);
    stage.drawCallout(cx, h - 22, sp.bond, hoveredIdx === 1);
    stage.setHitZones([
      { idx: 0, x: cx - 75, y: cy - 30, w: 150, h: 60 },
      { idx: 1, x: cx - 40, y: 20, w: 80, h: h - 30 },
      { idx: 2, x: 40, y: 30, w: w - 80, h: h - 60 }
    ]);
  });

  return stage;
}

/* ==========================================================================
   2D CHEMISTRY: Addition Polymerization (Monomers → Repeating Polymer Chain)
   ========================================================================== */
function mount2DPolymersChain(container) {
  let linked = false;

  const stage = create2DAnimStage(container, {
    title: '2D Polymerization: Monomer Addition into Long-Chain Polymers',
    badge: '2D Macromolecules',
    subtitle: 'Free-radical initiation opens unsaturated double bonds so hundreds of monomers link end-to-end',
    controlsHtml: `
      <div class="nx-control-field">
        <label>Polymerization Trigger</label>
        <button type="button" class="nx-btn nx-btn-sm nx-btn-outline-dark js-pl-btn">Link Monomers into Chain</button>
      </div>
    `,
    telemetryHtml: `
      <div class="nx-telemetry-item"><span>Chain State</span><strong class="js-pl-st">Separate Monomers (C=C)</strong></div>
      <div class="nx-telemetry-item"><span>Bond Type</span><strong class="js-pl-bd">Reactive π-Bond</strong></div>
    `,
    parts: [
      { label: 'Monomer Subunits', detail: 'Small building blocks like Ethene (CH₂=CH₂) carrying reactive double bonds.' },
      { label: 'Polymer Covalent Backbone', detail: 'Continuous −C−C−C− single-bond chain giving plastics strength and flexibility.' }
    ]
  });

  const btn = stage.container.querySelector('.js-pl-btn');
  btn.addEventListener('click', () => {
    linked = !linked;
    btn.textContent = linked ? 'Reset to Monomers' : 'Link Monomers into Chain';
    stage.container.querySelector('.js-pl-st').textContent = linked ? 'Polymer Chain (Polyethene)' : 'Separate Monomers (C=C)';
    stage.container.querySelector('.js-pl-bd').textContent = linked ? 'Saturated −C−C− Backbone' : 'Reactive π-Bond';
  });

  stage.startLoop(({ ctx, w, h, elapsed, hoveredIdx }) => {
    ctx.clearRect(0, 0, w, h);
    const cy = h / 2 + 8;
    const count = 5;

    for (let i = 0; i < count; i++) {
      const baseX = (w / (count + 1)) * (i + 1);
      const sepX = linked ? w * 0.16 + i * ((w * 0.68) / (count - 1)) : baseX;
      const dy = linked ? 0 : Math.sin(elapsed * 2 + i) * 14;

      if (linked && i < count - 1) {
        const nextX = w * 0.16 + (i + 1) * ((w * 0.68) / (count - 1));
        ctx.strokeStyle = hoveredIdx === 1 ? '#fbbf24' : '#10b981';
        ctx.lineWidth = 4;
        ctx.beginPath(); ctx.moveTo(sepX + 14, cy); ctx.lineTo(nextX - 14, cy); ctx.stroke();
      }

      // Monomer pair
      ctx.strokeStyle = linked ? '#10b981' : '#f59e0b';
      ctx.lineWidth = linked ? 4 : 2.5;
      ctx.beginPath();
      ctx.moveTo(sepX - 14, cy + dy); ctx.lineTo(sepX + 14, cy + dy);
      if (!linked) {
        ctx.moveTo(sepX - 14, cy + dy + 6); ctx.lineTo(sepX + 14, cy + dy + 6);
      }
      ctx.stroke();

      ctx.fillStyle = hoveredIdx === 0 ? '#fde68a' : '#f59e0b';
      ctx.beginPath(); ctx.arc(sepX - 14, cy + dy, 10, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(sepX + 14, cy + dy, 10, 0, Math.PI * 2); ctx.fill();
    }

    stage.drawCallout(w * 0.5, 36, linked ? 'Repeating −[CH₂−CH₂]ₙ− Polymer Backbone' : 'Free Ethene Monomers (Double Bonds)', true);
    stage.setHitZones([
      { idx: 0, x: 40, y: 20, w: w * 0.46, h: h - 30 },
      { idx: 1, x: w * 0.5, y: 20, w: w * 0.46, h: h - 30 }
    ]);
  });

  return stage;
}

export const CHEMISTRY_DOMAIN_ANIMATIONS = {
  '2d-periodic-trends': mount2DPeriodicTrends,
  '2d-balancing-equations': mount2DBalancingEquations,
  '2d-mole-avogadro': mount2DMoleAvogadro,
  '2d-thermochemistry-profile': mount2DThermochemistryProfile,
  '2d-electrochem-cell': mount2DElectrochemCell,
  '2d-organic-hydrocarbons': mount2DOrganicHydrocarbons,
  '2d-polymers-chain': mount2DPolymersChain
};
