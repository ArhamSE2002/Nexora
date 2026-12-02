// Nexora Three.js 3D Educational Laboratories
// Each lab separates scene setup, physics/animation state, controls, and clean GPU disposal.

import { createThreeScene } from './scene-manager.js';

export function buildLabChrome(stageEl, title, badgeText, controlsHtml, telemetryHtml, subtitle = '') {
  stageEl.innerHTML = `
    <div class="nx-lab-stage">
      <div class="nx-lab-topbar">
        <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
          <span class="nx-tag">${badgeText}</span>
          <strong style="font-size:14.5px;">${title}</strong>
          ${subtitle ? `<span style="font-size:12px;color:var(--text-light-muted);">${subtitle}</span>` : ''}
        </div>
        <div style="display:flex;gap:8px;">
          <button type="button" class="nx-btn nx-btn-sm nx-btn-outline-dark js-lab-pause">Pause</button>
          <button type="button" class="nx-btn nx-btn-sm nx-btn-outline-dark js-lab-reset">Reset</button>
        </div>
      </div>
      <div class="nx-lab-canvas-box js-lab-canvas"></div>
      <div class="nx-anim-labels-bar js-lab-labels" hidden>
        <div class="nx-anim-pills js-lab-pills"></div>
        <div class="nx-anim-hover-readout js-lab-readout" aria-live="polite">Hover any 3D part or label to inspect its role.</div>
      </div>
      <div class="nx-lab-controls">${controlsHtml}</div>
      <div class="nx-telemetry-bar">${telemetryHtml}</div>
    </div>
  `;
  return {
    canvasWrap: stageEl.querySelector('.js-lab-canvas'),
    labelsBar: stageEl.querySelector('.js-lab-labels'),
    pillsWrap: stageEl.querySelector('.js-lab-pills'),
    readoutEl: stageEl.querySelector('.js-lab-readout'),
    pauseBtn: stageEl.querySelector('.js-lab-pause'),
    resetBtn: stageEl.querySelector('.js-lab-reset')
  };
}

export function attach3DPartInspector({ THREE, camera, renderer, ui, parts }) {
  if (!ui?.canvasWrap || !ui?.labelsBar || !parts || parts.length === 0) return () => {};
  ui.labelsBar.hidden = false;

  const tooltip = document.createElement('div');
  tooltip.className = 'nx-3d-tooltip';
  tooltip.hidden = true;
  ui.canvasWrap.appendChild(tooltip);

  ui.pillsWrap.innerHTML = parts
    .map((p, idx) => `<button type="button" class="nx-part-pill" data-part-idx="${idx}">${p.label}</button>`)
    .join('');

  const pillBtns = Array.from(ui.pillsWrap.querySelectorAll('.nx-part-pill'));
  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  const meshToPart = new Map();
  const inspectTargets = [];

  parts.forEach((p, idx) => {
    const meshes = Array.isArray(p.meshes) ? p.meshes : [p.mesh];
    meshes.filter(Boolean).forEach(m => {
      meshToPart.set(m, { ...p, idx });
      inspectTargets.push(m);
    });
  });

  function setActivePart(partObj, clientX = null, clientY = null) {
    pillBtns.forEach((b, i) => b.classList.toggle('active', partObj && i === partObj.idx));
    if (partObj) {
      ui.readoutEl.innerHTML = `<strong>${partObj.label}:</strong> ${partObj.detail}`;
      if (clientX !== null && clientY !== null) {
        const rect = ui.canvasWrap.getBoundingClientRect();
        tooltip.innerHTML = `<strong>${partObj.label}</strong> · ${partObj.detail}`;
        tooltip.style.left = `${clientX - rect.left}px`;
        tooltip.style.top = `${clientY - rect.top}px`;
        tooltip.hidden = false;
      } else {
        tooltip.hidden = true;
      }
    } else {
      ui.readoutEl.textContent = 'Hover any 3D part or label to inspect its role.';
      tooltip.hidden = true;
    }
  }

  function onPointerMove(ev) {
    const rect = renderer.domElement.getBoundingClientRect();
    pointer.x = ((ev.clientX - rect.left) / rect.width) * 2 - 1;
    pointer.y = -((ev.clientY - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(pointer, camera);
    const hits = raycaster.intersectObjects(inspectTargets, true);
    let matched = null;
    for (const h of hits) {
      let cur = h.object;
      while (cur) {
        if (meshToPart.has(cur)) {
          matched = meshToPart.get(cur);
          break;
        }
        cur = cur.parent;
      }
      if (matched) break;
    }
    if (matched) {
      renderer.domElement.style.cursor = 'help';
      setActivePart(matched, ev.clientX, ev.clientY);
    } else {
      renderer.domElement.style.cursor = '';
      setActivePart(null);
    }
  }

  function onPointerLeave() {
    renderer.domElement.style.cursor = '';
    setActivePart(null);
  }

  pillBtns.forEach(btn => {
    const idx = Number(btn.dataset.partIdx);
    const partObj = { ...parts[idx], idx };
    btn.addEventListener('mouseenter', () => setActivePart(partObj));
    btn.addEventListener('focus', () => setActivePart(partObj));
    btn.addEventListener('mouseleave', () => setActivePart(null));
    btn.addEventListener('blur', () => setActivePart(null));
  });

  renderer.domElement.addEventListener('pointermove', onPointerMove);
  renderer.domElement.addEventListener('pointerleave', onPointerLeave);

  return () => {
    renderer.domElement.removeEventListener('pointermove', onPointerMove);
    renderer.domElement.removeEventListener('pointerleave', onPointerLeave);
    if (tooltip.parentNode) tooltip.parentNode.removeChild(tooltip);
  };
}

/* ==========================================================================
   1. NEWTON'S LAWS OF MOTION (3D Force, Mass, Friction & Vector Arrows)
   ========================================================================== */
export function mountNewtonsLawsScene(stageEl) {
  const ui = buildLabChrome(
    stageEl,
    "Newton's Laws 3D Dynamics Track",
    '3D WebGL Physics',
    `
      <div class="nx-control-field">
        <label>Applied Force (F) <span class="mono js-val-force">30 N</span></label>
        <input type="range" class="js-in-force" min="0" max="100" step="2" value="30" />
      </div>
      <div class="nx-control-field">
        <label>Block Mass (m) <span class="mono js-val-mass">5 kg</span></label>
        <input type="range" class="js-in-mass" min="1" max="20" step="1" value="5" />
      </div>
      <div class="nx-control-field">
        <label>Friction Coeff (μ) <span class="mono js-val-mu">0.20</span></label>
        <input type="range" class="js-in-mu" min="0" max="0.8" step="0.05" value="0.20" />
      </div>
    `,
    `
      <div class="nx-telemetry-item"><span>Net Force</span><strong class="js-out-fnet">20.2 N</strong></div>
      <div class="nx-telemetry-item"><span>Acceleration (a)</span><strong class="js-out-acc">4.04 m/s²</strong></div>
      <div class="nx-telemetry-item"><span>Velocity (v)</span><strong class="js-out-vel">0.00 m/s</strong></div>
      <div class="nx-telemetry-item"><span>Position (x)</span><strong class="js-out-pos">0.00 m</strong></div>
    `
  );

  let force = 30;
  let mass = 5;
  let mu = 0.2;
  let posX = -5.5;
  let vel = 0;

  const ctrl = createThreeScene(
    ui.canvasWrap,
    ({ THREE, scene, camera, renderer }) => {
      scene.add(new THREE.AmbientLight(0xffffff, 0.7));
      const sun = new THREE.DirectionalLight(0xffffff, 2.0);
      sun.position.set(5, 9, 6);
      scene.add(sun);

      // Track & grid
      const grid = new THREE.GridHelper(18, 18, 0x1e293b, 0x111a2e);
      grid.position.y = -0.01;
      scene.add(grid);

      const track = new THREE.Mesh(
        new THREE.BoxGeometry(15, 0.2, 2.6),
        new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.7 })
      );
      track.position.y = -0.1;
      scene.add(track);

      // Block
      const block = new THREE.Mesh(
        new THREE.BoxGeometry(1.1, 1.1, 1.1),
        new THREE.MeshStandardMaterial({ color: 0x06b6d4, roughness: 0.35, metalness: 0.2 })
      );
      block.position.set(posX, 0.55, 0);
      scene.add(block);

      // Force & Velocity Arrows
      const forceArrow = new THREE.ArrowHelper(new THREE.Vector3(1, 0, 0), new THREE.Vector3(posX, 0.75, 0), 1.5, 0xf59e0b);
      const velArrow = new THREE.ArrowHelper(new THREE.Vector3(1, 0, 0), new THREE.Vector3(posX, 1.35, 0), 0.1, 0x10b981);
      scene.add(forceArrow, velArrow);

      const detachInspector = attach3DPartInspector({
        THREE,
        camera,
        renderer,
        ui,
        parts: [
          { label: 'Test Mass Block (m)', mesh: block, detail: 'Inertia resists acceleration; doubling mass halves acceleration for the same net force.' },
          { label: 'Applied Force Vector (F)', mesh: forceArrow, detail: 'Amber vector proportional to forward push in Newtons (N).' },
          { label: 'Velocity Vector (v)', mesh: velArrow, detail: 'Green vector showing instantaneous speed and direction in m/s.' },
          { label: 'Friction Track (μ)', mesh: track, detail: 'Contact surface generating opposing friction f_k = μ · m · g.' }
        ]
      });

      function updateTelemetry(fNet, acc) {
        stageEl.querySelector('.js-out-fnet').textContent = `${fNet.toFixed(1)} N`;
        stageEl.querySelector('.js-out-acc').textContent = `${acc.toFixed(2)} m/s²`;
        stageEl.querySelector('.js-out-vel').textContent = `${vel.toFixed(2)} m/s`;
        stageEl.querySelector('.js-out-pos').textContent = `${(posX + 5.5).toFixed(2)} m`;
      }

      return {
        onFrame(delta) {
          const g = 9.81;
          const maxStaticF = mu * mass * g;
          let fNet = 0;

          if (Math.abs(vel) < 0.02 && force <= maxStaticF) {
            vel = 0;
            fNet = 0;
          } else {
            const frictionDir = vel >= 0 ? -1 : 1;
            const kineticF = mu * mass * g * frictionDir;
            fNet = force + kineticF;
          }

          const acc = fNet / mass;
          if (delta > 0) {
            vel += acc * delta;
            if (vel < 0 && force <= maxStaticF) vel = 0;
            posX += vel * delta * 0.65;
            if (posX > 6.2) {
              posX = -5.5;
              vel = 0;
            }
          }

          const scaleFactor = 0.75 + Math.pow(mass, 0.33) * 0.22;
          block.scale.setScalar(scaleFactor);
          block.position.set(posX, 0.55 * scaleFactor, 0);

          forceArrow.position.set(posX, 0.6 * scaleFactor, 0.75);
          forceArrow.setLength(Math.max(0.2, (force / 100) * 2.8), 0.3, 0.18);
          forceArrow.visible = force > 0;

          velArrow.position.set(posX, 1.25 * scaleFactor, 0);
          velArrow.setLength(Math.max(0.15, Math.min(3.5, Math.abs(vel) * 0.28)), 0.28, 0.16);
          velArrow.visible = Math.abs(vel) > 0.05;

          updateTelemetry(fNet, acc);
        },
        onReset() {
          posX = -5.5;
          vel = 0;
        },
        onDispose() {
          detachInspector();
        }
      };
    },
    { cameraPosition: [0, 3.8, 9.5], target: [0, 0.6, 0] }
  );

  const inForce = stageEl.querySelector('.js-in-force');
  const inMass = stageEl.querySelector('.js-in-mass');
  const inMu = stageEl.querySelector('.js-in-mu');

  inForce.addEventListener('input', () => {
    force = Number(inForce.value);
    stageEl.querySelector('.js-val-force').textContent = `${force} N`;
  });
  inMass.addEventListener('input', () => {
    mass = Number(inMass.value);
    stageEl.querySelector('.js-val-mass').textContent = `${mass} kg`;
  });
  inMu.addEventListener('input', () => {
    mu = Number(inMu.value);
    stageEl.querySelector('.js-val-mu').textContent = mu.toFixed(2);
  });

  ui.pauseBtn.addEventListener('click', () => {
    const p = ctrl.togglePause();
    ui.pauseBtn.textContent = p ? 'Resume' : 'Pause';
  });
  ui.resetBtn.addEventListener('click', () => {
    ctrl.reset();
  });

  return ctrl;
}

/* ==========================================================================
   2. OHM'S LAW & 3D ELECTRIC CIRCUIT
   ========================================================================== */
export function mountCircuit3DScene(stageEl) {
  const ui = buildLabChrome(
    stageEl,
    "Ohm's Law & Live 3D Circuit Bench",
    '3D Circuit Lab',
    `
      <div class="nx-control-field">
        <label>Battery Voltage (V) <span class="mono js-val-cv">12 V</span></label>
        <input type="range" class="js-in-cv" min="1.5" max="24" step="1.5" value="12" />
      </div>
      <div class="nx-control-field">
        <label>Resistor Load (R) <span class="mono js-val-cr">6 Ω</span></label>
        <input type="range" class="js-in-cr" min="2" max="24" step="1" value="6" />
      </div>
      <div class="nx-control-field">
        <label>Circuit Switch</label>
        <button type="button" class="nx-btn nx-btn-sm nx-btn-primary js-in-csw">Switch: CLOSED (ON)</button>
      </div>
    `,
    `
      <div class="nx-telemetry-item"><span>Current (I = V/R)</span><strong class="js-out-ci">2.00 A</strong></div>
      <div class="nx-telemetry-item"><span>Power (P = V×I)</span><strong class="js-out-cp">24.0 W</strong></div>
      <div class="nx-telemetry-item"><span>Loop State</span><strong class="js-out-cstate">Closed Loop</strong></div>
    `
  );

  let voltage = 12;
  let resistance = 6;
  let switchClosed = true;

  const ctrl = createThreeScene(
    ui.canvasWrap,
    ({ THREE, scene, camera, renderer }) => {
      scene.add(new THREE.AmbientLight(0xffffff, 0.65));
      const dir = new THREE.DirectionalLight(0xffffff, 1.8);
      dir.position.set(4, 8, 5);
      scene.add(dir);

      // Base board
      const board = new THREE.Mesh(
        new THREE.BoxGeometry(8.6, 0.25, 5.4),
        new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.8 })
      );
      board.position.y = -0.15;
      scene.add(board);

      // Copper track rectangular loop (x: -3..3, z: -1.6..1.6)
      const wireMat = new THREE.MeshStandardMaterial({ color: 0xd97706, metalness: 0.7, roughness: 0.25 });
      const topWire = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 6.0, 12), wireMat);
      topWire.rotation.z = Math.PI / 2;
      topWire.position.set(0, 0.12, -1.6);

      const botWire = topWire.clone();
      botWire.position.z = 1.6;

      const leftWire = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 3.2, 12), wireMat);
      leftWire.rotation.x = Math.PI / 2;
      leftWire.position.set(-3, 0.12, 0);

      const rightWire = leftWire.clone();
      rightWire.position.x = 3;
      scene.add(topWire, botWire, leftWire, rightWire);

      // Battery block (left)
      const batBody = new THREE.Mesh(
        new THREE.BoxGeometry(0.9, 1.1, 1.6),
        new THREE.MeshStandardMaterial({ color: 0x10b981, roughness: 0.35 })
      );
      batBody.position.set(-3, 0.55, 0);
      scene.add(batBody);

      // Resistor cylinder (top)
      const resBody = new THREE.Mesh(
        new THREE.CylinderGeometry(0.28, 0.28, 1.4, 20),
        new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.4 })
      );
      resBody.rotation.z = Math.PI / 2;
      resBody.position.set(0, 0.35, -1.6);
      scene.add(resBody);

      // Switch blade (bottom)
      const switchPivot = new THREE.Group();
      switchPivot.position.set(-0.6, 0.2, 1.6);
      const blade = new THREE.Mesh(
        new THREE.BoxGeometry(1.25, 0.08, 0.16),
        new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.8 })
      );
      blade.position.x = 0.62;
      switchPivot.add(blade);
      scene.add(switchPivot);

      // Light bulb load (right)
      const bulbMat = new THREE.MeshStandardMaterial({
        color: 0xfef08a,
        emissive: 0xf59e0b,
        emissiveIntensity: 0.8,
        roughness: 0.15
      });
      const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.48, 24, 24), bulbMat);
      bulb.position.set(3, 0.72, 0);
      const bulbLight = new THREE.PointLight(0xfbbf24, 6, 8);
      bulbLight.position.set(3, 1.0, 0);
      scene.add(bulb, bulbLight);

      // Animated electron particles along perimeter
      const electronCount = 28;
      const electrons = [];
      const eGeo = new THREE.SphereGeometry(0.085, 10, 10);
      const eMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8 });
      for (let i = 0; i < electronCount; i++) {
        const e = new THREE.Mesh(eGeo, eMat);
        scene.add(e);
        electrons.push({ mesh: e, t: i / electronCount });
      }

      function pointOnLoop(t) {
        const p = ((t % 1) + 1) % 1;
        // Perimeter: 6 + 3.2 + 6 + 3.2 = 18.4
        const d = p * 18.4;
        if (d < 6) return [-3 + d, 0.16, -1.6];
        if (d < 9.2) return [3, 0.16, -1.6 + (d - 6)];
        if (d < 15.2) return [3 - (d - 9.2), 0.16, 1.6];
        return [-3, 0.16, 1.6 - (d - 15.2)];
      }

      const detachCircuitInspector = attach3DPartInspector({
        THREE,
        camera,
        renderer,
        ui,
        parts: [
          { label: 'DC Battery Source (V)', mesh: batBody, detail: 'Provides electromotive potential difference pushing charges around the closed path.' },
          { label: 'Resistor Load (R)', mesh: resBody, detail: 'Opposes electron drift in Ohms (Ω), limiting current and dissipating heat.' },
          { label: 'Filament Bulb (P)', mesh: bulb, detail: 'Glow intensity scales with electrical power P = V × I.' },
          { label: 'Knife Switch', mesh: switchPivot, detail: 'Opening the switch breaks loop continuity and drops current to 0 A immediately.' },
          { label: 'Copper Conductor Loop', meshes: [topWire, botWire, leftWire, rightWire], detail: 'Low-resistance metallic path carrying drifting electrons.' }
        ]
      });

      return {
        onFrame(delta) {
          const current = switchClosed ? voltage / resistance : 0;
          const power = switchClosed ? voltage * current : 0;

          switchPivot.rotation.z = switchClosed ? 0 : 0.65;
          const glow = switchClosed ? Math.min(2.6, power / 18) : 0.04;
          bulbMat.emissiveIntensity = glow;
          bulbLight.intensity = glow * 6;

          const speed = current * 0.035;
          electrons.forEach(e => {
            e.t = (e.t + delta * speed) % 1;
            const [x, y, z] = pointOnLoop(e.t);
            e.mesh.position.set(x, y, z);
            e.mesh.visible = switchClosed || current > 0;
          });

          stageEl.querySelector('.js-out-ci').textContent = `${current.toFixed(2)} A`;
          stageEl.querySelector('.js-out-cp').textContent = `${power.toFixed(1)} W`;
          stageEl.querySelector('.js-out-cstate').textContent = switchClosed ? 'Closed Loop' : 'Open (0 A)';
        },
        onDispose() {
          detachCircuitInspector();
        }
      };
    },
    { cameraPosition: [0, 5.2, 6.4], target: [0, 0.2, 0] }
  );

  stageEl.querySelector('.js-in-cv').addEventListener('input', e => {
    voltage = Number(e.target.value);
    stageEl.querySelector('.js-val-cv').textContent = `${voltage} V`;
  });
  stageEl.querySelector('.js-in-cr').addEventListener('input', e => {
    resistance = Number(e.target.value);
    stageEl.querySelector('.js-val-cr').textContent = `${resistance} Ω`;
  });
  const swBtn = stageEl.querySelector('.js-in-csw');
  swBtn.addEventListener('click', () => {
    switchClosed = !switchClosed;
    swBtn.textContent = switchClosed ? 'Switch: CLOSED (ON)' : 'Switch: OPEN (OFF)';
  });
  ui.pauseBtn.addEventListener('click', () => {
    ui.pauseBtn.textContent = ctrl.togglePause() ? 'Resume' : 'Pause';
  });
  ui.resetBtn.addEventListener('click', () => ctrl.reset());

  return ctrl;
}

/* ==========================================================================
   3. ATOMIC STRUCTURE 3D (Protons, Neutrons, Electron Shells)
   ========================================================================== */
export function mountAtomScene(stageEl) {
  const ELEMENTS = [
    { z: 1, n: 0, symbol: 'H', name: 'Hydrogen', shells: [1] },
    { z: 2, n: 2, symbol: 'He', name: 'Helium', shells: [2] },
    { z: 3, n: 4, symbol: 'Li', name: 'Lithium', shells: [2, 1] },
    { z: 6, n: 6, symbol: 'C', name: 'Carbon', shells: [2, 4] },
    { z: 8, n: 8, symbol: 'O', name: 'Oxygen', shells: [2, 6] },
    { z: 11, n: 12, symbol: 'Na', name: 'Sodium', shells: [2, 8, 1] }
  ];

  const ui = buildLabChrome(
    stageEl,
    '3D Atomic Nucleus & Electron Shell Explorer',
    '3D Chemistry Lab',
    `
      <div class="nx-control-field">
        <label>Select Element</label>
        <select class="js-in-elem">
          ${ELEMENTS.map((e, i) => `<option value="${i}" ${i === 3 ? 'selected' : ''}>${e.name} (${e.symbol}, Z=${e.z})</option>`).join('')}
        </select>
      </div>
      <div class="nx-control-field">
        <label>Orbit Speed <span class="mono js-val-aspeed">1.0×</span></label>
        <input type="range" class="js-in-aspeed" min="0.2" max="2.5" step="0.1" value="1.0" />
      </div>
    `,
    `
      <div class="nx-telemetry-item"><span>Atomic Number (Z)</span><strong class="js-out-az">6 Protons</strong></div>
      <div class="nx-telemetry-item"><span>Mass Number (A)</span><strong class="js-out-am">12</strong></div>
      <div class="nx-telemetry-item"><span>Electron Shells</span><strong class="js-out-ashells">2, 4</strong></div>
    `
  );

  let elemIdx = 3;
  let speedMult = 1.0;

  const ctrl = createThreeScene(
    ui.canvasWrap,
    ({ THREE, scene, camera, renderer }) => {
      scene.add(new THREE.AmbientLight(0xffffff, 0.7));
      const light = new THREE.DirectionalLight(0xffffff, 2.0);
      light.position.set(4, 6, 5);
      scene.add(light);

      const atomGroup = new THREE.Group();
      scene.add(atomGroup);

      const protonMat = new THREE.MeshStandardMaterial({ color: 0xef4444, emissive: 0x991b1b, emissiveIntensity: 0.35, roughness: 0.3 });
      const neutronMat = new THREE.MeshStandardMaterial({ color: 0x64748b, roughness: 0.45 });
      const electronMat = new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x0284c7, emissiveIntensity: 0.7 });
      const ringMat = new THREE.MeshBasicMaterial({ color: 0x475569, transparent: true, opacity: 0.45 });

      let electronOrbits = [];
      let nucleonMeshes = [];
      let electronMeshes = [];
      let shellRingMeshes = [];

      function buildAtom(idx) {
        while (atomGroup.children.length > 0) {
          const c = atomGroup.children.pop();
          if (c.geometry && !c.userData.shared) c.geometry.dispose();
        }
        electronOrbits = [];
        nucleonMeshes = [];
        electronMeshes = [];
        shellRingMeshes = [];

        const el = ELEMENTS[idx];
        const totalNuc = el.z + el.n;
        const nucGeo = new THREE.SphereGeometry(0.18, 16, 16);

        for (let i = 0; i < totalNuc; i++) {
          const isProton = i < el.z;
          const phi = Math.acos(1 - (2 * (i + 0.5)) / Math.max(totalNuc, 1));
          const theta = Math.PI * (1 + Math.sqrt(5)) * i;
          const r = totalNuc === 1 ? 0 : 0.24 * Math.cbrt(totalNuc) * 0.68;
          const mesh = new THREE.Mesh(nucGeo, isProton ? protonMat : neutronMat);
          mesh.position.set(
            r * Math.sin(phi) * Math.cos(theta),
            r * Math.sin(phi) * Math.sin(theta),
            r * Math.cos(phi)
          );
          atomGroup.add(mesh);
          nucleonMeshes.push(mesh);
        }

        const eGeo = new THREE.SphereGeometry(0.11, 14, 14);
        el.shells.forEach((count, shellIdx) => {
          const radius = 1.45 + shellIdx * 0.95;
          const shellGroup = new THREE.Group();
          shellGroup.rotation.x = 0.45 * (shellIdx + 1);
          shellGroup.rotation.y = 0.55 * shellIdx;

          const ring = new THREE.Mesh(new THREE.TorusGeometry(radius, 0.014, 8, 72), ringMat);
          shellGroup.add(ring);
          shellRingMeshes.push(ring);

          for (let j = 0; j < count; j++) {
            const angle = (j / count) * Math.PI * 2;
            const eMesh = new THREE.Mesh(eGeo, electronMat);
            eMesh.position.set(Math.cos(angle) * radius, Math.sin(angle) * radius, 0);
            shellGroup.add(eMesh);
            electronMeshes.push(eMesh);
          }

          atomGroup.add(shellGroup);
          electronOrbits.push({ group: shellGroup, speed: (1.4 - shellIdx * 0.35) });
        });

        stageEl.querySelector('.js-out-az').textContent = `${el.z} Protons`;
        stageEl.querySelector('.js-out-am').textContent = `${el.z + el.n}`;
        stageEl.querySelector('.js-out-ashells').textContent = el.shells.join(', ');
      }

      buildAtom(elemIdx);

      let detachAtomInspector = null;
      function refreshAtomInspector() {
        if (detachAtomInspector) detachAtomInspector();
        detachAtomInspector = attach3DPartInspector({
          THREE,
          camera,
          renderer,
          ui,
          parts: [
            { label: 'Atomic Nucleus (p⁺ + n⁰)', meshes: nucleonMeshes, detail: 'Dense core containing positively charged protons (red) and stabilizing neutrons (slate).' },
            { label: 'Quantized Orbital Shells', meshes: shellRingMeshes, detail: 'Discrete energy levels (K=2, L=8, M=18) where electrons can reside.' },
            { label: 'Orbiting Electrons (e⁻)', meshes: electronMeshes, detail: 'Negatively charged particles; outermost valence electrons govern bonding.' }
          ]
        });
      }
      refreshAtomInspector();

      stageEl.querySelector('.js-in-elem').addEventListener('change', e => {
        elemIdx = Number(e.target.value);
        buildAtom(elemIdx);
        refreshAtomInspector();
      });

      return {
        onFrame(delta) {
          electronOrbits.forEach(o => {
            o.group.rotation.z += delta * o.speed * speedMult;
          });
        },
        onDispose() {
          if (detachAtomInspector) detachAtomInspector();
        }
      };
    },
    { cameraPosition: [0, 1.8, 7.6] }
  );

  stageEl.querySelector('.js-in-aspeed').addEventListener('input', e => {
    speedMult = Number(e.target.value);
    stageEl.querySelector('.js-val-aspeed').textContent = `${speedMult.toFixed(1)}×`;
  });
  ui.pauseBtn.addEventListener('click', () => {
    ui.pauseBtn.textContent = ctrl.togglePause() ? 'Resume' : 'Pause';
  });
  ui.resetBtn.addEventListener('click', () => ctrl.reset());

  return ctrl;
}

/* ==========================================================================
   4. HUMAN HEART & CIRCULATION 3D
   ========================================================================== */
export function mountHeartScene(stageEl) {
  const ui = buildLabChrome(
    stageEl,
    '3D Four-Chamber Human Heart & Blood Circulation',
    '3D Biology Lab',
    `
      <div class="nx-control-field">
        <label>Heart Rate <span class="mono js-val-bpm">72 BPM</span></label>
        <input type="range" class="js-in-bpm" min="45" max="150" step="3" value="72" />
      </div>
      <div class="nx-control-field">
        <label>Highlight Pathway</label>
        <select class="js-in-hview">
          <option value="all" selected>Both Loops (Full Heart)</option>
          <option value="right">Right Chambers → Lungs (Deoxygenated)</option>
          <option value="left">Left Chambers → Body (Oxygenated)</option>
        </select>
      </div>
    `,
    `
      <div class="nx-telemetry-item"><span>Heart Rate</span><strong class="js-out-hbpm">72 BPM</strong></div>
      <div class="nx-telemetry-item"><span>Right Loop</span><strong>Deoxygenated (Blue)</strong></div>
      <div class="nx-telemetry-item"><span>Left Loop</span><strong>Oxygenated (Red)</strong></div>
    `
  );

  let bpm = 72;
  let focusSide = 'all';

  const ctrl = createThreeScene(
    ui.canvasWrap,
    ({ THREE, scene, camera, renderer }) => {
      scene.add(new THREE.AmbientLight(0xffffff, 0.7));
      const key = new THREE.DirectionalLight(0xffffff, 2.0);
      key.position.set(4, 7, 6);
      scene.add(key);

      const heartGroup = new THREE.Group();
      scene.add(heartGroup);

      const blueMat = new THREE.MeshStandardMaterial({ color: 0x3b82f6, roughness: 0.35 });
      const redMat = new THREE.MeshStandardMaterial({ color: 0xef4444, roughness: 0.35 });

      // Four anatomical chambers
      const rightAtrium = new THREE.Mesh(new THREE.SphereGeometry(0.68, 24, 24), blueMat.clone());
      rightAtrium.position.set(-0.75, 0.85, 0);

      const rightVentricle = new THREE.Mesh(new THREE.SphereGeometry(0.92, 24, 24), blueMat.clone());
      rightVentricle.scale.set(0.9, 1.25, 0.85);
      rightVentricle.position.set(-0.62, -0.45, 0.15);

      const leftAtrium = new THREE.Mesh(new THREE.SphereGeometry(0.66, 24, 24), redMat.clone());
      leftAtrium.position.set(0.75, 0.85, 0);

      const leftVentricle = new THREE.Mesh(new THREE.SphereGeometry(1.0, 24, 24), redMat.clone());
      leftVentricle.scale.set(0.95, 1.35, 0.9);
      leftVentricle.position.set(0.62, -0.5, 0.1);

      // Aorta & Pulmonary arches
      const aorta = new THREE.Mesh(
        new THREE.TorusGeometry(0.95, 0.16, 12, 32, Math.PI),
        redMat.clone()
      );
      aorta.position.set(0.35, 1.45, 0);

      const pulm = new THREE.Mesh(
        new THREE.TorusGeometry(0.75, 0.14, 12, 32, Math.PI),
        blueMat.clone()
      );
      pulm.position.set(-0.45, 1.3, 0.25);

      heartGroup.add(rightAtrium, rightVentricle, leftAtrium, leftVentricle, aorta, pulm);

      // Blood flow particles
      const bloodDrops = [];
      const dropGeo = new THREE.SphereGeometry(0.09, 10, 10);
      for (let i = 0; i < 20; i++) {
        const isOxygenated = i >= 10;
        const m = new THREE.Mesh(
          dropGeo,
          new THREE.MeshBasicMaterial({ color: isOxygenated ? 0xfca5a5 : 0x93c5fd })
        );
        heartGroup.add(m);
        bloodDrops.push({ mesh: m, side: isOxygenated ? 'left' : 'right', t: (i % 10) / 10 });
      }

      return {
        onFrame(delta, elapsed) {
          const freq = bpm / 60;
          const beat = Math.pow(Math.max(0, Math.sin(elapsed * Math.PI * freq)), 4);
          const ventScale = 1 + beat * 0.11;
          const atrScale = 1 + (1 - beat) * 0.06;

          rightVentricle.scale.set(0.9 * ventScale, 1.25 * ventScale, 0.85 * ventScale);
          leftVentricle.scale.set(0.95 * ventScale, 1.35 * ventScale, 0.9 * ventScale);
          rightAtrium.scale.setScalar(atrScale);
          leftAtrium.scale.setScalar(atrScale);

          const rightOpacity = focusSide === 'left' ? 0.25 : 1.0;
          const leftOpacity = focusSide === 'right' ? 0.25 : 1.0;
          [rightAtrium, rightVentricle, pulm].forEach(m => {
            m.material.transparent = rightOpacity < 1;
            m.material.opacity = rightOpacity;
          });
          [leftAtrium, leftVentricle, aorta].forEach(m => {
            m.material.transparent = leftOpacity < 1;
            m.material.opacity = leftOpacity;
          });

          bloodDrops.forEach(d => {
            d.t = (d.t + delta * freq * 0.45) % 1;
            const xBase = d.side === 'right' ? -0.68 : 0.68;
            const yPath = 1.4 - d.t * 2.4;
            const zOff = Math.sin(d.t * Math.PI) * 1.15;
            d.mesh.position.set(xBase + (d.side === 'right' ? -0.15 : 0.15), yPath, zOff);
            d.mesh.visible = focusSide === 'all' || focusSide === d.side;
          });
        }
      };
    },
    { cameraPosition: [0, 0.8, 6.2] }
  );

  stageEl.querySelector('.js-in-bpm').addEventListener('input', e => {
    bpm = Number(e.target.value);
    stageEl.querySelector('.js-val-bpm').textContent = `${bpm} BPM`;
    stageEl.querySelector('.js-out-hbpm').textContent = `${bpm} BPM`;
  });
  stageEl.querySelector('.js-in-hview').addEventListener('change', e => {
    focusSide = e.target.value;
  });
  ui.pauseBtn.addEventListener('click', () => {
    ui.pauseBtn.textContent = ctrl.togglePause() ? 'Resume' : 'Pause';
  });
  ui.resetBtn.addEventListener('click', () => ctrl.reset());

  return ctrl;
}

/* ==========================================================================
   5. SOLAR SYSTEM 3D OBSERVATORY (Orbiting & Clickable Planets)
   ========================================================================== */
export function mountSolarSystemScene(stageEl) {
  const PLANETS = [
    { name: 'Mercury', r: 1.5, size: 0.14, color: 0x9ca3af, speed: 1.6, au: '0.39 AU', period: '88 days', moons: 0 },
    { name: 'Venus', r: 2.1, size: 0.21, color: 0xfbbf24, speed: 1.15, au: '0.72 AU', period: '225 days', moons: 0 },
    { name: 'Earth', r: 2.8, size: 0.23, color: 0x3b82f6, speed: 0.9, au: '1.00 AU', period: '365 days', moons: 1 },
    { name: 'Mars', r: 3.5, size: 0.17, color: 0xef4444, speed: 0.72, au: '1.52 AU', period: '687 days', moons: 2 },
    { name: 'Jupiter', r: 4.7, size: 0.48, color: 0xd97706, speed: 0.42, au: '5.20 AU', period: '11.9 yrs', moons: 95 },
    { name: 'Saturn', r: 6.0, size: 0.40, color: 0xeab308, speed: 0.30, au: '9.58 AU', period: '29.5 yrs', moons: 146, rings: true },
    { name: 'Uranus', r: 7.2, size: 0.29, color: 0x22d3ee, speed: 0.20, au: '19.2 AU', period: '84 yrs', moons: 28 },
    { name: 'Neptune', r: 8.3, size: 0.28, color: 0x4f46e5, speed: 0.15, au: '30.1 AU', period: '165 yrs', moons: 16 }
  ];

  const ui = buildLabChrome(
    stageEl,
    '3D Solar System Orbital Observatory (Click Any Planet)',
    '3D Astronomy Lab',
    `
      <div class="nx-control-field">
        <label>Orbital Speed <span class="mono js-val-sspd">1.0×</span></label>
        <input type="range" class="js-in-sspd" min="0.1" max="3.0" step="0.1" value="1.0" />
      </div>
      <div class="nx-control-field">
        <label>Inspect Planet</label>
        <select class="js-in-splanet">
          ${PLANETS.map((p, i) => `<option value="${i}" ${i === 2 ? 'selected' : ''}>${p.name}</option>`).join('')}
        </select>
      </div>
    `,
    `
      <div class="nx-telemetry-item"><span>Selected Body</span><strong class="js-out-pname">Earth</strong></div>
      <div class="nx-telemetry-item"><span>Distance from Sun</span><strong class="js-out-pau">1.00 AU</strong></div>
      <div class="nx-telemetry-item"><span>Orbital Period</span><strong class="js-out-pper">365 days</strong></div>
      <div class="nx-telemetry-item"><span>Known Moons</span><strong class="js-out-pmoon">1</strong></div>
    `
  );

  let speedMult = 1.0;
  let selectedIdx = 2;

  const ctrl = createThreeScene(
    ui.canvasWrap,
    ({ THREE, scene, camera, renderer }) => {
      scene.add(new THREE.AmbientLight(0xffffff, 0.35));
      const sunLight = new THREE.PointLight(0xfffbeb, 40, 45);
      scene.add(sunLight);

      const sun = new THREE.Mesh(
        new THREE.SphereGeometry(0.85, 32, 32),
        new THREE.MeshBasicMaterial({ color: 0xfde047 })
      );
      scene.add(sun);

      const planetEntries = PLANETS.map((p, idx) => {
        const orbitRing = new THREE.Mesh(
          new THREE.RingGeometry(p.r - 0.015, p.r + 0.015, 96),
          new THREE.MeshBasicMaterial({ color: 0x334155, side: THREE.DoubleSide, transparent: true, opacity: 0.55 })
        );
        orbitRing.rotation.x = Math.PI / 2;
        scene.add(orbitRing);

        const mesh = new THREE.Mesh(
          new THREE.SphereGeometry(p.size, 24, 24),
          new THREE.MeshStandardMaterial({ color: p.color, roughness: 0.65 })
        );
        mesh.userData = { idx };
        if (p.rings) {
          const satRing = new THREE.Mesh(
            new THREE.RingGeometry(p.size * 1.35, p.size * 2.1, 48),
            new THREE.MeshBasicMaterial({ color: 0xfde68a, side: THREE.DoubleSide, transparent: true, opacity: 0.7 })
          );
          satRing.rotation.x = Math.PI / 2.4;
          mesh.add(satRing);
        }
        scene.add(mesh);
        return { mesh, data: p, angle: idx * 0.9 };
      });

      function selectPlanet(idx) {
        selectedIdx = idx;
        const p = PLANETS[idx];
        stageEl.querySelector('.js-in-splanet').value = String(idx);
        stageEl.querySelector('.js-out-pname').textContent = p.name;
        stageEl.querySelector('.js-out-pau').textContent = p.au;
        stageEl.querySelector('.js-out-pper').textContent = p.period;
        stageEl.querySelector('.js-out-pmoon').textContent = String(p.moons);
      }

      const raycaster = new THREE.Raycaster();
      const pointer = new THREE.Vector2();
      const meshes = planetEntries.map(e => e.mesh);

      function onDown(ev) {
        const rect = renderer.domElement.getBoundingClientRect();
        pointer.x = ((ev.clientX - rect.left) / rect.width) * 2 - 1;
        pointer.y = -((ev.clientY - rect.top) / rect.height) * 2 + 1;
        raycaster.setFromCamera(pointer, camera);
        const hits = raycaster.intersectObjects(meshes, false);
        if (hits.length > 0) {
          selectPlanet(hits[0].object.userData.idx);
        }
      }
      renderer.domElement.addEventListener('pointerdown', onDown);
      selectPlanet(selectedIdx);

      stageEl.querySelector('.js-in-splanet').addEventListener('change', e => {
        selectPlanet(Number(e.target.value));
      });

      return {
        onFrame(delta) {
          planetEntries.forEach((e, idx) => {
            e.angle += delta * e.data.speed * speedMult * 0.65;
            e.mesh.position.set(Math.cos(e.angle) * e.data.r, 0, Math.sin(e.angle) * e.data.r);
            e.mesh.rotation.y += delta * 0.8;
            e.mesh.scale.setScalar(idx === selectedIdx ? 1.35 : 1.0);
          });
        },
        onDispose() {
          renderer.domElement.removeEventListener('pointerdown', onDown);
        }
      };
    },
    { cameraPosition: [0, 7.2, 11.8], target: [0, 0, 0] }
  );

  stageEl.querySelector('.js-in-sspd').addEventListener('input', e => {
    speedMult = Number(e.target.value);
    stageEl.querySelector('.js-val-sspd').textContent = `${speedMult.toFixed(1)}×`;
  });
  ui.pauseBtn.addEventListener('click', () => {
    ui.pauseBtn.textContent = ctrl.togglePause() ? 'Resume' : 'Pause';
  });
  ui.resetBtn.addEventListener('click', () => ctrl.reset());

  return ctrl;
}

/* ==========================================================================
   6. 3D ELECTRIC MOTOR (Stator Magnets, Rotating Armature, Commutator)
   ========================================================================== */
export function mountElectricMotorScene(stageEl) {
  const ui = buildLabChrome(
    stageEl,
    '3D DC Electric Motor Rotor & Magnetic Torque',
    '3D Engineering Lab',
    `
      <div class="nx-control-field">
        <label>Supply Voltage <span class="mono js-val-mv">12 V</span></label>
        <input type="range" class="js-in-mv" min="0" max="24" step="2" value="12" />
      </div>
      <div class="nx-control-field">
        <label>Current Direction</label>
        <button type="button" class="nx-btn nx-btn-sm nx-btn-primary js-in-mrev">Direction: Forward</button>
      </div>
    `,
    `
      <div class="nx-telemetry-item"><span>Shaft Speed</span><strong class="js-out-mrpm">1,440 RPM</strong></div>
      <div class="nx-telemetry-item"><span>Polarity</span><strong class="js-out-mpol">Clockwise</strong></div>
      <div class="nx-telemetry-item"><span>Principle</span><strong>Lorentz Force (F = ILB)</strong></div>
    `
  );

  let volts = 12;
  let dir = 1;

  const ctrl = createThreeScene(
    ui.canvasWrap,
    ({ THREE, scene, camera, renderer }) => {
      scene.add(new THREE.AmbientLight(0xffffff, 0.7));
      const light = new THREE.DirectionalLight(0xffffff, 2.0);
      light.position.set(5, 7, 5);
      scene.add(light);

      // Stator magnets (N red, S blue)
      const north = new THREE.Mesh(
        new THREE.BoxGeometry(1.1, 2.4, 2.4),
        new THREE.MeshStandardMaterial({ color: 0xef4444, roughness: 0.4 })
      );
      north.position.set(-2.4, 0, 0);
      const south = new THREE.Mesh(
        new THREE.BoxGeometry(1.1, 2.4, 2.4),
        new THREE.MeshStandardMaterial({ color: 0x3b82f6, roughness: 0.4 })
      );
      south.position.set(2.4, 0, 0);
      scene.add(north, south);

      // Magnetic flux lines (North -> South)
      for (const yFlux of [-0.65, 0, 0.65]) {
        const flux = new THREE.ArrowHelper(new THREE.Vector3(1, 0, 0), new THREE.Vector3(-1.8, yFlux, -1.35), 3.6, 0x38bdf8, 0.22, 0.12);
        scene.add(flux);
      }

      // Rotor coil assembly
      const rotor = new THREE.Group();
      const shaft = new THREE.Mesh(
        new THREE.CylinderGeometry(0.1, 0.1, 4.4, 16),
        new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.8 })
      );
      shaft.rotation.x = Math.PI / 2;
      const coil = new THREE.Mesh(
        new THREE.BoxGeometry(2.2, 0.22, 1.8),
        new THREE.MeshStandardMaterial({ color: 0xd97706, metalness: 0.65, roughness: 0.25 })
      );
      const comm = new THREE.Mesh(
        new THREE.CylinderGeometry(0.32, 0.32, 0.45, 20),
        new THREE.MeshStandardMaterial({ color: 0xfbbf24, metalness: 0.7 })
      );
      comm.rotation.x = Math.PI / 2;
      comm.position.z = 1.65;

      // Torque force arrows attached to left & right coil edges
      const torqueUp = new THREE.ArrowHelper(new THREE.Vector3(0, 1, 0), new THREE.Vector3(-1.1, 0.15, 0), 0.9, 0x10b981, 0.22, 0.14);
      const torqueDown = new THREE.ArrowHelper(new THREE.Vector3(0, -1, 0), new THREE.Vector3(1.1, -0.15, 0), 0.9, 0x10b981, 0.22, 0.14);
      rotor.add(shaft, coil, comm, torqueUp, torqueDown);
      scene.add(rotor);

      // Stationary carbon brushes contacting commutator
      const brushL = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.24, 0.35), new THREE.MeshStandardMaterial({ color: 0x1e293b }));
      brushL.position.set(-0.46, 0, 1.65);
      const brushR = brushL.clone();
      brushR.position.x = 0.46;
      scene.add(brushL, brushR);

      return {
        onFrame(delta) {
          const radPerSec = (volts / 12) * 4.2 * dir;
          rotor.rotation.z += delta * radPerSec;
          const torqueLen = Math.max(0.2, (volts / 24) * 1.3);
          torqueUp.setDirection(new THREE.Vector3(0, dir, 0));
          torqueDown.setDirection(new THREE.Vector3(0, -dir, 0));
          torqueUp.setLength(torqueLen, 0.22, 0.14);
          torqueDown.setLength(torqueLen, 0.22, 0.14);
          torqueUp.visible = volts > 0;
          torqueDown.visible = volts > 0;
          stageEl.querySelector('.js-out-mrpm').textContent = `${Math.round((volts / 24) * 2880)} RPM`;
          stageEl.querySelector('.js-out-mpol').textContent = volts === 0 ? 'Stopped' : (dir > 0 ? 'Forward' : 'Reversed');
        }
      };
    },
    { cameraPosition: [0, 2.8, 6.2] }
  );

  stageEl.querySelector('.js-in-mv').addEventListener('input', e => {
    volts = Number(e.target.value);
    stageEl.querySelector('.js-val-mv').textContent = `${volts} V`;
  });
  const revBtn = stageEl.querySelector('.js-in-mrev');
  revBtn.addEventListener('click', () => {
    dir *= -1;
    revBtn.textContent = dir > 0 ? 'Direction: Forward' : 'Direction: Reversed';
  });
  ui.pauseBtn.addEventListener('click', () => {
    ui.pauseBtn.textContent = ctrl.togglePause() ? 'Resume' : 'Pause';
  });
  ui.resetBtn.addEventListener('click', () => ctrl.reset());

  return ctrl;
}

/* ==========================================================================
   7. EARTH INTERIOR CUTAWAY 3D (Core, Outer Core, Mantle, Crust)
   ========================================================================== */
export function mountEarthScene(stageEl) {
  const LAYERS = [
    { name: 'Full Cutaway', depth: '0–6,371 km', temp: '15°C to 5,500°C', state: '4 Concentric Layers' },
    { name: 'Inner Core', depth: '5,150–6,371 km', temp: '~5,400 °C', state: 'Solid Iron-Nickel' },
    { name: 'Outer Core', depth: '2,890–5,150 km', temp: '4,000–5,000 °C', state: 'Liquid Metal (Dynamo)' },
    { name: 'Mantle', depth: '35–2,890 km', temp: '1,000–3,700 °C', state: 'Convecting Silicate Rock' },
    { name: 'Crust & Plates', depth: '0–70 km', temp: 'Surface to 400 °C', state: 'Brittle Tectonic Plates' }
  ];

  const ui = buildLabChrome(
    stageEl,
    "3D Earth Structure & Tectonic Layers",
    '3D Geography Lab',
    `
      <div class="nx-control-field">
        <label>Inspect Layer</label>
        <select class="js-in-elayer">
          ${LAYERS.map((l, i) => `<option value="${i}">${l.name}</option>`).join('')}
        </select>
      </div>
    `,
    `
      <div class="nx-telemetry-item"><span>Selected Layer</span><strong class="js-out-lname">Full Cutaway</strong></div>
      <div class="nx-telemetry-item"><span>Depth Range</span><strong class="js-out-ldepth">0–6,371 km</strong></div>
      <div class="nx-telemetry-item"><span>Temperature</span><strong class="js-out-ltemp">15°C to 5,500°C</strong></div>
      <div class="nx-telemetry-item"><span>Physical State</span><strong class="js-out-lstate">4 Concentric Layers</strong></div>
    `
  );

  let activeLayer = 0;

  const ctrl = createThreeScene(
    ui.canvasWrap,
    ({ THREE, scene, camera, renderer }) => {
      scene.add(new THREE.AmbientLight(0xffffff, 0.7));
      const light = new THREE.DirectionalLight(0xffffff, 2.0);
      light.position.set(5, 6, 6);
      scene.add(light);

      const earthGroup = new THREE.Group();
      scene.add(earthGroup);

      // Cutaway 3/4 spheres (phiLength = 1.5 * Math.PI)
      const innerCore = new THREE.Mesh(
        new THREE.SphereGeometry(0.65, 32, 32),
        new THREE.MeshStandardMaterial({ color: 0xfef08a, emissive: 0xf59e0b, emissiveIntensity: 0.75 })
      );
      const outerCore = new THREE.Mesh(
        new THREE.SphereGeometry(1.15, 32, 32, 0, Math.PI * 1.5),
        new THREE.MeshStandardMaterial({ color: 0xf97316, emissive: 0xea580c, emissiveIntensity: 0.35, side: THREE.DoubleSide })
      );
      const mantle = new THREE.Mesh(
        new THREE.SphereGeometry(1.75, 32, 32, 0, Math.PI * 1.5),
        new THREE.MeshStandardMaterial({ color: 0xb91c1c, roughness: 0.75, side: THREE.DoubleSide })
      );
      const crust = new THREE.Mesh(
        new THREE.SphereGeometry(1.92, 32, 32, 0, Math.PI * 1.5),
        new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.65, side: THREE.DoubleSide })
      );

      earthGroup.add(innerCore, outerCore, mantle, crust);
      const layerMeshes = [null, innerCore, outerCore, mantle, crust];

      return {
        onFrame(delta) {
          earthGroup.rotation.y += delta * 0.28;
          layerMeshes.forEach((m, idx) => {
            if (!m) return;
            const visible = activeLayer === 0 || activeLayer === idx;
            m.visible = visible;
          });
        }
      };
    },
    { cameraPosition: [3.2, 2.4, 4.4] }
  );

  stageEl.querySelector('.js-in-elayer').addEventListener('change', e => {
    activeLayer = Number(e.target.value);
    const l = LAYERS[activeLayer];
    stageEl.querySelector('.js-out-lname').textContent = l.name;
    stageEl.querySelector('.js-out-ldepth').textContent = l.depth;
    stageEl.querySelector('.js-out-ltemp').textContent = l.temp;
    stageEl.querySelector('.js-out-lstate').textContent = l.state;
  });
  ui.pauseBtn.addEventListener('click', () => {
    ui.pauseBtn.textContent = ctrl.togglePause() ? 'Resume' : 'Pause';
  });
  ui.resetBtn.addEventListener('click', () => ctrl.reset());

  return ctrl;
}
