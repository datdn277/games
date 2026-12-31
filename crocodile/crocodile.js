import * as T from './vendor/three.module.js';
import { mergeGeometries } from './vendor/BufferGeometryUtils.js';

const pi = Math.PI;
const power = (x, n) => Math.sign(x) * Math.abs(x) ** n;
const clamp = T.MathUtils.clamp;

// Tileable relief of irregular scales. The two nearest cell centers
// determine the height of each scale and the crease at its edge.
function skinRelief() {
  const size = 256,
    count = 16,
    data = new Uint8Array(size * size);
  let seed = 61;
  const jitter = () => ((seed = (seed * 16807) % 2147483647) / 2147483647 - 0.5) * 0.65;
  const cells = Array.from({ length: count ** 2 }, () => [jitter(), jitter()]);
  for (let i = 0; i < data.length; i++) {
    const x = ((i % size) * count) / size,
      y = (Math.floor(i / size) * count) / size;
    let first = 10,
      second = 10;
    for (let v = Math.floor(y) - 1; v <= Math.floor(y) + 1; v++) {
      for (let u = Math.floor(x) - 1; u <= Math.floor(x) + 1; u++) {
        const [a, b] = cells[((v + count) % count) * count + ((u + count) % count)];
        const d = (x - u - 0.5 - a) ** 2 + (y - v - 0.5 - b) ** 2;
        if (d < first) {
          second = first;
          first = d;
        } else second = Math.min(second, d);
      }
    }
    data[i] = 80 + 120 * Math.min(1, (second - first) * 5) ** 0.55 - 65 * first + jitter() * 32;
  }
  const pixels = new Uint8Array(size * size * 4);
  for (let i = 0; i < data.length; i++) {
    const tone = Math.min(255, 132 + 0.61 * data[i] + jitter() * 17);
    pixels.set([tone, tone, tone, 255], 4 * i);
  }
  const texture = new T.DataTexture(pixels, size, size);
  texture.wrapS = texture.wrapT = T.RepeatWrapping;
  texture.generateMipmaps = true;
  texture.minFilter = T.LinearMipmapLinearFilter;
  texture.magFilter = T.LinearFilter;
  texture.needsUpdate = true;
  return texture;
}

function sculpt() {
  const root = new T.Group();
  const scales = skinRelief();
  const skin = new T.MeshStandardMaterial({
    vertexColors: true,
    roughness: 0.54,
    map: scales,
    bumpMap: scales,
    bumpScale: 0.42,
  });
  const satin = new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.49 });
  const glass = new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.23 });
  const shine = new T.MeshBasicMaterial({ vertexColors: true });
  function joint(parent, x = 0, y = 0, z = 0) {
    const part = new T.Group();
    part.position.set(x, y, z);
    parent.add(part);
    return part;
  }
  // Bake fixed parts in joint space to share a draw call per material.
  const batches = new Map();
  function add(parent, mat, geometry, color) {
    const p = geometry.attributes.position,
      colors = [];
    const base = typeof color === 'function' ? null : new T.Color(color);
    for (let i = 0; i < p.count; i++) {
      const c = base || color(p.getX(i), p.getY(i), p.getZ(i));
      colors.push(c.r, c.g, c.b);
    }
    geometry.setAttribute('color', new T.Float32BufferAttribute(colors, 3));
    if (!batches.has(parent)) batches.set(parent, new Map());
    const parts = batches.get(parent);
    if (!parts.has(mat)) parts.set(mat, []);
    parts.get(mat).push(geometry);
  }
  function oval(parent, mat, color, x, y, z, w, h, d, tilt = 0, pitch = 0) {
    const n = Math.max(w, h, d) > 0.34 ? 36 : 18;
    const geo = new T.SphereGeometry(1, n, n / 2);
    geo.scale(w, h, d).rotateZ(tilt).rotateX(pitch).translate(x, y, z);
    if (mat === skin) {
      const uv = geo.attributes.uv;
      for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * 3 * w, uv.getY(i) * 1.6 * h);
    }
    add(parent, mat, geo, color);
  }
  function gradient(low, high, from, to) {
    const a = new T.Color(low),
      b = new T.Color(high);
    return (_, y) => a.clone().lerp(b, clamp((y - from) / (to - from), 0, 1));
  }
  const head = joint(root, 0, 0.03, 0);
  const upper = joint(head),
    lower = joint(head);
  head.scale.set(0.91, 0.79, 1.25);
  const leaf = gradient(0x20451a, 0x81b33c, 0, 1.7);
  const gold = gradient(0xc6a050, 0xffefac, -0.6, 0);
  // The neutral skeleton runs along -Z. Both the skin and the raised
  // scutes share the same bone weights, including the narrow tail tip.
  const trunk = joint(root);
  const bones = Array.from({ length: 41 }, () => new T.Bone());
  bones.forEach((bone, i) => {
    (i ? bones[i - 1] : root).add(bone);
    if (i) bone.position.z = -0.25;
  });
  const sections = new T.CatmullRomCurve3(
    [
      [0, 0.87, 0.52],
      [0.5, 1.04, 0.7],
      [1, 0.99, 0.75],
      [1.7, 1.14, 0.84],
      [2.35, 1.2, 0.87],
      [3.1, 1.09, 0.75],
      [3.65, 0.96, 0.65],
      [4.15, 0.78, 0.59],
      [5, 0.61, 0.54],
      [6, 0.47, 0.46],
      [7, 0.34, 0.4],
      [8, 0.23, 0.31],
      [9, 0.135, 0.21],
      [9.9, 0.05, 0.075],
      [10, 0.003, 0.003],
    ].map((p) => new T.Vector3(...p)),
  );
  const rings = 162,
    sectors = 72,
    points = [],
    uv = [],
    indices = [],
    colors = [];
  const moss = new T.Color(0x4e8e39),
    flank = new T.Color(0x77a744),
    cream = new T.Color(0xfce8a1);
  for (let row = 0; row <= rings; row++) {
    const [s, w, h] = sections.getPointAt(row / rings).toArray();
    for (let i = 0; i < sectors; i++) {
      const a = (i * 2 * pi) / sectors;
      const v = Math.cos(a),
        x = power(Math.sin(a), 0.92);
      const belly = clamp((-v - 0.29) * 7, 0, 1);
      const plate = 1 - belly * 0.049 * Math.pow(Math.cos(s * 10), 16);
      points.push(x * w, -0.12 + h * power(v, 0.89) * plate, -s);
      uv.push((i / sectors) * 3, s * 0.47);
      const mask = clamp(Math.sin(6 * s + 1.7 * v) + 0.36 * Math.sin(s * 11 - 8 * v) - 0.48, 0, 1);
      const shade = 0.68 + 0.22 * Math.cos(9 * x + s * 1.7) ** 2 + 0.12 * Math.sin(s * 8 + v * 7) ** 2;
      const col = moss
        .clone()
        .lerp(flank, 1 - Math.abs(v))
        .multiplyScalar(shade * (1 - 0.83 * mask));
      col.lerp(cream, belly * 0.94).multiplyScalar(plate);
      colors.push(col.r, col.g, col.b);
      const k = row * sectors + i,
        l = row * sectors + ((i + 1) % sectors);
      if (row < rings) indices.push(k, l, k + sectors, l, l + sectors, k + sectors);
    }
    if (row % 6 !== 3 || s < 0.55 || s > 9.92) continue;
    // Raised osteoderms, with paired keels joining on the last third.
    const lanes = s < 4.3 ? [-0.66, -0.24, 0.24, 0.66] : s < 6.5 ? [-0.36, 0.36] : [0];
    for (const lane of lanes) {
      const scale = Math.min(1, (10 - s) * 0.7);
      const width = w * (lanes.length === 4 ? 0.227 : 0.36);
      const height = (s < 4.3 ? 0.13 : s < 6.5 ? 0.23 : 0.29) * scale;
      const y = h * Math.sqrt(1 - lane * lane) - 0.135;
      const scute = new T.SphereGeometry(1, 12, 8);
      const attr = scute.attributes.position;
      for (let j = 0; j < attr.count; j++) {
        const dx = attr.getX(j),
          dy = attr.getY(j),
          dz = attr.getZ(j);
        const keel = Math.max(0, dy) * (1 - 0.82 * Math.abs(dx) ** 0.65);
        attr.setXYZ(
          j,
          lane * w + dx * width,
          y + height * (keel + Math.min(0, dy)) - lane * dx * width * 0.82,
          -s + dz * 0.21 - keel * 0.105,
        );
      }
      scute.computeVertexNormals();
      add(trunk, skin, scute, gradient(0x20461b, 0x79ad3d, y - 0.025, y + height));
    }
  }
  const surface = new T.BufferGeometry();
  surface.setAttribute('position', new T.Float32BufferAttribute(points, 3));
  surface.setAttribute('uv', new T.Float32BufferAttribute(uv, 2));
  surface.setAttribute('color', new T.Float32BufferAttribute(colors, 3));
  surface.setIndex(indices);
  surface.computeVertexNormals();
  const geo = mergeGeometries([surface, ...batches.get(trunk).get(skin)]);
  batches.delete(trunk);
  const weights = [],
    joints = [];
  for (let i = 0; i < geo.attributes.position.count; i++) {
    const index = clamp(-geo.attributes.position.getZ(i) * 4, 0, 39.999);
    const lo = Math.floor(index),
      mix = index - lo;
    joints.push(lo, lo + 1, 0, 0);
    weights.push(1 - mix, mix, 0, 0);
  }
  geo.setAttribute('skinIndex', new T.Uint16BufferAttribute(joints, 4));
  geo.setAttribute('skinWeight', new T.Float32BufferAttribute(weights, 4));
  const back = new T.SkinnedMesh(geo, skin);
  trunk.add(back);
  root.updateMatrixWorld(true);
  back.bind(new T.Skeleton(bones));
  back.castShadow = back.receiveShadow = true;
  back.frustumCulled = false;

  // Each leg bends at the shoulder/hip and elbow/knee. The feet fan
  // out during a stroke and fold back as the animal glides.
  const legs = [];
  function limb(parent, a, b, radius, tip, color) {
    const start = new T.Vector3(...a),
      end = new T.Vector3(...b);
    const delta = end.clone().sub(start);
    const g = new T.SphereGeometry(1, 20, 12),
      p = g.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const t = (p.getY(i) + 1) * 0.5;
      const radiusAt = T.MathUtils.lerp(radius, tip, t);
      p.setXYZ(i, p.getX(i) * radiusAt, (t - 0.5) * (delta.length() + radius * 0.6), p.getZ(i) * radiusAt);
    }
    g.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0, 1, 0), delta.normalize()));
    g.translate(...start.lerp(end, 0.5).toArray());
    g.computeVertexNormals();
    add(parent, skin, g, color);
  }
  for (const rear of [false, true])
    for (const sign of [-1, 1]) {
      const hip = joint(bones[rear ? 15 : 4], sign * 0.79, -0.18, 0);
      const kneePos = [sign * (rear ? 0.96 : 0.82), -0.21, rear ? 0.14 : -0.45];
      const knee = joint(hip, ...kneePos);
      const footPos = [sign * 0.38, -0.42, rear ? -0.72 : 0.63];
      const foot = joint(knee, ...footPos);
      const olive = gradient(0x8cac4a, 0x3e762c, -0.45, 0.19);
      limb(hip, [0, 0, 0], kneePos, rear ? 0.56 : 0.41, 0.29, olive);
      oval(knee, skin, 0x477731, 0, 0, 0, 0.255, 0.25, 0.25);
      limb(knee, [0, 0, 0], footPos, 0.3, 0.17, olive);
      oval(foot, skin, 0x578e3b, 0, 0, 0, 0.28, 0.128, 0.39);
      const count = rear ? 4 : 5;
      for (let i = 0; i < count; i++) {
        const f = i - (count - 1) * 0.5,
          d = rear ? -1 : 1;
        const start = [sign * f * 0.098, 0, d * 0.14];
        const end = [sign * f * 0.217, -0.09, d * ((rear ? 0.78 : 0.62) - 0.11 * Math.abs(f))];
        limb(foot, start, end, 0.113, 0.065, 0x70a737);
        if (i < 3) limb(foot, end, [end[0] * 1.08, -0.12, end[2] + d * 0.102], 0.071, 0.01, 0x52391c);
      }
      legs.push({ hip, knee, foot, rear, sign });
    }
  // Snout cross sections (depth, half width, height of crown).
  const profile = new T.CatmullRomCurve3(
    [
      [-1.13, 0.012, 0.02],
      [-1, 0.68, 0.66],
      [-0.6, 1.17, 1.13],
      [0, 1.36, 1.22],
      [0.45, 1.32, 1.02],
      [0.92, 1.12, 0.71],
      [1.37, 1.02, 0.61],
      [1.78, 1.07, 0.63],
      [2.12, 1.04, 0.68],
      [2.37, 0.88, 0.59],
      [2.53, 0.56, 0.4],
      [2.59, 0.005, 0.01],
    ].map((p) => new T.Vector3(...p)),
  );
  const lip = (x, z) => 0.09 * (x / 1.25) ** 2 + 0.13 * Math.exp(-((z - 0.46) ** 2) / 0.18) - 0.026 * z;
  for (const top of [true, false]) {
    const jaw = top ? upper : lower;
    const rows = 96,
      cols = 112,
      points = [],
      uv = [],
      indices = [];
    for (let j = 0; j <= rows; j++) {
      const [z, r, h] = profile.getPoint(j / rows).toArray();
      for (let i = 0; i < cols; i++) {
        const a = (i * 2 * pi) / cols,
          c = Math.cos(a);
        const x = r * power(Math.sin(a), 0.84);
        const rise = top ? h : Math.min(0.42, h * 0.65);
        const y = lip(x, z) + (top ? 1 : -1) * power(c, 0.72) * (c > 0 ? rise : 0.07);
        const vertex = j * cols + i,
          next = j * cols + ((i + 1) % cols);
        points.push(x * (top ? 1 : 0.97), y, z * (top ? 1 : 0.97));
        uv.push((i / cols) * 3, (j / rows) * 1.8);
        if (j < rows) indices.push(vertex, vertex + cols, next, next, vertex + cols, next + cols);
      }
    }
    const geo = new T.BufferGeometry();
    geo.setAttribute('position', new T.Float32BufferAttribute(points, 3));
    geo.setAttribute('uv', new T.Float32BufferAttribute(uv, 2));
    geo.setIndex(top ? indices : indices.reverse());
    geo.computeVertexNormals();
    const green = new T.Color(0x548e34),
      lime = new T.Color(0xbad660);
    add(jaw, skin, geo, (x, y, z) => {
      const distance = (y - lip(x, z)) * (top ? 1 : -1);
      if (distance < -0.018) return new T.Color(distance < -0.045 ? 0x9b2740 : 0xeb5860);
      if (!top) return gold(x, y);
      const base = green.clone().lerp(lime, clamp(1 - distance * 2.4, 0, 1));
      const cheek = Math.abs(x);
      const shade = 0.68 + 0.32 * clamp(z + 0.3, 0, 1);
      const spot = (a, b, c, r) =>
        clamp(1.4 - ((cheek - a) ** 2 + (y - b) ** 2 + (z - c) ** 2) / r ** 2, 0, 1);
      const speckles =
        spot(0.28, 0.34, 2.56, 0.064) +
        spot(0.42, 0.24, 2.56, 0.05) +
        spot(0.54, 0.31, 2.5, 0.05) +
        spot(1.05, 0.37, 1.83, 0.081) +
        spot(1.02, 0.25, 1.63, 0.052) +
        spot(1.03, 0.36, 1.52, 0.05) +
        spot(1.28, 0.56, 0.03, 0.112) +
        spot(1.18, 0.72, -0.11, 0.077) +
        spot(1.27, 0.49, -0.19, 0.063);
      return base.multiplyScalar(shade * (1 - 0.57 * speckles));
    });
    for (const s of [-1, 1]) {
      const teeth = top
        ? [
            [1.05, 1],
            [1.53, 0.98],
            [2.04, 0.98],
            [2.4, 0.66],
            [2.52, 0.25],
          ]
        : [
            [1.26, 0.92],
            [1.87, 0.97],
            [2.3, 0.72],
          ];
      teeth.forEach(([z, x], i) => {
        const length = top && (i === 1 || i === 3) ? 0.265 : 0.165 + (i % 2) * 0.04;
        const geometry = new T.LatheGeometry(
          [
            [0.001, 0],
            [0.031, 0.014],
            [0.077, 0.4],
            [0.105, 0.83],
            [0.097, 1],
          ].map(([a, b]) => new T.Vector2(a, b * length)),
          18,
        );
        geometry
          .translate(0, -length, 0)
          .rotateX(-0.18)
          .rotateZ(top ? 0 : pi)
          .translate(s * x, 0.078 * x * x - 0.026 * z, z);
        add(jaw, satin, geometry, 0xfffbe6);
      });
    }
  }
  oval(lower, satin, 0xa12b48, 0, 0.015, 0.46, 0.78, 0.21, 0.56);
  oval(lower, satin, 0xf7586c, 0, 0.016, 1.6, 0.8, 0.139, 0.743);
  oval(lower, satin, 0xff7788, 0, 0.011, 1.72, 0.724, 0.143, 0.59);
  oval(head, satin, 0x84233b, 0, 0.03, 0.12, 0.96, 0.5, 0.71);
  const skull = joint(head);
  const eyes = [],
    pupils = [];
  for (const s of [-1, 1]) {
    oval(skull, skin, leaf, s * 0.715, 1.012, 0.025, 0.602, 0.771, 0.713);
    const eye = joint(skull, s * 0.77, 1.275, 0.42);
    eye.scale.set(0.83, 0.86, 0.9);
    eyes.push(eye);
    oval(eye, satin, 0x27441a, 0, 0, 0, 0.53, 0.61, 0.355);
    oval(eye, satin, gradient(0x9d6c27, 0xffedc7, -0.58, -0.16), 0, 0, 0.047, 0.506, 0.575, 0.36);
    const iris = joint(eye, -s * 0.14, 0.049, 0.327);
    pupils.push(iris);
    iris.scale.set(1.12, 1.09, 0.89);
    iris.rotation.y = -s * 0.38;
    oval(iris, glass, 0x312128, 0, 0, 0, 0.332, 0.394, 0.135);
    oval(iris, glass, gradient(0xffc62d, 0x925014, -0.31, 0.13), 0, 0, 0.024, 0.303, 0.364, 0.134);
    oval(iris, glass, 0x10182a, 0, 0.035, 0.057, 0.155, 0.305, 0.14);
    oval(iris, shine, 0xffffff, -0.092, 0.16, 0.184, 0.088, 0.092, 0.035);
    oval(iris, shine, 0xffffff, 0.114, -0.085, 0.177, 0.038, 0.04, 0.018);
    oval(skull, skin, 0x356524, s * 0.714, 1.696, 0.326, 0.41, 0.089, 0.194, -s * 0.12);
    oval(upper, skin, 0x73a03a, s * 0.56, 0.535, 2.12, 0.275, 0.22, 0.292);
    oval(upper, satin, 0x516520, s * 0.56, 0.656, 2.265, 0.153, 0.105, 0.14, -s * 0.21);
    oval(upper, satin, 0x16210f, s * 0.56, 0.675, 2.296, 0.114, 0.088, 0.125, -s * 0.21);
    oval(upper, skin, gradient(0xafbc53, 0x4c8130, 0.27, 0.67), s * 1.039, 0.405, 0.42, 0.311, 0.298, 0.457);
  }
  for (let i = 0; i < 5; i++) {
    const a = i * 0.35;
    oval(upper, skin, 0x518333, 0, 1.21 * Math.cos(a), -0.95 * Math.sin(a), 0.16, 0.24, 0.2, 0, -a);
  }
  for (const [joint, materials] of batches) {
    for (const [material, geometries] of materials) {
      const mesh = new T.Mesh(mergeGeometries(geometries), material);
      mesh.castShadow = mesh.receiveShadow = material !== shine;
      joint.add(mesh);
    }
  }
  return { root, head, skull, upper, lower, eyes, pupils, bones, legs };
}

export function mount(canvas) {
  const renderer = new T.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = T.PCFSoftShadowMap;
  const scene = new T.Scene();
  const camera = new T.OrthographicCamera(-7, 7, 7, -7, 0.1, 45);
  camera.position.set(0, 1.25, 14);
  camera.lookAt(0, 0.08, 0);
  const croc = sculpt();
  scene.add(croc.root, new T.HemisphereLight(0xfff9f0, 0x8bc9fb, 1.48));
  const sun = new T.DirectionalLight(0xfff4d6, 2.29);
  sun.position.set(-8, 14, 8);
  sun.castShadow = true;
  Object.assign(sun.shadow.camera, { left: -8, right: 8, top: 8, bottom: -8, near: 1, far: 32 });
  sun.shadow.mapSize.set(1024, 1024);
  sun.shadow.normalBias = 0.023;
  sun.shadow.bias = -0.0006;
  const edge = new T.DirectionalLight(0xfffecd, 3.1);
  edge.position.set(2, 3, -5);
  const fill = new T.DirectionalLight(0xfff4f5, 0.81);
  fill.position.set(4, 1, 6);
  scene.add(sun, edge, fill);
  const resize = () => {
    const size = Math.min(900, Math.ceil(canvas.clientWidth * clamp(window.devicePixelRatio, 1.25, 2)));
    renderer.setSize(size, size, false);
  };
  resize();
  new ResizeObserver(resize).observe(canvas);
  return (turn, gape, t, swim = 0, clock = t * 2.1) => {
    const side = Math.abs(turn);
    const elevation = 0.73 - 0.145 * side;
    const span = 9.65 + 4.65 * side;
    camera.position.set(0, 20 * Math.sin(elevation), 20 * Math.cos(elevation));
    camera.lookAt(0, 0, 0);
    camera.zoom = 14 / span;
    camera.updateProjectionMatrix();
    croc.root.position.set(3.2 * turn, 0.035 * Math.sin(t * 2.8), 1.92 * (1 - side));
    croc.root.rotation.y = turn * 1.34;
    croc.head.rotation.x = -0.2 * (1 - side) - 0.03 * side;
    croc.head.rotation.z = 0.025 * Math.sin(t * 1.8) * (1 - side);
    croc.skull.rotation.x = -0.075 - 0.36 * gape;
    croc.upper.rotation.x = -0.66 * gape;
    croc.lower.rotation.x = 0.54 * gape;
    croc.eyes.forEach((eye) => {
      eye.rotation.y = Math.sign(eye.position.x) * (0.62 + 0.41 * side);
      eye.scale.y = 0.86 * (1 - 0.96 * Math.exp(-(((t % 4.2) - 3.83) ** 2) / 0.004));
    });
    croc.pupils.forEach(
      (p) => (p.position.x = -Math.sign(p.parent.position.x) * 0.088 + 0.025 * Math.sin(t * 2.2)),
    );
    // Integrate the tangent angles along the spine. The wave lags
    // progressively towards the tail, preserving its length on turns.
    let previous = 0;
    croc.bones.forEach((bone, i) => {
      const s = i * 0.25;
      const curl = 0.41 * Math.sin(s * 0.7) - 2.26 * T.MathUtils.smoothstep(s, 4.55, 9.4);
      const angle =
        curl * (1 - side) + ((0.13 + 0.48 * swim + 0.18 * side) * Math.sin(clock - s * 1.08) * s) / 10;
      bone.rotation.y = angle - previous;
      previous = angle;
    });
    for (const { hip, knee, foot, rear, sign } of croc.legs) {
      const kick = Math.sin(clock + sign * pi * 0.5 + (rear ? pi : 0));
      hip.rotation.y = sign * ((rear ? -0.36 : -0.13) + 0.32 * swim + (0.09 + 0.26 * swim) * kick);
      hip.rotation.z = sign * (0.19 + 0.17 * side + 0.115 * kick);
      knee.rotation.y = sign * (rear ? -0.13 : 0.08) * kick;
      foot.rotation.y = sign * (rear ? -0.37 : 0.62);
      foot.rotation.x = (rear ? 1 : -1) * (0.14 + 0.21 * kick);
    }
    renderer.render(scene, camera);
  };
}
