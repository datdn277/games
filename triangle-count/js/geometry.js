/*
 * Bộ máy hình học: từ danh sách đoạn thẳng, tự tìm các "mảnh" và mọi hình cần đếm.
 * Nhờ vậy thêm màn mới chỉ cần khai báo nét vẽ, không phải tự tính đáp án.
 */
(function (root) {
  'use strict';

  const EPS = 1e-6;

  const sub = (a, b) => [a[0] - b[0], a[1] - b[1]];
  const cross = (a, b) => a[0] * b[1] - a[1] * b[0];
  const dot = (a, b) => a[0] * b[0] + a[1] * b[1];
  const len = (a) => Math.hypot(a[0], a[1]);

  function onSegment(p, a, b) {
    const ab = sub(b, a);
    const ap = sub(p, a);
    if (Math.abs(cross(ab, ap)) / len(ab) > 1e-4) return false;
    const t = dot(ap, ab) / dot(ab, ab);
    return t > -EPS && t < 1 + EPS;
  }

  function intersection(a, b, c, d) {
    const r = sub(b, a);
    const s = sub(d, c);
    const den = cross(r, s);
    if (Math.abs(den) < EPS) return null;
    const t = cross(sub(c, a), s) / den;
    const u = cross(sub(c, a), r) / den;
    if (t < -EPS || t > 1 + EPS || u < -EPS || u > 1 + EPS) return null;
    return [a[0] + t * r[0], a[1] + t * r[1]];
  }

  function pointInPolygon(p, poly) {
    let inside = false;
    for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
      const [xi, yi] = poly[i];
      const [xj, yj] = poly[j];
      if (yi > p[1] !== yj > p[1] && p[0] < ((xj - xi) * (p[1] - yi)) / (yj - yi) + xi) {
        inside = !inside;
      }
    }
    return inside;
  }

  function area(poly) {
    let s = 0;
    for (let i = 0; i < poly.length; i++) s += cross(poly[i], poly[(i + 1) % poly.length]);
    return s / 2;
  }

  /** segments: [[x1,y1,x2,y2], ...] -> đồ thị phẳng {points, edges} */
  function buildGraph(segments) {
    const points = [];
    const addPoint = (p) => {
      let i = points.findIndex((q) => len(sub(p, q)) < 1e-4);
      if (i < 0) i = points.push(p) - 1;
      return i;
    };
    const segs = segments.map(([x1, y1, x2, y2]) => [[x1, y1], [x2, y2]]);
    segs.forEach(([a, b]) => { addPoint(a); addPoint(b); });
    for (let i = 0; i < segs.length; i++) {
      for (let j = i + 1; j < segs.length; j++) {
        const p = intersection(...segs[i], ...segs[j]);
        if (p) addPoint(p);
      }
    }
    const edgeMap = new Map();
    segs.forEach(([a, b]) => {
      const ids = points
        .map((p, i) => i)
        .filter((i) => onSegment(points[i], a, b))
        .sort((i, j) => len(sub(points[i], a)) - len(sub(points[j], a)));
      for (let k = 0; k + 1 < ids.length; k++) {
        const e = [ids[k], ids[k + 1]].sort((m, n) => m - n);
        edgeMap.set(e.join('-'), e);
      }
    });
    return { points, edges: [...edgeMap.values()] };
  }

  /** Các mảnh nhỏ nhất (miền kín), mỗi mảnh là đa giác ngược chiều kim đồng hồ. */
  function findFaces({ points, edges }) {
    const adj = points.map(() => []);
    edges.forEach(([a, b]) => { adj[a].push(b); adj[b].push(a); });
    const angle = (a, b) => Math.atan2(points[b][1] - points[a][1], points[b][0] - points[a][0]);
    adj.forEach((list, i) => list.sort((a, b) => angle(i, a) - angle(i, b)));

    const used = new Set();
    const faces = [];
    edges.flatMap(([a, b]) => [[a, b], [b, a]]).forEach(([startA, startB]) => {
      if (used.has(startA + '>' + startB)) return;
      const ids = [];
      let a = startA;
      let b = startB;
      while (!used.has(a + '>' + b)) {
        used.add(a + '>' + b);
        ids.push(a);
        const list = adj[b];
        const next = list[(list.indexOf(a) - 1 + list.length) % list.length];
        a = b;
        b = next;
      }
      const poly = ids.map((i) => points[i]);
      if (area(poly) > 1e-4) faces.push(poly);
    });
    return faces;
  }

  /** Một điểm chắc chắn nằm trong đa giác ngược chiều kim đồng hồ. */
  function interiorPoint(poly) {
    const [a, b] = poly;
    const d = sub(b, a);
    const l = len(d);
    return [(a[0] + b[0]) / 2 - (d[1] / l) * 1e-3, (a[1] + b[1]) / 2 + (d[0] / l) * 1e-3];
  }

  /** Cạnh a–b có được vẽ liền mạch không (có thể đi qua nhiều đoạn nhỏ). */
  function connector({ points, edges }) {
    const set = new Set(edges.map((e) => e.join('-')));
    return (a, b) => {
      const ids = points
        .map((p, i) => i)
        .filter((i) => onSegment(points[i], points[a], points[b]))
        .sort((i, j) => len(sub(points[i], points[a])) - len(sub(points[j], points[a])));
      for (let k = 0; k + 1 < ids.length; k++) {
        if (!set.has([ids[k], ids[k + 1]].sort((m, n) => m - n).join('-'))) return false;
      }
      return true;
    };
  }

  function findTriangles(graph) {
    const { points } = graph;
    const linked = connector(graph);
    const out = [];
    for (let i = 0; i < points.length; i++) {
      for (let j = i + 1; j < points.length; j++) {
        if (!linked(i, j)) continue;
        for (let k = j + 1; k < points.length; k++) {
          if (Math.abs(cross(sub(points[j], points[i]), sub(points[k], points[i]))) < 1e-4) continue;
          if (linked(j, k) && linked(i, k)) out.push([points[i], points[j], points[k]]);
        }
      }
    }
    return out;
  }

  function findRectangles(graph, squaresOnly) {
    const { points } = graph;
    const linked = connector(graph);
    const seen = new Map();
    for (let p = 0; p < points.length; p++) {
      const near = points.map((q, i) => i).filter((i) => i !== p && linked(p, i));
      for (const a of near) {
        for (const b of near) {
          if (a >= b) continue;
          const u = sub(points[a], points[p]);
          const v = sub(points[b], points[p]);
          if (Math.abs(dot(u, v)) > 1e-4) continue;
          if (squaresOnly && Math.abs(len(u) - len(v)) > 1e-3) continue;
          const target = [points[a][0] + v[0], points[a][1] + v[1]];
          const d = points.findIndex((q) => len(sub(q, target)) < 1e-3);
          if (d < 0 || !linked(a, d) || !linked(b, d)) continue;
          const key = [p, a, b, d].sort((m, n) => m - n).join('-');
          seen.set(key, [points[p], points[a], points[d], points[b]]);
        }
      }
    }
    return [...seen.values()];
  }

  const FINDERS = {
    triangle: (g) => findTriangles(g),
    square: (g) => findRectangles(g, true),
    rectangle: (g) => findRectangles(g, false),
  };

  /**
   * Phân tích một màn nối nét: trả về {faces, shapes, edges, points}.
   * Mỗi shape = {polygon, faces: [chỉ số mảnh]}, xếp từ ít mảnh đến nhiều mảnh.
   */
  function analyze(segments, target) {
    const graph = buildGraph(segments);
    const faces = findFaces(graph);
    const inner = faces.map(interiorPoint);
    const shapes = FINDERS[target](graph)
      .map((polygon) => ({
        polygon,
        faces: inner.map((p, i) => i).filter((i) => pointInPolygon(inner[i], polygon)),
      }))
      .sort((a, b) => a.faces.length - b.faces.length);
    return { points: graph.points, edges: graph.edges, faces, shapes };
  }

  const api = { analyze, buildGraph, findFaces };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.Geometry = api;
})(typeof window !== 'undefined' ? window : globalThis);
