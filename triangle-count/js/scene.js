/* Cảnh 3D: các mảnh là khối "thạch" nổi, nét vẽ là thanh tròn, kèm pháo giấy. */
(function () {
  'use strict';

  const THREE_URL = 'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js';
  const BASE = '#bfe6ff';
  const PICKED = '#ffb020';
  const HINT = '#ff6fb5';
  const DONE = '#8be07a';
  const PALETTE = ['#ff8fab', '#ffd166', '#8ecae6', '#a7e08b', '#c8a2ff', '#ffa564'];
  const DEPTH = 0.3;

  async function createScene(canvas, onTap) {
    const THREE = await import(THREE_URL);

    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 200);

    scene.add(new THREE.HemisphereLight(0xffffff, 0x9db4d0, 1.9));
    const sun = new THREE.DirectionalLight(0xffffff, 1.4);
    sun.position.set(-4, 7, 10);
    sun.castShadow = true;
    sun.shadow.mapSize.set(1024, 1024);
    Object.assign(sun.shadow.camera, { left: -10, right: 10, top: 10, bottom: -10, far: 40 });
    scene.add(sun);

    const board = new THREE.Group();
    scene.add(board);
    const confetti = new THREE.Group();
    scene.add(confetti);

    let pieces = [];
    let size = { w: 6, h: 4 };
    let unit = 1;
    const pointer = { x: 0, y: 0 };

    function dispose(group) {
      group.traverse((o) => {
        if (o.geometry) o.geometry.dispose();
        if (o.material) o.material.dispose();
      });
      group.clear();
    }

    function shapeFrom(piece) {
      const s = new THREE.Shape();
      if (piece.circle) {
        s.absarc(piece.circle.x, piece.circle.y, piece.circle.r, 0, Math.PI * 2, false);
      } else {
        piece.polygon.forEach(([x, y], i) => (i ? s.lineTo(x, y) : s.moveTo(x, y)));
        s.closePath();
      }
      return s;
    }

    function bar(a, b, radius, material) {
      const va = new THREE.Vector3(a[0], a[1], 0);
      const vb = new THREE.Vector3(b[0], b[1], 0);
      const dir = vb.clone().sub(va);
      const mesh = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, dir.length(), 12), material);
      mesh.position.copy(va).add(vb).multiplyScalar(0.5);
      mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
      mesh.castShadow = true;
      mesh.renderOrder = 1;
      return mesh;
    }

    /**
     * list: [{polygon} | {circle}], lines: [[a,b]] (đường vẽ chung), colorful: mỗi mảnh một màu.
     */
    function load(list, lines, colorful) {
      dispose(board);
      dispose(confetti);

      const xs = [], ys = [];
      list.forEach((p) => {
        if (p.circle) {
          const { x, y, r } = p.circle;
          xs.push(x - r, x + r);
          ys.push(y - r, y + r);
        } else {
          p.polygon.forEach(([x, y]) => { xs.push(x); ys.push(y); });
        }
      });
      const minX = Math.min(...xs), maxX = Math.max(...xs);
      const minY = Math.min(...ys), maxY = Math.max(...ys);
      // Chuẩn hoá mọi màn về cùng cỡ để nét vẽ dày như nhau.
      unit = 6 / Math.max(maxX - minX, maxY - minY);
      size = { w: (maxX - minX) * unit, h: (maxY - minY) * unit };

      const inner = new THREE.Group();
      inner.scale.set(unit, unit, 1);
      inner.position.set((-(minX + maxX) / 2) * unit, (-(minY + maxY) / 2) * unit, 0);
      board.add(inner);

      // Hình rời nằm đè lên hình khác (mắt trên đầu robot...) phải được xếp tầng cao hơn.
      const boxes = list.map((p) => {
        if (p.circle) {
          const { x, y, r } = p.circle;
          return { x, y, x0: x - r, x1: x + r, y0: y - r, y1: y + r };
        }
        const px = p.polygon.map((v) => v[0]), py = p.polygon.map((v) => v[1]);
        const x0 = Math.min(...px), x1 = Math.max(...px), y0 = Math.min(...py), y1 = Math.max(...py);
        return { x: (x0 + x1) / 2, y: (y0 + y1) / 2, x0, x1, y0, y1 };
      });
      const areaOf = (b) => (b.x1 - b.x0) * (b.y1 - b.y0);
      const layerOf = (b) => (colorful ? boxes.filter((o) =>
        areaOf(o) > areaOf(b) && b.x > o.x0 && b.x < o.x1 && b.y > o.y0 && b.y < o.y1).length : 0);

      pieces = list.map((piece, i) => {
        const base = colorful ? PALETTE[(i * 5 + 1) % PALETTE.length] : BASE;
        const geo = new THREE.ExtrudeGeometry(shapeFrom(piece), { depth: DEPTH, bevelEnabled: false, curveSegments: 48 });
        const mat = new THREE.MeshStandardMaterial({ color: base, roughness: 0.35 });
        const mesh = new THREE.Mesh(geo, mat);
        mesh.castShadow = true;
        mesh.receiveShadow = true;
        mesh.userData.index = i;
        const z0 = layerOf(boxes[i]) * DEPTH;
        mesh.position.z = z0;
        inner.add(mesh);
        return { mesh, base, z0, state: 'idle', bounce: 0, shake: 0 };
      });

      // Nét vẽ luôn hiện trên các khối, kể cả khi khối nảy lên, để bé không mất ranh giới mảnh.
      const ink = new THREE.MeshBasicMaterial({ color: '#2b3a67', depthTest: false, transparent: true });
      const radius = 0.065;
      const joints = new Map();
      lines.forEach(([a, b]) => {
        // Vẽ trong hệ đã chuẩn hoá để thanh không bị méo.
        const pa = [(a[0] - (minX + maxX) / 2) * unit, (a[1] - (minY + maxY) / 2) * unit];
        const pb = [(b[0] - (minX + maxX) / 2) * unit, (b[1] - (minY + maxY) / 2) * unit];
        const m = bar(pa, pb, radius, ink);
        m.position.z = DEPTH + 0.04;
        board.add(m);
        [pa, pb].forEach((p) => joints.set(p.map((v) => v.toFixed(3)).join(), p));
      });
      const ball = new THREE.SphereGeometry(radius * 1.35, 16, 12);
      joints.forEach(([x, y]) => {
        const m = new THREE.Mesh(ball, ink);
        m.renderOrder = 1;
        m.position.set(x, y, DEPTH + 0.04);
        board.add(m);
      });

      const floor = new THREE.Mesh(new THREE.PlaneGeometry(40, 40), new THREE.ShadowMaterial({ opacity: 0.16 }));
      floor.position.z = -0.25;
      floor.receiveShadow = true;
      board.add(floor);

      board.scale.setScalar(0.4); // hiệu ứng "bung ra" khi vào màn
      resize();
    }

    /** state: idle | picked | hint | done */
    function setState(index, state) {
      const p = pieces[index];
      if (!p) return;
      p.state = state;
      p.mesh.material.color.set({ idle: p.base, picked: PICKED, hint: HINT, done: DONE }[state]);
    }

    const bounce = (indices) => indices.forEach((i) => { if (pieces[i]) pieces[i].bounce = 1; });
    const shake = (indices) => indices.forEach((i) => { if (pieces[i]) pieces[i].shake = 1; });

    function celebrate(count = 90) {
      const geo = new THREE.PlaneGeometry(0.16, 0.26);
      for (let i = 0; i < count; i++) {
        const mat = new THREE.MeshBasicMaterial({ color: PALETTE[i % PALETTE.length], side: THREE.DoubleSide, depthTest: false, transparent: true });
        const m = new THREE.Mesh(geo.clone(), mat);
        m.renderOrder = 2;
        m.position.set((Math.random() - 0.5) * 2, -0.5, 1);
        m.userData = {
          v: new THREE.Vector3((Math.random() - 0.5) * 7, 3 + Math.random() * 6, Math.random() * 3),
          spin: Math.random() * 10,
          life: 1.6 + Math.random() * 0.6,
        };
        confetti.add(m);
      }
      geo.dispose();
    }

    function resize() {
      const { clientWidth: w, clientHeight: h } = canvas;
      if (!w || !h) return;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      const half = Math.tan((camera.fov * Math.PI) / 360);
      const dist = Math.max((size.h + 1) / 2 / half, (size.w + 1) / 2 / (half * camera.aspect));
      camera.position.set(0, 0, dist);
      camera.updateProjectionMatrix();
    }
    new ResizeObserver(resize).observe(canvas);

    const ray = new THREE.Raycaster();
    canvas.addEventListener('pointerdown', (e) => {
      const r = canvas.getBoundingClientRect();
      const ndc = new THREE.Vector2(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
      ray.setFromCamera(ndc, camera);
      const hit = ray.intersectObjects(pieces.map((p) => p.mesh))[0];
      if (hit) onTap(hit.object.userData.index);
    });
    window.addEventListener('pointermove', (e) => {
      pointer.x = e.clientX / window.innerWidth - 0.5;
      pointer.y = e.clientY / window.innerHeight - 0.5;
    });

    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const clock = new THREE.Clock();
    renderer.setAnimationLoop(() => {
      const dt = Math.min(clock.getDelta(), 0.05);
      const t = clock.elapsedTime;

      board.scale.setScalar(board.scale.x + (1 - board.scale.x) * Math.min(1, dt * 8));
      // Nghiêng rất nhẹ: đủ thấy khối 3D mà hình vuông vẫn nhìn ra hình vuông.
      board.rotation.x = -0.18 + (calm ? 0 : pointer.y * 0.06);
      board.rotation.y = calm ? 0 : pointer.x * 0.1 + Math.sin(t * 0.7) * 0.025;

      pieces.forEach((p) => {
        const lifted = p.state === 'picked' || p.state === 'hint';
        let z = lifted ? 1.22 : 1;
        if (p.state === 'hint') z += Math.sin(t * 7) * 0.12;
        p.mesh.scale.z += (z - p.mesh.scale.z) * Math.min(1, dt * 12);
        p.bounce = Math.max(0, p.bounce - dt * 1.4);
        p.shake = Math.max(0, p.shake - dt * 2.2);
        p.mesh.position.z = p.z0 + Math.abs(Math.sin(p.bounce * Math.PI * 3)) * p.bounce * 0.35;
        p.mesh.position.x = (Math.sin(p.shake * 40) * p.shake * 0.1) / unit;
      });

      [...confetti.children].forEach((m) => {
        const d = m.userData;
        d.life -= dt;
        d.v.y -= 9 * dt;
        m.position.addScaledVector(d.v, dt);
        m.rotation.x += d.spin * dt;
        m.rotation.y += d.spin * 0.7 * dt;
        if (d.life <= 0) {
          confetti.remove(m);
          m.geometry.dispose();
          m.material.dispose();
        }
      });

      renderer.render(scene, camera);
    });

    return { load, setState, bounce, shake, celebrate };
  }

  window.createScene = createScene;
})();
