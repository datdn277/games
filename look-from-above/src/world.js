import * as THREE from 'three';
import { createBlocks, CUBE_SIZE } from './blocks.js';
import { createCameraRig } from './camera.js';

const DEFAULT_BOUNDS = { minX: -1, maxX: 1, minZ: -1, maxZ: 1 };

function boundsFor(cubes) {
  if (!cubes.length) return DEFAULT_BOUNDS;
  let minX = Infinity;
  let maxX = -Infinity;
  let minZ = Infinity;
  let maxZ = -Infinity;
  for (const { x, z } of cubes) {
    minX = Math.min(minX, x);
    maxX = Math.max(maxX, x);
    minZ = Math.min(minZ, z);
    maxZ = Math.max(maxZ, z);
  }
  return { minX, maxX, minZ, maxZ };
}

function blockExtent(cubes) {
  if (!cubes.length) return null;
  const box = boundsFor(cubes);
  const maxY = cubes.reduce((top, { y }) => Math.max(top, y + .485 + CUBE_SIZE / 2), 0);
  return {
    minX: box.minX - CUBE_SIZE / 2, maxX: box.maxX + CUBE_SIZE / 2,
    minY: 0, maxY,
    minZ: box.minZ - CUBE_SIZE / 2, maxZ: box.maxZ + CUBE_SIZE / 2,
  };
}

function makeSparkles(scene, reducedMotion) {
  const star = new THREE.Shape();
  for (let point = 0; point < 10; point += 1) {
    const radius = point % 2 ? .46 : 1;
    const angle = Math.PI / 2 + point * Math.PI / 5;
    const x = Math.cos(angle) * radius;
    const y = Math.sin(angle) * radius;
    if (point === 0) star.moveTo(x, y);
    else star.lineTo(x, y);
  }
  star.closePath();
  const geometry = new THREE.ExtrudeGeometry(star, {
    depth: .16, steps: 1, bevelEnabled: true, bevelThickness: .052, bevelSize: .055, bevelSegments: 2,
  });
  const materials = [0xffd266, 0xffa8cb, 0xcbaaf8, 0x89e7b7].map((color) =>
    new THREE.MeshStandardMaterial({ color, emissive: color, emissiveIntensity: .25, roughness: .42 }));
  const bits = Array.from({ length: reducedMotion ? 4 : 12 }, (_, index) => {
    const sprite = new THREE.Mesh(geometry, materials[index % materials.length]);
    sprite.visible = false;
    scene.add(sprite);
    return sprite;
  });
  const origin = new THREE.Vector3();
  let startedAt = -5;
  return {
    trigger(time, x, y, z) {
      startedAt = time;
      origin.set(x, y, z);
    },
    clear() {
      startedAt = -5;
      for (const bit of bits) bit.visible = false;
    },
    update(time, camera) {
      for (let index = 0; index < bits.length; index += 1) {
        const bit = bits[index];
        const elapsed = time - startedAt - (reducedMotion ? 0 : index * .017);
        bit.visible = elapsed >= 0 && elapsed < (reducedMotion ? 1.12 : 1.30);
        if (!bit.visible) continue;
        const arc = index * 2.399;
        const distance = reducedMotion ? .63 + index * .31 : .41 + elapsed * (1.54 + index * .041);
        const lift = reducedMotion ? .16 : .31 + Math.sin(elapsed / 1.30 * Math.PI) * (1.23 + index * .042);
        bit.position.set(origin.x + Math.cos(arc) * distance, origin.y + lift, origin.z + Math.sin(arc) * distance);
        bit.quaternion.copy(camera.quaternion);
        bit.rotateZ(reducedMotion ? arc : arc + elapsed * (index % 2 ? -3 : 3));
        const size = reducedMotion ? .13 : Math.sin(Math.PI * elapsed / 1.30) * (.115 + index * .004);
        bit.scale.setScalar(Math.max(.001, size));
      }
    },
    dispose() {
      geometry.dispose();
      for (const material of materials) material.dispose();
    },
  };
}

export function createWorld(canvas, { reducedMotion = false } = {}) {
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'low-power' });
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.toneMappingExposure = 1.0;
  const scene = new THREE.Scene();
  scene.add(new THREE.HemisphereLight(0xfffffd, 0xb8a2b5, 1.55));
  const key = new THREE.DirectionalLight(0xffedca, 1.98);
  key.position.set(-3.6, 7.5, 5);
  scene.add(key);
  const fill = new THREE.DirectionalLight(0xd7e9ff, .59);
  fill.position.set(5, 3.8, -1.8);
  scene.add(fill);
  const camera = new THREE.OrthographicCamera(-3, 3, 3, -3, .1, 86);
  const rig = createCameraRig(camera, { reducedMotion });
  const blocks = createBlocks();
  const sparkles = makeSparkles(scene, reducedMotion);
  scene.add(blocks.group);
  let width = 0;
  let height = 0;
  let extent = null;
  let bounds = DEFAULT_BOUNDS;
  let paused = false;
  let disposed = false;
  let time = 0;
  let then = null;
  let raf;
  let mood = null;
  let dirty = true;

  function updateLayout() {
    const { minX, maxX, minZ, maxZ } = bounds;
    const pieces = [{
      minX: minX - .68, maxX: maxX + .68,
      minY: -.29, maxY: .01,
      minZ: minZ - .74, maxZ: maxZ + .96,
    }];
    if (extent) pieces.push(extent);
    rig.setLayout(pieces);
    dirty = true;
  }

  function resize() {
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    if (!w || !h || (w === width && h === height)) return;
    width = w;
    height = h;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, w < 680 ? 1.36 : 1.7));
    renderer.setSize(w, h, false);
    rig.resize(w, h);
    dirty = true;
    if (paused && !document.hidden) renderer.render(scene, camera);
  }
  const observer = new ResizeObserver(resize);
  observer.observe(canvas);

  function setBoard(cubes, { bounds: nextBounds, minHeight = 0 } = {}) {
    bounds = nextBounds ?? boundsFor(cubes);
    extent = blockExtent(cubes);
    if (extent) extent.maxY = Math.max(minHeight, extent.maxY);
    blocks.setBoard(cubes, bounds);
    updateLayout();
  }

  function react(motion) {
    if (motion === 'happy') {
      mood = { until: time + 1.7 };
      const { minX, maxX, minZ, maxZ } = bounds;
      const peak = extent?.maxY || .25;
      const top = rig.elevation() > .9;
      sparkles.trigger(time, (minX + maxX) / 2, top ? peak + .12 : Math.max(.40, peak * .66), (minZ + maxZ) / 2);
    }
    dirty = true;
  }

  function tick(now) {
    const delta = then === null ? 0 : Math.min(.06, (now - then) / 1000);
    then = now;
    if (!paused && !document.hidden && width && height) {
      const movingCamera = rig.isTransitioning();
      time += delta;
      rig.step(delta);
      if (disposed) return;
      if (dirty || movingCamera || mood && time < mood.until) {
        sparkles.update(time, camera);
        renderer.render(scene, camera);
        dirty = false;
      }
    }
    raf = requestAnimationFrame(tick);
  }

  resize();
  raf = requestAnimationFrame(tick);

  return {
    setBoard,
    placeDemoBlock(id, x, y) {
      blocks.placeDemoBlock(id, x, y);
      dirty = true;
    },
    // Locate the actual visible face, even after the child rotates the board.
    guidePoint(cube, side) {
      const { azimuth } = rig.getPose();
      const dx = Math.sin(azimuth), dz = Math.cos(azimuth);
      const point = new THREE.Vector3(cube.x, cube.y + .485, cube.z);
      if (!side) point.y += CUBE_SIZE / 2;
      else if (Math.abs(dx) > Math.abs(dz)) point.x += Math.sign(dx) * CUBE_SIZE / 2;
      else point.z += Math.sign(dz) * CUBE_SIZE / 2;
      point.project(camera);
      const rect = canvas.getBoundingClientRect();
      return { x: rect.left + rect.width * (1 + point.x) / 2, y: rect.top + rect.height * (1 - point.y) / 2 };
    },
    setView(mode, options) {
      if (mode === 'ISOMETRIC' && options?.immediate) sparkles.clear();
      dirty = true;
      return rig.setView(mode, options);
    },
    setElevation(ratio) {
      dirty = true;
      return rig.setElevation(ratio);
    },
    orbit(angle, vertical) {
      dirty = true;
      return rig.orbit(angle, vertical);
    },
    zoom(factor) { rig.zoom(factor); dirty = true; },
    getPose: rig.getPose,
    cancelTransition: rig.cancelTransition,
    hit(clientX, clientY) { return blocks.hit(clientX, clientY, canvas, camera); },
    setXRay(enabled, column = null) { blocks.setXRay(enabled, column); dirty = true; },
    setHighlights(options = {}) { blocks.setHighlights(options); dirty = true; },
    setGrid(enabled) { blocks.setGrid(enabled); dirty = true; },
    react,
    setPaused(value) { paused = Boolean(value); dirty = true; },
    dispose() {
      if (disposed) return;
      disposed = true;
      cancelAnimationFrame(raf);
      observer.disconnect();
      rig.cancelTransition();
      blocks.dispose();
      sparkles.dispose();
      renderer.dispose();
    },
  };
}
