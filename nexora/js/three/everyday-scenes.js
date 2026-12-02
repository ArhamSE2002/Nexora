// Nexora Everyday Science 3D Three.js Laboratories
// 11 dedicated WebGL 3D simulations covering batteries, solar cells, refrigerators,
// air conditioners, car powertrains, aircraft aerodynamics, GPS trilateration,
// cellular handoffs, internet packet routing, camera optics, and fiber optics.

import { createThreeScene } from './scene-manager.js';

function buildLabChrome(stageEl, title, badgeText, controlsHtml, telemetryHtml) {
  stageEl.innerHTML = `
    <div class="nx-lab-stage">
      <div class="nx-lab-topbar">
        <div style="display:flex;align-items:center;gap:10px;">
          <span class="nx-tag">${badgeText}</span>
          <strong style="font-size:14.5px;">${title}</strong>
        </div>
        <div style="display:flex;gap:8px;">
          <button type="button" class="nx-btn nx-btn-sm nx-btn-outline-dark js-lab-pause">Pause</button>
          <button type="button" class="nx-btn nx-btn-sm nx-btn-outline-dark js-lab-reset">Reset</button>
        </div>
      </div>
      <div class="nx-lab-canvas-box js-lab-canvas"></div>
      <div class="nx-lab-controls">${controlsHtml}</div>
      <div class="nx-telemetry-bar">${telemetryHtml}</div>
    </div>
  `;
  return {
    canvasWrap: stageEl.querySelector('.js-lab-canvas'),
    pauseBtn: stageEl.querySelector('.js-lab-pause'),
    resetBtn: stageEl.querySelector('.js-lab-reset')
  };
}

function wirePauseReset(ui, ctrl) {
  ui.pauseBtn.addEventListener('click', () => {
    ui.pauseBtn.textContent = ctrl.togglePause() ? 'Resume' : 'Pause';
  });
  ui.resetBtn.addEventListener('click', () => ctrl.reset());
}

/* ==========================================================================
   1. HOW BATTERIES WORK — 3D Electrochemical Cell (Li+ Ions & External e-)
   ========================================================================== */
export function mountBattery3DScene(stageEl) {
  const ui = buildLabChrome(
    stageEl,
    '3D Lithium-Ion Cell: Anode, Separator, Cathode & External Load',
    '3D Electrochemistry',
    `
      <div class="nx-control-field">
        <label>Operating Mode</label>
        <select class="js-in-bmode">
          <option value="discharge" selected>Discharging (Powering Load)</option>
          <option value="charge">Charging (External Supply)</option>
        </select>
      </div>
      <div class="nx-control-field">
        <label>Current Rate <span class="mono js-val-bcurr">1.0 C (30 A)</span></label>
        <input type="range" class="js-in-bcurr" min="0.2" max="2.5" step="0.1" value="1.0" />
      </div>
    `,
    `
      <div class="nx-telemetry-item"><span>Ion Flow (Inside Cell)</span><strong class="js-out-bion">Anode → Cathode</strong></div>
      <div class="nx-telemetry-item"><span>Electron Flow (Wire)</span><strong class="js-out-belec">Anode → Load → Cathode</strong></div>
      <div class="nx-telemetry-item"><span>Cell Voltage</span><strong class="js-out-bv">3.28 V (LFP)</strong></div>
    `
  );

  let mode = 'discharge';
  let cRate = 1.0;

  const ctrl = createThreeScene(
    ui.canvasWrap,
    ({ THREE, scene }) => {
      scene.add(new THREE.AmbientLight(0xffffff, 0.75));
      const key = new THREE.DirectionalLight(0xffffff, 2.0);
      key.position.set(5, 7, 6);
      scene.add(key);

      // Electrolyte glass tank
      const tank = new THREE.Mesh(
        new THREE.BoxGeometry(5.6, 2.8, 2.6),
        new THREE.MeshPhysicalMaterial({ color: 0xe0f2fe, transmission: 0.75, roughness: 0.1, transparent: true, opacity: 0.35 })
      );
      tank.position.y = -0.3;
      scene.add(tank);

      // Anode (Copper/Graphite left) & Cathode (LFP Emerald right)
      const anode = new THREE.Mesh(
        new THREE.BoxGeometry(0.65, 2.3, 2.1),
        new THREE.MeshStandardMaterial({ color: 0xd97706, metalness: 0.45, roughness: 0.35 })
      );
      anode.position.set(-1.95, -0.3, 0);

      const cathode = new THREE.Mesh(
        new THREE.BoxGeometry(0.65, 2.3, 2.1),
        new THREE.MeshStandardMaterial({ color: 0x10b981, metalness: 0.2, roughness: 0.45 })
      );
      cathode.position.set(1.95, -0.3, 0);

      // Porous separator membrane in middle
      const separator = new THREE.Mesh(
        new THREE.BoxGeometry(0.14, 2.4, 2.2),
        new THREE.MeshStandardMaterial({ color: 0xf8fafc, transparent: true, opacity: 0.45 })
      );
      separator.position.set(0, -0.3, 0);
      scene.add(anode, cathode, separator);

      // External wire loop above cell
      const wireCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(-1.95, 0.85, 0),
        new THREE.Vector3(-1.95, 2.15, 0),
        new THREE.Vector3(1.95, 2.15, 0),
        new THREE.Vector3(1.95, 0.85, 0)
      ]);
      const wire = new THREE.Mesh(
        new THREE.TubeGeometry(wireCurve, 32, 0.055, 8, false),
        new THREE.MeshStandardMaterial({ color: 0xf59e0b, metalness: 0.7, roughness: 0.3 })
      );
      scene.add(wire);

      // Glowing load bulb at top center
      const bulbMat = new THREE.MeshStandardMaterial({ color: 0xfef08a, emissive: 0xf59e0b, emissiveIntensity: 1.0 });
      const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.36, 20, 20), bulbMat);
      bulb.position.set(0, 2.15, 0);
      scene.add(bulb);

      // Li+ ions inside electrolyte
      const ions = [];
      const ionGeo = new THREE.SphereGeometry(0.11, 14, 14);
      const ionMat = new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x0284c7, emissiveIntensity: 0.65 });
      for (let i = 0; i < 16; i++) {
        const m = new THREE.Mesh(ionGeo, ionMat);
        scene.add(m);
        ions.push({ mesh: m, t: i / 16, y: -1.1 + (i % 4) * 0.55, z: -0.6 + Math.floor(i / 4) * 0.4 });
      }

      // Electrons along external wire
      const electrons = [];
      const eGeo = new THREE.SphereGeometry(0.08, 10, 10);
      const eMat = new THREE.MeshBasicMaterial({ color: 0xfde047 });
      for (let i = 0; i < 14; i++) {
        const m = new THREE.Mesh(eGeo, eMat);
        scene.add(m);
        electrons.push({ mesh: m, t: i / 14 });
      }

      return {
        onFrame(delta) {
          const dir = mode === 'discharge' ? 1 : -1;
          const speed = cRate * 0.32 * dir;

          ions.forEach(ion => {
            ion.t = (ion.t + delta * speed + 1) % 1;
            ion.mesh.position.set(-1.6 + ion.t * 3.2, ion.y, ion.z);
          });

          electrons.forEach(el => {
            el.t = (el.t + delta * speed * 1.15 + 1) % 1;
            wireCurve.getPoint(el.t, el.mesh.position);
          });

          bulbMat.emissiveIntensity = mode === 'discharge' ? 0.4 + cRate * 0.7 : 0.15;
        }
      };
    },
    { cameraPosition: [0, 1.4, 7.2], target: [0, 0.35, 0] }
  );

  stageEl.querySelector('.js-in-bmode').addEventListener('change', e => {
    mode = e.target.value;
    const isDis = mode === 'discharge';
    stageEl.querySelector('.js-out-bion').textContent = isDis ? 'Anode → Cathode' : 'Cathode → Anode';
    stageEl.querySelector('.js-out-belec').textContent = isDis ? 'Anode → Load → Cathode' : 'Charger → Anode';
    stageEl.querySelector('.js-out-bv').textContent = isDis ? '3.28 V (Delivering)' : '3.60 V (Charging)';
  });
  stageEl.querySelector('.js-in-bcurr').addEventListener('input', e => {
    cRate = Number(e.target.value);
    stageEl.querySelector('.js-val-bcurr').textContent = `${cRate.toFixed(1)} C (${Math.round(cRate * 30)} A)`;
  });
  wirePauseReset(ui, ctrl);
  return ctrl;
}

/* ==========================================================================
   2. HOW SOLAR PANELS WORK — 3D Silicon P-N Junction & Photons
   ========================================================================== */
export function mountSolarPanel3DScene(stageEl) {
  const ui = buildLabChrome(
    stageEl,
    '3D Photovoltaic Silicon Wafer & P-N Junction',
    '3D Solar Lab',
    `
      <div class="nx-control-field">
        <label>Sunlight Irradiance <span class="mono js-val-sirr">900 W/m²</span></label>
        <input type="range" class="js-in-sirr" min="100" max="1100" step="50" value="900" />
      </div>
      <div class="nx-control-field">
        <label>Panel Tilt Angle <span class="mono js-val-stilt">30°</span></label>
        <input type="range" class="js-in-stilt" min="0" max="75" step="5" value="30" />
      </div>
    `,
    `
      <div class="nx-telemetry-item"><span>Effective Angle Factor</span><strong class="js-out-sang">100%</strong></div>
      <div class="nx-telemetry-item"><span>Panel Output Power</span><strong class="js-out-spwr">360 W</strong></div>
      <div class="nx-telemetry-item"><span>Junction Action</span><strong>Photons → Electron-Hole Pairs</strong></div>
    `
  );

  let irradiance = 900;
  let tiltDeg = 30;

  const ctrl = createThreeScene(
    ui.canvasWrap,
    ({ THREE, scene }) => {
      scene.add(new THREE.AmbientLight(0xffffff, 0.7));
      const sunLight = new THREE.DirectionalLight(0xfef08a, 2.2);
      sunLight.position.set(-4, 8, 4);
      scene.add(sunLight);

      const panelGroup = new THREE.Group();
      scene.add(panelGroup);

      // P-type bottom layer, depletion barrier, N-type top layer, protective glass
      const pLayer = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.45, 2.8), new THREE.MeshStandardMaterial({ color: 0x9f1239, roughness: 0.5 }));
      pLayer.position.y = -0.35;

      const junction = new THREE.Mesh(new THREE.BoxGeometry(4.42, 0.14, 2.82), new THREE.MeshStandardMaterial({ color: 0xf59e0b, emissive: 0xd97706, emissiveIntensity: 0.35 }));
      junction.position.y = -0.05;

      const nLayer = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.32, 2.8), new THREE.MeshStandardMaterial({ color: 0x1d4ed8, roughness: 0.35 }));
      nLayer.position.y = 0.2;

      const glass = new THREE.Mesh(
        new THREE.BoxGeometry(4.48, 0.12, 2.88),
        new THREE.MeshPhysicalMaterial({ color: 0xe0f2fe, transmission: 0.75, roughness: 0.05, transparent: true, opacity: 0.45 })
      );
      glass.position.y = 0.45;

      panelGroup.add(pLayer, junction, nLayer, glass);

      // Silver grid busbars
      for (let i = -1.6; i <= 1.61; i += 0.8) {
        const bar = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.03, 2.75), new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.9 }));
        bar.position.set(i, 0.37, 0);
        panelGroup.add(bar);
      }

      // Incoming photon spheres
      const photons = [];
      const phGeo = new THREE.SphereGeometry(0.09, 12, 12);
      const phMat = new THREE.MeshBasicMaterial({ color: 0xfde047 });
      for (let i = 0; i < 18; i++) {
        const m = new THREE.Mesh(phGeo, phMat);
        scene.add(m);
        photons.push({ mesh: m, t: i / 18, x: -1.8 + (i % 6) * 0.72, z: -0.9 + Math.floor(i / 6) * 0.9 });
      }

      // Liberated electrons rising through N-layer
      const electrons = [];
      const eGeo = new THREE.SphereGeometry(0.075, 10, 10);
      const eMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8 });
      for (let i = 0; i < 12; i++) {
        const m = new THREE.Mesh(eGeo, eMat);
        panelGroup.add(m);
        electrons.push({ mesh: m, t: i / 12, z: -0.8 + (i % 3) * 0.8 });
      }

      function updateTelemetry() {
        const optimalSunAngle = 30;
        const cosFactor = Math.max(0.2, Math.cos(((tiltDeg - optimalSunAngle) * Math.PI) / 180));
        const watts = (irradiance / 1000) * 400 * cosFactor;
        stageEl.querySelector('.js-out-sang').textContent = `${Math.round(cosFactor * 100)}%`;
        stageEl.querySelector('.js-out-spwr').textContent = `${Math.round(watts)} W`;
      }
      updateTelemetry();

      return {
        onFrame(delta) {
          const targetRotZ = -((tiltDeg - 30) * Math.PI) / 180 * 0.65;
          panelGroup.rotation.z += (targetRotZ - panelGroup.rotation.z) * 0.1;

          const pSpeed = 0.35 + (irradiance / 1100) * 0.85;
          photons.forEach(p => {
            p.t = (p.t + delta * pSpeed) % 1;
            p.mesh.position.set(p.x - (1 - p.t) * 1.4, 3.6 - p.t * 3.4, p.z);
          });

          electrons.forEach(e => {
            e.t = (e.t + delta * pSpeed * 0.9) % 1;
            e.mesh.position.set(-2.0 + e.t * 4.0, 0.25, e.z);
          });

          updateTelemetry();
        }
      };
    },
    { cameraPosition: [0, 3.2, 6.8], target: [0, 0.3, 0] }
  );

  stageEl.querySelector('.js-in-sirr').addEventListener('input', e => {
    irradiance = Number(e.target.value);
    stageEl.querySelector('.js-val-sirr').textContent = `${irradiance} W/m²`;
  });
  stageEl.querySelector('.js-in-stilt').addEventListener('input', e => {
    tiltDeg = Number(e.target.value);
    stageEl.querySelector('.js-val-stilt').textContent = `${tiltDeg}°`;
  });
  wirePauseReset(ui, ctrl);
  return ctrl;
}

/* ==========================================================================
   3. HOW REFRIGERATORS WORK — 3D Vapor-Compression Heat Pump Cycle
   ========================================================================== */
export function mountRefrigerator3DScene(stageEl) {
  const ui = buildLabChrome(
    stageEl,
    '3D Refrigerator Vapor-Compression Cycle',
    '3D Thermodynamics',
    `
      <div class="nx-control-field">
        <label>Target Inside Temp <span class="mono js-val-rtemp">4 °C</span></label>
        <input type="range" class="js-in-rtemp" min="1" max="10" step="1" value="4" />
      </div>
      <div class="nx-control-field">
        <label>Cabinet Door</label>
        <button type="button" class="nx-btn nx-btn-sm nx-btn-primary js-in-rdoor">Door: Closed</button>
      </div>
    `,
    `
      <div class="nx-telemetry-item"><span>Evaporator (Inside)</span><strong class="js-out-revap">-14 °C Cold Liquid→Gas</strong></div>
      <div class="nx-telemetry-item"><span>Condenser (Rear)</span><strong class="js-out-rcond">+48 °C Heat Rejected</strong></div>
      <div class="nx-telemetry-item"><span>Compressor Load</span><strong class="js-out-rload">Normal (95 W)</strong></div>
    `
  );

  let targetTemp = 4;
  let doorOpen = false;

  const ctrl = createThreeScene(
    ui.canvasWrap,
    ({ THREE, scene }) => {
      scene.add(new THREE.AmbientLight(0xffffff, 0.75));
      const dir = new THREE.DirectionalLight(0xffffff, 1.8);
      dir.position.set(5, 7, 6);
      scene.add(dir);

      // Cabinet frame (translucent icy chamber)
      const cabEdges = new THREE.LineSegments(
        new THREE.EdgesGeometry(new THREE.BoxGeometry(2.4, 3.6, 2.0)),
        new THREE.LineBasicMaterial({ color: 0x38bdf8 })
      );
      const coldBox = new THREE.Mesh(
        new THREE.BoxGeometry(2.3, 3.4, 1.8),
        new THREE.MeshStandardMaterial({ color: 0x0284c7, transparent: true, opacity: 0.16 })
      );
      scene.add(cabEdges, coldBox);

      // Door panel
      const door = new THREE.Mesh(
        new THREE.BoxGeometry(2.35, 3.5, 0.12),
        new THREE.MeshStandardMaterial({ color: 0x334155, transparent: true, opacity: 0.35 })
      );
      door.position.set(0, 0, 1.0);
      scene.add(door);

      // Compressor at bottom-rear
      const comp = new THREE.Mesh(
        new THREE.CylinderGeometry(0.42, 0.42, 0.7, 20),
        new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.7 })
      );
      comp.position.set(0, -1.65, -1.35);
      scene.add(comp);

      // Refrigerant Closed Loop Tube (Evaporator inside -> Compressor -> Condenser outside -> Valve)
      const loopCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(-0.7, 1.1, 0),
        new THREE.Vector3(0.7, 1.1, 0),
        new THREE.Vector3(0.7, -0.4, 0),
        new THREE.Vector3(0.4, -1.65, -1.35),
        new THREE.Vector3(-0.6, -0.8, -1.35),
        new THREE.Vector3(-0.6, 1.2, -1.35),
        new THREE.Vector3(-0.7, 1.1, -0.5)
      ], true);

      const tube = new THREE.Mesh(
        new THREE.TubeGeometry(loopCurve, 80, 0.06, 8, true),
        new THREE.MeshStandardMaterial({ color: 0x94a3b8, transparent: true, opacity: 0.45 })
      );
      scene.add(tube);

      // Refrigerant beads changing color by temperature phase
      const beads = [];
      const bGeo = new THREE.SphereGeometry(0.11, 12, 12);
      for (let i = 0; i < 20; i++) {
        const m = new THREE.Mesh(bGeo, new THREE.MeshBasicMaterial({ color: 0x38bdf8 }));
        scene.add(m);
        beads.push({ mesh: m, t: i / 20 });
      }

      return {
        onFrame(delta) {
          const loadMult = (doorOpen ? 1.85 : 1.0) * (1 + (8 - targetTemp) * 0.08);
          comp.rotation.y += delta * 3.5 * loadMult;
          door.rotation.y += ((doorOpen ? -1.1 : 0) - door.rotation.y) * 0.1;
          door.position.x = doorOpen ? -1.1 : 0;
          door.position.z = doorOpen ? 1.8 : 1.0;

          beads.forEach(b => {
            b.t = (b.t + delta * 0.22 * loadMult) % 1;
            loopCurve.getPoint(b.t, b.mesh.position);
            // Color shift: 0..0.4 inside evaporator (cyan), 0.4..0.85 compressor/condenser (hot orange/red)
            if (b.t < 0.4) b.mesh.material.color.setHex(0x38bdf8);
            else if (b.t < 0.85) b.mesh.material.color.setHex(0xf97316);
            else b.mesh.material.color.setHex(0xa855f7); // expansion valve drop
          });

          const watts = Math.round(75 * loadMult);
          stageEl.querySelector('.js-out-rload').textContent = `${doorOpen ? 'High Heat Load' : 'Steady'} (${watts} W)`;
        }
      };
    },
    { cameraPosition: [4.2, 2.2, 5.2] }
  );

  stageEl.querySelector('.js-in-rtemp').addEventListener('input', e => {
    targetTemp = Number(e.target.value);
    stageEl.querySelector('.js-val-rtemp').textContent = `${targetTemp} °C`;
  });
  const doorBtn = stageEl.querySelector('.js-in-rdoor');
  doorBtn.addEventListener('click', () => {
    doorOpen = !doorOpen;
    doorBtn.textContent = doorOpen ? 'Door: Open (Heat Entering)' : 'Door: Closed';
  });
  wirePauseReset(ui, ctrl);
  return ctrl;
}

/* ==========================================================================
   4. HOW AIR CONDITIONERS WORK — 3D Split Indoor & Outdoor Units
   ========================================================================== */
export function mountAC3DScene(stageEl) {
  const ui = buildLabChrome(
    stageEl,
    '3D Split Air Conditioner: Indoor Evaporator vs Outdoor Condenser',
    '3D HVAC Lab',
    `
      <div class="nx-control-field">
        <label>Room Setpoint <span class="mono js-val-acset">24 °C</span></label>
        <input type="range" class="js-in-acset" min="16" max="28" step="1" value="24" />
      </div>
      <div class="nx-control-field">
        <label>Outdoor Temp <span class="mono js-val-acout">42 °C</span></label>
        <input type="range" class="js-in-acout" min="25" max="48" step="1" value="42" />
      </div>
    `,
    `
      <div class="nx-telemetry-item"><span>Delta-T Lift</span><strong class="js-out-acdt">18 °C</strong></div>
      <div class="nx-telemetry-item"><span>Efficiency (COP)</span><strong class="js-out-accop">3.4</strong></div>
      <div class="nx-telemetry-item"><span>Heat Flow</span><strong>Indoor Room → Outdoors</strong></div>
    `
  );

  let setTemp = 24;
  let outTemp = 42;

  const ctrl = createThreeScene(
    ui.canvasWrap,
    ({ THREE, scene }) => {
      scene.add(new THREE.AmbientLight(0xffffff, 0.75));
      const light = new THREE.DirectionalLight(0xffffff, 1.9);
      light.position.set(4, 7, 6);
      scene.add(light);

      // Dividing wall
      const wall = new THREE.Mesh(
        new THREE.BoxGeometry(0.28, 3.6, 3.4),
        new THREE.MeshStandardMaterial({ color: 0x334155, transparent: true, opacity: 0.65 })
      );
      scene.add(wall);

      // Indoor evaporator unit (left)
      const indoor = new THREE.Mesh(
        new THREE.BoxGeometry(0.65, 0.75, 2.2),
        new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.3 })
      );
      indoor.position.set(-0.55, 0.9, 0);
      scene.add(indoor);

      // Outdoor condenser unit (right)
      const outdoor = new THREE.Mesh(
        new THREE.BoxGeometry(0.9, 1.5, 1.9),
        new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.5 })
      );
      outdoor.position.set(1.3, -0.35, 0);
      scene.add(outdoor);

      // Spinning outdoor condenser fan
      const fanGroup = new THREE.Group();
      fanGroup.position.set(1.78, -0.35, 0);
      for (let i = 0; i < 4; i++) {
        const blade = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.55, 0.16), new THREE.MeshStandardMaterial({ color: 0x0f172a }));
        blade.rotation.x = (i * Math.PI) / 2;
        fanGroup.add(blade);
      }
      scene.add(fanGroup);

      // Copper refrigerant pipe pair connecting units
      const pipeMat = new THREE.MeshStandardMaterial({ color: 0xd97706, metalness: 0.7 });
      const pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 2.2, 12), pipeMat);
      pipe.rotation.z = Math.PI / 2;
      pipe.position.set(0.35, 0.55, 0);
      scene.add(pipe);

      // Cool air particles flowing indoors (left), warm exhaust particles outdoors (right)
      const airDots = [];
      const dotGeo = new THREE.SphereGeometry(0.08, 10, 10);
      for (let i = 0; i < 16; i++) {
        const isCool = i < 8;
        const m = new THREE.Mesh(dotGeo, new THREE.MeshBasicMaterial({ color: isCool ? 0x38bdf8 : 0xf97316 }));
        scene.add(m);
        airDots.push({ mesh: m, isCool, t: (i % 8) / 8, z: -0.7 + ((i % 4) * 0.45) });
      }

      return {
        onFrame(delta) {
          const lift = Math.max(2, outTemp - setTemp);
          const fanSpeed = 2.5 + lift * 0.22;
          fanGroup.rotation.x += delta * fanSpeed;

          airDots.forEach(d => {
            d.t = (d.t + delta * 0.55) % 1;
            if (d.isCool) {
              d.mesh.position.set(-0.9 - d.t * 2.2, 0.7 - d.t * 1.1, d.z);
            } else {
              d.mesh.position.set(1.9 + d.t * 2.0, -0.35 + d.t * 0.8, d.z * 0.6);
            }
          });

          const cop = Math.max(1.8, 5.2 - lift * 0.09);
          stageEl.querySelector('.js-out-acdt').textContent = `${lift} °C`;
          stageEl.querySelector('.js-out-accop').textContent = cop.toFixed(1);
        }
      };
    },
    { cameraPosition: [0, 2.4, 6.8] }
  );

  stageEl.querySelector('.js-in-acset').addEventListener('input', e => {
    setTemp = Number(e.target.value);
    stageEl.querySelector('.js-val-acset').textContent = `${setTemp} °C`;
  });
  stageEl.querySelector('.js-in-acout').addEventListener('input', e => {
    outTemp = Number(e.target.value);
    stageEl.querySelector('.js-val-acout').textContent = `${outTemp} °C`;
  });
  wirePauseReset(ui, ctrl);
  return ctrl;
}

/* ==========================================================================
   5. HOW CARS WORK — 3D 4-Stroke Engine & EV Drivetrain Switcher
   ========================================================================== */
export function mountCarDrivetrain3DScene(stageEl) {
  const ui = buildLabChrome(
    stageEl,
    '3D Car Powertrain: Four-Stroke Engine vs EV Drivetrain',
    '3D Mechanical Lab',
    `
      <div class="nx-control-field">
        <label>Powertrain Architecture</label>
        <select class="js-in-carmode">
          <option value="ice" selected>4-Stroke Combustion Cylinder</option>
          <option value="ev">Electric Vehicle Direct Drive</option>
        </select>
      </div>
      <div class="nx-control-field">
        <label>Throttle / Speed <span class="mono js-val-carrpm">1.0×</span></label>
        <input type="range" class="js-in-carrpm" min="0.2" max="2.5" step="0.1" value="1.0" />
      </div>
    `,
    `
      <div class="nx-telemetry-item"><span>Active Cycle / Mode</span><strong class="js-out-carst">Intake</strong></div>
      <div class="nx-telemetry-item"><span>Thermal Efficiency</span><strong class="js-out-careff">~28%–35% (ICE)</strong></div>
      <div class="nx-telemetry-item"><span>Moving Parts</span><strong class="js-out-carparts">Piston + Crank + Valves</strong></div>
    `
  );

  let mode = 'ice';
  let speed = 1.0;

  const ctrl = createThreeScene(
    ui.canvasWrap,
    ({ THREE, scene }) => {
      scene.add(new THREE.AmbientLight(0xffffff, 0.75));
      const light = new THREE.DirectionalLight(0xffffff, 2.0);
      light.position.set(5, 7, 6);
      scene.add(light);

      // Group A: 4-Stroke Cylinder
      const iceGroup = new THREE.Group();
      const cylWall = new THREE.Mesh(
        new THREE.CylinderGeometry(1.0, 1.0, 2.8, 24, 1, true),
        new THREE.MeshPhysicalMaterial({ color: 0x94a3b8, transmission: 0.7, roughness: 0.15, transparent: true, opacity: 0.45, side: THREE.DoubleSide })
      );
      cylWall.position.y = 0.6;
      const piston = new THREE.Mesh(
        new THREE.CylinderGeometry(0.92, 0.92, 0.65, 24),
        new THREE.MeshStandardMaterial({ color: 0x64748b, metalness: 0.75, roughness: 0.3 })
      );
      const rod = new THREE.Mesh(
        new THREE.BoxGeometry(0.16, 1.5, 0.16),
        new THREE.MeshStandardMaterial({ color: 0xf59e0b, metalness: 0.6 })
      );
      const crank = new THREE.Mesh(
        new THREE.TorusGeometry(0.65, 0.12, 12, 24),
        new THREE.MeshStandardMaterial({ color: 0x38bdf8, metalness: 0.7 })
      );
      crank.position.y = -1.35;

      const sparkMat = new THREE.MeshBasicMaterial({ color: 0xfef08a, transparent: true, opacity: 0 });
      const spark = new THREE.Mesh(new THREE.SphereGeometry(0.55, 16, 16), sparkMat);
      spark.position.y = 1.65;
      iceGroup.add(cylWall, piston, rod, crank, spark);

      // Group B: EV Drivetrain
      const evGroup = new THREE.Group();
      const chassisBat = new THREE.Mesh(
        new THREE.BoxGeometry(3.4, 0.28, 1.8),
        new THREE.MeshStandardMaterial({ color: 0x10b981, roughness: 0.35 })
      );
      chassisBat.position.y = -0.55;
      const motorUnit = new THREE.Mesh(
        new THREE.CylinderGeometry(0.45, 0.45, 1.1, 20),
        new THREE.MeshStandardMaterial({ color: 0x06b6d4, metalness: 0.6 })
      );
      motorUnit.rotation.x = Math.PI / 2;
      motorUnit.position.set(1.4, -0.25, 0);
      const wheelL = new THREE.Mesh(new THREE.TorusGeometry(0.55, 0.18, 12, 24), new THREE.MeshStandardMaterial({ color: 0x1e293b }));
      wheelL.position.set(1.4, -0.25, 1.15);
      const wheelR = wheelL.clone();
      wheelR.position.z = -1.15;
      evGroup.add(chassisBat, motorUnit, wheelL, wheelR);
      evGroup.visible = false;

      scene.add(iceGroup, evGroup);
      let angle = 0;

      return {
        onFrame(delta) {
          iceGroup.visible = mode === 'ice';
          evGroup.visible = mode === 'ev';
          angle += delta * 3.8 * speed;

          if (mode === 'ice') {
            const cycleAngle = angle % (Math.PI * 4); // 720 deg = 4 strokes
            const pistonY = 0.4 + Math.cos(angle) * 0.75;
            piston.position.y = pistonY;
            rod.position.y = (pistonY - 1.35) / 2;
            rod.rotation.z = Math.sin(angle) * 0.25;
            crank.rotation.z = angle;

            const strokeIdx = Math.floor(cycleAngle / Math.PI);
            const names = ['1. Intake (Fuel + Air)', '2. Compression', '3. Power (Ignition!)', '4. Exhaust'];
            sparkMat.opacity = strokeIdx === 2 && (cycleAngle % Math.PI) < 0.7 ? 0.85 : 0;
            stageEl.querySelector('.js-out-carst').textContent = names[strokeIdx];
          } else {
            wheelL.rotation.z -= delta * 5.0 * speed;
            wheelR.rotation.z -= delta * 5.0 * speed;
            stageEl.querySelector('.js-out-carst').textContent = 'Direct Electric Torque';
          }
        }
      };
    },
    { cameraPosition: [0, 1.2, 6.4] }
  );

  stageEl.querySelector('.js-in-carmode').addEventListener('change', e => {
    mode = e.target.value;
    const isIce = mode === 'ice';
    stageEl.querySelector('.js-out-careff').textContent = isIce ? '~28%–35% (ICE)' : '~85%–90% (EV)';
    stageEl.querySelector('.js-out-carparts').textContent = isIce ? 'Piston + Crank + Valves' : 'Battery + Inverter + Rotor';
  });
  stageEl.querySelector('.js-in-carrpm').addEventListener('input', e => {
    speed = Number(e.target.value);
    stageEl.querySelector('.js-val-carrpm').textContent = `${speed.toFixed(1)}×`;
  });
  wirePauseReset(ui, ctrl);
  return ctrl;
}

/* ==========================================================================
   6. HOW AIRCRAFT FLY — 3D Wing Airfoil, Airflow & Stall Vectors
   ========================================================================== */
export function mountAircraft3DScene(stageEl) {
  const ui = buildLabChrome(
    stageEl,
    '3D Wind Tunnel: Airfoil Lift, Drag & Aerodynamic Stall',
    '3D Aerodynamics',
    `
      <div class="nx-control-field">
        <label>Angle of Attack (AoA) <span class="mono js-val-aoa">6°</span></label>
        <input type="range" class="js-in-aoa" min="-4" max="20" step="1" value="6" />
      </div>
      <div class="nx-control-field">
        <label>Airspeed <span class="mono js-val-airspd">220 kt</span></label>
        <input type="range" class="js-in-airspd" min="80" max="340" step="10" value="220" />
      </div>
    `,
    `
      <div class="nx-telemetry-item"><span>Lift Force</span><strong class="js-out-lift">62 kN</strong></div>
      <div class="nx-telemetry-item"><span>Drag Force</span><strong class="js-out-drag">7 kN</strong></div>
      <div class="nx-telemetry-item"><span>Flow Regime</span><strong class="js-out-flow">Smooth Laminar Lift</strong></div>
    `
  );

  let aoa = 6;
  let speed = 220;

  const ctrl = createThreeScene(
    ui.canvasWrap,
    ({ THREE, scene }) => {
      scene.add(new THREE.AmbientLight(0xffffff, 0.75));
      const light = new THREE.DirectionalLight(0xffffff, 2.0);
      light.position.set(4, 8, 5);
      scene.add(light);

      // Cambered Airfoil ExtrudeGeometry
      const shape = new THREE.Shape();
      shape.moveTo(-1.4, 0);
      shape.bezierCurveTo(-1.2, 0.52, 0.2, 0.42, 1.4, -0.02);
      shape.bezierCurveTo(0.3, -0.14, -1.0, -0.18, -1.4, 0);

      const wingGeo = new THREE.ExtrudeGeometry(shape, { depth: 3.4, bevelEnabled: false });
      wingGeo.center();
      const wing = new THREE.Mesh(
        wingGeo,
        new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.35, roughness: 0.3 })
      );
      scene.add(wing);

      // Lift & Drag vectors
      const liftArrow = new THREE.ArrowHelper(new THREE.Vector3(0, 1, 0), new THREE.Vector3(0, 0.25, 0), 1.6, 0x10b981);
      const dragArrow = new THREE.ArrowHelper(new THREE.Vector3(1, 0, 0), new THREE.Vector3(0.4, 0, 0), 0.7, 0xf59e0b);
      scene.add(liftArrow, dragArrow);

      // Wind tunnel airflow particles
      const streamDots = [];
      const dotGeo = new THREE.SphereGeometry(0.06, 8, 8);
      for (let i = 0; i < 24; i++) {
        const m = new THREE.Mesh(dotGeo, new THREE.MeshBasicMaterial({ color: 0x38bdf8 }));
        scene.add(m);
        streamDots.push({ mesh: m, t: i / 24, yOff: -0.6 + (i % 4) * 0.45, zOff: -1.2 + Math.floor(i / 6) * 0.8 });
      }

      return {
        onFrame(delta) {
          wing.rotation.z = -(aoa * Math.PI) / 180;
          const stalled = aoa > 15;
          const cl = stalled ? 0.45 : Math.max(0.05, (aoa + 2) * 0.11);
          const cd = stalled ? 0.65 : 0.04 + Math.pow(Math.max(0, aoa), 2) * 0.0018;
          const q = Math.pow(speed / 200, 2);
          const lift = Math.max(0, cl * q * 65);
          const drag = cd * q * 75;

          liftArrow.setLength(Math.max(0.3, Math.min(2.6, lift / 35)), 0.28, 0.16);
          liftArrow.setColor(stalled ? 0xef4444 : 0x10b981);
          dragArrow.setLength(Math.max(0.25, Math.min(2.2, drag / 20)), 0.24, 0.14);

          const flowRate = (speed / 220) * 0.65;
          streamDots.forEach(d => {
            d.t = (d.t + delta * flowRate) % 1;
            const x = -4.0 + d.t * 8.0;
            // Downwash behind trailing edge
            const downwash = x > 0 ? -(aoa * 0.035) * Math.min(x, 2.5) : 0;
            const turbulence = stalled && x > -0.2 ? Math.sin(d.t * 45) * 0.28 : 0;
            d.mesh.position.set(x, d.yOff + downwash + turbulence, d.zOff);
          });

          stageEl.querySelector('.js-out-lift').textContent = `${Math.round(lift)} kN`;
          stageEl.querySelector('.js-out-drag').textContent = `${Math.round(drag)} kN`;
          stageEl.querySelector('.js-out-flow').textContent = stalled ? 'STALL (Turbulent Separation!)' : 'Attached Lift Flow';
        }
      };
    },
    { cameraPosition: [0.4, 2.2, 6.2] }
  );

  stageEl.querySelector('.js-in-aoa').addEventListener('input', e => {
    aoa = Number(e.target.value);
    stageEl.querySelector('.js-val-aoa').textContent = `${aoa}°`;
  });
  stageEl.querySelector('.js-in-airspd').addEventListener('input', e => {
    speed = Number(e.target.value);
    stageEl.querySelector('.js-val-airspd').textContent = `${speed} kt`;
  });
  wirePauseReset(ui, ctrl);
  return ctrl;
}

/* ==========================================================================
   7. HOW GPS WORKS — 3D Satellite Trilateration Globe
   ========================================================================== */
export function mountGPS3DScene(stageEl) {
  const TRILAT_INFO = [
    '1 Satellite: Only gives distance sphere around orbit.',
    '2 Satellites: Intersection shrinks to a circle on Earth.',
    '3 Satellites: Narrows to 2 surface candidate points.',
    '4 Satellites: Exact 3D Lat/Lon/Alt + Receiver Clock Sync!'
  ];

  const ui = buildLabChrome(
    stageEl,
    '3D GPS Satellite Trilateration & Timing Signals',
    '3D Space Navigation',
    `
      <div class="nx-control-field">
        <label>Active Satellites Locked <span class="mono js-val-gsat">4 Satellites</span></label>
        <input type="range" class="js-in-gsat" min="1" max="4" step="1" value="4" />
      </div>
    `,
    `
      <div class="nx-telemetry-item"><span>Solution Accuracy</span><strong class="js-out-gacc">Exact (~3 m)</strong></div>
      <div class="nx-telemetry-item"><span>Geometry State</span><strong class="js-out-ggeo">${TRILAT_INFO[3]}</strong></div>
    `
  );

  let satCount = 4;

  const ctrl = createThreeScene(
    ui.canvasWrap,
    ({ THREE, scene }) => {
      scene.add(new THREE.AmbientLight(0xffffff, 0.7));
      const light = new THREE.DirectionalLight(0xffffff, 2.0);
      light.position.set(5, 6, 5);
      scene.add(light);

      // Earth Globe + Lat/Lon Wireframe
      const earth = new THREE.Mesh(
        new THREE.SphereGeometry(1.7, 32, 24),
        new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.65 })
      );
      const wire = new THREE.LineSegments(
        new THREE.WireframeGeometry(new THREE.SphereGeometry(1.72, 16, 12)),
        new THREE.LineBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.22 })
      );
      scene.add(earth, wire);

      // Receiver pin on Earth surface
      const receiverPos = new THREE.Vector3(0.85, 1.15, 0.92).normalize().multiplyScalar(1.74);
      const receiverPin = new THREE.Mesh(
        new THREE.SphereGeometry(0.11, 16, 16),
        new THREE.MeshBasicMaterial({ color: 0x10b981 })
      );
      receiverPin.position.copy(receiverPos);
      scene.add(receiverPin);

      // 4 Orbiting GPS Satellites + Signal Beams
      const sats = [];
      for (let i = 0; i < 4; i++) {
        const satGroup = new THREE.Group();
        const body = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.18, 0.18), new THREE.MeshStandardMaterial({ color: 0xfacc15, metalness: 0.6 }));
        const panel = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.03, 0.22), new THREE.MeshStandardMaterial({ color: 0x2563eb }));
        satGroup.add(body, panel);
        scene.add(satGroup);

        const beamGeo = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(), receiverPos]);
        const beam = new THREE.Line(beamGeo, new THREE.LineBasicMaterial({ color: 0x67e8f9, transparent: true, opacity: 0.75 }));
        scene.add(beam);

        sats.push({ group: satGroup, beam, beamGeo, angle: i * 1.4, tilt: (i - 1.5) * 0.55, r: 3.15 + (i % 2) * 0.3 });
      }

      return {
        onFrame(delta) {
          sats.forEach((s, idx) => {
            s.angle += delta * (0.28 + idx * 0.05);
            const x = Math.cos(s.angle) * s.r;
            const z = Math.sin(s.angle) * s.r;
            const y = Math.sin(s.angle + idx) * 1.4 + s.tilt * 0.4;
            s.group.position.set(x, y, z);
            s.group.lookAt(0, 0, 0);

            const active = idx < satCount;
            s.beam.visible = active;
            s.group.visible = active;
            if (active) {
              const pos = s.beamGeo.attributes.position;
              pos.setXYZ(0, x, y, z);
              pos.setXYZ(1, receiverPos.x, receiverPos.y, receiverPos.z);
              pos.needsUpdate = true;
            }
          });
        }
      };
    },
    { cameraPosition: [0, 2.5, 6.8] }
  );

  stageEl.querySelector('.js-in-gsat').addEventListener('input', e => {
    satCount = Number(e.target.value);
    stageEl.querySelector('.js-val-gsat').textContent = `${satCount} Satellite${satCount > 1 ? 's' : ''}`;
    stageEl.querySelector('.js-out-ggeo').textContent = TRILAT_INFO[satCount - 1];
    stageEl.querySelector('.js-out-gacc').textContent = satCount === 4 ? 'Exact (~3 m)' : (satCount === 3 ? 'Ambiguous (2 pts)' : 'Incomplete Lock');
  });
  wirePauseReset(ui, ctrl);
  return ctrl;
}

/* ==========================================================================
   8. HOW MOBILE NETWORKS WORK — 3D Cellular Grid & Base Station Handoff
   ========================================================================== */
export function mountMobileNet3DScene(stageEl) {
  const ui = buildLabChrome(
    stageEl,
    '3D Cellular Hexagonal Grid & Live Tower Handoff',
    '3D Telecom Lab',
    `
      <div class="nx-control-field">
        <label>Vehicle Travel Speed <span class="mono js-val-mspeed">1.0×</span></label>
        <input type="range" class="js-in-mspeed" min="0.2" max="2.5" step="0.1" value="1.0" />
      </div>
    `,
    `
      <div class="nx-telemetry-item"><span>Serving Tower</span><strong class="js-out-mtower">Tower A</strong></div>
      <div class="nx-telemetry-item"><span>Signal Strength</span><strong class="js-out-mrssi">-62 dBm</strong></div>
      <div class="nx-telemetry-item"><span>Handoff Count</span><strong class="js-out-mho">0</strong></div>
    `
  );

  let speed = 1.0;

  const ctrl = createThreeScene(
    ui.canvasWrap,
    ({ THREE, scene }) => {
      scene.add(new THREE.AmbientLight(0xffffff, 0.75));
      const light = new THREE.DirectionalLight(0xffffff, 1.8);
      light.position.set(5, 8, 5);
      scene.add(light);

      const towers = [
        { name: 'Tower A (700 MHz)', pos: new THREE.Vector3(-2.8, 0, -0.8), color: 0x06b6d4 },
        { name: 'Tower B (1800 MHz)', pos: new THREE.Vector3(0, 0, 1.4), color: 0x10b981 },
        { name: 'Tower C (2600 MHz)', pos: new THREE.Vector3(2.8, 0, -0.8), color: 0x6366f1 }
      ];

      towers.forEach(t => {
        const hex = new THREE.Mesh(
          new THREE.CylinderGeometry(1.75, 1.75, 0.08, 6),
          new THREE.MeshStandardMaterial({ color: t.color, transparent: true, opacity: 0.22 })
        );
        hex.position.copy(t.pos);
        const mast = new THREE.Mesh(
          new THREE.CylinderGeometry(0.06, 0.12, 1.6, 8),
          new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.6 })
        );
        mast.position.set(t.pos.x, 0.8, t.pos.z);
        const dome = new THREE.Mesh(
          new THREE.SphereGeometry(0.18, 12, 12),
          new THREE.MeshBasicMaterial({ color: t.color })
        );
        dome.position.set(t.pos.x, 1.65, t.pos.z);
        t.topPos = new THREE.Vector3(t.pos.x, 1.65, t.pos.z);
        scene.add(hex, mast, dome);
      });

      // Moving phone/car
      const car = new THREE.Mesh(
        new THREE.BoxGeometry(0.55, 0.28, 0.34),
        new THREE.MeshStandardMaterial({ color: 0xfacc15 })
      );
      scene.add(car);

      const linkGeo = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(), new THREE.Vector3()]);
      const linkLine = new THREE.Line(linkGeo, new THREE.LineBasicMaterial({ color: 0x67e8f9 }));
      scene.add(linkLine);

      let pathT = 0;
      let lastIdx = 0;
      let handoffs = 0;

      return {
        onFrame(delta) {
          pathT = (pathT + delta * 0.16 * speed) % 1;
          const x = -3.8 + pathT * 7.6;
          const z = Math.sin(pathT * Math.PI * 2) * 1.1;
          car.position.set(x, 0.18, z);

          // Pick nearest tower
          let bestIdx = 0;
          let bestDist = Infinity;
          towers.forEach((t, i) => {
            const d = car.position.distanceTo(t.pos);
            if (d < bestDist) {
              bestDist = d;
              bestIdx = i;
            }
          });

          if (bestIdx !== lastIdx) {
            handoffs++;
            lastIdx = bestIdx;
          }

          const activeT = towers[bestIdx];
          linkLine.material.color.setHex(activeT.color);
          const attr = linkGeo.attributes.position;
          attr.setXYZ(0, car.position.x, car.position.y + 0.15, car.position.z);
          attr.setXYZ(1, activeT.topPos.x, activeT.topPos.y, activeT.topPos.z);
          attr.needsUpdate = true;

          const rssi = Math.round(-52 - bestDist * 14);
          stageEl.querySelector('.js-out-mtower').textContent = activeT.name;
          stageEl.querySelector('.js-out-mrssi').textContent = `${rssi} dBm`;
          stageEl.querySelector('.js-out-mho').textContent = String(handoffs);
        }
      };
    },
    { cameraPosition: [0, 4.6, 6.2] }
  );

  stageEl.querySelector('.js-in-mspeed').addEventListener('input', e => {
    speed = Number(e.target.value);
    stageEl.querySelector('.js-val-mspeed').textContent = `${speed.toFixed(1)}×`;
  });
  wirePauseReset(ui, ctrl);
  return ctrl;
}

/* ==========================================================================
   9. HOW THE INTERNET WORKS — 3D Packet Routing & Link Reroute
   ========================================================================== */
export function mountInternet3DScene(stageEl) {
  const ui = buildLabChrome(
    stageEl,
    '3D Packet Switching, DNS & Automatic Backbone Rerouting',
    '3D Network Lab',
    `
      <div class="nx-control-field">
        <label>Primary Backbone Link</label>
        <button type="button" class="nx-btn nx-btn-sm nx-btn-primary js-in-netcut">Status: Healthy (Shortest Path)</button>
      </div>
    `,
    `
      <div class="nx-telemetry-item"><span>Active Route</span><strong class="js-out-npath">Client → R1 → R2 → Server</strong></div>
      <div class="nx-telemetry-item"><span>Round-Trip Latency</span><strong class="js-out-nping">18 ms</strong></div>
      <div class="nx-telemetry-item"><span>Protocol</span><strong>DNS → TCP → TLS/HTTP</strong></div>
    `
  );

  let linkCut = false;

  const ctrl = createThreeScene(
    ui.canvasWrap,
    ({ THREE, scene }) => {
      scene.add(new THREE.AmbientLight(0xffffff, 0.75));
      const light = new THREE.DirectionalLight(0xffffff, 1.8);
      light.position.set(4, 7, 5);
      scene.add(light);

      const nodes = {
        client: new THREE.Vector3(-3.6, 0, 0),
        r1: new THREE.Vector3(-1.4, 0, 0),
        r2: new THREE.Vector3(0.8, 1.1, 0),
        r3: new THREE.Vector3(0.8, -1.2, 0.5),
        server: new THREE.Vector3(3.6, 0, 0)
      };

      const nodeMeshes = {};
      Object.entries(nodes).forEach(([k, pos]) => {
        const col = k === 'client' ? 0x38bdf8 : (k === 'server' ? 0x10b981 : 0x6366f1);
        const m = new THREE.Mesh(
          new THREE.OctahedronGeometry(k === 'client' || k === 'server' ? 0.42 : 0.32, 0),
          new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: 0.35 })
        );
        m.position.copy(pos);
        scene.add(m);
        nodeMeshes[k] = m;
      });

      const edges = [
        ['client', 'r1'],
        ['r1', 'r2'],
        ['r2', 'server'],
        ['r1', 'r3'],
        ['r3', 'server']
      ];

      edges.forEach(([a, b]) => {
        const line = new THREE.Line(
          new THREE.BufferGeometry().setFromPoints([nodes[a], nodes[b]]),
          new THREE.LineBasicMaterial({ color: 0x475569 })
        );
        scene.add(line);
      });

      const packets = [];
      const pGeo = new THREE.SphereGeometry(0.13, 12, 12);
      for (let i = 0; i < 6; i++) {
        const m = new THREE.Mesh(pGeo, new THREE.MeshBasicMaterial({ color: i % 2 === 0 ? 0xfacc15 : 0x38bdf8 }));
        scene.add(m);
        packets.push({ mesh: m, t: i / 6 });
      }

      return {
        onFrame(delta) {
          nodeMeshes.r2.material.color.setHex(linkCut ? 0xef4444 : 0x6366f1);
          const route = linkCut ? ['client', 'r1', 'r3', 'server'] : ['client', 'r1', 'r2', 'server'];
          const segs = route.length - 1;

          packets.forEach(p => {
            p.t = (p.t + delta * 0.35) % 1;
            const scaled = p.t * segs;
            const sIdx = Math.min(segs - 1, Math.floor(scaled));
            const localT = scaled - sIdx;
            p.mesh.position.lerpVectors(nodes[route[sIdx]], nodes[route[sIdx + 1]], localT);
          });
        }
      };
    },
    { cameraPosition: [0, 2.2, 7.2] }
  );

  const cutBtn = stageEl.querySelector('.js-in-netcut');
  cutBtn.addEventListener('click', () => {
    linkCut = !linkCut;
    cutBtn.textContent = linkCut ? 'Status: R2 Cut (Auto-Rerouting!)' : 'Status: Healthy (Shortest Path)';
    stageEl.querySelector('.js-out-npath').textContent = linkCut ? 'Client → R1 → R3 → Server' : 'Client → R1 → R2 → Server';
    stageEl.querySelector('.js-out-nping').textContent = linkCut ? '34 ms (Backup Path)' : '18 ms';
  });
  wirePauseReset(ui, ctrl);
  return ctrl;
}

/* ==========================================================================
   10. HOW CAMERAS WORK — 3D Convex Lens, Aperture & CMOS Sensor
   ========================================================================== */
export function mountCamera3DScene(stageEl) {
  const ui = buildLabChrome(
    stageEl,
    '3D Camera Optics: Lens Refraction, Aperture & CMOS Sensor',
    '3D Optics Lab',
    `
      <div class="nx-control-field">
        <label>Aperture (f-stop) <span class="mono js-val-cap">f/2.8</span></label>
        <input type="range" class="js-in-cap" min="1.8" max="11" step="0.4" value="2.8" />
      </div>
      <div class="nx-control-field">
        <label>Sensor Focus Position <span class="mono js-val-cfoc">2.40 m</span></label>
        <input type="range" class="js-in-cfoc" min="1.5" max="3.4" step="0.05" value="2.4" />
      </div>
    `,
    `
      <div class="nx-telemetry-item"><span>Image Orientation</span><strong>Inverted Real Image</strong></div>
      <div class="nx-telemetry-item"><span>Light Gathered</span><strong class="js-out-clight">High (Shallow DoF)</strong></div>
      <div class="nx-telemetry-item"><span>Focus Sharpness</span><strong class="js-out-cfoc">In Focus</strong></div>
    `
  );

  let fStop = 2.8;
  let sensorX = 2.4;

  const ctrl = createThreeScene(
    ui.canvasWrap,
    ({ THREE, scene }) => {
      scene.add(new THREE.AmbientLight(0xffffff, 0.75));
      const light = new THREE.DirectionalLight(0xffffff, 1.8);
      light.position.set(3, 6, 5);
      scene.add(light);

      // Subject arrow on left (x = -3.0)
      const subject = new THREE.ArrowHelper(new THREE.Vector3(0, 1, 0), new THREE.Vector3(-3.0, -0.7, 0), 1.4, 0xfacc15);
      scene.add(subject);

      // Convex Lens at x = 0
      const lens = new THREE.Mesh(
        new THREE.SphereGeometry(1.1, 24, 24),
        new THREE.MeshPhysicalMaterial({ color: 0xbae6fd, transmission: 0.85, roughness: 0.05, ior: 1.5, transparent: true, opacity: 0.7 })
      );
      lens.scale.set(0.24, 1.0, 1.0);
      scene.add(lens);

      // Aperture ring at x = 0.35
      const iris = new THREE.Mesh(
        new THREE.RingGeometry(0.4, 1.05, 24),
        new THREE.MeshStandardMaterial({ color: 0x0f172a, side: THREE.DoubleSide })
      );
      iris.rotation.y = Math.PI / 2;
      iris.position.x = 0.35;
      scene.add(iris);

      // CMOS Sensor Plane on right
      const sensor = new THREE.Mesh(
        new THREE.BoxGeometry(0.12, 1.7, 1.7),
        new THREE.MeshStandardMaterial({ color: 0x10b981, emissive: 0x064e3b, emissiveIntensity: 0.5 })
      );
      sensor.position.x = sensorX;
      scene.add(sensor);

      // 3 optical rays from top of subject arrow (-3.0, 0.7, 0) converging at focal plane (2.4, -0.56, 0)
      const rayPts = [
        [new THREE.Vector3(-3.0, 0.7, 0), new THREE.Vector3(0, 0.7, 0), new THREE.Vector3(2.4, -0.56, 0)],
        [new THREE.Vector3(-3.0, 0.7, 0), new THREE.Vector3(0, 0, 0), new THREE.Vector3(2.4, -0.56, 0)],
        [new THREE.Vector3(-3.0, 0.7, 0), new THREE.Vector3(0, -0.65, 0), new THREE.Vector3(2.4, -0.56, 0)]
      ];
      const rayLines = rayPts.map(pts => {
        const geo = new THREE.BufferGeometry().setFromPoints(pts);
        const line = new THREE.Line(geo, new THREE.LineBasicMaterial({ color: 0xfde047 }));
        scene.add(line);
        return { geo, pts };
      });

      return {
        onFrame() {
          sensor.position.x = sensorX;
          const opening = Math.max(0.16, 1.15 - (fStop / 11) * 0.92);
          iris.scale.set(opening, opening, 1);

          rayLines.forEach(r => {
            const slopeY = (r.pts[2].y - r.pts[1].y) / 2.4;
            const endY = r.pts[1].y + slopeY * sensorX;
            const pos = r.geo.attributes.position;
            pos.setXYZ(2, sensorX, endY, 0);
            pos.needsUpdate = true;
          });

          const sharp = Math.abs(sensorX - 2.4) < 0.15;
          stageEl.querySelector('.js-out-cfoc').textContent = sharp ? 'Sharp Focus' : 'Out of Focus (Blur)';
          stageEl.querySelector('.js-out-clight').textContent = fStop < 4 ? 'High Light (Shallow DoF)' : 'Lower Light (Deep DoF)';
        }
      };
    },
    { cameraPosition: [0, 1.4, 6.8] }
  );

  stageEl.querySelector('.js-in-cap').addEventListener('input', e => {
    fStop = Number(e.target.value);
    stageEl.querySelector('.js-val-cap').textContent = `f/${fStop.toFixed(1)}`;
  });
  stageEl.querySelector('.js-in-cfoc').addEventListener('input', e => {
    sensorX = Number(e.target.value);
    stageEl.querySelector('.js-val-cfoc').textContent = `${sensorX.toFixed(2)} m`;
  });
  wirePauseReset(ui, ctrl);
  return ctrl;
}

/* ==========================================================================
   11. HOW FIBER OPTICS WORK — 3D Total Internal Reflection Waveguide
   ========================================================================== */
export function mountFiberOptics3DScene(stageEl) {
  const ui = buildLabChrome(
    stageEl,
    '3D Optical Fiber Core & Total Internal Reflection',
    '3D Photonics Lab',
    `
      <div class="nx-control-field">
        <label>Laser Entry Angle (θ) <span class="mono js-val-fang">18°</span></label>
        <input type="range" class="js-in-fang" min="6" max="42" step="2" value="18" />
      </div>
      <div class="nx-control-field">
        <label>Core Refractive Index (n₁) <span class="mono js-val-fn1">1.50</span></label>
        <input type="range" class="js-in-fn1" min="1.44" max="1.65" step="0.01" value="1.50" />
      </div>
    `,
    `
      <div class="nx-telemetry-item"><span>Cladding Index (n₂)</span><strong>1.44</strong></div>
      <div class="nx-telemetry-item"><span>Max Acceptance Angle</span><strong class="js-out-fcrit">24.2°</strong></div>
      <div class="nx-telemetry-item"><span>Beam Behavior</span><strong class="js-out-fstate">Total Internal Reflection</strong></div>
    `
  );

  let entryDeg = 18;
  let n1 = 1.50;
  const n2 = 1.44;

  const ctrl = createThreeScene(
    ui.canvasWrap,
    ({ THREE, scene }) => {
      scene.add(new THREE.AmbientLight(0xffffff, 0.75));
      const light = new THREE.DirectionalLight(0xffffff, 1.8);
      light.position.set(4, 6, 5);
      scene.add(light);

      // Outer cladding & inner silica core
      const cladding = new THREE.Mesh(
        new THREE.CylinderGeometry(1.1, 1.1, 7.6, 24, 1, true),
        new THREE.MeshPhysicalMaterial({ color: 0x334155, transparent: true, opacity: 0.25, side: THREE.DoubleSide })
      );
      cladding.rotation.z = Math.PI / 2;

      const core = new THREE.Mesh(
        new THREE.CylinderGeometry(0.68, 0.68, 7.6, 24, 1, true),
        new THREE.MeshPhysicalMaterial({ color: 0x38bdf8, transmission: 0.85, roughness: 0.05, transparent: true, opacity: 0.35, side: THREE.DoubleSide })
      );
      core.rotation.z = Math.PI / 2;
      scene.add(cladding, core);

      const laserGeo = new THREE.BufferGeometry();
      const laserMat = new THREE.LineBasicMaterial({ color: 0x10b981 });
      const laserLine = new THREE.Line(laserGeo, laserMat);
      scene.add(laserLine);

      function rebuildRay() {
        const maxAcceptDeg = (Math.asin(Math.min(1, Math.sqrt(Math.max(0, n1 * n1 - n2 * n2)))) * 180) / Math.PI;
        const tir = entryDeg <= maxAcceptDeg;

        const pts = [];
        let x = -3.8;
        let y = 0;
        let slope = Math.tan((entryDeg * Math.PI) / 180);
        pts.push(new THREE.Vector3(x, y, 0));

        if (!tir) {
          // Escapes out of core & cladding!
          const hitX = x + 0.68 / Math.max(0.1, slope);
          pts.push(new THREE.Vector3(hitX, 0.68, 0));
          pts.push(new THREE.Vector3(hitX + 1.1, 2.1, 0));
          laserMat.color.setHex(0xef4444);
        } else {
          let dirY = 1;
          while (x < 3.8) {
            const targetY = dirY * 0.64;
            const dx = Math.abs(targetY - y) / Math.max(0.08, slope);
            const nextX = Math.min(3.8, x + dx);
            const nextY = y + dirY * slope * (nextX - x);
            pts.push(new THREE.Vector3(nextX, nextY, 0));
            x = nextX;
            y = nextY;
            dirY *= -1;
          }
          laserMat.color.setHex(0x10b981);
        }

        laserGeo.setFromPoints(pts);
        stageEl.querySelector('.js-out-fcrit').textContent = `${maxAcceptDeg.toFixed(1)}°`;
        stageEl.querySelector('.js-out-fstate').textContent = tir ? 'Total Internal Reflection' : 'Signal Leak (Exceeded Critical Angle)';
      }

      rebuildRay();
      stageEl.querySelector('.js-in-fang').addEventListener('input', e => {
        entryDeg = Number(e.target.value);
        stageEl.querySelector('.js-val-fang').textContent = `${entryDeg}°`;
        rebuildRay();
      });
      stageEl.querySelector('.js-in-fn1').addEventListener('input', e => {
        n1 = Number(e.target.value);
        stageEl.querySelector('.js-val-fn1').textContent = n1.toFixed(2);
        rebuildRay();
      });

      return { onFrame() {} };
    },
    { cameraPosition: [0, 1.5, 6.8] }
  );

  wirePauseReset(ui, ctrl);
  return ctrl;
}
