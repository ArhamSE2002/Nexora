// Nexora reusable Three.js scene lifecycle manager
// Built for three@0.186.0 with Timer, ResizeObserver, OrbitControls, and full GPU disposal.

import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

export function isWebGLAvailable() {
  try {
    const canvas = document.createElement('canvas');
    return Boolean(window.WebGLRenderingContext && (canvas.getContext('webgl2') || canvas.getContext('webgl')));
  } catch {
    return false;
  }
}

export function createThreeScene(container, setupScene, options = {}) {
  if (!container) return null;

  if (!isWebGLAvailable()) {
    container.innerHTML = `
      <div style="display:flex;align-items:center;justify-content:center;height:100%;padding:24px;text-align:center;color:#94a3b8;">
        <div>
          <strong style="color:#f1f5f9;display:block;margin-bottom:6px;">WebGL 3D rendering is unavailable on this browser.</strong>
          <span>Use the interactive controls and 2D telemetry below to explore the concept.</span>
        </div>
      </div>
    `;
    return {
      dispose() {},
      pause() {},
      resume() {},
      reset() {},
      isPaused: () => true
    };
  }

  const width = Math.max(container.clientWidth, 300);
  const height = Math.max(container.clientHeight, 260);

  const renderer = new THREE.WebGLRenderer({
    antialias: true,
    alpha: Boolean(options.alpha),
    powerPreference: 'high-performance'
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(width, height);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = options.exposure ?? 1.05;
  if (options.shadows) {
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFShadowMap;
  }

  container.innerHTML = '';
  container.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  if (!options.alpha) {
    scene.background = new THREE.Color(options.background ?? 0x070b14);
  }

  const camera = new THREE.PerspectiveCamera(options.fov ?? 48, width / height, 0.1, 200);
  const defaultCamPos = options.cameraPosition || [0, 3.2, 8.5];
  camera.position.set(defaultCamPos[0], defaultCamPos[1], defaultCamPos[2]);

  let controls = null;
  if (options.orbit !== false) {
    controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.minDistance = options.minDistance ?? 2.2;
    controls.maxDistance = options.maxDistance ?? 28;
    if (options.target) {
      controls.target.set(options.target[0], options.target[1], options.target[2]);
    }
    controls.update();
  }

  const timer = new THREE.Timer();
  timer.connect(document);

  const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let paused = false;
  let disposed = false;

  const hooks = setupScene({ THREE, scene, camera, renderer, controls, container }) || {};

  function resize() {
    if (disposed) return;
    const w = Math.max(container.clientWidth, 1);
    const h = Math.max(container.clientHeight, 1);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
  }

  const resizeObserver = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(resize) : null;
  if (resizeObserver) resizeObserver.observe(container);
  window.addEventListener('resize', resize);

  function frame() {
    if (disposed) return;
    timer.update();
    const rawDelta = timer.getDelta();
    const delta = paused || prefersReducedMotion ? 0 : Math.min(rawDelta, 0.05);
    const elapsed = timer.getElapsed();

    if (hooks.onFrame) {
      hooks.onFrame(delta, elapsed, paused);
    }
    if (controls) {
      controls.update(rawDelta);
    }
    renderer.render(scene, camera);
  }

  renderer.setAnimationLoop(frame);

  return {
    pause() {
      paused = true;
    },
    resume() {
      paused = false;
    },
    togglePause() {
      paused = !paused;
      return paused;
    },
    isPaused() {
      return paused;
    },
    reset() {
      camera.position.set(defaultCamPos[0], defaultCamPos[1], defaultCamPos[2]);
      if (controls) {
        const tgt = options.target || [0, 0, 0];
        controls.target.set(tgt[0], tgt[1], tgt[2]);
        controls.update();
      }
      if (hooks.onReset) hooks.onReset();
    },
    dispose() {
      if (disposed) return;
      disposed = true;
      renderer.setAnimationLoop(null);
      window.removeEventListener('resize', resize);
      if (resizeObserver) resizeObserver.disconnect();
      if (hooks.onDispose) hooks.onDispose();
      if (controls) controls.dispose();
      timer.dispose();

      scene.traverse(obj => {
        if (obj.geometry) obj.geometry.dispose();
        if (obj.material) {
          const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
          for (const mat of mats) {
            for (const val of Object.values(mat)) {
              if (val && val.isTexture) val.dispose();
            }
            mat.dispose();
          }
        }
      });

      renderer.dispose();
      if (renderer.domElement && renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    }
  };
}
