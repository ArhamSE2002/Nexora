// Nexora Interactive 2D, Canvas, SVG & Simulation Components
// Includes CPU Cycle Lab, Photosynthesis Lab, Quadratic Grapher, Economics Simulator,
// Cognitive Bias Lab, and the migrated Battery Learning Academy from the prototype.

import { BATTERY_ACADEMY_DATA } from '../data/lectures.js';

function esc(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/* ==========================================================================
   1. CPU FETCH–DECODE–EXECUTE SIMULATOR
   ========================================================================== */
export function mountCpuLab(stageEl) {
  const PROGRAM = [
    { addr: 0, text: 'LOAD 10', op: 'LOAD', val: 14, desc: 'Copy value 14 from RAM[10] into Accumulator (ACC)' },
    { addr: 1, text: 'ADD 11', op: 'ADD', val: 8, desc: 'ALU adds RAM[11] (8) to ACC (14 + 8 = 22)' },
    { addr: 2, text: 'STORE 12', op: 'STORE', val: null, desc: 'Write ACC result (22) back into RAM[12]' },
    { addr: 3, text: 'HALT', op: 'HALT', val: null, desc: 'Program execution finished' }
  ];

  let pc = 0;
  let phase = 'READY'; // READY | FETCH | DECODE | EXECUTE
  let ir = '-';
  let acc = 0;
  let mar = 0;
  let mdr = '-';
  let ram12 = 0;
  let autoTimer = null;

  function render() {
    stageEl.innerHTML = `
      <div class="nx-lab-stage">
        <div class="nx-lab-topbar">
          <div style="display:flex;align-items:center;gap:10px;">
            <span class="nx-tag">Interactive CPU</span>
            <strong>Fetch · Decode · Execute Cycle Simulator</strong>
          </div>
          <div style="display:flex;gap:8px;">
            <button type="button" class="nx-btn nx-btn-sm nx-btn-primary js-cpu-step">Step Cycle</button>
            <button type="button" class="nx-btn nx-btn-sm nx-btn-outline-dark js-cpu-auto">${autoTimer ? 'Stop Auto' : 'Auto Run'}</button>
            <button type="button" class="nx-btn nx-btn-sm nx-btn-outline-dark js-cpu-reset">Reset</button>
          </div>
        </div>
        <div style="padding:24px;display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:16px;">
          <div style="border:1px solid ${phase === 'FETCH' ? '#06b6d4' : 'rgba(148,163,184,0.2)'};border-radius:10px;padding:16px;background:#0c1322;">
            <div class="mono" style="font-size:11px;color:#06b6d4;margin-bottom:8px;">REGISTERS</div>
            <div style="display:grid;gap:8px;font-size:13px;" class="mono">
              <div>PC (Program Counter): <strong>${pc}</strong></div>
              <div>MAR (Memory Addr): <strong>${mar}</strong></div>
              <div>MDR (Memory Data): <strong>${esc(mdr)}</strong></div>
              <div>IR (Instruction): <strong>${esc(ir)}</strong></div>
              <div>ACC (Accumulator): <strong style="color:#10b981">${acc}</strong></div>
            </div>
          </div>
          <div style="border:1px solid ${phase === 'DECODE' || phase === 'EXECUTE' ? '#f59e0b' : 'rgba(148,163,184,0.2)'};border-radius:10px;padding:16px;background:#0c1322;">
            <div class="mono" style="font-size:11px;color:#f59e0b;margin-bottom:8px;">CONTROL UNIT &amp; ALU</div>
            <div style="font-size:14px;font-weight:600;margin-bottom:8px;">Active Phase: <span style="color:#67e8f9">${phase}</span></div>
            <p style="font-size:13px;color:#cbd5e1;margin:0;">
              ${PROGRAM[Math.min(pc, PROGRAM.length - 1)].desc}
            </p>
          </div>
          <div style="border:1px solid rgba(148,163,184,0.2);border-radius:10px;padding:16px;background:#0c1322;">
            <div class="mono" style="font-size:11px;color:#10b981;margin-bottom:8px;">RAM (MEMORY)</div>
            <div style="display:grid;gap:6px;font-size:12.5px;" class="mono">
              ${PROGRAM.map((ins, i) => `<div style="padding:3px 6px;border-radius:4px;background:${pc === i ? 'rgba(6,182,212,0.2)' : 'transparent'}">[0${i}] ${ins.text}</div>`).join('')}
              <div style="border-top:1px solid rgba(148,163,184,0.2);padding-top:6px;">[10] Data = 14</div>
              <div>[11] Data = 8</div>
              <div>[12] Result = <strong style="color:#10b981">${ram12}</strong></div>
            </div>
          </div>
        </div>
      </div>
    `;

    stageEl.querySelector('.js-cpu-step').addEventListener('click', step);
    stageEl.querySelector('.js-cpu-auto').addEventListener('click', toggleAuto);
    stageEl.querySelector('.js-cpu-reset').addEventListener('click', reset);
  }

  function step() {
    if (pc >= PROGRAM.length) {
      stopAuto();
      return;
    }
    const ins = PROGRAM[pc];
    if (phase === 'READY' || phase === 'EXECUTE') {
      phase = 'FETCH';
      mar = pc;
      mdr = ins.text;
      ir = ins.text;
    } else if (phase === 'FETCH') {
      phase = 'DECODE';
    } else if (phase === 'DECODE') {
      phase = 'EXECUTE';
      if (ins.op === 'LOAD') {
        mar = 10; mdr = '14'; acc = 14;
      } else if (ins.op === 'ADD') {
        mar = 11; mdr = '8'; acc += 8;
      } else if (ins.op === 'STORE') {
        mar = 12; ram12 = acc;
      }
      pc++;
    }
    render();
  }

  function stopAuto() {
    if (autoTimer) {
      clearInterval(autoTimer);
      autoTimer = null;
    }
  }

  function toggleAuto() {
    if (autoTimer) {
      stopAuto();
      render();
    } else {
      autoTimer = setInterval(() => {
        if (pc >= PROGRAM.length && phase === 'EXECUTE') {
          stopAuto();
          render();
        } else {
          step();
        }
      }, 900);
      render();
    }
  }

  function reset() {
    stopAuto();
    pc = 0; phase = 'READY'; ir = '-'; acc = 0; mar = 0; mdr = '-'; ram12 = 0;
    render();
  }

  render();
  return { dispose: stopAuto };
}

/* ==========================================================================
   2. PHOTOSYNTHESIS ENVIRONMENTAL SIMULATOR (Canvas Animated Leaf Process)
   ========================================================================== */
export function mountPhotosynthesisLab(stageEl) {
  stageEl.innerHTML = `
    <div class="nx-lab-stage">
      <div class="nx-lab-topbar">
        <div style="display:flex;align-items:center;gap:10px;">
          <span class="nx-tag">Interactive Biology</span>
          <strong>Photosynthesis &amp; Limiting Factors Lab</strong>
        </div>
      </div>
      <div class="nx-lab-canvas-box" style="height:330px;">
        <canvas class="js-photo-canvas"></canvas>
      </div>
      <div class="nx-lab-controls">
        <div class="nx-control-field">
          <label>Sunlight Intensity <span class="mono js-val-sun">75%</span></label>
          <input type="range" class="js-in-sun" min="0" max="100" value="75" />
        </div>
        <div class="nx-control-field">
          <label>CO₂ Concentration <span class="mono js-val-co2">70%</span></label>
          <input type="range" class="js-in-co2" min="0" max="100" value="70" />
        </div>
        <div class="nx-control-field">
          <label>Water Supply <span class="mono js-val-h2o">80%</span></label>
          <input type="range" class="js-in-h2o" min="0" max="100" value="80" />
        </div>
      </div>
      <div class="nx-telemetry-bar">
        <div class="nx-telemetry-item"><span>Photosynthesis Rate</span><strong class="js-out-prate">70%</strong></div>
        <div class="nx-telemetry-item"><span>Limiting Factor</span><strong class="js-out-plim">CO₂</strong></div>
        <div class="nx-telemetry-item"><span>O₂ + Glucose Output</span><strong class="js-out-pout">Active</strong></div>
      </div>
    </div>
  `;

  const canvas = stageEl.querySelector('.js-photo-canvas');
  const ctx = canvas.getContext('2d');
  let sun = 75, co2 = 70, h2o = 80;
  let raf = null;
  let tick = 0;

  function resize() {
    canvas.width = Math.max(canvas.parentElement.clientWidth, 320);
    canvas.height = 330;
  }
  resize();
  window.addEventListener('resize', resize);

  function draw() {
    tick += 0.03;
    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    // Sky gradient
    ctx.fillStyle = '#070b14';
    ctx.fillRect(0, 0, w, h);

    // Sun orb + rays
    const sunAlpha = 0.15 + (sun / 100) * 0.85;
    ctx.beginPath();
    ctx.arc(w * 0.14, 64, 28, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(250, 204, 21, ${sunAlpha})`;
    ctx.fill();
    ctx.fillStyle = '#fef08a';
    ctx.font = '12px JetBrains Mono, monospace';
    ctx.fillText(`Photons (${sun}%)`, w * 0.14 - 45, 110);

    // Animated photon beams
    if (sun > 5) {
      ctx.strokeStyle = `rgba(250, 204, 21, ${0.25 + (sun / 100) * 0.5})`;
      ctx.lineWidth = 2;
      for (let i = 0; i < 4; i++) {
        const off = ((tick * 40 + i * 35) % 160);
        ctx.beginPath();
        ctx.moveTo(w * 0.14 + 24 + off, 70 + off * 0.55);
        ctx.lineTo(w * 0.14 + 52 + off, 85 + off * 0.55);
        ctx.stroke();
      }
    }

    // Central Leaf / Chloroplast reaction chamber
    ctx.fillStyle = '#064e3b';
    ctx.strokeStyle = '#10b981';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.ellipse(w * 0.5, h * 0.54, 130, 68, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#ecfdf5';
    ctx.font = 'bold 14px Space Grotesk, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('Chloroplast Reaction', w * 0.5, h * 0.52);
    const rate = Math.min(sun, co2, h2o);
    ctx.fillStyle = '#6ee7b7';
    ctx.font = '12px JetBrains Mono, monospace';
    ctx.fillText(`Glucose + O₂ Rate: ${rate}%`, w * 0.5, h * 0.60);
    ctx.textAlign = 'left';

    // Water roots entering from bottom
    ctx.fillStyle = '#38bdf8';
    ctx.fillText(`H₂O (${h2o}%) ↑`, w * 0.5 - 38, h - 22);

    // CO2 entering from left
    ctx.fillStyle = '#94a3b8';
    ctx.fillText(`CO₂ (${co2}%) →`, w * 0.18, h * 0.64);

    // O2 bubbles rising to right
    const bubbleCount = Math.round((rate / 100) * 8);
    for (let i = 0; i < bubbleCount; i++) {
      const bx = w * 0.68 + (i % 3) * 26;
      const by = h * 0.52 - ((tick * 45 + i * 28) % 130);
      ctx.beginPath();
      ctx.arc(bx, by, 6, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(103, 232, 249, 0.75)';
      ctx.fill();
    }
    ctx.fillStyle = '#67e8f9';
    ctx.fillText(`O₂ Output + C₆H₁₂O₆`, w * 0.72, h * 0.64);

    // Update telemetry
    const lim = rate === sun ? 'Sunlight' : (rate === co2 ? 'CO₂ Concentration' : 'Water Supply');
    stageEl.querySelector('.js-out-prate').textContent = `${rate}%`;
    stageEl.querySelector('.js-out-plim').textContent = rate === 0 ? 'Stopped (0%)' : lim;
    stageEl.querySelector('.js-out-pout').textContent = rate > 10 ? `${(rate * 0.6).toFixed(0)} μmol/m²s` : 'Minimal';

    raf = requestAnimationFrame(draw);
  }

  stageEl.querySelector('.js-in-sun').addEventListener('input', e => {
    sun = Number(e.target.value);
    stageEl.querySelector('.js-val-sun').textContent = `${sun}%`;
  });
  stageEl.querySelector('.js-in-co2').addEventListener('input', e => {
    co2 = Number(e.target.value);
    stageEl.querySelector('.js-val-co2').textContent = `${co2}%`;
  });
  stageEl.querySelector('.js-in-h2o').addEventListener('input', e => {
    h2o = Number(e.target.value);
    stageEl.querySelector('.js-val-h2o').textContent = `${h2o}%`;
  });

  raf = requestAnimationFrame(draw);
  return {
    dispose() {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
    }
  };
}

/* ==========================================================================
   3. QUADRATIC FUNCTION LIVE GRAPHER (Canvas)
   ========================================================================== */
export function mountQuadraticLab(stageEl) {
  stageEl.innerHTML = `
    <div class="nx-lab-stage">
      <div class="nx-lab-topbar">
        <div style="display:flex;align-items:center;gap:10px;">
          <span class="nx-tag">Interactive Math</span>
          <strong>Parabola &amp; Roots Explorer: y = ax² + bx + c</strong>
        </div>
      </div>
      <div class="nx-lab-canvas-box" style="height:330px;">
        <canvas class="js-quad-canvas"></canvas>
      </div>
      <div class="nx-lab-controls">
        <div class="nx-control-field">
          <label>Coefficient a <span class="mono js-val-qa">1.0</span></label>
          <input type="range" class="js-in-qa" min="-3" max="3" step="0.2" value="1" />
        </div>
        <div class="nx-control-field">
          <label>Coefficient b <span class="mono js-val-qb">0.0</span></label>
          <input type="range" class="js-in-qb" min="-6" max="6" step="0.5" value="0" />
        </div>
        <div class="nx-control-field">
          <label>Constant c <span class="mono js-val-qc">-4.0</span></label>
          <input type="range" class="js-in-qc" min="-8" max="8" step="0.5" value="-4" />
        </div>
      </div>
      <div class="nx-telemetry-bar">
        <div class="nx-telemetry-item"><span>Vertex (h, k)</span><strong class="js-out-qvert">(0.0, -4.0)</strong></div>
        <div class="nx-telemetry-item"><span>Discriminant (Δ)</span><strong class="js-out-qdisc">16.0</strong></div>
        <div class="nx-telemetry-item"><span>Real Roots</span><strong class="js-out-qroots">x = -2.0, 2.0</strong></div>
      </div>
    </div>
  `;

  const canvas = stageEl.querySelector('.js-quad-canvas');
  const ctx = canvas.getContext('2d');
  let a = 1, b = 0, c = -4;

  function draw() {
    const w = (canvas.width = Math.max(canvas.parentElement.clientWidth, 320));
    const h = (canvas.height = 330);
    ctx.fillStyle = '#070b14';
    ctx.fillRect(0, 0, w, h);

    const scale = 26;
    const cx = w / 2;
    const cy = h / 2;

    // Axes
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.25)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, cy); ctx.lineTo(w, cy);
    ctx.moveTo(cx, 0); ctx.lineTo(cx, h);
    ctx.stroke();

    // Curve
    ctx.strokeStyle = '#06b6d4';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    for (let px = 0; px <= w; px += 2) {
      const x = (px - cx) / scale;
      const y = a * x * x + b * x + c;
      const py = cy - y * scale;
      if (px === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();

    // Discriminant & roots
    const disc = b * b - 4 * a * c;
    const vx = a !== 0 ? -b / (2 * a) : 0;
    const vy = a * vx * vx + b * vx + c;

    // Draw vertex dot
    ctx.fillStyle = '#f59e0b';
    ctx.beginPath();
    ctx.arc(cx + vx * scale, cy - vy * scale, 5, 0, Math.PI * 2);
    ctx.fill();

    let rootTxt = 'Linear (a = 0)';
    if (a !== 0) {
      if (disc > 0) {
        const r1 = (-b - Math.sqrt(disc)) / (2 * a);
        const r2 = (-b + Math.sqrt(disc)) / (2 * a);
        rootTxt = `x = ${r1.toFixed(2)}, ${r2.toFixed(2)}`;
        [r1, r2].forEach(r => {
          ctx.fillStyle = '#10b981';
          ctx.beginPath();
          ctx.arc(cx + r * scale, cy, 5.5, 0, Math.PI * 2);
          ctx.fill();
        });
      } else if (Math.abs(disc) < 1e-6) {
        const r = -b / (2 * a);
        rootTxt = `x = ${r.toFixed(2)} (1 root)`;
      } else {
        rootTxt = '0 real roots (complex)';
      }
    }

    stageEl.querySelector('.js-out-qvert').textContent = `(${vx.toFixed(2)}, ${vy.toFixed(2)})`;
    stageEl.querySelector('.js-out-qdisc').textContent = disc.toFixed(1);
    stageEl.querySelector('.js-out-qroots').textContent = rootTxt;
  }

  ['qa', 'qb', 'qc'].forEach(k => {
    stageEl.querySelector(`.js-in-${k}`).addEventListener('input', e => {
      const val = Number(e.target.value);
      if (k === 'qa') a = val;
      if (k === 'qb') b = val;
      if (k === 'qc') c = val;
      stageEl.querySelector(`.js-val-${k}`).textContent = val.toFixed(1);
      draw();
    });
  });

  window.addEventListener('resize', draw);
  draw();
  return { dispose() { window.removeEventListener('resize', draw); } };
}

/* ==========================================================================
   4. ECONOMICS SUPPLY & DEMAND EQUILIBRIUM LAB
   ========================================================================== */
export function mountEconomicsLab(stageEl) {
  stageEl.innerHTML = `
    <div class="nx-lab-stage">
      <div class="nx-lab-topbar">
        <div style="display:flex;align-items:center;gap:10px;">
          <span class="nx-tag">Interactive Economics</span>
          <strong>Supply, Demand &amp; Market Equilibrium Simulator</strong>
        </div>
      </div>
      <div class="nx-lab-canvas-box" style="height:310px;">
        <canvas class="js-econ-canvas"></canvas>
      </div>
      <div class="nx-lab-controls">
        <div class="nx-control-field">
          <label>Demand Shift <span class="mono js-val-edem">0</span></label>
          <input type="range" class="js-in-edem" min="-30" max="30" step="5" value="0" />
        </div>
        <div class="nx-control-field">
          <label>Supply Shift <span class="mono js-val-esup">0</span></label>
          <input type="range" class="js-in-esup" min="-30" max="30" step="5" value="0" />
        </div>
      </div>
      <div class="nx-telemetry-bar">
        <div class="nx-telemetry-item"><span>Equilibrium Price (P*)</span><strong class="js-out-ep">$50</strong></div>
        <div class="nx-telemetry-item"><span>Equilibrium Quantity (Q*)</span><strong class="js-out-eq">50 units</strong></div>
      </div>
    </div>
  `;

  const canvas = stageEl.querySelector('.js-econ-canvas');
  const ctx = canvas.getContext('2d');
  let dShift = 0, sShift = 0;

  function draw() {
    const w = (canvas.width = Math.max(canvas.parentElement.clientWidth, 320));
    const h = (canvas.height = 310);
    ctx.fillStyle = '#070b14';
    ctx.fillRect(0, 0, w, h);

    const pad = 44;
    const gx = q => pad + (q / 100) * (w - pad * 2);
    const gy = p => (h - pad) - (p / 100) * (h - pad * 2);

    ctx.strokeStyle = 'rgba(148, 163, 184, 0.35)';
    ctx.beginPath();
    ctx.moveTo(pad, pad); ctx.lineTo(pad, h - pad); ctx.lineTo(w - pad, h - pad);
    ctx.stroke();

    // Demand: P = 100 + dShift - Q
    ctx.strokeStyle = '#06b6d4';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(gx(0), gy(Math.min(100, 100 + dShift)));
    ctx.lineTo(gx(100), gy(Math.max(0, dShift)));
    ctx.stroke();

    // Supply: P = Q - sShift
    ctx.strokeStyle = '#f59e0b';
    ctx.beginPath();
    ctx.moveTo(gx(0), gy(Math.max(0, -sShift)));
    ctx.lineTo(gx(100), gy(Math.min(100, 100 - sShift)));
    ctx.stroke();

    // Equilibrium: 100 + dShift - Q = Q - sShift => 2Q = 100 + dShift + sShift
    const eqQ = Math.max(5, Math.min(95, (100 + dShift + sShift) / 2));
    const eqP = Math.max(5, Math.min(95, eqQ - sShift));

    ctx.fillStyle = '#10b981';
    ctx.beginPath();
    ctx.arc(gx(eqQ), gy(eqP), 6.5, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#cbd5e1';
    ctx.font = '12px JetBrains Mono, monospace';
    ctx.fillText('Demand (D)', gx(15), gy(88));
    ctx.fillText('Supply (S)', gx(72), gy(88));

    stageEl.querySelector('.js-out-ep').textContent = `$${eqP.toFixed(0)}`;
    stageEl.querySelector('.js-out-eq').textContent = `${eqQ.toFixed(0)} units`;
  }

  stageEl.querySelector('.js-in-edem').addEventListener('input', e => {
    dShift = Number(e.target.value);
    stageEl.querySelector('.js-val-edem').textContent = dShift > 0 ? `+${dShift}` : String(dShift);
    draw();
  });
  stageEl.querySelector('.js-in-esup').addEventListener('input', e => {
    sShift = Number(e.target.value);
    stageEl.querySelector('.js-val-esup').textContent = sShift > 0 ? `+${sShift}` : String(sShift);
    draw();
  });

  window.addEventListener('resize', draw);
  draw();
  return { dispose() { window.removeEventListener('resize', draw); } };
}

/* ==========================================================================
   5. COGNITIVE BIAS INTERACTIVE EXPERIMENT
   ========================================================================== */
export function mountCognitiveBiasLab(stageEl) {
  let frameMode = 'gain';
  function render() {
    const text = frameMode === 'gain'
      ? 'A city health program saves 200 of 600 people for certain (Option A) OR has a 1/3 chance of saving all 600 and 2/3 chance of saving none (Option B).'
      : 'The exact same disease outbreak puts 600 people at risk: 400 people die for certain (Option A) OR there is a 2/3 chance all 600 die and 1/3 chance none die (Option B).';

    stageEl.innerHTML = `
      <div class="nx-lab-stage">
        <div class="nx-lab-topbar">
          <strong>Framing Effect Experiment (Tversky &amp; Kahneman Pattern)</strong>
          <div style="display:flex;gap:8px;">
            <button type="button" class="nx-btn nx-btn-sm ${frameMode === 'gain' ? 'nx-btn-primary' : 'nx-btn-outline-dark'} js-fr-gain">Gain Frame</button>
            <button type="button" class="nx-btn nx-btn-sm ${frameMode === 'loss' ? 'nx-btn-primary' : 'nx-btn-outline-dark'} js-fr-loss">Loss Frame</button>
          </div>
        </div>
        <div style="padding:24px;">
          <p style="font-size:15.5px;margin:0 0 16px;color:#f1f5f9;">${text}</p>
          <div style="padding:14px 16px;border-radius:10px;background:rgba(6,182,212,0.12);border:1px solid rgba(6,182,212,0.35);font-size:13.5px;color:#cbd5e1;">
            <strong>What happens mathematically vs psychologically:</strong> Both scenarios have identical expected outcomes (200 saved, 400 lost). Yet people strongly pick Option A when framed as "lives saved" and flip to Option B when framed as "deaths avoided".
          </div>
        </div>
      </div>
    `;
    stageEl.querySelector('.js-fr-gain').addEventListener('click', () => { frameMode = 'gain'; render(); });
    stageEl.querySelector('.js-fr-loss').addEventListener('click', () => { frameMode = 'loss'; render(); });
  }
  render();
  return { dispose() {} };
}

/* ==========================================================================
   6. BATTERY LEARNING ACADEMY (Migrated Learning Modules from Prototype)
   ========================================================================== */
export function mountBatteryAcademyLab(stageEl) {
  let activeTab = 'fundamentals';
  let lessonIdx = 0;
  let chemIdx = 0;

  function renderConceptSvg(type) {
    const map = {
      voltage: `<svg viewBox="0 0 420 110" width="100%" height="110"><rect x="10" y="15" width="115" height="80" rx="8" fill="#0f172a" stroke="#10b981"/><text x="67" y="50" text-anchor="middle" fill="#34d399" font-size="16" font-weight="700">72 V</text><text x="67" y="72" text-anchor="middle" fill="#94a3b8" font-size="10">Potential Push</text><line x1="130" y1="55" x2="275" y2="55" stroke="#06b6d4" stroke-width="4" stroke-dasharray="6 4"/><polygon points="275,48 290,55 275,62" fill="#06b6d4"/><rect x="295" y="15" width="115" height="80" rx="8" fill="#1e293b" stroke="#64748b"/><text x="352" y="55" text-anchor="middle" fill="#f1f5f9" font-size="13" font-weight="700">Controller</text></svg>`,
      energy: `<svg viewBox="0 0 420 110" width="100%" height="110"><rect x="14" y="16" width="165" height="78" rx="8" fill="#0f172a" stroke="#10b981"/><text x="96" y="48" text-anchor="middle" fill="#34d399" font-size="15" font-weight="700">60 V × 38 Ah</text><text x="96" y="72" text-anchor="middle" fill="#cbd5e1" font-size="12">2,280 Wh</text><text x="210" y="60" text-anchor="middle" fill="#94a3b8" font-size="18">≈</text><rect x="240" y="16" width="165" height="78" rx="8" fill="#0f172a" stroke="#3b82f6"/><text x="322" y="48" text-anchor="middle" fill="#60a5fa" font-size="15" font-weight="700">72 V × 32 Ah</text><text x="322" y="72" text-anchor="middle" fill="#cbd5e1" font-size="12">2,304 Wh</text></svg>`
    };
    return map[type] || map.energy;
  }

  function render() {
    stageEl.innerHTML = `
      <div class="nx-lab-stage" style="background:#ffffff;color:#0f172a;border-color:#cbd5e1;">
        <div class="nx-lab-topbar" style="background:#070b14;color:#f1f5f9;">
          <div style="display:flex;align-items:center;gap:10px;">
            <span class="nx-tag">Battery Academy</span>
            <strong>Interactive Electrochemistry &amp; Pack Engineering Studio</strong>
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <button type="button" class="nx-btn nx-btn-sm ${activeTab === 'fundamentals' ? 'nx-btn-primary' : 'nx-btn-outline-dark'} js-ba-tab" data-tab="fundamentals">15 Fundamentals</button>
            <button type="button" class="nx-btn nx-btn-sm ${activeTab === 'chemistry' ? 'nx-btn-primary' : 'nx-btn-outline-dark'} js-ba-tab" data-tab="chemistry">8 Chemistries</button>
            <button type="button" class="nx-btn nx-btn-sm ${activeTab === 'pack' ? 'nx-btn-primary' : 'nx-btn-outline-dark'} js-ba-tab" data-tab="pack">S × P Pack Builder</button>
            <button type="button" class="nx-btn nx-btn-sm ${activeTab === 'bms' ? 'nx-btn-primary' : 'nx-btn-outline-dark'} js-ba-tab" data-tab="bms">BMS Protection</button>
          </div>
        </div>
        <div style="padding:24px;" class="js-ba-body"></div>
      </div>
    `;

    const body = stageEl.querySelector('.js-ba-body');
    if (activeTab === 'fundamentals') {
      const f = BATTERY_ACADEMY_DATA.fundamentals[lessonIdx];
      body.innerHTML = `
        <div class="nx-academy-split">
          <div style="border-right:1px solid #e2e8f0;padding-right:14px;max-height:420px;overflow-y:auto;">
            ${BATTERY_ACADEMY_DATA.fundamentals.map((item, idx) => `
              <button type="button" class="nx-syllabus-btn ${idx === lessonIdx ? 'active' : ''}" data-lidx="${idx}">
                ${item.order}. ${esc(item.term)}
              </button>
            `).join('')}
          </div>
          <div>
            <div style="font-size:12px;color:#64748b;" class="mono">Lesson ${f.order} of ${BATTERY_ACADEMY_DATA.fundamentals.length} · ${esc(f.unit)}</div>
            <h3 style="margin:4px 0 8px;font-size:22px;">${esc(f.term)}</h3>
            <p style="margin:0 0 14px;color:#334155;">${esc(f.meaning)}</p>
            <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;padding:12px;margin-bottom:14px;">
              ${renderConceptSvg(f.svgType)}
            </div>
            <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:12px;margin-bottom:16px;">
              <div style="padding:12px;background:#f8fafc;border:1px solid #e2e8f0;border-radius:8px;font-size:13px;"><strong>Analogy:</strong> ${esc(f.analogy)}</div>
              <div style="padding:12px;background:#f8fafc;border:1px solid #e2e8f0;border-radius:8px;font-size:13px;"><strong>Application:</strong> ${esc(f.application)}</div>
              <div style="padding:12px;background:#fffbeb;border:1px solid #fde68a;border-radius:8px;font-size:13px;"><strong>Common Myth:</strong> ${esc(f.misconception)}</div>
            </div>
            <div style="display:flex;justify-content:space-between;">
              <button type="button" class="nx-btn nx-btn-sm nx-btn-secondary js-ba-prev" ${lessonIdx === 0 ? 'disabled' : ''}>Previous</button>
              <button type="button" class="nx-btn nx-btn-sm nx-btn-primary js-ba-next" ${lessonIdx === BATTERY_ACADEMY_DATA.fundamentals.length - 1 ? 'disabled' : ''}>Next Lesson</button>
            </div>
          </div>
        </div>
      `;
      body.querySelectorAll('.nx-syllabus-btn').forEach(b => b.addEventListener('click', () => { lessonIdx = Number(b.dataset.lidx); render(); }));
      const prev = body.querySelector('.js-ba-prev');
      const next = body.querySelector('.js-ba-next');
      if (prev && lessonIdx > 0) prev.addEventListener('click', () => { lessonIdx--; render(); });
      if (next && lessonIdx < BATTERY_ACADEMY_DATA.fundamentals.length - 1) next.addEventListener('click', () => { lessonIdx++; render(); });
    } else if (activeTab === 'chemistry') {
      const c = BATTERY_ACADEMY_DATA.chemistries[chemIdx];
      body.innerHTML = `
        <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:18px;">
          ${BATTERY_ACADEMY_DATA.chemistries.map((item, idx) => `
            <button type="button" class="nx-btn nx-btn-sm ${idx === chemIdx ? 'nx-btn-primary' : 'nx-btn-secondary'} js-ba-chem" data-cidx="${idx}">
              ${esc(item.shortName)}
            </button>
          `).join('')}
        </div>
        <h3 style="margin:0 0 6px;color:${c.color};font-size:21px;">${esc(c.name)}</h3>
        <p style="margin:0 0 14px;color:#334155;">${esc(c.principle)}</p>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:12px;margin-bottom:14px;">
          <div style="padding:12px;background:#f8fafc;border:1px solid #e2e8f0;border-radius:8px;"><strong>Cell Voltage:</strong><br>${esc(c.nominalCellV)}</div>
          <div style="padding:12px;background:#f8fafc;border:1px solid #e2e8f0;border-radius:8px;"><strong>Energy Density:</strong><br>${esc(c.energyDensity)}</div>
          <div style="padding:12px;background:#f8fafc;border:1px solid #e2e8f0;border-radius:8px;"><strong>Cycle Life:</strong><br>${esc(c.cycleLife)}</div>
        </div>
        <div style="padding:12px 14px;background:#fef2f2;border-left:4px solid #ef4444;border-radius:8px;font-size:13.5px;">
          <strong>Charger Cutoff Warning:</strong> A 72 V NMC pack (20S) stops at 84.0 V, whereas a 72 V class LFP pack (24S) stops at 87.6 V. Mixing chargers risks overcharge or imbalance.
        </div>
      `;
      body.querySelectorAll('.js-ba-chem').forEach(b => b.addEventListener('click', () => { chemIdx = Number(b.dataset.cidx); render(); }));
    } else if (activeTab === 'pack') {
      body.innerHTML = `
        <h3 style="margin:0 0 10px;">Interactive Series (S) × Parallel (P) Pack Configurator</h3>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:12px;margin-bottom:16px;">
          <label style="font-size:13px;font-weight:600;">Chemistry<select class="js-sp-chem" style="width:100%;height:36px;margin-top:4px;"><option value="lfp">LFP (3.2 V / 3.65 V)</option><option value="nmc">NMC (3.65 V / 4.20 V)</option></select></label>
          <label style="font-size:13px;font-weight:600;">Cell Ah<input type="number" class="js-sp-ah" value="32" min="2" max="300" style="width:100%;height:36px;margin-top:4px;" /></label>
          <label style="font-size:13px;font-weight:600;">Series (S)<input type="number" class="js-sp-s" value="24" min="1" max="32" style="width:100%;height:36px;margin-top:4px;" /></label>
          <label style="font-size:13px;font-weight:600;">Parallel (P)<input type="number" class="js-sp-p" value="1" min="1" max="12" style="width:100%;height:36px;margin-top:4px;" /></label>
        </div>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:12px;" class="js-sp-out"></div>
      `;
      const updateSP = () => {
        const isLfp = body.querySelector('.js-sp-chem').value === 'lfp';
        const ah = Math.max(1, Number(body.querySelector('.js-sp-ah').value) || 1);
        const s = Math.max(1, Number(body.querySelector('.js-sp-s').value) || 1);
        const p = Math.max(1, Number(body.querySelector('.js-sp-p').value) || 1);
        const vNom = (isLfp ? 3.2 : 3.65) * s;
        const vMax = (isLfp ? 3.65 : 4.20) * s;
        const packAh = ah * p;
        const kwh = (vNom * packAh) / 1000;
        body.querySelector('.js-sp-out').innerHTML = `
          <div style="padding:12px;background:#f8fafc;border:1px solid #e2e8f0;border-radius:8px;"><strong>Layout:</strong><br><span class="mono">${s}S${p}P (${s * p} cells)</span></div>
          <div style="padding:12px;background:#f8fafc;border:1px solid #e2e8f0;border-radius:8px;"><strong>Nominal Voltage:</strong><br><span class="mono">${vNom.toFixed(1)} V</span></div>
          <div style="padding:12px;background:#f8fafc;border:1px solid #e2e8f0;border-radius:8px;"><strong>Max Cutoff:</strong><br><span class="mono">${vMax.toFixed(1)} V</span></div>
          <div style="padding:12px;background:#f8fafc;border:1px solid #e2e8f0;border-radius:8px;"><strong>Total Energy:</strong><br><span class="mono">${packAh} Ah (${kwh.toFixed(2)} kWh)</span></div>
        `;
      };
      body.querySelectorAll('input, select').forEach(inp => inp.addEventListener('input', updateSP));
      updateSP();
    } else {
      body.innerHTML = `
        <h3 style="margin:0 0 12px;">Battery Management System (BMS) Protections</h3>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:12px;">
          ${BATTERY_ACADEMY_DATA.bmsProtections.map(b => `
            <div style="padding:14px;background:#f8fafc;border:1px solid #e2e8f0;border-radius:8px;">
              <strong style="display:block;margin-bottom:4px;">${esc(b.name)}</strong>
              <span style="font-size:13px;color:#334155;">${esc(b.detail)}</span>
            </div>
          `).join('')}
        </div>
      `;
    }

    stageEl.querySelectorAll('.js-ba-tab').forEach(btn => {
      btn.addEventListener('click', () => {
        activeTab = btn.dataset.tab;
        render();
      });
    });
  }

  render();
  return { dispose() {} };
}

/* ==========================================================================
   7. CONCEPT EXPLORER FALLBACK LAB (For Remaining Catalogue Topics)
   ========================================================================== */
export function mountConceptExplorerLab(stageEl, topic) {
  let stepFocus = 0;
  const phases = [
    { label: 'Input / Cause', detail: `Identify the physical or logical starting conditions behind ${topic.title}.` },
    { label: 'Core Mechanism', detail: topic.summary },
    { label: 'Measured Output', detail: `Observe how changing scale, rate, or boundaries alters ${topic.title}.` }
  ];

  function render() {
    stageEl.innerHTML = `
      <div class="nx-lab-stage">
        <div class="nx-lab-topbar">
          <strong>Interactive Concept Explorer · ${esc(topic.title)}</strong>
          <span class="nx-tag">${esc(topic.difficulty)} · ${topic.durationMin} min</span>
        </div>
        <div style="padding:22px 24px;">
          <div style="display:flex;gap:10px;flex-wrap:wrap;margin-bottom:16px;">
            ${phases.map((p, idx) => `
              <button type="button" class="nx-btn nx-btn-sm ${idx === stepFocus ? 'nx-btn-primary' : 'nx-btn-outline-dark'} js-ce-btn" data-idx="${idx}">
                ${idx + 1}. ${p.label}
              </button>
            `).join('')}
          </div>
          <div style="padding:18px;border-radius:10px;background:#0c1322;border:1px solid rgba(6,182,212,0.35);">
            <strong style="display:block;color:#67e8f9;margin-bottom:6px;">${phases[stepFocus].label}</strong>
            <p style="margin:0;color:#e2e8f0;font-size:14.5px;">${esc(phases[stepFocus].detail)}</p>
          </div>
        </div>
      </div>
    `;
    stageEl.querySelectorAll('.js-ce-btn').forEach(b => {
      b.addEventListener('click', () => {
        stepFocus = Number(b.dataset.idx);
        render();
      });
    });
  }
  render();
  return { dispose() {} };
}
