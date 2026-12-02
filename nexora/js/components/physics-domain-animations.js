// Nexora Physics Domain-Specific 3D & 2D Animations
// Provides distinct, labeled, hover-inspectable simulations tailored per Physics topic.

import { createThreeScene } from '../three/scene-manager.js';
import { buildLabChrome, attach3DPartInspector } from '../three/lecture-scenes.js';
import { create2DAnimStage } from './physics-chem-animations.js';

/* ==========================================================================
   3D PHYSICS: Planetary Gravitation & Orbital Velocity (F = G·M·m / r²)
   ========================================================================== */
function mount3DGravityOrbits(stageEl) {
  let radiusAU = 1.0;
  let massMult = 1.0;

  const ui = buildLabChrome(
    stageEl,
    '3D Gravitation & Inverse-Square Orbits',
    '3D Astrodynamics',
    `
      <div class="nx-control-field">
        <label>Orbital Radius r <span class="mono js-gv-rval">1.00 r₀</span></label>
        <input type="range" class="js-gv-r" min="0.65" max="2.1" step="0.05" value="1.0" />
      </div>
      <div class="nx-control-field">
        <label>Central Planet Mass M <span class="mono js-gv-mval">1.0×</span></label>
        <input type="range" class="js-gv-m" min="0.5" max="2.5" step="0.1" value="1.0" />
      </div>
    `,
    `
      <div class="nx-telemetry-item"><span>Gravity Force F</span><strong class="js-gv-f">1.00 F₀</strong></div>
      <div class="nx-telemetry-item"><span>Orbital Speed v</span><strong class="js-gv-v">7.9 km/s</strong></div>
      <div class="nx-telemetry-item"><span>Escape Speed vₑ</span><strong class="js-gv-ve">11.2 km/s</strong></div>
    `,
    'Hover planet, satellite, or vectors to inspect inverse-square attraction'
  );

  const engine = createThreeScene(ui.canvasWrap, { fov: 44, cameraPos: [0, 5.2, 8.6], background: 0x09090b });
  const { THREE, scene, camera, renderer } = engine;

  scene.add(new THREE.GridHelper(11, 16, 0x262626, 0x18181b));

  const planet = new THREE.Mesh(
    new THREE.SphereGeometry(0.95, 32, 32),
    new THREE.MeshStandardMaterial({ color: 0x3b82f6, roughness: 0.45, emissive: 0x1d4ed8, emissiveIntensity: 0.25 })
  );
  scene.add(planet);

  const sat = new THREE.Mesh(
    new THREE.SphereGeometry(0.28, 22, 22),
    new THREE.MeshStandardMaterial({ color: 0xfbbf24, metalness: 0.35, roughness: 0.3, emissive: 0xf59e0b, emissiveIntensity: 0.25 })
  );
  scene.add(sat);

  let orbitRing = null;
  function rebuildOrbitRing() {
    if (orbitRing) {
      scene.remove(orbitRing);
      orbitRing.geometry.dispose();
    }
    const rScene = radiusAU * 2.45;
    orbitRing = new THREE.Mesh(
      new THREE.TorusGeometry(rScene, 0.025, 10, 80),
      new THREE.MeshBasicMaterial({ color: 0x60a5fa })
    );
    orbitRing.rotation.x = Math.PI / 2;
    scene.add(orbitRing);
  }
  rebuildOrbitRing();

  const gravityArrow = new THREE.ArrowHelper(new THREE.Vector3(-1, 0, 0), new THREE.Vector3(2.45, 0, 0), 1.1, 0xf43f5e, 0.24, 0.14);
  const velArrow = new THREE.ArrowHelper(new THREE.Vector3(0, 0, 1), new THREE.Vector3(2.45, 0, 0), 1.1, 0x10b981, 0.24, 0.14);
  scene.add(gravityArrow, velArrow);

  const rInput = stageEl.querySelector('.js-gv-r');
  const mInput = stageEl.querySelector('.js-gv-m');

  function updateUI() {
    const fRel = massMult / (radiusAU * radiusAU);
    const vOrb = 7.9 * Math.sqrt(massMult / radiusAU);
    const vEsc = vOrb * Math.SQRT2;
    stageEl.querySelector('.js-gv-rval').textContent = `${radiusAU.toFixed(2)} r₀`;
    stageEl.querySelector('.js-gv-mval').textContent = `${massMult.toFixed(1)}×`;
    stageEl.querySelector('.js-gv-f').textContent = `${fRel.toFixed(2)} F₀`;
    stageEl.querySelector('.js-gv-v').textContent = `${vOrb.toFixed(1)} km/s`;
    stageEl.querySelector('.js-gv-ve').textContent = `${vEsc.toFixed(1)} km/s`;
  }
  updateUI();

  rInput.addEventListener('input', () => {
    radiusAU = Number(rInput.value);
    rebuildOrbitRing();
    updateUI();
  });
  mInput.addEventListener('input', () => {
    massMult = Number(mInput.value);
    const sc = 0.85 + (massMult - 0.5) * 0.22;
    planet.scale.setScalar(sc);
    updateUI();
  });

  let angle = 0;
  let paused = false;
  ui.pauseBtn.addEventListener('click', () => {
    paused = !paused;
    ui.pauseBtn.textContent = paused ? 'Resume' : 'Pause';
  });
  ui.resetBtn.addEventListener('click', () => {
    radiusAU = 1.0;
    massMult = 1.0;
    rInput.value = '1.0';
    mInput.value = '1.0';
    planet.scale.setScalar(1.0);
    angle = 0;
    rebuildOrbitRing();
    updateUI();
  });

  const detachInspector = attach3DPartInspector({
    THREE, camera, renderer, ui,
    parts: [
      { label: 'Central Mass (M)', detail: 'Creates the gravitational well; attraction increases linearly with M.', mesh: planet },
      { label: 'Orbiting Body (m)', detail: 'In continuous free fall — tangential speed keeps it missing the planet.', mesh: sat },
      { label: 'Gravity Force Vector (F_g)', detail: 'Points radially inward; doubling distance cuts force to 1/4 (1/r²).', mesh: gravityArrow },
      { label: 'Orbital Velocity (v)', detail: 'Perpendicular tangent speed v = √(GM/r) balancing curvature.', mesh: velArrow }
    ]
  });

  engine.onTick(dt => {
    if (!paused) {
      const omega = 1.35 * Math.sqrt(massMult / Math.pow(radiusAU, 3));
      angle += omega * dt;
    }
    const rScene = radiusAU * 2.45;
    const x = Math.cos(angle) * rScene;
    const z = Math.sin(angle) * rScene;
    sat.position.set(x, 0, z);

    const inward = new THREE.Vector3(-x, 0, -z).normalize();
    const tangent = new THREE.Vector3(-Math.sin(angle), 0, Math.cos(angle)).normalize();
    gravityArrow.position.copy(sat.position);
    gravityArrow.setDirection(inward);
    gravityArrow.setLength(Math.min(1.9, Math.max(0.45, 0.95 * massMult / (radiusAU * radiusAU))), 0.22, 0.12);

    velArrow.position.copy(sat.position);
    velArrow.setDirection(tangent);
    velArrow.setLength(Math.min(1.9, Math.max(0.55, 0.95 * Math.sqrt(massMult / radiusAU))), 0.22, 0.12);
    planet.rotation.y += dt * 0.25;
  });

  engine.start();
  return { dispose: () => { detachInspector(); engine.dispose(); } };
}

/* ==========================================================================
   2D PHYSICS: Kinematics Motion Track + Synchronized x(t) & v(t) Curves
   ========================================================================== */
function mount2DKinematicsMotion(container, opts = {}) {
  let mode = opts.initialMode || 'accel'; // 'uniform' | 'accel' | 'return'
  let v0 = 4;
  let acc = mode === 'uniform' ? 0 : 2.5;
  let tSim = 0;

  const stage = create2DAnimStage(container, {
    title: '2D Kinematics Bench: Displacement, Velocity & Acceleration',
    badge: '2D Kinematics',
    subtitle: 'Observe distance vs displacement along a track synced with live x(t) and v(t) plots',
    controlsHtml: `
      <div class="nx-control-field">
        <label>Motion Mode</label>
        <select class="js-km-mode">
          <option value="uniform" ${mode === 'uniform' ? 'selected' : ''}>Constant Velocity (a = 0)</option>
          <option value="accel" ${mode === 'accel' ? 'selected' : ''}>Uniform Acceleration (v₀ + at)</option>
          <option value="return" ${mode === 'return' ? 'selected' : ''}>Out-and-Back (Distance vs Displacement)</option>
        </select>
      </div>
      <div class="nx-control-field">
        <label>Initial Speed v₀ <span class="mono js-km-v0val">${v0} m/s</span></label>
        <input type="range" class="js-km-v0" min="0" max="10" step="1" value="${v0}" />
      </div>
      <div class="nx-control-field">
        <label>Acceleration a <span class="mono js-km-aval">${acc.toFixed(1)} m/s²</span></label>
        <input type="range" class="js-km-a" min="0" max="5" step="0.5" value="${acc}" />
      </div>
    `,
    telemetryHtml: `
      <div class="nx-telemetry-item"><span>Displacement Δx</span><strong class="js-km-dx">0.0 m</strong></div>
      <div class="nx-telemetry-item"><span>Instantaneous v(t)</span><strong class="js-km-vnow">0.0 m/s</strong></div>
      <div class="nx-telemetry-item"><span>Distance Traveled</span><strong class="js-km-dist">0.0 m</strong></div>
    `,
    parts: [
      { label: 'Motion Cart & Trail', detail: 'Shows physical car position along the reference x-axis from origin x = 0.' },
      { label: 'Velocity Vector (v)', detail: 'Green arrow scales with instantaneous velocity magnitude and reverses when returning.' },
      { label: 'x(t) & v(t) Live Plot', detail: 'Area under v(t) equals displacement; slope of x(t) equals instantaneous velocity.' }
    ]
  });

  const modeSel = stage.container.querySelector('.js-km-mode');
  const v0In = stage.container.querySelector('.js-km-v0');
  const aIn = stage.container.querySelector('.js-km-a');

  modeSel.addEventListener('change', () => { mode = modeSel.value; tSim = 0; });
  v0In.addEventListener('input', () => { v0 = Number(v0In.value); stage.container.querySelector('.js-km-v0val').textContent = `${v0} m/s`; });
  aIn.addEventListener('input', () => { acc = Number(aIn.value); stage.container.querySelector('.js-km-aval').textContent = `${acc.toFixed(1)} m/s²`; });

  stage.startLoop(({ ctx, w, h, dt, hoveredIdx }) => {
    ctx.clearRect(0, 0, w, h);
    if (dt > 0) tSim = (tSim + dt) % 6.0;

    let xVal = 0, vVal = 0, distVal = 0;
    if (mode === 'uniform') {
      vVal = Math.max(1, v0);
      xVal = vVal * tSim;
      distVal = xVal;
    } else if (mode === 'return') {
      const omega = 1.05;
      const maxX = 24 + v0 * 2.5;
      xVal = maxX * Math.sin(omega * tSim * 0.55);
      vVal = maxX * 0.55 * omega * Math.cos(omega * tSim * 0.55);
      distVal = maxX * (tSim * 0.55);
    } else {
      vVal = v0 + acc * tSim;
      xVal = v0 * tSim + 0.5 * acc * tSim * tSim;
      distVal = xVal;
    }

    // Track (upper half)
    const trackY = 92;
    const xStart = mode === 'return' ? w * 0.5 : 42;
    const maxScale = mode === 'return' ? (w * 0.38) / 50 : (w - 90) / 150;
    const cartX = Math.max(36, Math.min(w - 36, xStart + xVal * maxScale));

    ctx.strokeStyle = 'rgba(245,242,235,0.22)';
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(32, trackY + 18); ctx.lineTo(w - 32, trackY + 18); ctx.stroke();

    // Origin marker
    ctx.fillStyle = '#a1a1aa';
    ctx.fillRect(xStart - 1, trackY + 10, 2, 16);

    // Cart
    ctx.fillStyle = hoveredIdx === 0 ? '#fbbf24' : '#f59e0b';
    ctx.fillRect(cartX - 20, trackY - 12, 40, 26);

    // Velocity vector
    const vLen = Math.max(-68, Math.min(68, vVal * 2.4));
    ctx.strokeStyle = hoveredIdx === 1 ? '#34d399' : '#10b981';
    ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(cartX, trackY - 22); ctx.lineTo(cartX + vLen, trackY - 22); ctx.stroke();

    // Bottom graph: v(t) & x(t)
    const gx = 42, gy = 148, gw = w - 84, gh = 112;
    ctx.fillStyle = '#0e1017';
    ctx.fillRect(gx, gy, gw, gh);
    ctx.strokeStyle = 'rgba(255,255,255,0.14)';
    ctx.strokeRect(gx, gy, gw, gh);

    ctx.strokeStyle = hoveredIdx === 2 ? '#fbbf24' : '#3b82f6';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    for (let s = 0; s <= 40; s++) {
      const ts = (s / 40) * 6.0;
      const xs = mode === 'uniform' ? Math.max(1, v0) * ts : mode === 'return' ? (24 + v0 * 2.5) * Math.sin(0.57 * ts) : (v0 * ts + 0.5 * acc * ts * ts);
      const px = gx + (s / 40) * gw;
      const py = gy + gh - 14 - Math.min(gh - 28, Math.max(-gh * 0.35, (xs / 110) * (gh - 30)));
      if (s === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();

    const curPx = gx + (tSim / 6.0) * gw;
    ctx.strokeStyle = '#fbbf24';
    ctx.beginPath(); ctx.moveTo(curPx, gy); ctx.lineTo(curPx, gy + gh); ctx.stroke();

    stage.drawCallout(cartX, trackY + 38, 'Cart Position x(t)', hoveredIdx === 0);
    stage.drawCallout(cartX + vLen * 0.5, trackY - 38, `v = ${vVal.toFixed(1)} m/s`, hoveredIdx === 1);
    stage.drawCallout(gx + gw * 0.5, gy + 16, 'x(t) Curve & Time Sweep', hoveredIdx === 2);

    stage.setHitZones([
      { idx: 0, x: cartX - 30, y: trackY - 16, w: 60, h: 42 },
      { idx: 1, x: Math.min(cartX, cartX + vLen) - 10, y: trackY - 46, w: Math.abs(vLen) + 40, h: 30 },
      { idx: 2, x: gx, y: gy, w: gw, h: gh }
    ]);

    stage.container.querySelector('.js-km-dx').textContent = `${xVal.toFixed(1)} m`;
    stage.container.querySelector('.js-km-vnow').textContent = `${vVal.toFixed(1)} m/s`;
    stage.container.querySelector('.js-km-dist').textContent = `${distVal.toFixed(1)} m`;
  }, () => { tSim = 0; });

  return stage;
}

/* ==========================================================================
   2D PHYSICS: Projectile Motion & Vector Components
   ========================================================================== */
function mount2DProjectileMotion(container) {
  let angleDeg = 45;
  let speed = 24;
  let tFlight = 0;

  const stage = create2DAnimStage(container, {
    title: '2D Parabolic Projectile Trajectory & Vector Components',
    badge: '2D Trajectories',
    subtitle: 'Horizontal vₓ stays constant while downward gravity steadily bends v_y',
    controlsHtml: `
      <div class="nx-control-field">
        <label>Launch Angle θ <span class="mono js-pj-aval">45°</span></label>
        <input type="range" class="js-pj-a" min="15" max="80" step="5" value="45" />
      </div>
      <div class="nx-control-field">
        <label>Launch Speed v₀ <span class="mono js-pj-vval">24 m/s</span></label>
        <input type="range" class="js-pj-v" min="12" max="32" step="2" value="24" />
      </div>
    `,
    telemetryHtml: `
      <div class="nx-telemetry-item"><span>Peak Height H</span><strong class="js-pj-h">14.7 m</strong></div>
      <div class="nx-telemetry-item"><span>Range R</span><strong class="js-pj-r">58.7 m</strong></div>
    `,
    parts: [
      { label: 'Parabolic Arc', detail: 'Symmetric curve under constant g = 9.81 m/s² without air resistance; 45° maximizes range.' },
      { label: 'Horizontal Component (vₓ)', detail: 'Unchanged throughout flight (v₀ cos θ) because gravity acts purely vertically.' },
      { label: 'Vertical Component (v_y)', detail: 'Shrinks linearly to zero at the apex, then reverses downward.' }
    ]
  });

  stage.container.querySelector('.js-pj-a').addEventListener('input', e => {
    angleDeg = Number(e.target.value);
    stage.container.querySelector('.js-pj-aval').textContent = `${angleDeg}°`;
    tFlight = 0;
  });
  stage.container.querySelector('.js-pj-v').addEventListener('input', e => {
    speed = Number(e.target.value);
    stage.container.querySelector('.js-pj-vval').textContent = `${speed} m/s`;
    tFlight = 0;
  });

  stage.startLoop(({ ctx, w, h, dt, hoveredIdx }) => {
    ctx.clearRect(0, 0, w, h);
    const g = 9.81;
    const rad = (angleDeg * Math.PI) / 180;
    const vx = speed * Math.cos(rad);
    const vy0 = speed * Math.sin(rad);
    const totalT = (2 * vy0) / g;
    if (dt > 0) tFlight = (tFlight + dt) % Math.max(totalT, 0.5);

    const groundY = h - 42;
    const originX = 52;
    const scale = (w - 110) / 108;

    // Ground line
    ctx.strokeStyle = 'rgba(245,242,235,0.28)';
    ctx.beginPath(); ctx.moveTo(30, groundY); ctx.lineTo(w - 30, groundY); ctx.stroke();

    // Dashed parabola
    ctx.setLineDash([5, 5]);
    ctx.strokeStyle = hoveredIdx === 0 ? '#fbbf24' : 'rgba(96, 165, 250, 0.65)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    for (let s = 0; s <= 40; s++) {
      const ts = (s / 40) * totalT;
      const px = originX + vx * ts * scale;
      const py = groundY - (vy0 * ts - 0.5 * g * ts * ts) * scale;
      if (s === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();
    ctx.setLineDash([]);

    // Ball position
    const bx = originX + vx * tFlight * scale;
    const by = groundY - (vy0 * tFlight - 0.5 * g * tFlight * tFlight) * scale;
    const vyNow = vy0 - g * tFlight;

    ctx.fillStyle = '#fbbf24';
    ctx.beginPath(); ctx.arc(bx, by, 8, 0, Math.PI * 2); ctx.fill();

    // vx vector
    ctx.strokeStyle = hoveredIdx === 1 ? '#34d399' : '#10b981';
    ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(bx + vx * 1.9, by); ctx.stroke();

    // vy vector
    ctx.strokeStyle = hoveredIdx === 2 ? '#fda4af' : '#f43f5e';
    ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(bx, by - vyNow * 1.9); ctx.stroke();

    stage.drawCallout(w * 0.5, 24, 'Parabolic Trajectory', hoveredIdx === 0);
    stage.drawCallout(bx + vx * 1.9 + 24, by, 'vₓ', hoveredIdx === 1);
    stage.drawCallout(bx - 22, by - vyNow * 1.1, 'v_y', hoveredIdx === 2);

    stage.setHitZones([
      { idx: 0, x: originX, y: 20, w: w - 100, h: h - 75 },
      { idx: 1, x: bx, y: by - 14, w: Math.max(40, vx * 2.2), h: 28 },
      { idx: 2, x: bx - 30, y: Math.min(by, by - vyNow * 2) - 10, w: 60, h: Math.max(36, Math.abs(vyNow * 2.2)) }
    ]);

    const maxH = (vy0 * vy0) / (2 * g);
    const range = vx * totalT;
    stage.container.querySelector('.js-pj-h').textContent = `${maxH.toFixed(1)} m`;
    stage.container.querySelector('.js-pj-r').textContent = `${range.toFixed(1)} m`;
  }, () => { tFlight = 0; });

  return stage;
}

/* ==========================================================================
   2D PHYSICS: Circular Motion & Centripetal Force (F_c = mv²/r)
   ========================================================================== */
function mount2DCircularMotion(container) {
  let speed = 5;
  let radius = 85;
  let tetherCut = false;
  let theta = 0;
  let flyX = 0, flyY = 0, flyVx = 0, flyVy = 0;

  const stage = create2DAnimStage(container, {
    title: '2D Uniform Circular Motion & Centripetal Force',
    badge: '2D Centripetal',
    subtitle: 'Release the tether to verify inertia shoots the mass along the tangent line',
    controlsHtml: `
      <div class="nx-control-field">
        <label>Tangential Speed v <span class="mono js-cm-vval">5 m/s</span></label>
        <input type="range" class="js-cm-v" min="2" max="9" step="1" value="5" />
      </div>
      <div class="nx-control-field">
        <label>Orbit Radius r <span class="mono js-cm-rval">85 px</span></label>
        <input type="range" class="js-cm-r" min="55" max="105" step="5" value="85" />
      </div>
      <div class="nx-control-field">
        <label>Tether State</label>
        <button type="button" class="nx-btn nx-btn-sm nx-btn-outline-dark js-cm-cut">Cut Tether</button>
      </div>
    `,
    telemetryHtml: `
      <div class="nx-telemetry-item"><span>Centripetal Accel a_c</span><strong class="js-cm-ac">0.29 m/s²</strong></div>
      <div class="nx-telemetry-item"><span>Path Mode</span><strong class="js-cm-mode">Bound Circle</strong></div>
    `,
    parts: [
      { label: 'Centripetal Tether (F_c)', detail: 'Pulls radially inward toward center (F_c = mv²/r); curves velocity without speeding it up.' },
      { label: 'Tangent Velocity (v)', detail: 'Always perpendicular to the radius; cutting the tether releases the ball straight along this line.' },
      { label: 'Pivot Anchor', detail: 'Center of curvature supplying inward tension force.' }
    ]
  });

  const cutBtn = stage.container.querySelector('.js-cm-cut');
  stage.container.querySelector('.js-cm-v').addEventListener('input', e => {
    speed = Number(e.target.value);
    stage.container.querySelector('.js-cm-vval').textContent = `${speed} m/s`;
  });
  stage.container.querySelector('.js-cm-r').addEventListener('input', e => {
    radius = Number(e.target.value);
    stage.container.querySelector('.js-cm-rval').textContent = `${radius} px`;
  });
  cutBtn.addEventListener('click', () => {
    if (!tetherCut) {
      tetherCut = true;
      cutBtn.textContent = 'Reattach Tether';
    } else {
      tetherCut = false;
      cutBtn.textContent = 'Cut Tether';
    }
  });

  stage.startLoop(({ ctx, w, h, dt, hoveredIdx }) => {
    ctx.clearRect(0, 0, w, h);
    const cx = w / 2, cy = h / 2 + 4;

    ctx.setLineDash([4, 4]);
    ctx.strokeStyle = 'rgba(255,255,255,0.16)';
    ctx.beginPath(); ctx.arc(cx, cy, radius, 0, Math.PI * 2); ctx.stroke();
    ctx.setLineDash([]);

    let bx, by, tx, ty;
    if (!tetherCut) {
      if (dt > 0) theta += (speed * 22 / radius) * dt;
      bx = cx + Math.cos(theta) * radius;
      by = cy + Math.sin(theta) * radius;
      tx = -Math.sin(theta);
      ty = Math.cos(theta);
      flyX = bx; flyY = by; flyVx = tx * speed * 24; flyVy = ty * speed * 24;
      // Tether line & inward force
      ctx.strokeStyle = hoveredIdx === 0 ? '#fbbf24' : '#f43f5e';
      ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(bx, by); ctx.stroke();
    } else {
      if (dt > 0) {
        flyX += flyVx * dt;
        flyY += flyVy * dt;
        if (flyX < 10 || flyX > w - 10 || flyY < 10 || flyY > h - 10) {
          tetherCut = false;
          cutBtn.textContent = 'Cut Tether';
        }
      }
      bx = flyX; by = flyY;
      const mag = Math.hypot(flyVx, flyVy) || 1;
      tx = flyVx / mag; ty = flyVy / mag;
    }

    // Center pivot
    ctx.fillStyle = hoveredIdx === 2 ? '#fbbf24' : '#60a5fa';
    ctx.beginPath(); ctx.arc(cx, cy, 8, 0, Math.PI * 2); ctx.fill();

    // Tangent arrow
    ctx.strokeStyle = hoveredIdx === 1 ? '#34d399' : '#10b981';
    ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(bx + tx * 46, by + ty * 46); ctx.stroke();

    // Mass
    ctx.fillStyle = '#f59e0b';
    ctx.beginPath(); ctx.arc(bx, by, 10, 0, Math.PI * 2); ctx.fill();

    stage.drawCallout((cx + bx) / 2, (cy + by) / 2 - 14, 'F_c', hoveredIdx === 0);
    stage.drawCallout(bx + tx * 52, by + ty * 52, 'Tangent v', hoveredIdx === 1);
    stage.drawCallout(cx, cy + 20, 'Pivot', hoveredIdx === 2);

    stage.setHitZones([
      { idx: 0, x: Math.min(cx, bx) - 10, y: Math.min(cy, by) - 10, w: Math.abs(bx - cx) + 20, h: Math.abs(by - cy) + 20 },
      { idx: 1, x: bx + tx * 25 - 32, y: by + ty * 25 - 20, w: 64, h: 40 },
      { idx: 2, x: cx - 22, y: cy - 22, w: 44, h: 44 }
    ]);

    stage.container.querySelector('.js-cm-ac').textContent = `${((speed * speed) / (radius / 10)).toFixed(2)} m/s²`;
    stage.container.querySelector('.js-cm-mode').textContent = tetherCut ? 'Tangent Escape' : 'Bound Orbit';
  }, () => { tetherCut = false; cutBtn.textContent = 'Cut Tether'; theta = 0; });

  return stage;
}

/* ==========================================================================
   2D PHYSICS: Sound Longitudinal Waves & Pressure Graph
   ========================================================================== */
function mount2DSoundWaves(container) {
  let freq = 2;
  let mediumSpeed = 343;

  const cols = 22, rows = 4;
  const stage = create2DAnimStage(container, {
    title: '2D Longitudinal Sound Waves: Compressions & Rarefactions',
    badge: '2D Acoustics',
    subtitle: 'Air molecules vibrate back-and-forth parallel to travel direction while pressure peaks move forward',
    controlsHtml: `
      <div class="nx-control-field">
        <label>Speaker Pitch f <span class="mono js-sw-fval">220 Hz</span></label>
        <input type="range" class="js-sw-f" min="1" max="5" step="0.5" value="2" />
      </div>
      <div class="nx-control-field">
        <label>Medium</label>
        <select class="js-sw-med">
          <option value="343" selected>Air (343 m/s)</option>
          <option value="1480">Water (1,480 m/s)</option>
          <option value="5100">Steel (5,100 m/s)</option>
        </select>
      </div>
    `,
    telemetryHtml: `
      <div class="nx-telemetry-item"><span>Wave Speed v</span><strong class="js-sw-v">343 m/s</strong></div>
      <div class="nx-telemetry-item"><span>Oscillation Axis</span><strong>Parallel (Longitudinal)</strong></div>
    `,
    parts: [
      { label: 'Speaker Cone', detail: 'Vibrates back and forth to push air layers into dense compressions and thin rarefactions.' },
      { label: 'Compression Zones', detail: 'High-pressure bands where molecules crowd closely together.' },
      { label: 'Pressure Plot', detail: 'Sine wave representation translating molecule crowding into pressure peaks.' }
    ]
  });

  stage.container.querySelector('.js-sw-f').addEventListener('input', e => {
    freq = Number(e.target.value);
    stage.container.querySelector('.js-sw-fval').textContent = `${Math.round(freq * 110)} Hz`;
  });
  stage.container.querySelector('.js-sw-med').addEventListener('change', e => {
    mediumSpeed = Number(e.target.value);
    stage.container.querySelector('.js-sw-v').textContent = `${mediumSpeed} m/s`;
  });

  stage.startLoop(({ ctx, w, h, elapsed, hoveredIdx }) => {
    ctx.clearRect(0, 0, w, h);
    const speedFactor = mediumSpeed === 343 ? 2.4 : mediumSpeed === 1480 ? 4.0 : 5.6;

    // Speaker
    const coneX = 36 + Math.sin(elapsed * freq * speedFactor) * 5;
    ctx.fillStyle = hoveredIdx === 0 ? '#fbbf24' : '#f59e0b';
    ctx.fillRect(16, 48, coneX - 10, 94);

    const startX = 64;
    const spanW = w - 92;
    for (let c = 0; c < cols; c++) {
      const restX = startX + (c / (cols - 1)) * spanW;
      const phase = c * 0.45 * freq - elapsed * freq * speedFactor;
      const disp = Math.sin(phase) * 14;
      const crowd = -Math.cos(phase);
      for (let r = 0; r < rows; r++) {
        const y = 58 + r * 24;
        ctx.fillStyle = crowd > 0.35 ? (hoveredIdx === 1 ? '#fbbf24' : '#f59e0b') : '#60a5fa';
        ctx.beginPath(); ctx.arc(restX + disp, y, 4.2, 0, Math.PI * 2); ctx.fill();
      }
    }

    // Bottom pressure curve
    const gy = 178, gh = 86;
    ctx.fillStyle = '#0e1017';
    ctx.fillRect(startX, gy, spanW, gh);
    ctx.strokeStyle = hoveredIdx === 2 ? '#34d399' : '#10b981';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    for (let s = 0; s <= 60; s++) {
      const x = startX + (s / 60) * spanW;
      const y = gy + gh / 2 + Math.cos((s / 60) * cols * 0.45 * freq - elapsed * freq * speedFactor) * (gh * 0.34);
      if (s === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();

    stage.drawCallout(34, 30, 'Cone', hoveredIdx === 0);
    stage.drawCallout(w * 0.52, 30, 'Compressions & Rarefactions', hoveredIdx === 1);
    stage.drawCallout(w * 0.52, gy + 16, 'Pressure Wave P(x, t)', hoveredIdx === 2);

    stage.setHitZones([
      { idx: 0, x: 10, y: 20, w: 48, h: 140 },
      { idx: 1, x: startX, y: 24, w: spanW, h: 136 },
      { idx: 2, x: startX, y: gy, w: spanW, h: gh }
    ]);
  });

  return stage;
}

/* ==========================================================================
   2D PHYSICS: Reflection & Snell's Law Refraction Bench
   ========================================================================== */
function mount2DRefractionSnell(container, opts = {}) {
  let mode = opts.initialMode || 'refraction'; // 'reflection' | 'refraction'
  let angleDeg = 38;
  let n2 = 1.50;

  const stage = create2DAnimStage(container, {
    title: '2D Ray Optics: Reflection Mirror & Snell Refraction Bench',
    badge: '2D Ray Optics',
    subtitle: 'Compare equal mirror angles (θᵢ = θᵣ) with medium-index ray bending & total internal reflection',
    controlsHtml: `
      <div class="nx-control-field">
        <label>Optical Bench</label>
        <select class="js-sn-mode">
          <option value="refraction" ${mode === 'refraction' ? 'selected' : ''}>Snell Refraction (n₁ → n₂)</option>
          <option value="reflection" ${mode === 'reflection' ? 'selected' : ''}>Plane Mirror Reflection (θᵢ = θᵣ)</option>
        </select>
      </div>
      <div class="nx-control-field">
        <label>Incident Angle θᵢ <span class="mono js-sn-aval">${angleDeg}°</span></label>
        <input type="range" class="js-sn-a" min="5" max="80" step="1" value="${angleDeg}" />
      </div>
      <div class="nx-control-field">
        <label>Target Index n₂ <span class="mono js-sn-nval">${n2.toFixed(2)}</span></label>
        <input type="range" class="js-sn-n" min="1.00" max="2.40" step="0.05" value="${n2}" />
      </div>
    `,
    telemetryHtml: `
      <div class="nx-telemetry-item"><span>Reflected Angle</span><strong class="js-sn-refl">38.0°</strong></div>
      <div class="nx-telemetry-item"><span>Transmitted Angle</span><strong class="js-sn-trans">24.2°</strong></div>
    `,
    parts: [
      { label: 'Normal Line', detail: 'Perpendicular reference axis at the point of incidence; all optical angles measure from this line.' },
      { label: 'Incident & Reflected Rays', detail: 'Incoming beam meets the surface; mirror reflection always bounces at θᵣ = θᵢ.' },
      { label: 'Refracted Beam', detail: 'Light slows down in higher-index media (n₂ > n₁) and bends toward the normal.' }
    ]
  });

  stage.container.querySelector('.js-sn-mode').addEventListener('change', e => { mode = e.target.value; });
  stage.container.querySelector('.js-sn-a').addEventListener('input', e => {
    angleDeg = Number(e.target.value);
    stage.container.querySelector('.js-sn-aval').textContent = `${angleDeg}°`;
  });
  stage.container.querySelector('.js-sn-n').addEventListener('input', e => {
    n2 = Number(e.target.value);
    stage.container.querySelector('.js-sn-nval').textContent = n2.toFixed(2);
  });

  stage.startLoop(({ ctx, w, h, hoveredIdx }) => {
    ctx.clearRect(0, 0, w, h);
    const cx = w / 2, cy = h / 2;

    if (mode === 'refraction') {
      ctx.fillStyle = 'rgba(59, 130, 246, 0.16)';
      ctx.fillRect(0, cy, w, h - cy);
    } else {
      ctx.fillStyle = 'rgba(245, 158, 11, 0.16)';
      ctx.fillRect(0, cy, w, 12);
    }

    // Surface
    ctx.strokeStyle = '#94a3b8';
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(20, cy); ctx.lineTo(w - 20, cy); ctx.stroke();

    // Normal dashed
    ctx.setLineDash([5, 5]);
    ctx.strokeStyle = hoveredIdx === 0 ? '#fbbf24' : 'rgba(255,255,255,0.45)';
    ctx.beginPath(); ctx.moveTo(cx, 22); ctx.lineTo(cx, h - 22); ctx.stroke();
    ctx.setLineDash([]);

    const radI = (angleDeg * Math.PI) / 180;
    const len = 128;
    const ix = cx - Math.sin(radI) * len, iy = cy - Math.cos(radI) * len;
    const rx = cx + Math.sin(radI) * len, ry = cy - Math.cos(radI) * len;

    ctx.strokeStyle = hoveredIdx === 1 ? '#fde68a' : '#f59e0b';
    ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(ix, iy); ctx.lineTo(cx, cy); ctx.lineTo(rx, ry); ctx.stroke();

    let transText = 'Mirror (0% transmitted)';
    if (mode === 'refraction') {
      const sinT = (1.0 / n2) * Math.sin(radI);
      if (sinT <= 1) {
        const radT = Math.asin(sinT);
        const tx = cx + Math.sin(radT) * len;
        const ty = cy + Math.cos(radT) * len;
        ctx.strokeStyle = hoveredIdx === 2 ? '#60a5fa' : '#3b82f6';
        ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(tx, ty); ctx.stroke();
        transText = `${((radT * 180) / Math.PI).toFixed(1)}°`;
      }
    }

    stage.drawCallout(cx, 32, 'Normal Line', hoveredIdx === 0);
    stage.drawCallout(ix, iy + 14, `Incident ${angleDeg}°`, hoveredIdx === 1);
    stage.drawCallout(cx + 90, cy + 54, mode === 'refraction' ? `Refracted (n₂=${n2.toFixed(2)})` : 'Silver Mirror', hoveredIdx === 2);

    stage.setHitZones([
      { idx: 0, x: cx - 22, y: 18, w: 44, h: h - 36 },
      { idx: 1, x: 40, y: 18, w: w - 80, h: cy - 22 },
      { idx: 2, x: 40, y: cy, w: w - 80, h: h - cy - 10 }
    ]);

    stage.container.querySelector('.js-sn-refl').textContent = `${angleDeg.toFixed(1)}°`;
    stage.container.querySelector('.js-sn-trans').textContent = transText;
  });

  return stage;
}

/* ==========================================================================
   2D PHYSICS: Thin Lenses & Principal Ray Tracing (1/f = 1/d_o + 1/d_i)
   ========================================================================== */
function mount2DLensesRaytrace(container) {
  let lensType = 'convex';
  let focal = 85;
  let objDist = 175;

  const stage = create2DAnimStage(container, {
    title: '2D Lenses & Principal Ray Image Formation',
    badge: '2D Imaging',
    subtitle: 'Track parallel and central rays to predict real inverted vs virtual upright images',
    controlsHtml: `
      <div class="nx-control-field">
        <label>Lens Geometry</label>
        <select class="js-ln-type">
          <option value="convex" selected>Convex (Converging)</option>
          <option value="concave">Concave (Diverging)</option>
        </select>
      </div>
      <div class="nx-control-field">
        <label>Object Distance d_o <span class="mono js-ln-dval">175</span></label>
        <input type="range" class="js-ln-d" min="45" max="240" step="5" value="175" />
      </div>
    `,
    telemetryHtml: `
      <div class="nx-telemetry-item"><span>Image Nature</span><strong class="js-ln-nat">Real · Inverted</strong></div>
      <div class="nx-telemetry-item"><span>Magnification M</span><strong class="js-ln-mag">-0.94×</strong></div>
    `,
    parts: [
      { label: 'Optical Lens', detail: 'Refracts incoming light toward (convex) or away from (concave) the optical axis.' },
      { label: 'Focal Points (F)', detail: 'Parallel rays converge at F (+f) for convex lenses or diverge from F (-f).' },
      { label: 'Object & Formed Image', detail: 'Shows height scaling M = −d_i / d_o and inversion side.' }
    ]
  });

  stage.container.querySelector('.js-ln-type').addEventListener('change', e => { lensType = e.target.value; });
  stage.container.querySelector('.js-ln-d').addEventListener('input', e => {
    objDist = Number(e.target.value);
    stage.container.querySelector('.js-ln-dval').textContent = `${objDist}`;
  });

  stage.startLoop(({ ctx, w, h, hoveredIdx }) => {
    ctx.clearRect(0, 0, w, h);
    const lx = w / 2, ly = h / 2 + 6;
    const fSigned = lensType === 'convex' ? focal : -focal;

    // Axis
    ctx.strokeStyle = 'rgba(255,255,255,0.22)';
    ctx.beginPath(); ctx.moveTo(20, ly); ctx.lineTo(w - 20, ly); ctx.stroke();

    // Lens graphic
    ctx.strokeStyle = hoveredIdx === 0 ? '#fbbf24' : '#60a5fa';
    ctx.lineWidth = 3;
    ctx.beginPath();
    if (lensType === 'convex') {
      ctx.ellipse(lx, ly, 12, 92, 0, 0, Math.PI * 2);
    } else {
      ctx.moveTo(lx - 10, ly - 90); ctx.lineTo(lx + 10, ly - 90);
      ctx.lineTo(lx + 4, ly); ctx.lineTo(lx + 10, ly + 90);
      ctx.lineTo(lx - 10, ly + 90); ctx.lineTo(lx - 4, ly); ctx.closePath();
    }
    ctx.stroke();

    // Foci
    ctx.fillStyle = hoveredIdx === 1 ? '#fbbf24' : '#ef4444';
    [lx - focal, lx + focal].forEach(fx => {
      ctx.beginPath(); ctx.arc(fx, ly, 4.5, 0, Math.PI * 2); ctx.fill();
    });

    // Object arrow
    const ox = lx - objDist;
    const oh = 56;
    ctx.strokeStyle = '#10b981';
    ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(ox, ly); ctx.lineTo(ox, ly - oh); ctx.stroke();

    // Image calculation
    const denom = 1 / fSigned - 1 / objDist;
    const di = Math.abs(denom) < 0.0002 ? 9999 : 1 / denom;
    const mag = -di / objDist;
    const ix = Math.max(24, Math.min(w - 24, lx + di));
    const ih = Math.max(-96, Math.min(96, oh * mag));

    // Ray 1 (parallel then through F)
    ctx.strokeStyle = '#fbbf24';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(ox, ly - oh);
    ctx.lineTo(lx, ly - oh);
    ctx.lineTo(ix, ly - ih);
    ctx.stroke();

    // Ray 2 (through center)
    ctx.strokeStyle = '#93c5fd';
    ctx.beginPath();
    ctx.moveTo(ox, ly - oh);
    ctx.lineTo(lx, ly);
    ctx.lineTo(ix, ly - ih);
    ctx.stroke();

    // Image arrow
    ctx.strokeStyle = hoveredIdx === 2 ? '#fda4af' : '#f43f5e';
    ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(ix, ly); ctx.lineTo(ix, ly - ih); ctx.stroke();

    stage.drawCallout(lx, ly - 106, lensType === 'convex' ? 'Convex Lens' : 'Concave Lens', hoveredIdx === 0);
    stage.drawCallout(lx + focal, ly + 22, 'F', hoveredIdx === 1);
    stage.drawCallout(ix, ly - ih - (ih >= 0 ? 16 : -18), di > 0 ? 'Real Image' : 'Virtual Image', hoveredIdx === 2);

    stage.setHitZones([
      { idx: 0, x: lx - 22, y: ly - 95, w: 44, h: 190 },
      { idx: 1, x: lx + focal - 24, y: ly - 24, w: 48, h: 48 },
      { idx: 2, x: ix - 34, y: ly - 96, w: 68, h: 192 }
    ]);

    stage.container.querySelector('.js-ln-nat').textContent = di > 0 ? 'Real · Inverted' : 'Virtual · Upright';
    stage.container.querySelector('.js-ln-mag').textContent = `${mag.toFixed(2)}×`;
  });

  return stage;
}

/* ==========================================================================
   2D PHYSICS: Electromagnetic Spectrum & Orthogonal E + B Wave
   ========================================================================== */
function mount2DEMSpectrum(container) {
  const bands = [
    { name: 'Radio Waves', f: '10⁶ Hz', wl: '100 m', freqVis: 1.0, col: '#94a3b8' },
    { name: 'Infrared (IR)', f: '10¹³ Hz', wl: '10 μm', freqVis: 2.0, col: '#f97316' },
    { name: 'Visible Light', f: '5×10¹⁴ Hz', wl: '550 nm', freqVis: 3.0, col: '#fbbf24' },
    { name: 'Ultraviolet (UV)', f: '10¹⁶ Hz', wl: '30 nm', freqVis: 4.0, col: '#a855f7' },
    { name: 'Gamma Rays', f: '10²⁰ Hz', wl: '1 pm', freqVis: 5.2, col: '#38bdf8' }
  ];
  let idxBand = 2;

  const stage = create2DAnimStage(container, {
    title: '2D Electromagnetic Spectrum & Orthogonal E–B Oscillation',
    badge: '2D EM Radiation',
    subtitle: 'All bands travel at c = 3×10⁸ m/s in vacuum while frequency f and photon energy E = hf scale up',
    controlsHtml: `
      <div class="nx-control-field">
        <label>Spectrum Band <span class="mono js-em-bval">Visible Light</span></label>
        <input type="range" class="js-em-b" min="0" max="4" step="1" value="2" />
      </div>
    `,
    telemetryHtml: `
      <div class="nx-telemetry-item"><span>Wavelength λ</span><strong class="js-em-wl">550 nm</strong></div>
      <div class="nx-telemetry-item"><span>Frequency f</span><strong class="js-em-f">5×10¹⁴ Hz</strong></div>
      <div class="nx-telemetry-item"><span>Vacuum Speed</span><strong>3.00 × 10⁸ m/s</strong></div>
    `,
    parts: [
      { label: 'Electric Field (E)', detail: 'Vertical oscillating electric wave vector inducing magnetic change.' },
      { label: 'Magnetic Field (B)', detail: 'Perpendicular out-of-plane magnetic wave oscillating in phase with E.' },
      { label: 'Spectrum Bar', detail: 'Shows trade-off: shorter wavelength λ corresponds to higher photon frequency f and energy.' }
    ]
  });

  stage.container.querySelector('.js-em-b').addEventListener('input', e => {
    idxBand = Number(e.target.value);
    const b = bands[idxBand];
    stage.container.querySelector('.js-em-bval').textContent = b.name;
    stage.container.querySelector('.js-em-wl').textContent = b.wl;
    stage.container.querySelector('.js-em-f').textContent = b.f;
  });

  stage.startLoop(({ ctx, w, h, elapsed, hoveredIdx }) => {
    ctx.clearRect(0, 0, w, h);
    const b = bands[idxBand];
    const midY = 128;

    ctx.strokeStyle = 'rgba(255,255,255,0.22)';
    ctx.beginPath(); ctx.moveTo(32, midY); ctx.lineTo(w - 32, midY); ctx.stroke();

    // E wave
    ctx.strokeStyle = hoveredIdx === 0 ? '#ffffff' : b.col;
    ctx.lineWidth = 3;
    ctx.beginPath();
    for (let x = 36; x <= w - 36; x += 4) {
      const ph = ((x - 36) / (w - 72)) * Math.PI * 2 * b.freqVis - elapsed * 4;
      const y = midY - Math.sin(ph) * 62;
      if (x === 36) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();

    // B wave (tilted projection)
    ctx.strokeStyle = hoveredIdx === 1 ? '#34d399' : '#10b981';
    ctx.lineWidth = 2;
    ctx.beginPath();
    for (let x = 36; x <= w - 36; x += 4) {
      const ph = ((x - 36) / (w - 72)) * Math.PI * 2 * b.freqVis - elapsed * 4;
      const dx = Math.sin(ph) * 18;
      const y = midY + Math.sin(ph) * 28;
      if (x === 36) ctx.moveTo(x + dx, y);
      else ctx.lineTo(x + dx, y);
    }
    ctx.stroke();

    // Spectrum bar bottom
    const bw = w - 80;
    const bx0 = 40;
    bands.forEach((item, i) => {
      const segW = bw / bands.length;
      ctx.fillStyle = item.col;
      ctx.globalAlpha = i === idxBand ? 1 : 0.32;
      ctx.fillRect(bx0 + i * segW, h - 42, segW - 4, 14);
      ctx.globalAlpha = 1;
    });

    stage.drawCallout(w * 0.28, 32, 'E-Field Wave', hoveredIdx === 0);
    stage.drawCallout(w * 0.72, 32, 'Orthogonal B-Field', hoveredIdx === 1);
    stage.drawCallout(w * 0.5, h - 54, b.name, hoveredIdx === 2);

    stage.setHitZones([
      { idx: 0, x: 30, y: 20, w: w * 0.45, h: 195 },
      { idx: 1, x: w * 0.45, y: 20, w: w * 0.5, h: 195 },
      { idx: 2, x: bx0, y: h - 60, w: bw, h: 52 }
    ]);
  });

  return stage;
}

/* ==========================================================================
   2D PHYSICS: Coulomb Electrostatic Charges & Field Vectors
   ========================================================================== */
function mount2DCoulombCharges(container) {
  let q1 = 2;
  let q2 = -2;
  let dist = 170;

  const stage = create2DAnimStage(container, {
    title: '2D Electric Charge & Coulomb Inverse-Square Force',
    badge: '2D Electrostatics',
    subtitle: 'Flip signs between + and − to watch attraction switch to repulsion across distance r',
    controlsHtml: `
      <div class="nx-control-field">
        <label>Charge q₁ <span class="mono js-cc-q1v">+2 μC</span></label>
        <input type="range" class="js-cc-q1" min="-4" max="4" step="1" value="2" />
      </div>
      <div class="nx-control-field">
        <label>Charge q₂ <span class="mono js-cc-q2v">−2 μC</span></label>
        <input type="range" class="js-cc-q2" min="-4" max="4" step="1" value="-2" />
      </div>
      <div class="nx-control-field">
        <label>Separation r <span class="mono js-cc-rv">1.7 m</span></label>
        <input type="range" class="js-cc-r" min="90" max="260" step="10" value="170" />
      </div>
    `,
    telemetryHtml: `
      <div class="nx-telemetry-item"><span>Interaction</span><strong class="js-cc-type">Attractive</strong></div>
      <div class="nx-telemetry-item"><span>Relative Force F</span><strong class="js-cc-f">1.38 F₀</strong></div>
    `,
    parts: [
      { label: 'Source Charge q₁', detail: 'Positive (+) emits outward field lines; negative (−) draws lines inward.' },
      { label: 'Test Charge q₂', detail: 'Experiences equal and opposite electrostatic force along the connecting axis.' },
      { label: 'Coulomb Force Arrows', detail: 'Length scales with |q₁·q₂| / r² — halving separation quadruples the force.' }
    ]
  });

  stage.container.querySelector('.js-cc-q1').addEventListener('input', e => {
    q1 = Number(e.target.value) || 1;
    stage.container.querySelector('.js-cc-q1v').textContent = `${q1 > 0 ? '+' : ''}${q1} μC`;
  });
  stage.container.querySelector('.js-cc-q2').addEventListener('input', e => {
    q2 = Number(e.target.value) || -1;
    stage.container.querySelector('.js-cc-q2v').textContent = `${q2 > 0 ? '+' : ''}${q2} μC`;
  });
  stage.container.querySelector('.js-cc-r').addEventListener('input', e => {
    dist = Number(e.target.value);
    stage.container.querySelector('.js-cc-rv').textContent = `${(dist / 100).toFixed(1)} m`;
  });

  stage.startLoop(({ ctx, w, h, elapsed, hoveredIdx }) => {
    ctx.clearRect(0, 0, w, h);
    const cy = h / 2 + 8;
    const x1 = w / 2 - dist / 2;
    const x2 = w / 2 + dist / 2;
    const attract = q1 * q2 < 0;
    const forceRel = (Math.abs(q1 * q2) / Math.pow(dist / 100, 2));
    const arrowLen = Math.min(72, Math.max(18, forceRel * 22));

    // Radial glow lines
    [
      { x: x1, q: q1 },
      { x: x2, q: q2 }
    ].forEach(c => {
      ctx.strokeStyle = c.q > 0 ? 'rgba(244, 63, 94, 0.35)' : 'rgba(59, 130, 246, 0.35)';
      ctx.lineWidth = 1.5;
      for (let k = 0; k < 10; k++) {
        const a = (k / 10) * Math.PI * 2 + elapsed * 0.2;
        ctx.beginPath();
        ctx.moveTo(c.x + Math.cos(a) * 20, cy + Math.sin(a) * 20);
        ctx.lineTo(c.x + Math.cos(a) * 52, cy + Math.sin(a) * 52);
        ctx.stroke();
      }
    });

    // Force arrows
    const dir1 = attract ? 1 : -1;
    const dir2 = attract ? -1 : 1;
    ctx.strokeStyle = hoveredIdx === 2 ? '#ffffff' : '#fbbf24';
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.moveTo(x1, cy); ctx.lineTo(x1 + dir1 * arrowLen, cy);
    ctx.moveTo(x2, cy); ctx.lineTo(x2 + dir2 * arrowLen, cy);
    ctx.stroke();

    // Spheres
    [
      { x: x1, q: q1, hi: hoveredIdx === 0 },
      { x: x2, q: q2, hi: hoveredIdx === 1 }
    ].forEach(c => {
      ctx.fillStyle = c.q > 0 ? '#e11d48' : '#2563eb';
      ctx.beginPath(); ctx.arc(c.x, cy, c.hi ? 23 : 20, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.font = '700 15px "IBM Plex Mono", monospace';
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(c.q > 0 ? `+${c.q}` : `${c.q}`, c.x, cy);
    });

    stage.drawCallout(x1, cy - 40, `q₁ (${q1 > 0 ? '+' : ''}${q1} μC)`, hoveredIdx === 0);
    stage.drawCallout(x2, cy - 40, `q₂ (${q2 > 0 ? '+' : ''}${q2} μC)`, hoveredIdx === 1);
    stage.drawCallout(w / 2, cy + 56, attract ? 'Opposite Attract ← →' : 'Like Repel ← →', hoveredIdx === 2);

    stage.setHitZones([
      { idx: 0, x: x1 - 32, y: cy - 45, w: 64, h: 80 },
      { idx: 1, x: x2 - 32, y: cy - 45, w: 64, h: 80 },
      { idx: 2, x: w / 2 - 90, y: cy + 30, w: 180, h: 48 }
    ]);

    stage.container.querySelector('.js-cc-type').textContent = attract ? 'Attractive Force' : 'Repulsive Force';
    stage.container.querySelector('.js-cc-f').textContent = `${forceRel.toFixed(2)} F₀`;
  });

  return stage;
}

/* ==========================================================================
   2D PHYSICS: Series vs Parallel Circuits (Kirchhoff Rules)
   ========================================================================== */
function mount2DSeriesParallel(container) {
  let topology = 'parallel';
  let volts = 12;
  let r1 = 4;
  let r2 = 6;

  const stage = create2DAnimStage(container, {
    title: '2D Series vs Parallel Circuits & Kirchhoff Splits',
    badge: '2D Topology',
    subtitle: 'Switch between Series (shared current) and Parallel (shared voltage) paths',
    controlsHtml: `
      <div class="nx-control-field">
        <label>Wiring Topology</label>
        <select class="js-sp-top">
          <option value="parallel" selected>Parallel Branches</option>
          <option value="series">Series Loop</option>
        </select>
      </div>
      <div class="nx-control-field">
        <label>R₁ <span class="mono js-sp-r1v">4 Ω</span></label>
        <input type="range" class="js-sp-r1" min="2" max="12" step="1" value="4" />
      </div>
      <div class="nx-control-field">
        <label>R₂ <span class="mono js-sp-r2v">6 Ω</span></label>
        <input type="range" class="js-sp-r2" min="2" max="12" step="1" value="6" />
      </div>
    `,
    telemetryHtml: `
      <div class="nx-telemetry-item"><span>Equivalent R_eq</span><strong class="js-sp-req">2.40 Ω</strong></div>
      <div class="nx-telemetry-item"><span>Total Current I_tot</span><strong class="js-sp-itot">5.00 A</strong></div>
    `,
    parts: [
      { label: '12 V Battery', detail: 'Supplies potential difference V across the entire network.' },
      { label: 'Resistor R₁', detail: 'Draws I₁ = V/R₁ in parallel, or shares total current in series.' },
      { label: 'Resistor R₂', detail: 'Parallel branch adds another path, lowering total resistance R_eq below both R₁ and R₂.' }
    ]
  });

  stage.container.querySelector('.js-sp-top').addEventListener('change', e => { topology = e.target.value; });
  stage.container.querySelector('.js-sp-r1').addEventListener('input', e => {
    r1 = Number(e.target.value);
    stage.container.querySelector('.js-sp-r1v').textContent = `${r1} Ω`;
  });
  stage.container.querySelector('.js-sp-r2').addEventListener('input', e => {
    r2 = Number(e.target.value);
    stage.container.querySelector('.js-sp-r2v').textContent = `${r2} Ω`;
  });

  stage.startLoop(({ ctx, w, h, elapsed, hoveredIdx }) => {
    ctx.clearRect(0, 0, w, h);
    const req = topology === 'series' ? r1 + r2 : (r1 * r2) / (r1 + r2);
    const itot = volts / req;

    const lx = 90, rx = w - 90;
    const topY = 72, botY = 220, midY = (topY + botY) / 2;

    // Battery on left
    ctx.strokeStyle = hoveredIdx === 0 ? '#fbbf24' : '#f59e0b';
    ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(lx - 18, midY - 12); ctx.lineTo(lx + 18, midY - 12); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(lx - 10, midY + 12); ctx.lineTo(lx + 10, midY + 12); ctx.stroke();

    ctx.strokeStyle = '#60a5fa';
    ctx.lineWidth = 2.5;
    if (topology === 'series') {
      ctx.strokeRect(lx, topY, rx - lx, botY - topY);
      const xR1 = lx + (rx - lx) * 0.35;
      const xR2 = lx + (rx - lx) * 0.70;
      ctx.fillStyle = hoveredIdx === 1 ? '#fbbf24' : '#334155';
      ctx.fillRect(xR1 - 28, topY - 14, 56, 28);
      ctx.fillStyle = hoveredIdx === 2 ? '#fbbf24' : '#334155';
      ctx.fillRect(xR2 - 28, topY - 14, 56, 28);

      // Dots
      for (let i = 0; i < 6; i++) {
        const u = ((i / 6) + elapsed * Math.min(1.5, itot * 0.1)) % 1;
        const px = lx + u * (rx - lx);
        ctx.fillStyle = '#34d399';
        ctx.beginPath(); ctx.arc(px, botY, 4.5, 0, Math.PI * 2); ctx.fill();
      }
      stage.drawCallout(xR1, topY - 26, `R₁ = ${r1} Ω`, hoveredIdx === 1);
      stage.drawCallout(xR2, topY - 26, `R₂ = ${r2} Ω`, hoveredIdx === 2);
      stage.setHitZones([
        { idx: 0, x: lx - 36, y: midY - 36, w: 72, h: 72 },
        { idx: 1, x: xR1 - 36, y: topY - 36, w: 72, h: 64 },
        { idx: 2, x: xR2 - 36, y: topY - 36, w: 72, h: 64 }
      ]);
    } else {
      ctx.strokeRect(lx, topY, rx - lx, botY - topY);
      ctx.beginPath(); ctx.moveTo(lx, midY); ctx.lineTo(rx, midY); ctx.stroke();
      const midX = (lx + rx) / 2;
      ctx.fillStyle = hoveredIdx === 1 ? '#fbbf24' : '#334155';
      ctx.fillRect(midX - 30, topY - 14, 60, 28);
      ctx.fillStyle = hoveredIdx === 2 ? '#fbbf24' : '#334155';
      ctx.fillRect(midX - 30, midY - 14, 60, 28);

      for (let i = 0; i < 5; i++) {
        const u1 = ((i / 5) + elapsed * Math.min(1.8, (volts / r1) * 0.14)) % 1;
        const u2 = ((i / 5) + elapsed * Math.min(1.8, (volts / r2) * 0.14)) % 1;
        ctx.fillStyle = '#34d399';
        ctx.beginPath(); ctx.arc(lx + u1 * (rx - lx), topY, 4.5, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(lx + u2 * (rx - lx), midY, 4.5, 0, Math.PI * 2); ctx.fill();
      }
      stage.drawCallout(midX, topY - 26, `R₁ = ${r1} Ω (${(volts / r1).toFixed(1)} A)`, hoveredIdx === 1);
      stage.drawCallout(midX, midY + 26, `R₂ = ${r2} Ω (${(volts / r2).toFixed(1)} A)`, hoveredIdx === 2);
      stage.setHitZones([
        { idx: 0, x: lx - 36, y: midY - 36, w: 72, h: 72 },
        { idx: 1, x: midX - 50, y: topY - 36, w: 100, h: 56 },
        { idx: 2, x: midX - 50, y: midY - 20, w: 100, h: 56 }
      ]);
    }
    stage.drawCallout(lx, topY - 24, '12 V Source', hoveredIdx === 0);

    stage.container.querySelector('.js-sp-req').textContent = `${req.toFixed(2)} Ω`;
    stage.container.querySelector('.js-sp-itot').textContent = `${itot.toFixed(2)} A`;
  });

  return stage;
}

/* ==========================================================================
   2D PHYSICS: Magnetic Fields & Lorentz Charge Deflection
   ========================================================================== */
function mount2DMagneticFields(container) {
  let bTesla = 1.5;

  const stage = create2DAnimStage(container, {
    title: '2D Magnetic Flux Loops & Lorentz Charge Deflection',
    badge: '2D Magnetism',
    subtitle: 'Bar magnet dipole loops emerge from North into South while perpendicular B bends moving +q',
    controlsHtml: `
      <div class="nx-control-field">
        <label>Magnetic Field Strength B <span class="mono js-mf-bval">1.5 T</span></label>
        <input type="range" class="js-mf-b" min="0.5" max="3.0" step="0.25" value="1.5" />
      </div>
    `,
    telemetryHtml: `
      <div class="nx-telemetry-item"><span>Lorentz Force</span><strong>F = q · v × B</strong></div>
      <div class="nx-telemetry-item"><span>Cyclotron Curvature</span><strong class="js-mf-curv">Medium</strong></div>
    `,
    parts: [
      { label: 'Bar Magnet (N / S)', detail: 'Magnetic dipoles always form closed North-to-South flux loops.' },
      { label: 'B-Field Flux Lines', detail: 'Field strength is densest right at the poles.' },
      { label: 'Deflected +q Charge', detail: 'Moving charge in perpendicular magnetic field curves continuously without changing speed.' }
    ]
  });

  stage.container.querySelector('.js-mf-b').addEventListener('input', e => {
    bTesla = Number(e.target.value);
    stage.container.querySelector('.js-mf-bval').textContent = `${bTesla.toFixed(2)} T`;
    stage.container.querySelector('.js-mf-curv').textContent = bTesla < 1.2 ? 'Gentle Curve' : bTesla < 2.2 ? 'Medium Curve' : 'Tight Spiral';
  });

  stage.startLoop(({ ctx, w, h, elapsed, hoveredIdx }) => {
    ctx.clearRect(0, 0, w, h);
    const leftCx = w * 0.30, cy = h / 2 + 8;

    // Flux arcs
    ctx.strokeStyle = hoveredIdx === 1 ? '#fbbf24' : 'rgba(96, 165, 250, 0.55)';
    ctx.lineWidth = 2;
    [34, 62, 92].forEach(ry => {
      ctx.beginPath(); ctx.ellipse(leftCx, cy, 86, ry, 0, 0, Math.PI * 2); ctx.stroke();
    });

    // Magnet
    ctx.fillStyle = hoveredIdx === 0 ? '#fbbf24' : '#ef4444';
    ctx.fillRect(leftCx - 64, cy - 18, 64, 36);
    ctx.fillStyle = '#3b82f6';
    ctx.fillRect(leftCx, cy - 18, 64, 36);
    ctx.fillStyle = '#ffffff';
    ctx.font = '700 14px "IBM Plex Mono", monospace';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText('N', leftCx - 32, cy);
    ctx.fillText('S', leftCx + 32, cy);

    // Right: Lorentz circular trajectory box
    const bx = w * 0.54, bw = w * 0.41;
    ctx.fillStyle = '#0e1017';
    ctx.fillRect(bx, 32, bw, h - 54);
    const rOrb = 88 / bTesla;
    const ocx = bx + bw * 0.52, ocy = cy;
    ctx.setLineDash([4, 4]);
    ctx.strokeStyle = 'rgba(255,255,255,0.22)';
    ctx.beginPath(); ctx.arc(ocx, ocy, Math.min(82, rOrb), 0, Math.PI * 2); ctx.stroke();
    ctx.setLineDash([]);

    const ang = elapsed * bTesla * 1.4;
    const px = ocx + Math.cos(ang) * Math.min(82, rOrb);
    const py = ocy + Math.sin(ang) * Math.min(82, rOrb);
    ctx.fillStyle = hoveredIdx === 2 ? '#fde68a' : '#10b981';
    ctx.beginPath(); ctx.arc(px, py, 8, 0, Math.PI * 2); ctx.fill();

    stage.drawCallout(leftCx, cy - 34, 'Magnetic Dipole', hoveredIdx === 0);
    stage.drawCallout(leftCx, cy + 76, 'Closed Flux Loops', hoveredIdx === 1);
    stage.drawCallout(ocx, 48, 'Lorentz Orbit (+q)', hoveredIdx === 2);

    stage.setHitZones([
      { idx: 0, x: leftCx - 68, y: cy - 22, w: 136, h: 44 },
      { idx: 1, x: leftCx - 95, y: 24, w: 190, h: h - 44 },
      { idx: 2, x: bx, y: 24, w: bw, h: h - 44 }
    ]);
  });

  return stage;
}

/* ==========================================================================
   2D PHYSICS: Radioactive Half-Life Decay Curve
   ========================================================================== */
function mount2DNuclearDecay(container) {
  let halfLife = 3.0;
  let elapsedSim = 0;
  const nuclei = Array.from({ length: 48 }, (_, i) => ({
    x: 44 + (i % 8) * 32,
    y: 58 + Math.floor(i / 8) * 34,
    decayT: -halfLife * Math.log2(Math.max(0.02, ((i * 37 + 13) % 49) / 50))
  }));

  function resetNuclei() {
    elapsedSim = 0;
    nuclei.forEach((n, i) => {
      n.decayT = -halfLife * Math.log2(Math.max(0.02, ((i * 29 + 7) % 49) / 50));
    });
  }

  const stage = create2DAnimStage(container, {
    title: '2D Radioactivity: Stochastic Decay & Exponential Half-Life N(t)',
    badge: '2D Nuclear',
    subtitle: 'Every half-life interval t₁/₂ cuts remaining unstable parent nuclei in half',
    controlsHtml: `
      <div class="nx-control-field">
        <label>Half-Life t₁/₂ <span class="mono js-nd-hlv">3.0 s</span></label>
        <input type="range" class="js-nd-hl" min="1.5" max="6.0" step="0.5" value="3.0" />
      </div>
    `,
    telemetryHtml: `
      <div class="nx-telemetry-item"><span>Elapsed Time</span><strong class="js-nd-t">0.0 s</strong></div>
      <div class="nx-telemetry-item"><span>Unstable Remaining</span><strong class="js-nd-rem">48 / 48</strong></div>
    `,
    parts: [
      { label: 'Parent Nuclei (Amber)', detail: 'Unstable isotope atoms awaiting random quantum tunneling decay.' },
      { label: 'Daughter Nuclei (Blue)', detail: 'Stabilized nuclei after emitting an α, β⁻, or γ quantum.' },
      { label: 'Exponential N(t) Curve', detail: 'Smooth N₀·(½)^(t/t½) curve tracks macro statistical decay.' }
    ]
  });

  stage.container.querySelector('.js-nd-hl').addEventListener('input', e => {
    halfLife = Number(e.target.value);
    stage.container.querySelector('.js-nd-hlv').textContent = `${halfLife.toFixed(1)} s`;
    resetNuclei();
  });

  stage.startLoop(({ ctx, w, h, dt, hoveredIdx }) => {
    ctx.clearRect(0, 0, w, h);
    if (dt > 0) elapsedSim = (elapsedSim + dt) % 14.0;
    if (elapsedSim < 0.04) resetNuclei();

    let alive = 0;
    nuclei.forEach(n => {
      const decayed = elapsedSim >= n.decayT;
      if (!decayed) alive++;
      ctx.fillStyle = decayed ? (hoveredIdx === 1 ? '#60a5fa' : '#3b82f6') : (hoveredIdx === 0 ? '#fde68a' : '#f59e0b');
      ctx.beginPath(); ctx.arc(n.x, n.y, 9, 0, Math.PI * 2); ctx.fill();
    });

    // Right curve
    const gx = Math.max(310, w * 0.50), gw = w - gx - 28, gy = 48, gh = h - 82;
    ctx.fillStyle = '#0e1017';
    ctx.fillRect(gx, gy, gw, gh);
    ctx.strokeStyle = hoveredIdx === 2 ? '#fbbf24' : '#10b981';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    for (let s = 0; s <= 40; s++) {
      const ts = (s / 40) * 14.0;
      const frac = Math.pow(0.5, ts / halfLife);
      const px = gx + (s / 40) * gw;
      const py = gy + gh - 12 - frac * (gh - 28);
      if (s === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();

    const curX = gx + (elapsedSim / 14.0) * gw;
    ctx.strokeStyle = '#fbbf24';
    ctx.beginPath(); ctx.moveTo(curX, gy); ctx.lineTo(curX, gy + gh); ctx.stroke();

    stage.drawCallout(156, 26, 'Unstable Sample Grid', hoveredIdx === 0);
    stage.drawCallout(156, h - 18, 'Decayed Daughters', hoveredIdx === 1);
    stage.drawCallout(gx + gw * 0.5, 26, 'N(t) = N₀ · (½)^(t/t₁/₂)', hoveredIdx === 2);

    stage.setHitZones([
      { idx: 0, x: 24, y: 20, w: gx - 40, h: h * 0.55 },
      { idx: 1, x: 24, y: h * 0.55, w: gx - 40, h: h * 0.45 },
      { idx: 2, x: gx, y: gy - 15, w: gw, h: gh + 20 }
    ]);

    stage.container.querySelector('.js-nd-t').textContent = `${elapsedSim.toFixed(1)} s`;
    stage.container.querySelector('.js-nd-rem').textContent = `${alive} / ${nuclei.length}`;
  }, resetNuclei);

  return stage;
}

/* ==========================================================================
   2D PHYSICS: Nuclear Fission vs Fusion Energy Release
   ========================================================================== */
function mount2DFissionFusion(container) {
  let mode = 'fission';

  const stage = create2DAnimStage(container, {
    title: '2D Nuclear Fission (²³⁵U) vs D–T Fusion Energy Release',
    badge: '2D Nuclear Energy',
    subtitle: 'Converting tiny mass defect Δm into immense binding energy via E = Δm · c²',
    controlsHtml: `
      <div class="nx-control-field">
        <label>Nuclear Process</label>
        <select class="js-ff-mode">
          <option value="fission" selected>Heavy Nucleus Fission (n + ²³⁵U)</option>
          <option value="fusion">Light Nuclei Fusion (²H + ³H → ⁴He)</option>
        </select>
      </div>
    `,
    telemetryHtml: `
      <div class="nx-telemetry-item"><span>Reaction Energy</span><strong class="js-ff-e">~200 MeV / event</strong></div>
      <div class="nx-telemetry-item"><span>Source</span><strong>Mass Defect Δm · c²</strong></div>
    `,
    parts: [
      { label: 'Reacting Nuclei', detail: 'In fission, a slow neutron destabilizes ²³⁵U; in fusion, extreme heat forces light isotopes together.' },
      { label: 'Reaction Flash & Products', detail: 'Tighter binding energy per nucleon releases MeV-scale kinetic energy + free neutrons.' }
    ]
  });

  stage.container.querySelector('.js-ff-mode').addEventListener('change', e => {
    mode = e.target.value;
    stage.container.querySelector('.js-ff-e').textContent = mode === 'fission' ? '~200 MeV / split' : '17.6 MeV / fusion';
  });

  stage.startLoop(({ ctx, w, h, elapsed, hoveredIdx }) => {
    ctx.clearRect(0, 0, w, h);
    const cy = h / 2 + 8;
    const t = (elapsed * 0.45) % 1;
    const cx = w / 2;

    if (mode === 'fission') {
      if (t < 0.45) {
        const nx = 90 + (t / 0.45) * (cx - 120);
        ctx.fillStyle = hoveredIdx === 0 ? '#ffffff' : '#60a5fa';
        ctx.beginPath(); ctx.arc(nx, cy, 8, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#f59e0b';
        ctx.beginPath(); ctx.arc(cx, cy, 34, 0, Math.PI * 2); ctx.fill();
      } else {
        const u = (t - 0.45) / 0.55;
        ctx.fillStyle = `rgba(251, 191, 36, ${Math.max(0, 0.7 - u)})`;
        ctx.beginPath(); ctx.arc(cx, cy, 20 + u * 55, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = hoveredIdx === 1 ? '#34d399' : '#10b981';
        ctx.beginPath(); ctx.arc(cx - u * 110, cy - u * 38, 22, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(cx + u * 110, cy + u * 38, 19, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#60a5fa';
        [-28, 0, 28].forEach(dy => {
          ctx.beginPath(); ctx.arc(cx + u * 155, cy + dy * u * 1.4, 6, 0, Math.PI * 2); ctx.fill();
        });
      }
      stage.drawCallout(cx, 32, t < 0.45 ? 'Slow Neutron → ²³⁵U' : 'Ba + Kr + 3 Neutrons + 200 MeV', true);
    } else {
      if (t < 0.48) {
        const sep = 135 * (1 - t / 0.48);
        ctx.fillStyle = hoveredIdx === 0 ? '#fde68a' : '#f59e0b';
        ctx.beginPath(); ctx.arc(cx - sep, cy, 16, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#3b82f6';
        ctx.beginPath(); ctx.arc(cx + sep, cy, 18, 0, Math.PI * 2); ctx.fill();
      } else {
        const u = (t - 0.48) / 0.52;
        ctx.fillStyle = `rgba(251, 191, 36, ${Math.max(0, 0.85 - u)})`;
        ctx.beginPath(); ctx.arc(cx, cy, 24 + u * 64, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = hoveredIdx === 1 ? '#34d399' : '#10b981';
        ctx.beginPath(); ctx.arc(cx - u * 55, cy, 22, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#60a5fa';
        ctx.beginPath(); ctx.arc(cx + u * 155, cy - u * 35, 7, 0, Math.PI * 2); ctx.fill();
      }
      stage.drawCallout(cx, 32, t < 0.48 ? 'Deuterium (²H) + Tritium (³H)' : 'Helium-4 + Neutron + 17.6 MeV', true);
    }

    stage.setHitZones([
      { idx: 0, x: 40, y: 20, w: w * 0.45, h: h - 30 },
      { idx: 1, x: w * 0.5, y: 20, w: w * 0.45, h: h - 30 }
    ]);
  });

  return stage;
}

/* ==========================================================================
   2D PHYSICS: Quantum Photoelectric Effect (E = hf − Φ)
   ========================================================================== */
function mount2DQuantumPhotoelectric(container) {
  let freqScale = 3.0; // Threshold around 2.6
  let workFn = 2.5;

  const electrons = Array.from({ length: 6 }, (_, i) => ({ x: 80, y: 80 + i * 32, active: false }));

  const stage = create2DAnimStage(container, {
    title: '2D Quantum Photoelectric Effect: Discrete Photon Quanta',
    badge: '2D Quantum',
    subtitle: 'Increasing light intensity without reaching threshold frequency f₀ = Φ/h ejects zero electrons',
    controlsHtml: `
      <div class="nx-control-field">
        <label>Photon Frequency f <span class="mono js-qp-fv">3.0×10¹⁵ Hz</span></label>
        <input type="range" class="js-qp-f" min="1.2" max="4.5" step="0.2" value="3.0" />
      </div>
      <div class="nx-control-field">
        <label>Metal Work Function Φ <span class="mono js-qp-wv">2.5 eV</span></label>
        <input type="range" class="js-qp-w" min="1.8" max="3.8" step="0.2" value="2.5" />
      </div>
    `,
    telemetryHtml: `
      <div class="nx-telemetry-item"><span>Emission State</span><strong class="js-qp-state">Electrons Ejected</strong></div>
      <div class="nx-telemetry-item"><span>Max Electron KE</span><strong class="js-qp-ke">0.50 eV</strong></div>
    `,
    parts: [
      { label: 'Incoming Photons (hf)', detail: 'Discrete energy packets; UV beats red light per photon regardless of beam brightness.' },
      { label: 'Metal Plate Target (Φ)', detail: 'Binding threshold holding conduction electrons inside the surface.' },
      { label: 'Photoelectrons (KE_max)', detail: 'Escape only when hf > Φ with excess energy KE_max = hf − Φ.' }
    ]
  });

  stage.container.querySelector('.js-qp-f').addEventListener('input', e => {
    freqScale = Number(e.target.value);
    stage.container.querySelector('.js-qp-fv').textContent = `${freqScale.toFixed(1)}×10¹⁵ Hz`;
  });
  stage.container.querySelector('.js-qp-w').addEventListener('input', e => {
    workFn = Number(e.target.value);
    stage.container.querySelector('.js-qp-wv').textContent = `${workFn.toFixed(1)} eV`;
  });

  stage.startLoop(({ ctx, w, h, dt, elapsed, hoveredIdx }) => {
    ctx.clearRect(0, 0, w, h);
    const excess = freqScale - workFn;
    const emits = excess > 0;
    const plateX = 110;

    // Metal Plate
    ctx.fillStyle = hoveredIdx === 1 ? '#94a3b8' : '#475569';
    ctx.fillRect(plateX - 18, 48, 22, h - 84);

    // Incoming Photons
    const photonCol = freqScale > 3.3 ? '#a855f7' : freqScale > 2.3 ? '#3b82f6' : '#ef4444';
    for (let i = 0; i < 4; i++) {
      const u = ((elapsed * 0.8 + i * 0.25) % 1);
      const px = 22 + u * (plateX - 38);
      const py = 72 + i * 44;
      ctx.fillStyle = hoveredIdx === 0 ? '#ffffff' : photonCol;
      ctx.beginPath(); ctx.arc(px, py, 6, 0, Math.PI * 2); ctx.fill();
    }

    // Ejected photoelectrons
    if (emits) {
      electrons.forEach((el, idx) => {
        if (dt > 0) {
          el.x += (85 + excess * 75) * dt;
          if (el.x > w - 40) el.x = plateX + 12;
        }
        ctx.fillStyle = hoveredIdx === 2 ? '#fde68a' : '#10b981';
        ctx.beginPath(); ctx.arc(el.x, 68 + idx * 32, 6, 0, Math.PI * 2); ctx.fill();
      });
    }

    // Collector plate
    ctx.fillStyle = '#334155';
    ctx.fillRect(w - 48, 48, 12, h - 84);

    stage.drawCallout(58, 28, 'Photons (hf)', hoveredIdx === 0);
    stage.drawCallout(plateX, h - 18, `Metal (Φ=${workFn.toFixed(1)} eV)`, hoveredIdx === 1);
    stage.drawCallout(w * 0.62, 28, emits ? 'Photoelectrons KE = hf − Φ' : 'Blocked Below Threshold!', hoveredIdx === 2);

    stage.setHitZones([
      { idx: 0, x: 10, y: 20, w: plateX - 24, h: h - 30 },
      { idx: 1, x: plateX - 26, y: 40, w: 42, h: h - 70 },
      { idx: 2, x: plateX + 20, y: 20, w: w - plateX - 50, h: h - 30 }
    ]);

    stage.container.querySelector('.js-qp-state').textContent = emits ? 'Electrons Ejected' : 'Below Cutoff (Zero Current)';
    stage.container.querySelector('.js-qp-ke').textContent = emits ? `${excess.toFixed(2)} eV` : '0.00 eV';
  });

  return stage;
}

/* ==========================================================================
   2D PHYSICS: Special Relativity Light-Clock Time Dilation
   ========================================================================== */
function mount2DRelativityClock(container) {
  let beta = 0.60;

  const stage = create2DAnimStage(container, {
    title: '2D Special Relativity: Moving Light Clock & Time Dilation',
    badge: '2D Spacetime',
    subtitle: 'Because c is identical for every observer, a longer diagonal light path slows moving clock ticks',
    controlsHtml: `
      <div class="nx-control-field">
        <label>Spacecraft Speed β = v/c <span class="mono js-rl-bval">0.60 c</span></label>
        <input type="range" class="js-rl-b" min="0" max="0.95" step="0.05" value="0.60" />
      </div>
    `,
    telemetryHtml: `
      <div class="nx-telemetry-item"><span>Lorentz Factor γ</span><strong class="js-rl-g">1.25×</strong></div>
      <div class="nx-telemetry-item"><span>Tick Duration Δt</span><strong class="js-rl-dt">1.25 Δt₀</strong></div>
    `,
    parts: [
      { label: 'Stationary Rest Clock', detail: 'Light bounces purely vertically across mirror gap L every Δt₀ = 2L/c.' },
      { label: 'Moving Spacecraft Clock', detail: 'Mirrors sweep sideways; photon traces a diagonal hypotenuse at fixed speed c, lengthening the tick.' },
      { label: 'Length Contraction', detail: 'Relativistic objects contract along motion direction by factor 1/γ = √(1−β²).' }
    ]
  });

  stage.container.querySelector('.js-rl-b').addEventListener('input', e => {
    beta = Number(e.target.value);
    const gamma = 1 / Math.sqrt(Math.max(0.01, 1 - beta * beta));
    stage.container.querySelector('.js-rl-bval').textContent = `${beta.toFixed(2)} c`;
    stage.container.querySelector('.js-rl-g').textContent = `${gamma.toFixed(2)}×`;
    stage.container.querySelector('.js-rl-dt').textContent = `${gamma.toFixed(2)} Δt₀`;
  });

  stage.startLoop(({ ctx, w, h, elapsed, hoveredIdx }) => {
    ctx.clearRect(0, 0, w, h);
    const gamma = 1 / Math.sqrt(Math.max(0.01, 1 - beta * beta));
    const topY = 74, botY = 224;

    // Left: Stationary Clock
    const sx = w * 0.22;
    ctx.fillStyle = hoveredIdx === 0 ? '#fbbf24' : '#64748b';
    ctx.fillRect(sx - 34, topY - 10, 68, 10);
    ctx.fillRect(sx - 34, botY, 68, 10);
    const py0 = topY + ((Math.sin(elapsed * 3.2) + 1) / 2) * (botY - topY);
    ctx.fillStyle = '#fde047';
    ctx.beginPath(); ctx.arc(sx, py0, 6, 0, Math.PI * 2); ctx.fill();

    // Right: Moving Clock
    const leftX = w * 0.48, rightX = w - 42;
    const sweep = (elapsed * 0.35 * (0.2 + beta)) % 1;
    const mx = leftX + sweep * (rightX - leftX - 40);
    const shipW = Math.max(20, 68 / gamma);
    ctx.fillStyle = hoveredIdx === 1 ? '#60a5fa' : '#3b82f6';
    ctx.fillRect(mx - shipW / 2, topY - 10, shipW, 10);
    ctx.fillRect(mx - shipW / 2, botY, shipW, 10);

    // Zig-zag path trace
    ctx.setLineDash([4, 4]);
    ctx.strokeStyle = 'rgba(251, 191, 36, 0.5)';
    ctx.beginPath();
    ctx.moveTo(leftX, botY);
    ctx.lineTo((leftX + rightX - 40) / 2, topY);
    ctx.lineTo(rightX - 40, botY);
    ctx.stroke();
    ctx.setLineDash([]);

    const phMov = elapsed * (3.2 / gamma);
    const py1 = topY + ((Math.sin(phMov) + 1) / 2) * (botY - topY);
    ctx.fillStyle = '#fde047';
    ctx.beginPath(); ctx.arc(mx, py1, 6, 0, Math.PI * 2); ctx.fill();

    stage.drawCallout(sx, 34, 'Rest Frame (Δt₀)', hoveredIdx === 0);
    stage.drawCallout(w * 0.72, 34, `Moving Frame (γ=${gamma.toFixed(2)}×)`, hoveredIdx === 1);
    stage.drawCallout(mx, botY + 26, `L = L₀/γ (${Math.round(100 / gamma)}%)`, hoveredIdx === 2);

    stage.setHitZones([
      { idx: 0, x: sx - 60, y: 24, w: 120, h: h - 40 },
      { idx: 1, x: leftX, y: 24, w: w - leftX - 24, h: h - 75 },
      { idx: 2, x: leftX, y: botY - 15, w: w - leftX - 24, h: 56 }
    ]);
  });

  return stage;
}

/* ==========================================================================
   2D PHYSICS: Semiconductors & P-N Junction Diode
   ========================================================================== */
function mount2DSemiconductorPN(container) {
  let bias = 'forward';

  const stage = create2DAnimStage(container, {
    title: '2D Semiconductors: P–N Junction Diode & Depletion Region',
    badge: '2D Solid-State',
    subtitle: 'Compare Forward Bias (shrinking barrier & conduction) with Reverse Bias (widened blocking wall)',
    controlsHtml: `
      <div class="nx-control-field">
        <label>Applied Bias Voltage</label>
        <select class="js-pn-bias">
          <option value="forward" selected>Forward Bias (+0.8 V)</option>
          <option value="zero">Zero Bias (0 V Equilibrium)</option>
          <option value="reverse">Reverse Bias (−3.0 V Blocking)</option>
        </select>
      </div>
    `,
    telemetryHtml: `
      <div class="nx-telemetry-item"><span>Junction State</span><strong class="js-pn-state">Conducting</strong></div>
      <div class="nx-telemetry-item"><span>Barrier Voltage</span><strong class="js-pn-v">~0.7 V Silicon</strong></div>
    `,
    parts: [
      { label: 'P-Type Region (Holes +)', detail: 'Boron-doped silicon creating mobile positive valence holes.' },
      { label: 'Depletion Barrier Zone', detail: 'Charge-free insulating wall that narrows in forward bias and widens in reverse bias.' },
      { label: 'N-Type Region (Electrons −)', detail: 'Phosphorus-doped silicon rich in free conduction-band electrons.' }
    ]
  });

  stage.container.querySelector('.js-pn-bias').addEventListener('change', e => {
    bias = e.target.value;
    stage.container.querySelector('.js-pn-state').textContent =
      bias === 'forward' ? 'Conducting' : bias === 'zero' ? 'Equilibrium (0 A)' : 'Blocked (~0 A)';
  });

  stage.startLoop(({ ctx, w, h, elapsed, hoveredIdx }) => {
    ctx.clearRect(0, 0, w, h);
    const cy = h / 2 + 8;
    const mid = w / 2;
    const depW = bias === 'forward' ? 22 : bias === 'zero' ? 68 : 138;

    // P & N blocks
    ctx.fillStyle = 'rgba(244, 63, 94, 0.18)';
    ctx.fillRect(40, 56, mid - 40 - depW / 2, h - 104);
    ctx.fillStyle = 'rgba(59, 130, 246, 0.18)';
    ctx.fillRect(mid + depW / 2, 56, w - 40 - (mid + depW / 2), h - 104);

    // Depletion wall
    ctx.fillStyle = hoveredIdx === 1 ? 'rgba(251, 191, 36, 0.35)' : 'rgba(148, 163, 184, 0.22)';
    ctx.fillRect(mid - depW / 2, 56, depW, h - 104);

    const drift = bias === 'forward' ? (elapsed * 65) % 120 : 0;
    for (let i = 0; i < 6; i++) {
      const y = 78 + (i % 3) * 44;
      const hx = 68 + ((i * 34 + drift) % Math.max(40, mid - 60));
      ctx.fillStyle = hoveredIdx === 0 ? '#ffffff' : '#f43f5e';
      ctx.beginPath(); ctx.arc(hx, y, 7, 0, Math.PI * 2); ctx.fill();

      const ex = w - 68 - ((i * 34 + drift) % Math.max(40, mid - 60));
      ctx.fillStyle = hoveredIdx === 2 ? '#ffffff' : '#60a5fa';
      ctx.beginPath(); ctx.arc(ex, y, 7, 0, Math.PI * 2); ctx.fill();
    }

    stage.drawCallout(mid * 0.46, 36, 'P-Type (Holes +)', hoveredIdx === 0);
    stage.drawCallout(mid, 36, `Depletion Wall (${depW} nm eq.)`, hoveredIdx === 1);
    stage.drawCallout(w * 0.78, 36, 'N-Type (Electrons −)', hoveredIdx === 2);

    stage.setHitZones([
      { idx: 0, x: 32, y: 30, w: mid - depW / 2 - 36, h: h - 60 },
      { idx: 1, x: mid - depW / 2 - 12, y: 30, w: depW + 24, h: h - 60 },
      { idx: 2, x: mid + depW / 2 + 6, y: 30, w: mid - depW / 2 - 36, h: h - 60 }
    ]);
  });

  return stage;
}

export const PHYSICS_DOMAIN_ANIMATIONS = {
  '3d-gravity-orbits': mount3DGravityOrbits,
  '2d-kinematics-motion': mount2DKinematicsMotion,
  '2d-projectile-motion': mount2DProjectileMotion,
  '2d-circular-motion': mount2DCircularMotion,
  '2d-sound-waves': mount2DSoundWaves,
  '2d-refraction-snell': mount2DRefractionSnell,
  '2d-lenses-raytrace': mount2DLensesRaytrace,
  '2d-em-spectrum': mount2DEMSpectrum,
  '2d-coulomb-charges': mount2DCoulombCharges,
  '2d-series-parallel': mount2DSeriesParallel,
  '2d-magnetic-fields': mount2DMagneticFields,
  '2d-nuclear-decay': mount2DNuclearDecay,
  '2d-fission-fusion': mount2DFissionFusion,
  '2d-quantum-photoelectric': mount2DQuantumPhotoelectric,
  '2d-relativity-clock': mount2DRelativityClock,
  '2d-semiconductor-pn': mount2DSemiconductorPN
};
