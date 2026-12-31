import{detail,gpu}from"../../../spawn/draw/gpu.mjs";import{canvas}from"../../../spawn/device/device.mjs";import{changedAt as $changedAt,goneAt as $goneAt,intersectingAt as $intersectingAt,later as $later,module as $module,on,worldPosition}from"../../../spawn/core/world.mjs";import{run as $run,site as $site}from"../../../spawn/core/run.mjs";import*as $m from"./indirect.js";$run.rule=3;const $s0=$site("light/indirect.js",436,0),$s1=$site("light/indirect.js",437,1),$s2=$site("light/indirect.js",438,2),$s3=$site("light/indirect.js",439,3),$s4=$site("light/indirect.js",440,4),$s5=$site("light/indirect.js",462,5),$s6=$site("light/indirect.js",512,6),$s7=$site("light/indirect.js",513,7);sdfSide_.wgsl=`fn sdfSide_(u: f32, v: f32) -> vec3f {
  let a: f32 = ((2.0 * u) - 1.0);
  let b: f32 = ((2.0 * v) - 1.0);
  let d: f32 = ((1.0 - abs(a)) - abs(b));
  let r: f32 = (1.0 - abs(d));
  let turn: f32 = select(((((abs(b) - abs(a)) / r) + 1.0) * 0.7853982), 0.0, (r == 0.0));
  let s: f32 = (r * sqrt((2.0 - (r * r))));
  return vec3f(((f32(select(1, (-1), (a < 0.0))) * cos(turn)) * s), (f32(select(1, (-1), (d < 0.0))) * (1.0 - (r * r))), ((f32(select(1, (-1), (b < 0.0))) * sin(turn)) * s));
}`;




import { LEVELS, CELL, REACH, B, RC } from "../sdf/levels.js";
import { sdfHeld, shut, news, movers, out, turned, buffers as shape } from "../sdf/sdf.js";
import { shaped } from "../lib/shaped.mjs";
import { laid as painted } from "../sdf/paint.js";
import { focusPlace } from "../lib/eye.mjs";
import { lookOf } from "../lib/lens.mjs";
import { shone, ringNow, BOXES, linear, affords } from "./now.js";
import * as daylight from "./light.js";
import { GATHER, skyWayOf } from "./skies.js";

const N = 64, HOP = 16;
const lightNow = daylight.lightNow, probeSun = daylight.fieldSun?.reach ?? "sunReach";

const FAR = N / 2 - HOP / 2 - 2, NEAR = FAR - HOP / 4;


const LN = N / 2, TILE = 4, SIDE = LN / TILE, BITS = Math.log2(SIDE), TILES = SIDE ** 3, ALL = TILES * LEVELS, IN = 0.94;

const WAYS = 16, SQ = 16, RAYS = SQ * SQ, SHORT = 2 * TILE, LONG = 32;
const THINGS = 32;








const WORK = 1400, TILE_MARCH = 22, RAYS_MARCH = 16, LAID = 5, TILE_READ = 2.5, RAYS_READ = 0.8, NEAR_EVERY = 1 / 20, FAR_EVERY = 1 / 4;
export const detailRange = [0.5, 1];

const ARRIVES = 6, CELLS = (2 * TILE) ** 3, CLEARED = 4;


const SUN_STEP = 1 / 255, sunWas = new Float32Array(12);
let sunAt = 0, sunOver = 1, sunLeft = 0, sunTile = 0;

const SEEN = Math.sqrt(255 / (4 * Math.PI));
export const listed = ["irradiance", "radiance", "sdfSeen", "roundWay_", "roundSent_", "sdfBringOne_"];








const LIGHTS = ALL * RAYS, MIPS = 2 * LIGHTS, SPOTS = MIPS + ALL * WAYS, FACES = SPOTS + ALL, HUES = FACES + 26 * THINGS;
const boxNow = ringNow.subarray(BOXES, BOXES + 8 * LEVELS);
export const sdfGiven = new Uint32Array(1), sdfTiles = new Uint32Array(4 * ALL), sdfFars = new Uint32Array(4 * ALL), sdfDirt = new Float32Array(8 * 32), sdfTurn = new Uint32Array(ALL), sdfSaid = new Uint32Array(4 * ALL), sdfStep = new Uint32Array(8 + ALL), sdfSlots = sdfStep.subarray(8), sdfThings = new Float32Array(24 * THINGS);
export const buffers = { sdfGiven, sdfTiles, sdfFars, sdfDirt, sdfTurn, sdfSaid, sdfStep, sdfThings, sdfKept: () => 32 * TILE ** 3 * wide, sdfStand: () => 4 * TILE ** 3 * wide, sdfSent: () => 4 * CELLS * wide, sdfPlace: () => 16 * CELLS * wide, sdfHits: () => 4 * WAYS * TILE ** 3 * wide, sdfCame: () => 4 * WAYS * TILE ** 3 * roused || 4, sdfList: () => 8 + 68 * ALL + 8 * TILE ** 3 * wide, sdfFar: () => begun ? 4 * (HUES + 6 * THINGS) : 4 };



const volume = [1, 1, 1], shine = [1, 1, 1];
const light = { format: "rgba16float", size: volume };
export const textures = { sdfLightA: light, sdfLightB: light, sdfLightC: light, sdfLightD: light, sdfShine: { format: "rgba8unorm", size: shine } };





let warms = 0, begun = false; const awake = "sdfGiven";
export const passes = [
  { label: "bounce things", shader: "sdfFaces", count: () => 256 * Math.ceil(lit * 6 / 64) || warms, awake },
  { label: "bounce places", shader: "sdfMarches", turn: 0, count: () => farGo + TILE ** 3 * nearGo || warms, awake },
  { label: "bounce far rays", shader: "sdfMarches", turn: 1, count: () => RAYS * farGo || warms, awake },
  { label: "bounce rays", shader: "sdfMarches", turn: 2, count: () => WAYS * TILE ** 3 * nearGo || warms, awake },
  { label: "bounce rays read", shader: "sdfBrings", count: () => RAYS * rayed + WAYS * TILE ** 3 * woken || warms, awake },
  { label: "bounce read", shader: "sdfReads", count: () => WAYS * rayed + TILE ** 3 * woken || warms, awake },
  { label: "bounce smoothed", shader: "sdfPicture", target: ["sdfLightA", "sdfLightB", "sdfLightC", "sdfLightD"], count: () => TILE ** 3 * woken || warms, awake },
  { label: "bounce laid", shader: "sdfLays", target: "sdfShine", count: () => CELLS * full || warms, awake },
];




const NODES = 2 * ALL, due = new Uint8Array(NODES), cells = new Int8Array(ALL).fill(-1), since = new Float64Array(NODES), OWN = new Float64Array(4 * NODES);



const MARCHF = NODES, MARCH = NODES + LEVELS, SOON = MARCH + LEVELS, THENF = SOON + 1, THEN = SOON + 2, next = new Uint16Array(THEN + 1), prev = new Uint16Array(THEN + 1), line = new Uint8Array(NODES), lines = new Uint16Array(THEN - NODES + 2);
for (let h = NODES; h <= THEN; h++) next[h] = prev[h] = h;


const RING = 2 * ALL, ring = new Uint16Array(RING), wanted = new Float64Array(RING), owed = new Float64Array(ALL).fill(-1);



const anew = new Uint8Array(NODES), stood = new Uint8Array(LEVELS), parks = new Uint16Array(NODES), held = new Uint8Array(ALL), fresh = new Uint16Array(RING), rowOf = new Uint16Array(ALL), noted = new Uint8Array(NODES), cut = new Float64Array(NODES), levelBoxes = () => Array.from({ length: LEVELS }, () => new Float64Array(7)), litBox = levelBoxes(), cameBox = levelBoxes(), seenBox = levelBoxes();

const FR = new Float64Array([0, 0, 0, 9, 0, 0, 1]);
let arrives = false, seen = 0, landed = 0, made = 0, step = 1, flying = false, flew = 0, lives = 0, head = 0, tail = 0, went = new Uint16Array(NODES), judged = new Uint16Array(NODES);
let woken = 0, rayed = 0, nearGo = 0, farGo = 0, lit = 0, full = 0, goes = 0, judges = 0, freshAt = 0, freshEnd = 0, roused = 0;
const lined = (to, n) => to + LEVELS - 1 - ((n >> (3 * BITS)) & (LEVELS - 1));


const taken = new Uint8Array(ALL);
let low = 0, wide = 1, told = false;
function takes1(at) {
  while (taken[low]) low++;
  const s = low++; taken[s] = 1; sdfSlots[at] = s + 1; stale[at] = 1; told = true; while (wide <= s) wide += 64;
}
function drops1(at) {
  const s = sdfSlots[at] - 1; if (s < 0) return;
  taken[s] = 0; sdfSlots[at] = 0; told = true; if (s < low) low = s;
}
function slotted() {
  told = false; gpu.writeBuffer(sdfStep, 8, ALL); let top = wide; while (top > 64 && !taken[top - 1]) top--;
  if (2 * top <= wide) wide = top;
}

const dirt = new Uint32Array(NODES), boxed = new Int32Array(32), boxOf = new Int8Array(32).fill(-1), DIRT = new Float32Array(7);
function dirties(l) {
  const D = sdfDirt, free = boxed.indexOf(0), s = free < 0 ? boxOf.indexOf(l) : free, o = 8 * s; if (s < 0) return -1;
  if (free >= 0) { boxOf[s] = l; D.set(DIRT, o); } else for (let k = 0; k < 3; k++) { D[o + k] = Math.min(D[o + k], DIRT[k]); D[o + k + 4] = Math.max(D[o + k + 4], DIRT[k + 4]); }
  gpu.writeBuffer(D); return s;
}
function clears(n) { let d = dirt[n]; for (let k = 0; d !== 0; k++, d >>>= 1) if (d & 1) boxed[k]--; dirt[n] = 0; }
let box = -1;
function marks(n) { const b = (1 << box) >>> 0; if (!(dirt[n] & b)) { dirt[n] |= b; boxed[box]++; } }
function leaves(n) { if (line[n]) { next[prev[n]] = next[n]; prev[next[n]] = prev[n]; lines[line[n]]--; line[n] = 0; lives--; } }
function joins(n, to) { const N = next, P = prev, L = lines, was = line[n]; if (was) { N[P[n]] = N[n]; P[N[n]] = P[n]; L[was]--; } else lives++; const end = P[to]; N[end] = n; P[n] = end; N[n] = to; P[to] = n; L[line[n] = to - NODES + 1]++; }

function waits(n, to) { if (line[n] === 0 || to - NODES + 1 < line[n]) { if (to < THENF) OWN[4 * n + 3] = step; joins(n, to); } since[n] = step; }



const stale = new Uint8Array(ALL), laidAt = new Float64Array(ALL), spoke = new Float64Array(ALL), lain = new Uint8Array(LEVELS);
const wins = new Int32Array(4 * LEVELS);
let toned = 0;
function lays(at, how) {
  let v = rowOf[at]; const was = v === 0 ? CLEARED : sdfTurn[v - 1] >>> 16; if (v === 0) v = rowOf[at] = ++full;
  if (how !== CLEARED) { const s = stale[at]; stale[at] = 0; if (s & 1) how = 1; else if (s || laidAt[at] < toned) how = 2; laidAt[at] = step; lain[(at / TILES) | 0] = 1; }
  if (sdfSlots[at] === 0) how = CLEARED;
  sdfTurn[v - 1] = at | ((how === CLEARED || (was !== CLEARED && was < how) ? was : how) << 16);
}
function asks(at, how) {
  if (how & 20) stale[at] = 1;
  if (cells[at] === 0 && !(how & 22)) return;
  if (arrives && how & 16) anew[at] = 1;
  if (how & 4) { drops1(at); cells[at] = -1; if (!(due[at] & 4)) fresh[freshEnd++ % RING] = at; bares(at, +FR[6]); held[at] = 0; }
  
  
  if (!held[at] && !holds(at)) { parked = true; due[at] |= how & 4; parks[at] |= how & 128 ? (how & 123) | 16 : how & 123; return; }
  held[at] = 1;
  how |= parks[at]; parks[at] = 0;
  if (how & 128) { if (box < 0) how |= 16; else marks(at); }
  if ((how & 8) && !(due[at] & 8)) { ring[tail % RING] = at; wanted[tail % RING] = step; owed[at] = tail++; }
  due[at] |= how; waits(at, how & 146 ? lined(MARCH, at) : how & 104 ? SOON : THEN);
}


function rays(at, how) {
  const n = ALL + at; if (arrives && how & 16) anew[n] = 1;
  if (!held[at] && !holds(at)) { parked = true; parks[n] |= how & 128 ? (how & 127) | 16 : how; return; }
  held[at] = 1;
  how |= parks[n]; parks[n] = 0;
  if (how & 128) { if (box < 0) how |= 16; else marks(n); }
  due[n] |= how; waits(n, how & 176 ? lined(MARCHF, n) : THENF);
}
function sleeps(n) { leaves(n); due[n] = 0; if (dirt[n]) clears(n); if (n < ALL) bares(n, 0); }



const bare = new Float64Array(ALL), bareAt = new Float64Array(ALL), bareN = new Uint16Array(LEVELS), nigh = new Float64Array(LEVELS), nighAt = new Float64Array(LEVELS), READS = 4 * (LEVELS + 1) + 1, readsAt = (l) => READS + l + 2 * (l >> 1);
let asksOf = 0;
function bares(at, is) { if ((bare[at] !== 0) !== (is !== 0)) bareN[(at / TILES) | 0] += is !== 0 ? 1 : -1; bare[at] = is; bareAt[at] = step; }
function litTo(l) {
  const c = boxNow[4 * l + 3], clock = FR[6]; if (c === 0) return 0;
  
  
  let least = l + 1 === LEVELS ? 3 * ((N + HOP + 1) / 2) ** 2 : FAR * FAR;
  for (let at = (l * TILES) | 0, B = bare, end = bareN[l] === 0 ? at : at + TILES; at < end; at++) {
    if (B[at] === 0 || cells[at] === 0 || (parks[at] !== 0 && clock - B[at] > 1)) continue;
    tileOf(at); let d = 0; for (let a = 0; a < 3; a++) d += (Math.max(AT0[a] - focusPlace[1 + a], focusPlace[1 + a] - AT0[a] - AT0[3], 0) / c) ** 2; if (d < least) least = d;
  }
  return Math.sqrt(least);
}
function readTo() {
  const R = FR, clock = (R[6] += R[5]), l = (asksOf = (asksOf + 1) % LEVELS), is = litTo(l), soon = R[3] < 1 || lookOf() !== null, goes = soon ? FAR : (FAR * R[5]) / 0.33; let wrote = false;
  if (soon || is <= nigh[l] || clock - nighAt[l] > 1) { nigh[l] = is; nighAt[l] = clock; }
  for (let k = 0; k < LEVELS; k++) { const at = readsAt(k), was = Math.abs(boxNow[at]), to = Math.fround(was < nigh[k] ? Math.min(nigh[k], was + goes) : Math.max(nigh[k], was - goes)) * (lain[k] ? 1 : -1); if (to !== boxNow[at]) { boxNow[at] = to; wrote = true; } }
  if (wrote) gpu.writeBuffer(ringNow, BOXES + READS, readsAt(LEVELS - 1) + 1 - READS);
}

$run.rule=2;canvas.pending((whole) => { let n = 0; for (let l = 0; l < LEVELS && whole !== false && lookOf() !== null && warms === 0; l++) if (boxNow[4 * l + 3] !== 0 && litTo(l) < FAR) n++; return n && n + lives; });

const AT0 = new Float64Array(4), FIRST = new Float64Array(3 * LEVELS), PHASE = new Int32Array(LEVELS);
function tileOf(at) { const l = at >> (3 * BITS), A = AT0, t = (A[3] = TILE * 2 * boxNow[4 * l + 3]), x = FIRST[3 * l], y = FIRST[3 * l + 1], z = FIRST[3 * l + 2]; A[0] = (x + ((at - x) & 7)) * t; A[1] = (y + (((at >> 3) - y) & 7)) * t; A[2] = (z + (((at >> 6) - z) & 7)) * t; }
function takesTile(B, at) { tileOf(at); const A = AT0, t = A[3]; seenIn(B, A[0], A[1], A[2], A[0] + t, A[1] + t, A[2] + t, 0); }
function seenIn(B, x0, y0, z0, x1, y1, z1, by) {
  if (B[0] === 0) B.fill(Infinity, 1, 4).fill(-Infinity, 4, 7)[0] = 1;
  B[1] = Math.min(B[1], x0 - by); B[2] = Math.min(B[2], y0 - by); B[3] = Math.min(B[3], z0 - by); B[4] = Math.max(B[4], x1 + by); B[5] = Math.max(B[5], y1 + by); B[6] = Math.max(B[6], z1 + by);
}
function firsts(l) { PHASE[l] = 0; for (let a = 0; a < 3; a++) PHASE[l] |= ((FIRST[3 * l + a] = Math.round(boxNow[4 * l + a] / (TILE * 2 * boxNow[4 * l + 3]))) & 6) << (23 + 2 * a); }
for (let l = 0; l < LEVELS; l++) firsts(l);


const lows = (v, t, o) => Math.max(0, Math.floor(v / t) - o), tops = (v, t, o) => Math.min(SIDE - 1, Math.floor((v - t / 1024) / t) - o), DX = new Float64Array(SIDE), DY = new Float64Array(SIDE), WOKE = new Float64Array(9), CORNERS = new Float64Array(6);
function wakes(l, how, also) {
  const G = WOKE;
  if (l < 0) {
    l = G[7] | 0; if (boxNow[4 * (LEVELS + l)] !== G[0]) return;
    const c = +CELL[l], x0 = G[1], y0 = G[2], z0 = G[3], x1 = G[4], y1 = G[5], z1 = G[6], w = x1 - x0, h = y1 - y0, d = z1 - z0;
    G[7] = 4 * c; G[8] = 0; for (let k = 0; k < LEVELS; k++) wakes(k, -2, 0);
    if (!how) { const H = DIRT; H[0] = x0 - c; H[1] = y0 - c; H[2] = z0 - c; H[4] = x1 + c; H[5] = y1 + c; H[6] = z1 + c; box = dirties(l); }
    
    const far = SEEN * Math.sqrt(Math.max(w * h, h * d, w * d)); for (let k = l; k < LEVELS; k++) { const o = +boxNow[4 * k + 3]; if (!how) { G[7] = 0; wakes(k, 25, 17); G[7] = SHORT * o; wakes(k, 129, 0); seenIn(seenBox[k], x0, y0, z0, x1, y1, z1, 2 * SHORT * o); G[7] = Math.min((k === LEVELS - 1 ? N : LONG) * o, far); wakes(k, 385, 0); } G[7] = 4 * o; wakes(k, -1, 0); } return;
  }
  const c = boxNow[4 * l + 3]; if (c === 0) return; if (how >= 256) { also = how & 255; how = 0; }
  const x0 = G[1], y0 = G[2], z0 = G[3], x1 = G[4], y1 = G[5], z1 = G[6], far = G[7], reach = Math.max(far, G[8]);
  const t = TILE * 2 * c, ox = FIRST[3 * l], oy = FIRST[3 * l + 1], oz = FIRST[3 * l + 2];
  
  const i0 = lows(x0 - far, t, ox), i1 = tops(x1 + far, t, ox), j0 = lows(y0 - far, t, oy), j1 = tops(y1 + far, t, oy), k0 = lows(z0 - far, t, oz), k1 = tops(z1 + far, t, oz);
  const I0 = lows(x0 - reach, t, ox), I1 = tops(x1 + reach, t, ox), J0 = lows(y0 - reach, t, oy), J1 = tops(y1 + reach, t, oy), K0 = lows(z0 - reach, t, oz), K1 = tops(z1 + reach, t, oz);
  const D = due, H = held, P = parks, C = cells, S = since, L = line, X = DX, Y = DY, now = step, far2 = far * far, reach2 = reach * reach;
  for (let i = I0; i <= I1; i++) { const xa = (ox + i) * t, xb = xa + t, dx = x0 > xb ? x0 - xb : xa > x1 ? xa - x1 : 0; X[i] = dx * dx; }
  for (let j = J0; j <= J1; j++) { const ya = (oy + j) * t, yb = ya + t, dy = y0 > yb ? y0 - yb : ya > y1 ? ya - y1 : 0; Y[j] = dy * dy; }
  for (let k = K0; k <= K1; k++) {
    const za = (oz + k) * t, zb = za + t, dz = z0 > zb ? z0 - zb : za > z1 ? za - z1 : 0, dz2 = dz * dz; if (dz2 > reach2) continue;
    const rowZ = SIDE * SIDE * (l * SIDE + ((oz + k) & (SIDE - 1))), kzIn = how !== 0 && k >= k0 && k <= k1;
    for (let j = J0; j <= J1; j++) {
      const dzy = Y[j] + dz2; if (dzy > reach2) continue;
      const row = (rowZ + SIDE * ((oy + j) & (SIDE - 1))) | 0, near = kzIn && j >= j0 && j <= j1;
      for (let i = I0; i <= I1; i++) {
        const d = X[i] + dzy; if (d > reach2) continue;
        const at = row + ((ox + i) & (SIDE - 1)), n = ALL + at;
        if (near && i >= i0 && i <= i1 && d <= far2) { if (how < 0) stale[at] |= -how; else if (how & 150) asks(at, how); else if (C[at] !== 0) { if (H[at] !== 0 && P[at] === 0 && (D[at] & how) === how && (how === 1 || L[at] <= SOON - NODES + 1)) S[at] = now; else asks(at, how); } }
        if (also) { if (also === 1 && H[at] !== 0 && P[n] === 0 && D[n] & 1) S[n] = now; else rays(at, also); }
      }
    }
  }
}
const whole = (l, how) => { for (let at = l * TILES; at < (l + 1) * TILES; at++) if (how >= 256) rays(at, how & 255); else asks(at, how); };

const lamped = new Float64Array(4);

const shoneAt = (space, b) => { const G = WOKE; G.set(b, 4); G.copyWithin(1, 4, 7); G[8] = 0; if (boxNow[4 * LEVELS] === space) for (let l = 0; l < LEVELS; l++) wakes(l, 9, 0); };
const shoneTo = (space, x, y, z, far) => { lamped[0] = x; lamped[1] = y; lamped[2] = z; lamped[3] = far; shoneAt(space, lamped); };;$run.rule=3;
shone.at = shoneAt; shone.to = shoneTo;
on("end", () => { if (shone.at === shoneAt) shone.at = undefined; if (shone.to === shoneTo) shone.to = null; });

let parked = false;

function brick(at, w) { tileOf(at); const h = AT0[3] / 2; return h === 0 ? 0 : sdfHeld(boxNow[4 * (LEVELS + ((at / TILES) | 0))], w, AT0[0] + h, AT0[1] + h, AT0[2] + h); }
function holds(at) {
  return news.rests || brick(at, (at / TILES) | 0) !== 0;
}

function works(at) {
  let w = (at / TILES) | 0, page = brick(at, w); while (page === 0 && ++w < LEVELS) page = brick(at, w);
  if (page > 1) return 1;
  if (shaped.cover === null) return 0;
  const l = (at / TILES) | 0, t = AT0[3]; return shaped.cover(l, Math.round(AT0[0] / t), Math.round(AT0[1] / t), Math.round(AT0[2] / t)) ? 1 : 0;
}


const boxAt = (e, c, o) => (Math.abs(e / c - o - N / 2) > HOP / 2 + 0.5 ? Math.round(e / (HOP * c)) * HOP - N / 2 : o), SLABS = CELL.map((c, l) => [29, 0, 0, -1, 4, 0, 256 | 81, 0, 0, 1, 5 * TILE, 3, ...(l === LEVELS - 1 ? [33, SHORT, 0, 289, LONG, 0] : [])]);
function boxes() {
  const space = focusPlace[0], fo = 4 * LEVELS + 1; let moved = false;
  
  for (let a = 0; a < 3; a++) if (boxNow[fo + a] !== Math.fround(focusPlace[1 + a])) { boxNow[fo + a] = focusPlace[1 + a]; moved = true; }
  for (let l = LEVELS - 1; l >= 0; l--) {
    const c = CELL[l], o = 4 * l, p = 4 * (LEVELS + l), ox = Math.round(boxNow[o] / c), oy = Math.round(boxNow[o + 1] / c), oz = Math.round(boxNow[o + 2] / c);
    const x = boxAt(focusPlace[1], c, ox), y = boxAt(focusPlace[2], c, oy), z = boxAt(focusPlace[3], c, oz), was = boxNow[o + 3] !== 0 && boxNow[p] === space, same = was && ox === x && oy === y && oz === z;
    if (!same) { moved = true; boxNow[o] = x * c; boxNow[o + 1] = y * c; boxNow[o + 2] = z * c; boxNow[o + 3] = space === 0 ? 0 : c; boxNow[p] = space; }
    firsts(l); stood[l] = space === 0 ? 0 : (was && stood[l]) || 2; if (same) continue;
    for (let f = 0; f <= l; f++) hopped[f] = step;
    if (!was) { lain[l] = 0; continue; }
    if (Math.abs(x - ox) + Math.abs(y - oy) + Math.abs(z - oz) >= N / 2) arrives = true;
    const G = WOKE, P = CORNERS, n = N * c; P[0] = x * c; P[1] = y * c; P[2] = z * c; P[3] = ox * c; P[4] = oy * c; P[5] = oz * c; G[8] = 0;
    for (let k = 0, L = SLABS[l]; k < L.length; k += 3) {
      const w = L[k + 2]; G[7] = L[k + 1] * c; for (let a = 0; a < 3; a++) G[4 + a] = (G[1 + a] = P[w + a]) + n;
      for (let a = 0; a < 3; a++) { const v = P[w + a], u = P[3 - w + a], e = v + n, f = u + n; if (v === u) continue; G[1 + a] = Math.max(v, v > u ? f : v); G[4 + a] = Math.min(e, v > u ? e : u); wakes(l | 0, L[k], 0); G[1 + a] = v; G[4 + a] = e; }
    }
    arrives = false;
  }
  if (moved) gpu.writeBuffer(ringNow, BOXES, 8 * LEVELS);
  for (let i = 4 * LEVELS, E = shape.sdfEye; i-- > 0; ) if (wins[i] !== E[i]) { wins[i] = E[i]; toned = step + 1; }
}




const ROWS = TILES / SIDE, SAID = new Uint8Array(3 * ROWS * LEVELS), SAID4 = new Uint32Array(SAID.buffer), WIDE4 = new Uint32Array(ROWS / 4), SPREAD = new Uint32Array(ROWS / 4), some = new Uint8Array(3 * LEVELS);
function spreads(o, k) {
  for (let from = SAID4, P = SPREAD, W = WIDE4; k-- > 0; from = W, o = 0) {
    for (let g = 0; g < 16; g += 2) {
      let a = from[o + g], b = from[o + g + 1]; from[o + g] = from[o + g + 1] = 0;
      a |= ((a << 1) & 0xfefefefe) | ((a >>> 7) & 0x01010101) | ((a >>> 1) & 0x7f7f7f7f) | ((a << 7) & 0x80808080); b |= ((b << 1) & 0xfefefefe) | ((b >>> 7) & 0x01010101) | ((b >>> 1) & 0x7f7f7f7f) | ((b << 7) & 0x80808080);
      P[g] = a | (a << 8) | (b >>> 24) | (a >>> 8) | (b << 24); P[g + 1] = b | (b << 8) | (a >>> 24) | (b >>> 8) | (a << 24);
    }
    for (let g = 0; g < 16; g++) W[g] = P[g] | P[(g + 2) & 15] | P[(g - 2) & 15];
  }
}
function each(l, near) {
  for (let r = 0, W = WIDE4, D = due, H = held, P = parks, S = since, now = step; r < ROWS / 4; r++) for (let b = W[r]; b !== 0; b &= b - 1) {
    const at = l * TILES + 32 * r + 31 - Math.clz32(b & -b), n = ALL + at; if (near) spoke[at] = now;
    if (cells[at] !== 0) { if (H[at] !== 0 && P[at] === 0 && D[at] & 1) S[at] = now; else asks(at, 1); }
    if (near) { if (H[at] !== 0 && P[n] === 0 && D[n] & 1) S[n] = now; else rays(at, 1); }
  }
}
function hears() {
  flying = false;
  let k = 0;
  for (let i = 0, J = judged, A = sdfSaid, O = OWN, f = flew; i < judges; i++) {
    const n = J[i], l = (n >> (3 * BITS)) & (LEVELS - 1), word = A[2 * n + 1], found = word >>> 1, o = 4 * n;
    if (found <= O[o + 2] || boxNow[4 * l + 3] === 0) { const z = O[o] < f ? O[o] : O[o + 1]; if (line[n] && z > since[n] && found < z && due[n] === 1 && A[2 * n] >= z) { if (n < ALL) { due[n] = 0; bares(n, 0); J[k++] = n; } else sleeps(n); } continue; }
    O[o + 2] = found;
    if (n < ALL) { if (found >= bareAt[n]) bares(n, 0); if (cells[n] > 0 && found > laidAt[n]) lays(n, 3); SAID[n >> 3] |= 1 << (n & 7); some[l] = 1; if (word & 1) takesTile(litBox[l], n); } else { const m = word & 1, at = n + ALL * m; SAID[at >> 3] |= 1 << (at & 7); some[l + LEVELS * (1 + m)] = 1; if (l > 0 && stood[l - 1] && meets(n - ALL, l - 1)) { takesTile(litBox[l - 1], n - ALL); if (cut[n] && found >= cut[n]) { cut[n] = 0; takesTile(cameBox[l], n - ALL); } } }
  }
  for (let l = 0; l < LEVELS; l++) for (let g = l; g < 3 * LEVELS; g += LEVELS) if (some[g]) { some[g] = 0; spreads(16 * g, g < 2 * LEVELS ? 1 : 2); each(l, g < LEVELS); }
  for (let J = judged; k > 0; ) { const n = J[--k], age = step - laidAt[n]; if (due[n] === 0 && line[n]) { if (spoke[n] > laidAt[n]) lays(n, age < 8192 ? 5 + 8 * age : 3); sleeps(n); } }
  judges = 0;
}

function meets(at, f) {
  const c = boxNow[4 * f + 3]; if (c === 0) return false;
  tileOf(at); const t = AT0[3];
  for (let a = 0; a < 3; a++) if (AT0[a] > boxNow[4 * f + a] + N * c + t || AT0[a] + 2 * t < boxNow[4 * f + a]) return false;
  return true;
}


const shares = (R, k, n, every) => { R[k] = R[3] < 1 ? ALL : Math.min(R[k] + (Math.max(n, 1) * R[5]) / every, Math.max(n, 1)); };
const hopped = new Float64Array(LEVELS);
function row(n, how) {
  const far = n >= ALL, R = far ? sdfFars : sdfTiles, o = 4 * n, was = OWN[o], l = (n >> (3 * BITS)) & (LEVELS - 1), F = FIRST, T = ABOUT, q = (n >> 6) & 56, x = n & 7, y = (n >> 3) & 7, z = (n >> 6) & 7, b = T[q + x] & T[64 + q + y] & T[128 + q + z]; let i = far ? rayed++ : woken++;
  if (far || how !== 64) {
    if (was < flew) OWN[o + 1] = was; OWN[o] = step;
    if ((how & 178) !== 0 || (!far && how & 64) || was < hopped[l]) { const m = far ? farGo++ : nearGo++; if (i !== m) { const di = 4 * i, dm = 4 * m; R[di] = R[dm]; R[di + 1] = R[dm + 1]; R[di + 2] = R[dm + 2]; R[di + 3] = R[dm + 3]; } i = m; }
  }
  R[4 * i] = (far ? n - ALL : n) | (how << 16) | PHASE[l]; R[4 * i + 1] = b === 0 ? 0 : shuts(n, b); R[4 * i + 2] = how & 128 ? dirt[n] : 0;
  if (far) R[4 * i + 3] = (((F[3 * l] + 7 - x) >> 3) & 1) | (((F[3 * l + 1] + 7 - y) >> 2) & 2) | (((F[3 * l + 2] + 7 - z) >> 1) & 4);
}

const ABOUT = new Int32Array(48 * LEVELS);
let top = 0;
function nears() {
  const T = ABOUT.fill(0), S = sdfThings; top = 0;
  for (let k = stir; k-- > 0; ) {
    const i = LIVE[k], o = 24 * i, ball = S[o + 3]; top = Math.max(top, i + 1);
    for (let l = S[o + 19] === 0 ? LEVELS : 0; l < LEVELS; l++) {
      const c = boxNow[4 * l + 3], t = TILE * 2 * c, h = t / 2, far = Math.min(LONG * c, 5 * ball) + ball;
      for (let e = ball < 1.5 * c ? 24 : 0; e < 24; e++) { const a = e >> 3, m = FIRST[3 * l + a] + (e & 7), d = Math.abs(S[o + a] - (m * t + h)) - h, q = 64 * a + 8 * l + (m & 7); if (d < far) { T[q + 8 * LEVELS] |= 1 << i; if (d < Math.min(t, 5 * ball) + ball) T[q] |= 1 << i; } }
    }
  }
}
function shuts(n, b) {
  tileOf(n < ALL ? n : n - ALL); const S = sdfThings, A = AT0, h = A[3] / 2, x = A[0] + h, y = A[1] + h, z = A[2] + h, far = ((n < ALL ? SHORT : LONG) * h) / TILE; let bits = 0;
  for (; b !== 0; b &= b - 1) {
    const bit = b & -b, k = 31 - Math.clz32(bit), o = 24 * k, ball = S[o + 3], far2 = Math.min(far, 5 * ball) + ball, dx = Math.max(Math.abs(S[o] - x) - h, 0), dy = Math.max(Math.abs(S[o + 1] - y) - h, 0), dz = Math.max(Math.abs(S[o + 2] - z) - h, 0);
    if (dx * dx + dy * dy + dz * dz < far2 * far2) bits |= bit;
  }
  if (bits !== 0) lit = top; return bits;
}

function turns(at) {
  const how = due[at]; let n = cells[at], cost = 0;
  if (how & 18) {
    anew[at] = 0;
    const had = n; n = cells[at] = works(at);
    if (n === 0) bares(at, 0);
    if (n === 0 && had <= 0) { leaves(at); clears(at); due[at] = how & 4; owed[at] = -1; return; }
    if (n !== 0 && (how & 16 || had <= 0)) cost = TILE_MARCH;
  }
  if (n === 0) drops1(at);
  const came = n > 0 && sdfSlots[at] === 0; if (came) takes1(at);
  row(at | 0, (how & 247) | (came ? 4 : 0)); if (how & 128) { clears(at); if (!(how & 82) && n !== 0) cost += TILE_MARCH / 4; }
  if (how & 64 && !(how & 18) && n !== 0) cost += TILE_MARCH; if (how & 210 && n !== 0 && probing((at / TILES) | 0)) takesTile(seenBox[(at / TILES) | 0], at);
  if (how & 5) { if (how & 22 || stale[at] & 1) lays(at, how & 1 ? 3 : CLEARED); cost += LAID; }
  if (how & 1) { if (n !== 0) cost += TILE_READ; due[at] = (how & 8) | 1; if (!noted[at]) { noted[at] = 1; went[goes++] = at; } joins(at, THEN); } else { due[at] = how & 8; leaves(at); }
  FR[0] -= cost;
}


function marches(floor) {
  for (let R = FR, f = MARCHF, t = MARCH; f < MARCH; f++, t++) while (R[0] > floor) {
    const n = next[f], at = next[t], near = at !== t && woken < ALL;
    if (n !== f && !(near && OWN[4 * n + 3] > OWN[4 * at + 3])) raysTurn(n); else if (near) turns(at); else break;
  }
}
function reads(to) {
  for (let R = FR, n = next[to]; n !== to && R[0] > 0 && woken < ALL; n = next[n]) {
    if (!(due[n] & 1) || due[n] & 68 || step - OWN[4 * n] < 6 || (n < ALL && cells[n] < 1)) continue;
    row(n | 0, 1); if (n >= ALL) R[0] -= RAYS_READ; else { if (stale[n] & 1) lays(n, 3); if (!noted[n]) { noted[n] = 1; went[goes++] = n; } R[0] -= TILE_READ + LAID; }
  }
}
function raysTurn(n) {
  const how = due[n]; if (how & 16) anew[n] = 0;
  row(n | 0, how & 243); if (how & 128) clears(n);
  if (how & 210) cut[n] = step;
  due[n] = (how & 1) | (how & 16 ? 2 : 0); if (how & 1 && !noted[n]) { noted[n] = 1; went[goes++] = n; }
  if (how & 16) { OWN[4 * n + 3] = step; joins(n, lined(MARCHF, n)); } else if (how & 1) joins(n, THENF); else leaves(n);
  FR[0] -= (how & 16 ? RAYS_MARCH / 4 : how & 2 ? 0.75 * RAYS_MARCH : how & 160 ? RAYS_MARCH / 8 : 0) + (how & 1 ? RAYS_READ : 0);
}




const byte = (c) => Math.round(255 * Math.sqrt(Math.min(1, c)));
let hued = 0;
const ITS = 4 + LEVELS, EACH = ITS + 4 + 3 * LEVELS, TURN = new Float64Array(9), AT = new Float64Array(4), KNOWN = new Float64Array(7 * THINGS), KEYS = new Int16Array(THINGS), MET = new Int8Array(THINGS), LIVE = Uint8Array.from({ length: THINGS }, (_, i) => i), ROW = new Float64Array(EACH * THINGS), BY = Array(3 * THINGS).fill(null);
let stir = 0, known = 0, poor = 0, held_ = 0, eased = false, moves = true, bodied = true, owes = 0;
const MEETS = N * CELL[1] / 2;
const STOOD = new Float64Array(3), HALF = new Float32Array(3);
on("frame", (now, dt) => { FR[5] = dt; });
function hue(t, i, S) {
  const o = 24 * i, H = BY[3 * i + 2] = shaped.hues.get(t); S[o + 15] = -1;
  if (H === undefined) { const c = t.color; if (c) linear(S, o + 20, c, 0.8); else S[o + 20] = S[o + 21] = S[o + 22] = 0.2; }
  else { S[o + 20] = H[0]; S[o + 21] = H[1]; S[o + 22] = H[2]; S[o + 15] = byte(H[3]) + 256 * byte(H[4]) + 65536 * byte(H[5]); }
}
function rowBy(m, t) { for (let k = stir; k-- > 0; ) { const i = LIVE[k]; if (BY[3 * i] === m && BY[3 * i + 1] === t) return i; } return -1; }
function met(j, a, ball, t) {
  if (a[0] !== focusPlace[0]) return;
  const x = a[1], y = a[2], z = a[3], dx = x - focusPlace[1], dy = y - focusPlace[2], dz = z - focusPlace[3], far = Math.sqrt(dx * dx + dy * dy + dz * dz);
  if (far - ball > MEETS) return;
  
  const least = known < THINGS ? -Infinity : KNOWN[7 * poor]; let s = ball / Math.max(far, 1);
  if (1.2 * s <= least) return;
  const row = rowBy(j < 0 ? null : movers[j], t);
  if (row >= 0) s *= 1.2; else if (s <= least) return;
  const k = known < THINGS ? known++ : poor;
  const K = KNOWN, o = 7 * k; K[o] = s; K[o + 1] = ball; K[o + 2] = t; K[o + 3] = x; K[o + 4] = y; K[o + 5] = z; K[o + 6] = j < 0 ? a[4] : 0; KEYS[k] = j; MET[k] = row;
  if (known >= THINGS) for (let i = (poor = 0) + 1; i < THINGS; i++) if (KNOWN[7 * i] < KNOWN[7 * poor]) poor = i;
}
function things() {
  
  let n = (known = 0);
  for (const t of $changedAt($s0, 0, "at", "size", "motion/body")) { moves = true; if (stir === THINGS) break; if (rowBy(null, +t) < 0) { if (++n + stir > THINGS) { bodied = true; break; } body(t); if (known) break; } }
  for (const t of $changedAt($s1, 0, "rotation", "motion/body")) { moves = true; break; }
  for (const t of $goneAt($s2, "size")) if (rowBy(null, +t) >= 0) bodied = true;
  for (const t of $goneAt($s3, "motion/body")) if (rowBy(null, +t) >= 0) bodied = true;
  for (const t of $changedAt($s4, 0, "color")) for (let k = 0; k < stir; k++) if (BY[3 * LIVE[k] + 1] === t) { moves = true; ROW[EACH * LIVE[k] + 3] = 1; }
  if (hued !== shaped.hued) { hued = shaped.hued; for (let k = 0; k < stir; k++) { const i = LIVE[k], H = shaped.hues.get(BY[3 * i + 1]); if (H !== BY[3 * i + 2]) { BY[3 * i + 2] = H; moves = true; ROW[EACH * i + 3] = 1; } } }
  if (known || (moves && stir === THINGS) || held_ !== (held_ = movers.length + 4096 * out.size) || Math.abs(focusPlace[1] - STOOD[0]) + Math.abs(focusPlace[2] - STOOD[1]) + Math.abs(focusPlace[3] - STOOD[2]) >= 2) bodied = true;
  if (moves || bodied) tells(); else if (eased) eases(1e9, 0);
}
function body(t) {
  const p = t.at; if (!p) return;
  if (p.parent === null) { AT[0] = p.space; AT[1] = p.x; AT[2] = p.y; AT[3] = p.z; }
  else if (!worldPosition(t, AT)) return;
  if (AT[0] !== focusPlace[0]) return;
  const s = t.size, sx = s.x, sy = s.y, sz = s.z, b2 = sx * sx + sy * sy + sz * sz;
  if (known >= THINGS) {
    const dx = AT[1] - focusPlace[1], dy = AT[2] - focusPlace[2], dz = AT[3] - focusPlace[3], d2 = dx * dx + dy * dy + dz * dz, least = KNOWN[7 * poor];
    if (0.36 * b2 <= least * least * (d2 > 1 ? d2 : 1)) return;
  }
  met(-1, AT, Math.sqrt(b2) * 0.5, +t);
}
function tells() {
  const Q = ROW, R = MEETS; let lo = 1e9, hi = 0;
  moves = false;
  known = 0;
  for (let i = 0; i < movers.length; i++) { const m = movers[i], r = m.mover; met(i, r.at, +r.radius, +m.of); }
  if (bodied) { for (let a = 0; a < 3; a++) STOOD[a] = focusPlace[1 + a]; for (const t of $intersectingAt($s5, [focusPlace[0], focusPlace[1] - R, focusPlace[2] - R, focusPlace[3] - R, 2 * R], "size", "motion/body")) body(t); }
  else for (let k = stir; k-- > 0; ) { const i = LIVE[k]; if (BY[3 * i] === null && Q[EACH * i + 2]) body(BY[3 * i + 1]); }
  const few = Math.min(known, THINGS);
  for (let n = 0; n < few; n++) {
    const j = KEYS[n], m = j < 0 ? null : movers[j], ball = KNOWN[7 * n + 1], kind = j < 0 ? -1 : m.mover.space;
    let i = MET[n], p = EACH * i;
    if (i < 0) { if (stir === THINGS) continue; p = EACH * (i = LIVE[stir++]); Q.fill(0, p, p + ITS).fill(NaN, p + ITS, p + EACH); BY[3 * i] = m; BY[3 * i + 1] = KNOWN[7 * n + 2]; }
    const P = p + ITS, t = BY[3 * i + 1]; Q[p + 2] = 2;
    if (m === null) { const r = t.rotation; turned(TURN, t.at.parent !== null ? KNOWN[7 * n + 6] : r?.y ?? 0, r?.x ?? 0, r?.z ?? 0); }
    const T = m === null ? TURN : m.mover.turn, x = KNOWN[7 * n + 3], y = KNOWN[7 * n + 4], z = KNOWN[7 * n + 5], o = 24 * i, S = sdfThings; let went = 1e9;
    const h = t.size;
    if (h) { HALF[0] = h.x / 2; HALF[1] = h.y / 2; HALF[2] = h.z / 2; } else HALF[0] = HALF[1] = HALF[2] = ball; const least = Math.min(HALF[0], HALF[2]);
    if (Q[P] === Q[P]) { const dx = x - Q[P], dy = y - Q[P + 1], dz = z - Q[P + 2]; went = Math.sqrt(dx * dx + dy * dy + dz * dz); for (let j = 0; j < 3; j++) went += Math.abs(S[o + 16 + j] - HALF[j]); for (let j = 0; j < 3; j++) for (let k = 0; k < 3; k++) went += 0.3 * ball * Math.abs(S[o + 4 + 4 * j + k] - T[3 * k + j]); }
    const anyhow = S[o + 19] !== kind || Q[p + 3] !== 0; if (went < 0.01 && !anyhow) continue;
    lo = Math.min(lo, o); hi = Math.max(hi, o + 24);
    for (let j = 0; j < 3; j++) for (let k = 0; k < 3; k++) S[o + 4 + 4 * j + k] = T[3 * k + j];
    S[o] = x; S[o + 1] = y; S[o + 2] = z; S[o + 3] = ball; S.set(HALF, o + 16); S[o + 19] = kind; S[o + 23] = kind < 0 ? Math.hypot(HALF[0] - HALF[2], Math.max(HALF[1] - least, 0)) + least + 0.04 : 1e9; S[o + 11] = Q[p + 3] !== 0 || kind < 0 ? -1 : Q[p] === 0 ? 1 : 0; Q[p + 3] = 0;
    if (anyhow) hue(t, i, S);
    Q[P] = x; Q[P + 1] = y; Q[P + 2] = z; Q[P + 3] = ball; stirs(p, anyhow ? 1e9 : went);
  }
  for (let k = 0; k < stir; k++) Q[EACH * LIVE[k] + 2] >>= 1;
  bodied = false; eases(lo | 0, hi | 0);
}
function eases(lo, hi) {
  const Q = ROW, S = sdfThings, by = FR[5] / 0.33; eased = false;
  for (let k = stir - 1; k >= 0; k--) {
    const i = LIVE[k], p = EACH * i, o = 24 * i, to = Q[p + 2]; if (Q[p] === to) continue;
    const share = (Q[p] = to > Q[p] ? Math.min(1, Q[p] + by) : Math.max(0, Q[p] - by)); S[o + 7] = share; if (Q[p + 1]++ === 1) S[o + 11] = 0; eased = true; lo = Math.min(lo, o); hi = Math.max(hi, o + 24); stirs(p, 1e9);
    if (share === 0 && to === 0) { S[o + 19] = 0; LIVE[k] = LIVE[--stir]; LIVE[stir] = i; bodied = true; }
  }
  if (hi > lo) { owes = 2; gpu.writeBuffer(S, lo, hi - lo); }
}

function stirs(p, went) {
  const Q = ROW, P = p + ITS, G = WOKE; if (Q[P] !== Q[P]) return;
  for (let l = 0, X = +Q[P], Y = +Q[P + 1], Z = +Q[P + 2], b = +Q[P + 3]; l < LEVELS; l++) {
    const c = boxNow[4 * l + 3]; if (c === 0 || b < 1.5 * c) continue;
    if ((Q[p + 4 + l] += went) < c / 4) continue; Q[p + 4 + l] = 0;
    const o = P + 4 + 3 * l, wx = +Q[o], wy = +Q[o + 1], wz = +Q[o + 2]; G[7] = b + Math.min(SHORT * c, 2 * b); G[8] = b + Math.min(LONG * c, 3 * b);
    
    const was = wx === wx && (X - wx) * (X - wx) + (Y - wy) * (Y - wy) + (Z - wz) * (Z - wz) <= b * b; if (wx === wx && !was) { G[1] = G[4] = wx; G[2] = G[5] = wy; G[3] = G[6] = wz; wakes(l, 1, 1); }
    const x = was ? wx : X, y = was ? wy : Y, z = was ? wz : Z; G[1] = Math.min(x, X); G[2] = Math.min(y, Y); G[3] = Math.min(z, Z); G[4] = Math.max(x, X); G[5] = Math.max(y, Y); G[6] = Math.max(z, Z);
    Q[o] = X; Q[o + 1] = Y; Q[o + 2] = Z; wakes(l, 1, 1);
  }
}
const rowsOf = (b) => Array.from({ length: 64 }, (_, k) => b.subarray(8 * k, 8 * k + 8)), NEWS = rowsOf(news.boxes), SHUT = rowsOf(shut.boxes);
let shutAt = 0;

function sunned() {
  let suns = false;
  for (const s of $changedAt($s6, 0, "light/sun")) suns = true;
  for (const s of $goneAt($s7, "light/sun")) suns = true;
  const is = Math.max(lightNow[4], lightNow[5], lightNow[6]), was = Math.max(sunWas[4], sunWas[5], sunWas[6]);
  const turned = Math.abs(lightNow[0] - sunWas[0]) + Math.abs(lightNow[1] - sunWas[1]) + Math.abs(lightNow[2] - sunWas[2]);
  const hue = Math.abs(lightNow[4] - sunWas[4]) + Math.abs(lightNow[5] - sunWas[5]) + Math.abs(lightNow[6] - sunWas[6]);
  if (suns || turned > SUN_STEP || hue > SUN_STEP * Math.max(is, was) || (is === 0) !== (was === 0)) { sunOver = suns ? 1 : Math.max(1, step - sunAt); sunAt = step; sunWas.set(lightNow); sunLeft = ALL; }
  for (let n = Math.min(sunLeft, Math.ceil(ALL / sunOver)); n > 0; n--, sunLeft--) { const at = sunTile; sunTile = (sunTile + 1) % ALL; if (stood[(at / TILES) | 0]) { asks(at, 9); rays(at, 1); } }
  return suns;
}

function comes() {
  for (let l = 1, G = WOKE; l < LEVELS; l++) { const B = cameBox[l], t = SHORT * +boxNow[4 * l + 3]; if (B[0] === 0 || probing(l)) continue; B[0] = 0; G.set(B); for (let a = 1; a < 4; a++) { G[a] -= t; G[a + 3] += t; } for (let f = 0; f < l; f++) if (stood[f] === 1) { const c = +boxNow[4 * f + 3]; G[7] = SHORT * c; G[8] = LONG * c; wakes(f, 97, 33); } }
}



const probing = (l) => { for (let h = MARCHF; h <= MARCHF + LEVELS - 1 - l; h++) if (next[h] !== h) return true; return false; };
function sees() {
  for (let l = 0, G = WOKE; l < LEVELS; l++) { const B = seenBox[l]; if (B[0] === 0 || probing(l)) continue; B[0] = 0; G.set(B); G[7] = G[8] = 0; wakes(l, 65, 0); }
}

function lights() {
  for (let l = 0, G = WOKE; l < LEVELS; l++) { const B = litBox[l]; if (B[0] !== 0) { B[0] = 0; G.set(B); G[7] = (l === LEVELS - 1 ? N : LONG) * +boxNow[4 * l + 3]; G[8] = 0; wakes(l, 257, 0); } }
}
function spends(suns) {
  const R = FR; let asked = false; for (let h = MARCHF; h < SOON && !asked; h++) asked = anew[next[h]] === 1; R[3] = asked ? 0 : R[3] + R[5]; const long = lookOf() !== null ? ALL : Math.min(20, Math.max(1, R[5] * 20)) * (R[3] < 1 ? ARRIVES : (R[4] < 1 ? Math.min(3, R[5] * 60) : Math.min(1, R[5] * 60)) * Math.max(detail, detailRange[0]) ** 2); R[0] = WORK * long; const least_ = R[0] / 2;
  if (!flying && goes !== 0) { flying = true; const was = judged; judged = went; went = was; judges = goes; goes = 0; for (let n = judges, J = judged, O = noted; n-- > 0; ) O[J[n]] = 0; flew = step; sdfSaid[0] = -1; } if (flying) gpu.readBuffer(sdfSaid, 0, 4 * ALL, false, true);
  marches(least_);
  
  while (head < tail && owed[ring[head % RING]] !== head) head++;
  const least = head < tail ? wanted[head % RING] : Infinity;
  for (; head < tail && R[0] > least_ / 2; head++) { const at = ring[head % RING]; if (owed[at] === head) { owed[at] = -1; due[at] &= 247; lays(at, 3); takesTile(litBox[(at / TILES) | 0], at); R[0] -= LAID; owes = 2; } }
  for (let h = MARCHF; h < SOON; h++) reads(h);
  
  for (let at = next[SOON]; at !== SOON && R[0] > 0 && woken < ALL && least > OWN[4 * at + 3]; at = next[SOON]) turns(at);
  shares(R, 1, lines[THEN - NODES + 1], NEAR_EVERY); shares(R, 2, lines[THENF - NODES + 1], FAR_EVERY);
  for (let N = next, Z = OWN, L = lines, now = step, p = N[THENF], at = N[THEN]; R[0] > 0; p = N[THENF], at = N[THEN]) {
    const far = R[2] >= Math.min(4, L[THENF - NODES + 1]) && p !== THENF && Z[4 * p] !== now, near = R[1] >= 1 && at !== THEN && Z[4 * at] !== now && woken < ALL;
    if (!far && !near) break;
    for (let k = 0, n = p; far && k < 4 && R[2] >= 1 && n !== THENF && Z[4 * n] !== now; k++, R[2]--, n = N[THENF]) raysTurn(n);
    if (near) { R[1]--; turns(at); }
  }
  marches(0);
  
  R[4] = R[0] > 0 || suns ? 0 : R[4] + R[5]; sdfStep[2] = R[3] < 1 ? 1 : 0;
}

$run.rule=2;on("draw", () => {const $r=$run.rule,$t=$run.thing;try{
  for (let i = full, T = sdfTurn, O = rowOf; i-- > 0; ) O[T[i] & 0xffff] = 0;
  woken = rayed = nearGo = farGo = lit = full = 0;
  const given = affords() === true;
  if (begun !== given) {
    begun = given;
    wide = given ? 64 : 1;
    volume[0] = volume[1] = given ? LN : 1;
    volume[2] = given ? LN * LEVELS : 1;
    shine[0] = shine[1] = given ? N : 1;
    shine[2] = given ? N * LEVELS * 4 : 1;
    if (!given) {
      
      
      
      low = roused = 0;
      taken.fill(0);
      sdfSlots.fill(0);
      slotted();
      boxNow.fill(0);
      gpu.writeBuffer(ringNow, BOXES, 8 * LEVELS);
    }
    warms = sdfGiven[0] = +given;
    gpu.writeBuffer(sdfGiven);
  }
  if (!given) return;
  if (warms) { for (let i = 1; i < passes.length; i++) if (!passes[i].ran) return; warms = 0; }
  if (flying && ~sdfSaid[0]) hears();
  
  const G = WOKE, past = news.n - landed > 64, lost = (past && news.made !== made) || painted.n - seen > 64; if (past || lost) landed = news.n; if (lost) seen = painted.n; made = news.made; if (past) moves = true;
  boxes();
  if (lost) for (let l = 0; l < LEVELS; l++) if (stood[l]) { whole(l, 25); whole(l, 273); }
  
  for (; landed < news.n; landed++) { const k = landed % 64; if (news.moved[k]) moves = true; else { G.set(NEWS[k]); wakes(-1, news.kinds[k] >> 1, 0); } }
  if (shut.n - shutAt > 64) shutAt = shut.n - 64; for (; shutAt < shut.n; shutAt++) { G.set(SHUT[shutAt % 64]); wakes(-1, 0, 0); }
  for (let l = LEVELS - 1; l >= 0; l--) if (stood[l] === 2) { stood[l] = 1; arrives = true; whole(l, 29); whole(l, 256 | 81); arrives = false; }
  comes(); sees();
  
  for (; seen < painted.n; seen++) {
    const r = painted.rows, o = (seen % 64) * 12, l = r[o + 1], c = +CELL[l], w = B * c, x = r[o + 2] * RC * c, y = r[o + 3] * RC * c, z = r[o + 4] * RC * c; G[1] = x + r[o + 5] * w; G[2] = y + r[o + 6] * w; G[3] = z + r[o + 7] * w; G[4] = x + (r[o + 8] + 1) * w; G[5] = y + (r[o + 9] + 1) * w; G[6] = z + (r[o + 10] + 1) * w; G[8] = 0;
    for (let k = 0; k < LEVELS; k++) if (boxNow[4 * LEVELS + 4 * k] === r[o]) { G[7] = 0; wakes(k, 9, 0); G[7] = 4 * c; wakes(k, -2, 0); }
  }
  const suns = sunned();
  readTo();
  things();
  
  if (parked && news.rests) { parked = false; for (let at = 0; at < ALL; at++) { if (parks[at]) asks(at, parks[at]); if (parks[ALL + at]) rays(at, parks[ALL + at]); } }
  lights();
  if (lives + full === 0 && freshAt === freshEnd) { roused = 0; return; }
  nears(); $run.rule=2;spends(suns); while (roused < woken) roused += 64;
  for (; freshAt < freshEnd && woken < ALL; freshAt++) { const at = fresh[freshAt % RING]; if (due[at] & 4) { due[at] &= 251; row(at | 0, 64); lays(at, CLEARED); } }
  
  if (owes === 0 && full !== 0) owes = 1;
  if (owes === 0) lit = 0; else if (lit !== 0) owes--;
  const Z = sdfStep; Z[0] = step++; sdfGiven[0] = step; gpu.writeBuffer(sdfGiven); Z[3] = farGo; Z[4] = WAYS * rayed; Z[5] = RAYS * rayed; Z[6] = 1 + step % 32767; Z[7] = woken; gpu.writeBuffer(Z, 0, 8); if (told) slotted(); for (let i = woken, T = sdfTiles, O = sdfSlots; i-- > 0; ) T[4 * i + 3] = O[T[4 * i] & 0xffff]; if (woken) gpu.writeBuffer(sdfTiles, 0, 4 * woken); if (rayed) gpu.writeBuffer(sdfFars, 0, 4 * rayed); if (full) gpu.writeBuffer(sdfTurn, 0, full);;$run.rule=$r;
}finally{$run.rule=$r;$run.thing=$t}});;$run.rule=3;
on("gpu", () => {
  if (gpu.features.has("subgroups")) $later("light/brings-sub.js", () => import("./brings-sub.js"));
  else $later("light/brings-base.js", () => import("./brings-base.js"));
});
export function bringsCode(sub) {
  const head = `var<uniform> sdfStep: array<vec4u, ${2 + ALL / 4}>;\nvar<storage, read_write> sdfList: array<atomic<u32>>;\n`;
  if (!sub) return `${head}fn sdfBrings(n: u32) {
  let item = sdfBringOne_(n); if (item == 0u) { return; }
  if (n < sdfStep[1].y) { let i = atomicAdd(&sdfList[${ALL + 1}u], 1u); if (i < sdfStep[1].x) { atomicStore(&sdfList[${ALL + 2}u + i], item); } }
  else { atomicStore(&sdfList[${ALL + 2}u + sdfStep[1].x + atomicAdd(&sdfList[0], 1u)], item); }
}\n`;
  return `enable subgroups;\n${head}@compute @workgroup_size(64) fn sdfBrings(@builtin(workgroup_id) wg: vec3u, @builtin(num_workgroups) ws: vec3u, @builtin(local_invocation_index) lane: u32) {
  let base = (wg.x + wg.y * ws.x) * 64u; let total = sdfStep[1].y + ${64 * WAYS}u * sdfStep[1].w; if (base >= total) { return; }
  let ray = base < sdfStep[1].y; let item = sdfBringOne_(base + lane);
  if (!subgroupAny(item != 0u)) { return; }
  let want = u32(item != 0u); let count = subgroupAdd(want); let rank = subgroupExclusiveAdd(want); let one = subgroupElect();
  var at = 0u; if (one) { at = atomicAdd(&sdfList[select(0u, ${ALL + 1}u, ray)], count); }
  at = subgroupBroadcastFirst(at);
  if (want != 0u) { let i = at + rank; if (ray) { if (i < sdfStep[1].x) { atomicStore(&sdfList[${ALL + 2}u + i], item); } } else { atomicStore(&sdfList[${ALL + 2}u + sdfStep[1].x + i], item); } }
}\n`;
}

function skyOf(i) {
  const [x, y, z] = sdfSide_(((i % SQ) + 0.5) / SQ, (((i / SQ) | 0) + 0.5) / SQ); let best = -2, at = 0;
  for (let k = 0; k < GATHER; k++) { const s = skyWayOf(k), d = s[0] * x + s[1] * y + s[2] * z; if (d > best) { best = d; at = k; } }
  return at;
}

function sdfSide_(u, v) {
  const a = 2 * u - 1, b = 2 * v - 1, d = 1 - Math.abs(a) - Math.abs(b), r = 1 - Math.abs(d), turn = r === 0 ? 0 : ((Math.abs(b) - Math.abs(a)) / r + 1) * 0.7853982, s = r * Math.sqrt(2 - r * r);
  return [(a < 0 ? -1 : 1) * Math.cos(turn) * s, (d < 0 ? -1 : 1) * (1 - r * r), (b < 0 ? -1 : 1) * Math.sin(turn) * s];
}
const wayAt = (i) => { const k = i % WAYS, s = ((i >> 4) + 3 * k) & 7; return [((k & 3) + (s + 0.5) / 8) / 4, ((k >> 2) + ((((s & 1) << 2) | (s & 2) | (s >> 2)) + 0.5) / 8) / 4]; };



const smooth = (name, x, n, layers) => `fn ${name}(g: vec3f, layer: i32) -> vec4f {
  let m = g.z - 0.5 - ${n}.0 * floor((g.z - 0.5) / ${n}.0); let uv = g.xy / ${n}.0; let z = f32(layer) * ${n}.0;
  if (m < ${n - 1}.0) { let u = vec3f(uv, (z + m + 0.5) / ${n * layers}.0); return textureSampleLevel(${x}, repeatSampler, u, 0.0); }
  let u0 = vec3f(uv, (z + ${n - 0.5}) / ${n * layers}.0); let u1 = vec3f(uv, (z + 0.5) / ${n * layers}.0); let t = m - ${n - 1}.0;
  return mix(textureSampleLevel(${x}, repeatSampler, u0, 0.0), textureSampleLevel(${x}, repeatSampler, u1, 0.0), t);
}
`;
const pic = (w, d = "", at = (to) => `textureSampleLevel(sdfLight${w[0]}, repeatSampler, u.xyz${to}, 0.0)`) => `${d}${w[1]} = ${at("")}; if (u.w > 0.0) { ${w[1]} = mix(${w[1]}, ${at(` - vec3f(0.0, 0.0, ${(LN - 1) / (LN * LEVELS)})`)}, u.w); }`;
export const shader = `
${sdfSide_.wgsl}var<uniform> sdfStep: array<vec4u, ${2 + ALL / 4}>;
var<uniform> sdfTiles: array<vec4u, ${ALL}>;
var<uniform> sdfFars: array<vec4u, ${ALL}>;
var<uniform> sdfDirt: array<vec4f, 64>;
var<uniform> sdfThings: array<vec4f, ${6 * THINGS}>;
var<uniform> sdfTurn: array<vec4u, ${ALL / 4}>;
var<storage, read_write> sdfSaid: array<atomic<u32>>;
var<storage, read_write> sdfKept: array<vec4u>;
var<storage, read_write> sdfStand: array<u32>;
var<storage, read_write> sdfFar: array<u32>;
var<storage, read_write> sdfHits: array<u32>;
var<storage, read_write> sdfCame: array<u32>;
var<storage, read_write> sdfList: array<atomic<u32>>;
var<storage, read_write> sdfSent: array<u32>;
var<storage, read_write> sdfPlace: array<vec4u>;

// boxFirst_(l): a level's box's first cell, in its shape cells. boxLap_(g): a cell's round of its box's store, two bits an axis.
fn boxFirst_(l: u32) -> vec3i { return vec3i(round(lightBox(i32(l)).xyz * sdfCell_(4u - l))); }
fn boxLap_(g: vec3i) -> u32 { return u32(dot((g >> vec3u(${Math.log2(N)}u)) & vec3i(3), vec3i(1, 4, 16))); }
// (a level's box is there, in this space)
fn boxHas_(l: i32) -> bool { return lightBox(l).w > 0.0 && lightBox(l + ${LEVELS}).x == f32(camera.space); }
// (a place stands in a level's box, so many of its cells within its faces)
fn boxIn_(at: vec3f, l: i32, within: f32) -> bool {
  let b = lightBox(l); if (b.w == 0.0) { return false; } if (!isEye) { if (!boxHas_(l)) { return false; } }
  let g = (at - b.xyz) / b.w; return all(g > vec3f(within)) && all(g < vec3f(${N}.0 - within));
}
// the finest level from least on whose box holds a place, or -1
fn boxLevelFrom_(at: vec3f, least: i32) -> i32 { for (var l = least; l < ${LEVELS}; l++) { if (boxIn_(at, l, 1.5)) { return l; } } return -1; }
// the light on a face of light alike from every way (e, by colour), more from one (to twice e long): d, how the face stands to it; w, what faces share.
struct SdfLean { long: vec3f, a: vec3f, p: vec3f }
fn sdfFalls_(e: vec3f, w: SdfLean, d: vec3f) -> vec3f {
  let q = 0.5 * (1.0 + d); let most = select(vec3f(0.0), pow(q, w.p), q > vec3f(0.0));
  return select(select(e * (w.a + (1.0 - w.a) * (w.p + 1.0) * most), e, w.long <= 0.000001 * e), vec3f(0.0), e <= vec3f(0.0));
}
${smooth("sdfShines_", "sdfShine", N, 4 * LEVELS)}
// THE LIGHT AT A PLACE, from a level's picture: known, how much of its cells holds light.
// sdfClear_(foot, out, l): the place a surface's light is read at: a light cell before it, or the middle of a narrower room, where the sampler gives no light cell behind a wall any weight.
struct SdfLit { e0: vec3f, r1: vec3f, g1: vec3f, b1: vec3f, known: f32 }
// (a lean counts as far as its face stands from where most comes: lib/light facing_, the lean alone where none is said)
fn sdfLeans_(s: SdfLit) -> SdfLean { let long = vec3f(length(s.r1), length(s.g1), length(s.b1)); let r = min(long / (2.0 * s.e0), vec3f(1.0)); return SdfLean(long, (1.0 - r) / (1.0 + r), 1.0 + 2.0 * r); }
fn sdfFell_(s: SdfLit, n: vec3f) -> vec3f { let w = sdfLeans_(s); return sdfFalls_(s.e0, w, vec3f(facing_(n, s.r1 / w.long.x), facing_(n, s.g1 / w.long.y), facing_(n, s.b1 / w.long.z))); }
fn sdfClear_(foot: vec3f, out: vec3f, l: i32) -> vec3f {
  let fine = lightBox(l).w; let wide = 2.0 * fine; var q = foot + out * (0.3 * fine);
  // (a light cell off, or half way to the next surface if nearer. The shape says how far a surface is, not on which side: a move by its distance alone crossed a passage narrower than it through the wall, and took the light of the room behind)
  q += out * min(1.7 * fine, 0.5 * sdfMarch(q, out, 3.4 * fine, 0));
  // (OF THE TWO LAYERS OF LIGHT CELLS ROUND IT ALONG AN AXIS, THE ONE WITH MORE BEHIND A SURFACE IS LEFT OUT: q goes onto the other's middles. Moved clear of each wall by its distance instead, it stood between a chest and a wall with the light behind the wall in its mean)
  let b = (floor(q / wide - 0.5) + 0.5) * wide; var hid = vec3f(0.0);
  for (var j = 0; j < 8; j++) { let o = vec3f(sdfEighth_(j)); let c = b + o * wide - q; let far = max(length(c), 0.001); if (sdfMarch(q, c / far, far, 0) < far) { hid += 1.0 - 2.0 * o; } }
  return select(q, b + step(vec3f(0.0), hid) * wide, hid != vec3f(0.0));
}
// (no nearer the box's faces than its last cells' middles: past them a picture comes round. A cell is a power of two: its inverse exact)
fn sdfLightOn_(q: vec3f, l: i32) -> vec4f { let g = q * (${0.5 / LN} / lightBox(l).w); let m = fract(g.z - ${0.5 / LN}); return vec4f(g.xy, (f32(l) + min(m, ${1 - 1 / LN}) + ${0.5 / LN}) / ${LEVELS}.0, ${LN}.0 * m - ${LN - 1}.0); }
fn sdfLightAt_(q: vec3f, l: i32) -> SdfLit {
  let x = lightBox(l); let u = sdfLightOn_(clamp(q, x.xyz + x.w, x.xyz + ${2 * LN - 1}.0 * x.w), l); ${pic("As", "var ")}
  if (s.a < 0.02) { return SdfLit(); }
  ${pic("Bb", "var ")} ${pic("Cc", "var ")} ${pic("Dd", "var ")} return SdfLit(s.rgb / s.a, b.xyz / s.a, c.xyz / s.a, d.xyz / s.a, s.a);
}
// (from the finest level from l on that holds light there; known 0: none does)
fn sdfLitFrom_(at: vec3f, l: i32) -> SdfLit { var s: SdfLit; for (var w = l; w < ${LEVELS} && s.known < 0.05; w++) { if (boxIn_(at, w, 2.0)) { s = sdfLightAt_(at, w); } } return s; }
// (a cell's number in the stores, by its texel, a shape cell's 8 a tile wide, a light one's 4; 0xffffffff: its tile has no slot)
fn sdfNumber_(q: vec3u, wide: u32) -> u32 { let t = q / wide; let c = q % wide; let n = t.x + ${SIDE}u * (t.y + ${SIDE}u * t.z); let s = sdfStep[2u + n / 4u][n % 4u]; return select(wide * wide * wide * (s - 1u) + c.x + wide * (c.y + wide * c.z), 0xffffffffu, s == 0u); }
// (a cube's cells by number, wide of them a way)
fn sdfCube_(i: u32, wide: u32) -> vec3u { return vec3u(i % wide, (i / wide) % wide, i / (wide * wide)); }
// (the shape cell that keeps what the surface met sends back: the first of three back along the way that faces it; w 0: none)
fn sdfMet_(at: vec3f, way: vec3f, l: i32) -> vec4i {
  let cell = lightBox(l).w;
  for (var k = 0; k < 3; k++) {
    let g = vec3i(floor((at - way * (cell * (0.45 + 0.6 * f32(k)))) / cell)); let c = sdfWay((vec3f(g) + 0.5) * cell, l);
    if (dot(c.xyz, c.xyz) > 0.0 && c.w <= ${REACH}.0 * cell && dot(c.xyz, way) > 0.0) { return vec4i(g, 1); }
  }
  return vec4i(0);
}
fn sdfSeen(at: vec3f, way: vec3f) -> vec3f {
  let l = boxLevelFrom_(at - way * 0.01, 0); if (l < 0) { return vec3f(0.0); }
  let end = sdfFace_(at, way, l); let s = sdfSends_(end, l); if (end == 0u || s == 0xfffffffeu) { return vec3f(0.0); }
  return sdfUnpack_(s);
}

// A COLOUR IN A WORD: five bits the power of the brightest, nine each colour. All ones: none known; one less: none there.
fn sdfPack_(c: vec3f) -> u32 { let m = max(max(c.r, max(c.g, c.b)), 1.0e-5); let e = clamp(i32(bitcast<u32>(m) >> 23u) - 111, 0, 31); let q = vec3u(min(c * bitcast<f32>(u32(151 - e) << 23u) + 0.5, vec3f(511.0))); return min(q.r | (q.g << 9u) | (q.b << 18u) | (u32(e) << 27u), 0xfffffffdu); }
fn sdfNines_(w: u32) -> vec3f { return vec3f(f32(w & 511u), f32((w >> 9u) & 511u), f32((w >> 18u) & 511u)); }
fn sdfUnpack_(w: u32) -> vec3f { return sdfNines_(w) * bitcast<f32>(((w >> 27u) + 103u) << 23u); }
// (a way's place on the square of the ball: sdfSide_ turned round)
fn sdfSquare_(d: vec3f) -> vec2f {
  let a = abs(d); let r = sqrt(max(1.0 - a.y, 0.0)); var v = 0.0; if (a.x + a.z > 0.0) { v = r * atan2(a.z, a.x) * 0.6366198; } var q = vec2f(r - v, v);
  if (d.y < 0.0) { q = 1.0 - q.yx; }
  return clamp(0.5 + 0.5 * select(-q, q, vec2f(d.x, d.z) >= vec2f(0.0)), vec2f(0.0), vec2f(0.99999));
}
// WHERE A PROBE'S RAY OR A CELL'S WAY LIES IN ITS OWN PART OF THE BALL: one of eight places by its own number, so those beside each other look between each other's. sdfWays_: sdfWayOf_ by a cell's place (no march's: its end hangs on last bits). A list is a buffer where its program has a place (sdfSkies, floats: one holds both), else laid whole at each read.
fn sdfJog_(g: vec3i, k: u32) -> vec2f { let s = (u32(g.x + 2 * g.y + 4 * g.z) + 3u * k) & 7u; return vec2f((f32(s) + 0.5) / 8.0, (f32(((s & 1u) << 2u) | (s & 2u) | (s >> 2u)) + 0.5) / 8.0); }
fn sdfRayWay_(t: vec3i, i: u32) -> vec3f { let p = (vec2f(vec2u(i % ${SQ}u, i / ${SQ}u)) + sdfJog_(t, 0u)) / ${SQ}.0; return sdfSide_(p.x, p.y); }
const sdfWays_ = array<vec3f, ${8 * WAYS}>(${Array.from({ length: 8 * WAYS }, (_, i) => `vec3f(${sdfSide_(...wayAt(i)).map((v) => v.toFixed(7))})`)});
fn sdfWayOf_(g: vec3i, k: u32) -> vec3f { let p = (vec2f(vec2u(k & 3u, k >> 2u)) + sdfJog_(g, k)) / 4.0; return sdfSide_(p.x, p.y); }
const sdfSkies = array<f32, ${RAYS + 8 * WAYS}>(${Array.from({ length: RAYS + 8 * WAYS }, (_, i) => { const [u, v] = wayAt(i - RAYS); return skyOf(i < RAYS ? i : ((u * SQ) | 0) + SQ * ((v * SQ) | 0)) + ".0"; })});
// WHERE A FAR PROBE STANDS, a word: nine bits a way from its tile's corner, three its tile's round of the store, the top: it stands.
// (a cube's eight corners, by number)
fn sdfEighth_(k: i32) -> vec3i { return vec3i(k & 1, (k >> 1u) & 1, k >> 2u); }
fn sdfSpotOf_(l: i32, t: vec3i) -> u32 { return u32(l * ${TILES} + dot(t & vec3i(${SIDE - 1}), vec3i(1, ${SIDE}, ${SIDE ** 2}))); }
fn sdfLap_(t: vec3i) -> u32 { return u32(dot((t >> vec3u(3u)) & vec3i(1), vec3i(1, 2, 4))); }
fn sdfSpot_(l: i32, t: vec3i, word: u32) -> vec3f { return (vec3f(t) + sdfNines_(word) / 511.0) * (${2 * TILE}.0 * lightBox(l).w); }
fn sdfStandsAt_(lap: u32, word: u32) -> bool { return word >= 0x80000000u && ((word >> 27u) & 7u) == lap; }
// WHERE A RAY ENDED, one word: from bit 24 how far it went, in sixty-thirds of the root over LONG; by its top two bits: 1, a surface: the shape cell that keeps what it sends back (18 bits, its round of the store 6); 2, a wider level's probe, whose ray of the same number goes on (its level 2, its tile 4 bits a way); 3, the sky; 0, none: left out.
fn sdfGone_(word: u32, cell: f32) -> f32 { let k = f32((word >> 24u) & 63u) / 63.0; return k * k * ${LONG}.0 * cell; }
fn sdfFarAs_(t: f32, cell: f32) -> u32 { return u32(63.0 * sqrt(clamp(t / (${LONG}.0 * cell), 0.0, 1.0))) << 24u; }
// THE PROBES ROUND A PLACE that see it, a word: 2, their level (2), the first one's tile (4 bits a way), where between them it lies (quarters, 6), a bit each of the eight that stand and whose rays that way went as far as the place. 0: none in any level from least to end.
// (ALL FOUR RAYS ROUND THE WAY WENT SO FAR: the nearest one alone, by a room's corner, went past a wall the way itself ends in, and a sealed room took the light of a probe outside it)
fn sdfProbes_(p: vec3f, least: i32, end: i32, off: f32) -> u32 {
  for (var w = least; w < end; w++) {
    if (!boxHas_(w)) { continue; } let cell = lightBox(w).w;
    let g = p / (${2 * TILE}.0 * cell) - 0.5; let b = vec3i(floor(g)); let f = boxFirst_(u32(w)) >> vec3u(3u);
    if (any(b < f) || any(b > f + ${SIDE - 2})) { continue; }
    var bits = 0u;
    for (var k = 0; k < 8; k++) {
      let t = b + sdfEighth_(k); let n = sdfSpotOf_(w, t); let word = sdfFar[${SPOTS}u + n];
      if (!sdfStandsAt_(sdfLap_(t), word)) { continue; }
      let v = p - sdfSpot_(w, t, word); let far = length(v); var sees = far < 0.5 * cell;
      if (!sees) { let q = vec2i(floor(sdfSquare_(v / far) * ${SQ}.0 - sdfJog_(t, 0u))); var gone = far; for (var j = 0; j < 4; j++) { let e = sdfWrap_(q + vec2i(j & 1, j >> 1u), ${SQ}); gone = min(gone, sdfGone_(sdfFar[n * ${RAYS}u + u32(e.x + ${SQ} * e.y)], cell) + off * cell); } sees = gone >= far; }
      if (sees) { bits |= 1u << u32(k); }
    }
    if (bits == 0u) { continue; }
    let part = vec3u(fract(g) * 4.0);
    return 0x80000000u | (u32(w) << 28u) | (u32(b.x & 15) << 16u) | (u32(b.y & 15) << 20u) | (u32(b.z & 15) << 24u) | (part.x << 10u) | (part.y << 12u) | (part.z << 14u) | bits;
  }
  return 0u;
}
// (a tile kept as four bits a way: the one within the box, or past it: gone)
fn sdfRound_(word: u32) -> vec3i { let f = boxFirst_((word >> 28u) & 3u) >> vec3u(3u); return f + ((vec3i(vec3u(word >> 16u, word >> 20u, word >> 24u)) - f) & vec3i(15)); }
fn sdfShare_(word: u32, k: u32) -> f32 { if (((word >> k) & 1u) == 0u) { return 0.0; } let part = (vec3f(f32((word >> 10u) & 3u), f32((word >> 12u) & 3u), f32((word >> 14u) & 3u)) + 0.5) / 4.0; let s = select(1.0 - part, part, sdfEighth_(i32(k)) == vec3i(1)); return s.x * s.y * s.z; }
fn boxFar_(from: vec3f, way: vec3f, l: i32) -> f32 {
  if (!boxHas_(l)) { return 0.0; } let cell = lightBox(l).w; let lo = lightBox(l).xyz + 1.5 * cell; let hi = lightBox(l).xyz + ${N - 1.5} * cell;
  let flat = abs(way) < vec3f(0.000001); let ends = select((select(lo, hi, way > vec3f(0.0)) - from) / select(way, vec3f(1.0), flat), vec3f(1.0e9), flat);
  return max(min(ends.x, min(ends.y, ends.z)), 0.0);
}
fn sdfAsCell_(g: vec3i) -> u32 { return 0x40000000u | u32(dot(g & vec3i(${N - 1}), vec3i(1, ${N}, ${N ** 2}))) | (boxLap_(g) << 18u); }
fn sdfFace_(p: vec3f, way: vec3f, l: i32) -> u32 { let m = sdfMet_(p, way, l); if (m.w == 0) { return 0u; } return sdfAsCell_(m.xyz); }
fn sdfCovered_(p: vec3f, l: i32) -> bool { return sdfCover(p, max(u32(l), 1u)).a > 0.02; }
// (a way's end, how far it went. near: a cell's short way, 1e9 past SHORT, going on where no probe of its own level sees its end, for a wider level's may stand behind a wall that level's cells are too wide to hold; else a probe's ray: LONG cells, then to its box's end.
// A WAY THAT LEAVES ITS LEVEL'S BOX SEEN BY NO PROBE GOES ON TO THE WIDEST'S END BEFORE IT IS THE SKY'S: shut there, by what no cell of its level keeps, it is left out. Said the sky's at its own box's end, in the middle of a shut hall, it lit that hall by day)
struct SdfEnd { end: u32, open: f32 }
fn sdfNext_(word: u32) -> u32 {
  var best = 0u; var most = 0.0; for (var k = 0u; k < 8u; k++) { let s = sdfShare_(word, k); if (s > most) { most = s; best = k; } }
  let t = vec3u(sdfRound_(word) + sdfEighth_(i32(best))) & vec3u(15u);
  return 0x80000000u | (((word >> 28u) & 3u) << 12u) | t.x | (t.y << 4u) | (t.z << 8u);
}
fn sdfWent_(from: vec3f, way: vec3f, l: i32, near: bool) -> SdfEnd {
  let cell = lightBox(l).w; let box = boxFar_(from, way, l); var a = 0.0; var b = min(select(${LONG}.0, ${SHORT}.0, near) * cell, box);
  for (var k = 0; k < 3; k++) {
    if (k > 0) { a = b; b = max(a, select(boxFar_(from, way, ${LEVELS - 1}), box, k == 1)); if (b == a) { continue; } }
    let m = sdfMarchLight(from + way * a, way, b - a, 0, false, sdfKeep_(from, way)); let t = a + m.x;
    if (m.y > 0.5 || t < b) {
      if (k == 2) { return SdfEnd(0x3f000000u, 1.0e9); }
      // (A WAY ENDS IN WHAT IS SCATTERED where that leaves less of the light than the way keeps (lib/sdf sdfKeep_). Its end is the shape cell it lies in)
      var end = 0u; if (m.y > 0.5) { end = sdfAsCell_(vec3i(floor((from + way * t) / cell))); } else { end = sdfFace_(from + way * t, way, l); }
      if (near) { return SdfEnd(end, select(1.0e9, t, k == 0)); } return SdfEnd(end | sdfFarAs_(t, cell), 0.0);
    }
    let word = sdfProbes_(from + way * b, l + select(1, k, near), select(${LEVELS}, l + 1, near && k == 0), 0.0);
    if (word != 0u) { if (near) { return SdfEnd(word, 1.0e9); } return SdfEnd(sdfNext_(word) | 0x3f000000u, 0.0); }
  }
  return SdfEnd(0xff000000u, 1.0e9);
}
// (a way that ended past its box, in the sky or shut)
fn sdfPastBox_(end: u32) -> bool { return (end << 2u) == 0xfc000000u; }
// (an end whose cell or probe has left its store: the way is marched again)
fn sdfStale_(end: u32, l: i32, short: bool) -> bool {
  let kind = end >> 30u;
  if (kind == 1u) { let a = vec3i(vec3u(end, end >> 6u, end >> 12u)); let first = boxFirst_(u32(l)); return boxLap_(first + ((a - first) & vec3i(${N - 1}))) != ((end >> 18u) & 63u); }
  // (a far end's level and tile lie sixteen bits under a short one's)
  if (kind == 2u) { let e = select(end << 16u, end, short); let w = (e >> 28u) & 3u; return lightBox(i32(w)).w == 0.0 || any(sdfRound_(e) > (boxFirst_(w) >> vec3u(3u)) + select(${SIDE - 1}, ${SIDE - 2}, short)); }
  return false;
}
// WHAT A SURFACE BRINGS, its word (none held: the way is left out), AND THE SKY, by its ray
fn sdfSends_(end: u32, l: i32) -> u32 { let k = sdfNumber_(vec3u(end & 63u, (end >> 6u) & 63u, u32(l) * ${N}u + ((end >> 12u) & 63u)), 8u); var s = 0u; if (k != 0xffffffffu) { s = sdfSent[k]; } return select(s, 0xfffffffeu, s == 0u); }
fn sdfSkyAt_(n: u32, p: vec3f) -> vec3f { return textureLoad(skyWay, vec2u(u32(sdfSkies[n]), 0u), 0).rgb * skyShare(p); }

// WHAT MOVES. sdfShut_ -> how much of a way (wide meters a meter, d off thing i's middle, nearest it near meters on) it shuts within far (x), and where, in half heights off its middle (y): the least its shape stands off the way over its width there. Inside it none is shut.
fn sdfBody_(i: u32, p: vec3f) -> f32 {
  let half = sdfThings[6u * i + 4u]; if (half.w == 0.0) { return 1.0e9; }
  if (half.w > 0.0) { let h = sdfIn_(u32(half.w), p, 0u); if (h.s.w >= 0.0) { return select(h.s.w, -h.s.w, h.rock); } return max(length(p) - sdfThings[6u * i].w, 0.05); }
  let r = min(half.x, half.z); let q = abs(p) - max(half.xyz - r, vec3f(0.0)); return length(max(q, vec3f(0.0))) + min(max(q.x, max(q.y, q.z)), 0.0) - r;
}
fn sdfShut_(i: u32, d: vec3f, way: vec3f, near: f32, far: f32, wide: f32) -> vec2f {
  let o = 6u * i; let r0 = sdfThings[o + 1u]; let r1 = sdfThings[o + 2u]; let r2 = sdfThings[o + 3u]; let share = r0.w; let ball = sdfThings[o].w; if (share <= 0.0) { return vec2f(0.0); }
  let q = vec3f(dot(r0.xyz, d), dot(r1.xyz, d), dot(r2.xyz, d)); let w = vec3f(dot(r0.xyz, way), dot(r1.xyz, way), dot(r2.xyz, way));
  var own = 0.0; var t = 0.0; let end = min(near + ball, far); var least = 1.0; var high = 0.0;
  for (var k = 0; k < 6; k++) {
    if (k > 0 && !(t <= end)) { break; } let s = sdfBody_(i, select(q + w * t, q, k == 0));
    if (k == 0) { own = s; if (own <= 0.0) { return vec2f(0.0); } t = max(max(near - ball, 0.0), min(own, far)); continue; }
    let c = s / (wide * t + 0.02); if (c < least) { least = c; high = q.y + w.y * t; } if (least <= -1.0) { break; } t += max(s, 0.2 * ball);
  }
  return vec2f(share * (0.5 - 0.5 * clamp(least, -1.0, 1.0)) * clamp(own / (0.3 * ball), 0.0, 1.0), high / max(sdfThings[o + 4u].y, 0.01));
}
fn sdfThingSends_(i: u32, way: vec3f, high: f32) -> vec3f {
  let w = way * way; let o = ${FACES}u + 26u * i;
  return mix(sdfUnpack_(sdfFar[o + 19u]), sdfUnpack_(sdfFar[o + 18u]), smoothstep(-0.15, 0.15, high)) * (sdfUnpack_(sdfFar[o + select(20u, 21u, way.x > 0.0)]) * w.x + sdfUnpack_(sdfFar[o + select(22u, 23u, way.y > 0.0)]) * w.y + sdfUnpack_(sdfFar[o + select(24u, 25u, way.z > 0.0)]) * w.z);
}
fn sdfPast_(bits: u32, w: u32, got: vec3f, is: bool, from: vec3f, way: vec3f, far: f32, wide: f32) -> u32 {
  var light = got; var said = is; var left = bits; var met = 0u; let k = inverseSqrt(1.0 - wide * wide);
  // (a wave turns a loop as one: balls, then the shapes met: none behind a way, past its end or clear of it. Counted loops and bits: Metal guards a loop uncounted, Vulkan spells a first bit out)
  for (var n = countOneBits(left); n > 0u; n--) { let x = left - 1u; let i = countOneBits(left ^ x) - 1u; left &= x; let at = sdfThings[6u * i]; let d = from - at.xyz; let near = -dot(d, way); if (near - at.w > far || near < -at.w) { continue; } let mid = clamp(near, 0.0, far); let off = d + way * mid; let o = dot(off, off); let reach = at.w + wide * mid; if (!(o > reach * reach)) { let own = sdfThings[6u * i + 5u].w; let tight = min((own + wide * mid) * k, own + wide * far); if (!(o > tight * tight)) { met |= 1u << i; } } }
  for (var n = countOneBits(met); n > 0u; n--) {
    let x = met - 1u; let i = countOneBits(met ^ x) - 1u; met &= x; let d = from - sdfThings[6u * i].xyz;
    let shut = sdfShut_(i, d, way, -dot(d, way), far, wide); if (shut.x > 0.0) { if (!said) { light = sdfUnpack_(w); said = true; } light = mix(light, sdfThingSends_(i, way, shut.y), shut.x); }
  }
  if (said) { return sdfPack_(light); }
  return w;
}
// (what falls on a thing's sides, east, west, up, down, south, north: a word each of levels, sun, lamps, their sum as the colours' finds them; its halves' colours, upper, lower. A part a workgroup of live rows: a pass is its longest. asked: its place is read: the sun's as a lit sun faces it, the colours' as it comes)
fn sdfFaces(m: u32) {
  let n = 64u * (m >> 8u) + (m & 63u); let part = (m >> 6u) & 3u; let i = n / 6u; let o = 6u * i; let h = sdfThings[o + 4u]; if (h.w == 0.0) { return; }
  let f = n - o; let a = f / 2u; let s = 1.0 - 2.0 * f32(n & 1u); var out = vec3f(0.0); out[a] = s; let r1 = sdfThings[o + 2u]; let r2 = sdfThings[o + 3u]; let at = ${FACES}u + 26u * i; let to = at + 3u * f;
  var asked = select(1.0, r1.w, part == 3u); if (part == 1u) { asked = s * sunDirection()[a] * f32(any(sunColor() > vec3f(0.0))); }
  var mid = vec3f(0.0); var far = 0.0; if (asked > 0.0) { let r0 = sdfThings[o + 1u]; mid = sdfThings[o].xyz; far = dot(abs(vec3f(r0[a], r1[a], r2[a])), h.xyz); }
  let p = mid + out * (far + 0.15); var w = 0u;
  if (part == 1u && asked > 0.0) { w = sdfPack_(sunColor() * (asked * ${probeSun}(p))); }
  if (part == 2u) { w = sdfPack_(lampsLaid(p, out, 0.05)); }
  if (part == 0u) {
    let lit = sdfLitFrom_(p, 0); if (lit.known >= 0.05) { let t = sdfLeans_(lit); w = sdfPack_(sdfFalls_(lit.e0, t, s * vec3f(lit.r1[a], lit.g1[a], lit.b1[a]) / t.long)); }
  }
  if (part < 3u) { sdfFar[to + part] = w; return; }
  sdfFar[at + 20u + f] = sdfPack_(sdfUnpack_(sdfFar[to]) + sdfUnpack_(sdfFar[to + 1u]) + sdfUnpack_(sdfFar[to + 2u]));
  // (its colour as it comes: its sides' mean where it stood in the shape, or its own)
  if (r1.w != 0.0) { if (asked > 0.0) { let m = sdfSent_(0u, mid + out * far); if (m != 0u) { w = sdfPack_(sdfHue_(m)); } } sdfFar[${HUES}u + n] = w; }
  if (f > 1u) { return; }
  let v = u32(max(r2.w, 0.0)); var c = vec3f(f32(v & 255u), f32((v >> 8u) & 255u), f32(v >> 16u)) / 255.0; c *= c;
  if (f == 0u || r2.w < 0.0) { var hue = vec4f(0.0); if (r1.w >= 0.0) { for (var k = 0u; k < 6u; k++) { let w = sdfFar[${HUES}u + o + k]; if (w != 0u) { hue += vec4f(sdfUnpack_(w), 1.0); } } } c = select(sdfThings[o + 5u].rgb, hue.rgb / max(hue.w, 1.0), hue.w > 0.0); }
  sdfFar[at + 18u + f] = sdfPack_(c);
}

// (a way passes through a remade box of the shape its turn names)
fn sdfCrosses_(bits: u32, from: vec3f, way: vec3f, far: f32) -> bool {
  var left = bits; let back = 1.0 / select(way, vec3f(1.0e-6), abs(way) < vec3f(1.0e-6));
  while (left != 0u) {
    let i = firstTrailingBit(left); left &= left - 1u;
    let a = (sdfDirt[2u * i].xyz - from) * back; let b = (sdfDirt[2u * i + 1u].xyz - from) * back; let lo = min(a, b); let hi = max(a, b);
    if (max(max(lo.x, lo.y), max(lo.z, 0.0)) <= min(min(hi.x, hi.y), min(hi.z, far))) { return true; }
  }
  return false;
}
fn sdfTileAt_(tile: u32) -> vec3i { let f = boxFirst_(tile / ${TILES}u) >> vec3u(3u); return f + ((vec3i(sdfCube_(tile, ${SIDE}u)) - f) & vec3i(${SIDE - 1})); }
// WHERE A TILE'S PROBE STANDS: its middle, or the nearest place clear of every surface within the tile (w 0: the tile is rock).
fn sdfClearOf_(l: i32, t: vec3i) -> vec4f {
  let cell = lightBox(l).w; let mid = (vec3f(t) + 0.5) * (${2 * TILE}.0 * cell); var best = vec4f(mid, 0.0); var most = 0.0;
  for (var k = 0; k < 15; k++) {
    var p = mid;
    if (k > 6) { p += (vec3f(sdfEighth_(k - 7)) - 0.5) * (4.8 * cell); }
    else if (k > 0) { let a = (k - 1) / 2; let s = f32(((k - 1) & 1) * 2 - 1) * 2.8 * cell; p[a] += s; }
    let h = sdfIn_(camera.space, p, u32(l)); if (h.s.w < 0.0 || h.rock) { continue; }
    let open = min(h.s.w / cell, 1.5) - 0.05 * f32(k > 0) - 0.05 * f32(k > 6); if (h.s.w > 0.45 * cell && open > most) { most = open; best = vec4f(p, 1.0); if (open > 1.2) { break; } }
  }
  return best;
}
// WHAT MARCHES IS ONE RAY A ROW, a probe's or a cell's: a dispatch is as long as its longest row. sdfMarches by turn: sdfPlaces, the marching rows' probes, then cells (sdfFaces apart: a stage is sure of nine uniform buffers, the lights' shadows most); sdfFarGoes, sdfGoes, the rays that must go. sdfReads: the listed on end, row n's read said by thread n: a GPU runs neighbours as one.
struct SdfAsked { goes: bool, from: vec3f, way: vec3f, l: i32, at: u32, anew: bool }
fn sdfMarches(i: u32, turn: u32) {
  if (turn == 0u) { sdfPlaces(i); return; }
  var q: SdfAsked; if (turn == 1u) { q = sdfFarGoes(i); } else { q = sdfGoes(i); } if (!q.goes) { return; }
  let s = sdfWent_(q.from, q.way, q.l, turn != 1u);
  if (turn != 1u) { sdfHits[q.at] = s.end | select(0u, 0x1000000u, s.open < 1.2 * lightBox(q.l).w); return; }
  sdfFar[q.at] = s.end; if (q.anew) { sdfFar[q.at + 1u] = s.end; sdfFar[q.at + ${SQ}u] = s.end; sdfFar[q.at + ${SQ + 1}u] = s.end; }
}
fn sdfPlaces(n: u32) {
  if (n >= sdfStep[0].w) { sdfCellPlace_(n - sdfStep[0].w); return; }
  let e = sdfFars[n]; let tile = e.x & 0xffffu; let l = i32(tile / ${TILES}u); let cell = lightBox(l).w; if (cell == 0.0 || (e.x & ${16 << 16}u) == 0u) { return; }
  let t = sdfTileAt_(tile); let p = sdfClearOf_(l, t); var word = 0u;
  if (p.w > 0.0) { let k = vec3u(clamp(p.xyz / (${2 * TILE}.0 * cell) - vec3f(t), vec3f(0.0), vec3f(1.0)) * 511.0 + 0.5); word = 0x80000000u | (sdfLap_(t) << 27u) | k.x | (k.y << 9u) | (k.z << 18u); }
  sdfFar[${SPOTS}u + tile] = word;
}
// (a probe marched anew marches a quarter of its rays, each for the four round it; the rest at their turn, 2)
fn sdfFarGoes(i: u32) -> SdfAsked {
  var q: SdfAsked; let e = sdfFars[i / ${RAYS}u]; let ray = i % ${RAYS}u; let tile = e.x & 0xffffu; let due = e.x >> 16u; let l = i32(tile / ${TILES}u); let cell = lightBox(l).w;
  let anew = (due & 16u) != 0u; let fine = (ray & 17u) != 0u; if (cell == 0.0 || (anew && fine)) { return q; }
  let word = sdfFar[${SPOTS}u + tile]; if (!sdfStandsAt_(e.w, word)) { return q; }
  let t = sdfTileAt_(tile); let from = sdfSpot_(l, t, word); let d = sdfRayWay_(t, ray); let at = tile * ${RAYS}u + ray; let end = sdfFar[at];
  if (!(anew || ((due & 2u) != 0u && fine) || ((due & 32u) != 0u && (~end & 0x3f000000u) == 0u) || (e.z != 0u && sdfCrosses_(e.z, from, d, sdfGone_(end, cell) + 2.0 * cell)) || sdfStale_(end, l, false))) { return q; }
  return SdfAsked(true, from, d, l, at, anew);
}
// WHAT A RAY, THEN A WAY, BRINGS, ONE A ROW: its end's word AS IT LIES, or its light past what moves. A PART AND A CELL SHOW NONE, and keep theirs, till all are brought. Only what moves has a tail, laid once.
fn sdfBringOne_(n: u32) -> u32 {
  let ray = n < sdfStep[1].y; var to: u32; var w = 0xfffffffeu; var bits: u32; var sky = 0xffffffffu; var l: i32; var is: bool; var got: vec3f; var from: vec3f; var way: vec3f; var far: f32; var item = 0u;
  if ray {
    let e = sdfFars[n / ${RAYS}u]; let r = n % ${RAYS}u; let tile = e.x & 0xffffu; let due = e.x >> 16u; l = i32(tile / ${TILES}u); let cell = lightBox(l).w; let reads = (due & 1u) != 0u; let came = (due & 64u) != 0u; if cell == 0.0 || !(reads || came) { return 0u; }
    if came && (r & 0x33u) == 0u { sdfFar[${MIPS}u + tile * ${WAYS}u + sdfPart_(r)] = 0xffffffffu; atomicAnd(&sdfList[1u + tile], ~(1u << sdfPart_(r))); }
    let word = sdfFar[${SPOTS}u + tile]; if !sdfStandsAt_(e.w, word) { return 0u; }
    to = ${LIGHTS}u + tile * ${RAYS}u + r; if came { sdfFar[to] = 0xffffffffu; } if !reads { return 0u; } if (r & 0x33u) == 0u { item = sdfListItem_(to, atomicLoad(&sdfList[1u + tile]) >> sdfPart_(r)); }
    let end = sdfFar[tile * ${RAYS}u + r]; is = (end >> 30u) == 3u;
    if (end >> 30u) == 1u { w = sdfSends_(end, l); } else if (end >> 30u) == 2u { w = sdfFar[sdfOn_(end, r)]; if w == 0xffffffffu { sdfFar[${SPOTS}u + tile] = word | 0x40000000u; return item; } }
    if !(is || (e.y != 0u && w != 0xfffffffeu)) { let kept = sdfRayKeeps_(to, w); return select(kept, item, item != 0u); }
    let t = sdfTileAt_(tile); bits = e.y; way = sdfRayWay_(t, r); from = sdfSpot_(l, t, word); far = sdfGone_(end, cell) + 0.5 * cell; if is { sky = r; }
  } else {
    let i = n - sdfStep[1].y; let c = (i / ${WAYS}u) % 64u; let e = sdfTiles[i / ${64 * WAYS}u]; if e.w == 0u || ((e.x & ${22 << 16}u) == 0u && ((sdfKept[128u * e.w - 128u + 2u * c].w >> 8u) & 3u) < 2u && lightBox(i32((e.x & 0xffffu) / ${TILES}u)).w != 0.0) { return 0u; }
    let t = sdfTurn_(i / ${64 * WAYS}u, c); let k = i % ${WAYS}u; l = t.l; let cell = t.cell; let number = t.number; if k == 0u { item = (sdfStep[1].z << 17u) | (i / ${WAYS}u); }
    // (a tile's new slot: its cells hold none, their shape cells send none)
    if ((t.word & 4u) != 0u || cell == 0.0) && k < 8u { if k == 0u { sdfKept[2u * number].w = 0u; } sdfSent[number / 64u * 512u + 2u * (t.c & 3u) + 16u * ((t.c >> 2u) & 3u) + 128u * (t.c >> 4u) + (k & 1u) + 8u * ((k >> 1u) & 1u) + 64u * (k >> 2u)] = 0u; }
    if (t.word & 1u) == 0u || cell == 0.0 { return item; } if t.fresh { if (sdfStand[number] >> 30u) != 2u { return item; } } else if ((t.was >> 8u) & 3u) < 2u { return item; }
    to = i; let end = sdfHits[${WAYS}u * number + k]; let kind = end >> 30u;
    if kind == 1u { w = sdfSends_(end, l); }
    else if kind == 2u {
      let f = (vec3f(vec3u(end >> 10u, end >> 12u, end >> 14u) & vec3u(3u)) + 0.5) / 4.0; let u = 1.0 - f; let by = vec3u(${WAYS}u, ${WAYS * SIDE}u, ${WAYS * SIDE * SIDE}u); let lo = (vec3u(end >> 16u, end >> 20u, end >> 24u) & vec3u(${SIDE - 1}u)) * by; let hi = (lo + by) & (${SIDE - 1}u * by); let o = ${MIPS}u + ${WAYS * TILES}u * ((end >> 28u) & 3u) + k; var lit: vec4f;
      ${Array.from({ length: 8 }, (_, j) => `if (end & ${1 << j}u) != 0u { lit += sdfCorner_(vec3<bool>(${[1, 2, 4].map((b) => (j & b) > 0)}), lo, hi, o, u, f); }`).join("\n      ")}
      if lit.w <= 0.0 { sdfCame[to] = 0xffffffffu; return item; } got = lit.xyz / lit.w;
    }
    if !(kind == 3u || (t.e.y != 0u && (kind == 2u || w != 0xfffffffeu))) { if kind == 2u { w = sdfPack_(got); } sdfCame[to] = w; return item; }
    let q = vec3i(vec3u(e.x >> 23u, e.x >> 25u, e.x >> 27u) & vec3u(6u)); let g = (vec3i(sdfAt_(t.tile, t.c)) - ${TILE} * q) & vec3i(${LN - 1}); let b = lightBox(l).xyz; from = b + (vec3f(g) + 0.5) * (2.0 * cell); let j = ${WAYS}u * (u32(g.x + 2 * g.y + 4 * g.z) & 7u) + k; far = ${SHORT}.0 * cell;
    if kind == 1u { let a = vec3i(vec3u(end, end >> 6u, end >> 12u)); far = distance(b + (vec3f((a - ${2 * TILE} * q) & vec3i(${N - 1})) + 0.5) * cell, from); }
    else if kind == 3u { far = 1.0e9; sky = ${RAYS}u + j; }
    bits = t.e.y; is = kind != 1u; way = sdfWays_[j];
  }
  if sky != 0xffffffffu { got = sdfSkyAt_(sky, from + way * max(boxFar_(from, way, l), boxFar_(from, way, ${LEVELS - 1}))); }
  w = sdfPast_(bits, w, got, is, from, way, far, select(0.5, 0.13, ray));
  if ray { let kept = sdfRayKeeps_(to, w); return select(kept, item, item != 0u); }
  sdfCame[to] = w; return item;
}
fn sdfRayKeeps_(at: u32, w: u32) -> u32 { if sdfFar[at] != w { sdfFar[at] = w; return sdfListItem_(at, ~atomicAnd(&sdfList[at / ${RAYS}u - ${ALL - 1}u], ~(1u << sdfPart_(at))) >> sdfPart_(at)); } return 0u; }
fn sdfPart_(r: u32) -> u32 { return ((r >> 2u) & 3u) | ((r >> 4u) & 12u); }
fn sdfListItem_(at: u32, rest: u32) -> u32 { return select(0u, (sdfStep[1].z << 17u) | ((at >> 4u) & ${16 * ALL - 16}u) | sdfPart_(at), rest % 2u == 0u); }
// (where the wider level's same ray, that an end hands on to, keeps its light)
fn sdfOn_(end: u32, ray: u32) -> u32 { return ${LIGHTS}u + (((end >> 12u) & 3u) * ${TILES}u + (end & 7u) + ${SIDE}u * (((end >> 4u) & 7u) + ${SIDE}u * ((end >> 8u) & 7u))) * ${RAYS}u + ray; }
fn sdfCorner_(up: vec3<bool>, lo: vec3u, hi: vec3u, o: u32, n: vec3f, f: vec3f) -> vec4f {
  let c = select(lo, hi, up); let m = sdfFar[o + c.x + c.y + c.z]; if (m == 0xffffffffu) { return vec4f(0.0); } let s = select(n, f, up);
  return vec4f(sdfUnpack_(m), 1.0) * (s.x * s.y * s.z);
}
fn sdfReads(n: u32) {
  if (n == 0u) { atomicStore(&sdfList[0], 0u); atomicStore(&sdfList[${ALL + 1}u], 0u); }
  let i = n - sdfStep[1].x; if (${WAYS}u * n < sdfStep[1].x) { sdfHeard_(sdfFars[n].x, false, ${2 * ALL}u); } if (i < sdfStep[1].w) { let e = sdfTiles[i]; sdfHeard_(e.x, e.w == 0u, 0u); }
  let o = atomicLoad(&sdfList[${ALL + 2}u + n]); if ((o >> 17u) != sdfStep[1].z) { return; } atomicStore(&sdfList[${ALL + 2}u + n], 0u);
  if (n < sdfStep[1].x) { sdfProbeReads_(o); } else { sdfCellReads_(o); }
}
fn sdfHeard_(x: u32, dark: bool, to: u32) { let at = x & 0xffffu; if ((x & 0x10000u) != 0u && (dark || lightBox(i32(at / ${TILES}u)).w != 0.0)) { atomicMax(&sdfSaid[to + 2u * at], sdfStep[0].x); } }
fn sdfProbeReads_(o: u32) {
  let tile = (o >> 4u) & ${ALL - 1}u; let part = o & 15u; let base = tile * ${RAYS}u; let mip = ${MIPS}u + tile * ${WAYS}u + part; let word = sdfFar[${SPOTS}u + tile];
  var sum = vec3f(0.0); var had = 0.0; var most = 0u; let at = 4u * (part & 3u) + ${4 * SQ}u * (part >> 2u);
  for (var k = 0u; k < ${RAYS / WAYS}u; k++) { let got = sdfFar[${LIGHTS}u + base + at + k + ${SQ - 4}u * (k >> 2u)]; let is = got < 0xfffffffeu; had += f32(is); most = max(most, got); sum += sdfUnpack_(select(0u, got, is)); }
  if (most == 0xffffffffu) { return; }
  if ((word & 0x40000000u) != 0u) { for (var k = 0u; k < ${RAYS / WAYS}u; k++) { let ray = at + k + ${SQ - 4}u * (k >> 2u); let end = sdfFar[base + ray]; if ((end >> 30u) == 2u && sdfFar[sdfOn_(end, ray)] == 0xffffffffu) { return; } } }
  atomicOr(&sdfList[1u + tile], 1u << part); let was = sdfFar[mip]; let light = sum / max(had, 1.0); let now = sdfPack_(light); if (now == was) { return; } sdfFar[mip] = now; sdfSays_(${2 * ALL}u + 2u * tile + 1u, was != 0xffffffffu, sdfLook_(sdfUnpack_(was)), sdfLook_(light));
}
// (A CHANGE IS SAID WHERE THE LIGHT MOVED HALF A STEP OF WHAT A PIXEL CAN READ, 8 bits of the root of l / (1 + l); a large one, eight)
fn sdfLook_(c: vec3f) -> f32 { let lit = dot(c, vec3f(0.3, 0.6, 0.1)); return sqrt(lit / (1.0 + lit)); }
fn sdfSays_(at: u32, had: bool, was: f32, now: f32) -> bool { let moved = select(1.0, abs(now - was), had); if (!(moved >= ${(0.5 / 255).toFixed(6)})) { return false; } atomicMax(&sdfSaid[at], 2u * sdfStep[0].x + u32(moved >= ${(8 / 255).toFixed(6)})); return true; }
// A LIGHT CELL'S TURN. Looked at, it is placed and its ways marched: A CELL IS WORKED within reach of a surface, where a pixel
// may read it. Read, it takes its ways' mean (ways: its jog).
struct SdfCell { e0: vec3f, r1: vec3f, g1: vec3f, b1: vec3f, word: u32, step: u32 }
fn sdfUnpackCell_(a: vec4u, b: vec4u) -> SdfCell {
  let p = unpack2x16float(a.y); let q = unpack2x16float(b.x); let r = unpack2x16float(b.y); let s = unpack2x16float(b.z);
  return SdfCell(vec3f(unpack2x16float(a.x), p.x), vec3f(p.y, unpack2x16float(a.z)), vec3f(q, r.x), vec3f(r.y, s), a.w, b.w);
}
fn sdfKeptAt_(cell: u32) -> SdfCell {
  if (cell == 0xffffffffu) { return SdfCell(); }
  let row = 2u * cell; return sdfUnpackCell_(sdfKept[row], sdfKept[row + 1u]);
}
struct SdfTurn { e: vec4u, word: u32, tile: u32, l: i32, cell: f32, c: u32, number: u32, was: u32, fresh: bool }
fn sdfTurn_(row: u32, c: u32) -> SdfTurn {
  let e = sdfTiles[row]; let tile = e.x & 0xffffu; let word = e.x >> 16u; let l = i32(tile / ${TILES}u); let s = e.w;
  let number = select(64u * (s - 1u) + c, 0xffffffffu, s == 0u); var was = 0u; if (s != 0u && (word & 4u) == 0u) { was = sdfKept[2u * number].w; }
  return SdfTurn(e, word, tile, l, lightBox(l).w, c, number, was, (word & 16u) != 0u || (((was >> 8u) & 3u) == 0u && (word & 2u) != 0u));
}
fn sdfAt_(tile: u32, c: u32) -> vec3u { return sdfCube_(tile, ${SIDE}u) * ${TILE}u + sdfCube_(c, 4u); }
fn sdfCellIn_(t: SdfTurn) -> vec3i { let half = boxFirst_(u32(t.l)) >> vec3u(1u); return half + ((vec3i(sdfAt_(t.tile, t.c)) - half) & vec3i(${LN - 1})); }
// WHICH OF THE SIX CELLS BESIDE IT A LIGHT CELL SEES, a bit each (-x, +x, -y, +y, -z, +z): one of its level's box with no surface
// between where the two take their light. Turn 0: its own.
fn sdfCellPlace_(i: u32) {
  let t = sdfTurn_(i / 64u, i % 64u); if (t.number == 0xffffffffu || t.cell == 0.0 || !t.fresh) { return; }
  let g = sdfCellIn_(t); let half = boxFirst_(u32(t.l)) >> vec3u(1u); var from = vec3f(0.0); var k = vec3u(0u); var sees = 0u;
  for (var n = 0u; n < 7u; n++) {
    let j = n - 1u; let s = i32(j & 1u) * 2 - 1; let a = j / 2u; var q = g;
    if (n > 0u) { q[a] += s; if (any(q < half) || any(q >= half + vec3i(${LN}))) { continue; } }
    let mid = (vec3f(q) + 0.5) * (2.0 * t.cell); let h = sdfIn_(camera.space, mid, u32(t.l)); let near = h.s.w; var p = mid;
    if (n == 0u && (near < 0.0 || near > ${(REACH * IN).toFixed(2)} * t.cell) && !sdfCovered_(mid, t.l)) { sdfStand[t.number] = 0u; return; }
    var first = 1u; var away = vec3f(0.0); var room = 0.0;
    if ((n == 0u || (near >= 0.0 && near <= ${(REACH * IN).toFixed(2)} * t.cell)) && near < t.cell && !h.rock && dot(h.s.xyz, h.s.xyz) > 0.0) {
      first = 0u; away = -h.s.xyz / near; room = t.cell - near;
    }
    // (a cell's light is taken at its middle, a shape cell clear of the nearest surface. A MIDDLE IN ROCK HOLDS NONE: stood before the nearest surface it was, in a wall under two of its cells, the light of the far side, and a place too near that wall to be read a light cell clear of it was smoothed over it. ONE MARCH: turn 0 the move's, 1 the look's)
    for (var w = first; w < 2u; w++) {
      var mf = mid; var mw = away; var far = 2.0 * room;
      if (w == 1u) {
        if (n == 0u) {
          // (A CELL IN ROCK HOLDS NO LIGHT AND MARCHES NO WAY: read as dark, it darkened every corner it is smoothed over)
          let at = sdfIn_(camera.space, p, 0u); if ((at.s.w >= 0.0 && at.s.w < 0.3 * t.cell) || at.rock) { sdfStand[t.number] = 0x40000000u; return; }
          from = p; k = vec3u(clamp((p - mid) * (63.75 / t.cell) + 127.5, vec3f(0.0), vec3f(255.0)) + 0.5); break;
        }
        let to = p - from; far = length(to); if (far <= 0.0) { sees |= 1u << j; break; } mf = from; mw = to / far;
      }
      let got = sdfMarch(mf, mw, far, 0);
      if (w == 0u) { p = mid + away * min(room, 0.5 * got); } else if (got >= far) { sees |= 1u << j; }
    }
  }
  sdfStand[t.number] = 0x80000000u | (sees << 24u) | k.x | (k.y << 8u) | (k.z << 16u); sdfKept[2u * t.number].w = (t.was & 0xffffffc0u) | sees;
}
fn sdfGoes(i: u32) -> SdfAsked {
  var q: SdfAsked; let t = sdfTurn_(i / ${64 * WAYS}u, (i / ${WAYS}u) % 64u); let k = i % ${WAYS}u; if (t.number == 0xffffffffu || t.cell == 0.0 || (!t.fresh && ((t.was >> 8u) & 3u) < 2u)) { return q; }
  let stand = sdfStand[t.number]; if ((stand >> 30u) != 2u) { return q; }
  let g = sdfCellIn_(t); let mid = (vec3f(g) + 0.5) * (2.0 * t.cell); let d = sdfWayOf_(g, k); let o = ${WAYS}u * t.number + k; let end = sdfHits[o];
  if (!(t.fresh || ((t.word & 32u) != 0u && sdfPastBox_(end)) || ((t.word & 64u) != 0u && (end >> 30u) == 2u) || (t.e.z != 0u && sdfCrosses_(t.e.z, mid, d, ${SHORT}.0 * t.cell)) || sdfStale_(end, t.l, true))) { return q; }
  return SdfAsked(true, mid + (vec3f(vec3u(stand & 255u, (stand >> 8u) & 255u, (stand >> 16u) & 255u)) - 127.5) * (t.cell / 63.75), d, t.l, o, false);
}
fn sdfCellReads_(o: u32) {
  let step = sdfStep[0].x;
  let t = sdfTurn_((o >> 6u) & ${ALL - 1}u, o & 63u); let tile = t.tile; let word = t.word; let cell = t.cell; let number = t.number; let was = t.was; let reads = (word & 1u) != 0u;
  if ((word & 179u) == 0u || cell == 0.0) { return; } let row = 2u * number; let base = ${WAYS}u * number;
  let state = (was >> 8u) & 3u; let fresh = t.fresh; if (!fresh && state < 2u) { return; }
  var sees = was & 63u;
  if (fresh) {
    let stand = sdfStand[number]; if ((stand >> 30u) != 2u) { sdfKept[row].w = select(0u, 256u, (stand >> 30u) == 1u); return; } sees = (stand >> 24u) & 63u;
    // (every way shut within a cell: it lies in what is solid)
    var shuts = 0u; for (var k = 0u; k < ${WAYS}u; k++) { let end = sdfHits[base + k]; if ((end >> 30u) == 1u) { shuts += (end >> 24u) & 1u; } } if (shuts == ${WAYS}u) { sdfKept[row].w = 256u; return; }
  }
  let ways = ${WAYS}u * (((t.c & 3u) + ((t.c >> 1u) & 6u) + 4u * ((t.c >> 4u) + tile)) & 7u); var m0 = vec3f(0.0); var mr = vec3f(0.0); var mg = vec3f(0.0); var mb = vec3f(0.0); var turn = mb; var n = 0.0; var most = 0u;
  if (reads) { for (var k = 0u; k < ${WAYS}u; k++) {
    let w = sdfCame[${WAYS}u * (o & 0x1ffffu) + k]; let is = w < 0xfffffffeu; n += f32(is); most = max(most, w);
    let got = sdfUnpack_(select(0u, w, is)); let d = sdfWays_[ways + k];
    m0 += got; mr += d * got.r; mg += d * got.g; mb += d * got.b; turn += d * f32(is);
  } }
  if (most == 0xffffffffu || n == 0.0) { sdfKept[row].w = (was & 0xffff0000u) | (select(2u, 3u, state == 3u) << 8u) | sees; return; }
  // (A WAY LEFT OUT COUNTS AS THE MEAN OF THE REST, so it leans the light nowhere: open ground whose own surface was not laid yet leaned wholly to the sky, and shone 1.6 times as bright)
  // (A CELL THAT HELD LIGHT GOES FOUR TENTHS OF THE WAY TO ITS NEW LIGHT IN A FRAME, and says a change while it still moves, so
  // its tile is turned again. One placed anew takes its light whole)
  let twice = ${2 / WAYS}; var e0 = max(m0 / n, vec3f(0.000002)); var r1 = (mr - turn * e0.r) * twice; var g1 = (mg - turn * e0.g) * twice; var b1 = (mb - turn * e0.b) * twice;
  if (state == 3u) { let had = sdfKeptAt_(number); let by = select(1.0 - pow(0.6, f32(clamp(step - had.step, 1u, 4u))), 1.0, sdfStep[0].z == 1u); e0 = mix(had.e0, e0, by); r1 = mix(had.r1, r1, by); g1 = mix(had.g1, g1, by); b1 = mix(had.b1, b1, by); }
  let now = sdfLook_(e0); var then = was & 0xffff0000u;
  if (sdfSays_(2u * tile + 1u, state == 3u, f32(was >> 16u) / 65535.0, now)) { then = u32(now * 65535.0 + 0.5) << 16u; }
  sdfKept[row] = vec4u(pack2x16float(e0.rg), pack2x16float(vec2f(e0.b, r1.x)), pack2x16float(r1.yz), sees | 768u | then);
  sdfKept[row + 1u] = vec4u(pack2x16float(g1.xy), pack2x16float(vec2f(g1.z, b1.x)), pack2x16float(b1.yz), step);
}
// A LIGHT CELL AS ITS FOUR TEXELS: THE PLAIN MEAN OF ITS LIGHT AND OF THE CELLS' BESIDE IT THAT IT SEES, seven cells' ways: sees keeps a wall's far side out of it.
var<workgroup> sdfPic_: array<vec4u, 128>;
@compute @workgroup_size(64) fn sdfPicture(@builtin(workgroup_id) wg: vec3u, @builtin(num_workgroups) ws: vec3u, @builtin(local_invocation_index) lane: u32) {
  let row = wg.x + wg.y * ws.x; if (row >= sdfStep[1].w) { return; }
  let e = sdfTiles[row]; if ((e.x & ${69 << 16}u) == 0u) { return; }
  let tile = e.x & 0xffffu; let lc = sdfCube_(lane, 4u); let p = sdfCube_(tile, ${SIDE}u) * ${TILE}u + lc;
  if (e.w == 0u) {
    let z = vec4f(0.0);
    textureStore(sdfLightA_next_, p, z); textureStore(sdfLightB_next_, p, z); textureStore(sdfLightC_next_, p, z); textureStore(sdfLightD_next_, p, z);
    return;
  }
  let base = 2u * (64u * (e.w - 1u) + lane); let a0 = sdfKept[base]; let b0 = sdfKept[base + 1u];
  sdfPic_[2u * lane] = a0; sdfPic_[2u * lane + 1u] = b0;
  workgroupBarrier();
  let is = (a0.w >> 8u) & 3u;
  if (is < 3u) {
    let z = vec4f(0.0);
    textureStore(sdfLightA_next_, p, z); textureStore(sdfLightB_next_, p, z); textureStore(sdfLightC_next_, p, z); textureStore(sdfLightD_next_, p, z);
    return;
  }
  let own = sdfUnpackCell_(a0, b0); var n = 1.0; var e0 = own.e0; var r1 = own.r1; var g1 = own.g1; var b1 = own.b1;
  for (var k = 0u; k < 6u; k++) {
    if (((a0.w >> k) & 1u) == 0u) { continue; }
    let a = k / 2u; let st = i32(k & 1u) * 2 - 1; let nc = i32(lc[a]) + st;
    var c: SdfCell;
    if (nc >= 0 && nc < 4) {
      let ni = u32(i32(lane) + st * i32(1u << (2u * a))); let ca = sdfPic_[2u * ni];
      if (((ca.w >> 8u) & 3u) < 3u) { continue; }
      c = sdfUnpackCell_(ca, sdfPic_[2u * ni + 1u]);
    } else {
      var q = p; q[a] = (p[a] & ~${LN - 1}u) | ((p[a] + 2u * (k & 1u) - 1u) & ${LN - 1}u);
      c = sdfKeptAt_(sdfNumber_(q, 4u));
      if (((c.word >> 8u) & 3u) < 3u) { continue; }
    }
    e0 += c.e0; r1 += c.r1; g1 += c.g1; b1 += c.b1; n += 1.0;
  }
  let by = 1.0 / n;
  textureStore(sdfLightA_next_, p, vec4f(e0 * by, 1.0)); textureStore(sdfLightB_next_, p, vec4f(r1 * by, 1.0)); textureStore(sdfLightC_next_, p, vec4f(g1 * by, 1.0)); textureStore(sdfLightD_next_, p, vec4f(b1 * by, 1.0));
}

// A SHAPE CELL'S TURN: what a pixel in it reads, the light two cells out from its surface on its side; and what its surface sends back: its own light, and its colour times what falls on it (the light that comes round; the sun's and the lamps' as lib/light gives them, through their shadows). ITS OWN LIGHT IS ITS LEVEL'S WORD, the share of this cell that glows: a finer level's is a finer cell's.
struct SdfShape { lit: SdfLit, out: vec3f, sent: vec4f }
fn sdfLays(i: u32) {
  let turn = sdfTurn[i / ${4 * 512}u][(i / 512u) % 4u]; let tile = turn & 0xffffu;
  let at = sdfCube_(tile, ${SIDE}u) * 8u + sdfCube_(i % 512u, 8u);
  var lit = vec4f(0.0); var lean = array<vec4f, 3>();
  if ((turn >> 16u) != ${CLEARED}u) {
    let k = sdfNumber_(at, 8u); let s = sdfShapeCell_(vec3i(at), k, turn >> 16u); if (s.sent.a < 0.0) { return; }
    if (k != 0xffffffffu) { sdfSent[k] = select(0u, max(sdfPack_(s.sent.rgb), 1u), s.sent.a > 0.5); }
    if (s.lit.known >= 0.05) {
      let e0 = max(s.lit.e0, vec3f(1.0e-7)); let past = s.sent.a - 1.0; let is = select(1.0, 0.875, past > 0.0); lit = vec4f(sqrt(s.lit.e0 / (1.0 + s.lit.e0)), 1.0) * is; let w = sdfLeans_(s.lit);
      for (var a = 0u; a < 3u; a++) {
        let d = vec3f(s.lit.r1[a], s.lit.g1[a], s.lit.b1[a]) / w.long; let to = smoothstep(-0.35, 0.35, s.out[a]); var by = vec3f(0.0);
        if (to > 0.0) { by += (sdfFalls_(s.lit.e0, w, d) / e0 - 1.0) * to; } if (to < 1.0) { by -= (sdfFalls_(s.lit.e0, w, -d) / e0 - 1.0) * (1.0 - to); }
        lean[a] = vec4f((by + 3.0) / 6.0 * is, select(0.0, 0.502 - 0.249 * past * s.out[a], past > 0.0));
      }
    }
  }
  textureStore(sdfShine_next_, at, lit); for (var a = 0u; a < 3u; a++) { textureStore(sdfShine_next_, at + vec3u(0u, 0u, (a + 1u) * ${N * LEVELS}u), lean[a]); }
}
fn sdfPlaced_(k: vec3u, cell: f32) -> vec3f { return (vec3f(k) - 512.0) * (cell / 64.0); }
fn sdfPackNormal_(n: vec3f) -> u32 {
  let m = abs(n.x) + abs(n.y) + abs(n.z); if (m <= 0.0) { return 0u; }
  var o = n.xy / m; if (n.z < 0.0) { o = (1.0 - abs(o.yx)) * select(vec2f(-1.0), vec2f(1.0), o >= vec2f(0.0)); }
  return pack2x16snorm(o);
}
fn sdfUnpackNormal_(w: u32) -> vec3f {
  let o = unpack2x16snorm(w); var n = vec3f(o, 1.0 - abs(o.x) - abs(o.y));
  if (n.z < 0.0) { n = vec3f((1.0 - abs(n.yx)) * select(vec2f(-1.0), vec2f(1.0), n.xy >= vec2f(0.0)), n.z); }
  return normalize(n);
}
fn sdfShapeCell_(at: vec3i, i: u32, lays: u32) -> SdfShape {
  let l = at.z / ${N}; let cell = lightBox(l).w;
  let none = SdfShape(); if (cell == 0.0) { return none; }
  // (a kept cell with no light lies as its walk laid it)
  var p = vec4u(0u); if (i != 0xffffffffu) { p = sdfPlace[i]; }
  var k = p.x; var m = p.y; var g = p.w;
  if (lays != 1u && (k & 0xc0000000u) == 0x40000000u) { return SdfShape(none.lit, none.out, vec4f(-1.0)); }
  let first = boxFirst_(u32(l)); let g3 = first + ((vec3i(at.xy, at.z % ${N}) - first) & vec3i(${N - 1}));
  // (A CELL IN ROCK HOLDS THE LIGHT BEFORE ITS SURFACE, not behind: a pixel reads a cell out from its face, across a floor nearer than that under a boulder, and by a corner its read is smoothed over the cells behind the other wall)
  // (ITS LIGHT IS READ AT q, sdfClear_'s, kept in sdfPlace to a 64th of a cell: a light cell's middle exactly; static geometry cached in sdfPlace[i].zw skips sdfIn_ on lighting-only lays)
  let mid = (vec3f(g3) + 0.5) * cell; let f = u32(max(l - 1, 0));
  var here = mid; var out = vec3f(0.0, 1.0, 0.0); var foot = mid; var q = mid; var falls = vec3f(0.0); var pastOff = 0.0;
  if (lays != 1u && (g & 0x80000000u) != 0u) {
    if (k >= 0x80000000u) {
      out = sdfUnpackNormal_(p.z);
      if ((g & 0x60000000u) == 0x20000000u) { here = mid + (vec3f(sdfEighth_(i32((g >> 26u) & 7u))) - 0.5) * cell; }
      foot = here - out * (f32((g >> 12u) & 8191u) * (${REACH / 8191}) * cell);
      pastOff = f32(g & 4095u) * ${4 / 4095} - 1.0;
      q = mid + sdfPlaced_(vec3u(k & 1023u, (k >> 10u) & 1023u, (k >> 20u) & 1023u), cell);
    } else if (k == 2u) {
      falls = sdfLitFrom_(here, l).e0;
    }
  } else {
    var h = sdfIn_(camera.space, mid, f);
    // (A CELL AT A FACE IS LAID FROM THE OPENEST OF ITS CORNERS: where a face goes through its middle the shape says no way from it, nor a side. No corner stands a quarter of a cell clear in a wall one cell thick: that cell is rock)
    let split = h.s.w >= 0.0 && h.s.w < 0.15 * cell; var corner = 0u;
    if (split) { h.rock = true; var open = 0.25 * cell; for (var j = 0; j < 8; j++) { let pt = mid + (vec3f(sdfEighth_(j)) - 0.5) * cell; let e = sdfIn_(camera.space, pt, f); if (!e.rock && e.s.w > open) { open = e.s.w; here = pt; h = e; corner = u32(j); } } }
    // (ITS SHAPE IS READ UNDER NO BRANCH, AND WHETHER A SURFACE IS NEAR IS k's TOP BIT BEHIND THE WALKS: an Adreno 830 answers a yes or no kept over them wrong)
    let v = h.s; let back = h.rock;
    if (dot(v.xyz, v.xyz) > 0.0 && v.w <= ${REACH}.0 * cell) {
      let long = length(v.xyz); if (long > 0.001) { out = -v.xyz / long; } if (back) { out = -out; } foot = here + v.xyz;
      if (lays == 1u || k < 0x80000000u) {
        // (A cell in rock whose nearest surface has rock before it too, two solids' shared face, says no light. AIR BEHIND THE SURFACE, 1.4 cells from the middle each way, is a wall so thin that both its sides read this cell: looked for all round, since straight behind a corner's cell stands the other wall)
        k = 0x40000000u; if (!(back && sdfIn_(camera.space, foot + out * (0.3 * cell), f).rock)) {
          k = 0x80000000u; for (var j = 0; j < 8 && v.w < cell; j++) { let pt = mid + (vec3f(sdfEighth_(j)) - 0.5) * (2.8 * cell); let e = sdfIn_(camera.space, pt, f); if (dot(pt - foot, out) < 0.0 && e.s.w > 0.05 * cell && !e.rock) { k = 0xc0000000u; } }
          let n = vec3u(clamp(round((sdfClear_(foot, out, l) - mid) / (cell / 64.0) + 512.0), vec3f(0.0), vec3f(1023.0))); k |= n.x | (n.y << 10u) | (n.z << 20u);
        }
      }
      if (k == 0x40000000u) {
        if (i != 0xffffffffu) { sdfPlace[i] = vec4u(k, m, 0u, 0u); }
        return SdfShape(none.lit, out, vec4f(0.0, 0.0, 0.0, 1.0));
      }
      // (a over 1: A WALL THINNER THAN ITS PLACES READ OVER, how far its middle lies behind the place a cell out from this one's, in cells. A cell through the surface stands behind the wall's far face, before it or on it: nearest that one, and where this face is a whole cell off surely. A WALL GOES ON HALF A CELL EACH WAY from there: past a plank's edge or a beam's no place is behind it)
      var thin = false;
      if (!back) {
        let past = sdfIn_(camera.space, here - out * cell, f); let deep = select(1.0, -1.0, past.rock); let half = 0.5 * (cell + v.w - deep * past.s.w);
        thin = past.s.w >= 0.0 && deep * dot(past.s.xyz, out) > 0.5 * v.w - 0.4 * cell;
        for (var j = 0u; j < 6u && thin; j++) { var o = vec3f(0.0); o[j / 2u] = (f32(j & 1u) - 0.5) * cell; let e = sdfIn_(camera.space, here - out * (half + dot(o, out)) + o, f); thin = e.rock || e.s.w < 0.3 * cell; }
        if (thin) { pastOff = (half - dot(here - mid, out)) / cell; }
      }
      let distQ = u32(clamp(round(v.w / cell * ${8191 / REACH}), 0.0, 8191.0));
      let pastQ = u32(clamp(round((pastOff + 1.0) * ${4095 / 4}), 0.0, 4095.0));
      g = 0x80000000u | select(0u, 0x40000000u, back) | select(0u, 0x20000000u, split) | (corner << 26u) | select(0u, 0x02000000u, thin) | (distQ << 12u) | pastQ;
      if (i != 0xffffffffu) { sdfPlace[i] = vec4u(k, m, sdfPackNormal_(out), g); }
      q = mid + sdfPlaced_(vec3u(k & 1023u, (k >> 10u) & 1023u, (k >> 20u) & 1023u), cell);
    }
    // (what is scattered sends back its colour's share of what falls on it from all round, and lets that share of the rest through: never more than fell on it, however pale; and the sun's and the lamps', as a leaf takes them, faced anyhow)
    else {
      // (nor one at the very middle of such a wall, its two faces as near)
      let cov = (h.cover || v.w < 0.0) && sdfCovered_(here, l); let dark = !cov && (v.w < 0.0 || v.w > ${(REACH * 244 / 255).toFixed(3)} * cell || (back && v.w < cell));
      let keeps = select(0u, select(select(1u, 2u, cov), 0x40000000u, dark), h.l <= u32(l));
      let gKeeps = select(0u, 0x80000000u, keeps == 1u || keeps == 2u);
      if ((keeps != k || gKeeps != g) && i != 0xffffffffu) { sdfPlace[i] = vec4u(keeps, m, 0u, gKeeps); }
      k = select(keeps, 2u, cov); g = gKeeps;
      if (dark) { return none; }
      if (cov) { falls = sdfLitFrom_(here, l).e0; }
    }
  }
  let covers = k == 2u;
  var s = none.lit; var own = vec3f(0.0); var paint = vec3f(0.0); if (!covers) {
  s = sdfLightAt_(q, l);
  // (at rest, a cell its own level lights: t, the tiles of the eight light cells its light is smoothed from and those beside. None said since: sent.a under nought, it lies as it lay)
  if (lays > 4u && s.known >= 0.05) {
    let b = vec3i(floor(q / (2.0 * cell) - 0.5)); var j = 0;
    for (; j < 8; j++) { let t = sdfSpotOf_(l, (b + 3 * sdfEighth_(j) - 1) >> vec3u(2u)); if (sdfStep[0].x - (atomicLoad(&sdfSaid[2u * t + 1u]) >> 1u) < (lays >> 3u)) { break; } }
    if (j == 8) { return SdfShape(s, out, vec4f(-1.0)); }
  }
  if (k < 0x80000000u) { return SdfShape(s, vec3f(0.0), vec4f(0.0)); }
  let isBack = (g & 0x40000000u) != 0u; let isSplit = (g & 0x20000000u) != 0u;
  // (A THIN WALL'S OWN CELL SAYS NO LIGHT, and one a face goes through none where the far side is darker: each holds one side's light, and pixels and ways of both read it. Of the cells in air each side's stay, or by day an eave and a wall's foot are black)
  if (k >= 0xc0000000u && (isBack || (isSplit && dot(sdfLightAt_(mid - out * (2.0 * cell), l).e0 - 0.8 * s.e0, vec3f(1.0)) < 0.0))) { s.known = 0.0; }
  // (A cell in rock sends nothing back: a way that ends in it began in rock)
  if (isBack) { return SdfShape(s, out, vec4f(0.0, 0.0, 0.0, 1.0)); }
  if (lays < 3u || m == 0u) {
    var drawn = 0u; var glows = 0u; for (var j = 0u; j < 2u; j++) { if (j == 1u && (drawn == 0u || (((drawn >> 1u) & 1u) | ((drawn >> 15u) & 2u)) >= u32(l))) { break; } glows = sdfSent_(j * u32(l), here); if (j == 0u) { drawn = glows; } }
    m = (glows & 0xfffe0000u) | (drawn & 0xfffdu) | 2u; if (i != 0xffffffffu) { sdfPlace[i].y = m; }
  }
  // (no colour drawn: a grey card's, till its own is laid)
  own = sdfOwn_(m); paint = sdfHue_(m); if ((m & 1u) == 0u) { paint = vec3f(0.18); }
  // (no light of its own level: the wider's, or a fresh cell is first read dark where light comes round; not by so thin a wall, which the wider lies across)
  var lit = s; if (s.known < 0.05 && k < 0xc0000000u) { lit = sdfLitFrom_(q, l + 1); }
  if (lit.known >= 0.05) { falls += sdfFell_(lit, out); }
  }
  // (asked from one place: a device makes twice what is asked from two. The sun's by how a face is turned, whole on what is scattered; the lamps' spread in square meters)
  let on = select(foot, here, covers); let way = select(out, vec3f(0.0), covers); let faced = select(dot(out, sunDirection()), 1.0, covers);
  var sun = vec3f(0.0); if (faced > 0.0) { sun = sunColor() * (faced * ${probeSun}(on + way * (0.5 * cell))); } let lamps = lampsLaid(on, way, 0.25 * cell * cell);
  if (covers) { let hue = sdfCover(here, max(u32(l), 1u)).rgb; return SdfShape(s, vec3f(0.0), vec4f(hue * (1.0 - 0.5 * hue) * (2.0 * falls + 0.5 * sun + 0.5 * lamps), 1.0)); }
  return SdfShape(s, out, vec4f(own + paint * (falls + (sun + lamps)), select(1.0, 2.0 + pastOff, (g & 0x02000000u) != 0u)));
}

// radiance(at, way, roughness) -> the light that comes to a place along a way, from the far probes round it that see it: smoothed between
// four of their rays where the way is spread little (roughness squared, radians), between four parts of the ball where it is wide. a: 1, or 0 where none is kept.
fn sdfWrap_(p: vec2i, n: i32) -> vec2i {
  var q = p; if (q.x < 0 || q.x >= n) { q = vec2i(select(2 * n - 1 - q.x, -1 - q.x, q.x < 0), n - 1 - q.y); }
  if (q.y < 0 || q.y >= n) { q = vec2i(n - 1 - q.x, select(2 * n - 1 - q.y, -1 - q.y, q.y < 0)); }
  return q;
}
fn radiance(at: vec3f, way: vec3f, roughness: f32) -> vec4f {
  let rough = roughness * roughness;
  let word = sdfProbes_(at, 0, ${LEVELS}, 0.25); if (word == 0u) { return vec4f(0.0); }
  let w = i32((word >> 28u) & 3u); let t = sdfRound_(word); let part = fract(at / (${2 * TILE}.0 * lightBox(w).w) - 0.5); let broad = clamp(rough * 5.0 - 0.5, 0.0, 1.0); var sum = vec4f(0.0);
  for (var s = 0; s < 2; s++) {
    let counts = select(1.0 - broad, broad, s == 1); if (counts <= 0.0) { continue; }
    let n = select(${SQ}, 4, s == 1); let q = sdfSquare_(way) * f32(n) - 0.5; let b = vec2i(floor(q)); let f = q - floor(q);
    for (var j = 0u; j < 32u; j++) {
      if (((word >> (j & 7u)) & 1u) == 0u) { continue; }
      let o = sdfEighth_(i32(j & 7u)); let c = vec2i(i32((j >> 3u) & 1u), i32(j >> 4u));
      let p = select(1.0 - part, part, o == vec3i(1)); let g = select(1.0 - f, f, c == vec2i(1)); let e = sdfWrap_(b + c, n);
      let m = sdfFar[select(${LIGHTS}u + ${RAYS}u * sdfSpotOf_(w, t + o), ${MIPS}u + ${WAYS}u * sdfSpotOf_(w, t + o), s == 1) + u32(e.x + n * e.y)];
      if (m < 0xfffffffeu) { sum += vec4f(sdfUnpack_(m), 1.0) * (counts * p.x * p.y * p.z * g.x * g.y); }
    }
  }
  if (sum.a <= 0.0) { return vec4f(0.0); }
  return vec4f(sum.rgb / sum.a, 1.0);
}

// -> what falls on a face (a: known; the light is times it) and one facing way (roundAlong_: no way, no read), an axis read once. sdfLean_: an axis a way
// turns by under an eighth is not read; one by more counts from there: no line shows a read's start.
var<private> roundAlong_: vec3f;
fn sdfLean_(way: vec3f) -> vec3f { return (way - clamp(way, vec3f(-0.125), vec3f(0.125))) / 0.875; }
var<private> roundLean_: array<vec4f, 3>;
fn sdfFaced_(g: vec3f, l: i32, s: vec4f, normal: vec3f, way: vec3f, had: u32) -> vec4f {
  let y = s.rgb / s.a; let lit = y * y / max(1.0 - y * y, vec3f(0.004)); let k = 6.0 / s.a; let n = sdfLean_(normal); let w = sdfLean_(way); var by = vec3f(1.0); var along = by;
  ${[..."xyz"].map((a, i) => `if (n.${a} != 0.0 || w.${a} != 0.0) { var t = roundLean_[${i}]; if ((had & ${i ? 2 : 1}u) == 0u) { t = sdfShines_(g, ${(i + 1) * LEVELS} + l); } let c = t.rgb * k - 3.0; if (n.${a} != 0.0) { by += n.${a} * c; } if (w.${a} != 0.0) { along += w.${a} * c; } }`).join(" ")}
  if (dot(way, way) > 0.0) { roundAlong_ = lit * max(along, vec3f(0.0)) * s.a; }
  return vec4f(lit * max(by, vec3f(0.0)) * s.a, s.a);
}

// Inner levels blend into the next between ${NEAR} and ${FAR} cells from the eye,
// a ball its box holds wherever it stands. On the last level the sky
// follows. Use the lit part of the whole box there. Fade the slab
// leaving at the next hop. Its replacement fades in from the same
// boundary, including the half-cell hysteresis on either side.
// (roundWay_: a way reading where the face does, said ahead; roundSent_: its round by those reads, a over nought if said)
var<private> roundWay_: vec3f;
var<private> roundSent_: vec4f;
fn irradiance(at: vec3f, normal: vec3f) -> vec4f {
  // (READ AT THE FACE: a picture's lean would take each pebble's light from its own place, a cell off)
  var sum = vec3f(0.0); var sent = sum; var had = 0.0; let face = faced_(normal); let way = roundWay_; roundWay_ = sum;
  for (var l = 0; l < ${LEVELS}; l++) {
    if (!(had < 1.0)) { break; } let cell = lightBox(l).w; if (cell == 0.0) { continue; } if (!isEye) { if (!boxHas_(l)) { continue; } }
    let most = clamp((lightBox(${LEVELS + 1} + (l >> 1u))[1 + (l & 1)] - distance(at, lightBox(${LEVELS}).yzw) / cell) / ${FAR - NEAR}.0, 0.0, 1.0); if (most <= 0.0) { continue; }
    let g = (at + face * cell - lightBox(l).xyz) / cell;
    var edge = min(g, ${N}.0 - g);
    if (l == ${LEVELS - 1}) {
      let travel = (lightBox(${LEVELS}).yzw - lightBox(l).xyz) / cell - ${N / 2}.0;
      let away = travel * sign(${N / 2}.0 - g);
      edge -= ${HOP}.0 * smoothstep(vec3f(${HOP / 4 - 0.5}), vec3f(${HOP / 2 - 0.5}), away);
    }
    let inside = min(min(edge.x, edge.y), edge.z);
    let share = min(clamp((inside - 1.5) / 4.0, 0.0, 1.0), most) * (1.0 - had); if (share <= 0.0) { continue; }
    // (A cell out, or a quarter: a pocket narrower than a cell holds no light a cell out, no sky's share: its own cell's, laid for its surface)
    // (OF THE EIGHT CELLS SMOOTHED THOSE ACROSS A WALL THINNER THAN ONE ARE LEFT OUT: a cell by such a wall writes non-zero alpha in lean[0..2] (sdfLays), so lx.a > 0 filters out normal air/rock boundaries before the 8-corner loop)
    var p = at; var s = vec4f(0.0); var hadLean = 0u;
    for (var k = 0; k < 2 && s.a < 0.02; k++) {
      p = at / cell + face * select(1.0, 0.25, k == 1); s = sdfShines_(p, l);
      if (s.a < 0.02 || s.a >= 0.99) { continue; }
      let lx = sdfShines_(p, ${LEVELS} + l);
      if (lx.a <= 0.0) { roundLean_[0] = lx; hadLean = 1u; break; }
      hadLean = 3u;
      s = vec4f(0.0); roundLean_ = array<vec4f, 3>(s, s, s);
      let ln = sdfLean_(normal); let lw = sdfLean_(way);
      let ny = ln.y != 0.0 || lw.y != 0.0; let nz = ln.z != 0.0 || lw.z != 0.0;
      for (var j = 0; j < 8; j++) {
        let c = vec3i(floor(p - 0.5)) + sdfEighth_(j); let mid = vec3f(c) + 0.5; let w = 1.0 - abs(p - mid); let n = w.x * w.y * w.z; let t = (c & vec3i(${N - 1})) + vec3i(0, 0, l * ${N});
        let x = textureLoad(sdfShine, t + vec3i(0, 0, ${LEVELS * N}), 0);
        var y = vec4f(0.0); var z = vec4f(0.0);
        if (x.a > 0.0) {
          y = textureLoad(sdfShine, t + vec3i(0, 0, ${2 * LEVELS * N}), 0); z = textureLoad(sdfShine, t + vec3i(0, 0, ${3 * LEVELS * N}), 0);
          let v = (vec3f(x.a, y.a, z.a) - 0.502) / 0.249; let far = length(v);
          if (dot(at / cell - mid, v) > far * (far - 1.0)) { continue; }
        } else {
          if (ny) { y = textureLoad(sdfShine, t + vec3i(0, 0, ${2 * LEVELS * N}), 0); }
          if (nz) { z = textureLoad(sdfShine, t + vec3i(0, 0, ${3 * LEVELS * N}), 0); }
        }
        s += n * textureLoad(sdfShine, t, 0); roundLean_[0] += n * x; roundLean_[1] += n * y; roundLean_[2] += n * z;
      }
    }
    if (s.a < 0.02) { continue; } s = sdfFaced_(p, l, s, normal, way, hadLean);
    let part = share * smoothstep(0.02, 0.2, s.a); sum += s.rgb * (part / s.a); sent += roundAlong_ * (part / s.a); had += part;
  }
  roundSent_ = vec4f(sent, dot(way, way));
  // (where no level holds light: the sky's, by skyShare. A CELL THAT HOLDS NONE DRAWS NO WALL BLACK)
  var open = 1.0 - had;
  if (open > 0.0) { open *= skyShare(at + normal * 0.06); }
  return vec4f(sum, open);
}
`;

;$run.rule=2;$module("light/indirect.js",$m,{});
