import{changedAt as $changedAt,crossedAt as $crossedAt,drop as $drop,goneAt as $goneAt,groupOf,havingAt as $havingAt,intersectingAt as $intersectingAt,later as $later,module as $module,on,time,within as $within,worldPosition}from"../../../spawn/core/world.mjs";import{Worker,canvas}from"../../../spawn/device/device.mjs";import{gpu,parts}from"../../../spawn/draw/gpu.mjs";import{adds as $adds,run as $run,site as $site}from"../../../spawn/core/run.mjs";import{runs as $runs}from"../../../spawn/net/authority.mjs";import*as $m from"./sdf.js";$run.rule=3;const $z=(v)=>{$run.add=0;return v};const $s0=$site("sdf/sdf.js",754,0),$s1=$site("sdf/sdf.js",794,1),$s2=$site("sdf/sdf.js",943,2),$s3=$site("sdf/sdf.js",944,3),$s4=$site("sdf/sdf.js",947,4),$s5=$site("sdf/sdf.js",948,5),$s6=$site("sdf/sdf.js",951,6),$s7=$site("sdf/sdf.js",954,7),$s8=$site("sdf/sdf.js",955,8),$s9=$site("sdf/sdf.js",959,9),$s10=$site("sdf/sdf.js",960,10),$s11=$site("sdf/sdf.js",1119,11);sdfLong_.wgsl=`fn sdfLong_(own: f32, part: f32, reach: f32) -> f32 {
  let e: f32 = min(1.0, max(0.0, ((part - 0.17) / 0.07)));
  return (own + (((((part * reach) - own) * e) * e) * (3.0 - (2.0 * e))));
}`;sdfOn_.wgsl=`fn sdfOn_(d: f32, on: f32, ahead: f32, into: f32, cell: f32) -> f32 {
  if (((d < (0.06 * cell)) || (((on < 0.0) && (ahead > 0.0)) && (d < (0.5 * cell)))) || ((into > 1.0) && (d < (0.6 * cell)))) {
    return (-1.0);
  }
  if ((on > 0.0) && (((d * d) - (on * on)) < ((0.0036 * cell) * cell))) {
    return (-2.0);
  }
  return max((d * 0.9), (0.04 * cell));
}`;



import { LEVELS, CELL, B, RB, RC, SIDE, REACH, WAY, SX, SY, SZ, LAYER, AIR, nearer, placeBox } from "./levels.js";
import { owes } from "./paint.js";
import { eye, focusPlace } from "../lib/eye.mjs";
import { shaped } from "../lib/shaped.mjs";
import { stops, shape } from "../ray/box.js";
import { LAND } from "../land/words.js";
import { drawn as shown, hears as hearsCubes, over as cubesOver } from "../land/drawn.js";
import { MATTER } from "../matter/matter.js";
export const listed = ["sdf", "raymarch", "lampMarch", "sdfAt", "sdfTint", "sdfLevel", "sdfRead", "sdfWay", "sdfMarch", "sdfTop", "sdfCell_", "sdfPage_", "sdfPageIn_", "sdfSent_", "sdfHue_", "sdfOwn_", "sdfBack_", "sdfIn_", "sdfMovers_", "sdfAsk_", "curvature", "sdfMarchLight", "sdfCover", "sdfKeep_"];












const WIN = 4, REGION = 32, POOL = LEVELS * WIN * WIN * WIN * REGION, BLOCKS = 512, FORMS = BLOCKS >> 1, MOST = 1023, NEARBY = 2 * RB, PER = NEARBY * NEARBY * NEARBY;
const FORM = POOL + BLOCKS * REGION, HEAD = FORM + 16 * FORMS, ROW = HEAD + 4 * LEVELS * PER, MORE = ROW + 16 * (MOST + 1), MORES = (65536 - MORE) / 4, EVERY = 0xffff;
const sdfTable = new Uint32Array(65536), sdfTableF = new Float32Array(sdfTable.buffer), halves = new Uint16Array(sdfTable.buffer);

const sdfEye = new Int32Array(8 * LEVELS);

const AX = SX * SIDE, AZ = SZ * SIDE, SLOTS = SY * LAYER;
const S3 = SIDE * SIDE * SIDE;
const S2 = SIDE * SIDE;
const XSH = 31 - Math.clz32(SX);
const LSH = 31 - Math.clz32(LAYER);
const ONE_BRICK = [SIDE, SIDE, SIDE];
const sdfAtlas = new Uint32Array(0);
const page0 = new Uint32Array(LAYER * S3);
const brickPages = [page0];
let high = 1;
let pagedReady = false;


const kinds = new Uint8Array(3 * SLOTS), kindOf = (t) => (t.matter === undefined ? 0 : MATTER[t.matter] + 1);

const inRow = (r) => among(idOf(r[0]) * 4 + r[1], r[5] >> 2, r[6] >> 2, r[7] >> 2, r[8] >> 2, r[9] >> 2, r[10] >> 2);
owes.laid = (r) => {
  for (let k = inRow(r) - 1; k >= 0; k--) {
    const g = IN[k], ox = g.rx * RB, oy = g.ry * RB, oz = g.rz * RB; if (seatOf(g) < 0 || g.landed > r[11]) continue;
    for (let bz = Math.max(r[7] - oz, 0); bz <= r[10] - oz && bz < RB; bz++) for (let by = Math.max(r[6] - oy, 0); by <= r[9] - oy && by < RB; by++) for (let bx = Math.max(r[5] - ox, 0); bx <= r[8] - ox && bx < RB; bx++) { const i = bx + RB * (by + RB * bz), v = g.pages[i]; if (v >= 2 && v < 0x8000) g.pages[i] = v | 0x8000; }
    seats(g);
  }
};

owes.next = (r) => {
  let best = -1, bestPri = Infinity;
  for (let k = 0; k < tints.length; k++) {
    const t = tints[k]; r[0] = t[0]; r[1] = t[1]; r[2] = r[3] = r[4] = 0; for (let i = 0; i < 6; i++) r[5 + i] = t[2 + i];
    let n = inRow(r), held = false; for (n--; n >= 0 && IN[n].job === 0; n--) if (seatOf(IN[n]) >= 0) held = true;
    if (n >= 0) continue;
    if (!held) { tints.splice(k--, 1); continue; }
    const bw = B * CELL[t[1]], cx = ((t[2] + t[5] + 1) * bw) / 2 - focusPlace[1], cy = ((t[3] + t[6] + 1) * bw) / 2 - focusPlace[2], cz = ((t[4] + t[7] + 1) * bw) / 2 - focusPlace[3];
    const pri = Math.hypot(cx, cy, cz) / CELL[t[1]] + t[1];
    if (pri < bestPri) { bestPri = pri; best = k; }
  }
  if (best < 0) return false;
  const t = tints.splice(best, 1)[0]; r[0] = t[0]; r[1] = t[1]; r[2] = r[3] = r[4] = 0; for (let i = 0; i < 6; i++) r[5 + i] = t[2 + i]; r[11] = serial;
  return true;
};



const OUT_GRID = 16;
const OUT_CELL = RC * CELL[0];
const OUT_CELLS = (OUT_GRID * OUT_GRID) >> 3;
const OUT_LINKS = 3072;
const OUT_MOVERS = 1647;
const OUT_LA = 4 + 4 * OUT_CELLS;
const OUT_BA = OUT_LA + OUT_LINKS;
const sdfOut = new Float32Array(OUT_BA + 8 * OUT_MOVERS);
const sdfOutU = new Uint32Array(sdfOut.buffer);
const sdfOutI = new Int32Array(sdfOut.buffer);
const sdfOutH = new Uint16Array(sdfOut.buffer);
let outDirty = false, outLo = Infinity, outHi = -1, outGx = 0, outGz = 0;
let outBinned = false;

export const buffers = { sdfTable, sdfEye, sdfOut };
const EXTENT = [AX, high * SIDE, AZ];
export const textures = { sdfBricks: { format: "rgba8unorm", size: EXTENT, source: sdfAtlas } };


export const news = { n: 0, made: 0, rests: false, boxes: new Float64Array(512), kinds: new Uint8Array(64), moved: new Uint8Array(64) };
export const shut = { n: 0, boxes: new Float64Array(512) };

const PLACE = new Float64Array(3), STEP = (REACH / 127) * CELL[0], fine = new Float64Array(LEVELS), fines = (l) => { for (let k = 0; k < LEVELS; k++) fine[k] = k > l ? (RC - B) * CELL[k - 1] : -Infinity; };
fines(0);
shaped.sdf = { looks, news, covers, shut, finer, fine, grounds: () => { $later("sdf/ground.js", () => import("./ground.js")); }, marches: () => $later("sdf/marched.js", () => import("./marched.js")), sdf, sdfAt, raymarch, matter: sdfMatter, at: PLACE, held: (space) => levelAt(space, +PLACE[0], +PLACE[1], +PLACE[2], 3) >= 0, met: (space) => matterAt(space, +PLACE[0], +PLACE[1], +PLACE[2]), owing, CELL, REACH, RC, STEP }; for (const f of shaped.asks.splice(0)) f();

let thread = null, frame = 0, serial = 0, jobs = 0, landings = 0, stir = true, from = 0, gave = -2, drew = false, looked = -1;

export function finest(l) { if (!Number.isInteger(l) || l < 0 || l >= LEVELS) throw new RangeError(`lib/sdf: finest(${l}): a level is a whole number, 0 to ${LEVELS - 1}`); if (l === from) return; from = l; stir = true; fines(l); on("end", () => { from = 0; stir = true; fines(0); }); }


function finer(l, space, x, y, z, r) { return space === eye.space && Math.max(Math.abs(x - focusPlace[1]), Math.abs(y - focusPlace[2]), Math.abs(z - focusPlace[3])) + r <= fine[l]; }
const SIG = new Int32Array(5);
const says = (m, hand) => { if (thread === null) { thread = new Worker("sdf/make.js"); thread.onmessage = (e) => lands(e.data); thread.postMessage([0]); } thread.postMessage(m, hand); };

const spaceIds = new Map(), wideIds = new Map(), SPACE = new Float64Array([NaN, 0]), idIn = (M, k) => M.get(k) ?? (M.set(k, idN), idN++);
const idAt = (A, o) => {
  const s = A[o]; if (s === SPACE[0]) return idIs;
  const k = s | 0; SPACE[0] = s;
  if (k === s && k === (k << 1) >> 1) return (idIs = idIn(spaceIds, k));
  const hi = Math.floor(s / 65536); let M = wideIds.get(hi); if (M === undefined) wideIds.set(hi, (M = new Map()));
  return (idIs = idIn(M, s - hi * 65536));
};
let idIs = 0, idN = 0;
const idOf = (space) => { if (space === SPACE[0]) return idIs; SPACE[1] = space; return idAt(SPACE, 1); }, slabOf = (space, l, rz) => (idOf(space) * 4 + l) * 8192 + (rz & 8191), rowIn = (rx, ry) => ((ry & 8191) << 13) | (rx & 8191), regionAt = (space, l, rx, ry, rz) => slabs.get(slabOf(space, l, rz))?.get(rowIn(rx, ry));




const KEPT = SLOTS / 2, regions = [], near = [], slabs = new Map(), wanted = [], left = [], pending = [], tints = [], freeSlots = [], ASK = [];
let slots = 0, kept = 0, hands = 0, eyes = 0, wn = 0;
const asked = (g) => { g.o = ASK.length; ASK.push(g.want ?? -1, g.pri ?? 0, ...(g.now ?? NOTHING)); return g; };

const IDLE = [], ALL = Array(6).fill(near.length ? Infinity : -Infinity);
let idle = 0, ripe = 0;
for (const g of regions) asked(g); for (let k = 0; k < idle; k++) asked(IDLE[k]);
const slotOf = () => { if (freeSlots.length === 0 && slots === LAYER * high) fits(); return freeSlots.length ? freeSlots.pop() : slots++; };
const regionOf = (space, l, rx, ry, rz) => {
  const key = slabOf(space, l, rz), row = rowIn(rx, ry); let S = slabs.get(key), g = S?.get(row);
  if (g === undefined) {
    if (S === undefined) slabs.set(key, (S = new Map()));
    if (ripe) { g = IDLE[--ripe]; IDLE[ripe] = IDLE[--idle]; g.key = key; g.row = row; g.space = space; g.l = l; g.rx = rx; g.ry = ry; g.rz = rz; g.away = g.landed = g.top = 0; g.plain.fill(0); }
    else g = asked({ key, row, space, l, rx, ry, rz, made: false, pages: new Int32Array(64), o: 0, due: new Int32Array(6).fill(-1), job: 0, sent: new Int32Array(6), cubes: null, cubed: -1, away: 0, cd: new Int32Array(6), plain: new Float32Array(64), top: 0, met: null, landed: 0, ab: new Int32Array(6).fill(-1), earth: new Int32Array(6).fill(-1), laid: new Int32Array(6) });
    S.set(row, g); regions.push(g); pending.push(g); const c = CELL[l], w = RC * c, e = (REACH + 2) * c, n = near.push(space, rx * w - e, ry * w - e, rz * w - e, rx * w + w + e, ry * w + w + e, rz * w + w + e);
    if (space >= 0) for (let a = 0; a < 6; a++) ALL[a] = Math.max(ALL[a], (a < 3 ? -1 : 1) * near[n + a - 6]);
  }
  return g;
};

function dues(g, x0, y0, z0, x1, y1, z1, land = true) {
  const a = g.ab;
  if (x0 < a[0]) x0 = a[0]; if (y0 < a[1]) y0 = a[1]; if (z0 < a[2]) z0 = a[2]; if (x1 > a[3]) x1 = a[3]; if (y1 > a[4]) y1 = a[4]; if (z1 > a[5]) z1 = a[5];
  if (x0 > x1 || y0 > y1 || z0 > z1) return;
  stir = true; if (ASK[g.o] < frame) left.push(g);
  spans(g.due, x0, y0, z0, x1, y1, z1); if (land || !over) spans(earthOf(g), x0, y0, z0, x1, y1, z1);
}
function spans(d, x0, y0, z0, x1, y1, z1) {
  if (d[0] < 0) { d[0] = x0; d[1] = y0; d[2] = z0; d[3] = x1; d[4] = y1; d[5] = z1; return; }
  d[0] = Math.min(d[0], x0); d[1] = Math.min(d[1], y0); d[2] = Math.min(d[2], z0); d[3] = Math.max(d[3], x1); d[4] = Math.max(d[4], y1); d[5] = Math.max(d[5], z1);
}


let over = false;
const earthOf = (g) => (g.earth ??= new Int32Array(6).fill(-1));

const NOTHING = [1, 1, 1, 0, 0, 0], stood_ = [];
let LET = new Float64Array(1408), ln = 0;
const forgets = (g, b) => { if (thread === null || g.space < 0) return; if (ln === 1408) flush(); LET[ln++] = g.space; LET[ln++] = g.l; LET[ln++] = g.rx; LET[ln++] = g.ry; LET[ln++] = g.rz; LET.set(b, ln); ln += 6; };

function grows(g, x0, y0, z0, x1, y1, z1) {
  const a = g.ab;
  if (a[0] < 0) { a[0] = x0; a[1] = y0; a[2] = z0; a[3] = x1; a[4] = y1; a[5] = z1; dues(g, x0, y0, z0, x1, y1, z1); return; }
  if (x0 < a[0]) { const e = a[0] - 1; a[0] = x0; dues(g, x0, a[1], a[2], e, a[4], a[5]); }
  if (x1 > a[3]) { const b = a[3] + 1; a[3] = x1; dues(g, b, a[1], a[2], x1, a[4], a[5]); }
  if (y0 < a[1]) { const e = a[1] - 1; a[1] = y0; dues(g, a[0], y0, a[2], a[3], e, a[5]); }
  if (y1 > a[4]) { const b = a[4] + 1; a[4] = y1; dues(g, a[0], b, a[2], a[3], y1, a[5]); }
  if (z0 < a[2]) { const e = a[2] - 1; a[2] = z0; dues(g, a[0], a[1], z0, a[3], a[4], e); }
  if (z1 > a[5]) { const b = a[5] + 1; a[5] = z1; dues(g, a[0], a[1], b, a[3], a[4], z1); }
}


const WIDE = 536870912, regionIn = (v, w, most) => Math.max(-WIDE - most, Math.min(WIDE - most, Math.floor(v / w)));

function wants(space, l) {
  const w = RC * CELL[l], bw = B * CELL[l], fx = AT[3], fy = AT[4], fz = AT[5], lo = AT[6], hi = AT[7], x0 = Math.max(fx - w, lo), y0 = Math.max(fy - w, lo), z0 = Math.max(fz - w, lo), x1 = Math.min(fx + w, hi), y1 = Math.min(fy + w, hi), z1 = Math.min(fz + w, hi);
  for (let rz = regionIn(z0, w, 0), ze = regionIn(z1, w, 1); rz <= ze; rz++) for (let ry = regionIn(y0, w, 0), ye = regionIn(y1, w, 1); ry <= ye; ry++) for (let rx = regionIn(x0, w, 0), xe = regionIn(x1, w, 1); rx <= xe; rx++) {
    const g = regionOf(space, l, rx, ry, rz), o = g.o, dx = Math.max(rx * w - fx, 0, fx - (rx + 1) * w), dy = Math.max(ry * w - fy, 0, fy - (ry + 1) * w), dz = Math.max(rz * w - fz, 0, fz - (rz + 1) * w), pri = Math.hypot(dx, dy, dz) / CELL[l] + l;
    const a0 = brickOf(x0, bw, rx), b0 = brickOf(y0, bw, ry), c0 = brickOf(z0, bw, rz), a1 = brickOf(x1, bw, rx), b1 = brickOf(y1, bw, ry), c1 = brickOf(z1, bw, rz);
    ASK[o] = frame; ASK[o + 1] = pri; wanted[wn++] = g; ASK[o + 2] = a0; ASK[o + 3] = b0; ASK[o + 4] = c0; ASK[o + 5] = a1; ASK[o + 6] = b1; ASK[o + 7] = c1;
    grows(g, a0, b0, c0, a1, b1, c1);
  }
}


const winAs = (space, l, at, k) => ({ space, l, at, k, x: NaN, y: 0, z: 0, want: -1 });
const eyeWins = CELL.map((c, l) => winAs(0, l, l * WIN ** 3 * REGION, 2));
const winOf = (space, l) => { if (space >= 0) { const w = eyeWins[l]; return w.space === space ? w : null; } const f = formOf[-space - MOVED]; return f !== undefined && f.space === space ? f.wins[l] : null; };
const wordIn = (w, rx, ry, rz) => { const m = (1 << w.k) - 1; return w.at + REGION * ((rx & m) + (((ry & m) + ((rz & m) << w.k)) << w.k)); };

function seatOf(g) {
  const w = g.made ? winOf(g.space, g.l) : null; if (w === null || w.at < 0) return -1;
  const n = 1 << w.k; return g.rx >= w.x && g.rx < w.x + n && g.ry >= w.y && g.ry < w.y + n && g.rz >= w.z && g.rz < w.z + n ? wordIn(w, g.rx, g.ry, g.rz) : -1;
}

function pagesTo(g, at) {
  const by = shaped.cover !== null && g.space >= 0 ? shaped.cover : null, x = g.rx * RB, y = g.ry * RB, z = g.rz * RB;
  for (let k = 0; k < 64; k += 2) { let v = g.pages[k] | (g.pages[k + 1] << 16); if (by !== null) { const bx = x + (k & 3), bz = z + (k >> 4), w = y + ((k >> 2) & 3); if (by(g.l, bx, w, bz)) v |= 0x4000; if (by(g.l, bx + 1, w, bz)) v |= 0x40000000; } sdfTable[at + (k >> 1)] = v; }
}

function covers(l, x0, y0, z0, x1, y1, z1) {
  const space = eyeWins[l].space, b = shut.boxes, o = 8 * (shut.n % 64); if (space === 0) return;
  b[o] = space; b[o + 1] = x0; b[o + 2] = y0; b[o + 3] = z0; b[o + 4] = x1; b[o + 5] = y1; b[o + 6] = z1; b[o + 7] = l; shut.n++;
  for (let k = inBox(b, o, l, REACH) - 1; k >= 0; k--) seats(IN[k]);
}
function seats(g) { const at = seatOf(g); if (at >= 0) { pagesTo(g, at); gpu.writeBuffer(sdfTable, at, REGION); } }

function winTo(w, space, x, y, z) {
  if (w.space === space && w.x === x && w.y === y && w.z === z) return;
  const n = 1 << w.k, size = REGION * n ** 3; w.space = space; w.x = x; w.y = y; w.z = z; sdfTable.fill(0, w.at, w.at + size); stir = true;
  for (let rz = z; rz < z + n; rz++) for (let ry = y; ry < y + n; ry++) for (let rx = x; rx < x + n; rx++) {
    const g = regionAt(space, w.l, rx, ry, rz); if (g === undefined || !g.made) continue;
    pagesTo(g, wordIn(w, rx, ry, rz)); let bare = false; for (let k = 0; k < 64 && !bare; k++) bare = g.pages[k] >= 2 && g.pages[k] < 0x8000;
    if (bare) { g.landed = ++serial; tellsPaint(g, 0, 0, 0, RB - 1, RB - 1, RB - 1, true); }
  }
  gpu.writeBuffer(sdfTable, w.at, size);
}

const SOME = new Uint32Array(16 * LEVELS), bitOf = (l, rx, ry, rz) => (l << 9) | ((rz & 7) << 6) | ((ry & 7) << 3) | (rx & 7);
function widens(g) { const h = bitOf(g.l, g.rx, g.ry, g.rz); SOME[h >> 5] |= 1 << (h & 31); }
function narrows(g) {
  const h = bitOf(g.l, g.rx, g.ry, g.rz); for (let k = 0; k < regions.length; k++) { const o = regions[k]; if (o.made && o.space === g.space && bitOf(o.l, o.rx, o.ry, o.rz) === h) return; }
  SOME[h >> 5] &= ~(1 << (h & 31));
}

function lets(g) {
  landings++;
  const at = seatOf(g); if (at >= 0) { sdfTable.fill(0, at, at + REGION); gpu.writeBuffer(sdfTable, at, REGION); }
  for (let k = 0; k < 64; k++) { const v = g.pages[k] & 0x7fff; if (v >= 2) freeSlots.push(v - 2); }
  g.pages.fill(0);
  if (g.made) { g.made = false; kept--; if (g.space === SIG[3]) narrows(g); newsOf(g, 0, 0, 0, RB, RB, RB, 2); forgets(g, NOTHING); }
  frees(g);
  const S = slabs.get(g.key); if (S?.get(g.row) === g) { S.delete(g.row); if (S.size === 0) slabs.delete(g.key); const k = regions.indexOf(g); regions.splice(k, 1); near.copyWithin(7 * k, 7 * k + 7); near.length -= 7; IDLE[idle++] = g; }
  g.job = 0; g.due[0] = g.ab[0] = earthOf(g)[0] = ASK[g.o] = -1; g.met = null;
}

const oldest = () => { let old = null; for (const g of regions) if (g.made && ASK[g.o] < frame && g.job === 0 && (old === null || ASK[g.o] < ASK[old.o])) old = g; return old; };

function bare(g) { const d = g.due; let n = 0; for (let z = d[2]; z <= d[5]; z++) for (let y = d[1]; y <= d[4]; y++) for (let x = d[0]; x <= d[3]; x++) if ((g.pages[x + RB * (y + RB * z)] & 0x7fff) < 2) n++; return n; }
function roomFor(n, came) { while ((freeSlots.length + SLOTS - slots - hands) < n || (came && kept >= KEPT)) { const old = oldest(); if (old === null) return false; lets(old); } return true; }

function fits() {
  for (let old; freeSlots.length === 0; lets(old)) if ((old = oldest()) === null) break;
  if (freeSlots.length === 0) for (const g of regions) if (g.made && g.job === 0) trims(g);
  if (freeSlots.length === 0 && high < SY) rises();
}
const within_ = (d, n) => { if (d[0] < 0) return; for (let k = 0; k < 3; k++) { d[k] = Math.max(d[k], n[k]); d[3 + k] = Math.min(d[3 + k], n[3 + k]); } if (d[0] > d[3] || d[1] > d[4] || d[2] > d[5]) d[0] = -1; };
function trims(g) {
  const o = g.o + 2, a = g.ab; let k = 0, x0 = RB, y0 = RB, z0 = RB, x1 = -1, y1 = -1, z1 = -1;
  while (k < 3 && a[k] >= ASK[o + k] && a[k + 3] <= ASK[o + k + 3]) k++;
  if (k === 3) return;
  for (k = 0; k < 6; k++) a[k] = ASK[o + k];
  within_(g.due, a); within_(earthOf(g), a); forgets(g, a);
  for (let i = 0; i < 64; i++) {
    const x = i & 3, y = (i >> 2) & 3, z = i >> 4, v = g.pages[i] & 0x7fff; if (v === 0 || (x >= a[0] && x <= a[3] && y >= a[1] && y <= a[4] && z >= a[2] && z <= a[5])) continue;
    
    if (v > 1) freeSlots.push(v - 2);
    g.pages[i] = 0; x0 = Math.min(x0, x); y0 = Math.min(y0, y); z0 = Math.min(z0, z); x1 = Math.max(x1, x); y1 = Math.max(y1, y); z1 = Math.max(z1, z);
  }
  if (x1 >= 0) { seats(g); newsOf(g, x0, y0, z0, x1 + 1, y1 + 1, z1 + 1, 2); }
}
function rises() {
  if (!pagedReady && !syncAtlas()) return;
  const pg = new Uint32Array(LAYER * S3);
  brickPages[high] = pg;
  high++; owes.slots = LAYER * high;
}

owes.box = (ts, mesh) => {
  if (ts !== null) { for (let i = 0; i < ts.length; i++) { const rs = things.get(ts[i]); if (rs !== undefined && rs !== NONE && rs !== FAR) for (const r of rs) if (N[r.id] !== 0) repaints(r.id); } return; }
  const tree = lands_.get(mesh); if (tree === undefined) return;
  for (let i = 0; i < regions.length; i++) {
    const g = regions[i]; if (!g.made || seatOf(g) < 0 || tree[g.space] === undefined) continue;
    const c = CELL[g.l], bw = B * c, w = RC * c, x0 = g.rx * w, y0 = g.ry * w, z0 = g.rz * w;
    let ax = RB, ay = RB, az = RB, bx = -1, by = -1, bz = -1;
    cubesOver(g.space, x0, z0, x0 + w, z0 + w, (s) => {
      if (s.hid || s.mesh !== mesh) return;
      const o = s.of, q = o.size, t = c / 1024;
      ax = Math.min(ax, brickOf(o.x, bw, g.rx)); ay = Math.min(ay, brickOf(o.y, bw, g.ry)); az = Math.min(az, brickOf(o.z, bw, g.rz));
      bx = Math.max(bx, brickOf(o.x + q - t, bw, g.rx)); by = Math.max(by, brickOf(o.y + q - t, bw, g.ry)); bz = Math.max(bz, brickOf(o.z + q - t, bw, g.rz));
    }, y0, y0 + w);
    if (bx >= 0) tellsPaint(g, ax, ay, az, bx, by, bz);
  }
};
function repaints(b) {
  for (let l = 0; l < LEVELS; l++) {
    const bw = B * CELL[l], n = inBox(N, b, l, 0);
    for (let k = 0; k < n; k++) { const g = IN[k]; tellsPaint(g, brickOf(N[b + 1], bw, g.rx), brickOf(N[b + 2], bw, g.ry), brickOf(N[b + 3], bw, g.rz), brickOf(N[b + 4], bw, g.rx), brickOf(N[b + 5], bw, g.ry), brickOf(N[b + 6], bw, g.rz)); }
  }
}

const IN = [];
function inBox(A, o, l, k) { const c = CELL[l], w = RC * c, e = k * c; return among(idAt(A, o) * 4 + l, regionIn(A[o + 1] - e, w, 0), regionIn(A[o + 2] - e, w, 0), regionIn(A[o + 3] - e, w, 0), regionIn(A[o + 4] + e, w, 1), regionIn(A[o + 5] + e, w, 1), regionIn(A[o + 6] + e, w, 1)); }
function among(h, ax, ay, az, bx, by, bz) {
  const R = regions, m = R.length, v = (bx - ax + 1) * (by - ay + 1) * (bz - az + 1); let n = 0;
  if (!(v > 0 && v <= m)) { for (let k = 0; k < m; k++) { const g = R[k]; if (g.key >> 13 === h && g.rx >= ax && g.rx <= bx && g.ry >= ay && g.ry <= by && g.rz >= az && g.rz <= bz) IN[n++] = g; } return n; }
  for (let rz = az; rz <= bz; rz++) { const S = slabs.get(h * 8192 + (rz & 8191)); if (S !== undefined) for (let ry = ay; ry <= by; ry++) for (let rx = ax; rx <= bx; rx++) { const g = S.get(rowIn(rx, ry)); if (g !== undefined) IN[n++] = g; } }
  return n;
}
const brickOf = (v, bw, r) => Math.min(RB - 1, Math.max(0, Math.floor(v / bw) - r * RB));



function tellsPaint(g, x0, y0, z0, x1, y1, z1, bare = false) {
  if (g.space < 0 || seatOf(g) < 0) return;
  let ax = RB, ay = RB, az = RB, bx = -1, by = -1, bz = -1;
  for (let z = z0; z <= z1; z++) for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
    const v = g.pages[x + RB * (y + RB * z)];
    if ((v & 0x7fff) < 2 || (bare && v >= 0x8000)) continue;
    if (x < ax) ax = x; if (x > bx) bx = x; if (y < ay) ay = y; if (y > by) by = y; if (z < az) az = z; if (z > bz) bz = z;
  }
  if (bx < 0) return;
  x0 = ax + g.rx * RB; x1 = bx + g.rx * RB; y0 = ay + g.ry * RB; y1 = by + g.ry * RB; z0 = az + g.rz * RB; z1 = bz + g.rz * RB;
  const vol = (x1 - x0 + 1) * (y1 - y0 + 1) * (z1 - z0 + 1);
  for (let k = 0; k < tints.length; k++) {
    const t = tints[k], a = Math.min(t[2], x0), b = Math.min(t[3], y0), c = Math.min(t[4], z0), d = Math.max(t[5], x1), e = Math.max(t[6], y1), f = Math.max(t[7], z1);
    const tv = (t[5] - t[2] + 1) * (t[6] - t[3] + 1) * (t[7] - t[4] + 1);
    if (t[0] === g.space && t[1] === g.l && d - a < NB && e - b < NB && f - c < NB && (d - a + 1) * (e - b + 1) * (f - c + 1) <= Math.min(LAYER, 2 * (tv + vol))) { t[2] = a; t[3] = b; t[4] = c; t[5] = d; t[6] = e; t[7] = f; return; }
  }
  tints.push([g.space, g.l, x0, y0, z0, x1, y1, z1]);
}





const REC = 19;
let rows = new Float64Array(16 * 64), rn = 0, ids = 0, N = new Float64Array(64 * REC), rode = false;
const freed = [], HERE = new Float64Array(12), SIZE = new Float64Array(3);



const things = new Map(), known = new Map(), recs = new Set(), unknown = new Set(), asking = new Set(), NONE = [], BYS = [], FAR = [], late = [], waited = [], STILL = 2 / 30;
function rec(of, thing, levels) {
  const r = { id: freed.length ? freed.pop() : (ids += REC), of, thing, levels, ask: null, home: false, sure: false, older: false, wait: STILL, laid: 0, lain: false, n: 0, next: 0, held: false, fresh: true, stands: false, lateAt: -1, told: 0, mesh: null, by: NONE, land: null, mover: null, goes: 0, waits: null };
  if (r.id + REC > N.length) { const more = new Float64Array(2 * r.id + REC); more.set(N); N = more; } else N.fill(0, r.id, r.id + REC);
  recs.add(r); return r;
}
const unowed = (all, x, at) => { const k = x[at]; if (!(k >= 0)) return; const y = all.pop(); if (y !== x) { all[k] = y; y[at] = k; } x[at] = -1; };
const TURN = new Float64Array(9);






export const movers = [];

const setsOut = (r) => { if (time.now - r.laid >= Math.max(1, r.wait)) r.wait = STILL; }, liesBy = (r) => { r.wait *= 2; r.laid = time.now; };
const MOVED = 1 << 20, MID = 4, formOf = [], spare = [], forms = new Map(), blocksFree = Array.from({ length: 7 }, () => []), FA = [], FN = [], FB = [];
let blocks = 0, rowLo = Infinity, rowHi = -1, cells = true, eyeMoved = true;

function blocksOf(k) {
  for (let j = k; j < 7; j++) if (blocksFree[j].length) { const at = blocksFree[j].pop(); for (let i = j - 1; i >= k; i--) blocksFree[i].push(at + (REGION << i)); return at; }
  if (blocks + (1 << k) > BLOCKS) return -1;
  const at = POOL + REGION * blocks; blocks += 1 << k; return at;
}
function formTold(f, l) { const w = f.wins[l], o = FORM + 16 * (Math.abs(f.space) - MOVED) + 4 * l; sdfTable[o] = w.x; sdfTable[o + 1] = w.y; sdfTable[o + 2] = w.z; sdfTable[o + 3] = w.at < 0 ? 0 : w.at | (w.k << 20); gpu.writeBuffer(sdfTable, o, 4); }
function winLets(f, l) {
  const w = f.wins[l], lo = f.lo[l], hi = f.hi[l]; for (let k = among(idOf(f.space) * 4 + l, lo, lo, lo, hi, hi, hi) - 1; k >= 0; k--) lets(IN[k]);
  if (w.at >= 0) { blocksFree[3 * w.k].push(w.at); w.at = -1; formTold(f, l); }
}

const winFrom = (f, l, v) => (f.hi[l] - f.lo[l] < WIN ? f.lo[l] : Math.round(v / (RC * CELL[l])) - WIN / 2);

function holdsAt(f, l) {
  const w = f.wins[l]; w.want = frame;
  while (w.at < 0) {
    w.at = blocksOf(3 * w.k); w.x = NaN; if (w.at >= 0) break;
    let old = null; for (const o of forms.values()) for (const v of o.wins) if (v.at >= 0 && v.want < frame && v.k >= w.k && (old === null || v.want < old.want)) old = v;
    if (old === null) return false;
    winLets(formOf[Math.abs(old.space) - MOVED], old.l);
  }
  const x0 = winFrom(f, l, AT[3]), y0 = winFrom(f, l, AT[4]), z0 = winFrom(f, l, AT[5]);
  if (w.x !== x0 || w.y !== y0 || w.z !== z0) { winTo(w, f.space, x0, y0, z0); formTold(f, l); }
  return true;
}


const wide = () => Math.max(HERE[7], HERE[8], HERE[9]);
function formFor(r, n, radius) {
  const whole = radius + REACH * CELL[0] <= 1.5 * RC * CELL[0], big = wide(), key = `${n} ${Math.round((100 * HERE[7]) / big)} ${Math.round((100 * HERE[8]) / big)} ${Math.round((100 * HERE[9]) / big)} ${Math.round(8 * Math.log2(big))} ${kindOf(r.of)} ${whole ? 0 : r.id}`; let f = forms.get(key);
  if (f === undefined) {
    let at = spare.length ? spare.pop() : formOf.length;
    if (at === FORMS) { for (let i = 0; i < FORMS; i++) if (formOf[i].refs === 0 && (at === FORMS || (FA[i] ?? 0) < (FA[at] ?? 0))) at = i; if (at === FORMS) return null; formEnds(formOf[at]); spare.pop(); }
    f = { key, n, row: null, big, space: -MOVED - at, id: (ids += REC), refs: 0, lo: new Int32Array(LEVELS), hi: new Int32Array(LEVELS), wins: null }; formOf[at] = f; forms.set(key, f);
    
    for (let l = 0; l < LEVELS; l++) { const c = CELL[l], w = RC * c, e = radius + REACH * c; f.lo[l] = radius + c <= MID ? Math.floor(Math.max(0, MID - e) / w) : Math.floor((MID - e) / w); f.hi[l] = Math.floor((MID + e) / w); }
    f.wins = CELL.map((c, l) => winAs(f.space, l, -1, Math.ceil(Math.log2(Math.min(WIN, f.hi[l] - f.lo[l] + 1)))));
    const o = rowOf(f.id); rn++; rows[o + 1] = n; rows[o + 2] = f.space; rows[o + 3] = HERE[7]; rows[o + 7] = HERE[8]; rows[o + 11] = HERE[9]; rows[o + 12] = rows[o + 13] = rows[o + 14] = MID; rows[o + 15] = ((1 << LEVELS) - 1) | (kindOf(r.of) << 8); f.row = rows.slice(o, o + 16);
  }
  f.refs++; return f;
}
function becomes(r, n, far) {
  const f = formFor(r, n, far / 2); if (f === null) return false;
  setsOut(r); tells(r, 0); N[r.id] = 0;
  r.mover = { form: f, space: f.space, radius: 0, k: 1, turn: new Float64Array(9), at: new Float64Array(6), went: 0, slot: movers.length, still: 0, going: false, slack: 0, cells: Int32Array.from({ length: 6 * LEVELS }, (_, i) => (i % 6 > 2 ? -1 : 0)) }; movers.push(r);
  return true;
}

function goes(r, radius) {const $r=$run.rule,$t=$run.thing;try{
  const m = r.mover, a = m.at, space = HERE[0], x = HERE[1], y = HERE[2], z = HERE[3];
  if (N[8] !== 0 || a[0] === 0) { turned(TURN, HERE[4], HERE[5], HERE[6]); const q = (m.k = wide() / m.form.big || 1); for (let k = 0; k < 9; k++) m.turn[k] = TURN[k] / q; }
  const dx = x - a[1], dy = y - a[2], dz = z - a[3], went = Math.sqrt(dx * dx + dy * dy + dz * dz);
  
  if (a[0] !== space || m.radius !== radius) { m.radius = radius; m.slack = 0; }
  const n = a[0] !== space ? 2 ** 30 : m.went / STEP ^ ($z(m.went += $adds(went))) / STEP; if (a[0] !== 0 && n) moverNews(r, n, space, Math.min(a[1], x), Math.min(a[2], y), Math.min(a[3], z), Math.max(a[1], x), Math.max(a[2], y), Math.max(a[3], z));
  m.still = time.now; if (!m.going) { m.going = true; going.push(r); soon = 0; }
  a[0] = space; a[1] = x; a[2] = y; a[3] = z;
  laysRow(m); $z(m.slack -= $adds(went)); if (!(m.slack > 0)) cellsOf(m); $run.rule=2;if (seeks(m)) stir = true;;$run.rule=$r;
}finally{$run.rule=$r;$run.thing=$t}}

function seeks(m) {const $r=$run.rule,$t=$run.thing;try{
  $run.rule=2;const a = m.at.length > 4 ? m.at : (m.at = Float64Array.of(...m.at, NaN, 0)), e = focusPlace, T = m.turn, r = m.radius, x = e[1] - a[1], y = e[2] - a[2], z = e[3] - a[3], d = r + Math.hypot(x, y, z), was = a[4]; let s = 0, u = 0;
  if (a[0] === eye.space) for (let l = from; l < LEVELS; l++) { const w = RC * CELL[l]; if (d - 2 * r > w) continue; s |= (1 << l) | ((d > m.k * (w - REACH * CELL[l])) << 4); if (d <= w) break; }
  if (s > 15) for (let i = 0; i < 3; i++) u = 4096 * u + Math.floor((T[i] * x + T[i + 3] * y + T[i + 6] * z) / (B * CELL[0]));
  a[5] = d - 2 * r; return (a[4] = s && s + 32 * Math.floor(r / m.k) + 32768 * u) !== was;
}finally{$run.rule=$r;$run.thing=$t}}

function laysRow(m) {
  const o = ROW + 16 * m.slot, T = m.turn; for (let i = 0; i < 3; i++) { sdfTableF[o + i] = m.at[1 + i]; for (let j = 0; j < 3; j++) sdfTableF[o + 4 + 4 * i + j] = T[3 * j + i]; }
  sdfTableF[o + 3] = m.radius; sdfTable[o + 7] = Math.abs(m.form.space) - MOVED; if (m.slot < rowLo) rowLo = m.slot; if (m.slot > rowHi) rowHi = m.slot;
}

function moverNews(r, n, space, x0, y0, z0, x1, y1, z1) {
  const b = news.boxes, at = news.n % news.kinds.length, o = 8 * at, f = r.mover.radius, e = RC * CELL[LEVELS - 1], ex = focusPlace[1], ey = focusPlace[2], ez = focusPlace[3];
  b[o + 1] = Math.max(x0 - f, ex - e); b[o + 2] = Math.max(y0 - f, ey - e); b[o + 3] = Math.max(z0 - f, ez - e); b[o + 4] = Math.min(x1 + f, ex + e); b[o + 5] = Math.min(y1 + f, ey + e); b[o + 6] = Math.min(z1 + f, ez + e);
  if (b[o + 1] > b[o + 4] || b[o + 2] > b[o + 5] || b[o + 3] > b[o + 6]) return;
  news.kinds[at] = 0; news.moved[at] = 1; (news.of ??= [])[at] = r.of; (news.span ??= [])[at] = STEP * 2 ** (31 - Math.clz32(n)); b[o] = space; b[o + 7] = 0; news.n++;
}
function formEnds(f) { rowOf(f.id); rn++; freed.push(f.id); for (let l = 0; l < LEVELS; l++) winLets(f, l); forms.delete(f.key); spare.push(Math.abs(f.space) - MOVED); f.n = 0; }
const unforms = (n) => { for (let i = 0; i < formOf.length; i++) { const f = formOf[i]; if (f.n === n && f.refs === 0) formEnds(f); } };

function stops_(r) {
  const m = r.mover, f = m.form; r.mover = null; r.lain = false; stir = true;
 for (let l = 0; l < LEVELS; l++) lists(m, l, drops_);
  if (--f.refs === 0 && !known.has(f.n)) formEnds(f);
  const last = movers.pop(); if (last === r) return;
  const o = last.mover; for (let l = 0; l < LEVELS; l++) lists(o, l, drops_); movers[m.slot] = last; o.slot = m.slot; for (let l = 0; l < LEVELS; l++) lists(o, l, adds_); laysRow(o);
}



const sentLo = new Int32Array(LEVELS + 1).fill(1 << 20), sentHi = new Int32Array(LEVELS + 1).fill(-1), moreFree = [], STANDS = new Int32Array(6);
let mores = 0;

const sends_ = (a) => { const w = a >> 1, l = w >= MORE ? LEVELS : Math.floor((w - HEAD) / (4 * PER)); if (w < sentLo[l]) sentLo[l] = w; if (w > sentHi[l]) sentHi[l] = w; };
function adds_(a, v) {
  for (;;) {
    for (let k = 0; k < 7; k++) if (halves[a + k] === 0) { halves[a + k] = v; sends_(a); return; }
    const n = halves[a + 7]; if (n === EVERY) return;
    if (n === 0) { const at = moreFree.length ? moreFree.pop() : mores < MORES ? ++mores : EVERY; halves[a + 7] = at; sends_(a); if (at === EVERY) return; }
    a = 2 * MORE + 8 * (halves[a + 7] - 1);
  }
}

function drops_(a, v) {
  let at = -1, was = -1, b = a;
  for (;;) { for (let k = 0; k < 7 && at < 0; k++) if (halves[b + k] === v) at = b + k; const n = halves[b + 7]; if (n === 0 || n === EVERY || halves[2 * MORE + 8 * (n - 1)] === 0) break; was = b; b = 2 * MORE + 8 * (n - 1); }
  if (at < 0) return;
  let k = 6; while (halves[b + k] === 0) k--;
  halves[at] = halves[b + k]; halves[b + k] = 0; sends_(at & ~7); sends_(b);
  if (k === 0 && was >= 0) { const n = halves[b + 7]; halves[was + 7] = n === EVERY ? EVERY : 0; halves[b + 7] = 0; moreFree.push((b - 2 * MORE) / 8 + 1); sends_(was); }
}

function lists(m, l, does) {
  const C = m.cells, o = 6 * l, e = NEARBY - 1;
  for (let z = C[o + 2]; z <= C[o + 5]; z++) for (let y = C[o + 1]; y <= C[o + 4]; y++) for (let x = C[o]; x <= C[o + 3]; x++) does(2 * HEAD + 8 * ((x & e) + NEARBY * ((y & e) + NEARBY * ((z & e) + NEARBY * l))), m.slot + 1);
}
function cellsOf(m) {
  const C = m.cells, here = m.at[0] === eyeWins[0].space; m.slack = Infinity;
  for (let l = 0; l < LEVELS; l++) {
    const w = B * CELL[l], f = m.radius + REACH * CELL[l], o = 6 * l; let same = true, by = 1, out = 0;
    for (let a = 0; a < 3; a++) {
      const e = sdfEye[4 * (LEVELS + l) + a], u = (m.at[1 + a] - f) / w, v = (m.at[1 + a] + f) / w, i = Math.floor(u), j = Math.floor(v), lo = here ? Math.max(e, i) : 0, hi = here ? Math.min(e + NEARBY - 1, j) : -1;
      by = Math.min(by, u - i, i + 1 - u, v - j, j + 1 - v); out = Math.max(out, e - v, u - e - NEARBY);
      STANDS[a] = lo; STANDS[3 + a] = hi; if (C[o + a] !== lo || C[o + 3 + a] !== hi) same = false;
    }
    m.slack = Math.min(m.slack, (out || by) * w);
    if (same) continue;
    lists(m, l, drops_); for (let k = 0; k < 6; k++) C[o + k] = STANDS[k]; lists(m, l, adds_);
  }
}

function near_() {
  if (cells) for (let k = 0; k < movers.length; k++) cellsOf(movers[k].mover); cells = false;
  for (let l = 0; l <= LEVELS; l++) if (sentHi[l] >= 0) { gpu.writeBuffer(sdfTable, sentLo[l], sentHi[l] + 4 - sentLo[l]); sentLo[l] = 1 << 20; sentHi[l] = -1; }
  says_(4 * LEVELS + 3, movers.length); says_(3, kept === 0 ? 0 : SIG[3]);
  if (rowHi >= rowLo && movers.length > rowLo) gpu.writeBuffer(sdfTable, ROW + 16 * rowLo, 16 * (Math.min(rowHi, movers.length - 1) - rowLo + 1));
  rowLo = Infinity; rowHi = -1; if (eyeMoved) { eyeMoved = false; gpu.writeBuffer(sdfEye); }
}
const says_ = (i, v) => { if (sdfEye[i] !== v) { sdfEye[i] = v; eyeMoved = true; return true; } return false; };
function stands(space) {
  for (let l = 0; l < LEVELS; l++) {
    const rw = RC * CELL[l], w = eyeWins[l];
    winTo(w, space, regionIn(focusPlace[1] + rw / 2, rw, 0) - WIN / 2, regionIn(focusPlace[2] + rw / 2, rw, 0) - WIN / 2, regionIn(focusPlace[3] + rw / 2, rw, 0) - WIN / 2);
    says_(4 * l, w.x); says_(4 * l + 1, w.y); says_(4 * l + 2, w.z); if (l !== 0 && says_(4 * l + 3, space)) cells = true;
    for (let a = 0; a < 3; a++) if (says_(4 * (LEVELS + l) + a, Math.floor(focusPlace[1 + a] / (B * CELL[l])) - NEARBY / 2 + 1)) cells = true;
  }
}




const rowOf = (id) => { if (16 * rn === rows.length) { const more = new Float64Array(2 * rows.length); more.set(rows); rows = more; } const o = 16 * rn; rows.fill(0, o, o + 16); rows[o] = id; return o; };

function rowed(id, a, thing) {
  const o = rowOf(id); rows[o + 1] = N[a + 10]; rows[o + 2] = N[a]; rows[o + 15] = N[a + 11]; if (N[a + 10] === 0) return;
  if (thing) { turned(TURN, N[a + 4], N[a + 5], N[a + 6]); for (let k = 0; k < 9; k++) rows[o + 3 + k] = TURN[k] * N[a + 7 + (k % 3)]; } else rows[o + 3] = rows[o + 7] = rows[o + 11] = 1;
  rows[o + 12] = N[a + 1]; rows[o + 13] = N[a + 2]; rows[o + 14] = N[a + 3]; return o + 3;
}

function stood(t) {
  const M = t.matter === undefined ? 0 : MATTER[t.matter] + 1; if (t.at === undefined || t.size === undefined) return ~M;
  const a = t.at; let rx = 0, ry = 0, rz = 0; HERE[0] = a.space; HERE[1] = a.x; HERE[2] = a.y; HERE[3] = a.z; SIZE[0] = t.size.x; SIZE[1] = t.size.y; SIZE[2] = t.size.z;
  if ((rode = a.parent !== null)) { if (worldPosition(t, HERE)) ry = HERE[4]; }
  else if (t.rotation !== undefined) { rx = t.rotation.x; ry = t.rotation.y; rz = t.rotation.z; }
  HERE[4] = ry; HERE[5] = rx; HERE[6] = rz; return M;
}
export function turned(T, y, x, z) {
  const cx = Math.cos(x), ux = Math.sin(x), cy = Math.cos(y), uy = Math.sin(y), cz = Math.cos(z), uz = Math.sin(z);
  T[0] = cy * cz + uy * ux * uz; T[1] = -cy * uz + uy * ux * cz; T[2] = uy * cx; T[3] = cx * uz; T[4] = cx * cz; T[5] = -ux; T[6] = -uy * cz + cy * ux * uz; T[7] = uy * uz + cy * ux * cz; T[8] = cy * cx;
}

function differs(r, was) {
  let far = 0, told = true, same = true, way = 0, turn = 0;
  if (r.thing) {
    const h = r.half;
    HERE[7] = SIZE[r.stands ? 1 : 0]; HERE[8] = SIZE[1]; HERE[9] = SIZE[r.stands ? 1 : 2];
    N[7] = far = Math.hypot(HERE[7] * h[0], HERE[8] * h[1], HERE[9] * h[2]);
  }
  for (let k = 0; k < 12; k++) if (N[was + k] !== HERE[k]) { const d = HERE[k] - N[was + k]; same = false; if (k === 0 || k > 9) told = false; else if (k < 4) way += d * d; else turn += k < 7 ? 2 * Math.abs(Math.sin(d / 2)) : Math.abs(d) / (HERE[k] || 1); }
  N[8] = turn; return same ? 0 : !told ? 3 : turn * far + Math.sqrt(way) < STEP ? 1 : 2;
}
function tells(r, n, moving = false, M = !r.thing ? 255 : n === 0 ? kindOf(r.of) : stood(r.of), lies = false) {
  const t = r.of; if (M < 0) { n = 0; M = ~M; } const b = r.id, was = b + 7, kind = r.levels | (M << 8); let far = 0;
  if (n === 0) { if (N[was + 10] === 0 && N[was + 11] === kind) return; N.fill(0, was, was + 11); N[was + 11] = kind; }
  else {
    if (!r.thing) { HERE.fill(0, 4); HERE[0] = t.space; HERE[1] = t.x; HERE[2] = t.y; HERE[3] = t.z; }
    HERE[10] = n; HERE[11] = kind;
    const d = differs(r, was), told = d < 3; if (d === 0) return;
    if (r.thing && !lies) {
      if (d === 1 && (r.mover === null || r.lain)) return;
      far = +N[7];
      
      if (r.mover !== null && !told) stops_(r);
      if (r.mover !== null || ((told || moving) && movers.length < MOST && becomes(r, n, 2 * far))) { if (r.lain) lifts(r); N.set(HERE, was); goes(r, far); return; }
      
      if (told || moving) { r.goes = time.now; gone_.push(r); soon = 0; tells(r, 0); return; }
    }
    
    if (r.thing && !known.has(n)) return;
    N.set(HERE, was);
  }
  
  const at = rowed(b, was, r.thing); rn++;
  if (r.thing) touches(r, at, n);
}


function touches(r, at, n) {
  const b = r.id;
  serial++; r.told = serial; stir = true;
  N[0] = N[b + 7];
  if (n) placeBox(N, 1, known.get(n).box, rows, at);
  for (let l = 0; l < LEVELS; l++) if ((r.levels >> l) & 1) { if (N[b] !== 0) stirs(l, b); if (n !== 0) stirs(l, 0); }
  N.copyWithin(b, 0, 7);
  
  if (n === 0) leaves(r); else { if (!(r["lateAt"] >= 0)) { r["lateAt"] = late.length; late.push(r); } if (homeOf(r)) leaves(r); else gives(r); }
}

function gives(r) {
  if (!outBinned && !syncOut()) return;
  const i = r.lateAt, o = OUT_BA + 8 * i, a = r.id + 7, s = r.of.size; if (!shaped.out || i < 0 || i >= OUT_MOVERS) return;
  if (s === undefined || N[a] !== SIG[3]) sdfOut[o + 4] = -1;
  else {
    const ry = N[a + 4], cs = Math.cos(ry), sn = Math.sin(ry);
    sdfOut[o] = N[a + 1]; sdfOut[o + 1] = N[a + 2] + s.y / 2; sdfOut[o + 2] = N[a + 3]; sdfOut[o + 3] = cs;
    sdfOut[o + 4] = s.x / 2; sdfOut[o + 5] = sn; sdfOut[o + 6] = s.z / 2; sdfOut[o + 7] = 0;
  }
  if (i < outLo) outLo = i; if (i > outHi) outHi = i; outDirty = true;
}
function leaves(r) { const i = r.lateAt; unowed(late, r, "lateAt"); if (r.lain) stops_(r); if (i >= 0) { outDirty = true; if (i < late.length) gives(late[i]); } }
function buildOut() {
  if (!outBinned && !syncOut()) return;
  outDirty = false; if (!shaped.out) return;
  const n = Math.min(late.length, OUT_MOVERS);
  if (n === 0) { if (sdfOutI[3] !== 0) { sdfOutI[2] = sdfOutI[3] = 0; gpu.writeBuffer(sdfOut, 0, 4); } outLo = Infinity; outHi = -1; return; }
  const gx = (outGx = Math.floor(focusPlace[1] / OUT_CELL) - (OUT_GRID >> 1)), gz = (outGz = Math.floor(focusPlace[3] / OUT_CELL) - (OUT_GRID >> 1));
  sdfOutU.fill(0, 4, OUT_LA);
  let wide = 0, used = 0, live = 0;
  for (let i = 0; i < n; i++) {
    const o = OUT_BA + 8 * i, sx = sdfOut[o + 4]; if (sx < 0) continue;
    live++;
    const x = sdfOut[o], z = sdfOut[o + 2], cs = Math.abs(sdfOut[o + 3]), sn = Math.abs(sdfOut[o + 5]), sz = sdfOut[o + 6];
    const rx = cs * sx + sn * sz + 1e-3, rz = sn * sx + cs * sz + 1e-3;
    const x0 = Math.floor((x - rx) / OUT_CELL) - gx, x1 = Math.floor((x + rx) / OUT_CELL) - gx, z0 = Math.floor((z - rz) / OUT_CELL) - gz, z1 = Math.floor((z + rz) / OUT_CELL) - gz;
    const cellsN = (x1 - x0 + 1) * (z1 - z0 + 1);
    if (x0 >= 0 && x1 < OUT_GRID && z0 >= 0 && z1 < OUT_GRID && cellsN <= 4 && used + cellsN + (n - 1 - i) <= OUT_LINKS) {
      for (let cz = z0; cz <= z1; cz++) for (let cx = x0; cx <= x1; cx++) { const c = 8 + cx + OUT_GRID * cz; sdfOutU[OUT_LA + used] = i | (sdfOutH[c] << 16); sdfOutH[c] = ++used; }
    } else { sdfOutU[OUT_LA + used] = i | (wide << 16); wide = ++used; }
  }
  sdfOutI[0] = gx; sdfOutI[1] = gz; sdfOutI[2] = wide; sdfOutI[3] = live;
  gpu.writeBuffer(sdfOut, 0, OUT_LA + used);
  if (outHi >= outLo && outLo < n) gpu.writeBuffer(sdfOut, OUT_BA + 8 * outLo, 8 * (Math.min(outHi, n - 1) - outLo + 1));
  outLo = Infinity; outHi = -1;
}

function lays(r) { if (!known.has(r.n)) return; liesBy(r); N.fill(0, r.id + 7, r.id + REC); tells(r, r.n, false, undefined, true); r.lain = true; if (!(r.lateAt >= 0)) stops_(r); }
function lifts(r) { r.lain = false; tells(r, 0); N[8] = 1; }
const flush = () => { if (ln !== 0) { says([5, LET.slice(0, ln)]); ln = 0; } if (rn !== 0) { says([3, rows.slice(0, 16 * rn)]); rn = 0; } };

function stirs(l, o) {
  const c = CELL[l], e = REACH * c, bw = B * c, x0 = N[o + 1] - e, y0 = N[o + 2] - e, z0 = N[o + 3] - e, x1 = N[o + 4] + e, y1 = N[o + 5] + e, z1 = N[o + 6] + e, n = inBox(N, o, l, REACH);
  for (let k = 0; k < n; k++) { const g = IN[k]; dues(g, brickOf(x0, bw, g.rx), brickOf(y0, bw, g.ry), brickOf(z0, bw, g.rz), brickOf(x1, bw, g.rx), brickOf(y1, bw, g.ry), brickOf(z1, bw, g.rz), false); }
}


function keeps(n, land, then, of = null) {
  let k = known.get(n);
  if (k === undefined) { known.set(n, (k = { n, land, of, refs: 1, sent: false, after: [then], subs: [] })); return brings(k); }
  k.refs++; if (k.sent) then(0); else k.after.push(then);
}
function brings(k) {
  const { n } = k, had = k.subs.splice(0), over = (how) => { if (how !== 0) { known.delete(n); unforms(n); } const A = k.after.splice(0); for (let i = 0; i < A.length; i++) (0, A[i])(how); for (let i = 0; i < had.length; i++) drops(had[i]); };
  gpu.readMesh(n, null).then((m) => {
    if (known.get(n) !== k) return;
    if (m === null) return over(2);
    const copies = m.instances;
    k.received = (failed = false) => {
      k.received = null;
      if (failed) return over(1);
      k.sent = true; over(0);
      if (known.get(n) !== k) return;
      if (k.refs === 0) return lapses(k);
      for (const [mesh, places] of copies) gpu.mesh(mesh, undefined, 1).then((n2) => {
        if (n2 !== 0 && known.get(n) === k) keeps(n2, false, (how) => {
          if (how !== 0 || known.get(n) !== k) { drops(n2); return; }
          k.subs.push(n2); says([6, n, n2, places], [places.buffer]);
        });
      });
    };
    says([1, n, m.vertices, k.land], [m.vertices.buffer]);
    if (k.land) k.received();
  }, () => { if (known.get(n) === k) over(1); });
}


function measured([kind, n, box]) {
  const k = known.get(n);
  if (!k) return;
  if (k.land) { const t = k.of; anews(t.space, t.x, t.y, t.z, t.x + t.size, t.y + t.size, t.z + t.size); return; }
  if (!box) return k.received?.(true);
  k.box = box;
  const h = k.half ??= new Float64Array(3);
  for (let a = 0; a < 3; a++) h[a] = Math.max(-box[a], box[3 + a]);
  if (kind === 1) { k.received?.(); return; }
  
  
  const recs = recsOf(k);
  for (const r of recs) if (r.mover !== null) stops_(r);
  unforms(n);
  for (const r of recs) {
    const b = r.id;
    if (N[b]) touches(r, rowed(b, b + 7, true), n);
    else if (N[b + 17] === n) { N[b + 17] = 0; tells(r, n, true); }
  }
}
function lapses(k) { known.delete(k.n); unforms(k.n); says([2, k.n]); for (const n2 of k.subs) drops(n2); }
function drops(n) { const k = known.get(n); if (k !== undefined && --k.refs <= 0 && k.sent) lapses(k); }

function asks(r, mesh, lod) {
  const P = gpu.mesh(mesh, r.of, lod); if (P === r.ask) return;
  r.ask = P; asking.add(r); homed(r, false); r.sure = r.older = false;
  P.then((n) => {
    if (r.ask !== P) return;
    r.sure = true; if (n !== 0 && n === r.next) return;
    if (n === 0 || n === r.n) { r.next = 0; if (n !== r.n) takes(r, 0); homes(r); return; }
    r.next = n;
    keeps(n, !r.thing, (how) => {
      if (r.next !== n) { drops(n); return; }
      r.next = 0; if (how === 0) takes(r, n);
      if (r.sure) { if (how === 2) asksAgain(r); else homes(r); } else if (how === 0) { homed(r, true); r.older = true; stir = true; }
    }, r.thing ? null : r.of);
  });
}
const homed = (r, is) => { if (r.home !== is) { r.home = is; for (let by = r.by ?? NONE, k = 0; k < by.length; k++) by[k].away += is ? -1 : 1; } }, homes = (r) => { homed(r, true); r.older = r.fresh = false; unknown.delete(r); asking.delete(r); stir = true; }, asksAgain = (r) => { r.ask = null; if (r.thing) asks(r, r.mesh, 1); else asks(r, r.land.mesh); };

function takes(r, n) { const was = r.n; r.n = n; wears(r, was, n); if (was !== 0 || n !== 0) tells(r, r.held ? 0 : n, r.thing && FIRMS.get(r.of)?.is === 2); if (was !== 0) drops(was); if (r.thing && !r.fresh && !r.held && FIRMS.get(r.of)?.is === 1) saysAt(r.of, FIRMS.get(r.of)); r.fresh = false; }

const recsOf = (k) => (k.recs ??= new Set());
function wears(r, was, n) { if (!r.thing) return; const a = known.get(was), b = known.get(n); if (a !== undefined) recsOf(a).delete(r); if (b !== undefined) { r.half = b.half; recsOf(b).add(r); } }
function ends(r) { const by = r.by; if (by && by !== NONE) { BYS.push(by); r.by = NONE; } recs.delete(r); asking.delete(r); if (unknown.delete(r)) stir = true; leaves(r); r.ask = null; r.next = r.goes = 0; if (r.mover !== null) stops_(r); if (r.n !== 0) { tells(r, 0); wears(r, r.n, 0); drops(r.n); r.n = 0; } freed.push(r.id); }


function anew() {
  for (const [id, J] of jobsOf) for (const g of J.of) if (g.job === id) { const b = g.sent; g.job = 0; dues(g, b[0], b[1], b[2], b[3], b[4], b[5]); }
  jobsOf.clear(); jobs = hands = 0; stir = true; ln = 0;
  for (const B of given.values()) asked_.push(B); given.clear();
  
  
  const restore = (list, tell) => {
    for (const r of list) {
      const k = known.get(r.n);
      if (k?.sent) k.after.push((how) => { if (r.n === k.n) tell(r, how); });
    }
  };
  restore(recs, (r, how) => {
    if (how === 2) { unknown.add(r); asksAgain(r); }
    else if (N[r.id + 17] === r.n && (r.mover === null || r.lain)) { rowed(r.id, r.id + 7, r.thing); rn++; }
  });
  restore(forms.values(), (f) => { const o = rowOf(f.id); rn++; rows.set(f.row, o); });
  for (const k of known.values()) if (k.sent || k.received) {
    k.sent = false; k.received = null; unknown.add(k);
    k.after.push(() => { unknown.delete(k); stir = true; });
    brings(k);
  }
}




const reads = (p) => p.property !== "physics/piece" && (p.mesh !== undefined || p.model !== undefined);
function meets(t) {
  let rs = things.get(t); bodied(t);
  if (boxless(t) || t.at.space === 0 || t.passable || !stops(t)) { if (rs !== NONE || boxless(t)) { if (rs !== undefined) unmeets(t, rs); if (!boxless(t)) things.set(t, NONE); } return; }
  const ps = parts(t); let n = 0, other = false, same = rs !== undefined && rs !== NONE && rs !== FAR;
  for (let k = 0; k < ps.length; k++) if (reads(ps[k])) { if (same && (n >= rs.length || rs[n].mesh !== (ps[k].mesh ?? ps[k].model))) same = false; n++; }
  if (!same || n !== rs.length) {
    other = rs !== undefined && rs !== NONE && rs !== FAR; if (rs !== undefined) { rs.held &&= false; unmeets(t, rs); }
    rs = []; for (let k = 0; k < ps.length; k++) { const p = ps[k]; if (!reads(p)) continue; const r = rec(t, true, (1 << LEVELS) - 1); r.mesh = p.mesh ?? p.model; r.stands = p.model !== undefined; rs.push(r); }
    things.set(t, rs); other ||= FIRMS.get(t)?.is === 0;
  }
  if (!outs(t, rs)) for (const r of rs) asks(r, r.mesh, 1);
  if (other) firmAs(t);
}
function unmeets(t, rs) { if (rs !== NONE && rs !== FAR) for (const r of rs) ends(r); things.delete(t); rs.held === false || ins(t); }
const loops = on("kind", (t) => { const rs = things.get(t); if (rs === NONE) { unmeets(t, rs); finds(t); } else again(t); })?.news;

function finds(t, known = false) {
  if (!known) firms(t);
  const a = t.at, s = t.size; if (a === undefined || s === undefined) return;
  if (t.passable) return meets(t);
  const u = s.x, v = s.y, q = s.z, f = Math.sqrt(u * u + v * v + q * q) / 2, x = a.x, y = a.y, z = a.z; N[0] = a.space; N[1] = x - f; N[2] = y - f; N[3] = z - f; N[4] = x + f; N[5] = y + f; N[6] = z + f;
  if (N[4] > -ALL[0] && N[5] > -ALL[1] && N[6] > -ALL[2] && N[1] < ALL[3] && N[2] < ALL[4] && N[3] < ALL[5]) for (let l = LEVELS; l--; ) if (inBox(N, 0, l, 0) !== 0) { meets(t); return; }
  if (!stops(t)) return meets(t);
  things.set(t, FAR); if (FIRMS.get(t)?.is === 0) firmAs(t);
}

function meetsIn(g) {const $r=$run.rule,$t=$run.thing;try{
  const c = CELL[g.l], w = RC * c, e = (REACH + 1) * c; g.met = NONE;
  if (g.l === LEVELS - 1) {for (const t of $intersectingAt($s0, [g.space, g.rx * w - e, g.ry * w - e, g.rz * w - e, w + 2 * e], "size")) {let $g0=$run.rule=$runs($run.thing=t); const rs = things.get(t); if (rs === undefined || rs === FAR) meets(t); };$run.rule=$r;$run.thing=$t;}
}finally{$run.rule=$r;$run.thing=$t}}



export const out = new Set();
const away = new Set();
const bodied = (t) => { const is = $within("motion/body" , t) && !boxless(t); if (is) out.add(t); else out.delete(t); return is; };
function outs(t, rs) {
  const on = (rs.held = bodied(t) || away.has(t));
  let other = false; for (const r of rs) if (r.held !== on) { other = true; r.held = on; if (on) { r.ask = null; asking.delete(r); r.next = 0; if (r.mover !== null) stops_(r); } else asks(r, r.mesh, 1); if (r.n !== 0) tells(r, on ? 0 : r.n); }
  if (other) firmAs(t);
  if (!on) ins(t);
  return on;
}
export function holds(t, on) { if (on) away.add(t); else away.delete(t); looks(t); }

function looks(t) {
  const rs = things.get(t); if (rs === undefined || rs === NONE || rs === FAR) { bodied(t); const e = FIRMS.get(t); if (e !== undefined && (e.is !== 0) !== grounds(t, e)) firmAs(t); }
  else if (boxless(t)) unmeets(t, rs); else outs(t, rs);
}
const boxless = (t) => t.at === undefined || t.size === undefined, outed = (t, far) => { t["sdf/passed"] = true; if (!far) t["sdf/out"] = true; }, ins = (t) => { $drop(t, "sdf/out"); $drop(t, "sdf/passed"); };
function moved(t) {
  const rs = things.get(t), e = FIRMS.get(t);
  if (e !== undefined && e.went !== time.now) squared(t, true, false, e);
  if (rs === undefined || rs.walk === walk) return;
  if (rs === FAR || rs === NONE || rs.held) { if (!e?.is) outed(t, rs === FAR); return; }
  rs.walk = walk; return rs;
}
function told(t, rs = moved(t), M = rs && stood(t)) {const $r=$run.rule,$t=$run.thing;try{
  if (!rs) return;
  if (M < 0) { unmeets(t, rs); return; }
  $run.rule=2;if (leftAt(rs)) { leaves_(t, rs); return; }
  for (let k = 0; k < rs.length; k++) { const r = rs[k]; if (r.goes !== 0) r.goes = time.now; else if (r.n !== 0) tells(r, r.n, false, M); };$run.rule=$r;
}finally{$run.rule=$r;$run.thing=$t}}

const leftAt = (rs) => !rode && HERE[0] !== eye.space && eye.space !== 0 && canvas.getContext !== undefined && !rs.some((r) => (r.mover === null ? N[r.id] : r.mover.at[0]) === eye.space), leaves_ = (t, rs) => { unmeets(t, rs); things.set(t, FAR); };
function comes(space) {const $r=$run.rule,$t=$run.thing;try{
  for (let k = movers.length - 1; k >= 0; k--) {$run.rule=$r; const t = movers[k]?.of, rs = t === undefined ? undefined : things.get(t); $run.rule=2;if (rs !== undefined && rs !== NONE && rs !== FAR && stood(t) >= 0 && leftAt(rs)) leaves_(t, rs);;$run.rule=$r; };$run.rule=$r;
  SOME.fill(0);
  for (const g of [...regions]) if (g.made && g.space === space) { widens(g); const c = CELL[g.l], w = RC * c, e = (REACH + 1) * c; for (const t of $intersectingAt($s1, [space, g.rx * w - e, g.ry * w - e, g.rz * w - e, w + 2 * e], "size")) {let $g1=$run.rule=$runs($run.thing=t);if (things.get(t) === FAR) meets(t);;};$run.rule=$r;$run.thing=$t; };$run.rule=$r;
}finally{$run.rule=$r;$run.thing=$t}}
function again(t) { const rs = things.get(t); if (rs !== undefined) { firms(t); if (rs !== FAR) meets(t); } }
on("meshed", (mesh, of) => {
  if (of.at !== undefined) { const rs = things.get(of); if (rs !== undefined && rs !== NONE && rs !== FAR) for (const r of rs) if (r.mesh === mesh && !r.held) asks(r, mesh, 1); }
});



const lands_ = new Map(), hides = new Map();
let walk = 0, heard = NaN;

const under = (N, u) => { for (let i = 0; i < 8; i++) { const k = N[i]; if (k) { if (k.on) u.add(k.on); under(k, u); } } };
function nests(e) {
  const a = e.of, q = a.size, x = Math.round(a.x / q), y = Math.round(a.y / q), z = Math.round(a.z / q); let N = lands_.get((e.fn = e.mesh)), u = null, i = a.space;
  if (!N) lands_.set(e.fn, (N = {}));
  for (let j = (25 - Math.log2(q)) | 0; ; j--) {
    N = N[i] ??= { up: N, i, n: 0, on: null }; if (j < 0) break;
    $z(N.n += $adds(1)); if (N.on) (u ??= new Set()).add(N.on); i = ((x >> j) & 1) | (((y >> j) & 1) << 1) | (((z >> j) & 1) << 2);
  }
  if (($z(N.n += $adds(1)) - 1)) under(N, (u ??= new Set())); N.on = e; e.node = N;
  return u;
}
function quits(e) { let N = e.node; for (N.on = null; N.up; N = N.up) if ($z(N.n -= $adds(1)) === 0) N.up[N.i] = undefined; }

function cubeHeard(e, was, again) {
  if (was === null) { const r = e.r; e.hid = true; if (r !== null) { for (let by = r.by ?? NONE, g; (g = by.pop()); ) { if (!r.home) g.away--; stir = true; } e.r = null; ends(r); } quits(e); hides.delete(e); if (hides.size) for (const [o, u] of hides) if (u.delete(e) && u.size === 0) { hides.delete(o); shows(o); } return; }
  if (was === undefined) { const u = nests(e); e.r = null; e.dug = again; if ((e.hid = u !== null)) hides.set(e, u); } else if (e.fn !== e.mesh) { quits(e); nests(e); }
  e.dug ||= again; if (e.r !== null) { if (e.r.by?.length) { e.r.of = e.of; asks(e.r, e.mesh); } else { ends(e.r); e.r = null; } }
  if (!e.hid) shows(e);
}
hearsCubes(cubeHeard);

const GBS = [], comers = [], fresh = [];
const GU = new Float64Array(6), gathersIn = (s) => { for (let i = 0; i < many; i++) gathers(fresh[i], s, 6 * i); }, cut = (a, x) => { const k = a.indexOf(x); if (k >= 0) { a[k] = a[a.length - 1]; a.pop(); } };
let many = 0, coming = 0;
function reach(g, k) { const c = CELL[g.l], d = g.cd, e = (REACH + 2) * c; for (let a = 0; a < 3; a++) { const o = (a === 0 ? g.rx : a === 1 ? g.ry : g.rz) * RC * c; GBS[k + a] = o + d[a] * B * c - e; GBS[k + 3 + a] = o + (d[3 + a] + 1) * B * c + e; } }
function gathers(g, s, k) {
  const o = s.of, q = o.size; if (s.hid || o.space !== g.space || o.x >= GBS[k + 3] || o.x + q <= GBS[k] || o.y >= GBS[k + 4] || o.y + q <= GBS[k + 1] || o.z >= GBS[k + 5] || o.z + q <= GBS[k + 2]) return;
  if (s.r === null) { s.r = rec(o, false, (1 << LEVELS) - 1); s.r.land = s; s.r.by = BYS.pop() ?? []; }
  const r = s.r; g.cubes[g.cubed++] = r; if (r.ask === null) asks(r, s.mesh); if (!r.home) g.away++; (r.by ??= []).push(g);
}

function shows(e) {
  const { size: q, space: s, x: X, y: Y, z: Z } = e.of, cell = e.cell, dug = e.dug, U = X + q, V = Y + q, W = Z + q; if (dug) anews(s, X, Y, Z, U, V, W); e.hid = e.dug = false;
  if (-U >= ALL[0] || -V >= ALL[1] || -W >= ALL[2] || X >= ALL[3] || Y >= ALL[4] || Z >= ALL[5]) return;
  for (let at = near, n = at.length, k = 0; k < n; k += 7) {
    if (X >= at[k + 4] || U <= at[k + 1] || Y >= at[k + 5] || V <= at[k + 2] || Z >= at[k + 6] || W <= at[k + 3] || at[k] !== s) continue;
    const g = regions[k / 7], c = CELL[g.l];
    if (e.r === null && g.cubed >= 0) { comers[coming++] = g; comers[coming++] = e; stir = true; }
    if (!dug && g.top < Infinity && (g.top <= cell || g.top <= c)) continue;
    const bw = B * c, f = REACH * c, w = RC * c, x = g.rx * w, y = g.ry * w, z = g.rz * w;
    if (X - f >= x + w || U + f <= x || Y - f >= y + w || V + f <= y || Z - f >= z + w || W + f <= z) continue;
    let owed = dug ? 2 : 0;
    if (!(owed || X >= x + w || U <= x || Y >= y + w || V <= y || Z >= z + w || W <= z)) {
      const t = c / 1024, u = Math.max(U - t, x), v = Math.max(V - t, y), h = Math.max(W - t, z);
      for (let bz = 0, zb = z; bz < RB && owed < 2; bz++, zb += bw) if (zb + bw > Z && zb <= h) for (let by = 0, yb = y; by < RB && owed < 2; by++, yb += bw) if (yb + bw > Y && yb <= v) for (let bx = 0, xb = x; bx < RB; bx++, xb += bw) if (xb + bw > X && xb <= u) { const p = g.plain[bx + RB * (by + RB * bz)]; if (p === Infinity) { owed = 2; break; } if (cell < p && p > c) owed = 1; }
      if (owed === 1) { dues(g, brickOf(X, bw, g.rx), brickOf(Y, bw, g.ry), brickOf(Z, bw, g.rz), brickOf(U - t, bw, g.rx), brickOf(V - t, bw, g.ry), brickOf(W - t, bw, g.rz)); }
    }
    if (owed === 2) { dues(g, brickOf(X - f, bw, g.rx), brickOf(Y - f, bw, g.ry), brickOf(Z - f, bw, g.rz), brickOf(U + f, bw, g.rx), brickOf(V + f, bw, g.ry), brickOf(W + f, bw, g.rz)); }
  }
}

function ready(n) {
  let m = 0;
  for (let k = 0; k <= n; k++) {
    const g = wanted[k];
    if (m && (k === n || g.l !== fresh[0].l)) { many = m; m = 0; cubesOver(fresh[0].space, GU[0], GU[2], GU[3], GU[5], gathersIn, GU[1], GU[4]); }
    if (k === n || g.job !== 0 || g.due[0] < 0) continue;
    if (g.met === null) meetsIn(g);
    const d = g.earth, at = g.cd; if (!(d?.[0] >= 0) || (g.cubed >= 0 && g.away >= 0 && at[0] === d[0] && at[1] === d[1] && at[2] === d[2] && at[3] === d[3] && at[4] === d[4] && at[5] === d[5])) continue;
    frees(g); g.cubes ??= []; g.cubed = g.away = 0; at.set(d); fresh[m] = g; reach(g, 6 * m);
    for (let a = 0; a < 6; a++) { const v = GBS[6 * m + a]; if (!m || (a < 3 ? v < GU[a] : v > GU[a])) GU[a] = v; }
    m++;
  }
}
function frees(g) { const c = g.cubes; for (let k = 0; k < g.cubed; k++) cut(c[k].by ?? NONE, g); c?.fill(null, 0, g.cubed); g.cubed = -1; }

function made(g) {
  if (!(g.cubed >= 0)) return;
  const c = CELL[g.l], bw = B * c, s = g.laid, all = 0.999 * bw ** 3, C = g.cubes, cn = g.cubed, P = g.plain;
  if (s[0] >= 0) for (let bz = s[2]; bz <= s[5]; bz++) for (let by = s[1]; by <= s[4]; by++) for (let bx = s[0]; bx <= s[3]; bx++) {
    const x = (g.rx * RB + bx) * bw, y = (g.ry * RB + by) * bw, z = (g.rz * RB + bz) * bw, i = bx + RB * (by + RB * bz); let fills = (P[i] = 0);
    for (let k = 0; k < cn; k++) {
      const r = C[k], o = r.of, q = o.size; if (r.ask === null || o.x >= x + bw || o.x + q <= x || o.y >= y + bw || o.y + q <= y || o.z >= z + bw || o.z + q <= z) continue;
      if (r.land.cell > P[i]) P[i] = r.land.cell;
      fills += Math.max(0, Math.min(x + bw, o.x + q) - Math.max(x, o.x)) * Math.max(0, Math.min(y + bw, o.y + q) - Math.max(y, o.y)) * Math.max(0, Math.min(z + bw, o.z + q) - Math.max(z, o.z));
    }
    if (fills < all) P[i] = Infinity;
  }
  let t = 0; for (let i = 64; i--; ) if (P[i] > t) t = P[i];
  g.top = t;
  for (let k = 0; k < cn; k++) if (C[k].older && C[k].ask !== null) { const o = C[k].of, q = o.size, f = REACH * c; dues(g, brickOf(o.x - f, bw, g.rx), brickOf(o.y - f, bw, g.ry), brickOf(o.z - f, bw, g.rz), brickOf(o.x + q + f, bw, g.rx), brickOf(o.y + q + f, bw, g.ry), brickOf(o.z + q + f, bw, g.rz)); }
}
const rests = (g) => { g.job = 0; if (earthOf(g)[0] < 0) frees(g); };



const NB = 2 * RB + 1;
const MASK = new Uint8Array(NB ** 3), JOBS = [0, 0].map(() => ({ of: [], box: new Int32Array(6) }));
function sends() {
  for (let k = 0; k < coming; k += 2) { const g = comers[k], s = comers[k + 1]; if (g.cubed >= 0 && !s.r?.by?.includes(g)) { reach(g, 0); gathers(g, s, 0); } }
  coming = 0;
  let stall = false;
  while (jobs < 2 && unknown.size === 0) {
    
    let best = null, n = 0; stall = false; ready(eyes);
    for (let k = 0, run = null, held = false; k < wn; k++) {
      const g = wanted[k];
      if (g.job === 0 && g.due[0] >= 0) { if (g.earth?.[0] >= 0 && g.away > 0) held = true; if (run === null || ASK[g.o + 1] < ASK[run.o + 1]) run = g; }
      if (k + 1 < wn && wanted[k + 1].l === g.l && wanted[k + 1].space === g.space) continue;
      if (held) stall = true; else if (run !== null && (best === null || ASK[run.o + 1] < ASK[best.o + 1])) best = run;
      run = null; held = false;
    }
    if (!drew || best === null) break;
    const J = JOBS[+jobsOf.has(JOBS[0].id)], of = J.of, b = J.box; let m = 1; of[0] = best;
    for (let k = 0; k < wn; k++) { const g = wanted[k]; if (g !== best && g.l === best.l && g.space === best.space && g.job === 0 && g.due[0] >= 0) of[m++] = g; }
    for (;;) {
      n = 0;
      for (let k = 0; k < m; k++) {
        const g = of[k], d = g.due; n += (d[3] - d[0] + 1) * (d[4] - d[1] + 1) * (d[5] - d[2] + 1);
        for (let a = 0; a < 3; a++) { const o = RB * (a === 0 ? g.rx : a === 1 ? g.ry : g.rz); if (k === 0 || o + d[a] < b[a]) b[a] = o + d[a]; if (k === 0 || o + d[3 + a] > b[3 + a]) b[3 + a] = o + d[3 + a]; }
      }
      const x = b[3] - b[0] + 1, y = b[4] - b[1] + 1, z = b[5] - b[2] + 1;
      if (m === 1 || (x * y * z === n && x <= NB && y <= NB && z <= NB)) break;
      m = 1;
    }
    let came = false; n = 0; for (let k = 0; k < m; k++) { n += bare(of[k]); if (!of[k].made) came = true; }
    if (!roomFor(n, came)) break;
    const id = (J.id = ++serial); jobsOf.set(id, J); J.n = n; jobs++; hands += n;
    const nx = b[3] - b[0] + 1, ny = b[4] - b[1] + 1, mask = best.space < 0 ? undefined : MASK.fill(0, 0, nx * ny * (b[5] - b[2] + 1));
    for (let k = 0; k < m; k++) {
      const g = of[k], a = (g.laid ??= new Int32Array(6)); a.set(earthOf(g)); g.earth[0] = -1; g.job = id; g.sent.set(g.due); g.due[0] = -1; if (a[0] < 0 || mask === undefined) continue;
      const x = g.rx * RB - b[0], y = g.ry * RB - b[1], z = g.rz * RB - b[2]; for (let bz = a[2]; bz <= a[5]; bz++) for (let by = a[1]; by <= a[4]; by++) for (let bx = a[0]; bx <= a[3]; bx++) mask[x + bx + nx * (y + by + ny * (z + bz))] = 1;
    }
    flush(); says([4, id, best.l, best.space, b[0], b[1], b[2], b[3], b[4], b[5], mask, 2]);
    
    for (let k = 0; k < m; k++) made(of[k]);
  }
  news.rests = owes.rests = jobs === 0 && unknown.size === 0 && !stall && drew; flush();
}

function owing(waits) { let n = +(stir || !news.rests); if (n) for (let k = 0; k < wn; k++) n += +(wanted[k].due[0] >= 0); for (const r of asking) n += +(typeof r.mesh !== "string" || waits(r.mesh)); return n; }



const WALKS = [gones, lessened, moves, changes, firmed, crosses, settles], movedAll = () => { walk++; for (let k = 0; k < 7; k++) { const f = WALKS[k]; f(); } };
$run.rule=2;if (canvas.getContext === undefined) on("flush", movedAll);
function gones() {const $r=$run.rule,$t=$run.thing;try{
  for (const t of $goneAt($s2, "size")) {let $g2=$run.rule=$runs($run.thing=t); out.delete(t); squared(t, false); const rs = things.get(t); if (rs !== undefined) unmeets(t, rs); };$run.rule=$r;$run.thing=$t;
  for (const t of $goneAt($s3, "passable")) {let $g3=$run.rule=$runs($run.thing=t);again(t);;};$run.rule=$r;$run.thing=$t;
}finally{$run.rule=$r;$run.thing=$t}}

function lessened() {const $r=$run.rule,$t=$run.thing;try{ if (ears.length > 0) {for (const t of $goneAt($s4, "physics/body")) {let $g4=$run.rule=$runs($run.thing=t);if (FIRMS.get(t)?.wall) firms(t);;};$run.rule=$r;$run.thing=$t;} }finally{$run.rule=$r;$run.thing=$t}}
function firmed() {const $r=$run.rule,$t=$run.thing;try{ $run.rule=2;if (ears.length > 0 && !unseen()) {for (const t of $changedAt($s5, 0, "physics/body")) {$run.thing=t;if (shape(t) === null) firms(t);;};$run.thing=$t;};$run.rule=$r; }finally{$run.rule=$r;$run.thing=$t}}
const unseen = () => eye.space === 0 && canvas.getContext !== undefined, opened = () => canvas.opened;

function moves() {const $r=$run.rule,$t=$run.thing;try{ $run.rule=2;if (!unseen()) {for (const t of $changedAt($s6, 0, "at", "size", { not: "sdf/passed" })) {$run.thing=t; const rs = moved(t), s = t.size, q = t.rotation; if (rs && !(rode = t.at.parent !== null)) { worldPosition(t, HERE); SIZE[0] = s.x; SIZE[1] = s.y; SIZE[2] = s.z; HERE[5] = q?.x ?? 0; HERE[6] = q?.z ?? 0; told(t, rs, t.matter === undefined ? 0 : MATTER[t.matter] + 1); } else if (rs) told(t, rs); };$run.thing=$t;};$run.rule=$r; }finally{$run.rule=$r;$run.thing=$t}}
function changes() {const $r=$run.rule,$t=$run.thing;try{
  if (unseen()) return;
  $run.rule=2;for (const t of $changedAt($s7, 0, "rotation", "size", { not: "sdf/passed" })) {$run.thing=t;told(t);;};$run.thing=$t;
  for (const t of $changedAt($s8, 0, "matter")) {$run.thing=t;told(t);;};$run.thing=$t;;$run.rule=$r;
}finally{$run.rule=$r;$run.thing=$t}}
function crosses() {const $r=$run.rule,$t=$run.thing;try{
  if (unseen()) return;
  $run.rule=2;for (const t of $crossedAt($s9, "at", "size", { not: "sdf/out" })) {$run.thing=t; const rs = things.get(t); if (FIRMS.has(t)) squared(t, true); if (rs === FAR || rs === undefined) finds(t, rs === FAR); };$run.thing=$t;
  for (const t of $changedAt($s10, 0, "passable")) {$run.thing=t;again(t);;};$run.thing=$t;;$run.rule=$r;
}finally{$run.rule=$r;$run.thing=$t}}
canvas.getContext === undefined || on("draw", () =>{const $r=$run.rule,$t=$run.thing;try{$run.rule=2;return  drawn();}finally{$run.rule=$r;$run.thing=$t}});
function drawn() {const $r=$run.rule,$t=$run.thing;try{
  if (!pagedReady && !syncAtlas()) return;
  if (!outBinned) syncOut();
  $run.rule=2;const now = loops?.("sdf/sdf.js"), space = eye.space, walks = now !== heard || asked_.length + rn + ln || time.now >= soon; if (walks) { heard = space ? now ?? NaN : NaN; movedAll(); } if (!space) return;
  
  const there = SIG[3] === space; let went = !there || SIG[4] !== from; if (went) { SIG[3] = space; SIG[4] = from; } if (!there) { comes(space); gave = -1; }
  if (eye.looks !== looked) { looked = eye.looks | 0; for (let a = 0; a < 3; a++) { const v = Math.floor(focusPlace[a + 1] / (B * CELL[0])); if (SIG[a] !== v) { SIG[a] = v; went = true; } } }
  if (!drew && opened()) drew = stir = true;
  if (!went && !stir) return rowHi >= rowLo ? near_() : news.rests && !walks && time.now + STILL / 2 < soon ? "tick" : void 0;
  
  const ex = focusPlace[1], ey = focusPlace[2], ez = focusPlace[3];
  for (let k = 0; k < wn; k++) if (wanted[k].due[0] >= 0) left.push(wanted[k]);
  frame++; if (went) stands(space); near_();
  
  if (went) { for (let k = 0; k < eyes; k++) stood_[k] = wanted[k]; wn = 0; AT[3] = ex; AT[4] = ey; AT[5] = ez; AT[6] = -Infinity; AT[7] = Infinity; for (let l = from; l < LEVELS; l++) wants(space, l); for (let k = 0; k < eyes; k++) if (ASK[stood_[k].o] < frame) forgets(stood_[k], NOTHING); eyes = wn; } else for (wn = 0; wn < eyes; wn++) ASK[wanted[wn].o] = frame;
  
  for (let k = 0; k < movers.length; k++) {
    const m = movers[k].mover, i = -m.space - MOVED, o = LEVELS * i; seeks(m); const a = m.at;
    if (FA[i] !== frame) { FA[i] = frame; FN[o] = FN[o + 1] = FN[o + 2] = FN[o + 3] = Infinity; }
    for (let l = from; l < LEVELS; l++) if ((a[4] >> l) & 1 && a[5] < FN[o + l]) { FN[o + l] = a[5]; FB[o + l] = k; }
  }
  for (let i = 0, o = 0; i < formOf.length; i++, o += LEVELS) {
    const F = formOf[i]; if (FA[i] !== frame) continue;
    for (let l = 0; l < LEVELS; l++) {
      if (FN[o + l] === Infinity) continue;
      const m = movers[FB[o + l]].mover, a = m.at, T = m.turn, qx = ex - a[1], qy = ey - a[2], qz = ez - a[3], e = m.radius / m.k + REACH * CELL[l];
      AT[3] = MID + T[0] * qx + T[3] * qy + T[6] * qz; AT[4] = MID + T[1] * qx + T[4] * qy + T[7] * qz; AT[5] = MID + T[2] * qx + T[5] * qy + T[8] * qz; AT[6] = Math.max(MID - e, F.lo[l] * (RC * CELL[l])); AT[7] = MID + e;
      if (!holdsAt(F, l)) { if (l + 1 < LEVELS && FN[o + l] < FN[o + l + 1]) { FN[o + l + 1] = FN[o + l]; FB[o + l + 1] = FB[o + l]; } continue; }
      wants(F.space, l);
    }
  }
  stir = false; tends();;$run.rule=$r;
}finally{$run.rule=$r;$run.thing=$t}}
function tends() {
  for (let i = left.length - 1; i >= 0; i--) { const g = left[i], old = ASK[g.o] < frame; if (g.job !== 0 && old) continue; left[i] = left[left.length - 1]; left.pop(); if (g.made && old && g.due[0] >= 0) lets(g); }
  
  for (let i = pending.length - 1; i >= 0; i--) { const g = pending[i]; if (!g.made && (ASK[g.o] >= frame || g.job !== 0)) continue; pending[i] = pending[pending.length - 1]; pending.pop(); if (!g.made) lets(g); }
  sends();
  
  if (late.length > 0 && (Math.floor(focusPlace[1] / OUT_CELL) - (OUT_GRID >> 1) !== outGx || Math.floor(focusPlace[3] / OUT_CELL) - (OUT_GRID >> 1) !== outGz)) outDirty = true;
  const was = gave; if (was === (gave = serial + landings + shaped.out / 2)) { if (outDirty) buildOut(); return; }
  if (was < 0 || was % 1 !== gave % 1) for (let i = late.length - 1; i >= 0; i--) { const r = late[i]; r.lateAt = i; if (homeOf(r)) leaves(r); else gives(r); }
  ripe = idle;
  for (let k = waited.length - 2; k >= 0; k -= 2) {
    const g = waited[k], r = waited[k + 1]; if (g.due[0] >= 0 || g.job !== 0) continue;
    const b = waited.pop(), a = waited.pop(); if (k < waited.length) { waited[k] = a; waited[k + 1] = b; }
    if (r.waits === g) { r.waits = null; if (r.lateAt >= 0 && homeOf(r)) leaves(r); }
  }
  if (outDirty) buildOut();
}

function homeOf(r) {
  const b = r.id;
  for (let l = 0; l < LEVELS; l++) { const n = inBox(N, b, l, 0); for (let k = 0; k < n; k++) { const g = IN[k]; if (g.due[0] >= 0 || g.job > r.told) { if (r.waits !== g) { r.waits = g; waited.push(g, r); } return false; } } }
  return true;
}





const gone_ = [], going = [], goers = [], ears = [], asked_ = [], given = new Map();
let gives_ = 0, filed = false, soon = 0;
const stays = (at, by) => time.now - at < by && (soon = Math.min(soon, at + by));
function anews(space, x0, y0, z0, x1, y1, z1, t, goes) { if (space >= 0) for (const f of ears) f(space, x0, y0, z0, x1, y1, z1, t, goes); }
export function hears(f) { ears.push(f); filed = false; heard = NaN; on("end", () => { const k = ears.indexOf(f); if (k >= 0) ears.splice(k, 1); }); }
export function standing(box, then, least) { asked_.push({ box, then, least, met: null, came: false }); }



const FIRMS = new Map(), FILED = new Map(), POSE = new Float64Array(10), squareOf = (x, z) => (x + 4194304) * 8388608 + z + 4194304;

const walled = (t) => t["physics/body"]?.fixed === true && shape(t) === null && groupOf(t) !== 0;

function firms(t) {
  if (ears.length === 0) return false;
  const is = !t.passable && !boxless(t) && (stops(t) || walled(t)); squared(t, is, true);
  return is;
}

const grounds = (t, e) => { if (e.wall) return true; if (away.has(t) || $within("motion/body" , t)) return false; const rs = things.get(t); return rs === FAR || (rs !== undefined && rs.length > 0); };

function posed(t, at) {
  const P = POSE; let other = false; for (let k = 4; k--; ) P[k] = HERE[k];
  stood(t); P[4] = HERE[5]; P[5] = HERE[4]; P[6] = HERE[6]; P.set(SIZE, 7);
  for (let k = 0; k < 10; k++) if (at[k] !== P[k]) other = true;
  return other;
}

function saysAt(t, e, goes) { const p = e.at, rs = things.get(t), f = Math.hypot(p[7], p[8], p[9]) / 2 + (rs !== undefined && rs.some((r) => r.stands) ? 2 * p[8] : 0); anews(p[0], p[1] - f, p[2] - f, p[3] - f, p[1] + f, p[2] + f, p[3] + f, goes === undefined ? undefined : t, goes); }

function lies_(t, e, is = 1) { ins(t); e.at ??= new Float64Array(10); files(t, e, levelOf(t)); if (posed(t, e.at)) e.at.set(POSE); e.is = is; }

function firmAs(t) {
  const e = FIRMS.get(t); if (e === undefined) return; const on = grounds(t, e);
  if (e.is > 1) { if (!on) e.is = 0; return; }
  if (e.is === 1) { saysAt(t, e); if (!on) e.is = 0; } else if (on && worldPosition(t, HERE)) { lies_(t, e, 3); e.went = time.now; goers.push(t); soon = 0; }
}

const levelOf = (t) => Math.max(3, Math.ceil(Math.log2(Math.hypot(t.size.x, t.size.y, t.size.z))));
function unfiles(t, e) { if (e.S === null) return; e.S.delete(t); if (e.S.size === 0) e.of?.delete(e.k); }
function files(t, e, l) {
  const w = 1 << l, space = HERE[0], x = Math.floor(HERE[1] / w), z = Math.floor(HERE[3] / w); if (e.l === l && e.space === space && e.x === x && e.z === z && e.S !== null) return;
  unfiles(t, e); e.l = l; e.space = space; e.x = x; e.z = z; e.k = squareOf(x, z);
  let A = FILED.get(space); if (A === undefined) FILED.set(space, (A = new Map())); e.of = A.get(l); if (e.of === undefined) A.set(l, (e.of = new Map())); e.S = e.of.get(e.k); if (e.S === undefined) e.of.set(e.k, (e.S = new Set())); e.S.add(t);
}

function squared(t, is, said = false, e = FIRMS.get(t)) {
  
  if (is && !said && e !== undefined && (e.is === 0 || (e.is === 2 && t.at !== undefined && t.at.parent === null))) { e.went = time.now; return; }
  if (!is || !worldPosition(t, HERE)) { if (e === undefined) return; FIRMS.delete(t); unfiles(t, e); if (e.is === 1) saysAt(t, e, true); else if (e.is === 2) anews(0, 0, 0, 0, 0, 0, 0, t, true); return; }
  if (e === undefined) FIRMS.set(t, (e = { l: -1, space: 0, x: 0, z: 0, of: null, k: 0, S: null, wall: false, is: 0, went: 0, at: null, wait: STILL, laid: 0 }));
  files(t, e, said || !(e.l >= 0) ? levelOf(t) : e.l);
  if (said) { const wall = walled(t); if (wall !== e.wall) { e.wall = wall; firmAs(t); } }
  const at = e.at; if (e.is === 0) return;
  
  if (e.is === 2 && (at[1] !== HERE[1] || at[2] !== HERE[2] || at[3] !== HERE[3] || at[0] !== HERE[0])) { at[0] = HERE[0]; at[1] = HERE[1]; at[2] = HERE[2]; at[3] = HERE[3]; e.went = time.now; return; }
  if (!posed(t, at)) return;
  if (e.is === 1) { setsOut(e); saysAt(t, e, true); goers.push(t); soon = 0; }
  e.is = 2;
  e.went = time.now; at.set(POSE);
}

function solidIn({ box: [space, x0, y0, z0, x1, y1, z1], least }) {
  const all = [], adds = (S) => {
    if (S !== undefined) for (const t of S) {
      if (FIRMS.get(t).is === 2 || t.at === undefined || t.size === undefined || !worldPosition(t, HERE) || !(t.size.x >= least || t.size.y >= least || t.size.z >= least)) continue;
      const r = Math.hypot(t.size.x, t.size.y, t.size.z) / 2, dx = Math.max(x0 - HERE[1], 0, HERE[1] - x1), dy = Math.max(y0 - HERE[2], 0, HERE[2] - y1), dz = Math.max(z0 - HERE[3], 0, HERE[3] - z1); if (dx * dx + dy * dy + dz * dz <= r * r) all.push([t, HERE[1], HERE[2], HERE[3]]);
    }
  };
  
  const A = FILED.get(space); if (A !== undefined) for (const [l, C] of A) {
    const w = 2 ** l, a0 = regionIn(x0 - w / 2, w, 0), a1 = regionIn(x1 + w / 2, w, 1), b0 = regionIn(z0 - w / 2, w, 0), b1 = regionIn(z1 + w / 2, w, 1), v = (a1 - a0 + 1) * (b1 - b0 + 1); if (w < least) continue;
    if (!(v > 0 && v <= C.size)) for (const S of C.values()) adds(S); else for (let b = b0; b <= b1; b++) for (let a = a0; a <= a1; a++) adds(C.get(squareOf(a, b)));
  }
  
  return all.sort((a, b) => a[1] - b[1] || a[2] - b[2] || a[3] - b[3]).map((a) => a[0]);
}

const QUADS = [[0, 1, 3, 2], [4, 6, 7, 5], [0, 4, 5, 1], [2, 3, 7, 6], [0, 2, 6, 4], [1, 5, 7, 3]];
function boxesOf(B) {
  const all = [], C = new Float64Array(24), [, x0, y0, z0] = B.box;
  for (const t of B.walls) {
    if (t.at === undefined || t.size === undefined || t.passable || t.at.space !== B.box[0] || FIRMS.get(t)?.is !== 1) continue;
    stood(t); turned(TURN, HERE[4], HERE[5], HERE[6]);
    for (let k = 0; k < 8; k++) { const a = ((k & 1) - 0.5) * t.size.x, b = (((k >> 1) & 1) - 0.5) * t.size.y, c = ((k >> 2) - 0.5) * t.size.z; C[3 * k] = HERE[1] - x0 + TURN[0] * a + TURN[1] * b + TURN[2] * c; C[3 * k + 1] = HERE[2] - y0 + TURN[3] * a + TURN[4] * b + TURN[5] * c; C[3 * k + 2] = HERE[3] - z0 + TURN[6] * a + TURN[7] * b + TURN[8] * c; }
    for (const [a, b, c, d] of QUADS) for (const k of [a, c, b, a, d, c]) all.push(C[3 * k], C[3 * k + 1], C[3 * k + 2]);
  }
  return Float32Array.from(all);
}
function answered(B, T) { if (B.walls.length === 0) { B.then(T); return; } const X = boxesOf(B), A = new Float32Array(T.length + X.length); A.set(T); A.set(X, T.length); B.then(A); }
function settles() {const $r=$run.rule,$t=$run.thing;try{
  soon = Infinity;
  for (let k = gone_.length - 1; k >= 0; k--) { const r = gone_[k]; if (r.goes !== 0 && stays(r.goes, STILL)) continue; gone_[k] = gone_[gone_.length - 1]; gone_.pop(); if (r.goes === 0) continue; r.goes = 0; if (r.n !== 0 && !r.held) tells(r, r.n); }
  for (let k = going.length - 1; k >= 0; k--) { const r = going[k], m = r.mover; if (m !== null && m.going && stays(m.still, r.wait)) continue; going[k] = going[going.length - 1]; going.pop(); if (m === null || !m.going) continue; m.going = false; if (r.n !== 0 && !r.held) lays(r); }
  
  if (!filed && ears.length > 0) { filed = true; for (const t of $havingAt($s11, "at", "size")) {let $g11=$run.rule=$runs($run.thing=t); firms(t); const e = FIRMS.get(t); if (e !== undefined && e.is === 0 && grounds(t, e) && worldPosition(t, HERE)) lies_(t, e); };$run.rule=$r;$run.thing=$t; }
  for (let k = goers.length - 1; k >= 0; k--) { const t = goers[k], e = FIRMS.get(t); if (e !== undefined && e.is > 1 && stays(e.went, e.wait)) continue; goers[k] = goers[goers.length - 1]; goers.pop(); if (e !== undefined && e.is > 1 && worldPosition(t, HERE)) { const went = e.is === 2; liesBy(e); lies_(t, e); saysAt(t, e, went ? false : undefined); } }
  for (let k = 0; k < asked_.length; k++) {
    
    const B = asked_[k]; if (!B.came) { B.came = true; continue; }
    if (B.met === null) { B.met = []; B.walls = []; for (const t of solidIn(B)) { if (walled(t)) { B.walls.push(t); continue; } let rs = things.get(t); if (rs === undefined) { things.set(t, FAR); rs = FAR; const e = FIRMS.get(t); if (e.is === 0 && grounds(t, e) && worldPosition(t, HERE)) lies_(t, e); } if (rs === FAR) { meets(t); rs = things.get(t); } if (rs !== undefined && rs !== NONE && rs !== FAR) for (const r of rs) if (!r.held) B.met.push(r); } }
    let home = true; for (const r of B.met) if (r.ask !== null && !r.home && !r.held) { home = false; break; }
    if (!home || unknown.size !== 0) continue;
    asked_.splice(k--, 1); const [space, x0, y0, z0, x1, y1, z1] = B.box, M = [];
    for (const r of movers) { const m = r.mover, a = m.at, f = m.radius; if (FIRMS.get(r.of)?.is !== 1 || r.held || r.lain || a[0] !== space || a[1] + f < x0 || a[1] - f > x1 || a[2] + f < y0 || a[2] - f > y1 || a[3] + f < z0 || a[3] - f > z1) continue; const T = m.turn, q = m.k * m.k; M.push(m.space, T[0] * q, T[1] * q, T[2] * q, T[3] * q, T[4] * q, T[5] * q, T[6] * q, T[7] * q, T[8] * q, a[1] - (T[0] + T[1] + T[2]) * q * MID, a[2] - (T[3] + T[4] + T[5]) * q * MID, a[3] - (T[6] + T[7] + T[8]) * q * MID); }
    
    let any = M.length > 0 || B.met.length > 0; if (!any) cubesOver(space, x0, z0, x1, z1, (s) => { any ||= s.r !== null && (known.get(s.r.n)?.subs.length ?? 0) > 0; }, y0, y1);
    if (!any) { answered(B, new Float32Array(0)); continue; }
    const id = ++gives_; given.set(id, B); flush(); says([7, id, space, x0, y0, z0, x1, y1, z1, Float64Array.from(M), B.least]);
  }
  
  flush();
}finally{$run.rule=$r;$run.thing=$t}}



function newsOf(g, x0, y0, z0, x1, y1, z1, kind) { const c = CELL[g.l], w = B * c, b = news.boxes, at = news.n++ % news.kinds.length, o = 8 * at; if (kind !== 2) news.made++; news.kinds[at] = kind; news.moved[at] = 0; b[o] = g.space; b[o + 1] = g.rx * RC * c + x0 * w; b[o + 2] = g.ry * RC * c + y0 * w; b[o + 3] = g.rz * RC * c + z0 * w; b[o + 4] = g.rx * RC * c + x1 * w; b[o + 5] = g.ry * RC * c + y1 * w; b[o + 6] = g.rz * RC * c + z1 * w; b[o + 7] = g.l; }
const jobsOf = new Map(); let WRN = 0;

const WR = new Int32Array(SLOTS), WO = [0, 0, 0];
function wrote() {
  EXTENT[1] = high * SIDE;
  for (let i = 0; i < WRN; i++) {
    const s = WR[i], base = (s & (LAYER - 1)) * S3;
    WO[0] = (s & (SX - 1)) * SIDE; WO[1] = (s >> LSH) * SIDE; WO[2] = ((s >> XSH) & (SZ - 1)) * SIDE;
    gpu.writeTexture(sdfAtlas, WO, ONE_BRICK, brickPages[s >> LSH].subarray(base, base + S3));
  }
  WRN = 0;
}
function lands(m) {
  if (m[0] === 1 || m[0] === 6) return measured(m);
  if (m[0] === 8) { if (over) { thread.postMessage([0]); anew(); } over = true; return; }
  if (!pagedReady && !syncAtlas()) return;
  
  if (m[0] === 7) { const B = given.get(m[1]); if (B !== undefined) { given.delete(m[1]); answered(B, m[2]); } return; }
  const page = typeof m === "number" ? m % 8 : -1, id = page < 0 ? m[0] === 4 && m[1] : (m - page) / 8, J = jobsOf.get(id); if (J === undefined) return;
  jobs--; hands -= J.n; landings++; jobsOf.delete(id);
  if (m[2] === null) { for (const g of J.of) if (g.job === id) rests(g); return tends(); }
  const b = J.box; let at = null, kd = null;
  if (page < 0) {
    
    if (Array.isArray(m)) m = one(m);
    const n = m[3] - 6; at = JA; kd = JK;
    for (let k = 0, w = m[3], p = m[5], h = m[4]; k < n; k++) { const c = m[6 + k]; kd[k] = h; if (c === 2) { at[k] = w; w += S3; } else if (c > 2 && c !== 4) { at[k] = p; p += 1 + 2 * m[p]; } else continue; h++; }
  }
  for (let k = 0, of = J.of; k < of.length; k++) if (of[k].job === id) took(of[k], m, at, kd, b, b[3] - b[0] + 1, b[4] - b[1] + 1, page);
  wrote();
  tends(); near_();
}
const OTHER = new Int32Array(6), TOLD = new Int32Array(6), JA = new Int32Array(NB ** 3), JK = JA.slice();
function one(m) { const U = new Uint32Array(6 + m[2].length + m[3].length + m[4].length + m[5].length); U[1] = m[1]; for (let k = 2, at = 6; k < 6; at += m[k++].length) U.set(m[k], (U[k] = at)); return U; }
function other(O, x, y, z, n = 0) { O[0] = Math.min(O[0], x); O[1] = Math.min(O[1], y); O[2] = Math.min(O[2], z); O[3] = Math.max(O[3], x + n); O[4] = Math.max(O[4], y + n); O[5] = Math.max(O[5], z + n); }

const AIRS = new Uint32Array(2 * SLOTS), slab = new Uint16Array(SIDE);
function airs(at, o, pg) {
  const air = AIR | 0;
  
  occupied: {
    for (let z = 2; z <= 6; z += 4) for (let y = 2; y <= 6; y += 4) {
      const i = o + S2*z + SIDE*y;
      if ((pg[i+2] | 0) === air || (pg[i+6] | 0) === air) break occupied;
    }
    AIRS[at] = AIRS[at+1] = 0;
    return;
  }
  for (let z = 0; z < SIDE; z++) {
    let plane = 0, left = 0, middle = 0;
    for (let y = 0; y < SIDE; y++, o += SIDE) {
      
      let row = 0, prior = pg[o] ^ air;
      for (let x = 0; x < 4; x++) {
        const i = o + 2*x, next = pg[i+2] ^ air;
        row |= +((prior | (pg[i+1] ^ air) | next) === 0) << x;
        prior = next;
      }
      if (y & 1) middle = row;
      else {
        if (y) plane |= (left & middle & row) << ((y-2)*2);
        left = row;
      }
    }
    slab[z] = plane;
  }
  for (let z = 0; z < 8; z += 4)
    AIRS[at++] = (slab[z] & slab[z+1] & slab[z+2]) | ((slab[z+2] & slab[z+3] & slab[z+4]) << 16);
}
function changedSamples(pg, o, m, w, cx, cy, cz) {
  let xs = 0, ys = 0, zs = 0;
  for (let z = 0; z < SIDE; z++) for (let y = 0; y < SIDE; y++) {
    let bits = 0;
    for (let x = 0; x < SIDE; x++, w++, o++) {
      const v = m[w] | 0;
      if ((pg[o] | 0) !== v) { pg[o] = v; bits |= 1 << x; }
    }
    if (bits) { xs |= bits; ys |= 1 << y; zs |= 1 << z; }
  }
  if (!xs) return false;
  
  other(OTHER, cx+30-Math.clz32(xs & -xs), cy+30-Math.clz32(ys & -ys), cz+30-Math.clz32(zs & -zs), 2);
  other(OTHER, cx+30-Math.clz32(xs), cy+30-Math.clz32(ys), cz+30-Math.clz32(zs), 2);
  return true;
}
function took(g, m, at, kd, b, nx, ny, page) {
  OTHER.fill(RC, 0, 3).fill(-1, 3); TOLD.set(OTHER);
  const s = g.sent, came = !g.made, id = g.job;
  for (let bz = s[2]; bz <= s[5]; bz++) for (let by = s[1]; by <= s[4]; by++) for (let bx = s[0]; bx <= s[3]; bx++) {
    const i = bx + RB * (by + RB * bz), cx = B * bx, cy = B * by, cz = B * bz, was = g.pages[i] & 0x7fff, k = g.rx * RB + bx - b[0] + nx * (g.ry * RB + by - b[1] + ny * (g.rz * RB + bz - b[2])), c = page < 0 ? m[6 + k] : page;
    if (c === 0) continue;
    if (c === 4 || (c > 2 && was < 2)) { dues(g, bx, by, bz, bx, by, bz); continue; }
    other(TOLD, bx, by, bz);
    if (c === 1) { if (was >= 2) freeSlots.push(was - 2); if (was !== 1) other(OTHER, cx, cy, cz, B); g.pages[i] = 1; continue; }
    const slot = was >= 2 ? was - 2 : slotOf(), pg = brickPages[slot >> LSH], o = (slot & (LAYER - 1)) * S3; let w = at[k], same = was >= 2, of = m[kd[k]];
    if (c === 2) {
      if (was < 2) { pg.set(m.subarray(w, w + S3), o); }
      else same = !changedSamples(pg, o, m, w, cx, cy, cz);
    } else {
      
      const land = c === 5 ? pg.slice(o, o + S3) : null; let near = 127, least = 127;
      if (land !== null) for (let j = 0; j < S3; j++) near = Math.min(near, Math.abs((land[j] >>> 24) - 128));
      for (const e = w + 1 + 2 * m[w++]; w < e; w += 2) {
        const j = m[w], d = o + j, p = m[w + 1], v = land === null || nearer(land[j], p) === p ? p : land[j]; least = Math.min(least, Math.abs((p >>> 24) - 128));
        if (pg[d] !== v) { same = false; pg[d] = v; if (was >= 2) other(OTHER, cx + (j % SIDE) - 1, cy + (((j / SIDE) | 0) % SIDE) - 1, cz + ((j / S2) | 0) - 1, 2); }
      }
      if (land !== null) { if (near <= least) of = 255; says([9, g.space, g.l, g.rx * RB + bx, g.ry * RB + by, g.rz * RB + bz, land], [land.buffer]); }
    }
    if (!same) { WR[WRN++] = slot; airs(2 * slot, o, pg); if (was < 2) other(OTHER, cx, cy, cz, B); }
    kinds[slot] = kinds[SLOTS + slot] = kinds[2 * SLOTS + slot] = of; g.pages[i] = (slot + 2) | (was >= 2 ? g.pages[i] & 0x8000 : 0);
  }
  rests(g); if (came) { g.made = true; kept++; if (g.space === SIG[3]) widens(g); }
  if (TOLD[3] < 0) return;
  seats(g);
  
  if (came) newsOf(g, s[0], s[1], s[2], s[3] + 1, s[4] + 1, s[5] + 1, 1); else if (OTHER[0] <= OTHER[3]) newsOf(g, OTHER[0] / B, OTHER[1] / B, OTHER[2] / B, OTHER[3] / B, OTHER[4] / B, OTHER[5] / B, 0);
  g.landed = id;
  tellsPaint(g, TOLD[0], TOLD[1], TOLD[2], TOLD[3], TOLD[4], TOLD[5]);
}








const FLAT = 0.3, STEPS = 96;
function sdfLong_(own, part, reach) { const e = Math.min(1, Math.max(0, (part - 0.17) / 0.07)); return own + (part * reach - own) * e * e * (3 - 2 * e); }
function sdfOn_(d, on, ahead, into, cell) { if (d < 0.06 * cell || (on < 0 && ahead > 0 && d < 0.5 * cell) || (into > 1 && d < 0.6 * cell)) return -1; if (on > 0 && d * d - on * +on < 0.0036 * cell * cell) return -2; return Math.max(d * 0.9, 0.04 * cell); };$run.rule=3;


const W = Float64Array.of(0, 0, 0, 0, 0), U = Float64Array.of(0, 0, 0), AT = Float64Array.of(0, 0, 0, 0, 0, 0, 0, 0);
let PAGE = 0;
function levelAt(space, x, y, z, one = 2) { AT[0] = x; AT[1] = y; AT[2] = z; return raymarch(space, 0, 0, 0, 0, 0, 0, 0, one); }


const V = Float64Array.of(0, 0, 0, 0);
let MW = false, MP = 0;
function moversAt(got, h) {
  const x = AT[0], y = AT[1], z = AT[2]; let MB = Infinity, mw = false;
  for (let k = 0, every = false; h >= 0; ) {
    let id = k + 1;
    if (!every) {
      if (k === 7) { const n = halves[h + 7]; if (n === 0) break; k = 0; every = n === EVERY; if (every) continue; h = 2 * MORE + 8 * (n - 1); }
      id = halves[h + k]; if (id === 0) break;
    } else if (k >= movers.length) break;
    k++;
    const m = movers[id - 1].mover, a = m.at, qx = x - a[1], qy = y - a[2], qz = z - a[3], ball = Math.sqrt(qx * qx + qy * qy + qz * qz) - m.radius;
    if (got >= 0 && ball >= W[3]) { if (ball < MB) MB = ball; continue; }
    const T = m.turn; AT[0] = MID + T[0] * qx + T[3] * qy + T[6] * qz; AT[1] = MID + T[1] * qx + T[4] * qy + T[7] * qz; AT[2] = MID + T[2] * qx + T[5] * qy + T[8] * qz;
    V[0] = W[0]; V[1] = W[1]; V[2] = W[2]; V[3] = W[3];
    const l = raymarch(m.form.space, 0, 0, 0, 0, 0, 0, 0, 2), p = PAGE;
    if (l < 0) { if (ball > 0 && ball < MB) MB = ball; continue; }
    W[3] *= m.k;
    if (got >= 0 && W[3] >= V[3]) { if (W[3] < MB) MB = W[3]; W[0] = V[0]; W[1] = V[1]; W[2] = V[2]; W[3] = V[3]; continue; }
    if (got >= 0 && V[3] < MB) MB = V[3];
    const q = m.k * m.k, wx = W[0] * q, wy = W[1] * q, wz = W[2] * q; W[0] = T[0] * wx + T[1] * wy + T[2] * wz; W[1] = T[3] * wx + T[4] * wy + T[5] * wz; W[2] = T[6] * wx + T[7] * wy + T[8] * wz;
    got = l; mw = true; MP = p;
  }
  W[4] = MB; MW = mw; return got;
}


export function sdf(space, x, y, z) { return levelAt(space, +x, +y, +z) < 0 ? Infinity : W[3]; }
export function sdfAt(space, x, y, z, out) { const l = levelAt(space, +x, +y, +z); if (l < 0) return false; out[0] = W[0]; out[1] = W[1]; out[2] = W[2]; out[3] = W[3]; if (out.length > 4) out[4] = l; return true; }


const BX = new Int32Array(3);
export function sdfHeld(space, l, x, y, z) {
  const ic = 1 / CELL[l], gx = x * ic, gy = y * ic, gz = z * ic;
  const bx = Math.floor(gx / B) | 0, by = Math.floor(gy / B) | 0, bz = Math.floor(gz / B) | 0;
  BX[0] = bx; BX[1] = by; BX[2] = bz;
  const rx = bx >> 2, ry = by >> 2, rz = bz >> 2, b = bitOf(l, rx, ry, rz), e = eyeWins[l], v = space === e.space ? e : winOf(space, l);
  if (v === e && !((SOME[b >> 5] >> (b & 31)) & 1)) return 0;
  const n = v === null || v.at < 0 ? 0 : 1 << v.k, seen = n !== 0 && rx >= v.x && rx < v.x + n && ry >= v.y && ry < v.y + n && rz >= v.z && rz < v.z + n;
  const q = (bx & 3) + RB * ((by & 3) + RB * (bz & 3));
  let p;
  if (seen) p = halves[2 * (v.at + REGION * ((rx & (n - 1)) + (((ry & (n - 1)) + ((rz & (n - 1)) << v.k)) << v.k))) + q] & 0x3fff;
  else { const g = regionAt(space, l, rx, ry, rz); p = g === undefined || !g.made ? 0 : g.pages[q] & 0x7fff; }
  if (p === 0) return 0;
  const ux = gx - bx * B, uy = gy - by * B, uz = gz - bz * B;
  if (ux * ux + uy * uy + uz * uz > 3 * B * B) return 0;
  U[0] = ux; U[1] = uy; U[2] = uz;
  return p;
}

export function sdfComes(space, x, y, z) {
  if (eye.space === 0) return true;
  let now = 0; while (now < LEVELS && sdfHeld(space, now, x, y, z) === 0) now++;
  for (let l = 0; l < now; l++) { const w = RC * CELL[l], g = regionAt(space, l, Math.floor(x / w), Math.floor(y / w), Math.floor(z / w)); if (g !== undefined && (!g.made || g.due[0] >= 0 || g.job !== 0)) return true; }
  return false;
}

let landWas = null;
export function sdfMatter(space, x, y, z) { return matterAt(space, +x, +y, +z); }
function matterAt(space, x, y, z) {
  if (!pagedReady && !syncAtlas()) return 0;
  if (LAND.matter !== landWas) { landWas = LAND.matter; for (let s = 0; s < 3 * SLOTS; s++) if (kinds[s] > 127) kinds[s] = 255; }
  levelAt(space, x, y, z, 3); const p = PAGE; let o = -1, up = 0;
  if (p > 1) {
    const s = p - 2, w = brickPages[s >> LSH][(s & (LAYER - 1)) * S3 + Math.round(U[0]) + SIDE * (Math.round(U[1]) + SIDE * Math.round(U[2]))], vy = ((w >> 8) & 255) - 128;
    up = (w >>> 24 < 128 ? vy : -vy) / (Math.hypot((w & 255) - 128, vy, ((w >> 16) & 255) - 128) || 1); o = (up > 0.5 ? 0 : up < -0.5 ? 2 : 1) * SLOTS + s;
  }
  if (MW) return MP > 1 ? kinds[MP - 2] & 127 : 0;
  if (o < 0) return 0;
  let k = kinds[o];
  if (k === 255) { const is = landWas === null ? null : landWas(space, x, y, z, up > 0.5 ? 1 : up < -0.5 ? -1 : 0); k = kinds[o] = 128 + (is ? (MATTER[is] ?? -1) + 1 : 0); }
  return k & 127;
}








export function raymarch(space, x, y, z, dx, dy, dz, far, one = 0, stationary = false) {
  if (!pagedReady && !syncAtlas()) return one >= 2 ? ((MW = false), (PAGE = 0), -1) : +far;
  const w = B * CELL[0];
  if (one !== 0) { x = AT[0]; y = AT[1]; z = AT[2]; }
  let t = 0, ahead = -1, l = 0, p = 0, h = 0, c = 0, ic = 0, mx = NaN, my = 0, mz = 0, ox = 0, oy = 0, oz = 0, ux = 0, uy = 0, uz = 0, bx = 0, by = 0, bz = 0;
  for (let i = 0; i < STEPS; i++) {
    const px = x + dx * t, py = y + dy * t, pz = z + dz * t;
    if (2 * Math.abs(px - mx) < w && 2 * Math.abs(py - my) < w && 2 * Math.abs(pz - mz) < w) { ux = px * ic - ox; uy = py * ic - oy; uz = pz * ic - oz; }
    else {
      for (l = 0, p = 0; l < LEVELS; l++) {
        c = CELL[l]; ic = 1 / c;
        if ((p = sdfHeld(space, l, px, py, pz)) !== 0) { ux = U[0]; uy = U[1]; uz = U[2]; break; }
      }
      bx = BX[0]; by = BX[1]; bz = BX[2]; PAGE = p;
      h = -1; mx = (Math.floor(px / w) + 0.5) * w; my = (Math.floor(py / w) + 0.5) * w; mz = (Math.floor(pz / w) + 0.5) * w; ox = px * ic - ux; oy = py * ic - uy; oz = pz * ic - uz;
      if (!stationary && movers.length !== 0 && space === eyeWins[0].space) for (let k = l < LEVELS ? l : l - 1, o = 4 * (LEVELS + k); k < LEVELS; k++, o += 4, bx >>= 1, by >>= 1, bz >>= 1) if ((((bx - sdfEye[o]) | (by - sdfEye[o + 1]) | (bz - sdfEye[o + 2])) & -NEARBY) === 0) { const n = NEARBY - 1; h = 2 * HEAD + 8 * ((bx & n) + NEARBY * ((by & n) + NEARBY * ((bz & n) + NEARBY * k))); break; }
    }
    const near = h >= 0 && halves[h] !== 0;
    if (one === 3 && !near) { MW = false; return l < LEVELS ? l : -1; }
    let got = -1, skip = 0, wx = 0, wy = 0, wz = 0, wl = REACH * c, MB = Infinity, mw = false, rock = false;
    if (l < LEVELS) {
      const ix = Math.min(B - 1, ux | 0), iy = Math.min(B - 1, uy | 0), iz = Math.min(B - 1, uz | 0), b = (ix >> 1) + 4 * ((iy >> 1) + 4 * (iz >> 1));
      got = l;
      if (p === 1) skip = (Math.min(dx > 0 ? (B - ux) / dx : dx < 0 ? -ux / dx : Infinity, dy > 0 ? (B - uy) / dy : dy < 0 ? -uy / dy : Infinity, dz > 0 ? (B - uz) / dz : dz < 0 ? -uz / dz : Infinity) + REACH - 1) * c;
      else if (!((AIRS[2 * p - 4 + (b >> 5)] >> (b & 31)) & 1)) {
        const tx = ux - ix, ty = uy - iy, tz = uz - iz, sx = 1 - tx, sy = 1 - ty, sz = 1 - tz;
        const s = p - 2, A = brickPages[s >> LSH], o = (s & (LAYER - 1)) * S3 + ix + SIDE * iy + S2 * iz, w0 = A[o], w1 = A[o + 1], w2 = A[o + SIDE], w3 = A[o + SIDE + 1], w4 = A[o + S2], w5 = A[o + S2 + 1], w6 = A[o + S2 + SIDE], w7 = A[o + S2 + SIDE + 1];
        const f0 = sx * sy * sz, f1 = tx * sy * sz, f2 = sx * ty * sz, f3 = tx * ty * sz, f4 = sx * sy * tz, f5 = tx * sy * tz, f6 = sx * ty * tz, f7 = tx * ty * tz, k = (WAY * c) / 127;
        const vx = (f0 * (w0 & 255) + f1 * (w1 & 255) + f2 * (w2 & 255) + f3 * (w3 & 255) + f4 * (w4 & 255) + f5 * (w5 & 255) + f6 * (w6 & 255) + f7 * (w7 & 255) - 128) * k;
        const vy = (f0 * ((w0 >> 8) & 255) + f1 * ((w1 >> 8) & 255) + f2 * ((w2 >> 8) & 255) + f3 * ((w3 >> 8) & 255) + f4 * ((w4 >> 8) & 255) + f5 * ((w5 >> 8) & 255) + f6 * ((w6 >> 8) & 255) + f7 * ((w7 >> 8) & 255) - 128) * k;
        const vz = (f0 * ((w0 >> 16) & 255) + f1 * ((w1 >> 16) & 255) + f2 * ((w2 >> 16) & 255) + f3 * ((w3 >> 16) & 255) + f4 * ((w4 >> 16) & 255) + f5 * ((w5 >> 16) & 255) + f6 * ((w6 >> 16) & 255) + f7 * ((w7 >> 16) & 255) - 128) * k;
        const a = f0 * (w0 >>> 24) + f1 * (w1 >>> 24) + f2 * (w2 >>> 24) + f3 * (w3 >>> 24) + f4 * (w4 >>> 24) + f5 * (w5 >>> 24) + f6 * (w6 >>> 24) + f7 * (w7 >>> 24);
        const own = Math.sqrt(vx * vx + vy * vy + vz * vz);
        wl = sdfLong_(own, Math.abs(a - 128) / 127, REACH * c); rock = a < 127.5;
        if (!(own <= FLAT * wl)) { const q = wl / own; wx = vx * q; wy = vy * q; wz = vz * q; }
      }
    }
    if (got >= 0 && (near || one === 2)) { W[0] = wx; W[1] = wy; W[2] = wz; W[3] = wl; }
    if (near) { AT[0] = px; AT[1] = py; AT[2] = pz; got = moversAt(got, h); wx = W[0]; wy = W[1]; wz = W[2]; wl = W[3]; MB = W[4]; mw = MW; }
    if (one >= 2) { MW = mw; PAGE = p; return got; }
    if (got < 0) return +far;
    const s = +CELL[got];
    if (p === 1 && !mw) { t += Math.max(Math.min(skip, MB), 0.04 * s); ahead = -1; if (t >= far) return +far; continue; }
    const on = wx * dx + wy * dy + wz * dz, step = sdfOn_(wl, on, ahead, rock ? ahead : 0, s);
    if (step === -1) return t;
    if (step === -2) return Math.min(t + on, far);
    ahead = on > 0 ? (rock ? 1 : 2) : -1; t += Math.max(Math.min(step, MB), 0.04 * s); if (t >= far) return +far;
  }
  return t;
}

export const shader = `
struct SdfOutBox { at: vec4f, size: vec4f }
struct SdfOut { n: vec4i, cells: array<vec4u, ${OUT_CELLS}>, links: array<vec4u, ${OUT_LINKS / 4}>, boxes: array<SdfOutBox, ${OUT_MOVERS}> }
var<uniform> sdfOut: SdfOut;
var<uniform> sdfEye: array<vec4i, ${2 * LEVELS}>;
var<storage, read> sdfTable: array<vec4u>;
var<storage, read> sdfTints: array<u32>;
fn sdfOutWord_(i: u32) -> u32 { let v = sdfOut.links[i >> 2u]; return select(select(v.x, v.y, (i & 1u) != 0u), select(v.z, v.w, (i & 1u) != 0u), (i & 2u) != 0u); }
fn sdfOutCell_(c: u32) -> u32 { let v = sdfOut.cells[c >> 3u]; let w = select(select(v.x, v.y, (c & 2u) != 0u), select(v.z, v.w, (c & 2u) != 0u), (c & 4u) != 0u); return (w >> ((c & 1u) * 16u)) & 0xffffu; }
// -> the highest top over under of a moving thing's box, far meters down from
fn sdfTop(from: vec3f, far: f32, under: f32) -> f32 {
  if (sdfOut.n.w == 0) { return under; }
  var top = under;
  let c = vec2i(floor(from.xz / ${OUT_CELL}.0)) - sdfOut.n.xy;
  var cur = 0u;
  if (c.x >= 0 && c.x < ${OUT_GRID} && c.y >= 0 && c.y < ${OUT_GRID}) { cur = sdfOutCell_(u32(c.x + ${OUT_GRID} * c.y)); }
  var wide = u32(sdfOut.n.z);
  for (var step = 0u; step < ${OUT_LINKS}u; step++) {
    if (cur == 0u) { if (wide == 0u) { break; } cur = wide; wide = 0u; }
    let e = sdfOutWord_(cur - 1u); cur = e >> 16u;
    let b = sdfOut.boxes[e & 0xffffu]; let y = b.at.y;
    if (y > from.y || y < from.y - far || y <= top) { continue; }
    let d = from.xz - b.at.xz; let cs = b.at.w; let sn = b.size.y;
    if (abs(d.x * cs - d.y * sn) <= b.size.x && abs(d.x * sn + d.y * cs) <= b.size.z) { top = y; }
  }
  return top;
}
${sdfLong_.wgsl}${sdfOn_.wgsl}
// -> the page of brick b (in level l's bricks from the world's corner) in the camera's space: 0 not held,
// 1 empty, else slot + 2 (bit 15: its colours drawn)
fn sdfPage_(l: u32, b: vec3i) -> u32 { return sdfPageIn_(camera.space, l, b); }
fn sdfPageIn_(space: u32, l: u32, b: vec3i) -> u32 { if (i32(space) != sdfEye[0].w) { return 0u; } return sdfPageAt_(l * ${WIN ** 3 * REGION}u, 2u, sdfEye[l].xyz, b) & 0xbfffu; }
fn sdfWord_(i: u32) -> u32 { let v = sdfTable[i >> 2u]; return select(select(v.x, v.y, (i & 1u) != 0u), select(v.z, v.w, (i & 1u) != 0u), (i & 2u) != 0u); }
fn sdfPageAt_(at: u32, k: u32, first: vec3i, b: vec3i) -> u32 {
  let r = b >> vec3u(2u); let n = 1u << k; let o = vec3u(r - first); if ((o.x | o.y | o.z) >= n) { return 0u; }
  let g = vec3u(r) & vec3u(n - 1u); let i = vec3u(b) & vec3u(3u); let page = i.x + 4u * i.y + 16u * i.z;
  return (sdfWord_(at + ${REGION}u * (g.x + ((g.y + (g.z << k)) << k)) + (page >> 1u)) >> ((page & 1u) * 16u)) & 0xffffu;
}
// (a cell's meters, 2^(l - 2), and one over them by bits)
fn sdfCell_(l: u32) -> f32 { return bitcast<f32>((125u + l) << 23u); }
// (a held brick's words at a place in its cells: one smoothed read. Its slot is made a single by f32: by the bits of 2^23 a Pixel 8a's Mali reads one word a brick)
fn sdfWords_(p: u32, u: vec3f) -> vec4f {
  let s = (p & 0x7fffu) - 2u; let o = vec3f(f32(s % ${SX}u), f32(s / ${LAYER}u), f32((s / ${SX}u) % ${SZ}u)) * ${SIDE}.0;
  return textureSampleLevel(sdfBricks, repeatSampler, (o + u + 0.5) / vec3f(textureDimensions(sdfBricks)), 0.0);
}
fn sdfWay_(w: vec4f, c: f32) -> vec4f {
  let way = (w.rgb * 255.0 - 128.0) / 127.0 * (${WAY} * c); let own = length(way); let long = sdfLong_(own, abs(w.a * 255.0 - 128.0) / 127.0, ${REACH}.0 * c);
  if (own <= ${FLAT} * long) { return vec4f(0.0, 0.0, 0.0, long); }
  return vec4f(way * (long / own), long);
}
// sdfLevel(at) -> the finest level that holds a place, or -1. sdfRead(at, level) -> that level's own words there: rgb the way, a how
// far about 128 of 255, under it behind the surface (a = -1: not held)
fn sdfLevel(at: vec3f) -> i32 { let l = sdfIn_(camera.space, at, 0u).l; return select(i32(l), -1, l == ${LEVELS}u); }
fn sdfRead(at: vec3f, level: i32) -> vec4f {
  let l = u32(level); let g = at / sdfCell_(l); let b = floor(g / ${B}.0); let p = sdfPage_(l, vec3i(b));
  if (p == 0u) { return vec4f(-1.0); }
  if (p == 1u) { return vec4f(128.0 / 255.0, 128.0 / 255.0, 128.0 / 255.0, 1.0); }
  return sdfWords_(p, g - b * ${B}.0);
}
// -> the same by the finest level from one on that holds the place
fn sdfWay(at: vec3f, level: i32) -> vec4f { return sdfIn_(camera.space, at, u32(level)).s; }
// sdfAt(at) -> the way to the nearest surface (xyz), how far (w), meters, by the finest level holding the place (w -1: none). sdf(at): how far (1e9: none).
fn sdfAt(at: vec3f) -> vec4f { return sdfMovers_(at, sdfAsk_(0u, false), vec3f(0.0)).s; }
fn sdfAt_gathered(at: vec3f) -> vec4f { let h = sdfIn_(camera.space, at, 0u); if (sdfEye[${LEVELS}].w == 0 || i32(camera.space) != sdfEye[0].w) { return h.s; } return sdfMovers_(at, h, vec3f(0.0)).s; }
fn sdf(at: vec3f) -> f32 { let s = sdfAt(at); if (s.w < 0.0) { return 1.0e9; } return s.w; }
// -> how the shape bends there within meters: flat ground is as far as asked under the face and over it; by an
// edge what is solid ends nearer, by a corner the open air does (0 where nothing is held).
fn curvature(at: vec3f, normal: vec3f, meters: f32) -> f32 {
  let under = sdfAt(at - normal * meters).w; let over = sdfAt(at + normal * meters).w; if (under < 0.0 || over < 0.0) { return 0.0; }
  return clamp((min(over, meters) - min(under, meters)) / meters, -1.0, 1.0);
}
// sdfIn_(space, at, least) -> by the finest level from least on that holds the place: s the way and how far (w -1: none), l the level,
// p the page (1: an empty brick, s.w how far no surface is), rock: in what is solid, free: how far every mover that does
// not answer is, cover: its brick's page says so. sdfBack_(l, at) -> rock by level l's own words (false: not held)
struct SdfHit { s: vec4f, l: u32, p: u32, rock: bool, free: f32, cover: bool }
fn sdfBack_(l: u32, at: vec3f) -> bool { return sdfIn_(camera.space, at, l).rock; }
fn sdfNone_() -> SdfHit { return SdfHit(vec4f(0.0, 0.0, 0.0, -1.0), ${LEVELS}u, 0u, false, 1.0e9, false); }
fn sdfBrick_(p: u32, l: u32, u: vec3f) -> SdfHit {
  let c = sdfCell_(l); let cover = (p & 0x4000u) != 0u; if ((p & 0x3fffu) == 1u) { return SdfHit(vec4f(0.0, 0.0, 0.0, ${REACH}.0 * c), l, 1u, false, 1.0e9, cover); }
  let w = sdfWords_(p & 0x3fffu, u); return SdfHit(sdfWay_(w, c), l, 2u, w.a * 255.0 < 127.5, 1.0e9, cover);
}
// (a place from a form's middle, where a mover's form is asked: its space under nought)
fn sdfMid_(space: u32, at: vec3f) -> vec3f { return at + select(0.0, ${MID}.0, i32(space) < 0); }
// sdfHold_(space, mid, least) -> the finest level from least on that holds a place, and its brick's page (nought: none). A FORM'S SPACE IS WALKED BY THE SAME LINES: a compiler lays what a function calls again at each call.
// WHO ASKS MANY PLACES ALONG ONE WAY KEEPS THE ANSWER IN ITS OWN WORDS while the way is in one finest brick (sdfGoes_): no word of the whole program carries it, which an Adreno loses
fn sdfHold_(space: u32, mid: vec3f, least: u32) -> vec2u {
  let form = i32(space) < 0; var held = vec2u(0u);
  if (form | (i32(space) == sdfEye[0].w)) {
    for (var l = select(least, 0u, form); l < ${LEVELS}u; l++) {
      var w = vec4u(bitcast<vec3u>(sdfEye[l].xyz), (2u << 20u) | (l * ${WIN ** 3 * REGION}u)); if (form) { w = sdfTable[${FORM / 4}u + 4u * ~space + l]; } if (w.w == 0u) { continue; }
      let p = sdfPageAt_(w.w & 0xfffffu, w.w >> 20u, vec3i(w.xyz), vec3i(floor(mid * bitcast<f32>((${129 - Math.log2(B)}u - l) << 23u))));
      if ((p & 0x3fffu) != 0u) { held = vec2u(l, p); break; }
    }
  }
  return held;
}
fn sdfHas_(held: vec2u, mid: vec3f) -> SdfHit {
  if (held.y == 0u) { return sdfNone_(); }
  let g = mid * bitcast<f32>((129u - held.x) << 23u); return sdfBrick_(held.y, held.x, g - floor(g / ${B}.0) * ${B}.0);
}
fn sdfIn_(space: u32, at: vec3f, least: u32) -> SdfHit { let mid = sdfMid_(space, at); return sdfHas_(sdfHold_(space, mid, least), mid); }
// sdfMovers_(at, hit) -> the nearer of hit and of each mover near (p 3): those the cell of hit's level lists (adds_). A HIT NOT ASKED YET (sdfAsk_: from level least on) is asked
// by the turn that asks a mover's form: the bricks' reading is laid once. THE EYE'S LIT PIXEL AND A MARCH ASK AHEAD: no turn where no mover is. way: where a march goes from at (nought: a place's read). A MARCH IS FREE TILL ITS WAY ENTERS A MOVER'S BALL: one it misses is asked nothing, and none is held against how near the world is, which at every step of five hundred moving parts' lamps was most of the march. stops: in rock no mover is asked (p 4, 5 where it stops)
fn sdfAsk_(least: u32, stops: bool) -> SdfHit { return SdfHit(vec4f(0.0, 0.0, 0.0, -1.0), least, select(4u, 5u, stops), false, 1.0e9, false); }
fn sdfHead_(at: vec3f, least: u32) -> u32 {
  for (var l = least; l < ${LEVELS}u; l++) {
    let c = vec3i(floor(at * bitcast<f32>((${129 - Math.log2(B)}u - l) << 23u))); let o = vec3u(c - sdfEye[${LEVELS}u + l].xyz); if ((o.x | o.y | o.z) >= ${NEARBY}u) { continue; }
    let i = vec3u(c) & vec3u(${NEARBY - 1}u); return ${HEAD / 4}u + i.x + ${NEARBY}u * (i.y + ${NEARBY}u * (i.z + ${NEARBY}u * l));
  }
  return 0u;
}
// (MOST: as many as the table holds. Direct3D's older FXC never ends on a count whose end it cannot read: a quarter of an hour on lampTiles and avatarGround, 5 s and 19 s with it)
fn sdfMovers_(at: vec3f, hit: SdfHit, way: vec3f) -> SdfHit {
  let count = min(sdfEye[${LEVELS}].w, ${MOST}); var h = hit; var own = hit.p > 3u; var asks = own; var head = 0u;
  var space = camera.space; var q = at; var off = 0.0; var r0 = vec3f(0.0); var r1 = r0; var r2 = r0; var row = vec4u(0u); var k = 0u; var every = false;
  for (var n = 0; n < count + 9; n++) {
    if (asks) {
      let a = sdfIn_(space, q, hit.l);
      if (own) { h = a; own = false; if (hit.p == 5u && a.rock) { return h; } }
      else if (a.s.w < 0.0) { if (off > 0.0) { h.free = min(h.free, off); } }
      else {
        let big = 1.0 / dot(r0, r0); let far = a.s.w * sqrt(big);
        if (h.s.w >= 0.0 && far >= h.s.w) { h.free = min(h.free, far); } else { h = SdfHit(vec4f((a.s.x * r0 + a.s.y * r1 + a.s.z * r2) * big, far), a.l, 3u, a.rock, h.free, h.cover); }
      }
    }
    if (head == 0u) { if (count == 0 || i32(camera.space) != sdfEye[0].w) { return h; } head = sdfHead_(at, min(h.l, ${LEVELS - 1}u)); if (head == 0u) { return h; } row = sdfTable[head]; }
    // (the next of them)
    var id = k + 1u;
    if (!every) {
      if (k == 7u) { let m = row.w >> 16u; if (m == 0u) { return h; } k = 0u; every = m == ${EVERY}u; if (!every) { row = sdfTable[${MORE / 4 - 1}u + m]; } }
      if (!every) { let w = select(select(row.x, row.y, (k & 2u) != 0u), select(row.z, row.w, (k & 2u) != 0u), (k & 4u) != 0u); id = (w >> (16u * (k & 1u))) & 0xffffu; if (id == 0u) { return h; } } else { id = 1u; }
    } else if (k >= u32(count)) { return h; }
    k++;
    let o = ${ROW / 4 - 4}u + 4u * id;
    let ball = bitcast<vec4f>(sdfTable[o]); q = at - ball.xyz; off = length(q) - ball.w; var least = h.s.w;
    if (any(way != vec3f(0.0))) { let to = -dot(q, way); let in_ = to * to - dot(q, q) + ball.w * ball.w; let half = sqrt(max(in_, 0.0)); off = select(to - half, 1.0e9, in_ < 0.0 || to + half < 0.0); least = 0.0; }
    asks = h.s.w < 0.0 || off < least;
    if (!asks) { h.free = min(h.free, off); continue; }
    let t0 = sdfTable[o + 1u]; r0 = bitcast<vec3f>(t0.xyz); r1 = bitcast<vec3f>(sdfTable[o + 2u].xyz); r2 = bitcast<vec3f>(sdfTable[o + 3u].xyz);
    space = ~t0.w; q = vec3f(dot(r0, q), dot(r1, q), dot(r2, q));
  }
  return h;
}
// raymarch(from, way, far) -> meters along a way of length 1 to the first surface, or far. A SURFACE IS MET WHERE THE WAY TO THE
// NEAREST ONE TURNS FROM AHEAD TO BEHIND close by: in a corner two surfaces' ways smooth into each other, neither to nought.
// A brick with no surface near is passed whole, REACH - 1 cells past its far side. sdfMarch(..., least): the same
// through the levels from least on, for a reader that keeps its finds in one level's cells.
fn raymarch(from: vec3f, way: vec3f, far: f32) -> f32 { return sdfGoes_(from, way, far, 0, true, 0.0, sdfAsk_(0u, false)).x; }
fn sdfMarch(from: vec3f, way: vec3f, far: f32, least: i32) -> f32 { return sdfGoes_(from, way, far, least, false, 0.0, sdfNone_()).x; }
// sdfMarchLight(..., movers, keep) -> the same for light (x), which ends too where what the way scatters leaves under keep
// of it (y 1: it ended so; 0: at a surface, or far). sdfCover(at, l) -> how much of a meter there what is no surface shuts to light
// (a; a ray of t meters keeps exp(-a t)) and its colour: lib/geometry's where a world has it.
fn sdfMarchLight(from: vec3f, way: vec3f, far: f32, least: i32, movers: bool, keep: f32) -> vec2f { return sdfGoes_(from, way, far, least, movers, keep, sdfAsk_(u32(least), false)); }
fn sdfCover(at: vec3f, l: u32) -> vec4f { return vec4f(0.0); }
// (lib/light's, of a lamp: one in rock shines from before its surface. first: the answer where a march begins, if asked (by: the finest brick, odd, that held, the level and page of it, and near, a mover in its cell's list, are of; nought: none). sdfKeep_: the light a way keeps, even from 0 to 1 over the ways: as many of those at a depth go on as it leaves of it)
fn lampMarch(from: vec3f, way: vec3f, far: f32) -> f32 { var h = sdfIn_(camera.space, from, 0u); var q = from; if (h.rock) { q += h.s.xyz * (1.0 + 0.1 / max(h.s.w, 0.1)); h.p = 4u; } return sdfGoes_(q, way, far, 0, true, sdfKeep_(vec3f(0.0), way), h).x; }
fn sdfKeep_(from: vec3f, way: vec3f) -> f32 { return max(fract(43.758 * fract(dot(from, vec3f(0.7548, 0.5698, 0.4301)) + dot(way, vec3f(12.9898, 78.233, 37.719)))), 0.001); }
fn sdfGoes_(from: vec3f, way: vec3f, far: f32, least: i32, movers: bool, keep: f32, first: SdfHit) -> vec2f {
  var t = 0.0; var ahead = -1.0; var shut = 0.0; var most = 0.0; if (keep > 0.0) { most = -log(keep); } var by = vec3i(0); var held = vec2u(0u); var near = false; var head = 0u; var clear = 0.0;
  for (var i = 0; i < ${STEPS}; i++) {
    let at = from + way * t; var h = first; let own = !movers || i > 0 || h.p > 3u; let now = 2 * vec3i(floor(at / ${B * CELL[0]}.0)) + 1; let comes = any(now != by); by = select(vec3i(0), now, own);
    if (own) { if (comes) { held = sdfHold_(camera.space, at, u32(least)); } h = sdfHas_(held, at); }
    if (movers) { if (comes) { let d = sdfHead_(at, min(h.l, ${LEVELS - 1}u)); if (d != head) { head = d; clear = t; near = d != 0u && (sdfTable[d].x & 0xffffu) != 0u; } }
      // (a cell's list is asked again where the way has come to the first ball of it)
      if (near) { if (t < clear) { h.free = min(h.free, clear - t); } else { h = sdfMovers_(at, h, way); clear = select(t + h.free, t, h.p == 3u); } } }
    // (A WAY THAT COMES WHERE NOTHING IS HELD HAS MET NOTHING, as the thread's: met there, the light that comes round counted a place's ways to the ground, none to the sky, while its wider shape was not home: dark)
    if (h.s.w < 0.0) { return vec2f(far, 0.0); }
    let c = sdfCell_(h.l); var go = 0.0;
    if (h.p == 1u) {
      let g = at / c; let u = g - floor(g / ${B}.0) * ${B}.0;
      let e = select(select(vec3f(1.0e9), -u / way, way < vec3f(0.0)), (vec3f(${B}.0) - u) / way, way > vec3f(0.0));
      go = (min(e.x, min(e.y, e.z)) + ${REACH - 1}.0) * c; ahead = -1.0;
    } else {
      let on = dot(h.s.xyz, way); go = sdfOn_(h.s.w, on, ahead, select(0.0, ahead, h.rock), c);
      if (go == -1.0) { return vec2f(t, 0.0); }
      if (go == -2.0) { return vec2f(min(t + on, far), 0.0); }
      ahead = select(-1.0, select(2.0, 1.0, h.rock), on > 0.0);
    }
    go = max(min(go, h.free), 0.04 * c);
    if (most > 0.0 && h.cover) {
      // (a step no longer than a cell of it)
      let l = max(h.l, 1u); go = min(go, sdfCell_(l)); let dense = sdfCover(at + way * (0.5 * go), l).a;
      if (shut + dense * go >= most) { return vec2f(min(t + (most - shut) / dense, far), 1.0); }
      shut += dense * go;
    }
    t += go; if (t >= far) { return vec2f(far, 0.0); }
  }
  return vec2f(t, 0.0);
}
// sdfSent_(l, at) -> the word of what the surface nearest a place sends back, by level l: ITS COLOUR LIES IN THE CELL THE WAY ENDS
// IN, where a pixel was drawn; where none marked it, in the next along the way or the one before; where level l has none,
// in the next wider that holds the place (bits 1, 16: which). 0: none in any. (b0, p0: the place's brick, its page)
fn sdfTintIn_(l: u32, q: vec3f, b0: vec3f, p0: u32) -> u32 {
  let g = floor(q); let b = floor(g / ${B}.0); var p = p0; if (any(b != b0)) { p = sdfPage_(l, vec3i(b)); }
  if (p < 0x8000u) { return 0u; }
  let k = vec3u(g - b * ${B}.0); return sdfTints[((p & 0x7fffu) - 2u) * ${B * B * B}u + k.x + ${B}u * (k.y + ${B}u * k.z)];
}
fn sdfSent_(least: u32, at: vec3f) -> u32 {
  for (var l = least; l < ${LEVELS}u; l++) {
    let c = sdfCell_(l); let g = at / c; let b = floor(g / ${B}.0); let p = sdfPage_(l, vec3i(b));
    if (p < 2u) { continue; }
    let way = sdfWay_(sdfWords_(p, g - b * ${B}.0), c).xyz; let long = length(way); var on = vec3f(0.0, -0.5, 0.0); if (long > 0.0) { on = way * (0.5 / long); }
    let q = (at + way) / c;
    var m = sdfTintIn_(l, q, b, p); if (m == 0u) { m = sdfTintIn_(l, q + on, b, p); } if (m == 0u) { m = sdfTintIn_(l, q - on, b, p); }
    if (m != 0u) { return m | ((l & 1u) << 1u) | ((l & 2u) << 15u); }
  }
  return 0u;
}
// sdfHue_(m), sdfOwn_(m) -> a word's colour, its own light (paint.js lays both).
fn sdfHue_(m: u32) -> vec3f { let t = vec3f(f32((m >> 11u) & 31u), f32((m >> 6u) & 31u), f32((m >> 2u) & 15u)) / vec3f(31.0, 31.0, 15.0); return t * t; }
fn sdfOwn_(m: u32) -> vec3f { let t = vec3f(f32(m >> 27u), f32((m >> 22u) & 31u), f32((m >> 17u) & 31u)) / 31.0; return t * t / max(1.0 - t * t, vec3f(0.03)); }
// -> what the surface nearest a place sends back: its colour, or (a over 0) its own light.
fn sdfTint(at: vec3f) -> vec4f {
  let m = sdfSent_(0u, at);
  if ((m >> 17u) != 0u) { return vec4f(sdfOwn_(m), 1.0); }
  return vec4f(sdfHue_(m), 0.0);
}
`;

function syncAtlas() {
  if (LSH === undefined || ONE_BRICK === undefined || sdfAtlas === undefined || brickPages === undefined) return false;
  if (!pagedReady) {
    if (regions.length > 0 || slots > 0 || freeSlots.length > 0 || formOf.length > 0) {
      for (const g of [...regions]) lets(g);
      for (const f of formOf) if (f !== undefined) for (let l = 0; l < LEVELS; l++) winLets(f, l);
      for (const w of eyeWins) w.x = NaN;
      for (const r of late) r.waits = null;
      waited.length = 0;
      jobsOf.clear(); jobs = hands = slots = kept = eyes = wn = WRN = coming = 0;
      freeSlots.length = wanted.length = stood_.length = left.length = pending.length = tints.length = 0;
      SOME.fill(0); AIRS.fill(0); kinds.fill(0); ALL.fill(-Infinity);
      SIG.fill(0); looked = -1; sdfEye[3] = 0; eyeMoved = true; gpu.writeBuffer(sdfEye);
      news.rests = owes.rests = false; stir = true;
    }
    if (!(brickPages[0] instanceof Uint32Array) || brickPages[0].length !== LAYER * S3) brickPages[0] = new Uint32Array(LAYER * S3);
    brickPages.length = 1;
    high = 1; owes.slots = LAYER;
    pagedReady = true;
  }
  return true;
}
function syncOut() {
  if (OUT_BA === undefined || sdfOutI === undefined) return false;
  if (!outBinned) {
    outBinned = true;
    if (late.length > 0) { gave = -1; outDirty = true; stir = true; }
    else { sdfOutI[0] = sdfOutI[1] = sdfOutI[2] = sdfOutI[3] = 0; gpu.writeBuffer(sdfOut, 0, 4); }
  }
  return true;
}
syncAtlas();
syncOut();

for (const e of shown.values()) cubeHeard(e, undefined, false);

;$run.rule=2;$module("sdf/sdf.js",$m,{});
