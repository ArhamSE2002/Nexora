// Nexora Physics & Chemistry Multi-Animation Library
// Combines Three.js 3D labs and 2D Canvas/SVG animations.
// Every animation has a clear heading, visible part labels, and interactive hover/focus inspection.

import { createThreeScene } from '../three/scene-manager.js';
import { buildLabChrome, attach3DPartInspector } from '../three/lecture-scenes.js';
import { PHYSICS_DOMAIN_ANIMATIONS } from './physics-domain-animations.js';
import { CHEMISTRY_DOMAIN_ANIMATIONS } from './chemistry-domain-animations.js';

function esc(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/* Shared 2D Canvas/SVG Chrome with Heading, Labeled Part Pills & Hover Tooltip */
export function create2DAnimStage(container, { title, badge, subtitle, controlsHtml, telemetryHtml, parts }) {
  container.innerHTML = `
    <div class="nx-lab-stage">
      <div class="nx-lab-topbar">
        <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
          <span class="nx-tag">${esc(badge)}</span>
          <strong style="font-size:14.5px;">${esc(title)}</strong>
          ${subtitle ? `<span style="font-size:12px;color:var(--text-light-muted);">${esc(subtitle)}</span>` : ''}
        </div>
        <div style="display:flex;gap:8px;">
          <button type="button" class="nx-btn nx-btn-sm nx-btn-outline-dark js-2d-pause">Pause</button>
          <button type="button" class="nx-btn nx-btn-sm nx-btn-outline-dark js-2d-reset">Reset</button>
        </div>
      </div>
      <div class="nx-2d-stage-box js-2d-box">
        <canvas class="js-2d-canvas"></canvas>
        <div class="nx-3d-tooltip js-2d-tip" hidden></div>
      </div>
      <div class="nx-anim-labels-bar">
        <div class="nx-anim-pills js-2d-pills">
          ${parts.map((p, i) => `<button type="button" class="nx-part-pill" data-idx="${i}">${esc(p.label)}</button>`).join('')}
        </div>
        <div class="nx-anim-hover-readout js-2d-readout" aria-live="polite">
          Hover any labeled diagram region or pill to inspect how it works.
        </div>
      </div>
      ${controlsHtml ? `<div class="nx-lab-controls">${controlsHtml}</div>` : ''}
      ${telemetryHtml ? `<div class="nx-telemetry-bar">${telemetryHtml}</div>` : ''}
    </div>
  `;

  const box = container.querySelector('.js-2d-box');
  const canvas = container.querySelector('.js-2d-canvas');
  const tip = container.querySelector('.js-2d-tip');
  const readout = container.querySelector('.js-2d-readout');
  const pillBtns = Array.from(container.querySelectorAll('.nx-part-pill'));
  const pauseBtn = container.querySelector('.js-2d-pause');
  const resetBtn = container.querySelector('.js-2d-reset');
  const ctx = canvas.getContext('2d');

  let hoveredIdx = -1;
  let paused = false;
  let disposed = false;
  let rafId = null;

  function resize() {
    const w = Math.max(box.clientWidth, 300);
    const h = 290;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    canvas.style.width = `${w}px`;
    canvas.style.height = `${h}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resize();
  window.addEventListener('resize', resize);

  function setHover(idx, clientX = null, clientY = null) {
    hoveredIdx = idx;
    pillBtns.forEach((b, i) => b.classList.toggle('active', i === idx));
    if (idx >= 0 && parts[idx]) {
      const p = parts[idx];
      readout.innerHTML = `<strong>${esc(p.label)}:</strong> ${esc(p.detail)}`;
      if (clientX !== null && clientY !== null) {
        const rect = box.getBoundingClientRect();
        tip.innerHTML = `<strong>${esc(p.label)}</strong> · ${esc(p.detail)}`;
        tip.style.left = `${Math.max(90, Math.min(rect.width - 90, clientX - rect.left))}px`;
        tip.style.top = `${Math.max(46, clientY - rect.top)}px`;
        tip.hidden = false;
      } else {
        tip.hidden = true;
      }
    } else {
      readout.textContent = 'Hover any labeled diagram region or pill to inspect how it works.';
      tip.hidden = true;
    }
  }

  let hitZones = [];
  function setHitZones(zones) {
    hitZones = zones;
  }

  function onPointerMove(ev) {
    const rect = canvas.getBoundingClientRect();
    const x = ev.clientX - rect.left;
    const y = ev.clientY - rect.top;
    let found = -1;
    for (let i = hitZones.length - 1; i >= 0; i--) {
      const z = hitZones[i];
      if (x >= z.x && x <= z.x + z.w && y >= z.y && y <= z.y + z.h) {
        found = z.idx;
        break;
      }
    }
    canvas.style.cursor = found >= 0 ? 'help' : '';
    setHover(found, ev.clientX, ev.clientY);
  }

  canvas.addEventListener('pointermove', onPointerMove);
  canvas.addEventListener('pointerleave', () => {
    canvas.style.cursor = '';
    setHover(-1);
  });

  pillBtns.forEach(btn => {
    const idx = Number(btn.dataset.idx);
    btn.addEventListener('mouseenter', () => setHover(idx));
    btn.addEventListener('focus', () => setHover(idx));
    btn.addEventListener('mouseleave', () => setHover(-1));
    btn.addEventListener('blur', () => setHover(-1));
  });

  function drawCallout(x, y, text, active = false) {
    ctx.save();
    ctx.font = '600 11px "IBM Plex Mono", monospace';
    const padX = 8;
    const w = ctx.measureText(text).width + padX * 2;
    ctx.fillStyle = active ? 'rgba(245, 158, 11, 0.94)' : 'rgba(17, 18, 22, 0.88)';
    ctx.strokeStyle = active ? '#fde68a' : 'rgba(245, 242, 235, 0.25)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.roundRect(x - w / 2, y - 11, w, 22, 6);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = active ? '#181002' : '#f5f2eb';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, x, y);
    ctx.restore();
  }

  return {
    container,
    canvas,
    ctx,
    pauseBtn,
    resetBtn,
    setHitZones,
    drawCallout,
    getHoveredIdx: () => hoveredIdx,
    isPaused: () => paused,
    setPaused(val) {
      paused = val;
      pauseBtn.textContent = paused ? 'Resume' : 'Pause';
    },
    startLoop(renderFn, onResetFn) {
      let last = performance.now();
      const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      pauseBtn.addEventListener('click', () => {
        paused = !paused;
        pauseBtn.textContent = paused ? 'Resume' : 'Pause';
      });
      resetBtn.addEventListener('click', () => {
        if (onResetFn) onResetFn();
      });
      const step = now => {
        if (disposed) return;
        const dt = paused || prefersReduced ? 0 : Math.min((now - last) / 1000, 0.05);
        last = now;
        const w = box.clientWidth || 640;
        const h = 290;
        renderFn({ ctx, w, h, dt, elapsed: now / 1000, hoveredIdx });
        rafId = requestAnimationFrame(step);
      };
      rafId = requestAnimationFrame(step);
    },
    dispose() {
      disposed = true;
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    }
  };
}

/* ==========================================================================
   3D ANIMATION 1: Pendulum & Energy Conservation (PE <-> KE Columns)
   ========================================================================== */
function mount3DPendulumEnergy(stageEl) {
  const ui = buildLabChrome(
    stageEl,
    '3D Pendulum & Energy Conservation',
    '3D Physics Lab',
    `
      <div class="nx-control-field">
        <label>Gravity (g) <span class="mono js-pe-gval">9.8 m/s²</span></label>
        <input type="range" class="js-pe-g" min="1.6" max="20" step="0.2" value="9.8" />
      </div>
      <div class="nx-control-field">
        <label>Pendulum Length (L) <span class="mono js-pe-lval">2.4 m</span></label>
        <input type="range" class="js-pe-l" min="1.2" max="3.4" step="0.1" value="2.4" />
      </div>
    `,
    `
      <div class="nx-telemetry-item"><span>Potential Energy (PE)</span><strong class="js-pe-out">0.0 J</strong></div>
      <div class="nx-telemetry-item"><span>Kinetic Energy (KE)</span><strong class="js-ke-out">0.0 J</strong></div>
      <div class="nx-telemetry-item"><span>Total Mechanical (E)</span><strong class="js-etot-out">0.0 J</strong></div>
    `,
    'Potential and kinetic energy exchange continuously while total energy stays constant'
  );

  let g = 9.8;
  let length = 2.4;
  let theta = 0.68;
  let omega = 0;

  const ctrl = createThreeScene(
    ui.canvasWrap,
    ({ THREE, scene, camera, renderer }) => {
      scene.add(new THREE.AmbientLight(0xffffff, 0.72));
      const sun = new THREE.DirectionalLight(0xffffff, 2.0);
      sun.position.set(5, 8, 6);
      scene.add(sun);

      const frameGroup = new THREE.Group();
      scene.add(frameGroup);

      const crossbar = new THREE.Mesh(
        new THREE.BoxGeometry(3.2, 0.16, 0.2),
        new THREE.MeshStandardMaterial({ color: 0x52525b, metalness: 0.7, roughness: 0.3 })
      );
      crossbar.position.set(0, 2.6, 0);
      const pivotCap = new THREE.Mesh(
        new THREE.SphereGeometry(0.14, 16, 16),
        new THREE.MeshStandardMaterial({ color: 0xf59e0b, metalness: 0.8, roughness: 0.2 })
      );
      pivotCap.position.set(0, 2.55, 0);
      frameGroup.add(crossbar, pivotCap);

      const pivot = new THREE.Group();
      pivot.position.set(0, 2.55, 0);
      scene.add(pivot);

      const rod = new THREE.Mesh(
        new THREE.CylinderGeometry(0.035, 0.035, 1, 12),
        new THREE.MeshStandardMaterial({ color: 0xa1a1aa, metalness: 0.7 })
      );
      const bob = new THREE.Mesh(
        new THREE.SphereGeometry(0.32, 24, 24),
        new THREE.MeshStandardMaterial({ color: 0x3b82f6, emissive: 0x1d4ed8, emissiveIntensity: 0.3, roughness: 0.25 })
      );
      pivot.add(rod, bob);

      // Live 3D Energy Bar Columns (PE amber, KE emerald)
      const peCol = new THREE.Mesh(
        new THREE.BoxGeometry(0.55, 1, 0.55),
        new THREE.MeshStandardMaterial({ color: 0xf59e0b, emissive: 0xb45309, emissiveIntensity: 0.35 })
      );
      peCol.position.set(-3.1, 0, 0);
      const keCol = new THREE.Mesh(
        new THREE.BoxGeometry(0.55, 1, 0.55),
        new THREE.MeshStandardMaterial({ color: 0x10b981, emissive: 0x047857, emissiveIntensity: 0.35 })
      );
      keCol.position.set(3.1, 0, 0);
      const floor = new THREE.GridHelper(12, 12, 0x27272a, 0x18181b);
      floor.position.y = -1.6;
      scene.add(peCol, keCol, floor);

      const detach = attach3DPartInspector({
        THREE, camera, renderer, ui,
        parts: [
          { label: 'Pivot Anchor', mesh: pivotCap, detail: 'Fixed frictionless hinge constraining the bob along a circular arc.' },
          { label: 'Pendulum Rod (L)', mesh: rod, detail: 'Rigid tension member; period T = 2π√(L/g) grows with length L.' },
          { label: 'Oscillating Bob (m)', mesh: bob, detail: 'Moves fastest at the bottom (max KE) and pauses at turning points (max PE).' },
          { label: 'Potential Energy Column', mesh: peCol, detail: 'Gravitational PE = m·g·h peaks at the highest swing points.' },
          { label: 'Kinetic Energy Column', mesh: keCol, detail: 'Kinetic energy KE = ½m·v² peaks at the lowest vertical center.' }
        ]
      });

      return {
        onFrame(delta) {
          if (delta > 0) {
            const subSteps = 4;
            const dt = delta / subSteps;
            for (let i = 0; i < subSteps; i++) {
              const alpha = -(g / length) * Math.sin(theta);
              omega += alpha * dt;
              theta += omega * dt;
            }
          }
          rod.scale.y = length;
          rod.position.y = -length / 2;
          bob.position.y = -length;
          pivot.rotation.z = theta;

          const mass = 2.0;
          const h = length * (1 - Math.cos(theta));
          const v = Math.abs(omega * length);
          const pe = mass * g * h;
          const ke = 0.5 * mass * v * v;
          const tot = pe + ke;

          const peH = Math.max(0.08, pe * 0.12);
          const keH = Math.max(0.08, ke * 0.12);
          peCol.scale.y = peH;
          peCol.position.y = -1.6 + peH / 2;
          keCol.scale.y = keH;
          keCol.position.y = -1.6 + keH / 2;

          stageEl.querySelector('.js-pe-out').textContent = `${pe.toFixed(1)} J`;
          stageEl.querySelector('.js-ke-out').textContent = `${ke.toFixed(1)} J`;
          stageEl.querySelector('.js-etot-out').textContent = `${tot.toFixed(1)} J`;
        },
        onReset() {
          theta = 0.68;
          omega = 0;
        },
        onDispose: detach
      };
    },
    { cameraPosition: [0, 1.4, 7.6], target: [0, 0.4, 0], background: 0x09090b }
  );

  stageEl.querySelector('.js-pe-g').addEventListener('input', e => {
    g = Number(e.target.value);
    stageEl.querySelector('.js-pe-gval').textContent = `${g.toFixed(1)} m/s²`;
  });
  stageEl.querySelector('.js-pe-l').addEventListener('input', e => {
    length = Number(e.target.value);
    stageEl.querySelector('.js-pe-lval').textContent = `${length.toFixed(1)} m`;
  });
  ui.pauseBtn.addEventListener('click', () => { ui.pauseBtn.textContent = ctrl.togglePause() ? 'Resume' : 'Pause'; });
  ui.resetBtn.addEventListener('click', () => ctrl.reset());
  return ctrl;
}

/* ==========================================================================
   3D ANIMATION 2: 3D Wave Lattice & Snell Refraction Bench
   ========================================================================== */
function mount3DWaveOptics(stageEl) {
  const ui = buildLabChrome(
    stageEl,
    '3D Transverse Wave Lattice & Refraction',
    '3D Waves & Optics',
    `
      <div class="nx-control-field">
        <label>Wave Frequency (f) <span class="mono js-wo-fval">1.6 Hz</span></label>
        <input type="range" class="js-wo-f" min="0.5" max="3.5" step="0.1" value="1.6" />
      </div>
      <div class="nx-control-field">
        <label>Amplitude (A) <span class="mono js-wo-aval">0.65 m</span></label>
        <input type="range" class="js-wo-a" min="0.15" max="1.1" step="0.05" value="0.65" />
      </div>
    `,
    `
      <div class="nx-telemetry-item"><span>Wavelength (λ)</span><strong class="js-wo-lam">2.40 m</strong></div>
      <div class="nx-telemetry-item"><span>Wave Speed (v = fλ)</span><strong class="js-wo-spd">3.84 m/s</strong></div>
      <div class="nx-telemetry-item"><span>Period (T = 1/f)</span><strong class="js-wo-per">0.63 s</strong></div>
    `,
    'Particles oscillate vertically while energy propagates horizontally across space'
  );

  let freq = 1.6;
  let amp = 0.65;

  const ctrl = createThreeScene(
    ui.canvasWrap,
    ({ THREE, scene, camera, renderer }) => {
      scene.add(new THREE.AmbientLight(0xffffff, 0.7));
      const dir = new THREE.DirectionalLight(0xffffff, 2.0);
      dir.position.set(4, 7, 5);
      scene.add(dir);

      const cols = 26, rows = 10;
      const count = cols * rows;
      const sphereGeo = new THREE.SphereGeometry(0.11, 12, 12);
      const nodeMesh = new THREE.InstancedMesh(
        sphereGeo,
        new THREE.MeshStandardMaterial({ color: 0xf59e0b, emissive: 0x92400e, emissiveIntensity: 0.35, roughness: 0.25 }),
        count
      );
      scene.add(nodeMesh);

      const refPlane = new THREE.Mesh(
        new THREE.PlaneGeometry(9.6, 3.6),
        new THREE.MeshBasicMaterial({ color: 0x3b82f6, transparent: true, opacity: 0.14, side: THREE.DoubleSide })
      );
      refPlane.rotation.x = Math.PI / 2;
      scene.add(refPlane);

      const dummy = new THREE.Object3D();
      const detach = attach3DPartInspector({
        THREE, camera, renderer, ui,
        parts: [
          { label: 'Oscillating Wave Lattice', mesh: nodeMesh, detail: 'Individual medium particles move up and down only; the wave crest moves across.' },
          { label: 'Equilibrium Plane (y = 0)', mesh: refPlane, detail: 'Zero-displacement reference plane where nodes cross between crests and troughs.' }
        ]
      });

      return {
        onFrame(delta, elapsed) {
          const k = 1.35;
          const w = freq * Math.PI * 1.4;
          let idx = 0;
          for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
              const x = (c - (cols - 1) / 2) * 0.36;
              const z = (r - (rows - 1) / 2) * 0.34;
              const y = Math.sin(k * x - w * elapsed) * amp;
              dummy.position.set(x, y, z);
              dummy.updateMatrix();
              nodeMesh.setMatrixAt(idx++, dummy.matrix);
            }
          }
          nodeMesh.instanceMatrix.needsUpdate = true;

          const lam = (2 * Math.PI) / (k * 2.0);
          stageEl.querySelector('.js-wo-lam').textContent = `${lam.toFixed(2)} m`;
          stageEl.querySelector('.js-wo-spd').textContent = `${(freq * lam).toFixed(2)} m/s`;
          stageEl.querySelector('.js-wo-per').textContent = `${(1 / freq).toFixed(2)} s`;
        },
        onDispose: detach
      };
    },
    { cameraPosition: [0, 3.4, 7.2], target: [0, 0, 0], background: 0x09090b }
  );

  stageEl.querySelector('.js-wo-f').addEventListener('input', e => {
    freq = Number(e.target.value);
    stageEl.querySelector('.js-wo-fval').textContent = `${freq.toFixed(1)} Hz`;
  });
  stageEl.querySelector('.js-wo-a').addEventListener('input', e => {
    amp = Number(e.target.value);
    stageEl.querySelector('.js-wo-aval').textContent = `${amp.toFixed(2)} m`;
  });
  ui.pauseBtn.addEventListener('click', () => { ui.pauseBtn.textContent = ctrl.togglePause() ? 'Resume' : 'Pause'; });
  ui.resetBtn.addEventListener('click', () => ctrl.reset());
  return ctrl;
}

/* ==========================================================================
   3D ANIMATION 3: Faraday Electromagnetic Induction Coil
   ========================================================================== */
function mount3DEMInduction(stageEl) {
  const ui = buildLabChrome(
    stageEl,
    '3D Faraday Electromagnetic Induction',
    '3D Electromagnetism',
    `
      <div class="nx-control-field">
        <label>Magnet Oscillation Rate <span class="mono js-em-rval">1.4×</span></label>
        <input type="range" class="js-em-r" min="0.2" max="2.8" step="0.1" value="1.4" />
      </div>
    `,
    `
      <div class="nx-telemetry-item"><span>Flux Change (dΦ/dt)</span><strong class="js-em-flux">0.0 Wb/s</strong></div>
      <div class="nx-telemetry-item"><span>Induced EMF (ε)</span><strong class="js-em-emf">0.0 V</strong></div>
      <div class="nx-telemetry-item"><span>Polarity</span><strong class="js-em-pol">Forward</strong></div>
    `,
    'Changing magnetic flux inside a copper solenoid induces voltage even with zero battery'
  );

  let rate = 1.4;
  let phase = 0;

  const ctrl = createThreeScene(
    ui.canvasWrap,
    ({ THREE, scene, camera, renderer }) => {
      scene.add(new THREE.AmbientLight(0xffffff, 0.72));
      const sun = new THREE.DirectionalLight(0xffffff, 2.0);
      sun.position.set(5, 7, 6);
      scene.add(sun);

      const coilGroup = new THREE.Group();
      const coilMeshes = [];
      const coilMat = new THREE.MeshStandardMaterial({ color: 0xd97706, emissive: 0x92400e, emissiveIntensity: 0.25, metalness: 0.85, roughness: 0.22 });
      for (let i = -4; i <= 4; i++) {
        const ring = new THREE.Mesh(new THREE.TorusGeometry(1.15, 0.08, 14, 52), coilMat);
        ring.rotation.y = Math.PI / 2;
        ring.position.x = i * 0.3;
        coilGroup.add(ring);
        coilMeshes.push(ring);
      }
      scene.add(coilGroup);

      // Bar magnet (North red, South blue)
      const magnetGroup = new THREE.Group();
      const north = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.6, 0.6), new THREE.MeshStandardMaterial({ color: 0xef4444, roughness: 0.35 }));
      north.position.x = 0.6;
      const south = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.6, 0.6), new THREE.MeshStandardMaterial({ color: 0x3b82f6, roughness: 0.35 }));
      south.position.x = -0.6;
      magnetGroup.add(north, south);
      scene.add(magnetGroup);

      // Flux halo + indicator bulb
      const bulbMat = new THREE.MeshStandardMaterial({ color: 0xfef08a, emissive: 0xf59e0b, emissiveIntensity: 0.2 });
      const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.4, 20, 20), bulbMat);
      bulb.position.set(0, 2.1, 0);
      scene.add(bulb);

      const detach = attach3DPartInspector({
        THREE, camera, renderer, ui,
        parts: [
          { label: 'Moving Bar Magnet (N / S)', meshes: [north, south], detail: 'Only motion changing magnetic flux through the coil produces voltage; a stationary magnet induces 0 V.' },
          { label: 'Copper Solenoid Coil (N turns)', meshes: coilMeshes, detail: 'More turns multiply induced EMF according to Faraday Law: ε = -N · dΦ/dt.' },
          { label: 'Induced Output Bulb', mesh: bulb, detail: 'Lights brightest when the magnet passes fastest through the center of the coil.' }
        ]
      });

      return {
        onFrame(delta) {
          phase += delta * rate * 2.2;
          const x = Math.sin(phase) * 2.4;
          const v = Math.cos(phase) * rate * 2.4;
          magnetGroup.position.x = x;

          const overlap = Math.exp(-(x * x) / 2.2);
          const emf = Math.abs(v * overlap * 3.2);
          bulbMat.emissiveIntensity = Math.min(2.2, emf * 0.45);
          coilMat.emissiveIntensity = 0.2 + Math.min(0.9, emf * 0.16);

          stageEl.querySelector('.js-em-flux').textContent = `${(v * overlap).toFixed(2)} Wb/s`;
          stageEl.querySelector('.js-em-emf').textContent = `${emf.toFixed(2)} V`;
          stageEl.querySelector('.js-em-pol').textContent = v >= 0 ? 'Forward (+)' : 'Reversed (−)';
        },
        onReset() {
          phase = 0;
        },
        onDispose: detach
      };
    },
    { cameraPosition: [0, 2.4, 7.6], target: [0, 0.3, 0], background: 0x09090b }
  );

  stageEl.querySelector('.js-em-r').addEventListener('input', e => {
    rate = Number(e.target.value);
    stageEl.querySelector('.js-em-rval').textContent = `${rate.toFixed(1)}×`;
  });
  ui.pauseBtn.addEventListener('click', () => { ui.pauseBtn.textContent = ctrl.togglePause() ? 'Resume' : 'Pause'; });
  ui.resetBtn.addEventListener('click', () => ctrl.reset());
  return ctrl;
}

/* ==========================================================================
   2D ANIMATIONS (Labeled, Interactive, Hover-Inspectable)
   ========================================================================== */

function mount2DFreeBody(container) {
  let force = 35;
  let mu = 0.2;
  let vel = 0;
  let pos = 70;
  const history = [];

  const stage = create2DAnimStage(container, {
    title: '2D Free-Body Force Diagram & Velocity Graph',
    badge: '2D Mechanics',
    subtitle: 'Compare opposing horizontal forces and live acceleration slope',
    controlsHtml: `
      <div class="nx-control-field">
        <label>Push Force (F) <span class="mono js-fb-fval">35 N</span></label>
        <input type="range" class="js-fb-f" min="0" max="80" value="35" />
      </div>
      <div class="nx-control-field">
        <label>Friction (μ) <span class="mono js-fb-mval">0.20</span></label>
        <input type="range" class="js-fb-m" min="0" max="0.6" step="0.05" value="0.20" />
      </div>
    `,
    telemetryHtml: `
      <div class="nx-telemetry-item"><span>Net Horizontal Force</span><strong class="js-fb-net">25.2 N</strong></div>
      <div class="nx-telemetry-item"><span>Acceleration</span><strong class="js-fb-acc">5.04 m/s²</strong></div>
      <div class="nx-telemetry-item"><span>Instantaneous Speed</span><strong class="js-fb-vel">0.0 m/s</strong></div>
    `,
    parts: [
      { label: 'Applied Push (F)', detail: 'Forward force in Newtons acting right along the surface.' },
      { label: 'Kinetic Friction (f_k)', detail: 'Surface contact resistance opposing motion: f_k = μ · N.' },
      { label: 'Normal (N) & Weight (mg)', detail: 'Balanced vertical forces on a horizontal plane (N = m·g).' },
      { label: 'Velocity-Time Trace', detail: 'Slope of v(t) equals acceleration a = F_net / m.' }
    ]
  });

  stage.container.querySelector('.js-fb-f').addEventListener('input', e => {
    force = Number(e.target.value);
    stage.container.querySelector('.js-fb-fval').textContent = `${force} N`;
  });
  stage.container.querySelector('.js-fb-m').addEventListener('input', e => {
    mu = Number(e.target.value);
    stage.container.querySelector('.js-fb-mval').textContent = mu.toFixed(2);
  });

  stage.startLoop(({ ctx, w, h, dt, hoveredIdx }) => {
    const mass = 5;
    const fFric = mu * mass * 9.81;
    const fNet = force > fFric || vel > 0.05 ? force - fFric : 0;
    const acc = fNet / mass;
    if (dt > 0) {
      vel = Math.max(0, Math.min(28, vel + acc * dt));
      pos += vel * dt * 16;
      if (pos > w * 0.52) {
        pos = 65;
        vel = 0;
      }
      history.push(vel);
      if (history.length > 90) history.shift();
    }

    ctx.clearRect(0, 0, w, h);
    const splitX = w * 0.58;

    // Left panel: Free-body track
    ctx.fillStyle = '#0c0d12';
    ctx.fillRect(0, 0, splitX - 10, h);
    ctx.strokeStyle = '#3f3f46';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(20, 195);
    ctx.lineTo(splitX - 24, 195);
    ctx.stroke();

    const bx = Math.min(splitX - 95, pos);
    const by = 145;
    ctx.fillStyle = '#3b82f6';
    ctx.fillRect(bx, by, 54, 48);
    ctx.fillStyle = '#ffffff';
    ctx.font = '700 12px "IBM Plex Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText('5 kg', bx + 27, by + 28);

    // Vectors
    const drawVec = (x1, y1, x2, y2, color) => {
      ctx.strokeStyle = color;
      ctx.fillStyle = color;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
      const ang = Math.atan2(y2 - y1, x2 - x1);
      ctx.beginPath();
      ctx.moveTo(x2, y2);
      ctx.lineTo(x2 - 9 * Math.cos(ang - 0.45), y2 - 9 * Math.sin(ang - 0.45));
      ctx.lineTo(x2 - 9 * Math.cos(ang + 0.45), y2 - 9 * Math.sin(ang + 0.45));
      ctx.closePath();
      ctx.fill();
    };

    const pushLen = Math.max(18, force * 1.1);
    const fricLen = Math.max(14, fFric * 1.1);
    drawVec(bx + 54, by + 24, bx + 54 + pushLen, by + 24, '#f59e0b');
    drawVec(bx, by + 38, bx - fricLen, by + 38, '#ef4444');
    drawVec(bx + 27, by, bx + 27, by - 46, '#10b981');
    drawVec(bx + 27, by + 48, bx + 27, by + 92, '#a1a1aa');

    stage.drawCallout(bx + 54 + pushLen / 2, by + 6, `F=${force}N`, hoveredIdx === 0);
    stage.drawCallout(Math.max(46, bx - fricLen / 2), by + 54, `f=${fFric.toFixed(0)}N`, hoveredIdx === 1);
    stage.drawCallout(bx + 27, by - 58, 'N=49N', hoveredIdx === 2);

    // Right panel: Live v(t) graph
    ctx.fillStyle = '#0e1017';
    ctx.fillRect(splitX, 0, w - splitX, h);
    ctx.strokeStyle = 'rgba(245,242,235,0.16)';
    ctx.strokeRect(splitX + 18, 36, w - splitX - 36, h - 70);
    ctx.fillStyle = '#fbbf24';
    ctx.font = '600 11px "IBM Plex Mono", monospace';
    ctx.textAlign = 'left';
    ctx.fillText('v(t) Velocity Graph', splitX + 24, 24);

    if (history.length > 1) {
      ctx.strokeStyle = '#10b981';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      history.forEach((v, i) => {
        const gx = splitX + 22 + (i / 90) * (w - splitX - 44);
        const gy = h - 42 - (v / 28) * (h - 90);
        if (i === 0) ctx.moveTo(gx, gy);
        else ctx.lineTo(gx, gy);
      });
      ctx.stroke();
    }
    stage.drawCallout(splitX + (w - splitX) / 2, h - 18, 'Slope = a', hoveredIdx === 3);

    stage.setHitZones([
      { idx: 0, x: bx + 50, y: by - 6, w: pushLen + 24, h: 40 },
      { idx: 1, x: Math.max(10, bx - fricLen - 20), y: by + 26, w: fricLen + 28, h: 42 },
      { idx: 2, x: bx - 4, y: by - 72, w: 66, h: 170 },
      { idx: 3, x: splitX, y: 0, w: w - splitX, h }
    ]);

    stage.container.querySelector('.js-fb-net').textContent = `${fNet.toFixed(1)} N`;
    stage.container.querySelector('.js-fb-acc').textContent = `${acc.toFixed(2)} m/s²`;
    stage.container.querySelector('.js-fb-vel').textContent = `${vel.toFixed(1)} m/s`;
  }, () => { pos = 70; vel = 0; history.length = 0; });

  return stage;
}

function mount2DCollisionMomentum(container) {
  let m1 = 4, m2 = 4, eRest = 1.0;
  let x1 = 90, x2 = 340, v1 = 6, v2 = -2;

  const stage = create2DAnimStage(container, {
    title: '2D Momentum & Elastic/Inelastic Collision Track',
    badge: '2D Conservation',
    subtitle: 'Total momentum p = m₁v₁ + m₂v₂ stays constant across every collision',
    controlsHtml: `
      <div class="nx-control-field">
        <label>Cart A Mass (m₁) <span class="mono js-cm-m1val">4 kg</span></label>
        <input type="range" class="js-cm-m1" min="1" max="10" value="4" />
      </div>
      <div class="nx-control-field">
        <label>Restitution (Elasticity e) <span class="mono js-cm-eval">1.00</span></label>
        <input type="range" class="js-cm-e" min="0" max="1" step="0.1" value="1.0" />
      </div>
    `,
    telemetryHtml: `
      <div class="nx-telemetry-item"><span>Total Momentum</span><strong class="js-cm-ptot">16.0 kg·m/s</strong></div>
      <div class="nx-telemetry-item"><span>Cart A Velocity</span><strong class="js-cm-v1">6.0 m/s</strong></div>
      <div class="nx-telemetry-item"><span>Cart B Velocity</span><strong class="js-cm-v2">-2.0 m/s</strong></div>
    `,
    parts: [
      { label: 'Cart A (m₁)', detail: 'Carries momentum p₁ = m₁ · v₁ before and after impact.' },
      { label: 'Cart B (m₂ = 4 kg)', detail: 'Receives equal and opposite impulse J = Δp during collision.' },
      { label: 'Center of Mass (CM)', detail: 'Moves at constant velocity regardless of internal collision forces.' }
    ]
  });

  stage.container.querySelector('.js-cm-m1').addEventListener('input', e => {
    m1 = Number(e.target.value);
    stage.container.querySelector('.js-cm-m1val').textContent = `${m1} kg`;
  });
  stage.container.querySelector('.js-cm-e').addEventListener('input', e => {
    eRest = Number(e.target.value);
    stage.container.querySelector('.js-cm-eval').textContent = eRest.toFixed(2);
  });

  stage.startLoop(({ ctx, w, h, dt, hoveredIdx }) => {
    if (dt > 0) {
      x1 += v1 * dt * 28;
      x2 += v2 * dt * 28;
      if (x1 < 35) { x1 = 35; v1 = Math.abs(v1); }
      if (x2 > w - 85) { x2 = w - 85; v2 = -Math.abs(v2); }
      if (x1 + 52 >= x2 && v1 > v2) {
        const u1 = v1, u2 = v2;
        v1 = (m1 * u1 + m2 * u2 + m2 * eRest * (u2 - u1)) / (m1 + m2);
        v2 = (m1 * u1 + m2 * u2 + m1 * eRest * (u1 - u2)) / (m1 + m2);
        x1 = x2 - 52;
      }
    }

    ctx.clearRect(0, 0, w, h);
    ctx.strokeStyle = '#3f3f46';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(24, 196);
    ctx.lineTo(w - 24, 196);
    ctx.stroke();

    ctx.fillStyle = '#f59e0b';
    ctx.fillRect(x1, 146, 52, 48);
    ctx.fillStyle = '#3b82f6';
    ctx.fillRect(x2, 146, 52, 48);

    const cmX = (m1 * (x1 + 26) + m2 * (x2 + 26)) / (m1 + m2);
    ctx.strokeStyle = '#10b981';
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(cmX, 75);
    ctx.lineTo(cmX, 210);
    ctx.stroke();
    ctx.setLineDash([]);

    stage.drawCallout(x1 + 26, 128, `A (${m1}kg)`, hoveredIdx === 0);
    stage.drawCallout(x2 + 26, 128, `B (${m2}kg)`, hoveredIdx === 1);
    stage.drawCallout(cmX, 62, 'Center of Mass', hoveredIdx === 2);

    stage.setHitZones([
      { idx: 0, x: x1 - 10, y: 110, w: 72, h: 90 },
      { idx: 1, x: x2 - 10, y: 110, w: 72, h: 90 },
      { idx: 2, x: cmX - 48, y: 45, w: 96, h: 170 }
    ]);

    const pTot = m1 * v1 + m2 * v2;
    stage.container.querySelector('.js-cm-ptot').textContent = `${pTot.toFixed(1)} kg·m/s`;
    stage.container.querySelector('.js-cm-v1').textContent = `${v1.toFixed(1)} m/s`;
    stage.container.querySelector('.js-cm-v2').textContent = `${v2.toFixed(1)} m/s`;
  }, () => { x1 = 90; x2 = 340; v1 = 6; v2 = -2; });

  return stage;
}

function mount2DWaveInterference(container) {
  let phaseShift = 0;
  let fRatio = 1.0;

  const stage = create2DAnimStage(container, {
    title: '2D Wave Superposition & Constructive/Destructive Interference',
    badge: '2D Wave Lab',
    subtitle: 'Observe two coherent waves adding pointwise into a resultant wave',
    controlsHtml: `
      <div class="nx-control-field">
        <label>Phase Offset (Δφ) <span class="mono js-wi-pval">0° (In Phase)</span></label>
        <input type="range" class="js-wi-p" min="0" max="180" step="15" value="0" />
      </div>
      <div class="nx-control-field">
        <label>Frequency Ratio <span class="mono js-wi-fval">1.0×</span></label>
        <input type="range" class="js-wi-f" min="0.5" max="2.0" step="0.25" value="1.0" />
      </div>
    `,
    telemetryHtml: `
      <div class="nx-telemetry-item"><span>Interference Type</span><strong class="js-wi-type">Constructive</strong></div>
      <div class="nx-telemetry-item"><span>Peak Sum Amplitude</span><strong class="js-wi-amp">2.0 A</strong></div>
    `,
    parts: [
      { label: 'Wave 1 (Amber)', detail: 'Primary coherent oscillation with amplitude A and wavelength λ.' },
      { label: 'Wave 2 (Cobalt)', detail: 'Second wave shifted by phase angle Δφ.' },
      { label: 'Resultant Wave (Emerald)', detail: 'Algebraic sum y = y₁ + y₂; 180° offset cancels to a flat node.' }
    ]
  });

  stage.container.querySelector('.js-wi-p').addEventListener('input', e => {
    phaseShift = Number(e.target.value);
    stage.container.querySelector('.js-wi-pval').textContent = `${phaseShift}°`;
  });
  stage.container.querySelector('.js-wi-f').addEventListener('input', e => {
    fRatio = Number(e.target.value);
    stage.container.querySelector('.js-wi-fval').textContent = `${fRatio.toFixed(2)}×`;
  });

  stage.startLoop(({ ctx, w, h, elapsed, hoveredIdx }) => {
    ctx.clearRect(0, 0, w, h);
    const phi = (phaseShift * Math.PI) / 180;
    const rows = [
      { cy: 62, color: '#f59e0b', fn: x => Math.sin(x * 0.042 - elapsed * 3.5) * 26, label: 'Wave 1', idx: 0 },
      { cy: 142, color: '#60a5fa', fn: x => Math.sin(x * 0.042 * fRatio - elapsed * 3.5 + phi) * 26, label: 'Wave 2', idx: 1 },
      { cy: 230, color: '#10b981', fn: x => (Math.sin(x * 0.042 - elapsed * 3.5) + Math.sin(x * 0.042 * fRatio - elapsed * 3.5 + phi)) * 22, label: 'Sum y₁+y₂', idx: 2 }
    ];

    rows.forEach(r => {
      ctx.strokeStyle = 'rgba(245,242,235,0.12)';
      ctx.beginPath();
      ctx.moveTo(20, r.cy);
      ctx.lineTo(w - 20, r.cy);
      ctx.stroke();

      ctx.strokeStyle = r.color;
      ctx.lineWidth = hoveredIdx === r.idx ? 3.5 : 2.2;
      ctx.beginPath();
      for (let x = 20; x <= w - 20; x += 4) {
        const y = r.cy - r.fn(x);
        if (x === 20) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
      stage.drawCallout(74, r.cy - 22, r.label, hoveredIdx === r.idx);
    });

    stage.setHitZones(rows.map(r => ({ idx: r.idx, x: 16, y: r.cy - 38, w: w - 32, h: 76 })));
    const typeText = phaseShift === 180 && fRatio === 1 ? 'Destructive (Cancel)' : phaseShift === 0 && fRatio === 1 ? 'Constructive (2×)' : 'Mixed Beat';
    const peakAmp = (2 * Math.abs(Math.cos(phi / 2))).toFixed(2);
    stage.container.querySelector('.js-wi-type').textContent = typeText;
    stage.container.querySelector('.js-wi-amp').textContent = `${peakAmp} A`;
  });

  return stage;
}

function mount2DIVPowerCurve(container) {
  let voltage = 12;
  let resistance = 6;
  const electrons = Array.from({ length: 24 }, (_, i) => ({
    x: (i % 6) * 55 + 30,
    y: Math.floor(i / 6) * 44 + 55
  }));

  const stage = create2DAnimStage(container, {
    title: '2D Microscopic Electron Drift & Ohmic I–V Curve',
    badge: '2D Electricity',
    subtitle: 'See how ion lattice collisions create resistance and a linear I–V slope',
    controlsHtml: `
      <div class="nx-control-field">
        <label>Voltage (V) <span class="mono js-iv-vval">12 V</span></label>
        <input type="range" class="js-iv-v" min="2" max="24" step="1" value="12" />
      </div>
      <div class="nx-control-field">
        <label>Resistance (R) <span class="mono js-iv-rval">6 Ω</span></label>
        <input type="range" class="js-iv-r" min="2" max="20" step="1" value="6" />
      </div>
    `,
    telemetryHtml: `
      <div class="nx-telemetry-item"><span>Current (I)</span><strong class="js-iv-i">2.00 A</strong></div>
      <div class="nx-telemetry-item"><span>Power (I²R)</span><strong class="js-iv-p">24.0 W</strong></div>
      <div class="nx-telemetry-item"><span>Conductance (1/R)</span><strong class="js-iv-g">0.17 S</strong></div>
    `,
    parts: [
      { label: 'Metal Ion Lattice', detail: 'Fixed positive metal cores vibrating faster as thermal power I²R increases.' },
      { label: 'Drifting Free Electrons', detail: 'Negatively charged carriers accelerated by electric field V and scattered by ions.' },
      { label: 'Ohmic I–V Characteristic', detail: 'Straight line through the origin; steeper slope means lower resistance.' },
      { label: 'Operating Point (V, I)', detail: 'Live coordinate on the I–V curve matching your current slider values.' }
    ]
  });

  stage.container.querySelector('.js-iv-v').addEventListener('input', e => {
    voltage = Number(e.target.value);
    stage.container.querySelector('.js-iv-vval').textContent = `${voltage} V`;
  });
  stage.container.querySelector('.js-iv-r').addEventListener('input', e => {
    resistance = Number(e.target.value);
    stage.container.querySelector('.js-iv-rval').textContent = `${resistance} Ω`;
  });

  stage.startLoop(({ ctx, w, h, dt, elapsed, hoveredIdx }) => {
    ctx.clearRect(0, 0, w, h);
    const split = w * 0.54;
    const current = voltage / resistance;
    const power = voltage * current;

    // Left: Lattice + drifting electrons
    ctx.fillStyle = '#0c0d12';
    ctx.fillRect(0, 0, split - 10, h);
    const vib = Math.min(4, power / 25);
    for (let r = 0; r < 4; r++) {
      for (let c = 0; c < 6; c++) {
        const ix = 42 + c * ((split - 90) / 5) + Math.sin(elapsed * 18 + c + r) * vib;
        const iy = 62 + r * 54 + Math.cos(elapsed * 16 + r) * vib;
        ctx.fillStyle = hoveredIdx === 0 ? '#f59e0b' : '#b45309';
        ctx.beginPath();
        ctx.arc(ix, iy, 10, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    electrons.forEach(el => {
      if (dt > 0) {
        el.x += current * dt * 26;
        if (el.x > split - 24) el.x = 20;
      }
      ctx.fillStyle = hoveredIdx === 1 ? '#ffffff' : '#60a5fa';
      ctx.beginPath();
      ctx.arc(el.x, el.y, 4.5, 0, Math.PI * 2);
      ctx.fill();
    });

    stage.drawCallout(95, 24, 'Ion Lattice', hoveredIdx === 0);
    stage.drawCallout(split - 95, 24, 'Free Electrons', hoveredIdx === 1);

    // Right: I-V Curve
    ctx.fillStyle = '#0e1017';
    ctx.fillRect(split, 0, w - split, h);
    const gx0 = split + 34, gy0 = h - 38, gw = w - split - 54, gh = h - 74;
    ctx.strokeStyle = 'rgba(245,242,235,0.28)';
    ctx.beginPath();
    ctx.moveTo(gx0, gy0 - gh);
    ctx.lineTo(gx0, gy0);
    ctx.lineTo(gx0 + gw, gy0);
    ctx.stroke();

    const maxI = 12;
    const endI = Math.min(maxI, 24 / resistance);
    const endV = endI * resistance;
    ctx.strokeStyle = '#10b981';
    ctx.lineWidth = hoveredIdx === 2 ? 3.5 : 2.2;
    ctx.beginPath();
    ctx.moveTo(gx0, gy0);
    ctx.lineTo(gx0 + (endV / 24) * gw, gy0 - (endI / maxI) * gh);
    ctx.stroke();

    const px = gx0 + (voltage / 24) * gw;
    const py = gy0 - Math.min(1, current / maxI) * gh;
    ctx.fillStyle = '#fbbf24';
    ctx.beginPath();
    ctx.arc(px, py, hoveredIdx === 3 ? 8 : 6, 0, Math.PI * 2);
    ctx.fill();

    stage.drawCallout(gx0 + gw * 0.5, 22, 'Ohmic I–V Line', hoveredIdx === 2);
    stage.drawCallout(px, Math.max(46, py - 18), `(${voltage}V, ${current.toFixed(1)}A)`, hoveredIdx === 3);

    stage.setHitZones([
      { idx: 0, x: 10, y: 40, w: split * 0.45, h: h - 50 },
      { idx: 1, x: split * 0.46, y: 40, w: split * 0.5, h: h - 50 },
      { idx: 2, x: split, y: 10, w: w - split, h: h - 20 },
      { idx: 3, x: px - 24, y: py - 24, w: 48, h: 48 }
    ]);

    stage.container.querySelector('.js-iv-i').textContent = `${current.toFixed(2)} A`;
    stage.container.querySelector('.js-iv-p').textContent = `${power.toFixed(1)} W`;
    stage.container.querySelector('.js-iv-g').textContent = `${(1 / resistance).toFixed(2)} S`;
  });

  return stage;
}

function mount2DCapacitorField(container) {
  let voltage = 12;
  let gap = 5;
  let chargeFrac = 0.2;
  let charging = true;

  const stage = create2DAnimStage(container, {
    title: '2D Parallel-Plate Electric Field & Capacitor Charge',
    badge: '2D Fields',
    subtitle: 'Inspect uniform electric field vectors E = V/d and stored charge Q = C·V',
    controlsHtml: `
      <div class="nx-control-field">
        <label>Plate Voltage (V) <span class="mono js-cf-vval">12 V</span></label>
        <input type="range" class="js-cf-v" min="2" max="24" value="12" />
      </div>
      <div class="nx-control-field">
        <label>Plate Separation (d) <span class="mono js-cf-dval">5 mm</span></label>
        <input type="range" class="js-cf-d" min="2" max="10" value="5" />
      </div>
    `,
    telemetryHtml: `
      <div class="nx-telemetry-item"><span>Electric Field (E = V/d)</span><strong class="js-cf-e">2.4 kV/m</strong></div>
      <div class="nx-telemetry-item"><span>Relative Capacitance</span><strong class="js-cf-c">1.00 C₀</strong></div>
      <div class="nx-telemetry-item"><span>Charge State</span><strong class="js-cf-q">20%</strong></div>
    `,
    parts: [
      { label: 'Positive Plate (+Q)', detail: 'Holds positive surface charge supplied by battery positive terminal.' },
      { label: 'Electric Field Vectors (E)', detail: 'Uniform field pointing from +Q to -Q; strength E = V / d.' },
      { label: 'Negative Plate (-Q)', detail: 'Accumulates electrons equal in magnitude to +Q on the opposite plate.' }
    ]
  });

  stage.container.querySelector('.js-cf-v').addEventListener('input', e => {
    voltage = Number(e.target.value);
    stage.container.querySelector('.js-cf-vval').textContent = `${voltage} V`;
  });
  stage.container.querySelector('.js-cf-d').addEventListener('input', e => {
    gap = Number(e.target.value);
    stage.container.querySelector('.js-cf-dval').textContent = `${gap} mm`;
  });

  stage.startLoop(({ ctx, w, h, dt, hoveredIdx }) => {
    if (dt > 0) {
      chargeFrac += (charging ? 1 : -1) * dt * 0.25;
      if (chargeFrac >= 1) { chargeFrac = 1; charging = false; }
      if (chargeFrac <= 0.15) { chargeFrac = 0.15; charging = true; }
    }
    ctx.clearRect(0, 0, w, h);

    const cx = w / 2;
    const sepPx = 60 + gap * 16;
    const leftX = cx - sepPx / 2;
    const rightX = cx + sepPx / 2;

    ctx.fillStyle = hoveredIdx === 0 ? '#ef4444' : '#b91c1c';
    ctx.fillRect(leftX - 16, 62, 16, 175);
    ctx.fillStyle = hoveredIdx === 2 ? '#60a5fa' : '#2563eb';
    ctx.fillRect(rightX, 62, 16, 175);

    const lines = Math.max(2, Math.round((voltage / 24) * 7 * chargeFrac));
    ctx.strokeStyle = hoveredIdx === 1 ? '#fde68a' : '#f59e0b';
    ctx.lineWidth = 2;
    for (let i = 0; i < lines; i++) {
      const y = 78 + (i / Math.max(1, lines - 1)) * 142;
      ctx.beginPath();
      ctx.moveTo(leftX + 4, y);
      ctx.lineTo(rightX - 4, y);
      ctx.stroke();
      ctx.fillStyle = '#fbbf24';
      ctx.beginPath();
      ctx.moveTo(rightX - 4, y);
      ctx.lineTo(rightX - 12, y - 4);
      ctx.lineTo(rightX - 12, y + 4);
      ctx.closePath();
      ctx.fill();
    }

    stage.drawCallout(leftX - 10, 42, '+Q Plate', hoveredIdx === 0);
    stage.drawCallout(cx, 150, `E = ${(voltage / gap).toFixed(1)} kV/m`, hoveredIdx === 1);
    stage.drawCallout(rightX + 10, 42, '-Q Plate', hoveredIdx === 2);

    stage.setHitZones([
      { idx: 0, x: leftX - 42, y: 30, w: 60, h: 215 },
      { idx: 1, x: leftX + 18, y: 60, w: sepPx - 36, h: 180 },
      { idx: 2, x: rightX - 18, y: 30, w: 60, h: 215 }
    ]);

    stage.container.querySelector('.js-cf-e').textContent = `${(voltage / gap).toFixed(2)} kV/m`;
    stage.container.querySelector('.js-cf-c').textContent = `${(5 / gap).toFixed(2)} C₀`;
    stage.container.querySelector('.js-cf-q').textContent = `${Math.round(chargeFrac * 100)}%`;
  }, () => { chargeFrac = 0.2; charging = true; });

  return stage;
}

function mount2DBohrEmission(container) {
  let nUpper = 3;
  let photonX = 0;
  let photonActive = false;

  const stage = create2DAnimStage(container, {
    title: '2D Quantized Electron Transitions & Photon Emission',
    badge: '2D Quantum',
    subtitle: 'Electrons jump between discrete energy shells and emit ΔE = h·f photons',
    controlsHtml: `
      <div class="nx-control-field">
        <label>Excited Level (n) <span class="mono js-be-nval">n = 3 → n = 2</span></label>
        <input type="range" class="js-be-n" min="3" max="5" step="1" value="3" />
      </div>
      <div class="nx-control-field">
        <label>Trigger Quantum Drop</label>
        <button type="button" class="nx-btn nx-btn-sm nx-btn-primary js-be-fire">Emit Photon</button>
      </div>
    `,
    telemetryHtml: `
      <div class="nx-telemetry-item"><span>Photon Energy (ΔE)</span><strong class="js-be-e">1.89 eV</strong></div>
      <div class="nx-telemetry-item"><span>Wavelength (λ)</span><strong class="js-be-lam">656 nm (Red)</strong></div>
    `,
    parts: [
      { label: 'Ground & Lower States (n=1, 2)', detail: 'Lowest energy shells nearest the nucleus.' },
      { label: 'Excited Orbital (n=3..5)', detail: 'Higher energy state reached when an electron absorbs energy.' },
      { label: 'Emitted Photon Packet (hf)', detail: 'Light quantum emitted with color determined strictly by ΔE.' }
    ]
  });

  const LINES = {
    3: { eV: '1.89 eV', nm: '656 nm (Red)', color: '#ef4444' },
    4: { eV: '2.55 eV', nm: '486 nm (Cyan)', color: '#38bdf8' },
    5: { eV: '2.86 eV', nm: '434 nm (Violet)', color: '#a855f7' }
  };

  stage.container.querySelector('.js-be-n').addEventListener('input', e => {
    nUpper = Number(e.target.value);
    stage.container.querySelector('.js-be-nval').textContent = `n = ${nUpper} → n = 2`;
  });
  stage.container.querySelector('.js-be-fire').addEventListener('click', () => {
    photonActive = true;
    photonX = 0;
  });

  stage.startLoop(({ ctx, w, h, dt, elapsed, hoveredIdx }) => {
    ctx.clearRect(0, 0, w, h);
    const cx = w * 0.34, cy = h / 2;

    // Nucleus
    ctx.fillStyle = '#f59e0b';
    ctx.beginPath();
    ctx.arc(cx, cy, 10, 0, Math.PI * 2);
    ctx.fill();

    // Shells
    for (let n = 1; n <= 5; n++) {
      const r = 22 + n * 21;
      ctx.strokeStyle = n === nUpper ? '#fbbf24' : n <= 2 ? '#3b82f6' : 'rgba(245,242,235,0.22)';
      ctx.lineWidth = n === nUpper || (hoveredIdx === 0 && n <= 2) ? 2.5 : 1.2;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.stroke();
    }

    const activeN = photonActive ? 2 : nUpper;
    const eR = 22 + activeN * 21;
    const ex = cx + Math.cos(elapsed * 2.5) * eR;
    const ey = cy + Math.sin(elapsed * 2.5) * eR;
    ctx.fillStyle = '#60a5fa';
    ctx.beginPath();
    ctx.arc(ex, ey, 6, 0, Math.PI * 2);
    ctx.fill();

    const spec = LINES[nUpper];
    if (photonActive) {
      if (dt > 0) photonX += dt * 180;
      if (photonX > w * 0.56) photonActive = false;
      ctx.strokeStyle = spec.color;
      ctx.lineWidth = 3;
      ctx.beginPath();
      for (let i = 0; i < 48; i++) {
        const px = cx + 64 + photonX + i * 1.4;
        const py = cy + Math.sin(i * 0.5) * 9;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();
    }

    stage.drawCallout(cx, cy + 72, 'n=1,2 Lower', hoveredIdx === 0);
    stage.drawCallout(cx, cy - (22 + nUpper * 21) - 12, `n=${nUpper} Excited`, hoveredIdx === 1);
    stage.drawCallout(w * 0.74, cy - 34, `Photon ${spec.nm}`, hoveredIdx === 2);

    stage.setHitZones([
      { idx: 0, x: cx - 70, y: cy - 70, w: 140, h: 140 },
      { idx: 1, x: cx - 135, y: 15, w: 270, h: 255 },
      { idx: 2, x: w * 0.56, y: 40, w: w * 0.4, h: 200 }
    ]);

    stage.container.querySelector('.js-be-e').textContent = spec.eV;
    stage.container.querySelector('.js-be-lam').textContent = spec.nm;
  }, () => { photonActive = false; photonX = 0; });

  return stage;
}

function mount2DBondingReactions(container) {
  let mode = 'ionic'; // ionic | covalent | energy
  let useCatalyst = false;

  const stage = create2DAnimStage(container, {
    title: '2D Chemical Bonding & Reaction Activation Energy',
    badge: '2D Chemistry',
    subtitle: 'Switch between electron transfer/sharing and reaction activation barriers',
    controlsHtml: `
      <div class="nx-control-field">
        <label>Diagram Mode</label>
        <select class="js-br-mode">
          <option value="ionic">Ionic Transfer (Na⁺ + Cl⁻)</option>
          <option value="covalent">Covalent Sharing (H₂O)</option>
          <option value="energy">Activation Energy Curve (Eₐ)</option>
        </select>
      </div>
      <div class="nx-control-field">
        <label>Catalyst Path</label>
        <button type="button" class="nx-btn nx-btn-sm nx-btn-outline-dark js-br-cat">Catalyst: OFF</button>
      </div>
    `,
    telemetryHtml: `
      <div class="nx-telemetry-item"><span>Bond / Mechanism</span><strong class="js-br-type">Ionic Electrostatic</strong></div>
      <div class="nx-telemetry-item"><span>Activation Barrier</span><strong class="js-br-ea">Uncatalyzed (High)</strong></div>
    `,
    parts: [
      { label: 'Valence Electron Transfer/Pair', detail: 'Outer electrons either transfer to form ions or share between nuclei.' },
      { label: 'Reactants & Transition Peak (Eₐ)', detail: 'Energy hill reactants must climb to break existing bonds.' },
      { label: 'Catalyzed Lower Path', detail: 'A catalyst lowers activation energy Eₐ without altering ΔH.' }
    ]
  });

  stage.container.querySelector('.js-br-mode').addEventListener('change', e => { mode = e.target.value; });
  const catBtn = stage.container.querySelector('.js-br-cat');
  catBtn.addEventListener('click', () => {
    useCatalyst = !useCatalyst;
    catBtn.textContent = useCatalyst ? 'Catalyst: ON' : 'Catalyst: OFF';
  });

  stage.startLoop(({ ctx, w, h, elapsed, hoveredIdx }) => {
    ctx.clearRect(0, 0, w, h);
    if (mode === 'energy') {
      const peakY = useCatalyst ? 105 : 48;
      ctx.strokeStyle = 'rgba(245,242,235,0.22)';
      ctx.beginPath();
      ctx.moveTo(45, 25);
      ctx.lineTo(45, h - 35);
      ctx.lineTo(w - 30, h - 35);
      ctx.stroke();

      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(60, 125);
      ctx.lineTo(130, 125);
      ctx.bezierCurveTo(190, 125, 220, peakY, 275, peakY);
      ctx.bezierCurveTo(335, peakY, 370, 210, 440, 210);
      ctx.lineTo(w - 50, 210);
      ctx.stroke();

      stage.drawCallout(95, 108, 'Reactants', hoveredIdx === 1);
      stage.drawCallout(275, Math.max(26, peakY - 18), useCatalyst ? 'Lower Eₐ (Catalyst)' : 'High Eₐ Peak', hoveredIdx === 2);
      stage.drawCallout(455, 192, 'Products (ΔH < 0)', hoveredIdx === 1);
      stage.setHitZones([
        { idx: 1, x: 40, y: 95, w: 120, h: 150 },
        { idx: 2, x: 180, y: 20, w: 210, h: 160 }
      ]);
    } else if (mode === 'covalent') {
      const cx = w / 2, cy = h / 2;
      ctx.strokeStyle = '#3b82f6';
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(cx, cy, 46, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.arc(cx - 56, cy + 28, 28, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.arc(cx + 56, cy + 28, 28, 0, Math.PI * 2); ctx.stroke();

      ctx.fillStyle = '#fbbf24';
      const pulse = Math.sin(elapsed * 3) * 4;
      ctx.beginPath(); ctx.arc(cx - 32 + pulse, cy + 18, 5, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(cx + 32 - pulse, cy + 18, 5, 0, Math.PI * 2); ctx.fill();

      stage.drawCallout(cx, cy - 58, 'Oxygen (Shares 2 e⁻ pairs)', hoveredIdx === 0);
      stage.drawCallout(cx - 110, cy + 66, 'Hydrogen', hoveredIdx === 0);
      stage.drawCallout(cx + 110, cy + 66, 'Hydrogen', hoveredIdx === 0);
      stage.setHitZones([{ idx: 0, x: cx - 120, y: 35, w: 240, h: 210 }]);
    } else {
      const cx = w / 2, cy = h / 2;
      const t = (Math.sin(elapsed * 1.8) + 1) / 2;
      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(cx - 95, cy, 46, 0, Math.PI * 2); ctx.stroke();
      ctx.strokeStyle = '#10b981';
      ctx.beginPath(); ctx.arc(cx + 95, cy, 52, 0, Math.PI * 2); ctx.stroke();

      const ex = (cx - 50) + t * 100;
      ctx.fillStyle = '#60a5fa';
      ctx.beginPath(); ctx.arc(ex, cy, 6.5, 0, Math.PI * 2); ctx.fill();

      stage.drawCallout(cx - 95, cy - 62, 'Na → Na⁺', hoveredIdx === 0);
      stage.drawCallout(cx + 95, cy - 66, 'Cl → Cl⁻', hoveredIdx === 0);
      stage.drawCallout(cx, cy + 28, 'Transferred e⁻', hoveredIdx === 0);
      stage.setHitZones([{ idx: 0, x: cx - 160, y: 40, w: 320, h: 200 }]);
    }

    stage.container.querySelector('.js-br-type').textContent =
      mode === 'ionic' ? 'Ionic Transfer' : mode === 'covalent' ? 'Covalent Sharing' : 'Reaction Coordinate';
    stage.container.querySelector('.js-br-ea').textContent = useCatalyst ? 'Catalyzed (Lower Eₐ)' : 'Uncatalyzed';
  });

  return stage;
}

function mount2DAcidsEquilibrium(container) {
  let phTarget = 7;
  let tempShift = 0;

  const particles = Array.from({ length: 28 }, (_, i) => ({
    x: 40 + (i % 7) * 65,
    y: 55 + Math.floor(i / 7) * 48,
    vx: ((i % 3) - 1) * 45 + 22,
    vy: ((i % 2) ? 1 : -1) * 38
  }));

  const stage = create2DAnimStage(container, {
    title: '2D Acids/Bases (pH) & Reversible Equilibrium Shift',
    badge: '2D Solutions',
    subtitle: 'Adjust pH and thermal equilibrium shift to track H₃O⁺ vs OH⁻ ion balance',
    controlsHtml: `
      <div class="nx-control-field">
        <label>Solution pH <span class="mono js-ae-phval">pH 7.0 (Neutral)</span></label>
        <input type="range" class="js-ae-ph" min="1" max="14" step="1" value="7" />
      </div>
      <div class="nx-control-field">
        <label>Equilibrium Temperature <span class="mono js-ae-tval">298 K</span></label>
        <input type="range" class="js-ae-t" min="-2" max="2" step="1" value="0" />
      </div>
    `,
    telemetryHtml: `
      <div class="nx-telemetry-item"><span>Classification</span><strong class="js-ae-cls">Neutral</strong></div>
      <div class="nx-telemetry-item"><span>Dominant Ion</span><strong class="js-ae-ion">Balanced</strong></div>
    `,
    parts: [
      { label: 'Hydronium Ions (H₃O⁺)', detail: 'Acidic proton donors; concentration increases 10× per pH step downward.' },
      { label: 'Hydroxide Ions (OH⁻)', detail: 'Basic proton acceptors dominating above pH 7.' },
      { label: 'pH Color Indicator', detail: 'Logarithmic scale from pH 1 (strong acid) to pH 14 (strong base).' }
    ]
  });

  stage.container.querySelector('.js-ae-ph').addEventListener('input', e => {
    phTarget = Number(e.target.value);
    const kind = phTarget < 7 ? 'Acidic' : phTarget > 7 ? 'Basic' : 'Neutral';
    stage.container.querySelector('.js-ae-phval').textContent = `pH ${phTarget}.0 (${kind})`;
  });
  stage.container.querySelector('.js-ae-t').addEventListener('input', e => {
    tempShift = Number(e.target.value);
    stage.container.querySelector('.js-ae-tval').textContent = `${298 + tempShift * 25} K`;
  });

  stage.startLoop(({ ctx, w, h, dt, hoveredIdx }) => {
    ctx.clearRect(0, 0, w, h);
    const acidRatio = Math.max(0.08, Math.min(0.92, (14 - phTarget) / 13));
    const speedMult = 1 + tempShift * 0.28;

    // Beaker
    ctx.strokeStyle = 'rgba(245,242,235,0.28)';
    ctx.strokeRect(24, 34, w - 48, h - 82);

    const acidCount = Math.round(particles.length * acidRatio);
    particles.forEach((p, idx) => {
      if (dt > 0) {
        p.x += p.vx * speedMult * dt;
        p.y += p.vy * speedMult * dt;
        if (p.x < 36 || p.x > w - 36) p.vx *= -1;
        if (p.y < 46 || p.y > h - 60) p.vy *= -1;
      }
      const isAcid = idx < acidCount;
      ctx.fillStyle = isAcid ? '#ef4444' : '#3b82f6';
      ctx.beginPath();
      ctx.arc(p.x, p.y, (hoveredIdx === 0 && isAcid) || (hoveredIdx === 1 && !isAcid) ? 8.5 : 6, 0, Math.PI * 2);
      ctx.fill();
    });

    // pH Bar
    const barW = w - 60;
    const grad = ctx.createLinearGradient(30, 0, 30 + barW, 0);
    grad.addColorStop(0, '#ef4444');
    grad.addColorStop(0.5, '#10b981');
    grad.addColorStop(1, '#3b82f6');
    ctx.fillStyle = grad;
    ctx.fillRect(30, h - 26, barW, 10);
    const markerX = 30 + ((phTarget - 1) / 13) * barW;
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(markerX - 2, h - 30, 4, 18);

    stage.drawCallout(84, 24, 'H₃O⁺ (Acid)', hoveredIdx === 0);
    stage.drawCallout(w - 88, 24, 'OH⁻ (Base)', hoveredIdx === 1);
    stage.drawCallout(markerX, h - 38, `pH ${phTarget}`, hoveredIdx === 2);

    stage.setHitZones([
      { idx: 0, x: 24, y: 20, w: (w - 48) * 0.5, h: h - 75 },
      { idx: 1, x: w * 0.5, y: 20, w: (w - 48) * 0.5, h: h - 75 },
      { idx: 2, x: 24, y: h - 48, w: w - 48, h: 44 }
    ]);

    stage.container.querySelector('.js-ae-cls').textContent = phTarget < 7 ? 'Acidic' : phTarget > 7 ? 'Alkaline / Basic' : 'Neutral';
    stage.container.querySelector('.js-ae-ion').textContent = phTarget < 7 ? 'Excess H₃O⁺' : phTarget > 7 ? 'Excess OH⁻' : '[H₃O⁺] = [OH⁻]';
  });

  return stage;
}

function mount2DStatesKinetics(container) {
  let tempK = 300;
  const cols = 6, rows = 4;
  const atoms = Array.from({ length: cols * rows }, (_, i) => ({
    bx: 75 + (i % cols) * 44,
    by: 70 + Math.floor(i / cols) * 42,
    x: 75 + (i % cols) * 44,
    y: 70 + Math.floor(i / cols) * 42,
    vx: ((i % 5) - 2) * 40 + 25,
    vy: ((i % 3) - 1) * 45 + 20
  }));

  const stage = create2DAnimStage(container, {
    title: '2D Molecular Kinetic Theory: States & Reaction Collision Rate',
    badge: '2D Kinetics',
    subtitle: 'Raise temperature to melt crystal bonds into liquid and fast gas collisions',
    controlsHtml: `
      <div class="nx-control-field">
        <label>Temperature (T) <span class="mono js-sk-tval">300 K (Liquid)</span></label>
        <input type="range" class="js-sk-t" min="100" max="600" step="20" value="300" />
      </div>
    `,
    telemetryHtml: `
      <div class="nx-telemetry-item"><span>Phase</span><strong class="js-sk-phase">Liquid</strong></div>
      <div class="nx-telemetry-item"><span>Avg Kinetic Energy</span><strong class="js-sk-ke">1.00×</strong></div>
      <div class="nx-telemetry-item"><span>Effective Collisions</span><strong class="js-sk-rate">Moderate</strong></div>
    `,
    parts: [
      { label: 'Thermal Particles', detail: 'Average kinetic energy scales linearly with Kelvin temperature.' },
      { label: 'Container Wall Impulse', detail: 'Gas pressure results from elastic molecular impacts per second.' },
      { label: 'Maxwell Speed Bars', detail: 'Higher temperature shifts more particles past reaction activation energy.' }
    ]
  });

  stage.container.querySelector('.js-sk-t').addEventListener('input', e => {
    tempK = Number(e.target.value);
    const p = tempK < 220 ? 'Solid' : tempK < 400 ? 'Liquid' : 'Gas';
    stage.container.querySelector('.js-sk-tval').textContent = `${tempK} K (${p})`;
  });

  stage.startLoop(({ ctx, w, h, dt, elapsed, hoveredIdx }) => {
    ctx.clearRect(0, 0, w, h);
    const split = w * 0.58;
    const isSolid = tempK < 220;
    const isGas = tempK >= 400;
    const speed = tempK / 240;

    ctx.strokeStyle = hoveredIdx === 1 ? '#fbbf24' : 'rgba(245,242,235,0.28)';
    ctx.lineWidth = hoveredIdx === 1 ? 3 : 1.5;
    ctx.strokeRect(24, 34, split - 38, h - 56);

    atoms.forEach((a, i) => {
      if (isSolid) {
        a.x = a.bx + Math.sin(elapsed * 14 + i) * (tempK / 80);
        a.y = a.by + Math.cos(elapsed * 12 + i) * (tempK / 80);
      } else if (dt > 0) {
        a.x += a.vx * speed * dt;
        a.y += a.vy * speed * dt * (isGas ? 1.25 : 0.65);
        if (!isGas && a.y < 105) a.y = 105;
        if (a.x < 34 || a.x > split - 24) a.vx *= -1;
        if (a.y < 44 || a.y > h - 32) a.vy *= -1;
      }
      ctx.fillStyle = isSolid ? '#60a5fa' : isGas ? '#f59e0b' : '#10b981';
      ctx.beginPath();
      ctx.arc(a.x, a.y, hoveredIdx === 0 ? 7.5 : 6, 0, Math.PI * 2);
      ctx.fill();
    });

    // Right: Speed distribution bars
    const bx0 = split + 20, bw = w - split - 42;
    ctx.fillStyle = '#0e1017';
    ctx.fillRect(split, 0, w - split, h);
    for (let b = 0; b < 8; b++) {
      const peak = (tempK / 600) * 6.5;
      const val = Math.exp(-Math.pow(b - peak, 2) / 4.2);
      const barH = val * 140;
      ctx.fillStyle = b >= 5 ? '#f59e0b' : '#3b82f6';
      ctx.fillRect(bx0 + b * (bw / 8), h - 42 - barH, (bw / 8) - 6, barH);
    }

    stage.drawCallout(split * 0.45, 22, isSolid ? 'Crystal Lattice' : isGas ? 'Gas Collisions' : 'Liquid Flow', hoveredIdx === 0);
    stage.drawCallout(split - 30, h * 0.5, 'Wall', hoveredIdx === 1);
    stage.drawCallout(split + (w - split) / 2, 22, 'Speed Distribution', hoveredIdx === 2);

    stage.setHitZones([
      { idx: 0, x: 26, y: 36, w: split - 60, h: h - 60 },
      { idx: 1, x: split - 50, y: 30, w: 40, h: h - 50 },
      { idx: 2, x: split, y: 10, w: w - split, h: h - 20 }
    ]);

    stage.container.querySelector('.js-sk-phase').textContent = isSolid ? 'Solid' : isGas ? 'Gas' : 'Liquid';
    stage.container.querySelector('.js-sk-ke').textContent = `${(tempK / 300).toFixed(2)}×`;
    stage.container.querySelector('.js-sk-rate').textContent = isSolid ? 'Low (Vibrating)' : isGas ? 'High' : 'Moderate';
  });

  return stage;
}

/* ==========================================================================
   REGISTRY & MULTI-ANIMATION DISPATCHER
   ========================================================================== */
export const PHYSICS_CHEM_ANIMATIONS = {
  '3d-pendulum-energy': mount3DPendulumEnergy,
  '3d-wave-optics': mount3DWaveOptics,
  '3d-em-induction': mount3DEMInduction,
  '2d-free-body': mount2DFreeBody,
  '2d-collision-momentum': mount2DCollisionMomentum,
  '2d-wave-interference': mount2DWaveInterference,
  '2d-iv-power-curve': mount2DIVPowerCurve,
  '2d-capacitor-field': mount2DCapacitorField,
  '2d-bohr-emission': mount2DBohrEmission,
  '2d-bonding-reactions': mount2DBondingReactions,
  '2d-acids-equilibrium': mount2DAcidsEquilibrium,
  '2d-states-kinetics': mount2DStatesKinetics,
  ...PHYSICS_DOMAIN_ANIMATIONS,
  ...CHEMISTRY_DOMAIN_ANIMATIONS
};
