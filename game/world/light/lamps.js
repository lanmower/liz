import{detail,gpu}from"../../../spawn/draw/gpu.mjs";import{canvas}from"../../../spawn/device/device.mjs";import{changedAt as $changedAt,goneAt as $goneAt,havingAt as $havingAt,module as $module,nearAt as $nearAt,on,spawnAt as $spawnAt,worldPosition}from"../../../spawn/core/world.mjs";import{adds as $adds,run as $run,site as $site}from"../../../spawn/core/run.mjs";import{runs as $runs}from"../../../spawn/net/authority.mjs";import*as $m from"./lamps.js";$run.rule=3;const $z=(v)=>{$run.add=0;return v};const $s0=$site("light/lamps.js",63,0),$s1=$site("light/lamps.js",431,1),$s2=$site("light/lamps.js",437,2),$s3=$site("light/lamps.js",442,3),$s4=$site("light/lamps.js",443,4),$s5=$site("light/lamps.js",485,5),$s6=$site("light/lamps.js",490,6),$s7=$site("light/lamps.js",491,7),$s8=$site("light/lamps.js",492,8),$s9=$site("light/lamps.js",496,9),$s10=$site("light/lamps.js",519,10);

import { eye, focusPlace, seconds } from "../lib/eye.mjs";
import { sentence } from "../lib/sentence.mjs";
import "./shadows.js";
import { DISC8, WEIGHTS, traceText } from "./filter.js";
import { GUARD as PAGE_GUARD, pageText } from "./pages.mjs";
import { EASE, nearer } from "./ease.js";
import "../gloss/grain.js";
import { GLOWCELL, GLOWOUT, GLOWX, GLOWY, GLOWREACH, GLOWN, GLOWNONE } from "./glowsize.js";
import { FOLLOWED, OVERS, linear, plane, shone, ringNow, OWN, TOPS, SHADES } from "./now.js";
import { shaped } from "../lib/shaped.mjs";

export const listed = ["lamplight", "lampsAt", "lampsLaid", "lampsGlint_", "lampsPlain_", "lampsRound", "lampsRound_plainer", "flatLamp", "Lamp", "lamp", "lampThing", "lampSides"];
export const RINGS = 7, CELL = 4, GX = 32, GY = 8, GZ = 32, CELLS = GX * GY * GZ;
const RINGED = Math.log2(CELLS), CELLED = Math.log2(CELL);

export const NEARS = 10;

const REACH = CELL * (1 << (RINGS - 1)) * (GX / 2 + 1);

export const REACH2 = 96;
const SWEEP2 = REACH2 / 6;

const PLACES = 64;

export const WORTH = 1, SMALL = 0.3, BROAD = 1;

const MOST = 32768, NODES = 131072;
export const rangeOf = (q) => (q.range > 0 ? q.range : 4 * Math.sqrt(q.steady > 0 ? q.steady : q.intensity));





const LEAST = 0.25; let reachBy = 1, shownBy = 1, aims = 1, held = 0, owed = 0, rises = 0, since = 0;







const WALK = 16;


export const LISTS = RINGS * CELLS + PLACES, ROW = 12;
const BOX = 4 * RINGS + 4 + 4 * SHADES;
export const LAMPS = OWN + 4 * RINGS + 4;

export const SIDE = 32, TILE = 32, GUARD = 2, own = ringNow.subarray(OWN);
const NODE = LISTS + 4 * SIDE * SIDE, ALL = (ROW + 8) * MOST + NODE + 4;
export let AT = 0, SPOTS = 0, lampRows, lampWords, lampLists;

const heard = () => ({ length: 0, [Symbol.iterator]: [].values });
export const set = [], slot = new Map(), worth = new Uint8Array(MOST), nigh = new Uint16Array(MOST), nearby = [], stirs = { n: 0, epoch: 0 }, spaces = new Uint32Array(MOST), shade = [], stirred = heard(), lost = heard();
const stir = (i) => { const s = shade[i]; if (!s.stir) { s.stir = true; stirred[($z(stirred.length += $adds(1)) - 1)] = s; } };

export const made = new Float32Array(4 * MOST + 4);
const PAD = 0.25, WAS = 4 * MOST, celled = new Float32Array(MOST + 1), uncut = new Float32Array(MOST), thin = new Float32Array(MOST + 1).fill(1);


let table = $spawnAt($s0, { "light/table": {} });
export const tells = (space, x, y, z, r) => { if (shone.to !== null && x === x && r > 0) shone.to(space, x, y, z, r); };

const ball = new Float64Array(4);
const lies = (i) => { const o = ROW * i; ball[0] = rows[o]; ball[1] = rows[o + 1]; ball[2] = rows[o + 2]; };
function balls(i) {
  lies(i);
  if (shone.at === undefined) tells(spaces[i], ball[0], ball[1], ball[2], ball[3]); else if (ball[0] === ball[0] && ball[3] > 0) shone.at(spaces[i], ball);
}

const lit = new Float32Array(3), glow = new Float32Array(3), hue = { l: 1, c: 0, h: 0 }; let told, halves;
export const reach = (i, to) => { if (to === undefined) return halves[4 * i + 3]; to[3] = halves[4 * i + 3]; };

const F1 = new Float32Array(1), U1 = new Uint32Array(F1.buffer);
const half = () => { const b = U1[0], e = ((b >>> 23) & 255) - 112; return ((b >>> 16) & 0x8000) | (e <= 0 ? 0 : e > 30 ? 0x7bff : (e << 10) | ((b >>> 13) & 1023)); };
const turned = (a) => Math.round((a / Math.PI - 2 * Math.round(a / (2 * Math.PI))) * 32767) & 0xffff;

const swept2 = [], chain = (space) => { for (let e = 0; e < seconds.length; e++) if (space !== spaceNow && seconds[e].space === space) return RINGS * CELLS + (space & (PLACES - 1)); return 0; };
const kept2 = (space, x, y, z) => { for (let e = 0; e < seconds.length; e++) { const f = seconds[e].focus; if (f[0] === space && Math.hypot(x - f[1], y - f[2], z - f[3]) <= REACH2) return true; } return false; };
let had2 = 0;

const where = new Float64Array(5), spot = where.subarray(0, 4), corner = new Int32Array(3 * RINGS), last = new Int8Array(MOST).fill(-1), left = new Int32Array(MOST >> 5);
const nodesIn = new Int32Array(RINGS + 1), FAR = 3e8;
let first = 0, nodesN = 0, free = 0, top = 1, full = false, fullSaid = false, spaceNow = -1, flatNow = false, lamp = 0, into = -1, whole = 0, ring = 0;

const RUNS = 11, RUN = 1 << RUNS, low = new Int32Array(Math.ceil(ALL / RUN)).fill(ALL), high = new Int32Array(low.length), least = new Int32Array(2).fill(low.length), most = new Int32Array(2).fill(-1);
const tell = (at, n) => { const b = at >> RUNS, r = +(at >= AT); if (b < least[r]) least[r] = b; if (b > most[r]) most[r] = b; if (at < low[b]) low[b] = at; if (at + n > high[b]) high[b] = at + n; };
const untold = (a, b) => { low.fill(ALL, a >> RUNS, (b + RUN - 1) >> RUNS); high.fill(0, a >> RUNS, (b + RUN - 1) >> RUNS); };

let room = 0, rows, words, gave;
function rooms() {
  const was = words, at = AT, g = gave, t = told, h = halves; room = room ? 2 * room : RUN >> 1; AT = ROW * room; SPOTS = AT + LISTS; gave = new Float64Array(10 * room); told = new Float32Array(6 * room); halves = new Float32Array(4 * room); if (g) { gave.set(g); told.set(t); halves.set(h); }
  rows = lampRows = new Float32Array(AT + NODE + 8 * room + 4); words = lampWords = new Uint32Array(rows.buffer); lampLists = words.subarray(AT);
  if (was) { words.set(was.subarray(0, ROW * set.length)); lampLists.set(was.subarray(at)); buffers.lampRows = rows; untold(0, was.length); least.fill(low.length); most.fill(-1); }
}
rooms();
export const buffers = { lampRows, glowRows: new Uint32Array(4 * GLOWN).fill(GLOWNONE, 3, 4) };
const runs = (r) => {
  let a = -1, b = 0;
  for (let k = least[r], end = most[r]; k <= end; k++) if (high[k] !== 0) {
    if (a >= 0 && low[k] > b + RUN) { gpu.writeBuffer(lampRows, a, b - a); a = -1; }
    if (a < 0) a = low[k]; b = high[k]; low[k] = ALL; high[k] = 0;
  }
  if (a >= 0) gpu.writeBuffer(lampRows, a, b - a);
  least[r] = low.length; most[r] = -1;
};
const sends = (i) => tell(ROW * i, ROW);

export function shadowed(i, w, b) { w |= b << 30; if (words[ROW * i + 7] !== w) { words[ROW * i + 7] = w; sends(i); } }
export function lays() { runs(0); }
function links(c, i) {
  if (into >= 0) return renames(c);
  let n = free;
  if (n) free = lampLists[NODE + 2 * n + 1]; else if (top <= NODES) { if (top > 4 * room) rooms(); n = top++; } else { full = true; return; }
  lampLists[NODE + 2 * n] = i; lampLists[NODE + 2 * n + 1] = lampLists[c]; lampLists[c] = n; tell(AT + NODE + 2 * n, 2); tell(AT + c, 1); nodesIn[c >> RINGED]++; nodesN++;
}

function lets(n, c) { lampLists[NODE + 2 * n + 1] = free; free = n; nodesIn[c >> RINGED]--; nodesN--; }
function unlinks(c, i) {
  let p = 0, n = lampLists[c];
  while (n && lampLists[NODE + 2 * n] !== i) { p = n; n = lampLists[NODE + 2 * n + 1]; }
  if (!n) return;
  const next = lampLists[NODE + 2 * n + 1];
  if (p) { lampLists[NODE + 2 * p + 1] = next; tell(AT + NODE + 2 * p, 2); } else { lampLists[c] = next; tell(AT + c, 1); }
  lets(n, c);
}
function nears(i, is) {
  const p = nigh[i];
  if (is && !p) nigh[i] = nearby.push(set[i]);
  if (!is && p) { const l = nearby.pop(); nigh[i] = 0; if (p <= nearby.length) nigh[slot.get((nearby[p - 1] = l))] = p; }
}

function relists(i, b) {
  if (spaces[i] !== spaceNow) return;
  const m = 4 * i, nx = made[m], ny = made[m + 1], nz = made[m + 2], nr = celled[i], f = thin[i], was = last[i];
  lamp = i; last[i] = -1;
  for (let k = first, held = false; k < RINGS && !(held && k > was); k++) {
    const s = CELL << k, c = 3 * k, x0 = corner[c] * s, x1 = x0 + GX * s, y0 = corner[c + 1] * s, y1 = y0 + (flatNow ? GZ : GY) * s, z0 = corner[c + 2] * s, z1 = z0 + GZ * s;
    let some;
    if (b === m && !held && k <= was) { const dx = Math.max(x0 - nx, 0, nx - x1), dy = f * Math.max(y0 - ny, 0, ny - y1), dz = flatNow ? 0 : Math.max(z0 - nz, 0, nz - z1); some = dx * dx + dy * dy + dz * dz < nr * nr; } else some = differs(k, held ? -1 : m, k <= was ? b : -1);
    if (!held) {
      if (some) last[i] = k;
      held = nx - nr >= x0 && nx + nr <= x1 && ny - nr / f >= y0 && ny + nr / f <= y1 && (flatNow || (nz - nr >= z0 && nz + nr <= z1));
    }
    if (k === first) nears(i, some);
  }
}

function differs(k, a, b) {
  const A = a >= 0 && made[a] === made[a] && celled[a >> 2] > 0, B = b >= 0 && made[b] === made[b] && celled[b >> 2] > 0; if (!A && !B) return false;
  const p = A ? a : b, t = B ? b : a, x = made[p], y = made[p + 1], z = made[p + 2], r = A ? celled[a >> 2] : 0, f = thin[p >> 2], u = made[t], v = made[t + 1], w = made[t + 2], q = B ? celled[b >> 2] : 0, g = thin[t >> 2];
  const s = CELL * (1 << k), o = 3 * k, flat = flatNow, r2 = r * r, q2 = q * q;
  const ax = Math.max(corner[o], Math.floor(Math.min(x - r, u - q) / s)), bx = Math.min(corner[o] + GX - 1, Math.floor(Math.max(x + r, u + q) / s));
  const ay = Math.max(corner[o + 1], Math.floor(Math.min(y - r / f, v - q / g) / s)), by = Math.min(corner[o + 1] + (flat ? GZ : GY) - 1, Math.floor(Math.max(y + r / f, v + q / g) / s));
  const az = flat ? 0 : Math.max(corner[o + 2], Math.floor(Math.min(z - r, w - q) / s)), bz = flat ? 0 : Math.min(corner[o + 2] + GZ - 1, Math.floor(Math.max(z + r, w + q) / s));
  let some = false;
  for (let cy = ay; cy <= by; cy++) {
    const dy = f * Math.max(cy * s - y, 0, y - (cy + 1) * s), ey = g * Math.max(cy * s - v, 0, v - (cy + 1) * s);
    for (let cz = az; cz <= bz; cz++) {
      const dz = flat ? 0 : Math.max(cz * s - z, 0, z - (cz + 1) * s), ez = flat ? 0 : Math.max(cz * s - w, 0, w - (cz + 1) * s);
      for (let cx = ax; cx <= bx; cx++) {
        const dx = Math.max(cx * s - x, 0, x - (cx + 1) * s), ex = Math.max(cx * s - u, 0, u - (cx + 1) * s), now = dx * dx + dy * dy + dz * dz < r2;
        if (now) some = true;
        if (now === ex * ex + ey * ey + ez * ez < q2) continue;
        const c = word(k, cx, cy, cz);
        if (now) links(c, lamp); else unlinks(c, lamp);
      }
    }
  }
  return some;
}
let boxed = false, churn = 0, counted = -1;
function grows(i) {
  const m = 4 * i, r = made[m + 3];
  if (spaces[i] !== spaceNow || !(r > 0) || made[m] !== made[m]) return;
  for (let k = 0; k < 3; k++) {
    const deep = flatNow && k === 2, low = deep ? -3e38 : made[m + k] - r, high = deep ? 3e38 : made[m + k] + r;
    if (low < own[BOX + k]) { own[BOX + k] = low; boxed = true; }
    if (high > own[BOX + 4 + k]) { own[BOX + 4 + k] = high; boxed = true; }
  }
}
function rebounds() { churn = 0; boxed = true; own.fill(3e38, BOX, BOX + 3); own.fill(-3e38, BOX + 4, BOX + 7); for (let i = 0; i < set.length; i++) grows(i); }
rebounds();


const beside = new Int16Array(MOST + (32 << 9)).fill(-1), binOf = new Uint16Array(MOST);



const groups = new Map(), groupOf = new Int32Array(MOST), closer = new Int16Array(MOST);
const bin = (e, x, y, z) => (e << 27) | ((x & 511) << 18) | ((y & 511) << 9) | (z & 511);


const xs = new Uint8Array(64), ys = new Uint8Array(64 << 3), zs = new Uint8Array(64 << 6), levels = new Uint32Array(2);
function toggled(b) {
  const z = b - MOST, y = z >> 3, x = y >> 3, e = x >> 3;
  const r = zs[y]; if ((zs[y] ^= 1 << (z & 7)) && r) return;
  const p = ys[x]; if ((ys[x] ^= 1 << (y & 7)) && p) return;
  const l = xs[e]; if ((xs[e] ^= 1 << (x & 7)) && l) return;
  levels[e >>> 5] ^= 1 << e;
}
function occupied(b) {
  toggled(b);
  if (!due[b]) toggled(b + (32 << 9));
}
function binned(i, group) {
  let p = binOf[i];
  if (p ? groupOf[i] === group : group === null) return;
  const to = group === null ? 0 : MOST + (group >>> 18 & (31 << 9)) + (group >>> 12 & (7 << 6)) + (group >>> 6 & (7 << 3)) + (group & 7);
  if (p) {
    const was = groupOf[i], after = closer[i]; let t = groups.get(was);
    if (t !== i) { while (closer[t] !== i) t = closer[t]; closer[t] = after; }
    else if (after < 0) groups.delete(was); else groups.set(was, after);
  }
  if (to) {
    
    
    let before = -1;
    if (to === p) for (let t = beside[p]; t !== i; t = beside[t]) if (groupOf[t] === group) before = t;
    groupOf[i] = group;
    if (before >= 0) { closer[i] = closer[before]; closer[before] = i; }
    else { closer[i] = groups.get(group) ?? -1; groups.set(group, i); }
  }
  if (p === to) return;
  if (p) { const head = p; while (beside[p] !== i) p = beside[p]; beside[p] = beside[i]; if (beside[head] < 0) occupied(head); }
  if ((binOf[i] = to)) { if (beside[to] < 0) occupied(to); beside[i] = beside[to]; beside[to] = i; }
}


function span(lo, hi, s, wide) {
  const first = Math.floor(lo * s) - wide, n = Math.floor(hi * s) + wide - first + 1;
  const bits = (n >= 8 ? 255 : n > 0 ? (1 << n) - 1 : 0) << (first & 7);
  return bits | ((first & 504) << 16) | (n > 8 ? 1 << 25 : 0);
}
export const HITS = [];


function bins(space, x0, y0, z0, x1, y1, z1, cap) {
  const wide = cap ? 1 : 0;
  let found = 0;
  const plane = cap ? 0 : 32;
  for (let l = levels[plane >> 5]; l; l &= l - 1) {
    const e = 31 - Math.clz32(l & -l), s = 2 ** (8 - e), j0 = e + plane;
    const mx = span(x0, x1, s, wide), my = span(y0, y1, s, wide), mz = span(z0, z1, s, wide);
    
    const compact = cap && e < 31 && !((mx | my | mz) & (1 << 25)), link = compact ? closer : beside;
    for (let u = xs[j0] * 257 & mx; u;) {
      const i = 31 - Math.clz32(u), x = (j0 << 3) + (i & 7); u ^= 1 << i;
      const bx = (e << 27) | ((((mx >>> 16) + i) & 511) << 18);
      for (let v = ys[x] * 257 & my; v;) {
        const j = 31 - Math.clz32(v), y = (x << 3) + (j & 7); v ^= 1 << j;
        const by = bx | ((((my >>> 16) + j) & 511) << 9);
        for (let w = zs[y] * 257 & mz; w;) {
          const k = 31 - Math.clz32(w), b = MOST + (y << 3) + (k & 7); w ^= 1 << k;
          if (!cap) { owes(b - (32 << 9)); continue; }
          const first = compact ? (groups.get(by | (((mz >>> 16) + k) & 511)) ?? -1) : beside[b];
          for (let t = first | 0; t >= 0; t = link[t]) {
            if (spaces[t] !== space) continue;
            const o = ROW * t, r = halves[4 * t + 3], rr = r * r;
            const px = rows[o], dx = x0 === x1 ? x0 - px : Math.max(x0 - px, 0, px - x1);
            const xx = dx * dx;
            if (xx >= rr) continue;
            const py = rows[o + 1], dy = y0 === y1 ? y0 - py : Math.max(y0 - py, 0, py - y1);
            const xy = xx + dy * dy;
            if (xy >= rr) continue;
            const pz = rows[o + 2], dz = z0 === z1 ? z0 - pz : Math.max(z0 - pz, 0, pz - z1);
            if (xy + dz * dz < rr) {
              HITS[found++] = shade[t];
              if (found === cap) return found;
            }
          }
        }
      }
    }
  }
  return found;
}
export function meets(space, x0, y0, z0, x1, y1, z1) {
  return space === spaceNow ? bins(space, +x0, +y0, +z0, +x1, +y1, +z1, Infinity) : 0;
}

const line = new Uint16Array(32 << 9), due = new Uint8Array(beside.length);
const owes = (b) => { if (!due[b]) { toggled(b + (32 << 9)); due[b] = 1; line[(held + owed++) % line.length] = b; } };
function clearBins() {
  beside.fill(-1); binOf.fill(0); groups.clear();
  levels.fill(0); xs.fill(0); ys.fill(0); zs.fill(0);
  held = owed = rises = 0; due.fill(0);
}
function tolls() {
  const x = ball[0], y = ball[1], z = ball[2], r = ball[3];
  bins(spaceNow, x - r, y - r, z - r, x + r, y + r, z + r, 0);
}

function holds(i, walks) {
  const o = ROW * i, m = 4 * i, far = made[m + 3], r = rows[o + 3] === 0 ? 0 : halves[m + 3], off = Math.sqrt((rows[o] - made[m]) ** 2 + (rows[o + 1] - made[m + 1]) ** 2 + (rows[o + 2] - made[m + 2]) ** 2), stands = off + r <= far && (r > 0 ? 2 * r > far : far <= 0);
  lies(i);
  if (!walks) { const e = Math.min(31, Math.max(0, Math.ceil(Math.log2(r)) + 8)), s = 2 ** (8 - e); binned(i, r > 0 && ball[0] === ball[0] ? bin(e, Math.floor(ball[0] * s), Math.floor(ball[1] * s), Math.floor(ball[2] * s)) : null); tolls(); }
  if (r > 0) { const x = ball[0], y = ball[1], z = ball[2], found = bins(spaces[i], x, y, z, x, y, z, 64); const n = Math.max(0, found - 1) - (words[o + 3] & 63); if (n !== 0) { words[o + 3] += n; sends(i); } }
  const wider = Math.fround(off > 0 || far > 0 ? r * (1 + PAD) : r), w = !stands ? (off === off ? wider : r) : off + r <= uncut[i] ? uncut[i] : far, by = Math.min(1, reachBy * 2 ** ((Math.clz32((words[o + 3] & 63) + 1) - 25) / 2)), c = Math.fround(w - (1 - by) * Math.abs(rows[o + 3])), f = flatNow ? 1 : Math.fround(by);
  if (!stands || c !== celled[i] || f !== thin[i]) {
    made.copyWithin(WAS, m, m + 4); celled[MOST] = celled[i]; celled[i] = c; uncut[i] = w; thin[MOST] = thin[i]; thin[i] = f;
    if (!stands) { made[m] = rows[o]; made[m + 1] = rows[o + 1]; made[m + 2] = rows[o + 2]; made[m + 3] = wider; churn++; grows(i); stir(i); }
    relists(i, WAS);
  }
  shade[i].snug = made[m + 3] <= Math.fround(1.25 * halves[m + 3]);
}

function places(i, is, tilt) {
  const o = ROW * i, l = set[i], space = where[0], x = where[1], y = where[2], z = where[3], x0 = rows[o], y0 = rows[o + 1], z0 = rows[o + 2], lit = rows[o + 3] !== 0;
  if (!is || x !== x || y !== y || z !== z) return ends(l);
  
  if (space !== spaces[i]) { ends(l); if (reached(true)) keeps(l, true); return; }
  const way = turned(where[4]) + 65536 * turned(tilt);
  const moved = x0 !== Math.fround(x) || y0 !== Math.fround(y) || z0 !== Math.fround(z);
  if (!moved && words[o + 6] === way) return;
  ball[3] = halves[4 * i + 3];
  if (moved && lit) { balls(i); tolls(); }
  rows[o] = x; rows[o + 1] = y; rows[o + 2] = z; words[o + 6] = way;
  if (!lit) return;
  sends(i);
  if (moved) { const s = shade[i], q = SPOTS + 4 * s.cell; if (!(s.cell >= 0 && (x - rows[q]) ** 2 + (y - rows[q + 1]) ** 2 + (z - rows[q + 2]) ** 2 < shaped.sdf?.STEP ** 2)) stir(i); holds(i); }
  balls(i);
  if (worth[i]) stirs.n++;
}

export function shines(i) {
  
  const s = shade[i], o = ROW * i, g = 10 * i, p = s.shut ? 0 : Math.min(s.intensity, 65504 / Math.max(gave[g], gave[g + 1], gave[g + 2], 1));
  F1[0] = gave[g] * p; words[o + 4] = half(); F1[0] = gave[g + 1] * p; words[o + 4] += 65536 * half(); F1[0] = gave[g + 2] * p; words[o + 5] = half() | (words[o + 5] & 0xffff0000); sends(i);
}

function dims(i, v, steady, all) {
  const s = shade[i], o = ROW * i, m = 4 * i, t = 6 * i, g = 10 * i;
  if (all) {
    const l = set[i]; const q = l.light.lamp, angle = q.angle, cast = +q.castShadow, bare = l.size === undefined, sx = bare ? 0 : l.size.x, sy = bare ? 0 : l.size.y, sz = bare ? 0 : l.size.z, none = l.color === undefined, big = Math.max(sx, sy, sz), wide = big > SMALL, cone = angle > 0 ? Math.cos(Math.min(angle, 3) / 2) : -2, hx = wide ? Math.fround(sx / 2) : 0, hy = wide ? Math.fround(sy / 2) : 0, hz = wide ? Math.fround(sz / 2) : 0;
    gave[g + 4] = none ? 0 : l.color.l; gave[g + 5] = hue.c = none ? 0 : l.color.c; gave[g + 6] = hue.h = none ? 0 : l.color.h; gave[g + 7] = sx; gave[g + 8] = sy; gave[g + 9] = sz; hue.l = none ? 1 : gave[g + 4]; linear(glow, 0, hue, 1); gave.set(glow, g); s.angle = angle; s.range = q.range; halves[m] = hx; halves[m + 1] = hy; halves[m + 2] = hz; s.casts = cast === 1 && (big <= BROAD || !shaped.sdf); if (s.cast !== cast) { s.cast = cast; stir(i); }
    const body = bare ? 0 : wide ? -1 : Math.fround(Math.hypot(sx, sy, sz) / 2); if (rows[o + 10] !== body) { rows[o + 10] = body; stir(i); } F1[0] = hx; words[o + 8] = half(); F1[0] = hy; words[o + 8] += 65536 * half(); F1[0] = hz; words[o + 9] = half(); F1[0] = cone; words[o + 5] = 65536 * half(); if (told[t + 4] !== Math.fround(cone)) { told[t + 4] = cone; told[t] = NaN; }
  }
  if (!all && v === s.intensity && steady === gave[g + 3]) return;
  const was = halves[m + 3], lv = steady > 0 && v > 0 ? +steady : +v, far = v > 0 ? (s.range > 0 ? s.range : 4 * Math.sqrt(lv)) : 0, wide = Math.hypot(halves[m], halves[m + 1], halves[m + 2]), out = Math.fround(far + wide), near = !all && out === was;
  s.intensity = +v; gave[g + 3] = steady; s.bright = Math.max(s.bright, v);
  if (!near) { F1[0] = wide > 0 ? -far : far; words[o + 3] = far > 0 ? ((U1[0] + 32) & ~63) | (words[o + 3] & 63) : 0; halves[m + 3] = out; }
  shines(i);
  const worthy = s.casts && s.bright * far * far >= WORTH ? 1 : 0;
  if (near ? worthy > worth[i] : worthy + worth[i] > 0) { worth[i] = worthy; stirs.n++; }
  if (near && s.casts && v * HOLDS > s.was) { s.was = +v; stirs.n++; }
  
  F1[0] = steady > 0 && v > 0 ? steady / v : 1; words[o + 9] = (words[o + 9] & 0xffff) + 65536 * half(); lit[0] = gave[g] * lv; lit[1] = gave[g + 1] * lv; lit[2] = gave[g + 2] * lv;
  ball[3] = Math.max(was, out);
  if (shone.to !== null && (told[t] !== lit[0] || told[t + 1] !== lit[1] || told[t + 2] !== lit[2] || told[t + 3] !== out || told[t + 5] !== Math.fround(far))) {
    told.set(lit, t); told[t + 3] = out; told[t + 5] = far; balls(i);
  }
  if (!near) holds(i);
}
const given = (l, i) => dims(i, l.light.lamp.intensity, l.light.lamp.steady, true);

const DARK = canvas.getContext === undefined, gives = (l, i) => (DARK ? () => {} : given)(l, i), heads = (i, at, x) => (DARK ? () => {} : places)(i, at, x);

export const HOLDS = 0.75;
function keeps(l, is) {
  if (set.length === MOST) { full = true; return; }
  const i = set.length, o = ROW * i, space = where[0]; if (i === room) rooms();
  
  table.light.table.of[i] = l;
  set.push(l); slot.set(l, i); worth[i] = 0; last[i] = -1; spaces[i] = space; ats[i] = round;
  shade.push({ i, stir: false, ease: false, cut: false, away: 0, took: false, snug: false, need: 15, fresh: 1, shut: false, cast: -1, casts: false, intensity: 0, bright: 0, was: 0, when: 0, range: 0, angle: 0, cell: -1, big: 0, to: -1, next: 0, home: false, due: false, stale: false, far: 0, want: 0, off: 0, slot: -1, shown: 0, named: false, near: 0, by: 0, look: 0, px: 0 });
  rows.fill(0, o, o + ROW); words[o + 11] = space; halves.fill(0, 4 * i, 4 * i + 4); told.fill(NaN, 6 * i, 6 * i + 6); rows[o] = NaN; made.fill(NaN, 4 * i, 4 * i + 3); made[4 * i + 3] = celled[i] = uncut[i] = 0;
  gives(l, i); places(i, is, l.rotation === undefined ? 0 : l.rotation.x);
  if (slot.get(l) === i && chain(space)) links(chain(space), i);
}
const renames = (c) => { let n = lampLists[c]; while (n && lampLists[NODE + 2 * n] !== lamp) n = lampLists[NODE + 2 * n + 1]; if (n) { lampLists[NODE + 2 * n] = into; tell(AT + NODE + 2 * n, 2); } };
function ends(l) {
  const i = slot.get(l), o = ROW * i, gone = shade[i];
  churn++;
  reach(i, ball); balls(i); tolls(); rows[o] = NaN; holds(i);
  if (chain(spaces[i])) unlinks(chain(spaces[i]), i);
  const moved = set.pop(), j = set.length, to = shade.pop();
  slot.delete(l);
  if (worth[i] || worth[j]) stirs.n++;
  if (moved !== l) {
    const b = binOf[j] ? groupOf[j] : null; binned(j, null);
    lamp = j; into = i;
    for (let k = 0; k <= last[j]; k++) differs(k, 4 * j, -1);
    if (chain(spaces[j])) renames(chain(spaces[j]));
    into = -1;
    set[i] = moved; slot.set(moved, i); shade[i] = to; to.i = i; table.light.table.of[i] = moved; rows.copyWithin(o, ROW * j, ROW * j + ROW); halves.copyWithin(4 * i, 4 * j, 4 * j + 4); told.copyWithin(6 * i, 6 * j, 6 * j + 6); gave.copyWithin(10 * i, 10 * j, 10 * j + 10); worth[i] = worth[j]; nigh[i] = nigh[j]; last[i] = last[j]; ats[i] = ats[j]; spaces[i] = spaces[j]; made.copyWithin(4 * i, 4 * j, 4 * j + 4); celled[i] = celled[j]; uncut[i] = uncut[j]; thin[i] = thin[j]; sends(i); binned(i, b);
  }
  worth[j] = nigh[j] = 0; last[j] = -1; gone.i = -1; lost[($z(lost.length += $adds(1)) - 1)] = gone;
}

const word = (k, cx, cy, cz) => k * CELLS + (cx & (GX - 1)) + GX * (flatNow ? cy & (GZ - 1) : (cz & (GZ - 1)) + GZ * (cy & (GY - 1)));
function frees(cx, cy, cz) {
  const c = word(ring, cx, cy, cz); let n = lampLists[c]; if (!n) return;
  while (n) { const next = lampLists[NODE + 2 * n + 1], i = lampLists[NODE + 2 * n]; left[i >> 5] |= 1 << i; lets(n, c); n = next; }
  lampLists[c] = 0; tell(AT + c, 1);
}
function comes(cx, cy, cz) {
  const k = ring, s = CELL << k, flat = flatNow, c = word(k, cx, cy, cz);
  for (let n = lampLists[word(k + 1, cx >> 1, cy >> 1, cz >> 1)]; n; n = lampLists[NODE + 2 * n + 1]) {
    const i = lampLists[NODE + 2 * n], q = 4 * i, r = celled[i];
    const dx = Math.max(cx * s - made[q], 0, made[q] - (cx + 1) * s), dy = thin[i] * Math.max(cy * s - made[q + 1], 0, made[q + 1] - (cy + 1) * s), dz = flat ? 0 : Math.max(cz * s - made[q + 2], 0, made[q + 2] - (cz + 1) * s);
    if (dx * dx + dy * dy + dz * dz < r * r) { links(c, i); if (k === first) nears(i, true); }
  }
}
function outside(ax, ay, az, bx, by, bz, enter) {
  const ny = flatNow ? GZ : GY, nz = flatNow ? 1 : GZ;
  for (let cy = ay; cy < ay + ny; cy++) for (let cz = az; cz < az + nz; cz++) {
    const row = cy >= by && cy < by + ny && cz >= bz && cz < bz + nz;
    for (let cx = ax; cx < ax + GX; cx++) { if (row && cx >= bx && cx < bx + GX) { cx = bx + GX - 1; continue; } if (enter) comes(cx, cy, cz); else frees(cx, cy, cz); }
  }
}
function shifts(k, x, y, z) {
  const o = 3 * k, ox = corner[o], oy = corner[o + 1], oz = corner[o + 2], all = k === RINGS - 1;
  ring = k;
  if (nodesIn[k]) outside(ox, oy, oz, all ? FAR : x, y, z, false);
  corner[o] = x; corner[o + 1] = y; corner[o + 2] = z; own[4 * k] = x; own[4 * k + 1] = y; own[4 * k + 2] = z;
  for (let w = 0; w << 5 < set.length; w++) for (let b = left[w]; b; b &= b - 1) { const i = 32 * w + 31 - Math.clz32(b & -b); left[w] = 0; if (all) last[i] = k - 1; relists(i, 4 * i); }
  if (all) { for (let i = 0; i < set.length; i++) if (last[i] < 0) relists(i, 4 * i); } else if (nodesIn[k + 1]) outside(x, y, z, ox, oy, oz, true);
}
const stays = (c, g) => (c < g ? g : c > g + 1 ? g + 1 : c);

function ringed(k) {
  first = k; full = false; lampLists.fill(0, 0, LISTS); nearby.length = 0; nigh.fill(0); last.fill(-1); nodesIn.fill(0); nodesN = 0; free = 0; top = 1; untold(AT, words.length); stirs.n++; whole = (1 << RINGS) - 1;
  for (let j = 0; j < RINGS; j++) for (let a = 0; a < 3; a++) own[4 * j + a] = j < k ? FAR : corner[3 * j + a];
  for (let i = 0; i < set.length; i++) if (spaces[i] === spaceNow) relists(i, 4 * i); else if (chain(spaces[i])) links(chain(spaces[i]), i);
  gpu.writeBuffer(lampRows, AT + RINGS * CELLS, PLACES);
}

function tabled() { table = $spawnAt($s1, { "light/table": {} }); const of = table.light.table.of; if (of.length < set.length) of.length = set.length; for (let i = 0; i < set.length; i++) of[i] = set[i]; }

let nap = false, eyes = true;

const shown = new Float64Array(8), ways = new Set();
function stands(l) { const is = worldPosition(l, shown); for (let k = 0; k < 5; k++) where[k] = shown[k]; if (is && shown[7] !== 0) ways.add(l); else ways.delete(l); return is; }
function seeks(at, far) {const $r=$run.rule,$t=$run.thing;try{ for (const l of $nearAt($s2, at, far, "light/lamp")) {let $g0=$run.rule=$runs($run.thing=l);if (!slot.has(l) && reached(stands(l))) keeps(l, true);;};$run.rule=$r;$run.thing=$t; }finally{$run.rule=$r;$run.thing=$t}}
function sought() { let seek = seconds.length !== had2; for (let e = 0; e < seconds.length && !seek; e++) if (seconds[e].space !== spaceNow) { const f = seconds[e].focus, w = (swept2[seconds[e].n] ??= [0, 0, 0, 0]); seek = w[0] !== f[0] || Math.max(Math.abs(f[1] - w[1]), Math.abs(f[2] - w[2]), Math.abs(f[3] - w[3])) > SWEEP2; } return seek; }
$run.rule=2;const ear = on("draw", () => {const $r=$run.rule,$t=$run.thing;try{
  const space = eye.space;
  
  for (const t of $goneAt($s3, "light/table")) {let $g1=$run.rule=$runs($run.thing=t);if (t === table) tabled();;};$run.rule=$r;$run.thing=$t;
  for (const l of $goneAt($s4, "light/lamp")) {let $g2=$run.rule=$runs($run.thing=l);if (slot.has(l)) ends(l);;};$run.rule=$r;$run.thing=$t;
  if (space === 0) return;
  plane.eyed = eyed; plane.cell = CELLED;
  let swept = false, shifted = false; round++;
  $run.rule=2;if (eyes || !nap) {
    eyes = false;
    const flat = plane.flat, anew = space !== spaceNow || flat !== flatNow;
    if (anew) {
      for (let k = 0; k < shade.length; k++) shade[k].i = -1;
      set.length = shade.length = stirred.length = lost.length = 0; stirs.epoch++; slot.clear(); worth.fill(0); clearBins(); corner.fill(-FAR); spaceNow = space; flatNow = flat; tells(space, 0, 0, 0, Infinity);
      own[4 * RINGS + 1] = space; ringed(0);
    }
    swept = shifted = anew;
    
    { const to = Math.min(1, Math.max(LEAST, detail)); if (to !== aims) { aims = to; since = Infinity; } } if (anew) shownBy = reachBy = aims;
    
    const fx = focusPlace[1] | 0, fy = focusPlace[2] | 0, fz = focusPlace[3] | 0;
    for (let k = RINGS - 1; k >= 0; k--) {
      const b = k + CELLED, o = 3 * k, gx = (fx >> b) - (GX >> 1), gy = (fy >> b) - (flat ? GZ >> 1 : 3), gz = flat ? corner[o + 2] : (fz >> b) - (GZ >> 1);
      if (((corner[o] - gx) | (corner[o + 1] - gy) | (corner[o + 2] - gz)) >> 1 === 0) continue;
      const x = stays(corner[o], gx), y = stays(corner[o + 1], gy), z = flat ? 0 : stays(corner[o + 2], gz);
      if (anew || k < first) { corner[o] = x; corner[o + 1] = y; corner[o + 2] = z; if (k < first) continue; own[4 * k] = x; own[4 * k + 1] = y; own[4 * k + 2] = z; } else shifts(k, x, y, z);
      shifted = true; whole |= 1 << k; if (k === RINGS - 1) swept = true;
    }
    
    if (swept) {
      seeks(focusPlace, REACH);
      for (let i = set.length - 1; i >= 0; i--) if (spaces[i] === space && Math.max(Math.abs(rows[ROW * i] - focusPlace[1]), Math.abs(rows[ROW * i + (flat ? 1 : 2)] - focusPlace[flat ? 2 : 3])) > REACH * 1.25) ends(set[i]);
    }
    
    if ((anew || sought()) && !flat && seconds.length + had2 !== 0) {
      had2 = seconds.length; stirs.n++;
      for (let c = RINGS * CELLS; c < LISTS; c++) { for (let m = lampLists[c]; m; ) { const next = lampLists[NODE + 2 * m + 1]; lets(m, c); m = next; } if (lampLists[c] !== 0) { lampLists[c] = 0; tell(AT + c, 1); } }
      for (const n in swept2) swept2[n][0] = 0;
      for (let e = 0; e < seconds.length; e++) {
        const o = seconds[e], w = (swept2[o.n] ??= [0, 0, 0, 0]); for (let k = 0; k < 4; k++) w[k] = o.focus[k];
      }
      for (let i = set.length - 1; i >= 0; i--) if (spaces[i] !== space) { const q = ROW * i; if (kept2(spaces[i], rows[q], rows[q + 1], rows[q + 2])) links(chain(spaces[i]), i); else ends(set[i]); }
      for (let e = 0; e < seconds.length; e++) seeks(seconds[e].focus, REACH2);
    }
  }
  
  for (const l of $changedAt($s5, 0, "light/lamp")) {$run.thing=l;
    let i = slot.get(l); const q = l.light.lamp;
    if (i === undefined ? l.at !== undefined && reached(worldPosition(l, spot)) : rows[ROW * i + 3] === 0 && q.intensity > 0 && shade[i].cast >= 0) { const is = stands(l); if (i === undefined) keeps(l, is); else heads(i, is, l.rotation === undefined ? 0 : l.rotation.x); i = slot.get(l); }
    if (i !== undefined) { const s = shade[i]; if (q.range !== s.range || q.angle !== s.angle || +q.castShadow !== s.cast) gives(set[i], i); else dims(i, q.intensity, q.steady); }
  };$run.thing=$t;
  for (const l of $changedAt($s6, 0, "color", "light/lamp.angle")) {$run.thing=l; const i = slot.get(l), g = 10 * i, c = l.color; if (i !== undefined && (c.l !== gave[g + 4] || c.c !== gave[g + 5] || c.h !== gave[g + 6])) gives(l, i); };$run.thing=$t;
  for (const l of $changedAt($s7, 0, "size", "light/lamp.angle")) {$run.thing=l; const i = slot.get(l), g = 10 * i, z = l.size; if (i !== undefined && (z.x !== gave[g + 7] || z.y !== gave[g + 8] || z.z !== gave[g + 9])) gives(l, i); };$run.thing=$t;
  for (const l of $changedAt($s8, 0, "at", "light/lamp.angle")) {$run.thing=l;
    const i = slot.get(l);
    if (i === undefined ? reached(worldPosition(l, spot)) : ats[i] !== round && rows[ROW * i + 3] !== 0) { const is = stands(l); if (i === undefined) keeps(l, is); else { ats[i] = round; places(i, is, l.rotation === undefined ? 0 : l.rotation.x); } }
  };$run.thing=$t;
  for (const l of $changedAt($s9, 0, "rotation", "light/lamp.angle")) {$run.thing=l; const i = slot.get(l); if (i !== undefined && ats[i] !== round && rows[ROW * i + 3] !== 0) heads(i, stands(l), l.rotation.x); };$run.thing=$t;
  for (const l of ways) { const i = slot.get(l); if (i === undefined || rows[ROW * i + 3] === 0) ways.delete(l); else if (ats[i] !== round) { ats[i] = round; places(i, stands(l), l.rotation === undefined ? 0 : l.rotation.x); } }
  if (aims > reachBy || (shownBy === aims && reachBy !== aims)) { reachBy = aims; for (let i = 0; i < set.length; i++) if (binOf[i]) owes(binOf[i]); rises = owed; }
  for (let n = WALK; n > 0 && owed > 0; owed--, rises--) { const b = line[held]; held = (held + 1) % line.length; due[b] = 0; if (beside[b] >= 0) toggled(b + (32 << 9)); for (let j = beside[b]; j >= 0; j = beside[j], n--) holds(j, true); }
  if (shownBy > aims || (rises <= 0 && shownBy < aims)) { const now = performance.now() / 1000; shownBy = nearer(shownBy, aims, Math.max(0, now - since) / EASE); since = now; boxed = true; }
  
  if (first > 0 && reachBy === 1 && rises <= 0 && nodesN + 8 * nodesIn[first] < NODES / 2) { ringed(first - 1); shifted = true; }
  while (full && set.length < MOST && first < RINGS - 1) { ringed(first + 1); shifted = true; }
  if (swept || churn > set.length + 16) rebounds();
  if (shifted || boxed || counted !== set.length || own[4 * RINGS + 2] !== AT / 4) { boxed = false; own[4 * RINGS] = counted = set.length; own[4 * RINGS + 2] = AT / 4; own[4 * RINGS + 3] = shownBy ** -2 / 64; gpu.writeBuffer(ringNow, OWN, TOPS - OWN); }
  for (let k = 0; whole >> k; k++) if (whole & (1 << k)) { gpu.writeBuffer(lampRows, AT + k * CELLS, CELLS); untold(AT + k * CELLS, AT + (k + 1) * CELLS); }
  if (most[1] >= 0) runs(1);
  whole = 0;
  if (full && !fullSaid) Promise.reject(sentence("lamps-full", new Error(`light: more lamps reach the camera than the light keeps (${MOST} lamps, ${NODES} places in the cells' chains)`)));
  fullSaid = full; full = false;
  if (!(shifted || owed > 0 || ways.size > 0 || shownBy !== aims || reachBy !== aims) && nap) return "loop";;$run.rule=$r;
}finally{$run.rule=$r;$run.thing=$t}});
function eyed(far) {const $r=$run.rule,$t=$run.thing;try{ nap = true; if (far || (!flatNow && sought())) { eyes = true; $run.rule=2;ear.wake();;$run.rule=$r; } }finally{$run.rule=$r;$run.thing=$t}}
function reached(is) { return is && (where[0] === spaceNow ? Math.hypot(where[1] - focusPlace[1], where[2] - focusPlace[2], where[3] - focusPlace[3]) <= REACH : kept2(where[0], where[1], where[2], where[3])); }

const ats = new Uint32Array(MOST);
let round = 0;

export const lampTable = $havingAt($s10, "light/table");

const drawn = (face, F = (t) => (face ? t : "")) => `fn ${face ? "lampDrawn" : "lampAired_"}(w: u32, i: u32, from: vec3f, at: vec3f${F(", normal: vec3f, wide2: f32")}) -> f32 {
  let k = (w >> 25u) & 15u; let s = lightRow(${LAMPS / 4}u + k); let to = at - from;
  // (OF SIX PICTURES, THE ONE THE PLACE READ LIES IN: by the face's own place a read beside where two meet left its picture's edge, a bright line round a room)
  // (see: the place as that picture sees it, across, up and ahead, meters: shadows.js, SIDES; lies: its face's normal so; x, y: the axis it looks along, else z)
  var b = to; let a = abs(b); let g = select(vec3f(1.0), vec3f(-1.0), b < vec3f(0.0)); var tile = 6u * k; var see = vec3f(0.0);${F(" var lies = vec2f(0.0); var along = 0.0;")}
  if (s.y > 1.5) {
    let x = (a.x >= a.y) & (a.x >= a.z); let y = !x & (a.y >= a.z); let turn = select(select(-g.z, 1.0, y), g.x, x);
    tile += select(select(4u, 2u, y), 0u, x) + u32(select(select(b.z, b.y, y), b.x, x) < 0.0);
    see = vec3f(turn * select(b.x, b.z, x), select(b.y, g.y * b.z, y), max(a.x, max(a.y, a.z)));${F(" lies = vec2f(turn * select(normal.x, normal.z, x), select(normal.y, g.y * normal.z, y)); let axis = normal * g; along = select(select(axis.z, axis.y, y), axis.x, x);")}
  } else { let way = lampRows[3u * i + 1u].z; let l = lampLocal(b, way); see = vec3f(l.xy, -l.z);${F(" let axis = lampLocal(normal, way); lies = axis.xy; along = -axis.z;")} }
  let view = lampDepth_camera[tile].viewport; let uv = 0.5 + vec2f(see.x, -see.y) * (0.5 / (max(see.z, 0.05) * s.z));
  let page = lampPage_(uv, tile, 0.0);
  let pitch = select(s.x, 2.0 * s.z * page.z, page.w > 0.0);
  let texel = pitch * length(to);
  var on = select(view.xy + uv * view.zw, page.xy, page.w > 0.0);${F(`
  // Lift by the texel that will actually be sampled. Lifting by a
  // coarse face's texel can jump right over a near contact caster.
  let lift = 1.2 * texel;
  b += normal * lift; see.z += along * lift;
  let shift = (vec2f(lies.x, -lies.y) - (uv - 0.5) * (2.0 * s.z * along)) * (lift / (pitch * max(see.z, 0.05)));
  on += clamp(shift, vec2f(-${PAGE_GUARD-3}.0), vec2f(${PAGE_GUARD-3}.0)) / vec2f(textureDimensions(lampDepth));`)}
  // (a perspective depth is 1 - near / meters. A float step below 1 is 2^-24. The surface is already lifted off its plane, so only air needs the depth gap of a texel.)
  let left = 0.05 / see.z; let slack = (${face ? "select(0.0, texel, dot(normal, normal) < 0.25)" : "texel"}) * left * left / 0.05 + ${2 ** -24}; let z = 1.0 - left - slack;
  // (ONE BRANCH FOR WHAT FEW LOOKS MEET: air, the lamp's thing in its pictures, own meters round. ONE WAY OUT, as lampReach, lampFalls: each earlier one is FXC's time)
  var ours = 0.0; var own = 0.0; var lit = 1.0; var go = !(see.z <= 0.05); let has = (w & 0x20000000u) != 0u;${F(" let none = dot(normal, normal) < 0.25;")}
  if (go${F(" & (has | none)")}) {
    if (has) { let r = lampRows[3u * i + 2u]; own = bitcast<f32>(r.z); if (own < 0.0) { own = lampSides(normalize(to), r, lampRows[3u * i + 1u].z, 0.1); } }
    if (own > 0.0) { ours = 1.0 - left * length(b) / max(own, 0.0001); if (${F("none && ")}textureSampleCompareLevel(lampDepth, shadowSampler, on, ours) < 0.5) { lit = -1.0; go = false; } }
    if (go${F(" & none")}) { lit = textureSampleCompareLevel(lampDepth, shadowSampler, on, z); go = false; }
  }${F(`
  if (go) {
  // Compare the receiver plane and the emitter against the same four
  // depths. A separate hardware comparison for the emitter can disagree
  // with the gather, making a valid contact shadow look like the source.
  // Lift the plane by 1/20 texel to cover raster and normal rounding.
  let size = vec2f(textureDimensions(lampDepth)); let d = 1.0 / size; let t = on * size - 0.5; let c = floor(t);
  let g0 = textureGather(lampDepth, nearestSampler, (c + 1.0) * d);
  let f = t - c; let lean = dot(normal, to); let over = 1.0 / min(lean + 0.05 * texel, -0.000001); let per = lies * (vec2f(-0.1, 0.1) * (s.z * over) * select(1.0 / (size * view.zw), vec2f(page.z), page.w > 0.0));
  let keeps = z + (left * (1.0 - (lean + lift * dot(normal, normal)) * over) - dot(f, per) + vec4f(per.y, per.x + per.y, per.x, 0.0));
  let weights = ${WEIGHTS};
  let open = g0 >= min(keeps, vec4f(z));
  lit = dot(weights, vec4f(open));
  if own > 0.0 {
    let outside = dot(weights, vec4f(g0 >= vec4f(ours)));
    if outside < 0.5 { return -1.0; }
    lit = min(1.0, lit / outside);
  }
  // Perspective depth is affine in 1/distance. A blocker at B
  // casts a penumbra of radius R * (1/B - 1/D) in the projection.
  // Keep the contact filter while that radius is smaller than it.
  if wide2 > 0.0 && (isEye || isMainCamera) {
    let kernel = sqrt(wide2 / 3.0) / (0.1 * s.z);
    let fine = pitch / (2.0 * s.z);
    let coarse = 1.0 / (size.x * view.z);
    let center = uv + shift * fine;
    let edge = 0.5 - max(abs(center.x - 0.5), abs(center.y - 0.5)) - coarse;
    let search = min(edge, left * kernel);
    if search > fine {
      // Reject the receiver plane and the lamp itself. Search past
      // the center so softness extends onto the lit side of an edge.
      let slope = vec2f(-0.1, 0.1) * lies * (s.z / min(dot(normal, to), -0.000001));
      // Keep both depths at a contact edge, including when the
      // source covers only part of the bilinear footprint.
      let blocked = !open & (g0 >= vec4f(ours));
      let depths = select(vec4f(1.0), vec4f(z) - g0, blocked);
      let high = select(vec4f(0.0), depths, blocked);
      var ends = vec2f(min(min(depths.x, depths.y), min(depths.z, depths.w)),
                       max(max(high.x, high.y), max(high.z, high.w)));
      let strata = select(clamp(u32(lightRow(${FOLLOWED / 4}u).y), 1u, 4u), 1u, lightFlat());
      let ring = array<vec2f, 8>(${DISC8.join(",")});
      for (var j = 0u; j < 8u; j++) {
        let offset = ring[j] * search;
        let pos = vec2i((view.xy + (center + offset) * view.zw) * size);
        let sampleZ = textureLoad(lampDepth, pos, 0);
        let receiver = z + min(0.0, dot(offset, slope) - coarse * length(slope));
        if sampleZ < receiver && sampleZ >= ours {
          let h = z - sampleZ;
          ends = vec2f(min(ends.x, h), max(ends.y, h));
        }
      }
      let r = min(search, kernel * ends.y);
      if r > fine {
        // Wide discs use the resident face. A page carries the
        // narrower disc only when all its taps fit in the guard.
        let local = page.w > 0.0 && r / fine + length(shift) < ${PAGE_GUARD-1}.0;
        let middle = select(view.xy + center * view.zw, on, local);
        let scale = select(view.zw, d / fine, local);
        let tilt = vec4f(-r * slope, select(coarse, fine, local) * length(slope), 1.0);
        // The contact interval can fit a fine page even when the
        // distant blocker forces the outer disc onto the root.
        let contact = page.w > 0.0 && kernel * ends.x / fine + length(shift) < ${PAGE_GUARD-1}.0;
        let inner = select(vec4f(middle, scale*r), vec4f(on, d*(r/fine)), contact);
        let open = lampTrace_(middle, scale*r, z, tilt, ends, ours, strata, inner);
        lit = mix(lit, open, smoothstep(fine, 2.0 * fine, r));
      }
    }
  } }`)}
  return lit;
}`;
const opens = (face, F = (t) => (face ? t : ""), n = face ? "normal" : "vec3f(0.0)") => `fn ${face ? "lampReach" : "lampRound_"}(w: u32, i: u32, stands: vec3f, wide2: f32, at: vec3f${F(", normal: vec3f")}) -> f32 {
  let near = (w >> 19u) & 63u; var drawn = -1.0; var lit = 1.0;
  if (near > 0u) {
    drawn = ${face ? "lampDrawn(w, i, stands, at, normal, wide2)" : "lampAired_(w, i, stands, at)"};
  }
  if ((drawn >= 0.0) & (near > 62u)) { lit = drawn; } else {
  // (A MARCHED PICTURE IS READ FROM WHERE IT WAS MARCHED: a moved lamp is a shadow late; from where it stands it spikes the floor round)
  let far = f32((w >> 13u) & 63u) / 63.0;
  if (sdfMarch_said && far > 0.0) { let from = bitcast<vec4f>(lampRows[lampBase_() + ${LISTS / 4}u + (w & 4095u)]).xyz; let middle = lampMarched(w, from, at, ${n}); let wide = sqrt(wide2) * 0.5774; if (wide > ${BROAD / 2}) { lit = lampSoft(middle, w, from, at, ${n}, wide); } else { lit = middle; } lit = mix(1.0, lit, far${F(" * lampFaced_(from, stands, at, normal)")}); }
  lit = select(lit, mix(lit, drawn, f32(near) / 63.0), drawn >= 0.0); }
  return lit;
}`;
const GLAST = `vec3f(${GLOWX - 1}.0, ${GLOWY - 1}.0, ${GLOWX - 1}.0)`, GFAR = `at / ${GLOWOUT * GLOWCELL}.0 - vec3f(bitcast<vec3i>(glowRows[1].xyz))`;

const walk = (each, ahead) => `if (node != 0u) { ${ahead ? "var next = lampNode(node); " : ""}for (var left = lampsLeft(); left < ${MOST}u; left++) {
    let n = ${ahead ? "next; let row = lampRows[3u * n.x]; node = n.y; next = lampNode(node)" : "lampNode(node); node = n.y"}; ${each}
    if (node == 0u) { break; }
  } }`;

const glows = (mirror, each, rest, normal = "normal") => `if (fxLamps_said) { let on = glowIn_(at); if (on.w >= 0.0) {
  let g = glowsAt(at, on); for (var k = 0u; k < 8u; k++) {
    let i = glowOf(g, k); if (i == 0u) { break; } let f = glowFalls(i - 1u, glowEnds(i), at, ${normal}, ${mirror}, g); ${each}
  }
  ${rest}
  } }`;

const illuminate = (rgb, range, id, local = "lampLocal(-way, more.z)") =>
  `var rgb = ${rgb}; if (lamp_said) { rgb = lamp(Lamp(rgb, color, at, normal, way, ${local}, sqrt(far2), ${range}, ${id})); } rgb = max(rgb, vec3f(0.0));`;;$run.rule=3;
export const shader = `
var<storage, read> lampRows: array<vec4u>;
fn lampBase_() -> u32 { return u32(lightRow(${OWN / 4 + RINGS}u).z); }
var<uniform> glowRows: array<vec4u, ${GLOWN}>;
fn flatLamp(row: i32) -> vec4f { return lightRow(${LAMPS / 4}u + u32(row)); }
fn lampHead(c: u32) -> u32 { let four = lampRows[lampBase_() + (c >> 2u)]; let two = select(four.xy, four.zw, (c & 2u) != 0u); return select(two.x, two.y, (c & 1u) != 0u); }
// lampElse: the pass's camera is in a place the eye is not: its lamps are one chain, shared by places whose numbers end alike. lampThere: a lamp is its own.
fn lampElse() -> bool { return f32(camera.space) != lightRow(${OWN / 4 + RINGS}u).y; }
fn lampThere(i: u32) -> bool { if (!isEye) { if (lampElse()) { return lampRows[3u * i + 2u].w == camera.space; } } return true; }
// the first node of the chain of lamps that reach a place (0: none)
fn lampFirst(at: vec3f) -> u32 {
  if (!isEye) { if (lampElse()) { return lampHead(${RINGS * CELLS}u + (camera.space & ${PLACES - 1}u)); } }
  if ((lightRow(${OWN / 4 + RINGS}u).x < 0.5) | any(at < lightRow(${LAMPS / 4 + SHADES}u).xyz) | any(at > lightRow(${LAMPS / 4 + SHADES + 1}u).xyz)) { return 0u; }
  let flat = lightFlat(); var by = ${1 / CELL}; let last = select(vec3u(${GX - 1}u, ${GY - 1}u, ${GZ - 1}u), vec3u(${GX - 1}u, ${GZ - 1}u, 0u), flat);
  for (var k = 0u; k < ${RINGS}u; k++) {
    let o = lightRow(${OWN / 4}u + k).xyz; var q = at * by - o;
    if (flat) { q.z = 0.0; }
    if (all(q >= vec3f(0.0)) && all(q < vec3f(last + 1u))) {
      // (whole, within 2^22: the low bits of the sum's float past 2^23)
      let w = bitcast<vec3u>(o + floor(q) + 12582912.0) & last;
      return lampHead(k * ${CELLS}u + w.x + ${GX}u * (w.z + (last.z + 1u) * w.y));
    }
    by *= 0.5;
  }
  return 0u;
}
fn lampNode(node: u32) -> vec2u { let w = lampRows[lampBase_() + ${NODE / 4}u + (node >> 1u)]; return select(w.xy, w.zw, (node & 1u) != 0u); }
// a walk's first count, a turn a kept lamp: A LIST HOLDS EACH ONCE: none goes further whatever its words. THE COUNT ALONE HEADS THE WALK (a compiler counts a head that asks more): its end is asked behind
fn lampsLeft() -> u32 { return ${MOST}u - u32(lightRow(${OWN / 4 + RINGS}u).x); }
// A LAMP'S LIGHT ON A FACE IS A GAME'S OWN TO SAY, lamp(l): \`light\`, what it is by the lamp's range, its cone and how the face stands, no
// shadow counted; to, from the place to the lamp, and local, from the lamp to the place in the lamp's own axes (-z ahead), of
// length 1; distance and range, meters; a normal of nought: air.
struct Lamp { light: vec3f, color: vec3f, at: vec3f, normal: vec3f, to: vec3f, local: vec3f, distance: f32, range: f32, index: u32 }
fn lamp(l: Lamp) -> vec3f { return l.light; }
fn lampThing(l: Lamp) -> Thing { return light_table_of(lampTable_k(0u), l.index); }
fn lampLocal(v: vec3f, way: u32) -> vec3f {
  let a = 3.14159265 * unpack2x16snorm(way); let c = cos(a); let s = sin(a);
  return vec3f(c.x * v.x - s.x * v.z, dot(v, vec3f(s.y * s.x, c.y, s.y * c.x)), dot(v, vec3f(c.y * s.x, -s.y, c.y * c.x)));
}
// lampSides: meters from a wide lamp's middle to its box's side, more out each way, along v (own, way: its third row and turn)
fn lampSides(v: vec3f, own: vec4u, way: u32, more: f32) -> f32 {
  let turn = 3.14159265 * unpack2x16snorm(way).x; let c = cos(turn); let s = sin(turn);
  let q = (vec3f(unpack2x16float(own.x), unpack2x16float(own.y).x) + more) / max(abs(vec3f(c * v.x - s * v.z, v.y, s * v.x + c * v.z)), vec3f(0.0001)); return min(q.x, min(q.y, q.z));
}
// lampFalls: the way to one (row: its first), where it stands, its shadow's word. ALL NOUGHT: no light (out of range; none of a game's lamp out of its cone, or behind a face that takes none in: the way, unrooted, 1e-5 of its length under the normal's cosine and the face's, facing_ between; one behind loads no second row). NO SECOND ROW OR CONE RIDES IT: a card walks twelve lamps a sixth longer with them. lampLit_ SAYS ITS LIGHT BEHIND ITS SHADOW (soft: square meters under the distance), a shut one's never: till then light holds its range, width and distance squared, \`facing\` its way.
struct LampFalls { to: vec3f, light: vec3f, from: vec3f, more: vec4u, cone: f32, over: f32, facing: vec3f }
fn lampCone_(more: vec4u, way: vec3f) -> f32 { let deep = unpack2x16float(more.y).y; var cone = 1.0; if (deep > -1.5) { cone = smoothstep(deep, mix(deep, 1.0, 0.3), lampLocal(way, more.z).z); } return cone; }
// lampLess_: the square meters across a crowd takes off a lamp's range, whose low bits say how many stand round it (lightRow's: one over 64 of them, over the square of the reach shown)
fn lampRange_(range: f32) -> f32 { return bitcast<f32>(bitcast<u32>(range) & 0x7fffffc0u); }
fn lampLess_(to: vec3f, flat: bool, range: f32) -> f32 { let across = select(to.xz, to.xy, flat); return max(lightRow(${OWN / 4 + RINGS}u).w * f32((bitcast<u32>(range) & 63u) + 1u) - 1.0, 0.0) * dot(across, across); }
fn lampFalls(i: u32, row: vec4u, at: vec3f, normal: vec3f) -> LampFalls {
  let flat = lightFlat(); let b = 3u * i; let head = bitcast<vec4f>(row); var spot = head.xyz; var range = abs(head.w); var wide2 = 0.0; var to = spot - at; var far2 = dot(to, to); var cut2 = far2 + lampLess_(to, flat, range); var aim = to; var aim2 = far2; var cone = 1.0; var f = LampFalls(); var on = !((head.w >= 0.0) & (cut2 >= range * range));
  // (a wide one, range under nought, lights from its box's nearest point, turned about the upright)
  if (head.w < 0.0) {
    let own = lampRows[b + 2u]; let half = vec3f(unpack2x16float(own.x), unpack2x16float(own.y).x); let d = at - spot; wide2 = dot(half, half);
    // (past its range of its box's farthest corner no box is turned: most pixels)
    let most = range + sqrt(wide2);
    if (far2 < most * most) {
      let turn = 3.14159265 * unpack2x16snorm(lampRows[b + 1u].z).x; let c = cos(turn); let s = sin(turn);
      let q = clamp(vec3f(c * d.x - s * d.z, d.y, s * d.x + c * d.z), -half, half);
      spot += vec3f(c * q.x + s * q.z, q.y, c * q.z - s * q.x);
      // (A WIDE LAMP IS FACED BY THE WAY HALF WAY FROM ITS BOX'S NEAREST POINT TO ITS MIDDLE: by the nearest, a floor beside a lamp on it met the box edge on, one in the box nothing)
      aim = 0.5 * (spot + head.xyz) - at; aim2 = dot(aim, aim); to = spot - at; far2 = dot(to, to); cut2 = far2 + lampLess_(to, flat, range);
    }
    on = !(cut2 >= range * range);
  }
  if (on) {
  let lean = max(dot(normal, aim), dot(faced_(normal), aim));
  let behind = (lean * abs(lean) < -1.0e-10 * aim2) & (partTold <= 0.0) & !((dot(normal, normal) < 0.25) | flat); var unlit = behind; var more = vec4u(0u); var way = aim;
  if (!behind) { way *= inverseSqrt(max(aim2, 0.000001)); more = lampRows[b + 1u]; if (!flat) { cone = lampCone_(more, way); unlit = cone <= 0.0; } }
  if (lamp_said) { if (unlit) { if (behind) { way *= inverseSqrt(max(aim2, 0.000001)); more = lampRows[b + 1u]; } let color = vec3f(unpack2x16float(more.x), unpack2x16float(more.y).x); ${illuminate("vec3f(0.0)", "lampRange_(range)", "i")} on = any(rgb != vec3f(0.0)); } } else { on = !unlit; }
  if (on) { f = LampFalls(to, vec3f(range, wide2, far2), head.xyz, more, cone, inverseSqrt(max(far2, 0.000001)), way); } }
  return f;
}
struct LampLit_ { light: vec3f, facing: vec3f }
// (A CROWD'S CUT LIES OVER WHAT A GAME'S lamp(l) ANSWERS AND IS NOT IN WHAT IT IS TOLD: a game knows a lamp by its range, and a range cut by the way across
// passed another lamp's again and again: rings. \`left\`: what the cut leaves of a lamp's window, unsquared: 1 where nothing is cut)
fn lampLit_(i: u32, f: LampFalls, at: vec3f, normal: vec3f, soft: f32) -> LampLit_ {
  // (a normal of nought faces nothing: a quarter of the light, as a small ball)
  let none = dot(normal, normal) < 0.25; let flat = lightFlat(); let range = lampRange_(f.light.r); let wide2 = f.light.g; let far2 = f.light.b; let way = f.facing; let left = 1.0 - lampLess_(f.to, flat, f.light.r) / (range * range - far2);
  let window = 1.0 - far2 / (range * range); let more = f.more; let color = vec3f(unpack2x16float(more.x), unpack2x16float(more.y).x);
  let lean = facing_(normal, way); var light = window * window / (far2 + 0.02 + 0.25 * wide2 + soft) * f.cone;
  // (a flat place's lamp stands a little before its plane: soft where nearest)
  if (flat) { light = window * window / (far2 + 0.35); }
  // (WHAT TAKES LIGHT IN IS ONE BRANCH: a device runs both sides of a short one, keeps a longer)
  var fell = color * light; var facing = vec3f(max(lean, 0.0)); if (partTold > 0.0) { facing = softly_(lean); fell = softFill_(fell); }
  if (none) { facing = vec3f(0.25); } if (flat) { facing = vec3f(1.0); }
  ${illuminate("fell * facing", "range", "i")} return LampLit_(rgb * (left * left), facing);
}
// A LAMP'S OCTAHEDRAL PICTURE, ITS FOUR TEXELS ROUND THE WAY TO THE PLACE BY ONE GATHER. Each holds how far the first surface lies along
// its own way, and is asked how far the face's own plane does: a face seen aslant shades itself at no texel's width.
// (lift: meters off the face the place is asked at: as far as the shape's surface lies from what is drawn, by its cells)
struct LampOcta_ { hit: vec4f, t: vec2f, l: f32 }
fn lampOcta_(w: u32, p: vec3f) -> LampOcta_ {
  let inner = select(${TILE - 2 * GUARD}.0, ${2 * TILE - 2 * GUARD}.0, (w & 4096u) != 0u);
  let l = abs(p.x) + abs(p.y) + abs(p.z) + 0.000001; let o = p * (1.0 / l);
  let g = (select(o.xz, (1.0 - abs(o.zx)) * select(vec2f(1.0), vec2f(-1.0), p.xz < vec2f(0.0)), p.y < 0.0) * 0.5 + 0.5) * inner + ${GUARD - 0.5};
  let c = floor(g); let cell = vec2f(f32(w & ${SIDE - 1}u), f32((w >> ${Math.log2(SIDE)}u) & ${SIDE - 1}u)) * ${TILE}.0;
  return LampOcta_(textureGather(0, lampFar, linearSampler, (cell + c + 1.0) * ${1 / (SIDE * TILE)}), g - c, l);
}
fn lampMarched(w: u32, from: vec3f, at: vec3f, normal: vec3f) -> f32 {
  let big = (w & 4096u) != 0u; let p = at + normal * select(0.4, 0.15, big) - from; let by = inverseSqrt(max(dot(p, p), 0.000001)); let d = dot(p, p) * by;
  let oc = lampOcta_(w, p); let sign = select(vec2f(1.0), vec2f(-1.0), p.xz < vec2f(0.0)); let low = p.y < 0.0;
  // (the plane's meters along a texel's way, from the place's own: a face of the octahedron is flat, so one step over it is the same at every place of it; past
  // its edge the face goes on outside the octahedron, which is nearer, so no surface is shaded there by itself. near, lies: over the place's own meters and under,
  // the two a texel's are a quotient of, asked with no division)
  let step = (2.0 / ${TILE - 2 * GUARD}.0) * select(1.0, ${((TILE - 2 * GUARD) / (2 * TILE - 2 * GUARD)).toFixed(7)}, big); let dx = (vec4f(0.0, 1.0, 1.0, 0.0) - oc.t.x) * step; let dy = (vec4f(1.0, 1.0, 0.0, 0.0) - oc.t.y) * step;
  let a = select(p.xz - sign * p.y, -sign * (p.y + sign.yx * p.zx), low) * (oc.l * by * by); let b = select(normal.xz - sign * normal.y, -sign * (normal.y + sign.yx * normal.zx), low) * oc.l;
  let on = min(dot(p, normal), -0.0001 * d); let lies = min(on + b.x * dx + b.y * dy, vec4f(0.25 * on)); let near = (d * on) * (1.0 + a.x * dx + a.y * dy);
  let lit = select(vec4f(0.0), vec4f(1.0), (oc.hit >= vec4f(0.5 * d)) & ((oc.hit >= vec4f(2.0 * d)) | (oc.hit * lies <= near))); let u = oc.t * oc.t * (3.0 - 2.0 * oc.t);
  return mix(mix(lit.w, lit.z, u.x), mix(lit.x, lit.y, u.x), u.y);
}
// A WIDE LAMP'S SHADOW IS AS SOFT AS IT IS WIDE: of six ways from the place to points round its middle (wide: how far off) and the one to
// it (middle: whether it is open), how many nothing stands in: each asked of the same picture half way, or two thirds, to the lamp.
fn lampFree(w: u32, p: vec3f) -> f32 {
  let d = length(p); let oc = lampOcta_(w, p);
  let lit = smoothstep(vec4f(0.9 * d), vec4f(1.1 * d), oc.hit);
  return mix(mix(lit.w, lit.z, oc.t.x), mix(lit.x, lit.y, oc.t.x), oc.t.y);
}
fn lampSoft(middle: f32, w: u32, from: vec3f, at: vec3f, normal: vec3f, wide: f32) -> f32 {
  if (!isEye && !isMainCamera) { return middle; }
  let p = at + normal * select(0.4, 0.15, (w & 4096u) != 0u) - from; let v = p / max(length(p), 0.0001);
  let a = normalize(cross(v, select(vec3f(0.0, 1.0, 0.0), vec3f(1.0, 0.0, 0.0), abs(v.y) > 0.9))); let b = cross(v, a); var sum = middle;
  for (var i = 0u; i < 6u; i++) { let turn = f32(i) * 1.0472; sum += lampFree(w, mix(p, (a * cos(turn) + b * sin(turn)) * wide, select(0.5, 0.67, (i & 1u) == 1u))); }
  return sum / 7.0;
}
// ONE THAT IS DRAWN, ITS PICTURES (-1: its own thing before the place). EACH TEXEL IS HELD TO WHAT THE FACE ITSELF KEEPS THERE:
// a flat face's depth runs straight across a picture, so none shades itself however low the light, and the place is read a texel
// off its surface at any slope (further off under a lower light, a ceiling's place lay under what shades it).
${pageText("lamp", "lampDepth", NEARS * 6, false)}
${traceText("lamp", "lampDepth")}
${drawn(true)}
// (a lamp's picture says of a face what it saw of it: of one marched from behind or aslant that the lamp now faces, nothing. 1 while the lamp stands)
fn lampFaced_(from: vec3f, now: vec3f, at: vec3f, normal: vec3f) -> f32 {
  if (all(from == now) || dot(normal, normal) < 0.25) { return 1.0; } let a = from - at; let b = now - at;
  return clamp(dot(a, normal) * inverseSqrt(max(dot(a, a), 0.000001)) / max(dot(b, normal) * inverseSqrt(max(dot(b, b), 0.000001)), 0.0001), 0.0, 1.0);
}
// how much of that lamp reaches the place. Its word (shadows.js): its tile of lampFar (12 bits), four of them (1), how far the marched
// picture is in and the drawn over it (6 each), in 63rds, whose six pictures (4), its thing in them or not (1), its ball 1.25 of its reach as marched (1). 0: shut by nothing.
${opens(true)}
${drawn(false)}
${opens(false)}
// every lamp's light that a light cell's face sends on, through its shadow (indirect.js)
fn lampsLaid(at: vec3f, normal: vec3f, soft: f32) -> vec3f {
  var sum = vec3f(0.0); var node = lampFirst(at);
  ${walk(`if (lampThere(n.x)) { let f = lampFalls(n.x, row, at, normal);
    if (f.over > 0.0) { let open = lampReach(f.more.w, n.x, f.from, f.light.g, at, normal); if (open > 0.0) { sum += lampLit_(n.x, f, at, normal, soft).light * (unpack2x16float(lampRows[3u * n.x + 2u].y).y * open); } } }`, true)}
  ${glows("vec3f(0.0)", "sum += f.light;", "sum += glowRest(g, normal);")}
  return sum;
}
// THE PLAINER LIGHT'S LAMPS (light.js lamplight_plainer), where a part is drawn on a device read short: each as it falls by the face's turn, its range and its cone, shut by nothing. A TURN ASKS TWO ROWS AND THE NEXT NODE: no shadow's picture, no box of a wide one (it lights from its middle), no effect's rows. The game's lamp(l) still sets the color. The default returns l.light, so its other arguments can drop out.
fn lampSpread_(mirror: vec3f, way: vec3f, low: f32, rough: f32, by: f32) -> f32 {
  return grained_(low, rough) * glint(mirror, way, rough * rough + ${(SMALL / 2) ** 2} * by * by);
}
fn lampKept_(at: vec3f, normal: vec3f, mode: f32) -> bool {
  return all(bitcast<vec4u>(lampHas) == bitcast<vec4u>(vec4f(at, mode))) && all(bitcast<vec3u>(lampFaced) == bitcast<vec3u>(normal));
}
// Return the matte light and either its direction (puffs) or its glint (surfaces).
fn lampsDirect_(at: vec3f, normal: vec3f, mirror: vec3f, rough: f32, ball: bool) -> mat2x4f {
  var sum = vec3f(0.0); var side = vec3f(0.0); var node = lampFirst(at); let flat = lightFlat(); let none = dot(normal, normal) < 0.25;
  // Without probes or a roof map, use the lamp-lit ground hemisphere.
  // Mean incidence over a sphere is 1/4. Assume 18% gray and weight by the
  // projected ground fraction (1-y)/2. Rough metal sees more of the mean.
  var room = 0.0;
  if (irradiance_said && rough >= 0.0 && !flat) {
    room = (0.25 * 0.18) * (0.5 - 0.5 * mirror.y * (1.0 - rough));
  }
  ${walk(`let row = bitcast<vec4f>(lampRows[3u * n.x]); let to = row.xyz - at; let far2 = dot(to, to); let cut2 = far2 + lampLess_(to, flat, row.w); let range2 = row.w * row.w;
    let by = inverseSqrt(far2 + 0.000001); let lean = select(select(dot(normal, to) * by, 0.25, none), 1.0, flat);
    let take = max(lean, room);
    if ((cut2 < range2) & (take > 0.0)) { if (lampThere(n.x)) {
      let more = lampRows[3u * n.x + 1u]; let window = 1.0 - cut2 / range2; var light = window * window / (far2 + select(0.02, 0.35, flat)); if (!flat) { light *= lampCone_(more, to * by); }
      let color = vec3f(unpack2x16float(more.x), unpack2x16float(more.y).x); let way = to * by;
      if (lamp_said) { light *= take; }
      ${illuminate("color * light", "lampRange_(row.w)", "n.x")}
      if (lamp_said) { rgb /= max(take, 0.000001); }
      let matte = rgb * max(0.0, lean);
      sum += matte;
      if (ball && !flat) { side += to * (by * (matte.r + matte.g + matte.b)); }
      if (!flat) {
        var reflectance = room;
        if (rough >= 0.0 && rough < 0.99) { reflectance += lampSpread_(mirror, way, lean, rough, by); }
        side += rgb * reflectance;
      }
    } }`)}
  return mat2x4f(vec4f(sum, 0.0), vec4f(side, 0.0));
}
// Games' own looks call lampsPlain_ with these two arguments.
fn lampsPlain_(at: vec3f, normal: vec3f) -> vec3f {
  if (lampKept_(at, normal, -1.0)) { return lampOf; }
  return lampsDirect_(at, normal, vec3f(0.0), -1.0, false)[0].rgb;
}
fn lampsGlint_(at: vec3f, normal: vec3f, mirror: vec3f, rough: f32) -> vec3f {
  let s = lampsDirect_(at, normal, mirror, rough, false);
  lampOf = s[0].rgb; lampHas = vec4f(at, -1.0); lampFaced = normal;
  return s[1].rgb;
}
// Share the visible face's direct lamp traversal when diffuse and glossy light both ask.
fn lampsGlint__once(at: vec3f, normal: vec3f, mirror: vec3f, rough: f32) -> bool { return true; }
fn lampsPlain__of_lampsGlint__once(at: vec3f, normal: vec3f) -> vec3f { return lampOf; }
// A puff uses the same lamps as a solid. It needs their mean direction at the
// vertex to light the curved face, without shadow maps or particle light cells.
fn lampsRound_plainer(at: vec3f) -> mat2x4f {
  let s = lampsDirect_(at, vec3f(0.0), vec3f(0.0), -1.0, true); let c = s[0];
  return mat2x4f(4.0 * c, s[1] / max(c.r + c.g + c.b, 0.000001));
}
// lampsRound: every lamp's light at a place, however a thing there is turned (strokes; lightAt, a quarter of it): what a face turned straight to each takes, summed, its fourth the share from inside what shines, which has no side (it lights no body in it); then its side while it has one (nought: all round).
fn lampsRound(at: vec3f) -> mat2x4f {
  var light = vec3f(0.0); var way = vec3f(0.0); var all = 0.0; var inside = 0.0; var node = lampFirst(at); let sided = select(1.0, 0.0, lightFlat());
  ${walk(`if (lampThere(n.x)) { let g = lampFalls(n.x, row, at, vec3f(0.0)); if (g.over > 0.0) {
    // (flat, as lampsAt)
    var open = 1.0; if (sided < 0.5) { if (g.more.w > 0u) { let t = at.xy - g.from.xy; open = flatLit(i32(g.more.w) - 1, fract(atan2(t.y, t.x) / 6.2831853 + 1.0), length(t)); } } else if (g.more.w > 0u) { open = lampRound_(g.more.w, n.x, g.from, g.light.g, at); }
    if (open > 0.0) { let f = lampLit_(n.x, g, at, vec3f(0.0), 0.0); let s = f.light * (4.0 * open); let l = s.r + s.g + s.b; light += s; all += l; way += g.to * (g.over * l * sided); }
    } }`, true)}
  ${glows("vec3f(0.0)", `let s = 4.0 * f.light; let l = s.r + s.g + s.b; if (l <= 0.0) { continue; }
    // (a share comes from inside its ball: none from a side)
    let far2 = dot(f.to, f.to); let from = sqrt(far2 / (far2 + f.from.z * f.from.z + 0.01)); light += s; all += l; inside += l * (1.0 - from) * sided; way += f.to * (f.over * l * sided * from);`, `let left = g.rest.r + g.rest.g + g.rest.b; light += g.rest; all += left; way += g.way * (left * sided);`, "vec3f(0.0)")}
  return mat2x4f(vec4f(light, inside / max(all, 0.000001)), vec4f(way / max(all, 0.000001), 0.0));
}
// (WHERE NO TEXT SAYS fxLamps NOTHING SHINES: what follows is in no program, by the linker's fxLamps_said)
// glowsAt: what rows make shine at a place, at glowIn_ (its cell and ring; under nought: no cell or none in it): its cell's lamps; many: some are drawn by a share (la, lb: its eight corners' shares; ia, ib: one over what is over each's bar); what the rest give a face turned to it, their side while
// it is one; share: how much of it stands there (the far ring ends by a cell's width). glowFalls: one's light on a face and the way to where a mirror meets it, as lampFalls (pair: its ends' rows; from: half its length, and the
// light a mirror has for each a matte face has)
struct Glows { lamps: vec2u, share: f32, many: bool, rest: vec3f, way: vec3f, la: vec4f, lb: vec4f, ia: vec4f, ib: vec4f }
struct GlowLeft { rest: vec3f, way: vec3f, la: vec4f, lb: vec4f, a: vec4f, b: vec4f }
fn glowNo(ring: u32, g: vec3u) -> u32 { return ${GLOWREACH}u + g.x + ${GLOWX}u * (g.z + ${GLOWX}u * (g.y + ${GLOWY}u * ring)); }
fn glowRow(ring: u32, g: vec3u) -> vec4u { return glowRows[glowNo(ring, g)]; }
fn glowOf(g: Glows, k: u32) -> u32 { return (select(g.lamps.x, g.lamps.y, k > 3u) >> (8u * (k & 3u))) & 255u; }
fn glowRest(g: Glows, normal: vec3f) -> vec3f { return g.rest * select(max(0.25 + 0.5 * dot(normal, g.way), 0.0), 1.0, lightFlat()); }
// (of a cell's eight corners: the light and the way of it, by their shares; the bars, as their powers of two are written. THE SHARES AND THE BARS GO BY, the next of each at its place: a vector's number asked for by one that moves is a write of memory on a Mali)
// (THE NEAR RING GOES OVER INTO THE FAR ONE BY ITS LAST CELL'S WIDTH, edge: what is under the far one's bar is under any near cell's in it. The far one's eight corners are one walk's first eight turns, no second call: a device lays a function again at each, and an Adreno 600 refuses much work in a loop of two)
fn glowLeft(ring: u32, near: vec3f, far: vec3f, over: bool, edge: f32) -> GlowLeft {
  var o = GlowLeft(vec3f(0.0), vec3f(0.0), vec4f(0.0), vec4f(0.0), vec4f(0.0), vec4f(0.0)); var g = glowNo(1u, vec3u(far)); var t = far - floor(far); var by = 1.0 - edge; var sum = 0.0; var bar = 0.0;
  for (var n = select(8u, 0u, over); n < 16u; n++) {
    if (n == 8u) { g = glowNo(ring, vec3u(near)); t = near - floor(near); by = edge; bar = sum * (1.0 - edge); }
    let c = vec3u(n & 1u, (n >> 1u) & 1u, (n >> 2u) & 1u); let s = select(1.0 - t, t, c == vec3u(1u)); let m = s.x * s.y * s.z;
    let w = glowRows[g + glowNo(0u, c) - ${GLOWREACH}u]; let code = f32((w.w >> 1u) & 1023u); sum += m * code; o.a = vec4f(o.a.yzw, o.b.x); o.b = vec4f(o.b.yzw, code); if (w.z == 0u) { continue; }
    let light = unpack4x8unorm(w.z).rgb * (by * m * exp2(f32(w.z >> 24u) - 128.0)); o.rest += light; o.way += (vec3f((vec3u(w.w) >> vec3u(11u, 18u, 25u)) & vec3u(127u)) - 64.0) * ((light.r + light.g + light.b) / 63.0);
  }
  let l = vec4f((1.0 - t.x) * (1.0 - t.y), t.x * (1.0 - t.y), (1.0 - t.x) * t.y, t.x * t.y); o.la = l * (1.0 - t.z); o.lb = l * t.z; o.a = bar + o.a * edge; o.b = bar + o.b * edge;
  return o;
}
fn glowIn_(at: vec3f) -> vec4f {
  let head = glowRows[0]; if (at.x < bitcast<f32>(head.w)) { return vec4f(-1.0); } if (!isEye) { if (lampElse()) { return vec4f(-1.0); } }
  let last = ${GLAST}; let flat = lightFlat(); var ring = 0.0; var q = at / ${GLOWCELL}.0 - vec3f(bitcast<vec3i>(head.xyz));
  if (flat) { q.z = clamp(q.z, 0.0, last.z - 0.01); }
  if (any(q < vec3f(0.0)) || any(q >= last)) { ring = 1.0; q = ${GFAR}; if (flat) { q.z = clamp(q.z, 0.0, last.z - 0.01); } if (any(q < vec3f(0.0)) || any(q >= last)) { ring = -1.0; } }
  if (ring >= 0.0) { let c = glowRow(u32(ring), vec3u(q)); if ((c.x | c.y | (c.w & 1u)) == 0u) { ring = -1.0; } }
  return vec4f(q, ring);
}
fn glowsAt(at: vec3f, on: vec4f) -> Glows {
  var o = Glows(vec2u(0u), 1.0, false, vec3f(0.0), vec3f(0.0), vec4f(0.0), vec4f(0.0), vec4f(0.0), vec4f(0.0)); let last = ${GLAST}; let flat = lightFlat(); let ring = u32(on.w); let q = on.xyz; let far = ${GFAR};
  let cell = glowRow(ring, vec3u(q)); o.lamps = cell.xy; let side = min(q, last - q); let edge = saturate(min(min(side.x, side.y), select(side.z, 1.0, flat))); if (ring == 1u) { o.share = edge; }
  if ((cell.w & 1u) == 0u) { return o; }
  let over = ring == 0u && edge < 1.0 && !flat && all(far >= vec3f(0.0)) && all(far < last); let left = glowLeft(ring, q, far, over, select(1.0, edge, over));
  o.many = true; o.la = left.la; o.lb = left.lb; o.ia = exp2((512.0 - left.a) / 32.0); o.ib = exp2((512.0 - left.b) / 32.0); o.rest = left.rest * o.share; o.way = left.way / max(left.rest.r + left.rest.g + left.rest.b, 0.000001); return o;
}
fn glowEnds(i: u32) -> mat2x4f { let o = 3u * i; return mat2x4f(bitcast<vec4f>(glowRows[o - 1u]), bitcast<vec4f>(glowRows[o])); }
fn glowFalls(i: u32, pair: mat2x4f, at: vec3f, normal: vec3f, mirror: vec3f, g: Glows) -> LampFalls {
  let o = 2u + 3u * i; let a = pair[0]; let b = pair[1]; let ab = b.xyz - a.xyz; let l2 = dot(ab, ab); let from = at - a.xyz;
  let to = ab * clamp(dot(from, ab) / max(l2, 0.000001), 0.0, 1.0) - from; let far2 = dot(to, to); if (far2 >= a.w * a.w) { return LampFalls(); }
  let color = bitcast<vec3f>(glowRows[o + 2u].xyz); var kept = g.share; if (g.many) { let worth = max(color.r, max(color.g, color.b)) / (far2 + 1.0); kept *= dot(g.la, saturate(worth * g.ia - 1.0)) + dot(g.lb, saturate(worth * g.ib - 1.0)); } if (kept <= 0.0) { return LampFalls(); }
  let ends = 1.0 - far2 / (a.w * a.w); let window = ends * ends * kept; let soft = b.w * b.w + 0.01;
  // (what all the places of a line give, summed: each by the square of how far it is, along its way)
  var v = to * (inverseSqrt(far2 + soft) / (far2 + soft));
  if (l2 > 0.0001) { let long = sqrt(l2); let d = ab / long; let t = -dot(from, d); let w = -from - d * t; let h2 = dot(w, w) + soft; let r1 = inverseSqrt(h2 + t * t); let r2 = inverseSqrt(h2 + (t + long) * (t + long)); v = (w * (((t + long) * r2 - t * r1) / h2) - d * (r2 - r1)) / long; }
  let strong = length(v); let way = v / max(strong, 0.000001); var facing = softly_(facing_(normal, way)); var light = window * strong;
  if (dot(normal, normal) < 0.25) { facing = vec3f(1.0); light = 0.25 * window * inverseSqrt((far2 + soft) * (far2 + soft + 0.25 * l2)); }
  if (lightFlat()) { facing = vec3f(1.0); light = window / (far2 + 0.35); }
  // (a mirror's way meets the line where it passes nearest)
  var glints = to; if (l2 > 0.0001 && dot(mirror, mirror) > 0.5) { let m = dot(mirror, ab); let r0 = -from; let t = (dot(mirror, r0) * m - dot(r0, ab)) / max(l2 - m * m, 0.0001 * l2); glints = r0 + ab * clamp(t, 0.0, 1.0); }
  let g2 = dot(glints, glints); let shines = window / (g2 + soft);
  ${illuminate("softFill_(color * light) * facing", "a.w", MOST + "u", "way")} return LampFalls(glints, rgb, vec3f(0.5 * sqrt(l2), shines / max(light * max(facing.r, max(facing.g, facing.b)), 0.05 * shines), b.w), vec4u(0u), 1.0, inverseSqrt(max(g2, 0.000001)), vec3f(1.0));
}
// EVERY LAMP THAT REACHES A PLACE, through its shadow: what each sends a matte face (rough under 0) or, off a smooth one, the eye.
// (lampOf: the matte face's sum, kept for a lamplight asked after specular: lampsMatte_, asking that alone, keeps none)
var<private> lampOf: vec3f;
var<private> lampHas: vec4f;
var<private> lampFaced: vec3f;
fn lampsAt(at: vec3f, normal: vec3f, mirror: vec3f, rough: f32) -> vec3f {
  var sum = vec3f(0.0); var matte = sum;
  let flat = lightFlat();
  // Read ahead of the walk: nothing in it moves this. Windows' older compiler, its optimizer skipped, ends itself on a loop whose condition reads a private word the loop writes.
  let looks = lampSight_ <= 0;
  var node = lampFirst(at);
  ${walk(`if (lampThere(n.x)) { let g = lampFalls(n.x, row, at, normal); if (g.over > 0.0) {
    // (a flat place shades a lamp by its own picture and faces each)
    var open = 1.0; if (flat) { if (g.more.w > 0u) { let flatTo = at.xy - g.from.xy; open = flatLit(i32(g.more.w) - 1, fract(atan2(flatTo.y, flatTo.x) / 6.2831853 + 1.0), length(flatTo)); } } else if (looks) { open = lampReach(g.more.w, n.x, g.from, g.light.g, at, faced_(normal)); if (open < 1.0) { lampSight_ = -1; } }
    if (open > 0.0) { let f = lampLit_(n.x, g, at, normal, 0.0); let light = f.light * open; matte += light;
    if (rough >= 0.0 && rough < 0.99) { let way = g.to * g.over; var spread = 0.0; let low = dot(normal, way); if (low > 0.0) { spread = lampSpread_(mirror, way, low, rough, g.over); } sum += light * (spread / max(f.facing, vec3f(0.000001))); } }
    } }`, true)}
  ${glows("mirror", `if (f.light.r + f.light.g + f.light.b <= 0.0) { continue; }
    // (a line's glint is as long as the line lies on the glass, spread along it)
    matte += f.light; if (rough >= 0.0 && rough < 0.99) { let way = f.to * f.over; let r2 = rough * rough; let thin = r2 + (f.from.z * f.from.z + ${(SMALL / 2) ** 2}) * f.over * f.over; let long = thin + f.from.x * f.from.x * f.over * f.over; sum += f.light * (glint(mirror, way, thin) * sqrt(thin / long) * f.from.y); }`, `matte += glowRest(g, normal);`)}
  if (rough < 0.0) { return matte; }
  lampOf = matte; lampHas = vec4f(at, 1.0); lampFaced = normal;
  return sum;
}
fn lampsAt_once(at: vec3f, normal: vec3f, mirror: vec3f, rough: f32) -> bool { return true; }
// lampsMatte_: what they send a matte face. (Behind lampsAt of that face it is what that one kept: a word _of_ another and _once)
fn lampsMatte_(at: vec3f, normal: vec3f) -> vec3f {
  if (!lampKept_(at, normal, 1.0)) { return lampsAt(at, normal, vec3f(0.0), -1.0); }
  return lampOf;
}
fn lampsMatte__of_lampsAt_once(at: vec3f, normal: vec3f) -> vec3f { return lampOf; }
fn lamplight(at: vec3f, normal: vec3f) -> vec3f {
  if (!isEye && !isMainCamera && lightRow(${FOLLOWED / 4}u).x >= ${OVERS}.0) { return lampsPlain_(at, normal) * opened_(normal); }
  return lampsMatte_(at, normal) * opened_(normal);
}
`;

;$run.rule=2;$module("light/lamps.js",$m,{});
