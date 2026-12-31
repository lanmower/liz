import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./course3.js";$run.rule=3;export const G = 128, CELL = .25, SIZE = G * CELL;
export const NPATH = 256, PSTEP = .25;
export const NITEMS = 48;
export const KINDS3 = ["floor", "crate", "step", "post", "hurdle", "ramp", "pit", "start"];
export const START = [4, 16];

export const PAD = [1.5, 14, 6, 18];
const MARGIN = 2;
const PAD_GAP = .5;
const PIT = -4;

export const LIMBO = { h: .3, x0: PAD[2] + .5, depth: .75, z0: 10, z1: 22 };
const clamp = (x, a, b) => (x < a ? a : x > b ? b : x);

export function makeCourse3(e = {}) {
  e.hf = new Float32Array(G * G); e.kf = new Uint8Array(G * G);
  e.path = new Float32Array(2 * NPATH); e.npath = 0; e.plen = 0;
  e.items = new Float32Array(NITEMS * 8); e.nitems = 0; e.onPath = 0; e.level = 0;
  e.pn = { i: 0, s: 0, d: 0, tx: 1, tz: 0, x: 0, z: 0 };
  e.pp = { x: 0, z: 0, tx: 1, tz: 0 };
  e._ctl = new Float32Array(2 * 12);
  return e;
}

export function hAt(e, x, z) {
  const i = Math.floor(x / CELL), j = Math.floor(z / CELL);
  if (i < 0 || j < 0 || i >= G || j >= G) return PIT;
  return e.hf[i * G + j];
}

export function pathPoint(e, s) {
  const P = e.path, n = e.npath, o = e.pp;
  const f = clamp(s / PSTEP, 0, n - 1), i = Math.min(n - 2, Math.floor(f)), t = f - i;
  o.x = P[2 * i] + (P[2 * i + 2] - P[2 * i]) * t; o.z = P[2 * i + 1] + (P[2 * i + 3] - P[2 * i + 1]) * t;
  tangent(e, i, t, o); return o;
}

function tangent(e, i, t, o) {
  const P = e.path, n = e.npath;
  const a = Math.max(0, i - 1), b = Math.min(n - 1, i + 1), c = Math.min(n - 1, i + 2);
  let x0 = P[2 * b] - P[2 * a], z0 = P[2 * b + 1] - P[2 * a + 1], x1 = P[2 * c] - P[2 * i], z1 = P[2 * c + 1] - P[2 * i + 1];
  let l0 = Math.hypot(x0, z0) || 1, l1 = Math.hypot(x1, z1) || 1;
  let tx = x0 / l0 * (1 - t) + x1 / l1 * t, tz = z0 / l0 * (1 - t) + z1 / l1 * t, l = Math.hypot(tx, tz) || 1;
  o.tx = tx / l; o.tz = tz / l;
}

const WIN = 12;
export function pathNear(e, x, z, hint = -1) {
  const P = e.path, n = e.npath, o = e.pn;
  let best = 0, bd = Infinity;
  const scan = (a, b) => { for (let k = a; k <= b; k++) { const dx = P[2 * k] - x, dz = P[2 * k + 1] - z, d = dx * dx + dz * dz; if (d < bd) { bd = d; best = k; } } };
  if (hint < 0 || hint >= n) scan(0, n - 1);
  else {
    let a = Math.max(0, hint - WIN), b = Math.min(n - 1, hint + WIN); scan(a, b);
    for (let g = 0; g < 32; g++) {
      if (best === b && b < n - 1) { const nb = Math.min(n - 1, b + WIN); scan(b + 1, nb); b = nb; }
      else if (best === a && a > 0) { const na = Math.max(0, a - WIN); scan(na, a - 1); a = na; }
      else break;
    }
  }

  let i = best, t = 0;
  const proj = (k) => { const ax = P[2 * k], az = P[2 * k + 1], sx = P[2 * k + 2] - ax, sz = P[2 * k + 3] - az, ll = sx * sx + sz * sz || 1; return ((x - ax) * sx + (z - az) * sz) / ll; };
  if (best < n - 1) { const u = proj(best); if (u >= 0) { i = best; t = Math.min(1, u); } else if (best > 0) { i = best - 1; t = clamp(proj(best - 1), 0, 1); } }
  else if (n > 1) { i = n - 2; t = clamp(proj(n - 2), 0, 1); }
  if (i > n - 2) i = Math.max(0, n - 2);
  o.i = i; o.s = (i + t) * PSTEP;
  o.x = P[2 * i] + (P[2 * i + 2] - P[2 * i]) * t; o.z = P[2 * i + 1] + (P[2 * i + 3] - P[2 * i + 1]) * t;
  tangent(e, i, t, o);
  o.d = (x - o.x) * o.tz - (z - o.z) * o.tx;
  return o;
}

export function course3(e, r, level) {
  const d = clamp(level / 10, 0, 1), s = .12 + .88 * d, v = (a, b) => a + (b - a) * r();
  e.level = level; e.hf.fill(0); e.kf.fill(0); e.nitems = 0; e.onPath = 0;

  for (let i = Math.floor(PAD[0] / CELL); i < Math.ceil(PAD[2] / CELL); i++) for (let j = Math.floor(PAD[1] / CELL); j < Math.ceil(PAD[3] / CELL); j++) e.kf[i * G + j] = 7;

  const C = e._ctl, lo = MARGIN + .5, hi = SIZE - MARGIN - .5;
  const turnMax = (15 + 75 * d) * Math.PI / 180;
  const nc = 5 + Math.floor(r() * 5);
  C[0] = START[0]; C[1] = START[1];
  let hd = 0, m = 1;
  for (; m < nc; m++) {
    const px = C[2 * m - 2], pz = C[2 * m - 1];
    let ok = false, nx = 0, nz = 0, nh = hd;
    for (let t = 0; t < 12 && !ok; t++) {
      const step = v(3.5, 6);
      let turn = (r() * 2 - 1) * turnMax * (m === 1 ? .3 : 1);
      if (t >= 8) { const want = Math.atan2(SIZE / 2 - pz, SIZE / 2 - px), dd = Math.atan2(Math.sin(want - hd), Math.cos(want - hd)); turn = clamp(dd, -turnMax, turnMax); }
      nh = hd + turn; nx = px + Math.cos(nh) * step; nz = pz + Math.sin(nh) * step;
      ok = nx >= lo && nx <= hi && nz >= lo && nz <= hi;
      for (let k = 0; ok && k < m - 1; k++) if (Math.hypot(C[2 * k] - nx, C[2 * k + 1] - nz) < 5) ok = false;
    }
    if (!ok) break;
    C[2 * m] = nx; C[2 * m + 1] = nz; hd = nh;
  }

  const P = e.path; let n = 0, acc = 0, lx = C[0], lz = C[1], want = 0;
  const cp = (k, c) => k < 0 ? (c ? C[1] : C[0] - 4) : k >= m ? 2 * C[2 * (m - 1) + c] - C[2 * (m - 2) + c] : C[2 * k + c];
  const SUBS = 48;
  for (let k = 0; k < m - 1 && n < NPATH; k++) {
    for (let q = (k === 0 ? 0 : 1); q <= SUBS && n < NPATH; q++) {
      const t = q / SUBS, t2 = t * t, t3 = t2 * t;
      const b0 = -.5 * t3 + t2 - .5 * t, b1 = 1.5 * t3 - 2.5 * t2 + 1, b2 = -1.5 * t3 + 2 * t2 + .5 * t, b3 = .5 * t3 - .5 * t2;
      const x = clamp(b0 * cp(k - 1, 0) + b1 * cp(k, 0) + b2 * cp(k + 1, 0) + b3 * cp(k + 2, 0), MARGIN, SIZE - MARGIN);
      const z = clamp(b0 * cp(k - 1, 1) + b1 * cp(k, 1) + b2 * cp(k + 1, 1) + b3 * cp(k + 2, 1), MARGIN, SIZE - MARGIN);
      const seg = Math.hypot(x - lx, z - lz);
      while (n < NPATH && acc + seg >= want) { const u = seg > 0 ? (want - acc) / seg : 0; P[2 * n] = lx + (x - lx) * u; P[2 * n + 1] = lz + (z - lz) * u; n++; want += PSTEP; }
      acc += seg; lx = x; lz = z;
    }
  }
  e.npath = n; e.plen = (n - 1) * PSTEP;

  const I = e.items;
  const padDist = (x0, z0, x1, z1) => {
    const gx = Math.max(PAD[0] - x1, x0 - PAD[2], 0), gz = Math.max(PAD[1] - z1, z0 - PAD[3], 0); return Math.hypot(gx, gz);
  };
  const boxDist = (x0, z0, x1, z1, x, z) => Math.hypot(Math.max(x0 - x, x - x1, 0), Math.max(z0 - z, z - z1, 0));
  const pathDist = (x0, z0, x1, z1) => { let b = Infinity; for (let k = 0; k < n; k++) b = Math.min(b, boxDist(x0, z0, x1, z1, P[2 * k], P[2 * k + 1])); return b; };
  const overlaps = (x0, z0, x1, z1, gap) => {
    for (let k = 0; k < e.nitems; k++) {
      const o = k * 8, w = I[o + 5] ? I[o + 3] : I[o + 2], l = I[o + 5] ? I[o + 2] : I[o + 3];
      if (x0 < I[o] + w / 2 + gap && x1 > I[o] - w / 2 - gap && z0 < I[o + 1] + l / 2 + gap && z1 > I[o + 1] - l / 2 - gap) return true;
    }
    return false;
  };

  const bake = (x, z, sx, sz, yaw, kind, prof, dir) => {
    const w = yaw ? sz : sx, l = yaw ? sx : sz, x0 = x - w / 2, x1 = x + w / 2, z0 = z - l / 2, z1 = z + l / 2;
    const i0 = Math.max(0, Math.floor(x0 / CELL)), i1 = Math.min(G - 1, Math.floor((x1 - 1e-4) / CELL));
    const j0 = Math.max(0, Math.floor(z0 / CELL)), j1 = Math.min(G - 1, Math.floor((z1 - 1e-4) / CELL));
    for (let i = i0; i <= i1; i++) for (let j = j0; j <= j1; j++) {
      const cx = (i + .5) * CELL, cz = (j + .5) * CELL;
      const u = clamp(((yaw ? cz - z : cx - x)) * dir, -sx / 2, sx / 2);
      const h = prof(u), c = i * G + j;
      if (kind === 6) { if (e.hf[c] === 0 && e.kf[c] !== 7) { e.hf[c] = PIT; e.kf[c] = 6; } }
      else if (h > e.hf[c] && e.hf[c] > PIT) { e.hf[c] = h; e.kf[c] = kind; }
    }
  };
  const add = (x, z, sx, sz, h, yaw, kind, side) => {
    const o = e.nitems * 8; I[o] = x; I[o + 1] = z; I[o + 2] = sx; I[o + 3] = sz; I[o + 4] = h; I[o + 5] = yaw; I[o + 6] = kind; I[o + 7] = side; e.nitems++;
  };
  const free = (x0, z0, x1, z1) => x0 >= 0 && z0 >= 0 && x1 <= SIZE && z1 <= SIZE && padDist(x0, z0, x1, z1) >= PAD_GAP
    && boxDist(x0, z0, x1, z1, START[0], START[1]) >= 2.5 && !overlaps(x0, z0, x1, z1, .4);

  if (LIMBO.h > 0) { const cx = LIMBO.x0 + LIMBO.depth / 2, cz = (LIMBO.z0 + LIMBO.z1) / 2, sp = LIMBO.z1 - LIMBO.z0;
    bake(cx, cz, LIMBO.depth, sp, 0, 1, () => LIMBO.h, 1); add(cx, cz, LIMBO.depth, sp, LIMBO.h, 0, 1, 0); e.onPath++; }

  const W = [2, 2, 2, 1, d >= .6 ? 1.5 : 0];
  const KIND = [1, 2, 4, 5, 6], tot = W.reduce((a, b) => a + b, 0);
  const count = level >= 2 || r() < .5 ? 1 : 0;
  let at = 4.5 + v(0, 2);
  let last = -1;
  for (let g = 0; g < 24 && e.nitems < NITEMS - 12; g++) {
    if (at > e.plen - 2) break;
    let k = 0;
    for (let t = 0; t < 2 && (t === 0 || k === last); t++) { let f = r() * tot; k = 0; while (k < W.length - 1 && f >= W[k]) { f -= W[k]; k++; } }
    last = k;
    const pp = pathPoint(e, at), yaw = Math.abs(pp.tx) >= Math.abs(pp.tz) ? 0 : Math.PI / 2, dir = (yaw ? pp.tz : pp.tx) >= 0 ? 1 : -1;
    const cx = Math.round(pp.x / CELL) * CELL, cz = Math.round(pp.z / CELL) * CELL;
    const span = Math.round(v(1.4, 2.6) / CELL) * CELL;
    let depth, h, prof;
    if (KIND[k] === 1) { depth = Math.round(v(.5, 1.3) / CELL) * CELL; h = v(.4, 1.0) * s; prof = () => h; }
    else if (KIND[k] === 2) {
      const mm = 2 + Math.floor(r() * 3), rise = v(.08, .25) * s, tread = .5; h = mm * rise; depth = (2 * mm + 2) * tread;
      prof = (u) => { const fromEdge = depth / 2 - Math.abs(u); return Math.min(mm, Math.floor(fromEdge / tread) + 1) * rise; };
    } else if (KIND[k] === 4) { depth = CELL; h = v(.15, .6) * s; prof = () => h; }
    else if (KIND[k] === 5) {
      h = v(.25, .8) * s; const run = v(1.5, 2.5), top = v(.5, 1); depth = Math.round((2 * run + top) / CELL) * CELL;
      prof = (u) => h * clamp((depth / 2 - Math.abs(u)) / run, 0, 1);
    } else { depth = Math.max(CELL, Math.round((.05 + v(.25, 1.1) * s) / CELL) * CELL); h = PIT; prof = () => PIT; }
    const w = yaw ? span : depth, l = yaw ? depth : span;
    if (count && free(cx - w / 2, cz - l / 2, cx + w / 2, cz + l / 2)) {
      bake(cx, cz, depth, span, yaw, KIND[k], prof, dir); add(cx, cz, depth, span, h, yaw, KIND[k], 0); e.onPath++;
      if (level < 2 && e.onPath >= 1 + Math.floor(level * 2)) break;
    }
    at += depth + v(1.5, 3.5) * (1.6 - .7 * d);
  }

  const nSide = 6 + Math.round(14 * d * v(.7, 1));
  for (let g = 0, placed = 0; g < nSide * 4 && placed < nSide && e.nitems < NITEMS - 4; g++) {
    const pp = pathPoint(e, v(3, e.plen)), side = r() < .5 ? -1 : 1, post = r() < .55;
    const sx = post ? v(.2, .35) : Math.round(v(.5, 1.2) / CELL) * CELL, sz = post ? sx : Math.round(v(.5, 1.2) / CELL) * CELL;
    const h = post ? v(1.2, 1.8) : v(.3, 1.2) * (.5 + .5 * s), off = v(.6, 3) + Math.max(sx, sz) / 2;
    const x = Math.round((pp.x + pp.tz * off * side) / CELL) * CELL, z = Math.round((pp.z - pp.tx * off * side) / CELL) * CELL;
    const x0 = x - sx / 2, x1 = x + sx / 2, z0 = z - sz / 2, z1 = z + sz / 2;
    if (!free(x0, z0, x1, z1)) continue;
    const pd = pathDist(x0, z0, x1, z1);
    if (pd < .6 || pd > 3) continue;
    bake(x, z, sx, sz, 0, post ? 3 : 1, () => h, 1); add(x, z, sx, sz, h, 0, post ? 3 : 1, 1); placed++;
  }

  const nField = 4 + Math.floor(r() * 5);
  for (let g = 0, placed = 0; g < nField * 4 && placed < nField && e.nitems < NITEMS; g++) {
    const post = r() < .4, sx = post ? v(.2, .35) : Math.round(v(.5, 1.5) / CELL) * CELL, sz = post ? sx : Math.round(v(.5, 1.5) / CELL) * CELL;
    const h = post ? v(1.2, 1.8) : v(.3, 1.4), x = Math.round(v(1, SIZE - 1) / CELL) * CELL, z = Math.round(v(1, SIZE - 1) / CELL) * CELL;
    const x0 = x - sx / 2, x1 = x + sx / 2, z0 = z - sz / 2, z1 = z + sz / 2;
    if (!free(x0, z0, x1, z1) || pathDist(x0, z0, x1, z1) < 3) continue;
    bake(x, z, sx, sz, 0, post ? 3 : 1, () => h, 1); add(x, z, sx, sz, h, 0, post ? 3 : 1, 2); placed++;
  }
  return e;
}

;$run.rule=2;$module("ww/course3.js",$m,{"game":true});
