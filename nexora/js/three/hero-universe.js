// Nexora Complete Scroll-Choreographed 3D Universe
// Single continuous WebGL scene spanning 5 scroll-driven scientific exhibits:
//   Act 1 (0.00-0.22): Knowledge Astrolabe & 11 interactive Subject Satellites
//   Act 2 (0.22-0.44): Electromagnetic Solenoid, Conductor Loop & Flowing Electrons
//   Act 3 (0.44-0.66): Bohr Atom & 3D DNA Double Helix
//   Act 4 (0.66-0.86): Exploded Prismatic Li-Ion Battery & Airfoil Streamlines
//   Act 5 (0.86-1.00): Solar System Orrery & Orbital Observatory

import { createThreeScene } from './scene-manager.js';

export function mountHeroUniverse(container, subjects, options = {}) {
  const onSelectSubject = typeof options === 'function' ? options : options.onSelectSubject;
  const onFocusSubject = typeof options === 'object' && options ? options.onFocusSubject : null;
  const onActChange = typeof options === 'object' && options ? options.onActChange : null;
  const onProgress = typeof options === 'object' && options ? options.onProgress : null;
  const onReady = typeof options === 'object' && options ? options.onReady : null;

  let externalApi = null;
  if (onProgress) onProgress(40, 'Building 3D exhibits and shaders…');

  const sceneHandle = createThreeScene(
    container,
    ({ THREE, scene, camera, renderer }) => {
      scene.fog = new THREE.FogExp2(0x09090b, 0.015);

      // Warm museum-vitrine studio + precision brass/cobalt rim lighting
      const ambient = new THREE.AmbientLight(0xf5f2eb, 0.85);
      const hemi = new THREE.HemisphereLight(0xfde68a, 0x18181b, 0.95);
      const keyLight = new THREE.DirectionalLight(0xfffbeb, 2.2);
      keyLight.position.set(12, 16, 14);
      scene.add(ambient, hemi, keyLight);

      const actLights = [
        { pos: [0, 2, 4], color: 0xf59e0b, intensity: 13, dist: 24 },
        { pos: [-10, 1, -16], color: 0x3b82f6, intensity: 16, dist: 26 },
        { pos: [10, 3, -34], color: 0x10b981, intensity: 16, dist: 26 },
        { pos: [-6, 2, -52], color: 0xf59e0b, intensity: 17, dist: 26 },
        { pos: [0, 5, -74], color: 0xfbbf24, intensity: 24, dist: 36 }
      ];
      actLights.forEach(cfg => {
        const pt = new THREE.PointLight(cfg.color, cfg.intensity, cfg.dist);
        pt.position.set(cfg.pos[0], cfg.pos[1], cfg.pos[2]);
        scene.add(pt);
      });

      // =========================================================================
      // Global Cosmic Dust / Starfield Corridor (Warm Ivory, Brass & Cobalt)
      // =========================================================================
      const starCount = 1100;
      const starPos = new Float32Array(starCount * 3);
      const starColors = new Float32Array(starCount * 3);
      const cA = new THREE.Color(0xfbbf24);
      const cB = new THREE.Color(0xa1a1aa);
      const cC = new THREE.Color(0x60a5fa);
      for (let i = 0; i < starCount; i++) {
        starPos[i * 3] = (Math.random() - 0.5) * 56;
        starPos[i * 3 + 1] = (Math.random() - 0.5) * 32;
        starPos[i * 3 + 2] = 14 - Math.random() * 105;
        const pick = i % 7 === 0 ? cC : i % 3 === 0 ? cA : cB;
        starColors[i * 3] = pick.r;
        starColors[i * 3 + 1] = pick.g;
        starColors[i * 3 + 2] = pick.b;
      }
      const starGeo = new THREE.BufferGeometry();
      starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
      starGeo.setAttribute('color', new THREE.BufferAttribute(starColors, 3));
      const starField = new THREE.Points(
        starGeo,
        new THREE.PointsMaterial({
          size: 0.075,
          vertexColors: true,
          transparent: true,
          opacity: 0.36
        })
      );
      scene.add(starField);

      // =========================================================================
      // ACT 1 (0.00 - 0.20): Nexora Brass Gimbal Core & 11 Subject Satellites
      // =========================================================================
      const astrolabeGroup = new THREE.Group();
      astrolabeGroup.position.set(0, 0, 0);
      scene.add(astrolabeGroup);

      const innerCore = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.72, 1),
        new THREE.MeshStandardMaterial({
          color: 0xfbbf24,
          emissive: 0xd97706,
          emissiveIntensity: 0.95,
          roughness: 0.2,
          metalness: 0.72
        })
      );
      const glassShell = new THREE.Mesh(
        new THREE.IcosahedronGeometry(1.18, 1),
        new THREE.MeshPhysicalMaterial({
          color: 0xfef3c7,
          roughness: 0.08,
          metalness: 0.08,
          transmission: 0.72,
          thickness: 0.65,
          ior: 1.45,
          transparent: true,
          opacity: 0.84
        })
      );
      const wireCage = new THREE.LineSegments(
        new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(1.42, 1), 15),
        new THREE.LineBasicMaterial({ color: 0xf59e0b, transparent: true, opacity: 0.42 })
      );
      // Sculpted Nexora Brass Gimbal Ring surrounding the core
      const gimbalBrass = new THREE.Mesh(
        new THREE.TorusGeometry(1.72, 0.032, 12, 96),
        new THREE.MeshStandardMaterial({
          color: 0xf59e0b,
          emissive: 0x92400e,
          emissiveIntensity: 0.35,
          metalness: 0.88,
          roughness: 0.22
        })
      );
      gimbalBrass.rotation.set(0.6, 0.4, 0);
      astrolabeGroup.add(innerCore, glassShell, wireCage, gimbalBrass);

      // Instanced 72-tick degree dial
      const tickCount = 72;
      const tickMesh = new THREE.InstancedMesh(
        new THREE.BoxGeometry(0.02, 0.02, 0.16),
        new THREE.MeshBasicMaterial({ color: 0xfbbf24, transparent: true, opacity: 0.46 }),
        tickCount
      );
      const dummy = new THREE.Object3D();
      for (let i = 0; i < tickCount; i++) {
        const theta = (i / tickCount) * Math.PI * 2;
        const isMajor = i % 6 === 0;
        dummy.position.set(Math.cos(theta) * 4.9, 0, Math.sin(theta) * 4.9);
        dummy.rotation.set(0, -theta + Math.PI / 2, 0);
        dummy.scale.set(isMajor ? 1.5 : 0.8, 1, isMajor ? 2.1 : 0.85);
        dummy.updateMatrix();
        tickMesh.setMatrixAt(i, dummy.matrix);
      }
      tickMesh.instanceMatrix.needsUpdate = true;
      const astrolabeDial = new THREE.Group();
      astrolabeDial.rotation.set(0.28, 0, -0.14);
      astrolabeDial.add(tickMesh);
      astrolabeGroup.add(astrolabeDial);

      const ringRadii = [2.35, 3.4, 4.45];
      const orbitalRings = ringRadii.map((r, idx) => {
        const ring = new THREE.Mesh(
          new THREE.TorusGeometry(r, 0.012, 8, 120),
          new THREE.MeshBasicMaterial({
            color: idx === 0 ? 0xf59e0b : 0x71717a,
            transparent: true,
            opacity: idx === 0 ? 0.44 : 0.26
          })
        );
        ring.rotation.x = Math.PI / 2 + (idx - 1) * 0.24;
        ring.rotation.y = idx * 0.36;
        astrolabeGroup.add(ring);
        return ring;
      });

      const selectionHalo = new THREE.Mesh(
        new THREE.RingGeometry(0.35, 0.44, 36),
        new THREE.MeshBasicMaterial({
          color: 0xfbbf24,
          side: THREE.DoubleSide,
          transparent: true,
          opacity: 0.94
        })
      );
      selectionHalo.visible = false;
      astrolabeGroup.add(selectionHalo);

      const nodeMeshes = [];
      const nodeData = subjects.map((subj, idx) => {
        const radius = ringRadii[idx % ringRadii.length];
        const angle = (idx / subjects.length) * Math.PI * 2;
        const speed = 0.1 + (idx % 3) * 0.03;
        const tilt = ((idx % 3) - 1) * 0.28;
        const hexColor = new THREE.Color(subj.color || '#f59e0b');

        const mesh = new THREE.Mesh(
          new THREE.SphereGeometry(0.24, 24, 24),
          new THREE.MeshStandardMaterial({
            color: hexColor,
            emissive: hexColor,
            emissiveIntensity: 0.45,
            roughness: 0.22,
            metalness: 0.28
          })
        );
        mesh.userData = { subject: subj, index: idx };
        astrolabeGroup.add(mesh);
        nodeMeshes.push(mesh);

        return { mesh, radius, angle, speed, tilt, subj, index: idx };
      });

      const linePositions = new Float32Array(subjects.length * 2 * 6);
      const lineGeo = new THREE.BufferGeometry();
      lineGeo.setAttribute('position', new THREE.BufferAttribute(linePositions, 3));
      const connections = new THREE.LineSegments(
        lineGeo,
        new THREE.LineBasicMaterial({ color: 0xf59e0b, transparent: true, opacity: 0.18 })
      );
      astrolabeGroup.add(connections);

      // =========================================================================
      // ACT 2 (0.22 - 0.44): Electromagnetic Solenoid, Conductor & Electron Flow
      // =========================================================================
      const emGroup = new THREE.Group();
      emGroup.position.set(-10, -1.5, -18);
      scene.add(emGroup);

      // Copper solenoid windings
      const coilMat = new THREE.MeshStandardMaterial({
        color: 0xd97706,
        emissive: 0xb45309,
        emissiveIntensity: 0.35,
        metalness: 0.85,
        roughness: 0.22
      });
      const coilTurns = [];
      for (let i = -5; i <= 5; i++) {
        const turn = new THREE.Mesh(new THREE.TorusGeometry(1.15, 0.085, 16, 56), coilMat);
        turn.position.x = i * 0.34;
        turn.rotation.y = Math.PI / 2;
        emGroup.add(turn);
        coilTurns.push(turn);
      }

      // Iron core bar + magnetic flux rings
      const ironCore = new THREE.Mesh(
        new THREE.CylinderGeometry(0.55, 0.55, 4.4, 28),
        new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.85, roughness: 0.3 })
      );
      ironCore.rotation.z = Math.PI / 2;
      emGroup.add(ironCore);

      const fluxRings = [];
      for (let i = 0; i < 4; i++) {
        const fRing = new THREE.Mesh(
          new THREE.TorusGeometry(1.7 + i * 0.42, 0.016, 8, 72),
          new THREE.MeshBasicMaterial({ color: 0x60a5fa, transparent: true, opacity: 0.34 })
        );
        fRing.rotation.y = Math.PI / 2;
        emGroup.add(fRing);
        fluxRings.push(fRing);
      }

      // Closed conductor loop + instanced electrons
      const loopCurve = new THREE.CatmullRomCurve3(
        [
          new THREE.Vector3(-2.4, 0, 0),
          new THREE.Vector3(-2.4, -2.0, 0.8),
          new THREE.Vector3(0, -2.3, 1.4),
          new THREE.Vector3(2.4, -2.0, 0.8),
          new THREE.Vector3(2.4, 0, 0),
          new THREE.Vector3(1.8, 1.4, -0.6),
          new THREE.Vector3(-1.8, 1.4, -0.6)
        ],
        true
      );
      const conductorTube = new THREE.Mesh(
        new THREE.TubeGeometry(loopCurve, 96, 0.045, 10, true),
        new THREE.MeshStandardMaterial({ color: 0x52525b, metalness: 0.72, roughness: 0.32 })
      );
      emGroup.add(conductorTube);

      const electronCount = 48;
      const electronInstanced = new THREE.InstancedMesh(
        new THREE.SphereGeometry(0.085, 12, 12),
        new THREE.MeshBasicMaterial({ color: 0x60a5fa }),
        electronCount
      );
      emGroup.add(electronInstanced);

      // =========================================================================
      // ACT 3 (0.44 - 0.66): Bohr Atom + 3D DNA Double Helix
      // =========================================================================
      const bioChemGroup = new THREE.Group();
      bioChemGroup.position.set(10, 1.2, -36);
      scene.add(bioChemGroup);

      // Bohr Atom sub-assembly
      const atomGroup = new THREE.Group();
      atomGroup.position.set(-2.2, 0.4, 0.6);
      bioChemGroup.add(atomGroup);

      const protonMat = new THREE.MeshStandardMaterial({
        color: 0xf43f5e,
        emissive: 0xbe123c,
        emissiveIntensity: 0.45,
        roughness: 0.25
      });
      const neutronMat = new THREE.MeshStandardMaterial({
        color: 0x38bdf8,
        emissive: 0x0369a1,
        emissiveIntensity: 0.35,
        roughness: 0.25
      });
      for (let i = 0; i < 10; i++) {
        const phi = Math.acos(1 - (2 * (i + 0.5)) / 10);
        const theta = Math.PI * (1 + Math.sqrt(5)) * i;
        const nucleon = new THREE.Mesh(
          new THREE.SphereGeometry(0.18, 16, 16),
          i % 2 === 0 ? protonMat : neutronMat
        );
        nucleon.position.set(
          Math.sin(phi) * Math.cos(theta) * 0.24,
          Math.sin(phi) * Math.sin(theta) * 0.24,
          Math.cos(phi) * 0.24
        );
        atomGroup.add(nucleon);
      }

      const electronShells = [
        { r: 1.35, tiltX: 0.55, tiltZ: 0.3, speed: 1.5 },
        { r: 1.95, tiltX: -0.75, tiltZ: 0.6, speed: 1.15 },
        { r: 2.45, tiltX: 0.2, tiltZ: -0.85, speed: 0.9 }
      ];
      const atomElectrons = electronShells.map((sh, idx) => {
        const orbitMesh = new THREE.Mesh(
          new THREE.TorusGeometry(sh.r, 0.015, 8, 84),
          new THREE.MeshBasicMaterial({ color: 0xf59e0b, transparent: true, opacity: 0.4 })
        );
        const pivot = new THREE.Group();
        pivot.rotation.set(sh.tiltX, idx * 0.7, sh.tiltZ);
        pivot.add(orbitMesh);

        const eMesh = new THREE.Mesh(
          new THREE.SphereGeometry(0.09, 14, 14),
          new THREE.MeshBasicMaterial({ color: 0xfbbf24 })
        );
        pivot.add(eMesh);
        atomGroup.add(pivot);
        return { pivot, eMesh, radius: sh.r, speed: sh.speed, phase: idx * 2.1 };
      });

      // DNA Double Helix sub-assembly
      const helixGroup = new THREE.Group();
      helixGroup.position.set(2.1, -0.2, -0.4);
      helixGroup.rotation.z = -0.28;
      bioChemGroup.add(helixGroup);

      const strandPointsA = [];
      const strandPointsB = [];
      const helixSteps = 44;
      const helixHeight = 6.2;
      for (let i = 0; i <= helixSteps; i++) {
        const u = i / helixSteps;
        const y = (u - 0.5) * helixHeight;
        const theta = u * Math.PI * 3.5;
        strandPointsA.push(new THREE.Vector3(Math.cos(theta) * 0.85, y, Math.sin(theta) * 0.85));
        strandPointsB.push(new THREE.Vector3(Math.cos(theta + Math.PI) * 0.85, y, Math.sin(theta + Math.PI) * 0.85));
      }
      const backboneMatA = new THREE.MeshStandardMaterial({
        color: 0x10b981,
        emissive: 0x047857,
        emissiveIntensity: 0.4,
        roughness: 0.3
      });
      const backboneMatB = new THREE.MeshStandardMaterial({
        color: 0x6366f1,
        emissive: 0x4338ca,
        emissiveIntensity: 0.4,
        roughness: 0.3
      });
      helixGroup.add(
        new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(strandPointsA), 80, 0.065, 10, false), backboneMatA),
        new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(strandPointsB), 80, 0.065, 10, false), backboneMatB)
      );

      // Instanced DNA base-pair rungs
      const rungCount = 22;
      const rungMesh = new THREE.InstancedMesh(
        new THREE.CylinderGeometry(0.038, 0.038, 1.66, 10),
        new THREE.MeshStandardMaterial({ color: 0x94a3b8, emissive: 0x1e293b, roughness: 0.35 }),
        rungCount
      );
      for (let i = 0; i < rungCount; i++) {
        const u = (i + 0.5) / rungCount;
        const y = (u - 0.5) * helixHeight;
        const theta = u * Math.PI * 3.5;
        dummy.position.set(0, y, 0);
        dummy.rotation.set(0, -theta, Math.PI / 2);
        dummy.scale.set(1, 1, 1);
        dummy.updateMatrix();
        rungMesh.setMatrixAt(i, dummy.matrix);
      }
      rungMesh.instanceMatrix.needsUpdate = true;
      helixGroup.add(rungMesh);

      // =========================================================================
      // ACT 4 (0.66 - 0.86): Exploded Prismatic Li-Ion Battery & Airfoil
      // =========================================================================
      const machinesGroup = new THREE.Group();
      machinesGroup.position.set(-6, -1.2, -54);
      scene.add(machinesGroup);

      // Exploded Battery Cell Stack (layers separate dynamically on scroll)
      const batteryGroup = new THREE.Group();
      batteryGroup.position.set(-1.6, 0, 0.4);
      batteryGroup.rotation.set(0.25, 0.42, 0.08);
      machinesGroup.add(batteryGroup);

      const cellLayers = [
        { baseZ: -0.9, dir: -1.4, color: 0xd97706, size: [1.9, 2.5, 0.14] }, // Copper anode
        { baseZ: -0.35, dir: -0.5, color: 0x27272a, size: [1.8, 2.35, 0.16] }, // Graphite
        { baseZ: 0.0, dir: 0.0, color: 0xfaf8f5, size: [1.85, 2.4, 0.08] }, // Separator
        { baseZ: 0.35, dir: 0.5, color: 0x2563eb, size: [1.8, 2.35, 0.16] }, // LFP/NMC cathode
        { baseZ: 0.9, dir: 1.4, color: 0xa1a1aa, size: [1.9, 2.5, 0.14] } // Aluminum collector
      ];
      const batteryLayerMeshes = cellLayers.map((cfg, idx) => {
        const mesh = new THREE.Mesh(
          new THREE.BoxGeometry(cfg.size[0], cfg.size[1], cfg.size[2]),
          new THREE.MeshStandardMaterial({
            color: cfg.color,
            metalness: idx === 0 || idx === 4 ? 0.78 : 0.2,
            roughness: idx === 2 ? 0.7 : 0.32,
            transparent: idx === 2,
            opacity: idx === 2 ? 0.68 : 1.0
          })
        );
        mesh.position.z = cfg.baseZ;
        batteryGroup.add(mesh);
        return { mesh, baseZ: cfg.baseZ, dir: cfg.dir };
      });

      // Shuttling Li+ ions between electrodes
      const ionCount = 32;
      const ionMesh = new THREE.InstancedMesh(
        new THREE.SphereGeometry(0.065, 10, 10),
        new THREE.MeshBasicMaterial({ color: 0x34d399 }),
        ionCount
      );
      const ionSeeds = Array.from({ length: ionCount }, (_, i) => ({
        x: ((i % 6) - 2.5) * 0.26,
        y: (Math.floor(i / 6) - 2.2) * 0.36,
        phase: (i / ionCount) * Math.PI * 2
      }));
      batteryGroup.add(ionMesh);

      // Airfoil wing & aerodynamic streamline ribbons
      const airfoilGroup = new THREE.Group();
      airfoilGroup.position.set(2.3, 0.3, -0.6);
      airfoilGroup.rotation.set(0.18, -0.45, -0.14);
      machinesGroup.add(airfoilGroup);

      const wingShape = new THREE.Shape();
      wingShape.moveTo(-1.4, 0);
      wingShape.bezierCurveTo(-0.8, 0.44, 0.4, 0.3, 1.5, 0.02);
      wingShape.bezierCurveTo(0.4, -0.14, -0.8, -0.16, -1.4, 0);
      const wingMesh = new THREE.Mesh(
        new THREE.ExtrudeGeometry(wingShape, { depth: 2.2, bevelEnabled: true, bevelThickness: 0.03, bevelSize: 0.03 }),
        new THREE.MeshStandardMaterial({ color: 0x64748b, metalness: 0.65, roughness: 0.28 })
      );
      wingMesh.position.z = -1.1;
      airfoilGroup.add(wingMesh);

      for (let s = 0; s < 4; s++) {
        const yOff = -0.35 + s * 0.32;
        const streamCurve = new THREE.CatmullRomCurve3([
          new THREE.Vector3(-2.6, yOff + 0.15, (s - 1.5) * 0.45),
          new THREE.Vector3(-0.7, yOff + (s >= 2 ? 0.58 : -0.18), (s - 1.5) * 0.45),
          new THREE.Vector3(1.2, yOff + (s >= 2 ? 0.18 : -0.22), (s - 1.5) * 0.45),
          new THREE.Vector3(2.8, yOff - 0.12, (s - 1.5) * 0.45)
        ]);
        const ribbon = new THREE.Mesh(
          new THREE.TubeGeometry(streamCurve, 44, 0.018, 6, false),
          new THREE.MeshBasicMaterial({ color: 0xf59e0b, transparent: true, opacity: 0.6 })
        );
        airfoilGroup.add(ribbon);
      }

      // =========================================================================
      // ACT 5 (0.86 - 1.00): Solar System Orrery
      // =========================================================================
      const orreryGroup = new THREE.Group();
      orreryGroup.position.set(0, 3.2, -74);
      scene.add(orreryGroup);

      const sun = new THREE.Mesh(
        new THREE.SphereGeometry(1.05, 32, 32),
        new THREE.MeshStandardMaterial({
          color: 0xfbbf24,
          emissive: 0xf59e0b,
          emissiveIntensity: 1.5,
          roughness: 0.3
        })
      );
      orreryGroup.add(sun);

      const planetConfigs = [
        { r: 1.85, size: 0.14, color: 0x94a3b8, speed: 1.3 },
        { r: 2.55, size: 0.21, color: 0xf59e0b, speed: 0.95 },
        { r: 3.35, size: 0.24, color: 0x0ea5e9, speed: 0.72 },
        { r: 4.2, size: 0.19, color: 0xf43f5e, speed: 0.54 },
        { r: 5.35, size: 0.42, color: 0xd97706, speed: 0.34, hasRing: true }
      ];
      const orreryPlanets = planetConfigs.map((p, idx) => {
        const orbitTrack = new THREE.Mesh(
          new THREE.TorusGeometry(p.r, 0.012, 8, 96),
          new THREE.MeshBasicMaterial({ color: 0x475569, transparent: true, opacity: 0.45 })
        );
        orbitTrack.rotation.x = Math.PI / 2;
        orreryGroup.add(orbitTrack);

        const body = new THREE.Mesh(
          new THREE.SphereGeometry(p.size, 20, 20),
          new THREE.MeshStandardMaterial({ color: p.color, roughness: 0.45, metalness: 0.15 })
        );
        if (p.hasRing) {
          const satRing = new THREE.Mesh(
            new THREE.RingGeometry(0.56, 0.88, 36),
            new THREE.MeshBasicMaterial({ color: 0xfde68a, side: THREE.DoubleSide, transparent: true, opacity: 0.65 })
          );
          satRing.rotation.x = Math.PI / 2.3;
          body.add(satRing);
        }
        orreryGroup.add(body);
        return { body, radius: p.r, speed: p.speed, angle: idx * 1.4 };
      });
      orreryGroup.rotation.x = 0.24;

      // =========================================================================
      // Scroll Camera Spline Choreography (Acts 1 -> 5)
      // =========================================================================
      const camPosSpline = new THREE.CatmullRomCurve3([
        new THREE.Vector3(-1.4, 0.8, 10.6),   // Act 1: Astrolabe framed on right
        new THREE.Vector3(-4.5, 0.4, -4.0),   // Transition 1->2
        new THREE.Vector3(-6.2, -0.4, -9.8),  // Act 2: Electromagnetic solenoid
        new THREE.Vector3(2.5, 1.4, -22.0),   // Transition 2->3
        new THREE.Vector3(5.8, 1.6, -28.0),   // Act 3: Bohr atom + DNA helix
        new THREE.Vector3(-1.5, 0.4, -40.5),  // Transition 3->4
        new THREE.Vector3(-3.0, -0.2, -46.2), // Act 4: Exploded Battery & Airfoil
        new THREE.Vector3(-1.0, 4.0, -59.0),  // Transition 4->5
        new THREE.Vector3(0.0, 6.4, -63.0)    // Act 5: Solar System Orrery
      ]);

      const camTargetSpline = new THREE.CatmullRomCurve3([
        new THREE.Vector3(-1.4, 0.0, 0.0),    // Act 1 look (shifts astrolabe right)
        new THREE.Vector3(-6.0, -0.8, -11.0),
        new THREE.Vector3(-11.4, -1.5, -18.0),// Act 2 look (frames coil cleanly)
        new THREE.Vector3(4.0, 0.6, -29.0),
        new THREE.Vector3(11.6, 1.1, -36.0),  // Act 3 look (frames atom & DNA)
        new THREE.Vector3(-2.5, -0.6, -46.0),
        new THREE.Vector3(-7.4, -1.2, -54.0), // Act 4 look (frames battery & wing)
        new THREE.Vector3(-1.5, 2.2, -66.0),
        new THREE.Vector3(0.0, 3.0, -74.0)    // Act 5 look (centered orrery)
      ]);

      // Live interactive parameters driven by scroll story UI & scroll position
      let targetScrollT = 0;
      let currentScrollT = 0;
      let voltageFactor = 1.0;    // Act 2 slider (0.3 .. 2.5)
      let excitationFactor = 1.0; // Act 3 slider (0.4 .. 2.5)
      let flowFactor = 1.0;       // Act 4 slider (0.4 .. 2.5)
      let activeIndex = 0;
      let hoveredIndex = -1;
      let currentActIdx = 0;

      const raycaster = new THREE.Raycaster();
      const pointer = new THREE.Vector2(99, 99);
      const targetParallax = { x: 0, y: 0 };
      const tmpCamPos = new THREE.Vector3();
      const tmpTarget = new THREE.Vector3();
      const tmpVec = new THREE.Vector3();
      const tmpMat = new THREE.Matrix4();
      const tmpQuat = new THREE.Quaternion();
      const tmpScale = new THREE.Vector3(1, 1, 1);

      const tooltip = document.createElement('div');
      tooltip.className = 'nx-3d-tooltip';
      tooltip.hidden = true;
      container.appendChild(tooltip);

      function notifyFocus(idx) {
        if (idx < 0 || idx >= nodeData.length) return;
        activeIndex = idx;
        if (onFocusSubject) onFocusSubject(nodeData[idx].subj, idx);
      }

      externalApi = {
        focusIndex(idx) {
          const wrapped = ((idx % nodeData.length) + nodeData.length) % nodeData.length;
          notifyFocus(wrapped);
        },
        getActiveIndex() {
          return activeIndex;
        },
        setScrollProgress(t) {
          targetScrollT = Math.max(0, Math.min(1, t));
        },
        setVoltageFactor(v) {
          voltageFactor = Math.max(0.25, Math.min(2.6, v));
        },
        setExcitationFactor(e) {
          excitationFactor = Math.max(0.3, Math.min(2.6, e));
        },
        setFlowFactor(f) {
          flowFactor = Math.max(0.3, Math.min(2.6, f));
        }
      };

      notifyFocus(0);

      function shouldIgnoreEvent(ev) {
        return Boolean(
          ev.target &&
          ev.target.closest &&
          ev.target.closest('.nx-story-open, .nx-story-atlas-open, .nx-nav, .nx-scroll-rail, .nx-bottom-hud, .nx-search-modal, .nx-footer')
        );
      }

      function updatePointer(ev) {
        const rect = renderer.domElement.getBoundingClientRect();
        pointer.x = ((ev.clientX - rect.left) / rect.width) * 2 - 1;
        pointer.y = -((ev.clientY - rect.top) / rect.height) * 2 + 1;
        targetParallax.x = pointer.x * 0.45;
        targetParallax.y = pointer.y * 0.28;
      }

      function onWindowPointerMove(ev) {
        updatePointer(ev);
        if (shouldIgnoreEvent(ev) || currentScrollT > 0.26) {
          hoveredIndex = -1;
          tooltip.hidden = true;
          document.body.style.cursor = '';
          return;
        }
        raycaster.setFromCamera(pointer, camera);
        const hits = raycaster.intersectObjects(nodeMeshes, false);
        if (hits.length > 0) {
          const hitMesh = hits[0].object;
          hoveredIndex = hitMesh.userData.index;
          notifyFocus(hoveredIndex);
          document.body.style.cursor = 'pointer';
          const rect = renderer.domElement.getBoundingClientRect();
          tooltip.textContent = `Open ${hitMesh.userData.subject.title}`;
          tooltip.style.left = `${ev.clientX - rect.left}px`;
          tooltip.style.top = `${ev.clientY - rect.top}px`;
          tooltip.hidden = false;
        } else {
          hoveredIndex = -1;
          tooltip.hidden = true;
          document.body.style.cursor = '';
        }
      }

      function onWindowPointerDown(ev) {
        if (shouldIgnoreEvent(ev) || currentScrollT > 0.26) return;
        updatePointer(ev);
        raycaster.setFromCamera(pointer, camera);
        const hits = raycaster.intersectObjects(nodeMeshes, false);
        if (hits.length > 0 && onSelectSubject) {
          onSelectSubject(hits[0].object.userData.subject.id);
        }
      }

      window.addEventListener('pointermove', onWindowPointerMove);
      window.addEventListener('pointerdown', onWindowPointerDown);

      const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      let firstFrameDispatched = false;
      if (onProgress) onProgress(82, 'Rendering first 3D frame…');

      return {
        onFrame(delta, elapsed) {
          if (!firstFrameDispatched) {
            firstFrameDispatched = true;
            requestAnimationFrame(() => {
              if (onProgress) onProgress(100, '3D scene ready');
              if (onReady) onReady();
            });
          }
          // Smoothly damp scroll progress (instant when reduced motion is enabled)
          const damp = prefersReduced ? 1 : 0.085;
          currentScrollT += (targetScrollT - currentScrollT) * damp;
          const tClamped = Math.max(0, Math.min(1, currentScrollT));

          // Determine active Act (0..4)
          const act =
            tClamped < 0.2 ? 0 :
            tClamped < 0.42 ? 1 :
            tClamped < 0.64 ? 2 :
            tClamped < 0.84 ? 3 : 4;
          if (act !== currentActIdx) {
            currentActIdx = act;
            if (onActChange) onActChange(act, tClamped);
          }

          // Camera along CatmullRomCurve3 spline + gentle parallax
          camPosSpline.getPointAt(tClamped, tmpCamPos);
          camTargetSpline.getPointAt(tClamped, tmpTarget);

          const compactScale = camera.aspect < 1.05 ? 1.15 : 1.0;
          camera.position.set(
            tmpCamPos.x * (camera.aspect < 1.05 ? 0.35 : 1) + targetParallax.x,
            tmpCamPos.y + targetParallax.y,
            tmpCamPos.z + (compactScale - 1) * 2.2
          );
          camera.lookAt(
            tmpTarget.x * (camera.aspect < 1.05 ? 0.15 : 1),
            tmpTarget.y,
            tmpTarget.z
          );

          starField.rotation.z = currentScrollT * 0.22 + elapsed * (prefersReduced ? 0 : 0.008);

          // ---- ACT 1 animation ----
          innerCore.rotation.y += delta * 0.42;
          innerCore.rotation.x += delta * 0.18;
          glassShell.rotation.y -= delta * 0.22;
          wireCage.rotation.y -= delta * 0.14;
          gimbalBrass.rotation.x += delta * 0.16;
          gimbalBrass.rotation.z -= delta * 0.12;
          astrolabeDial.rotation.y += delta * 0.045 + currentScrollT * 0.01;

          const focusIdx = hoveredIndex >= 0 ? hoveredIndex : activeIndex;
          const posAttr = lineGeo.attributes.position;
          nodeData.forEach((n, i) => {
            n.angle += delta * n.speed;
            const x = Math.cos(n.angle) * n.radius;
            const z = Math.sin(n.angle) * n.radius;
            const y = Math.sin(n.angle * 1.4 + i) * 0.85 + n.tilt;
            n.mesh.position.set(x, y, z);

            const isFocused = i === focusIdx;
            const targetScale = isFocused ? 1.46 : 0.96 + Math.sin(elapsed * 2 + i) * 0.04;
            n.mesh.scale.setScalar(targetScale);
            n.mesh.material.emissiveIntensity = isFocused ? 0.95 : 0.42;

            if (isFocused) {
              selectionHalo.visible = true;
              selectionHalo.position.copy(n.mesh.position);
              selectionHalo.lookAt(camera.position);
              selectionHalo.material.color.set(n.subj.color || '#22d3ee');
            }

            const baseIdx = i * 2;
            posAttr.setXYZ(baseIdx * 2, 0, 0, 0);
            posAttr.setXYZ(baseIdx * 2 + 1, x, y, z);
            const next = nodeData[(i + 1) % nodeData.length];
            posAttr.setXYZ((baseIdx + 1) * 2, x, y, z);
            posAttr.setXYZ((baseIdx + 1) * 2 + 1, next.mesh.position.x, next.mesh.position.y, next.mesh.position.z);
          });
          orbitalRings.forEach((ring, idx) => {
            ring.material.opacity = idx === focusIdx % ringRadii.length ? 0.46 : 0.2;
          });
          posAttr.needsUpdate = true;

          // ---- ACT 2 animation (Electromagnetism + Electron Flow) ----
          const act2Local = Math.max(0, Math.min(1, (currentScrollT - 0.14) / 0.34));
          emGroup.rotation.y = (act2Local - 0.5) * 0.65;
          coilMat.emissiveIntensity = 0.25 + voltageFactor * 0.45;
          fluxRings.forEach((ring, idx) => {
            const pulse = 1 + Math.sin(elapsed * 2.2 * voltageFactor + idx) * 0.06;
            ring.scale.setScalar(pulse);
            ring.material.opacity = Math.min(0.75, 0.16 + voltageFactor * 0.2);
          });
          for (let i = 0; i < electronCount; i++) {
            const u = ((elapsed * 0.16 * voltageFactor) + i / electronCount) % 1;
            loopCurve.getPointAt(u, tmpVec);
            tmpMat.compose(tmpVec, tmpQuat, tmpScale);
            electronInstanced.setMatrixAt(i, tmpMat);
          }
          electronInstanced.instanceMatrix.needsUpdate = true;

          // ---- ACT 3 animation (Bohr Atom + DNA Double Helix) ----
          const act3Local = Math.max(0, Math.min(1, (currentScrollT - 0.38) / 0.32));
          helixGroup.rotation.y = act3Local * Math.PI * 2 + elapsed * 0.28 * excitationFactor;
          atomGroup.rotation.y = elapsed * 0.18 * excitationFactor;
          atomElectrons.forEach(ae => {
            ae.phase += delta * ae.speed * excitationFactor * 1.4;
            ae.eMesh.position.set(
              Math.cos(ae.phase) * ae.radius,
              Math.sin(ae.phase) * ae.radius,
              0
            );
          });

          // ---- ACT 4 animation (Exploding Battery Layers + Shuttling Li+ Ions + Airfoil) ----
          const act4Local = Math.max(0, Math.min(1, (currentScrollT - 0.58) / 0.26));
          const explodeAmount = Math.sin(act4Local * Math.PI) * 0.95 + 0.2;
          batteryLayerMeshes.forEach(layer => {
            layer.mesh.position.z = layer.baseZ + layer.dir * explodeAmount;
          });
          for (let i = 0; i < ionCount; i++) {
            const s = ionSeeds[i];
            const zOsc = Math.sin(elapsed * 2.2 * flowFactor + s.phase) * (0.65 + explodeAmount * 0.55);
            tmpVec.set(s.x, s.y, zOsc);
            tmpMat.compose(tmpVec, tmpQuat, tmpScale);
            ionMesh.setMatrixAt(i, tmpMat);
          }
          ionMesh.instanceMatrix.needsUpdate = true;
          airfoilGroup.rotation.z = -0.14 + Math.sin(elapsed * 1.1) * 0.04 * flowFactor;

          // ---- ACT 5 animation (Solar System Orrery) ----
          orreryPlanets.forEach(pl => {
            pl.angle += delta * pl.speed * 0.65;
            pl.body.position.set(
              Math.cos(pl.angle) * pl.radius,
              0,
              Math.sin(pl.angle) * pl.radius
            );
            pl.body.rotation.y += delta * 0.6;
          });
        },
        onDispose() {
          window.removeEventListener('pointermove', onWindowPointerMove);
          window.removeEventListener('pointerdown', onWindowPointerDown);
          document.body.style.cursor = '';
          if (tooltip.parentNode) tooltip.parentNode.removeChild(tooltip);
        }
      };
    },
    {
      orbit: false,
      cameraPosition: [-1.4, 0.8, 10.6],
      fov: 46,
      background: 0x09090b
    }
  );

  if (!externalApi) {
    if (onProgress) onProgress(100, 'Ready');
    if (onReady) requestAnimationFrame(() => onReady());
  }
  if (!sceneHandle) return null;
  return {
    ...sceneHandle,
    focusSubjectIndex(idx) {
      externalApi?.focusIndex(idx);
    },
    getActiveIndex() {
      return externalApi ? externalApi.getActiveIndex() : 0;
    },
    setScrollProgress(t) {
      externalApi?.setScrollProgress(t);
    },
    setVoltageFactor(v) {
      externalApi?.setVoltageFactor(v);
    },
    setExcitationFactor(e) {
      externalApi?.setExcitationFactor(e);
    },
    setFlowFactor(f) {
      externalApi?.setFlowFactor(f);
    }
  };
}
