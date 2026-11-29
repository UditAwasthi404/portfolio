import * as THREE from "three";

// Deterministic PRNG so the chip looks identical on every load.
export function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function hash2(x: number, y: number) {
  const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
  return s - Math.floor(s);
}
export function vnoise(x: number, y: number) {
  const xi = Math.floor(x), yi = Math.floor(y);
  const xf = x - xi, yf = y - yi;
  const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
  const a = hash2(xi, yi), b = hash2(xi + 1, yi), c = hash2(xi, yi + 1), d = hash2(xi + 1, yi + 1);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}

// Flat ribbon along a polyline in the XZ plane, with `aU` = distance along path.
export function ribbon(points: THREE.Vector2[], width: number, y: number) {
  const pos: number[] = [];
  const us: number[] = [];
  const side: number[] = [];
  const idx: number[] = [];
  let acc = 0;
  let vi = 0;
  for (let i = 0; i < points.length - 1; i++) {
    const a = points[i], b = points[i + 1];
    const dir = new THREE.Vector2().subVectors(b, a);
    const len = dir.length();
    dir.normalize();
    const n = new THREE.Vector2(-dir.y, dir.x).multiplyScalar(width / 2);
    // extend slightly so elbows overlap cleanly
    const ea = a.clone().addScaledVector(dir, -width / 2);
    const eb = b.clone().addScaledVector(dir, width / 2);
    const quad = [
      [ea.x + n.x, ea.y + n.y, acc, 1],
      [ea.x - n.x, ea.y - n.y, acc, -1],
      [eb.x + n.x, eb.y + n.y, acc + len, 1],
      [eb.x - n.x, eb.y - n.y, acc + len, -1],
    ];
    for (const q of quad) {
      pos.push(q[0], y, q[1]);
      us.push(q[2]);
      side.push(q[3]);
    }
    idx.push(vi, vi + 2, vi + 1, vi + 1, vi + 2, vi + 3);
    vi += 4;
    acc += len;
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute("aU", new THREE.Float32BufferAttribute(us, 1));
  g.setAttribute("aSide", new THREE.Float32BufferAttribute(side, 1));
  g.setIndex(idx);
  return { geometry: g, length: acc };
}

export function mergeGeometries(geos: THREE.BufferGeometry[], extra?: (i: number) => Record<string, number>) {
  // Minimal merge for our ribbon geometries (same attribute layout).
  const names = Object.keys(geos[0].attributes);
  const out: Record<string, number[]> = {};
  const extraOut: Record<string, number[]> = {};
  const index: number[] = [];
  let offset = 0;
  geos.forEach((g, gi) => {
    const count = g.attributes.position.count;
    for (const n of names) {
      const arr = (out[n] ||= []);
      const a = g.attributes[n] as THREE.BufferAttribute;
      for (let i = 0; i < a.array.length; i++) arr.push(a.array[i] as number);
    }
    if (extra) {
      const e = extra(gi);
      for (const k of Object.keys(e)) {
        const arr = (extraOut[k] ||= []);
        for (let i = 0; i < count; i++) arr.push(e[k]);
      }
    }
    const gi2 = g.index!;
    for (let i = 0; i < gi2.count; i++) index.push((gi2.array[i] as number) + offset);
    offset += count;
  });
  const m = new THREE.BufferGeometry();
  for (const n of names) {
    const item = (geos[0].attributes[n] as THREE.BufferAttribute).itemSize;
    m.setAttribute(n, new THREE.Float32BufferAttribute(out[n], item));
  }
  for (const k of Object.keys(extraOut)) m.setAttribute(k, new THREE.Float32BufferAttribute(extraOut[k], 1));
  m.setIndex(index);
  return m;
}
