




import { CELL, REACH, WAY, B, RB, RC, SIDE, AIR, ROCK, nearer, placeBox } from "./levels.js";
import { COPY } from "../mesh/axes.js";




const M = REACH + 1, NEAR = 1, FAR = 1e9, EPS = 1e-4, TIE = 1e-3, SH = Math.ceil(Math.log2((2 * RB + 1) * B + 1 + 2 * M)), XM = (1 << SH) - 1, ST = [1, 1 << SH, 1 << (2 * SH)], S2 = SIDE * SIDE, S3 = S2 * SIDE, STEP = 127 / WAY, LONG = 127 / REACH, FINE = 65534 / REACH, NONE = 65535, BACK = 0x8000;


const meshes = new Map();



const MESH = 0, SPACE = 1, FORM = 2, KIND = 3, OWN = 4, BORN = 5, NEXT = 6, LAST = 7, MORE = 8, LESS = 9, WIDE = 10, SEEN = 11, ROW = 12, NOTE = 13, PUT = 14, PER = 15, EARTH = 255;
let cap = 256, PI = new Int32Array(PER * cap), PA = new Float64Array(12 * cap), PB = new Float64Array(6 * cap), top = 0, births = 0, rowIn = 0;
const free = [], tops = new Map();



const spaces = new Map(), spaceOf = (n) => { let S = spaces.get(n); if (S === undefined) spaces.set(n, (S = { by: [new Map(), new Map()], held: null })); return S; };
const keyOf = (x, y, z) => ((x & 0x1ffff) * 131072 + (y & 0x1ffff)) * 131072 + (z & 0x1ffff);
function regionOf(H, x, y, z) { const k = keyOf(x, y, z); let g = H.get(k); if (g === undefined) H.set(k, (g = { x, y, z, is: new Uint8Array(RB * RB * RB), of: null, owes: null })); return g; }




let D = null, RI = null, RW = null, SG = null, Q = null, GC = 1, gridCap = 0, triCap = 0, restTimer = 0;
const GN = [0, 0, 0], DS = [1, 0, 0], GO = [0, 0, 0], C0 = [0, 0, 0], C1 = [0, 0, 0];




let head = 0, tail = 0, mirrored = false;


let TP = null, TS = null, TL = null, TI = null, TO = null, MK = null, MX = null, tris = 1, slotIn = 0, triIn = 0;
const J = new Float64Array(12), SC = new Float32Array(9), H = new Float64Array(15), NQ = new Float64Array(4), BX = new Float64Array(6);


function nearest(P, o, px, py, pz) {
  const ax = P[o], ay = P[o + 1], az = P[o + 2], bx = P[o + 3], by = P[o + 4], bz = P[o + 5], cx = P[o + 6], cy = P[o + 7], cz = P[o + 8];
  const ux = bx - ax, uy = by - ay, uz = bz - az, vx = cx - ax, vy = cy - ay, vz = cz - az;
  let ex = px - ax, ey = py - ay, ez = pz - az, qx = ax, qy = ay, qz = az;
  const d1 = ux * ex + uy * ey + uz * ez, d2 = vx * ex + vy * ey + vz * ez;
  if (d1 > 0 || d2 > 0) {
    ex = px - bx; ey = py - by; ez = pz - bz;
    const d3 = ux * ex + uy * ey + uz * ez, d4 = vx * ex + vy * ey + vz * ez, vc = d1 * d4 - d3 * d2;
    if (d3 >= 0 && d4 <= d3) { qx = bx; qy = by; qz = bz; }
    else if (vc <= 0 && d1 >= 0 && d3 <= 0) { const s = d1 / (d1 - d3); qx = ax + s * ux; qy = ay + s * uy; qz = az + s * uz; }
    else {
      ex = px - cx; ey = py - cy; ez = pz - cz;
      const d5 = ux * ex + uy * ey + uz * ez, d6 = vx * ex + vy * ey + vz * ez, vb = d5 * d2 - d1 * d6, va = d3 * d6 - d5 * d4;
      if (d6 >= 0 && d5 <= d6) { qx = cx; qy = cy; qz = cz; }
      else if (vb <= 0 && d2 >= 0 && d6 <= 0) { const s = d2 / (d2 - d6); qx = ax + s * vx; qy = ay + s * vy; qz = az + s * vz; }
      else if (va <= 0 && d4 - d3 >= 0 && d5 - d6 >= 0) { const s = (d4 - d3) / (d4 - d3 + d5 - d6); qx = bx + s * (cx - bx); qy = by + s * (cy - by); qz = bz + s * (cz - bz); }
      else { const k = 1 / (va + vb + vc), s = vb * k, r = vc * k; qx = ax + ux * s + vx * r; qy = ay + uy * s + vy * r; qz = az + uz * s + vz * r; }
    }
  }
  const dx = px - qx, dy = py - qy, dz = pz - qz;
  NQ[0] = qx; NQ[1] = qy; NQ[2] = qz; NQ[3] = dx * dx + dy * dy + dz * dz;
}



const RUN = 16;





const moved = (b, n) => { if (b.transfer) return b.transfer(n); const o = new ArrayBuffer(n); new Uint8Array(o).set(new Uint8Array(b, 0, Math.min(n, b.byteLength))); return o; };
const frees = (...as) => { for (const a of as) a?.buffer.transfer?.(0); };
function hashed(x, y, z) { const h = Math.imul(x, 73856093) ^ Math.imul(y, 19349663) ^ Math.imul(z, 83492791); return h ^ (h >>> 15); }

function placesOf(v, e, next, head) {
  const m = (v.length / 3) | 0, id = new Int32Array(m), mask = head.length - 1, wide = 16 * e;
  for (let i = 0; i < m; i++) {
    const x = v[3 * i], y = v[3 * i + 1], z = v[3 * i + 2], at = hashed(Math.floor(x / wide), Math.floor(y / wide), Math.floor(z / wide)) & mask;
    
    const j = head[at], k = 3 * j; if (j >= 0 && v[k] === x && v[k + 1] === y && v[k + 2] === z) { id[i] = j; continue; }
    const x0 = Math.floor((x - e) / wide) | 0, x1 = Math.floor((x + e) / wide) | 0, y0 = Math.floor((y - e) / wide) | 0, y1 = Math.floor((y + e) / wide) | 0, z0 = Math.floor((z - e) / wide) | 0, z1 = Math.floor((z + e) / wide) | 0;
    let w = -1;
    for (let c = z0; c <= z1; c++) for (let b = y0; b <= y1; b++) for (let a = x0; a <= x1; a++) {
      for (let j = head[hashed(a, b, c) & mask]; j >= 0; j = next[j]) {
        const o = 3 * j;
        if (j === w || !(Math.abs(v[o] - x) <= e && Math.abs(v[o + 1] - y) <= e && Math.abs(v[o + 2] - z) <= e)) continue;
        if (w < 0) w = j; else { const d = ranked(v, o, i, e) - ranked(v, 3 * w, i, e); if (d < 0 || (d === 0 && j < w)) w = j; }
      }
    }
    if (w < 0) { next[i] = j; head[at] = w = i; }
    id[i] = w;
  }
  return id;
}
function ranked(v, o, i, e) {
  const f = 4 * e, x = v[3 * i], y = v[3 * i + 1], z = v[3 * i + 2];
  return (Math.floor(v[o] / f) === Math.floor((x - e) / f) ? 0 : 1) + (Math.floor(v[o + 1] / f) === Math.floor((y - e) / f) ? 0 : 2) + (Math.floor(v[o + 2] / f) === Math.floor((z - e) / f) ? 0 : 4);
}

function sharedBy(id, next, head) {
  head.fill(-1);
  const m = id.length, edge = new Int32Array(m).fill(-1), mask = head.length - 1;
  
  for (let t = 0; t < m; t += 3) {
    const a = id[t], b = id[t + 1], c = id[t + 2];
    if (a === b || b === c || a === c) continue;
    for (let k = 0; k < 3; k++) {
      const h = t + k, p = id[h], q = k === 2 ? a : id[h + 1], least = p < q ? p : q, most = p < q ? q : p, s = hashed(least, most, 0) & mask;
      let r = head[s];
      for (; r >= 0; r = next[r]) { const d = id[r], g = r % 3 === 2 ? id[r - 2] : id[r + 1]; if ((d === least && g === most) || (d === most && g === least)) break; }
      if (r < 0) { edge[h] = -2; next[h] = head[s]; head[s] = h; } else { const w = edge[r]; edge[h] = -4 - r; edge[r] = w === -2 ? h : w === -3 ? -1 : -3; }
    }
  }
  for (let h = 0; h < m; h++) { const r = -4 - edge[h]; if (r >= 0) edge[h] = edge[r] < 0 ? edge[r] : r; else if (edge[h] === -3) edge[h] = -2; }
  frees(next, head); return edge;
}


function planar(v, order, first, end) {
  for (let k = first; k < end; k++) {
    for (let j = 0; j < 9; j++) PT[j] = v[9 * order[k] + j];
    if (!faced(PT)) continue;
    for (let i = first; i < end; i++) for (let b = 9 * order[i], o = b; o < b + 9; o += 3) {
      const x = PT[9] * v[o], y = PT[10] * v[o + 1], z = PT[11] * v[o + 2];
      if (Math.abs(x + y + z + PT[12]) > (Math.abs(x) + Math.abs(y) + Math.abs(z) + Math.abs(PT[12])) * 2 ** -23) return false;
    }
    return true;
  }
  return false;
}
function faces(v) {
  let sheets = null;
  const n = (v.length / 9) | 0, m = 3 * n; let far = 0;
  for (let k = 0; k < 9 * n; k += 9) {
    const x0 = v[k], y0 = v[k + 1], z0 = v[k + 2], x1 = v[k + 3], y1 = v[k + 4], z1 = v[k + 5], x2 = v[k + 6], y2 = v[k + 7], z2 = v[k + 8];
    far += Math.sqrt((x1 - x0) * (x1 - x0) + (y1 - y0) * (y1 - y0) + (z1 - z0) * (z1 - z0)); far += Math.sqrt((x2 - x1) * (x2 - x1) + (y2 - y1) * (y2 - y1) + (z2 - z1) * (z2 - z1)); far += Math.sqrt((x0 - x2) * (x0 - x2) + (y0 - y2) * (y0 - y2) + (z0 - z2) * (z0 - z2));
  }
  const e = far / m / 64; if (!(e > 0 && e < Infinity)) return;
  const next = new Int32Array(m), head = new Int32Array(1 << (32 - Math.clz32(m - 1))).fill(-1), id = placesOf(v, e, next, head), to = sharedBy(id, next, head);
  
  const shell = new Int8Array(n), all = new Int32Array(n), from = [], open = [], V = [], L = []; let till = 0;
  for (let s = 0; s < n; s++) {
    if (shell[s] || id[3 * s] === id[3 * s + 1] || id[3 * s + 1] === id[3 * s + 2] || id[3 * s] === id[3 * s + 2]) continue;
    const z = from.length; let cut = false, vol = 0, x0 = Infinity, y0 = Infinity, z0 = Infinity, x1 = -Infinity, y1 = -Infinity, z1 = -Infinity; from.push(till); shell[s] = 1; all[till++] = s;
    for (let k = from[z]; k < till; k++) {
      const t = all[k], o = 9 * t, side = shell[t];
      vol += side * (v[o] * (v[o + 4] * v[o + 8] - v[o + 5] * v[o + 7]) - v[o + 1] * (v[o + 3] * v[o + 8] - v[o + 5] * v[o + 6]) + v[o + 2] * (v[o + 3] * v[o + 7] - v[o + 4] * v[o + 6]));
      for (let i = o; i < o + 9; i += 3) { const x = v[i], y = v[i + 1], w = v[i + 2]; if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; if (w < z0) z0 = w; if (w > z1) z1 = w; }
      for (let h = 3 * t; h < 3 * t + 3; h++) { const g = to[h]; if (g === -2) cut = true; if (g < 0) continue; const u = (g / 3) | 0, w = id[h] === id[g] ? -side : side; if (!shell[u]) { shell[u] = w; all[till++] = u; } else if (shell[u] !== w) cut = true; }
    }
    open.push(cut); V.push(vol); L.push(x0, y0, z0, x1, y1, z1);
  }
  from.push(till);
  
  let sizes = null; const cellOf = (s) => 2 ** Math.ceil(Math.log2(s > 1e-30 ? s : 1e-30) + 1e-9), keyOf = (x, y, z) => ((x & 0x1fff) * 8192 + (y & 0x1fff)) * 8192 + (z & 0x1fff);
  const holds = (z) => {
    const b = 6 * z;
    if (sizes === null) { sizes = new Map(); for (let o = 0; o < open.length; o++) { if (open[o]) continue; const l = 6 * o, w = [0, 1, 2].map((c) => cellOf(L[l + 3 + c] - L[l + c])), at = w.join(), k = keyOf(Math.floor(L[l] / w[0]), Math.floor(L[l + 1] / w[1]), Math.floor(L[l + 2] / w[2])); let M = sizes.get(at); if (M === undefined) sizes.set(at, (M = { w, of: new Map() })); const S = M.of.get(k); if (S === undefined) M.of.set(k, [o]); else S.push(o); } }
    for (const { w, of } of sizes.values()) if (w[0] >= L[b + 3] - L[b] && w[1] >= L[b + 4] - L[b + 1] && w[2] >= L[b + 5] - L[b + 2]) for (let q = 0; q < 8; q++) { const S = of.get(keyOf(Math.floor(L[b] / w[0]) - (q & 1), Math.floor(L[b + 1] / w[1]) - ((q >> 1) & 1), Math.floor(L[b + 2] / w[2]) - (q >> 2))); if (S !== undefined) for (const o of S) if (o !== z && Math.abs(V[o]) > Math.abs(V[z]) && [0, 1, 2].every((c) => L[6 * o + c] <= L[b + c] && L[6 * o + 3 + c] >= L[b + 3 + c])) return true; }
    return false;
  };
  for (let z = 0; z < open.length; z++) {
    if (open[z]) {
      
      
      const b = 6 * z;
      if (L[b] === L[b + 3] || L[b + 1] === L[b + 4] || L[b + 2] === L[b + 5] ||
          planar(v, all, from[z], from[z + 1])) {
        sheets ??= new Uint8Array(Math.ceil(n / 8));
        for (let k = from[z]; k < from[z + 1]; k++) { const i = all[k]; sheets[i >> 3] |= 1 << (i & 7); }
      }
      continue;
    }
    const bad = V[z] < 0 ? -1 : 1; let k = from[z]; while (k < from[z + 1] && shell[all[k]] === bad) k++;
    if (k === from[z + 1] || holds(z)) continue;
    for (; k < from[z + 1]; k++) if (shell[all[k]] !== bad) for (let o = 9 * all[k] + 3, i = 0; i < 3; i++) { const w = v[o + i]; v[o + i] = v[o + 3 + i]; v[o + 3 + i] = w; }
  }
  frees(id, to, shell, all);
  return sheets;
}
const GROUP = 85;
function keeps(n, v, land) {
  const sheets = land ? null : faces(v);
  const count = (v.length / 9) | 0, lo = new Float64Array(6).fill(Infinity, 0, 3).fill(-Infinity, 3), runs = new Float32Array(6 * Math.ceil(count / RUN));
  const I = new Uint8Array(3 * count), base = new Uint32Array(Math.ceil(count / GROUP)), U = new Uint32Array(v.buffer, v.byteOffset, v.length), tab = new Uint32Array(256); let end = 0, at = 0;
  for (let k = 0, r = 0; k < 9 * count; r += 6) {
    const e = Math.min(9 * count, k + 9 * RUN);
    for (let j = 0; j < 3; j++) {
      let l = Infinity, h = -Infinity;
      for (let i = k + j; i < e; i += 3) { const x = v[i]; if (x < l) l = x; if (x > h) h = x; }
      lo[j] = Math.min(lo[j], runs[r + j] = l); lo[j + 3] = Math.max(lo[j + 3], runs[r + j + 3] = h);
    }
    for (; k < e; k += 3) {
      if (k % (9 * GROUP) === 0) base[k / (9 * GROUP)] = at = end;
      const h = hashed(U[k], U[k + 1], U[k + 2]) >>> 24, i = tab[h] - 1;
      if (i < k - k % (9 * GROUP) || U[i] !== U[k] || U[i + 1] !== U[k + 1] || U[i + 2] !== U[k + 2]) { tab[h] = k + 1; I[k / 3] = (end - at) / 3; end += 3; }
      else I[k / 3] = I[i / 3];
    }
  }
  frees(tab); let data;
  if (4 * end + I.length + base.byteLength < v.byteLength) {
    
    for (let j = 0, k = 0; j < I.length; j++) if (base[Math.floor(j / (3 * GROUP))] + 3 * I[j] === k) { U[k++] = U[3 * j]; U[k++] = U[3 * j + 1]; U[k++] = U[3 * j + 2]; }
    const o = v.byteOffset; data = { V: new Float32Array(moved(v.buffer, o + 4 * end), o), I, base };
  } else { frees(I, base); data = { V: v, I: null, base: null }; }
  if (count === 0) lo.fill(0);
  data.sheets = sheets;
  meshes.set(n, { v: data, lo, n: count, runs, subs: null, first: 0, land });
  if (!land) postMessage([1, n, lo]);
}


let NL = 0;
const near_ = [], sizeOf = (w) => { const k = Math.ceil(Math.log2(w)); return k >= -4 ? Math.min(k, 30) : -4; };
const cellOf = (b, w) => keyOf(Math.floor(PB[b] / w), Math.floor(PB[b + 1] / w), Math.floor(PB[b + 2] / w));
function links(s) {
  const p = PER * s, b = 6 * s, k = (PI[p + WIDE] = sizeOf(Math.max(PB[b + 3] - PB[b], PB[b + 4] - PB[b + 1], PB[b + 5] - PB[b + 2]))), by = spaceOf(PI[p + SPACE]).by[PI[p + KIND] === EARTH ? 1 : 0], m = meshes.get(PI[p + MESH]); let cells = by.get(k);
  if (cells === undefined) by.set(k, (cells = new Map()));
  const at = cellOf(b, 2 ** k), n = (PI[p + NEXT] = cells.get(at) ?? 0); PI[p + LAST] = 0; if (n !== 0) PI[PER * (n - 1) + LAST] = s + 1; cells.set(at, s + 1);
  PI[p + MORE] = m.first; PI[p + LESS] = 0; if (m.first !== 0) PI[PER * (m.first - 1) + LESS] = s + 1; m.first = s + 1;
}
function unlinks(s) {
  const p = PER * s, n = PI[p + NEXT], q = PI[p + LAST], i = PI[p + MORE], j = PI[p + LESS];
  if (n !== 0) PI[PER * (n - 1) + LAST] = q; if (i !== 0) PI[PER * (i - 1) + LESS] = j;
  if (q !== 0) PI[PER * (q - 1) + NEXT] = n; else { const k = PI[p + WIDE], by = spaceOf(PI[p + SPACE]).by[PI[p + KIND] === EARTH ? 1 : 0], cells = by.get(k), at = cellOf(6 * s, 2 ** k); if (n !== 0) cells.set(at, n); else { cells.delete(at); if (cells.size === 0) by.delete(k); } }
  if (j !== 0) PI[PER * (j - 1) + MORE] = i; else { const m = meshes.get(PI[p + MESH]); if (m !== undefined) m.first = i; }
  PI[p + MESH] = PI[p + BORN] = 0; free.push(s);
}
function finds(S, earth) {
  for (const [k, cells] of S.by[earth]) {
    const w = 2 ** k, x0 = Math.floor(BX[0] / w) - 1, y0 = Math.floor(BX[1] / w) - 1, z0 = Math.floor(BX[2] / w) - 1, x1 = Math.floor(BX[3] / w), y1 = Math.floor(BX[4] / w), z1 = Math.floor(BX[5] / w);
    if ((x1 - x0 + 1) * (y1 - y0 + 1) * (z1 - z0 + 1) > cells.size) { for (const s of cells.values()) inCell(s); continue; }
    for (let z = z0; z <= z1; z++) for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) inCell(cells.get(keyOf(x, y, z)) ?? 0);
  }
}
function inCell(s) { for (; s !== 0; s = PI[PER * (s - 1) + NEXT]) { const b = 6 * (s - 1); if ((PI[PER * (s - 1) + FORM] & NL) === 0 || PB[b] > BX[3] || PB[b + 3] < BX[0] || PB[b + 1] > BX[4] || PB[b + 4] < BX[1] || PB[b + 2] > BX[5] || PB[b + 5] < BX[2]) continue; near_.push(s - 1); } }

function comes(s) {
  const p = PER * s, b = 6 * s, S = spaceOf(PI[p + SPACE]); if (S.held === null || PI[p + KIND] === EARTH) return;
  for (let l = 0; l < CELL.length; l++) {
    const R = S.held[l]; if (((PI[p + FORM] >> l) & 1) === 0 || R.size === 0) continue;
    const w = RC * CELL[l], e = REACH * CELL[l], x0 = Math.floor((PB[b] - e) / w), y0 = Math.floor((PB[b + 1] - e) / w), z0 = Math.floor((PB[b + 2] - e) / w), x1 = Math.floor((PB[b + 3] + e) / w), y1 = Math.floor((PB[b + 4] + e) / w), z1 = Math.floor((PB[b + 5] + e) / w);
    if ((x1 - x0 + 1) * (y1 - y0 + 1) * (z1 - z0 + 1) > R.size) { for (const g of R.values()) if (g.x >= x0 && g.x <= x1 && g.y >= y0 && g.y <= y1 && g.z >= z0 && g.z <= z1) owed(g, s); continue; }
    for (let z = z0; z <= z1; z++) for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) owed(R.get(keyOf(x, y, z)), s);
  }
}
function owed(g, s) { if (g !== undefined) (g.owes ??= []).push(s, PI[PER * s + BORN]); }


function stands(n, space, A, a, levels, into) {
  const m = meshes.get(n); if (m === undefined) return into;
  const s = free.length ? free.pop() : top++;
  if (s === cap) { const more = (old, per) => { const to = new old.constructor(2 * per * cap); to.set(old); return to; }; PI = more(PI, PER); PA = more(PA, 12); PB = more(PB, 6); cap *= 2; }
  const i = PER * s, p = 12 * s, b = 6 * s, lo = m.lo;
  PI[i + MESH] = n; PI[i + OWN] = into.length === 0 ? 1 : 0; PI[i + SPACE] = space; PI[i + FORM] = levels & 255; PI[i + KIND] = (levels >> 8) & 255; PI[i + BORN] = ++births; PI[i + SEEN] = 0; PI[i + ROW] = rowIn; for (let k = 0; k < 12; k++) PA[p + k] = A[a + k];
  placeBox(PB, b, lo, PA, p);
  into.push(s); links(s); comes(s);
  if (m.subs) for (const [n2, copies] of m.subs) under(s, n2, copies, into);
  return into;
}
function composed(K, A, a, B, b, T, t, row = 3, column = 1) {
  for (let r = 0; r < 3; r++) {
    const i = a + 3 * r, x = A[i], y = A[i + 1], z = A[i + 2];
    for (let k = 0; k < 3; k++) K[3 * r + k] = x * B[b + column * k] + y * B[b + row + column * k] + z * B[b + 2 * row + column * k];
    K[9 + r] = x * T[t] + y * T[t + 1] + z * T[t + 2] + A[a + 9 + r];
  }
}

function under(s, n2, copies, into) {
  const i = PER * s, p = 12 * s, K = new Float64Array(12);
  for (let c = 0; c < copies.length; c += COPY) {
    composed(K, PA, p, copies, c, copies, c + 9, 1, 3);
    stands(n2, PI[i + SPACE], K, 0, PI[i + FORM] | (PI[i + KIND] << 8), into);
  }
}


const PT = new Float64Array(14), LT = new Float64Array(14), JL = new Float64Array(12), BALL = 1.2;
function placed(o, { I, base, V, sheets }, back, A, P) {
  P[13] = sheets ? (sheets[(o / 9) >> 3] >> ((o / 9) & 7)) & 1 : 0;
  const first = I && base[Math.floor(o / (9 * GROUP))];
  for (let k = 0; k < 9; k += 3) {
    const j = o + (back && k ? 9 - k : k), q = I ? first + 3 * I[j / 3] : j, x = V[q], y = V[q + 1], z = V[q + 2];
    P[k] = A[0] * x + A[1] * y + A[2] * z + A[9]; P[k + 1] = A[3] * x + A[4] * y + A[5] * z + A[10]; P[k + 2] = A[6] * x + A[7] * y + A[8] * z + A[11];
  }
}
function spans(i, l, h) { return (PT[i] >= l || PT[i + 3] >= l || PT[i + 6] >= l) && (PT[i] <= h || PT[i + 3] <= h || PT[i + 6] <= h); }

function meets(o, V) {
  placed(o, V, mirrored, J, PT);
  for (let j = 0; j < 3; j++) if (!spans(j, C0[j] - NEAR, C1[j] + NEAR)) return;
  const px = PT[0], py = PT[1], pz = PT[2], sx = PT[3], sy = PT[4], sz = PT[5], tx = PT[6], ty = PT[7], tz = PT[8];
  const mx = (px + sx + tx) / 3, my = (py + sy + ty) / 3, mz = (pz + sz + tz) / 3, ax = px - mx, ay = py - my, az = pz - mz, bx = sx - mx, by = sy - my, bz = sz - mz, cx = tx - mx, cy = ty - my, cz = tz - mz;
  const wide = Math.sqrt(Math.max(ax * ax + ay * ay + az * az, bx * bx + by * by + bz * bz, cx * cx + cy * cy + cz * cz));
  if (!faced(PT)) return;
  if (wide >= 1) { const t = adds(); edges(t); lays(t); return; }
  
  
  
  const r = BALL + wide, all = (BALL + TIE + wide) ** 2, D_ = D, gy = DS[1], gz = DS[2], xL = Math.max(C0[0], Math.ceil(mx - r) | 0), xH = Math.min(C1[0], (mx + r) | 0), yL = Math.max(C0[1], Math.ceil(my - r) | 0), yH = Math.min(C1[1], (my + r) | 0), zL = Math.max(C0[2], Math.ceil(mz - r) | 0), zH = Math.min(C1[2], (mz + r) | 0);
  let t = 0;
  for (let z = zL; z <= zH; z++) for (let y = yL, dz = z - mz, zz = dz * dz; y <= yH; y++) {
    const dy = y - my, yz = zz + dy * dy; if (yz > all) continue;
    for (let x = xL, i = xL + gy * y + gz * z; x <= xH; x++, i++) {
      const dx = x - mx, rr = yz + dx * dx; if (rr > all) continue;
      const was = D_[i], most = was + TIE, a = (rr - most * most) * .5 - 1e-9;
      if (a > 0 && ax * dx + ay * dy + az * dz < a && bx * dx + by * dy + bz * dz < a && cx * dx + cy * dy + cz * dz < a) continue;
      const off = PT[9] * x + PT[10] * y + PT[11] * z + PT[12]; if (Math.abs(off) > most) continue;
      const on = PT[13] ? Math.abs(off) : off;
      nearest(PT, 0, x, y, z); const d = Math.sqrt(NQ[3]);
      if (!(d < was - EPS)) { if (d <= most && ties(i, x, y, z, on)) { if (t === 0) t = adds(); sides(i, x, y, z, t, on); } continue; }
      if (t === 0) t = adds();
      takes(i, x | (y << SH) | (z << (2 * SH)), t, d, wayOf(NQ[0] - x, NQ[1] - y, NQ[2] - z), on);
    }
  }
}

function faced(P) {
  const px = P[0], py = P[1], pz = P[2], ex = P[3] - px, ey = P[4] - py, ez = P[5] - pz, fx = P[6] - px, fy = P[7] - py, fz = P[8] - pz;
  const nx = ey * fz - ez * fy, ny = ez * fx - ex * fz, nz = ex * fy - ey * fx, nn = Math.sqrt(nx * nx + ny * ny + nz * nz), all = P[0] + P[1] + P[2] + P[3] + P[4] + P[5] + P[6] + P[7] + P[8];
  if (!(nn > 1e-9 && nn < 1e30 && all - all === 0)) return false;
  P[9] = nx / nn; P[10] = ny / nn; P[11] = nz / nn; P[12] = -(P[9] * px + P[10] * py + P[11] * pz); return true;
}

function adds() { if (tris === TL.length) grows(); planes(tris, PT); TL[tris] = slotIn; TI[tris] = triIn; TO[tris] = 0; return tris++; }
function grows() { const more = (a) => new a.constructor(moved(a.buffer, 2 * a.byteLength)); TP = more(TP); TS = more(TS); TL = more(TL); TI = more(TI); TO = more(TO); MK = more(MK); MX = more(MX); triCap = TL.length; }


function planes(i, P) { MX[i] = P[13]; const t = 9 * i, b = 16 * i; for (let k = 0; k < 9; k++) TP[t + k] = P[k]; TS[b] = P[9]; TS[b + 1] = P[10]; TS[b + 2] = P[11]; TS[b + 3] = P[12]; TS[b + 4] = NaN; }
function lifts(t) {
  const s = TL[t]; placed(9 * TI[t], meshes.get(PI[PER * s + MESH]).v, turns(s, JL), JL, LT);
  faced(LT); planes(t, LT);
}

function turns(s, J) {
  const p = 12 * s; for (let k = 0; k < 9; k++) J[k] = PA[p + k] / GC;
  for (let r = 0; r < 3; r++) J[9 + r] = PA[p + 9 + r] / GC - GO[r];
  return J[0] * (J[4] * J[8] - J[5] * J[7]) - J[1] * (J[3] * J[8] - J[5] * J[6]) + J[2] * (J[3] * J[7] - J[4] * J[6]) < 0;
}

function edges(t) {
  const p = 9 * t, b = 16 * t; if (TS[b] !== TS[b]) lifts(t);
  const nx = TS[b], ny = TS[b + 1], nz = TS[b + 2];
  for (let k = 0, e = b + 4; k < 9; k += 3, e += 4) {
    const j = p + ((k + 3) % 9), ax = TP[p + k], ay = TP[p + k + 1], az = TP[p + k + 2], dx = TP[j] - ax, dy = TP[j + 1] - ay, dz = TP[j + 2] - az;
    const x = ny * dz - nz * dy, y = nz * dx - nx * dz, z = nx * dy - ny * dx, l = 1 / Math.sqrt(x * x + y * y + z * z);
    TS[e] = x * l; TS[e + 1] = y * l; TS[e + 2] = z * l; TS[e + 3] = -(x * ax + y * ay + z * az) * l;
  }
}

function takes(i, q, t, d, way, on) {
  const was = RI[i]; D[i] = d; RI[i] = ~t; RW[i] = way; SG[i] = on;
  if (was >= 0) { Q[tail] = q; if (++tail === Q.length) tail = 0; }
}

function ties(i, x, y, z, on) {
  if (RI[i] === 0) return false;
  let s = SG[i]; if (s === Infinity || s === -Infinity) s = overs(i, RI[i] < 0 ? ~RI[i] : RI[i], x, y, z);
  const a = on < 0 ? -on : on, b = s < 0 ? -s : s; if (!(a > b + EPS || (a > b - EPS && on < 0 && s >= 0))) return false;
  if (on < 0 === s < 0) { SG[i] = on; return false; }
  return true;
}

function overs(i, t, x, y, z) { const b = 16 * t; if (TS[b] !== TS[b]) lifts(t); const v = Math.abs(TS[b] * x + TS[b + 1] * y + TS[b + 2] * z + TS[b + 3]); return (SG[i] = SG[i] < 0 ? -v : v); }
function sides(i, x, y, z, t, on) { RI[i] = RI[i] < 0 ? ~t : t; SG[i] = on; if (RW[i] < 0) { nearest(TP, 9 * t, x, y, z); RW[i] = wayOf(NQ[0] - x, NQ[1] - y, NQ[2] - z); } }
const byte = (v) => ((v * STEP + 128.5) | 0) & 255, wayOf = (x, y, z) => byte(x) | (byte(y) << 8) | (byte(z) << 16);



function lays(t) {
  const o = 9 * t, b = 16 * t, sheet = MX[t], fx = Math.abs(TS[b]), fy = Math.abs(TS[b + 1]), fz = Math.abs(TS[b + 2]);
  
  const a = fx >= fy && fx >= fz ? 0 : fy >= fz ? 1 : 2, u = (a + 1) % 3, v = (a + 2) % 3, su = DS[u], sv = DS[v], sa = DS[a], nu = TS[b + u], nv = TS[b + v], na = TS[b + a];
  for (let k = 0; k < 9; k += 3) { SC[k] = TP[o + k + u]; SC[k + 1] = TP[o + k + v]; SC[k + 2] = TP[o + k + a]; }
  const au = SC[0], av = SC[1], aa = SC[2], bu = SC[3], bv = SC[4], cu = SC[6], cv = SC[7];
  const iu0 = Math.max(C0[u], Math.ceil(Math.min(au, bu, cu) - NEAR)), iu1 = Math.min(C1[u], Math.floor(Math.max(au, bu, cu) + NEAR)), iv0 = Math.max(C0[v], Math.ceil(Math.min(av, bv, cv) - NEAR)), iv1 = Math.min(C1[v], Math.floor(Math.max(av, bv, cv) + NEAR)), n0 = C0[a], n1 = C1[a];
  const fa = Math.abs(na), span = NEAR / fa, pu = -nu / na, pv = -nv / na, base = aa - pu * au - pv * av;
  
  
  for (let k = 0, e = b + 4; k < 3; k++, e += 4) { const ea = TS[e + a]; H[k] = TS[e + 3] + ea * base; H[3 + k] = TS[e + u] + pu * ea; H[6 + k] = TS[e + v] + pv * ea; H[9 + k] = ea; H[12 + k] = -NEAR - span * Math.abs(ea); }
  for (let iv = iv0; iv <= iv1; iv++) for (let iu = iu0; iu <= iu1; iu++) {
    const a0 = base + pu * iu + pv * iv, h1 = H[0] + H[3] * iu + H[6] * iv, h2 = H[1] + H[4] * iu + H[7] * iv, h3 = H[2] + H[5] * iu + H[8] * iv;
    if (h1 < H[12] || h2 < H[13] || h3 < H[14]) continue;
    for (let ia = Math.max(n0, Math.ceil(a0 - span)), i1 = Math.min(n1, Math.floor(a0 + span)); ia <= i1; ia++) {
      const i = iu * su + iv * sv + ia * sa, was = D[i], up = ia - a0, dist = up * na, off = Math.abs(dist), on = sheet ? off : dist;
      const most = was + TIE; if (off > most) continue;
      const g1 = h1 + up * H[9], g2 = h2 + up * H[10], g3 = h3 + up * H[11];
      if (g1 >= 0 && g2 >= 0 && g3 >= 0) { if (off < was - EPS) takes(i, iu * ST[u] + iv * ST[v] + ia * ST[a], t, off, (byte(-dist * nu) << (8 * u)) | (byte(-dist * nv) << (8 * v)) | (byte(-dist * na) << (8 * a)), on); else turned(i, iu, iv, ia, a, t, on); continue; }
      const g = Math.min(g1, g2, g3); if (off * off + g * g > most * most) continue;
      nearest(SC, 0, iu, iv, ia); const d = Math.sqrt(NQ[3]);
      if (!(d < was - EPS)) { if (d <= most) turned(i, iu, iv, ia, a, t, on); continue; }
      takes(i, iu * ST[u] + iv * ST[v] + ia * ST[a], t, d, (byte(NQ[0] - iu) << (8 * u)) | (byte(NQ[1] - iv) << (8 * v)) | (byte(NQ[2] - ia) << (8 * a)), on);
    }
  }
}
function turned(i, iu, iv, ia, a, t, on) { const x = a === 0 ? ia : a === 1 ? iv : iu, y = a === 1 ? ia : a === 2 ? iv : iu, z = a === 2 ? ia : a === 0 ? iv : iu; if (ties(i, x, y, z, on)) sides(i, x, y, z, t, on); }


function spreads() {
  const D_ = D, RI_ = RI, RW_ = RW, SG_ = SG, Q_ = Q, TS_ = TS, TP_ = TP, long = Q.length, gx = GN[0], gy = GN[1], gz = GN[2], gxy = gx * gy;
  let h = head, e = tail;
  while (h !== e) {
    const q = Q_[h]; if (++h === long) h = 0;
    const x = q & XM, y = (q >> SH) & XM, z = q >> (2 * SH), i = x + gx * y + gxy * z, t = ~RI_[i], near = D_[i] - 1, b = 16 * t;
    RI_[i] = t; if (TS_[b + 4] !== TS_[b + 4]) edges(t);
    const sheet = MX[t];
    const nx = TS_[b], ny = TS_[b + 1], nz = TS_[b + 2], on = nx * x + ny * y + nz * z + TS_[b + 3], e1 = TS_[b + 4] * x + TS_[b + 5] * y + TS_[b + 6] * z + TS_[b + 7], e2 = TS_[b + 8] * x + TS_[b + 9] * y + TS_[b + 10] * z + TS_[b + 11], e3 = TS_[b + 12] * x + TS_[b + 13] * y + TS_[b + 14] * z + TS_[b + 15];
    for (let a = 0; a < 3; a++) for (let s = 1, c = a === 0 ? x : a === 1 ? y : z, to = (a === 0 ? gx : a === 1 ? gy : gz) - 1, by = a === 0 ? 1 : a === 1 ? gx : gxy; s >= -1; s -= 2) {
      if (c === (s < 0 ? 0 : to)) continue;
      const j = i + s * by, had = RI_[j]; if ((had ^ (had >> 31)) === t) continue;
      const was = D_[j]; if (was <= near) continue;
      const dist = on + s * TS_[b + a], far = Math.abs(dist), off = sheet ? far : dist; if (far >= REACH || far > was + TIE) continue;
      const g1 = e1 + s * TS_[b + 4 + a], g2 = e2 + s * TS_[b + 8 + a], g3 = e3 + s * TS_[b + 12 + a], jx = a === 0 ? x + s : x, jy = a === 1 ? y + s : y, jz = a === 2 ? z + s : z;
      let d = far, wx = 0, wy = 0, wz = 0;
      const g = Math.min(g1, g2, g3);
      if (g >= 0) { if (!(far < was - EPS)) { if (ties(j, jx, jy, jz, off)) sides(j, jx, jy, jz, t, off); continue; } wx = -dist * nx; wy = -dist * ny; wz = -dist * nz; }
      else {
        const most = Math.min(was, REACH) + TIE; if (far * far + g * g > most * most) continue;
        nearest(TP_, 9 * t, jx, jy, jz);
        d = Math.sqrt(NQ[3]); if (!(d < REACH)) continue;
        if (d >= was - EPS) { if (d <= was + TIE && ties(j, jx, jy, jz, off)) sides(j, jx, jy, jz, t, off); continue; }
        wx = NQ[0] - jx; wy = NQ[1] - jy; wz = NQ[2] - jz;
      }
      D_[j] = d; RI_[j] = ~t; RW_[j] = wayOf(wx, wy, wz); SG_[j] = off;
      if (had >= 0) { Q_[e] = q + s * ST[a]; if (++e === long) e = 0; }
    }
  }
  head = tail = e;
}

function seeds() {
  const gx = GN[0], gxy = DS[2];
  for (let z = C0[2]; z <= C1[2]; z++) for (let y = C0[1]; y <= C1[1]; y++) for (let x = C0[0], i = x + gx * y + gxy * z; x <= C1[0]; x++, i++) {
    if (RW[i] === -1) continue;
    if (x > 0) seed(i - 1, x - 1, y, z); if (x < GN[0] - 1) seed(i + 1, x + 1, y, z); if (y > 0) seed(i - gx, x, y - 1, z); if (y < GN[1] - 1) seed(i + gx, x, y + 1, z); if (z > 0) seed(i - gxy, x, y, z - 1); if (z < GN[2] - 1) seed(i + gxy, x, y, z + 1);
  }
}
function seed(j, x, y, z) { if (RW[j] !== -1 || RI[j] <= 0) return; RI[j] = ~RI[j]; Q[tail] = x | (y << SH) | (z << (2 * SH)); if (++tail === Q.length) tail = 0; }


function laysIn(s) {
  const m = meshes.get(PI[PER * s + MESH]); if (m === undefined) return;
  const V = m.v, count = m.n; slotIn = s; mirrored = turns(s, J);
  for (let k = 0, r = 0, R = m.runs; k < count; r += 6) {
    const e = Math.min(count, k + RUN), cx = (R[r] + R[r + 3]) / 2, cy = (R[r + 1] + R[r + 4]) / 2, cz = (R[r + 2] + R[r + 5]) / 2, wx = R[r + 3] - cx, wy = R[r + 4] - cy, wz = R[r + 5] - cz; let near = true;
    for (let a = 0; a < 9 && near; a += 3) { const g = J[a] * cx + J[a + 1] * cy + J[a + 2] * cz + J[9 + a / 3], h = Math.abs(J[a]) * wx + Math.abs(J[a + 1]) * wy + Math.abs(J[a + 2]) * wz + NEAR; near = g + h >= C0[a / 3] && g - h <= C1[a / 3]; }
    if (near) for (; k < e; k++) { triIn = k; meets(9 * k, V); }
    k = e;
  }
}


const GB = [0, 0, 0, 0, 0, 0];
function round_(l, b, m, most) {
  GC = CELL[l]; for (let a = 0; a < 3; a++) { GB[a] = Math.max(most[a] - M, b[a] - m); GB[3 + a] = Math.min(most[3 + a] + M, b[3 + a] + m); BX[a] = (GB[a] - NEAR) * GC; BX[3 + a] = (GB[3 + a] + NEAR) * GC; }
}
function fits() {
  for (let a = 0; a < 3; a++) {
    let lo = Infinity, hi = -Infinity;
    for (const s of near_) { const u = Math.ceil(PB[6 * s + a] / GC - REACH), v = Math.floor(PB[6 * s + 3 + a] / GC + REACH); if (u < lo) lo = u; if (v > hi) hi = v; }
    if (lo > GB[a]) GB[a] = lo; if (hi < GB[3 + a]) GB[3 + a] = hi; if (!(GB[a] <= GB[3 + a])) return false;
  }
  return true;
}
const whole = () => { for (let a = 0; a < 3; a++) { C0[a] = 0; C1[a] = GN[a] - 1; } };
function begins(way) {
  if (restTimer !== 0) { clearTimeout(restTimer); restTimer = 0; }
  for (let a = 0; a < 3; a++) { GO[a] = GB[a]; GN[a] = GB[3 + a] - GB[a] + 1; } DS[1] = GN[0]; DS[2] = GN[0] * GN[1];
  const n = DS[2] * GN[2], fresh = n > gridCap;
  if (fresh) {
    frees(D, SG, RI, RW, Q); gridCap = 0; D = SG = RI = RW = Q = null;
    D = new Float32Array(n); SG = new Float32Array(n); RI = new Int32Array(n); RW = new Int32Array(n); Q = new Int32Array(n + 1); gridCap = n;
  }
  D.fill(FAR, 0, n); SG.fill(NaN, 0, n); if (!fresh) RI.fill(0, 0, n); if (!fresh || way !== 0) RW.fill(way, 0, n);
  whole();
  if (triCap === 0) {
    const long = 4096;
    TP = new Float32Array(9 * long); TS = new Float32Array(16 * long); TL = new Int32Array(long); TI = new Int32Array(long); TO = new Int32Array(long); MK = new Int32Array(long); MX = new Int32Array(long); triCap = long;
  }
  tris = 1; head = tail = 0;
}
function ends() {
  if (restTimer !== 0) { clearTimeout(restTimer); restTimer = 0; }
  frees(D, SG, RI, RW, Q, TP, TS, TL, TI, TO, MK, MX);
  D = SG = RI = RW = Q = TP = TS = TL = TI = TO = MK = MX = null; gridCap = triCap = 0;
}

function rests() { if ((gridCap !== 0 || triCap !== 0) && restTimer === 0 && typeof setTimeout === "function") restTimer = setTimeout(ends, 1000); }

const order = (a, b) => { for (let x = 6 * a, y = 6 * b, k = 0; k < 6; k++) { const d = PB[x + k] - PB[y + k]; if (d !== 0) return d; } return 0; };




function evens() { for (let pass = 0, last = 0; pass < 2 && last >= 0; pass++) { last = onward(); if (last >= 0) last = backward(last); } }
function onward() {
  const S = SG, [gx, gy, gz] = GN, gxy = gx * gy; let last = -1;
  for (let z = 0, i = 0; z < gz; z++) for (let y = 0; y < gy; y++) for (let e = i + gx, v = NaN; i < e; i++) {
    const s = S[i]; if (s === s) { v = s; continue; }
    if (v !== v) { if (y > 0) v = S[i - gx]; if (v !== v && z > 0) v = S[i - gxy]; if (v !== v) { last = i; continue; } }
    S[i] = v < 0 ? -1 : 1;
  }
  return last;
}
function backward(from) {
  const S = SG, [gx, gy, gz] = GN, gxy = gx * gy; let last = -1, zl = (from / gxy) | 0;
  for (let z = zl, i = gxy * (zl + 1) - 1; z >= 0; z--) for (let y = gy - 1; y >= 0; y--) for (let e = i - gx, v = NaN; i > e; i--) {
    const s = S[i]; if (s === s) { v = s; continue; }
    if (v !== v) { if (y < gy - 1) v = S[i + gx]; if (v !== v && z < gz - 1) v = S[i + gxy]; if (v !== v) { if (last < 0) last = i; continue; } }
    S[i] = v < 0 ? -1 : 1;
  }
  return last;
}


const wordOf = (d, way, back) => { let g = back ? 128 - ((d * LONG + 0.5) | 0) : 128 + ((d * LONG + 0.5) | 0); if (g < 1) g = 1; else if (g > 255) g = 255; return ((d <= WAY ? way : 0x808080) | (g << 24)) >>> 0; };
const near1 = (v, n) => (v < 0 ? 0 : v < n ? v : n - 1);

const behindAt = (x, y, z) => SG[near1(x, GN[0]) + DS[1] * near1(y, GN[1]) + DS[2] * near1(z, GN[2])] < 0;

const WD = new Uint32Array(S3);
let least = REACH, kind = EARTH;
function wordsOf(x0, y0, z0) {
  let at = -1; least = REACH; WD.fill(0);
  for (let z = Math.max(0, -z0), ze = Math.min(B, GN[2] - 1 - z0), xb = Math.max(0, -x0), xe = Math.min(B, GN[0] - 1 - x0); z <= ze; z++) for (let y = Math.max(0, -y0), ye = Math.min(B, GN[1] - 1 - y0); y <= ye; y++) for (let x = xb, i = x0 + x + DS[1] * (y0 + y) + DS[2] * (z0 + z), o = x + SIDE * y + S2 * z; x <= xe; x++, i++, o++) {
    if (RI[i] === 0) continue;
    const d = D[i]; if (d < least) { least = d; at = i; } if (RW[i] < 0) stood(i, x0 + x, y0 + y, z0 + z);
    WD[o] = wordOf(d, RW[i], SG[i] < 0);
  }
  if (at < 0) return null;
  kind = PI[PER * TL[RI[at]] + KIND];
  for (let z = 0, o = 0; z < SIDE; z++) for (let y = 0; y < SIDE; y++) for (let x = 0; x < SIDE; x++, o++) if (WD[o] === 0) WD[o] = behindAt(x0 + x, y0 + y, z0 + z) ? ROCK : AIR;
  return WD.slice();
}

function stood(i, x, y, z) { const t = RI[i]; overs(i, t, x, y, z); nearest(TP, 9 * t, x, y, z); RW[i] = wayOf(NQ[0] - x, NQ[1] - y, NQ[2] - z); }

let marks = 0;
function stateOf(x0, y0, z0) {
  const R = new Uint16Array(S3), E = new Uint16Array(S3).fill(NONE), mark = ++marks; SL.length = PL.length = 0;
  for (let o = 0; o < S3; o++) if (WD[o] === ROCK) R[o] = BACK;
  for (let z = Math.max(0, -z0), ze = Math.min(B, GN[2] - 1 - z0), xb = Math.max(0, -x0), xe = Math.min(B, GN[0] - 1 - x0); z <= ze; z++) for (let y = Math.max(0, -y0), ye = Math.min(B, GN[1] - 1 - y0); y <= ye; y++) for (let x = xb, i = x0 + x + DS[1] * (y0 + y) + DS[2] * (z0 + z), o = x + SIDE * y + S2 * z; x <= xe; x++, i++, o++) {
    const t = RI[i]; if (t === 0) continue;
    if (MK[t] !== mark) { MK[t] = mark; MX[t] = lists(TL[t], PI[PER * TL[t] + BORN], TI[t], mark); }
    R[o] = MX[t] | (SG[i] < 0 ? BACK : 0); E[o] = (D[i] * FINE + 0.5) | 0;
  }
  return { R, E, S: Int32Array.from(SL), P: Int32Array.from(PL), A: null };
}

const SL = [], PL = [];
function lists(s, n, tri, mark) { const p = PER * s; if (PI[p + NOTE] !== mark) { PI[p + NOTE] = mark; PI[p + PUT] = SL.length; SL.push(s, n); } PL.push(PI[p + PUT], tri); return PL.length / 2; }
const gone = (S, q) => PI[PER * S[q] + BORN] !== S[q + 1];





const ALONE = 1, WHOLE = 2, LACKS = 3, HELD = 1, LAND = 2, SOME = 4, DEEP = 8, ROCKS = new Uint32Array(S3).fill(ROCK);
let works_ = 0;
function works(job, l, space, x0, y0, z0, x1, y1, z1, mask, one) {
  const S = spaceOf(space), held = mask === undefined ? null : (S.held ??= CELL.map(() => new Map()))[l], rs = [], pages = new Uint8Array((x1 - x0 + 1) * (y1 - y0 + 1) * (z1 - z0 + 1)), boxes = [], news = [], c = CELL[l], J0 = [x0 * B, y0 * B, z0 * B, (x1 + 1) * B, (y1 + 1) * B, (z1 + 1) * B];
  let fresh = null; works_++;
  for (let Z = z0, k = 0; Z <= z1; Z++) for (let Y = y0; Y <= y1; Y++) for (let X = x0; X <= x1; X++, k++) {
    const g = held === null ? null : regionOf(held, Math.floor(X / RB), Math.floor(Y / RB), Math.floor(Z / RB)), i = placeOf(X, Y, Z), is = g === null ? 0 : g.is[i], how = held === null || mask[k] === 1 ? WHOLE : is === 0 ? LACKS : ALONE, st = how === ALONE && (is & SOME) !== 0 ? g.of[i] : null;
    rs.push({ X, Y, Z, g, i, is, how, st, A: st !== null ? st.A : how === ALONE && (is & DEEP) !== 0 ? ROCKS : null, on: null, cw: null, words: null, least: 0, kind: EARTH });
    if (how === WHOLE) fresh = wider(fresh, X, Y, Z);
  }
  
  if (fresh !== null) {
    const all = [fresh[0] * B, fresh[1] * B, fresh[2] * B, (fresh[3] + 1) * B, (fresh[4] + 1) * B, (fresh[5] + 1) * B, 1]; joins(boxes, all.slice()); round_(l, all, M, all); near_.length = 0; NL = 1 << l; finds(S, 1);
    const any = fits(); if (any) { begins(0); for (const s of near_.sort(order)) laysIn(s); spreads(); evens(); }
    for (const r of rs) if (r.how === WHOLE) { const x = r.X * B - GO[0], y = r.Y * B - GO[1], z = r.Z * B - GO[2]; r.A = any ? wordsOf(x, y, z) ?? (behindAt(x + B / 2, y + B / 2, z + B / 2) ? ROCKS : null) : null; }
  }
  
  if (held !== null) {
    for (const r of rs) if (r.st !== null) { const b = lost(r); if (b !== null) joins(boxes, b); }
    const w = RB * B, zx = Math.floor((J0[5] + M) / w), yx = Math.floor((J0[4] + M) / w), xx = Math.floor((J0[3] + M) / w);
    for (let Z = Math.floor((J0[2] - M) / w); Z <= zx; Z++) for (let Y = Math.floor((J0[1] - M) / w); Y <= yx; Y++) for (let X = Math.floor((J0[0] - M) / w); X <= xx; X++) {
      const g = held.get(keyOf(X, Y, Z)); if (g === undefined || g.owes === null) continue;
      for (let k = 0; k < g.owes.length; k += 2) {
        const s = g.owes[k], p = PER * s, b = 6 * s; if (PI[p + BORN] !== g.owes[k + 1] || PI[p + SEEN] === works_ || ((PI[p + FORM] >> l) & 1) === 0) continue;
        const o = [0, 0, 0, 0, 0, 0, 0]; let in_ = true; PI[p + SEEN] = works_; news.push(s);
        for (let a = 0; a < 3; a++) { o[a] = Math.max(J0[a] - M, Math.ceil(PB[b + a] / c - REACH)); o[3 + a] = Math.min(J0[3 + a] + M, Math.floor(PB[b + 3 + a] / c + REACH)); if (o[a] > J0[3 + a] || o[3 + a] < J0[a] || o[a] > o[3 + a]) in_ = false; }
        if (in_) joins(boxes, o);
      }
    }
  }
  for (const b of boxes) lies(b, l, S, held, rs, news, boxes, J0);
  if (held !== null) for (let Z = Math.floor(z0 / RB); Z <= Math.floor(z1 / RB); Z++) for (let Y = Math.floor(y0 / RB); Y <= Math.floor(y1 / RB); Y++) for (let X = Math.floor(x0 / RB); X <= Math.floor(x1 / RB); X++) paid(held.get(keyOf(X, Y, Z)), l, x0, y0, z0, x1, y1, z1);
  homes(job, l, rs, pages, one);
  rests();
}
const placeOf = (X, Y, Z) => (X & (RB - 1)) + RB * ((Y & (RB - 1)) + RB * (Z & (RB - 1))), wider = (b, X, Y, Z) => (b === null ? [X, Y, Z, X, Y, Z] : [Math.min(b[0], X), Math.min(b[1], Y), Math.min(b[2], Z), Math.max(b[3], X), Math.max(b[4], Y), Math.max(b[5], Z)]);

function joins(boxes, b) {
  for (let k = 0; k < boxes.length; k++) {
    const o = boxes[k]; if (o[0] > b[3] || o[3] < b[0] || o[1] > b[4] || o[4] < b[1] || o[2] > b[5] || o[5] < b[2]) continue;
    for (let a = 0; a < 3; a++) { b[a] = Math.min(b[a], o[a]); b[3 + a] = Math.max(b[3 + a], o[3 + a]); } b[6] |= o[6];
    boxes[k] = boxes[boxes.length - 1]; boxes.pop(); k = -1;
  }
  boxes.push(b);
}

function lost(r) {
  const { R, S, P } = r.st; let any = false; for (let q = 0; q < S.length && !any; q += 2) any = gone(S, q); if (!any) return null;
  let a0 = SIDE, b0 = SIDE, c0 = SIDE, a1 = -1, b1 = -1, c1 = -1;
  for (let z = 0, o = 0; z < SIDE; z++) for (let y = 0; y < SIDE; y++) for (let x = 0; x < SIDE; x++, o++) { const t = R[o] & (BACK - 1); if (t === 0 || !gone(S, P[2 * t - 2])) continue; if (x < a0) a0 = x; if (x > a1) a1 = x; if (y < b0) b0 = y; if (y > b1) b1 = y; if (z < c0) c0 = z; if (z > c1) c1 = z; }
  return a1 < 0 ? null : [r.X * B + a0, r.Y * B + b0, r.Z * B + c0, r.X * B + a1, r.Y * B + b1, r.Z * B + c1, 1];
}

function paid(g, l, x0, y0, z0, x1, y1, z1) {
  if (g === undefined || g.owes === null) return;
  const c = B * CELL[l], e = REACH * CELL[l], ox = g.x * RB, oy = g.y * RB, oz = g.z * RB, left = [];
  for (let k = 0; k < g.owes.length; k += 2) {
    const s = g.owes[k], b = 6 * s; if (PI[PER * s + BORN] !== g.owes[k + 1]) continue;
    const xe = Math.min(ox + RB - 1, Math.floor((PB[b + 3] + e) / c)), ye = Math.min(oy + RB - 1, Math.floor((PB[b + 4] + e) / c)), ze = Math.min(oz + RB - 1, Math.floor((PB[b + 5] + e) / c)); let more = false;
    for (let z = Math.max(oz, Math.floor((PB[b + 2] - e) / c)); z <= ze && !more; z++) for (let y = Math.max(oy, Math.floor((PB[b + 1] - e) / c)); y <= ye && !more; y++) for (let x = Math.max(ox, Math.floor((PB[b] - e) / c)); x <= xe && !more; x++) more = (x < x0 || x > x1 || y < y0 || y > y1 || z < z0 || z > z1) && g.is[placeOf(x, y, z)] !== 0;
    if (more) left.push(s, g.owes[k + 1]);
  }
  g.owes = left.length === 0 ? null : left;
}

const nth = (rs, X, Y, Z) => { const f = rs[0], e = rs[rs.length - 1]; return X - f.X + (e.X - f.X + 1) * (Y - f.Y + (e.Y - f.Y + 1) * (Z - f.Z)); };
function edge(b, held, boxes, rs) {
  if (held === null) return M;
  for (const o of boxes) if (o !== b && o[6] === 1 && o[0] - M <= b[3] && o[3] + M >= b[0] && o[1] - M <= b[4] && o[4] + M >= b[1] && o[2] - M <= b[5] && o[5] + M >= b[2]) return M;
  const f = rs[0], e = rs[rs.length - 1];
  for (let Z = Math.floor((b[2] - M) / B), ze = Math.floor((b[5] + M) / B); Z <= ze; Z++) for (let Y = Math.floor((b[1] - M) / B), ye = Math.floor((b[4] + M) / B); Y <= ye; Y++) for (let X = Math.floor((b[0] - M) / B), xe = Math.floor((b[3] + M) / B); X <= xe; X++) {
    const g = held.get(keyOf(Math.floor(X / RB), Math.floor(Y / RB), Math.floor(Z / RB))), i = placeOf(X, Y, Z), is = g === undefined ? 0 : g.is[i]; if (is === 0) return M;
    if (X >= f.X && X <= e.X && Y >= f.Y && Y <= e.Y && Z >= f.Z && Z <= e.Z) { if (rs[nth(rs, X, Y, Z)].how !== ALONE) return M; continue; }
    if ((is & SOME) === 0) continue;
    const S = g.of[i].S; for (let q = 0; q < S.length; q += 2) if (gone(S, q)) return M;
  }
  return 1;
}

function lies(b, l, S, held, rs, news, boxes, J0) {
  const anew = b[6] === 1; let stands_ = false;
  round_(l, b, anew ? edge(b, held, boxes, rs) : 0, J0); near_.length = 0; NL = 1 << l;
  if (anew) finds(S, 0); else for (const s of news) if (PB[6 * s] <= BX[3] && PB[6 * s + 3] >= BX[0] && PB[6 * s + 1] <= BX[4] && PB[6 * s + 4] >= BX[1] && PB[6 * s + 2] <= BX[5] && PB[6 * s + 5] >= BX[2]) near_.push(s);
  for (const r of rs) if (r.st !== null && r.how !== WHOLE) for (let a = 0; a < 3; a++) { const x = (a === 0 ? r.X : a === 1 ? r.Y : r.Z) * B; if (x > b[3 + a] || x + B < b[a]) break; if (a === 2) stands_ = true; }
  if (stands_ ? !anew && near_.length === 0 : !fits()) return;
  begins(anew ? 0 : -1); for (const r of rs) if (r.how === WHOLE && r.A !== null) walls(r); if (held !== null) holds(rs, held, anew, b);
  const x0 = C0[0], y0 = C0[1], z0 = C0[2], x1 = C1[0], y1 = C1[1], z1 = C1[2]; if (anew && tris > 1) seeds();
  for (const s of near_.sort(order)) { if (PI[PER * s + SEEN] === works_) whole(); else { C0[0] = x0; C0[1] = y0; C0[2] = z0; C1[0] = x1; C1[1] = y1; C1[2] = z1; } laysIn(s); }
  spreads(); evens();
  for (let k = 0; k < rs.length; k++) {
    const r = rs[k], x = r.X * B, y = r.Y * B, z = r.Z * B; if (r.how === LACKS || x > b[3] || x + B < b[0] || y > b[4] || y + B < b[1] || z > b[5] || z + B < b[2]) continue;
    if (r.how !== WHOLE) alters(r, k + 1, b); else if ((r.words = wordsOf(x - GO[0], y - GO[1], z - GO[2])) !== null) { r.least = least; r.kind = kind; if (held !== null) r.st = stateOf(x - GO[0], y - GO[1], z - GO[2]); }
  }
}

function wall(j, w) { const g = (w >>> 24) - 128, d = (Math.abs(g) + 0.5) / LONG; if (RI[j] !== 0 || d >= REACH) return; if (d < D[j]) D[j] = d; SG[j] = g < 0 ? -1 : 1; }
function walls(r) {
  const bx = r.X * B - GO[0], by = r.Y * B - GO[1], bz = r.Z * B - GO[2], ex = Math.min(GN[0] - 1, bx + B), ey = Math.min(GN[1] - 1, by + B), ez = Math.min(GN[2] - 1, bz + B);
  for (let z = Math.max(0, bz); z <= ez; z++) for (let y = Math.max(0, by); y <= ey; y++) for (let x = Math.max(0, bx), j = x + DS[1] * y + DS[2] * z, o = x - bx + SIDE * (y - by + SIDE * (z - bz)); x <= ex; x++, j++, o++) wall(j, r.A[o]);
}


const BM = new Int32Array(S3 + 1), BS = new Int32Array(S3 + 1);
let bricks_ = 0;
function holds(rs, held, anew, b) {
  if (anew) for (let a = 0; a < 3; a++) { C0[a] = GN[a]; C1[a] = -1; }
  const on = [], f = rs[0], u = rs[rs.length - 1], zx = Math.floor((GO[2] + GN[2] - 1) / B), yx = Math.floor((GO[1] + GN[1] - 1) / B), xx = Math.floor((GO[0] + GN[0] - 1) / B);
  for (let Z = Math.ceil(GO[2] / B) - 1; Z <= zx; Z++) for (let Y = Math.ceil(GO[1] / B) - 1; Y <= yx; Y++) for (let X = Math.ceil(GO[0] / B) - 1; X <= xx; X++) {
    const g = held.get(keyOf(Math.floor(X / RB), Math.floor(Y / RB), Math.floor(Z / RB))), i = placeOf(X, Y, Z), no = X >= f.X && X <= u.X && Y >= f.Y && Y <= u.Y && Z >= f.Z && Z <= u.Z ? nth(rs, X, Y, Z) + 1 : 0, is = g === undefined || (no !== 0 && rs[no - 1].how === WHOLE) ? 0 : g.is[i], bx = X * B - GO[0], by = Y * B - GO[1], bz = Z * B - GO[2];
    const ax = Math.max(0, bx), ay = Math.max(0, by), az = Math.max(0, bz), ex = Math.min(GN[0] - 1, bx + B), ey = Math.min(GN[1] - 1, by + B), ez = Math.min(GN[2] - 1, bz + B);
    if ((is & SOME) === 0) {
      if (is === 0) { if (anew && ax < ex && ay < ey && az < ez) lacks(ax, ay, az, ex, ey, ez); continue; }
      for (let z = az; z <= ez; z++) for (let y = ay; y <= ey; y++) for (let x = ax, j = x + DS[1] * y + DS[2] * z; x <= ex; x++, j++) { if (RW[j] === 0) RW[j] = -1; if (SG[j] !== SG[j]) SG[j] = (is & DEEP) !== 0 ? -1 : 1; }
      continue;
    }
    const { R, E, S, P, A } = g.of[i], mark = ++bricks_;
    for (let z = az; z <= ez; z++) for (let y = ay; y <= ey; y++) for (let x = ax, j = x + DS[1] * y + DS[2] * z, o = x - bx + SIDE * (y - by + SIDE * (z - bz)); x <= ex; x++, j++, o++) {
      const k = R[o] & (BACK - 1); if (k === 0) { if (RW[j] === 0) RW[j] = -1; if (RI[j] === 0) { if (A !== null) wall(j, A[o]); if (SG[j] !== SG[j] && (R[o] & BACK) === 0 && (x < b[0] - GO[0] || x > b[3] - GO[0] || y < b[1] - GO[1] || y > b[4] - GO[1] || z < b[2] - GO[2] || z > b[5] - GO[2])) SG[j] = 1; } continue; }
      if (BS[k] !== mark) { const q = P[2 * k - 2]; BS[k] = mark; if (tris === TL.length) grows(); TL[tris] = gone(S, q) ? -1 : S[q]; TI[tris] = P[2 * k - 1]; TO[tris] = (no << 10) | k; TS[16 * tris] = TS[16 * tris + 4] = NaN; BM[k] = tris++; }
      const t = BM[k];
      if (TL[t] < 0) { RW[j] = -3; RI[j] = 0; D[j] = FAR; SG[j] = NaN; if (A !== null) wall(j, A[o]); if (anew) lacks(x, y, z, x, y, z); }
      else if (RW[j] !== -3) { const d = E[o] / FINE; RW[j] = -1; if (RI[j] !== 0 && d >= D[j]) continue; RI[j] = t; D[j] = d; SG[j] = (R[o] & BACK) !== 0 ? -Infinity : Infinity; if (PI[PER * TL[t] + SEEN] === works_) on.push(x, y, z); }
    }
  }
  for (let k = 0; k < on.length; k += 3) seed(on[k] + DS[1] * on[k + 1] + DS[2] * on[k + 2], on[k], on[k + 1], on[k + 2]);
}
function lacks(x0, y0, z0, x1, y1, z1) { if (x0 < C0[0]) C0[0] = x0; if (y0 < C0[1]) C0[1] = y0; if (z0 < C0[2]) C0[2] = z0; if (x1 > C1[0]) C1[0] = x1; if (y1 > C1[1]) C1[1] = y1; if (z1 > C1[2]) C1[2] = z1; }

const AL = [], MY = new Int32Array(2 * S3 + 1);
function alters(r, no, b) {
  const bx = r.X * B - GO[0], by = r.Y * B - GO[1], bz = r.Z * B - GO[2], ax = Math.max(0, bx, b[0] - GO[0]), ay = Math.max(0, by, b[1] - GO[1]), az = Math.max(0, bz, b[2] - GO[2]), ex = Math.min(GN[0] - 1, bx + B, b[3] - GO[0]), ey = Math.min(GN[1] - 1, by + B, b[4] - GO[1]), ez = Math.min(GN[2] - 1, bz + B, b[5] - GO[2]);
  let st = r.st, mark = 0, some = st !== null, other = false;
  for (let z = az; z <= ez && !some; z++) for (let y = ay; y <= ey && !some; y++) for (let x = ax, j = x + DS[1] * y + DS[2] * z; x <= ex && !some; x++, j++) some = RI[j] !== 0;
  if (!some) return;
  if (st === null) st = { R: new Uint16Array(S3), E: new Uint16Array(S3).fill(NONE), S: null, P: null, A: r.A };
  const { R, E, S, P } = st, had = P === null ? 0 : P.length / 2;
  for (let z = az; z <= ez; z++) for (let y = ay; y <= ey; y++) for (let x = ax, j = x + DS[1] * y + DS[2] * z, o = x - bx + SIDE * (y - by + SIDE * (z - bz)); x <= ex; x++, j++, o++) {
    const t = RI[j], was = R[o], k = was & (BACK - 1), back = SG[j] < 0;
    if (t === 0 && k === 0) { if (back === ((was & BACK) !== 0)) continue; }
    
    else if (RW[j] === -1 && t !== 0) { if (k !== 0 && (TO[t] === ((no << 10) | k) || (S[P[2 * k - 2]] === TL[t] && P[2 * k - 1] === TI[t]))) continue; stood(j, x, y, z); }
    if (!other) { other = true; mark = ++marks; AL.length = 0; if (r.on === null) { r.on = new Uint8Array(S3); r.cw = new Uint32Array(S3); } }
    r.on[o] = 1;
    if (t === 0) { R[o] = back ? BACK : 0; E[o] = NONE; r.cw[o] = back ? ROCK : AIR; continue; }
    if (MK[t] !== mark) { MK[t] = mark; if (TO[t] >> 10 === no) MX[t] = TO[t] & 1023; else { AL.push(TL[t], TI[t]); MX[t] = had + AL.length / 2; } }
    R[o] = MX[t] | (back ? BACK : 0); E[o] = (D[j] * FINE + 0.5) | 0; r.cw[o] = wordOf(D[j], RW[j], back);
  }
  if (!other) return;
  r.st = st; let anew = P === null || had + AL.length / 2 > S3; for (let q = 0; S !== null && q < S.length && !anew; q += 2) anew = gone(S, q);
  SL.length = PL.length = 0; mark = ++marks;
  if (!anew) {
    if (AL.length === 0) return;
    for (let q = 0; q < S.length; q++) SL.push(S[q]);
    for (let e = 0; e < AL.length; e += 2) { let q = 0; while (q < SL.length && SL[q] !== AL[e]) q += 2; if (q === SL.length) SL.push(AL[e], PI[PER * AL[e] + BORN]); PL.push(q, AL[e + 1]); }
    st.P = new Int32Array(P.length + PL.length); st.P.set(P); st.P.set(PL, P.length); st.S = Int32Array.from(SL); return;
  }
  
  MY.fill(0, 0, had + AL.length / 2 + 1);
  for (let o = 0; o < S3; o++) {
    const t = R[o] & (BACK - 1); if (t === 0) continue;
    if (MY[t] === 0) { const a = t <= had, e = 2 * (a ? t : t - had) - 2, s = a ? S[P[e]] : AL[e]; MY[t] = lists(s, a ? S[P[e] + 1] : PI[PER * s + BORN], a ? P[e + 1] : AL[e + 1], mark); }
    R[o] = MY[t] | (R[o] & BACK);
  }
  if (PL.length !== 0) { st.S = Int32Array.from(SL); st.P = Int32Array.from(PL); } else r.st = null;
}

function homes(job, l, rs, pages, one) {
  const kinds = [], whole_ = [], some_ = []; let long = 0;
  for (let k = 0; k < rs.length; k++) {
    const r = rs[k], { g, i, st, is, how, A } = r;
    if (how === LACKS) { pages[k] = 4; continue; }
    if (how === ALONE && r.on === null) continue;
    const land = how === ALONE ? (is & LAND) !== 0 : A !== null && A !== ROCKS, some = how === WHOLE ? r.words !== null : st !== null;
    if (g !== null) { g.is[i] = HELD | (land ? LAND : 0) | (some ? SOME : 0) | (A === ROCKS ? DEEP : 0); if (st !== null) { st.A = A; (g.of ??= new Array(RB * RB * RB).fill(null))[i] = st; } else if (g.of !== null) g.of[i] = null; }
    if (!land && !some) { pages[k] = how === ALONE && (is & SOME) === 0 ? 0 : 1; continue; }
    kinds.push(kindOf(r, A));
    if (how === ALONE && (is & (LAND | SOME)) !== 0) { pages[k] = (is & SOME) === 0 ? 5 : 3; some_.push(r); long++; for (let o = 0; o < S3; o++) long += 2 * r.on[o]; continue; }
    const W = how === WHOLE ? r.words : r.cw; pages[k] = 2;
    if (how === ALONE) for (let o = 0; o < S3; o++) if (r.on[o] === 0) W[o] = AIR;
    whole_.push(W === null ? A : A === null ? W : A.map((a, o) => nearer(a, W[o])));
  }
  if (job === 0) return;
  if (one > 1 && !kinds.length && !pages.some((p) => p !== pages[0])) return postMessage(8 * job + pages[0]);
  const a = 6 + pages.length, b = a + S3 * whole_.length, c = b + kinds.length, U = new Uint32Array(c + long); let p = c; U.set([4, job, 6, a, b, c]); U.set(pages, 6); U.set(kinds, b);
  for (let k = 0; k < whole_.length; k++) U.set(whole_[k], a + S3 * k);
  for (const { on, cw, A } of some_) { const at = p++; for (let o = 0; o < S3; o++) if (on[o] === 1) { U[p] = o; U[p + 1] = A === null ? cw[o] : nearer(A[o], cw[o]); p += 2; } U[at] = (p - at - 1) / 2; }
  if (one) postMessage(U, [U.buffer]); else postMessage([4, job, pages, U.slice(a, b), Uint8Array.from(kinds), U.slice(c)]);
}

function kindOf(r, A) {
  const st = r.st; let far = r.least, of = r.kind;
  if (r.how !== WHOLE || r.words === null) {
    let most = NONE, at = -1; if (st !== null) for (let o = 0; o < S3; o++) if (st.E[o] < most) { most = st.E[o]; at = o; }
    if (at < 0) return EARTH; far = most / FINE; of = PI[PER * st.S[st.P[2 * (st.R[at] & (BACK - 1)) - 2]] + KIND];
  }
  if (A !== null) for (let o = 0; o < S3; o++) if (Math.abs((A[o] >>> 24) - 128) < far * LONG) return EARTH;
  return of;
}



let GV, gv = 0;
function gathers(m) {
  const id = m[1], movers = m[9], least = m[10], S = spaceOf(m[2]); NL = 255; GV = new Float32Array(9 * 4096); gv = 0;
  for (let k = 0; k < 6; k++) BX[k] = m[3 + k]; near_.length = 0; finds(S, 0); finds(S, 1);
  for (const s of near_.sort(byNumber)) { const b = 6 * s, i = PER * s; if (!(PI[i + KIND] === EARTH && PI[i + OWN] === 1) && Math.max(PB[b + 3] - PB[b], PB[b + 4] - PB[b + 1], PB[b + 5] - PB[b + 2]) >= least) gathered(s, null, 0, m); }
  BX.fill(-Infinity, 0, 3).fill(Infinity, 3);
  for (let o = 0; o < movers.length; o += 13) { near_.length = 0; finds(spaceOf(movers[o]), 0); for (const s of near_.sort(byNumber)) gathered(s, movers, o + 1, m); }
  const out = new Float32Array(moved(GV.buffer, 4 * gv)); postMessage([7, id, out], [out.buffer]);
}
const GA = new Float64Array(12), byNumber = (a, b) => a - b;
function gathered(s, T, o, m) {
  const mesh = meshes.get(PI[PER * s + MESH]); if (mesh === undefined) return;
  const p = 12 * s;
  if (T === null) for (let k = 0; k < 12; k++) GA[k] = PA[p + k];
  else composed(GA, T, o, PA, p, PA, p + 9);
  const V = mesh.v;
  for (let t = 0, e = 9 * mesh.n; t < e; t += 9) {
    placed(t, V, false, GA, PT);
    if (!spans(0, m[3], m[6]) || !spans(1, m[4], m[7]) || !spans(2, m[5], m[8])) continue;
    if (gv + 9 > GV.length) GV = new Float32Array(moved(GV.buffer, 2 * GV.byteLength));
    for (let k = 0; k < 9; k++) GV[gv++] = PT[k] - m[3 + k % 3];
  }
}






function copied(m) {
  const mesh = meshes.get(m[1]), all = []; if (mesh === undefined) return;
  (mesh.subs ??= []).push([m[2], m[3]]); for (let s = mesh.first; s !== 0; s = PI[PER * (s - 1) + MORE]) all.push(s - 1);
  for (const s of all.sort(byNumber)) { const list = tops.get((rowIn = PI[PER * s + ROW])); if (list !== undefined) under(s, m[2], m[3], list); }
  const sub = meshes.get(m[2]);
  if (sub) {
    (sub.parents ??= new Map()).set(m[3], m[1]);
    includeCopies(m[1], sub, m[3]);
  }
}


const extent = new Float64Array(6);
function includeCopies(n, sub, places) {
  const m = meshes.get(n);
  if (m.land) { postMessage([6, n]); return; }
  const box = m.whole ??= m.lo.slice();
  for (let p = 0; p < places.length; p += COPY) {
    placeBox(extent, 0, sub.whole ?? sub.lo, places, p, 1, 3);
    for (let i = 0; i < 3; i++) {
      box[i] = Math.min(box[i], extent[i]);
      box[3 + i] = Math.max(box[3 + i], extent[3 + i]);
    }
  }
  postMessage([6, n, box]);
  if (m.parents) for (const [copies, parent] of m.parents) includeCopies(parent, m, copies);
}

function forgets(space, l, x, y, z, x0, y0, z0, x1, y1, z1) {
  const R = spaces.get(space)?.held?.[l], k = keyOf(x, y, z), g = R?.get(k); if (g === undefined) return;
  if (x0 > x1) { R.delete(k); return; }
  for (let c = 0, i = 0; c < RB; c++) for (let b = 0; b < RB; b++) for (let a = 0; a < RB; a++, i++) if (a < x0 || a > x1 || b < y0 || b > y1 || c < z0 || c > z1) { g.is[i] = 0; if (g.of !== null) g.of[i] = null; }
}


postMessage([8]);

onmessage = (e) => { try { does(e.data); } catch (x) { ends(); const [k, id, l, space, x0, y0, z0, x1, y1, z1] = e.data; if (k === 4) { for (const g of spaces.get(space)?.held?.[l].values() ?? []) if (g.x >= Math.floor(x0 / RB) && g.x <= Math.floor(x1 / RB) && g.y >= Math.floor(y0 / RB) && g.y <= Math.floor(y1 / RB) && g.z >= Math.floor(z0 / RB) && g.z <= Math.floor(z1 / RB)) forgets(space, l, g.x, g.y, g.z, 1, 1, 1, 0, 0, 0); postMessage([4, id, null]); } else if (k === 7) postMessage([7, id, new Float32Array(0)]); else if (k === 1 && !space) postMessage([1, id, null]); throw x; } };
function does(m) {
  const k = m[0];
  if (k === 0) { meshes.clear(); tops.clear(); spaces.clear(); free.length = 0; top = 0; PI.fill(0); ends(); return; }
  if (k === 1) keeps(m[1], m[2], m[3]);
  else if (k === 2) {
    const subs = meshes.get(m[1])?.subs;
    if (subs) for (const [n, places] of subs) meshes.get(n)?.parents?.delete(places);
    meshes.delete(m[1]);
  }
  else if (k === 3) {
    const R = m[1];
    for (let r = 0; r + 16 <= R.length; r += 16) {
      const id = (rowIn = R[r]), n = R[r + 1], was = tops.get(id);
      if (was !== undefined) { for (const s of was) unlinks(s); was.length = 0; }
      if (n === 0) tops.delete(id); else tops.set(id, stands(n, R[r + 2], R, r + 3, R[r + 15], was ?? []));
    }
  } else if (k === 7) gathers(m);
  else if (k === 4) works(m[1], m[2], m[3], m[4], m[5], m[6], m[7], m[8], m[9], m[10], m[11]);
  else if (k === 5) { const R = m[1]; for (let r = 0; r + 11 <= R.length; r += 11) forgets(R[r], R[r + 1], R[r + 2], R[r + 3], R[r + 4], R[r + 5], R[r + 6], R[r + 7], R[r + 8], R[r + 9], R[r + 10]); }
  else if (k === 9) { const st = spaces.get(m[1])?.held?.[m[2]].get(keyOf(Math.floor(m[3] / RB), Math.floor(m[4] / RB), Math.floor(m[5] / RB)))?.of?.[placeOf(m[3], m[4], m[5])]; if (st) st.A = m[6]; }
  else if (k === 6) copied(m);
};
