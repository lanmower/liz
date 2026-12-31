import{detail,gpu}from"../../../spawn/draw/gpu.mjs";import{goneAt as $goneAt,havingAt as $havingAt,later as $later,module as $module,on,spawnAt as $spawnAt,time}from"../../../spawn/core/world.mjs";import{canvas}from"../../../spawn/device/device.mjs";import{adds as $adds,run as $run,site as $site}from"../../../spawn/core/run.mjs";import{runs as $runs}from"../../../spawn/net/authority.mjs";import*as $m from"./shadows.js";$run.rule=3;const $z=(v)=>{$run.add=0;return v};const $s0=$site("light/shadows.js",26,0),$s1=$site("light/shadows.js",49,1),$s2=$site("light/shadows.js",218,2);
import { eye, focusPlace, seconds } from "../lib/eye.mjs";
import { GUARD, tiles as sizePages, tableOf, pool, directory, mark, allocate, imageOf, gridOf, column, line, publish } from "./pages.mjs";
import { receivers } from "./receivers.js";
import { shaped } from "../lib/shaped.mjs";
import { slot, worth, nearby, spaces, made, REACH2, stirs, stirred, lost, shade, shadowed, shines, lays, meets, HITS, tells, reach, lampRows as rows, lampWords as words, ROW, LAMPS, NEARS, SIDE, TILE, SPOTS, HOLDS, SMALL } from "./lamps.js";
import { EASE, nearer } from "./ease.js";
import { plane, ringNow, shone, SHADES, affords } from "./now.js";

const WORK = 16384;

const PX = 256, SIDE_FOV = 1.65, CONE_MOST = 2.2, NOWHERE = 2147483000;

const SIDES = [[0, -Math.PI / 2], [0, Math.PI / 2], [Math.PI / 2, 0], [-Math.PI / 2, 0], [0, Math.PI], [0, 0]];

const LATE = 2, LEAST = 0.1;
export const listed = [];
export const textures = {
  lampDepth: { format: "depth32float", size: [PX, PX] },   
  lampFar: { format: "r16float", size: [SIDE * TILE, SIDE * TILE] },
};

let drawn = 0;

export const lampWake = new Uint32Array(SIDE * SIDE), buffers = { lampWake, lampPages: tableOf(NEARS * 6) };
export const shades = $havingAt($s0, "light/shade");
export const passes = [
  { label: "lamp shadows", shader: "lampShadow", target: "lampDepth", camera: [shades, "lampView"], pipeline: { cullMode: "none" }, times: () => +(drawn > 0) },
];
export function lampView(t, out) {
  const s = t.light.shade;
  out.at.space = s.space; out.at.x = s.x; out.at.y = s.y; out.at.z = s.z;
  out.rotation.x = s.pitch; out.rotation.y = s.yaw; out.rotation.z = 0;
  out.fov = s.fov;
  const far = s.far; out.size.z = far; out.inner = -far;
  const px = s.px || 1; out.resolution.x = px; out.resolution.y = px;
  
  out.blur = 4;
  
  
  if (s.crop) {
    out.scissor.x = s.cropX;
    out.scissor.y = s.cropY;
    out.scissor.width = out.scissor.height = s.crop;
  }
}

let roots = 0, pages, sampled = -1;
const tiles = [], tile1 = (n) => $spawnAt($s1, { "light/shade": { slot: n, space: NOWHERE, fov: 1 } });


const free = [], part = [], used = new Uint8Array(SIDE * SIDE / 4), BITS = 31 - Math.clz32(SIDE), tileOf = (b, k) => (2 * (b & (SIDE / 2 - 1)) + (k & 1) + SIDE * (2 * (b >> (BITS - 1)) + (k >> 1))) | 0;   
function takes(big) {
  for (; !big && part.length; part.pop()) { const b = part[part.length - 1]; if (used[b] !== 0 && used[b] !== 15) { let k = 0; while ((used[b] >> k) & 1) k++; used[b] |= 1 << k; return tileOf(b, k); } }
  if (free.length === 0) return -1;
  const b = free.pop(); used[b] = big ? 15 : 1; if (!big) part.push(b);
  return tileOf(b, 0);
}

let lacks = 0;
function drops(c, big, keeps = 0) {
  if (c < 0) return;
  const x = c & (SIDE - 1), y = c >> BITS, b = (x >> 1) + (SIDE / 2) * (y >> 1), was = used[b];
  used[b] = big ? keeps : was & ~(1 << ((x & 1) + 2 * (y & 1)));
  if (used[b] === 0) free.push(b); else if (was === 15) part.push(b);
  if (lacks === 1) lacks = 2;
}
const lets = (s) => { if (s.to !== s.cell) drops(s.to, s.next); drops(s.cell, s.big); s.cell = s.to = -1; s.home = s.stale = false; s.far = 0; eases(s); };

function shrinks(s) {
  if (s.to >= 0 && s.next) { drops(s.to, 1); s.to = -1; }
  if (s.cell >= 0 && s.big && s.to < 0) { s.to = s.cell; s.next = 0; s.due = false; owes(s); }
}

const firsts = [], agains = [], asked = [], easing = [], heads = [0];

let firstN = 0, againN = 0, easingN = 0;
const eases = (s) => { if (!s.ease) { s.ease = true; easing[easingN++] = s; } };
function owes(s, k = 15) { if (!s.due) { s.need = 0; s.due = true; if (s.home && s.to < 0) agains[againN++] = s; else firsts[firstN++] = s; } s.need |= k; }

const AGAINS = WORK / (TILE * TILE), olds = [], oldBy = new Float64Array(AGAINS + 1), afar = (s, o = ROW * s.i, q = SPOTS + 4 * s.cell) => (rows[o] - rows[q]) ** 2 + (rows[o + 1] - rows[q + 1]) ** 2 + (rows[o + 2] - rows[q + 2]) ** 2; let old = -1, oldN = 0;
function oldest() {
  let m = 0, n = 0;
  for (let k = 0; k < againN; k++) {
    const s = agains[k]; if (!s.due || s.i < 0 || s.cell < 0) { s.due = false; continue; } agains[m++] = s;
    
    const d = afar(s), by = d === 0 ? Infinity : d / Math.max(s.off, 1) ** 2;
    if (n === AGAINS && by <= oldBy[n - 1]) continue;
    let j = n < AGAINS ? n++ : n - 1; for (; j > 0 && oldBy[j - 1] < by; j--) { oldBy[j] = oldBy[j - 1]; olds[j] = olds[j - 1]; } oldBy[j] = by; olds[j] = s;
  }
  againN = m; oldN = n;
}
function next() {
  while (heads[0] < firstN) { const s = firsts[heads[0]++]; if (s.due && s.i >= 0 && (s.cell >= 0 || s.to >= 0)) return s; s.due = false; }
  firstN = heads[0] = 0;
  if (old < 0) { oldest(); old = 0; }
  if (old === AGAINS) { taken(); oldest(); old = 0; }
  if (old === oldN) return null;
  const s = olds[old++]; s.took = true; return s;
}
function taken() { if (old > 0) { let m = 0; for (let k = 0; k < againN; k++) { const s = agains[k]; if (s.took) s.took = false; else agains[m++] = s; } againN = m; } old = -1; }
function wakes(s) { const c = s.to >= 0 ? s.to : s.cell, big = s.to >= 0 ? s.next : s.big, w = (s.i + 1) | (big << 16), k = big && !s.stale ? s.need : 15; rows.copyWithin(SPOTS + 4 * c, ROW * s.i, ROW * s.i + 4); for (let j = 3 * big; j >= 0; j--) lampWake[c + (j & 1) + SIDE * (j >> 1)] = k >> j & 1 && w; lo = Math.min(lo, c); hi = Math.max(hi, c + (big ? SIDE + 2 : 1)); eases(s); }
function done(s) {
  if (s.i < 0 || (s.cell < 0 && s.to < 0)) return;
  if (s.to >= 0) { drops(s.cell, s.big, +(s.to === s.cell)); s.cell = s.to; s.big = s.next; s.to = -1; }
  s.due = s.stale = false; s.home = true; eases(s);
  const o = ROW * s.i, x = rows[o]; spans(s.i); ball[0] = x; ball[1] = rows[o + 1]; ball[2] = rows[o + 2];
  if (shone.at === undefined) tells(spaces[s.i], x, ball[1], ball[2], ball[3]); else if (x === x && ball[3] > 0) shone.at(spaces[s.i], ball);
}
function gets(s, w) {
  if (w === 4 && s.to >= 0 && s.to === s.cell) s.to = -1;
  const has = s.to >= 0 ? 1 + 3 * s.next : s.cell >= 0 ? 1 + 3 * s.big : 0; if (w <= has) return;
  let c = takes(w === 4);
  if (c < 0) { lacks = 1; if (has !== 0 || w === 1 || (c = takes(false)) < 0) return; w = 1; }
  drops(s.to, s.next); s.to = c; s.next = +(w === 4); s.due = false; owes(s);
}

const all = [], nearest = (a, b) => a.off - b.off;
function sweeps(S, leapt) {
  let sum = 0, n = 0; lacks = 0;
  for (let k = 0; k < shade.length; k++) { const s = shade[k]; sum += Math.max(s.want, s.cell >= 0 ? 1 + 3 * s.big : 0); if (s.want !== 0) all[n++] = s; if (leapt && !s.home) { s.fresh ||= 1; eases(s); } }
  if (leapt || sum > SIDE * SIDE) { all.length = n; all.sort(nearest); }
  if (sum > SIDE * SIDE) {
    for (let k = 0; k < shade.length; k++) { const s = shade[k]; if (s.want === 0 && (s.cell >= 0 || s.to >= 0)) lets(s); }
    let fours = Math.max(0, SIDE * SIDE - 4 - n) / 3;
    for (let k = 0; k < n; k++) { const s = all[k]; s.want = k >= SIDE * SIDE ? 0 : s.want === 4 && fours-- >= 1 ? 4 : 1; if (s.want === 0) lets(s); else if (s.want === 1) shrinks(s); }
  }
  for (let k = 0; k < n; k++) { const s = all[k]; if (s.want !== 0) gets(s, s.want); }
}


const slots = Array.from({ length: NEARS }, () => null), waits = [], walked = Float64Array.of(NaN, 0, 0, 0, -1, 0, 0, 0, 0), lampNow = ringNow.subarray(LAMPS, LAMPS + 4 * SHADES), now = new Float32Array(4 * SHADES), named = [], met = [];

const secs = Float64Array.of(0, 0), ball = Float64Array.of(0, 0, 0, 0), laid = Uint8Array.from(slots), left = Uint8Array.from(slots), prior = Uint16Array.from(slots), fr = Float32Array.from(slots);
function spans(i) { const r = reach(i, ball); if (r !== undefined) ball[3] = r; }
let still = false, framed = false, given = false, metN = 0, namedN = 0, wait = 0, waitN = 0, moves = -1, looks = -1;
const coned = (s) => s.angle > 0 && s.angle <= CONE_MOST, facesOf = (s) => (coned(s) ? 1 : 6);


function coneSlope(s) {
  const cos = Math.cos(s.angle / 2) - 2 ** -12;
  return Math.sqrt(1 / (cos * cos) - 1) * (rows[ROW * s.i + 3] < 0 ? 2 : 1);
}


const field = (s) => coned(s) ? 2 * Math.atan(coneSlope(s) / (1 - 2 * GUARD / (s.px || PX))) : SIDE_FOV;
const frees = (k) => { const s = slots[k]; if (s === null) return; sampled = -1; slots[k] = null; drawn--; laid[k] = now[4 * k] = now[4 * k + 1] = 0; s.slot = -1; s.near = s.shown = 0; for (let f = 0; f < 6; f++) { const c = tiles[6 * k + f]?.light?.shade; if (c !== undefined && c.px !== 0) { c.px = 0; if (c.space !== NOWHERE) c.space = NOWHERE; } } };

function offers(s, e) {
  const i = s.i, o = ROW * i, r = Math.abs(rows[o + 3]), off = Math.sqrt((rows[o] - e.x) ** 2 + (rows[o + 1] - e.y) ** 2 + (rows[o + 2] - e.z) ** 2); let by = 0;
  if (!(worth[i] === 0 || r < LEAST * off)) { s.was = s.bright = Math.max(s.intensity, s.bright * HOLDS ** ((secs[1] - s.when) / LATE)); s.when = secs[1]; by = s.bright * (r / Math.max(off, r * 0.5)) ** 2; }
  if (!(by > s.by)) return;
  if (s.by === 0) met[metN++] = s;
  
  const span = 2 * Math.tan(field(s) / 2);
  s.by = by; s.away = off; s.look = Math.min(1, r / off) * Math.max(PX, 3 * span * Math.min(r, off) * detail / SMALL);
}
const near = (l) => offers(shade[slot.get(l)], eye);
function picks(flat, went) {const $r=$run.rule,$t=$run.thing;try{
  for (let k = 0; k < metN; k++) met[k].by = 0;
  metN = 0;
  nearby.forEach(near);
  
  for (let e = 0; e < seconds.length && !flat; e++) { const f = seconds[e].focus; for (let i = 0; i < shade.length; i++) { const o = ROW * i; if (spaces[i] === f[0] && Math.hypot(rows[o] - f[1], rows[o + 1] - f[2], rows[o + 2] - f[3]) <= REACH2) offers(shade[i], seconds[e]); } }
  for (let k = 0; k < namedN; k++) { named[k].named = false; eases(named[k]); }
  
  
  const most = flat || given ? Math.max(1, Math.floor((flat ? SHADES : NEARS) * Math.min(1, detail))) : 0;
  namedN = wait = waitN = 0;
  for (let k = 0; k < metN; k++) {
    const s = met[k]; let j = namedN; if (s.slot >= 0) s.by /= HOLDS;
    for (; j > 0 && named[j - 1].by < s.by; j--) if (j < most) named[j] = named[j - 1];
    if (j < most) { named[j] = s; if (namedN < most) namedN++; }
  }
  $run.rule=2;for (let k = 0; k < namedN; k++) { const s = named[k]; s.named = true; s.cut ||= !(went <= s.away); if (s.slot < 0) waits[waitN++] = s; else eases(s); };$run.rule=$r;
}finally{$run.rule=$r;$run.thing=$t}}

let came = false;
function stands(k, s) {
  
  const n = facesOf(s), px = s.px, look = s.look, room = PX * Math.min(1, detail) * Math.sqrt(NEARS / Math.max(1, namedN));
  const want = px && px <= room && look >= px * HOLDS && look < 2 * px / HOLDS ? px : Math.max(PX / 4, 2 ** Math.floor(Math.log2(Math.min(room, look))));
  if (s.px === 0) s.px = want;
  if (still) { s.shown = n; s.px = want; left[k] = 0; }
  if (!came && (s.shown < n || left[k] || want !== s.px)) { came = true; if (s.shown < n) $z(s.shown += $adds(1)); else if (left[k]) left[k]--; else { prior[k] = s.px; s.px = want; left[k] = n - 1; } }
  if (s.shown < n) { s.near = 0; eases(s); }
  const as = n + 8 * s.shown + 40 * left[k];
  if (lies(tiles[6 * k], s, 0) || laid[k] !== as) { sampled = -1; laid[k] = as; for (let f = 1; f < 6; f++) lies(tiles[6 * k + f], s, f); }
  const t = Math.tan(field(s) / 2);
  now[4 * k] = 2 * t / (left[k] && prior[k] < s.px ? prior[k] : s.px); now[4 * k + 1] = n; now[4 * k + 2] = t;
}

function lies(t, s, f) {
  const c = t.light.shade, k = s.slot, o = ROW * s.i, m = 4 * s.i, n = facesOf(s), x = +rows[o], y = +rows[o + 1], z = +rows[o + 2], r = reach(s.i), was = fr[k], here = spaces[s.i], w = words[o + 6], side = SIDES[f], old = prior[k];
  const to = Math.fround(made[m + 3] - Math.hypot(x - made[m], y - made[m + 1], z - made[m + 2])), far = to > 0 ? f ? was : (fr[k] = c.x !== x || c.y !== y || c.z !== z ? r : r <= was ? was : to) : 0, space = far > 0 && f < n && f < s.shown ? here : NOWHERE, other = c.space !== space;
  if (c.crop) { c.crop = c.cropX = c.cropY = c.px = 0; }
  if (other) c.space = space;
  const down = (w >> 16) / 32767 * Math.PI, round = ((w << 16) >> 16) / 32767 * Math.PI, pitch = n === 1 ? down : +side[0], yaw = n === 1 ? round : +side[1], fov = field(s), px = +(f < n - left[k] ? s.px : old);
  if (f >= n || !(other || c.x !== x || c.y !== y || c.z !== z || c.pitch !== Math.fround(pitch) || c.yaw !== Math.fround(yaw) || c.fov !== Math.fround(fov) || c.far !== far || c.px !== px)) return other;
  c.x = x; c.y = y; c.z = z; c.pitch = pitch; c.yaw = yaw; c.fov = fov; c.far = far; c.px = px;
  return true;
}
let epoch = -1, shapeWas = null, landed = -1, shutAt = 0, lo = SIDE * SIDE, hi = 0, ran = false, marched = null, asks = false;
on("frame", (at, dt) => { secs[0] = dt; secs[1] += dt; framed ||= dt > 0 || secs[1] === 0; });

export const eased = (was, to, by = still ? 1 : secs[0] / EASE) => nearer(was, to, by);

$run.rule=2;canvas.pending((whole, at, waits) => {const $r=$run.rule,$t=$run.thing;try{
  if (whole === false || time.now !== at || !canvas.opened || shade.length === 0) return 0;
  const S = plane.flat ? null : shaped.sdf; $run.rule=2;return waitN - wait + easingN + (S ? S.owing(waits) + asked.length + firstN - heads[0] + againN + S.news.n - landed + S.shut.n - shutAt : 0);
}finally{$run.rule=$r;$run.thing=$t}});

on("draw", canvas.getContext === undefined ? () => { stirred.length = lost.length = 0; } : () => {const $r=$run.rule,$t=$run.thing;try{
  
  
  still = !framed; framed = false;
  
  for (const t of $goneAt($s2, "light/shade")) {let $g0=$run.rule=$runs($run.thing=t); const n = tiles.indexOf(t); $run.rule=2;if (n >= 0) { sampled = -1; tiles[n] = tile1(n); laid[(n / 6) | 0] = 0; };$run.rule=$g0; };$run.rule=$r;$run.thing=$t;
  $run.rule=2;if (eye.space === 0) { refine(false); return; }
  const flat = plane.flat, gives = affords() === true, S = flat || !gives ? null : shaped.sdf, tiled = marched === null ? false : marched.passes[0].ran;
  if (epoch !== stirs.epoch) {
    epoch = stirs.epoch; free.length = part.length = asked.length = heads[0] = firstN = againN = easingN = 0; used.fill(0); looks = -1;
    for (let b = used.length - 1; b >= 0; b--) free.push(b);
    for (let k = 0; k < NEARS; k++) frees(k);
    now.fill(0);
  }
  
  if (ran && !tiled) for (const s of shade) if (s.home) { s.home = false; s.far = 0; s.due = false; owes(s); eases(s); }
  ran = tiled;
  for (let k = 0; k < lost.length; k++) { const s = lost[k]; lets(s); s.due = false; if (s.slot >= 0) frees(s.slot); }
  lost.length = 0;
  let roam = 0; for (let e = 0; e < seconds.length; e++) roam += seconds[e].x + seconds[e].y + seconds[e].z + 4096 * seconds[e].n * seconds[e].space;
  const went_ = Math.abs(eye.x - walked[0]) + Math.abs(eye.y - walked[1]) + Math.abs(eye.z - walked[2]), picked = gives !== given || detail !== walked[5] || stirs.n !== walked[4] || (eye.moves !== moves && !(went_ <= 0.5)) || Math.abs(roam - walked[3]) > 0.5;
  moves = eye.moves | 0; given = gives;
  if (picked) { walked[0] = eye.x; walked[1] = eye.y; walked[2] = eye.z; walked[3] = roam; walked[4] = stirs.n; walked[5] = detail; picks(flat, went_); }
  
  if (flat) { refine(false); if (picked || stirred.length !== 0) flats(); lays(); return; }
  let went = 0, walks = false;
  if (S !== null) { if (eye.looks !== looks) { went = looks < 0 ? NaN : Math.max(Math.abs(focusPlace[1] - walked[6]), Math.abs(focusPlace[2] - walked[7]), Math.abs(focusPlace[3] - walked[8])); walks = !(went <= S.RC * S.CELL[0] / 2); } looks = eye.looks | 0; walks ||= lacks === 2; }
  
  if (S !== null && S !== shapeWas) { shapeWas = S; landed = S.news.n; shutAt = S.shut.n; looks = -1; }
  if (!came && !picked && !walks && stirred.length === 0 && easingN === 0 && wait === waitN && hi <= lo && heads[0] === firstN && againN === 0 && (S === null || (landed === S.news.n && shutAt === S.shut.n))) { refine(false); lays(); return; }
  for (let k = 0; wait < waitN && k < NEARS; k++) if (slots[k] === null) { const s = waits[wait++]; if (s.i >= 0) { slots[k] = s; drawn++; s.slot = k; s.near = s.shown = s.px = left[k] = 0; eases(s); roots = Math.max(roots, 6 * k + 6); while (tiles.length < roots) tiles.push(tile1(tiles.length)); } if (!still) break; }
  came = false;
  for (let k = 0; k < NEARS; k++) if (slots[k] !== null) stands(k, slots[k]);
  if (S !== null) {
    const news = S.news;
    
    for (let list = walks ? shade : stirred; ; list = stirred) {
      for (let k = 0; k < list.length; k++) {
        const s = list[k], i = s.i, o = ROW * i; s.want = 0; if (i < 0 || spaces[i] !== eye.space || s.cast !== 1 || rows[o + 3] === 0) continue;
        const off = s.off = Math.max(Math.abs(rows[o] - focusPlace[1]), Math.abs(rows[o + 1] - focusPlace[2]), Math.abs(rows[o + 2] - focusPlace[3]));
        s.want = off <= S.RC * S.CELL[1] ? 4 : (spans(i), off - ball[3]) <= S.RC * S.CELL.at(-1) ? 1 : 0;
      }
      if (list === stirred) break;
      walked[6] = focusPlace[1]; walked[7] = focusPlace[2]; walked[8] = focusPlace[3]; looks = eye.looks | 0; sweeps(S, went > S.RC * S.CELL[0]);
    }
    for (let k = 0; k < stirred.length; k++) { const s = stirred[k], w = s.want, r = rows[ROW * s.i + 3], n = landed + shutAt; if (s.i < 0) continue; if (w === 0) { r || s.due || s.fresh || s.stale ? lets(s) : s.need = n; continue; } gets(s, w); if (s.slot >= 0 && s.named && s.near >= 1) s.stale = true; else if (s.cell >= 0 && (!s.fresh || s.need !== n || r / rows[SPOTS + 4 * s.cell + 3] > 1 || afar(s))) owes(s); }
    if (news.n - landed > news.kinds.length) { landed = news.n; for (let k = 0; k < shade.length; k++) if (shade[k].cell >= 0) owes(shade[k]); }
    
    for (shutAt = Math.max(shutAt, S.shut.n - 64); landed < news.n || shutAt < S.shut.n; ) {
      const shuts = landed >= news.n, k = shuts ? shutAt++ % 64 : landed++ % news.kinds.length, b = shuts ? S.shut.boxes : news.boxes, o = 8 * k, moved = shuts ? NaN : news.moved[k];
      if (!shuts && news.kinds[k] === 2) continue;
      const near = b[o] === eye.space ? S.fine?.[b[o + 7]] : -1;
      let n = meets(b[o], b[o + 1] / 1, b[o + 2] / 1, b[o + 3] / 1, b[o + 4] / 1, b[o + 5] / 1, b[o + 6] / 1) | 0;   
      while (n-- > 0) {
        const s = HITS[n], m = 4 * s.i, f = made[m + 3]; if (s.cell < 0 || !f || (s.due && s.need === 15)) continue;
        let e = 0, v;
        for (let j = 0; j < 3 && near > 0; j++) e = Math.max(e, focusPlace[j + 1] - Math.max(b[o + 1 + j], made[m + j] - f), Math.min(b[o + 4 + j], made[m + j] + f) - focusPlace[j + 1]);
        if (e <= near) continue;
        const q = ROW * s.i, x = rows[q], z = rows[q + 2], g = f / 20 + moved * 0.55 * S.CELL.at(-1), w = ((e = b[o + 1] - x) >= g ? 10 : (e = x - b[o + 4]) >= g ? 5 : 15) & ((v = b[o + 3] - z) >= g ? 12 : (v = z - b[o + 6]) >= g ? 3 : 15);
        news.span?.[k] / moved * (2 * TILE << s.big) < Math.max(e, v, 0) || owes(s, w);
      }
    }
    const a = lo, z = hi; if (z > a) lampWake.fill(0, a, z); lo = SIDE * SIDE; hi = 0;
    if (asked.length && ran) { for (const s of asked) done(s); asked.length = 0; }
    wakesAll();
    if (hi > lo) gpu.writeBuffer(rows, SPOTS + 4 * lo, 4 * (hi - lo));
    if (z > a || hi > lo) gpu.writeBuffer(lampWake);
  }
  for (let k = 0; k < stirred.length; k++) { const s = stirred[k]; s.stir = false; if (s.i >= 0) eases(s); }
  stirred.length = 0;
  for (let n = easingN - 1; n >= 0; n--) {
    const s = easing[n]; if (s.i < 0) { settles(n); continue; }
    const far = s.home ? 1 : 0, whole = s.slot < 0 || s.shown >= facesOf(s), near = s.slot >= 0 && whole && (s.named || s.stale) ? 1 : 0, dark = rows[ROW * s.i + 3] === 0;
    if (!s.named && s.stale && s.home && !s.due) owes(s);
    
    if (dark) s.fresh = 2;
    const by = s.fresh || s.cut ? 1 : undefined; s.far = s.far < far ? eased(s.far, far, by) : far; s.near = eased(s.near, near, s.near < near ? by : undefined);
    const shut = !dark && s.fresh !== 0 && s.far + s.near === 0 && ((S !== null && ran && s.due) || (s.fresh === 2 && s.slot >= 0 && s.named && !whole));
    if (!dark && !shut) s.fresh = 0;
    if (s.slot >= 0 && !s.named && s.near <= 0) frees(s.slot);
    shadowed(s.i, (s.cell < 0 ? 0 : s.cell | (s.big << 12)) | (Math.round(63 * s.far) << 13) | (Math.round(63 * s.near) << 19) | (Math.max(s.slot, 0) << 25) | (+(rows[ROW * s.i + 10] !== 0) << 29), +(s.want !== 0 && s.snug));
    if (s.shut !== shut) { s.shut = shut; shines(s.i); }
    if (whole && s.far === far && s.near === near && !shut && !(s.stale && !s.named)) settles(n);
  }
  refine(picked || came);
  said();
  lays();;$run.rule=$r;
}finally{$run.rule=$r;$run.thing=$t}});


function refine(changed) {const $r=$run.rule,$t=$run.thing;try{
  $run.rule=2;const active = receivers.lamps = !plane.flat && !!eye.space && given && drawn > 0 && passes[0].ran;
  if (!active && !pages?.px || !changed && sampled === receivers.version && active === (pages?.px > 0)) return;
  sampled = receivers.version;
  const data = receivers.points, end = receivers.end;
  const p = pages ??= pool(6 * NEARS, buffers.lampPages);
  
  
  if (active) {
    const area = receivers.area / 2;
    
    
    sizePages(p, area, Math.sqrt(area / (4 * drawn)), 4);
  } else p.px = p.limit = 0;
  if (active && receivers.space === eye.space) for (let i = 0; i < namedN; i++) {
    const s = named[i], k = s.slot;
    if (k < 0 || s.shown < facesOf(s) || left[k]) continue;
    const c = tiles[6 * k].light.shade;
    if (c.space !== eye.space) continue;
    const ox = c.x, oy = c.y, oz = c.z, range = c.far ** 2, tan = Math.tan(c.fov / 2);
    const cone = coned(s), cy = Math.cos(c.yaw), sy = Math.sin(c.yaw), cp = Math.cos(c.pitch), sp = Math.sin(c.pitch);
    const slope2 = cone ? coneSlope(s) ** 2 : 0;
    for (let j = 4; j < end; j += 4) {
      const pixel = data[j + 3], x = data[j] - ox, y = data[j + 1] - oy, z = data[j + 2] - oz;
      const length2 = x*x + y*y + z*z;
      if (!(pixel > 0 && length2 <= range)) continue;
      let u, v, d, face = 0;
      if (cone) {
        const h = sy*x + cy*z;
        d = sp*y - cp*h;
        if (d*d * (1 + slope2) < length2) continue;
        u = cy*x - sy*z; v = cp*y + sp*h;
      } else if (Math.abs(x) >= Math.max(Math.abs(y), Math.abs(z))) {
        face = +(x < 0); u = x < 0 ? -z : z; v = y; d = Math.abs(x);
      } else if (Math.abs(y) >= Math.abs(z)) {
        face = 2 + (y < 0); u = x; v = y < 0 ? -z : z; d = Math.abs(y);
      } else {
        face = 4 + (z < 0); u = z < 0 ? x : -x; v = y; d = Math.abs(z);
      }
      if (d <= 0.05) continue;
      const w = 2*d*tan;
      mark(p, 6*k + face, 0.5 + u/w, 0.5 - v/w, w / pixel, s.px);
    }
  }
  const was = p.last;
  allocate(p);
  for (let i = 0; i < Math.max(p.last, was); i++) {
    const key = p.keys[i], slot = roots + i;
    if (!key) {
      const t = tiles[slot];
      if (t && t.light.shade.px) { const c = t.light.shade; c.crop = c.cropX = c.cropY = c.px = 0; c.space = NOWHERE; }
      publish(p, i, -1); continue;
    }
    while (tiles.length <= slot) tiles.push(tile1(tiles.length));
    const face = imageOf(key), src = tiles[face].light.shade, c = tiles[slot].light.shade;
    const n = gridOf(key), x = column(key, n), y = line(key, n), step = p.px - 2 * GUARD, px = n * step, side = p.px;
    const cropX = Math.max(0, Math.min(px - side, x * step - GUARD));
    const cropY = Math.max(0, Math.min(px - side, y * step - GUARD));
    if (c.space !== src.space) c.space = src.space;
    if (c.x !== src.x) c.x = src.x;
    if (c.y !== src.y) c.y = src.y;
    if (c.z !== src.z) c.z = src.z;
    if (c.pitch !== src.pitch) c.pitch = src.pitch;
    if (c.yaw !== src.yaw) c.yaw = src.yaw;
    if (c.fov !== src.fov) c.fov = src.fov;
    if (c.far !== src.far) c.far = src.far;
    if (c.px !== px) c.px = px;
    if (c.cropX !== cropX) c.cropX = cropX;
    if (c.cropY !== cropY) c.cropY = cropY;
    if (c.crop !== side) c.crop = side;
    publish(p, i, slot, (x + 0.5) / n, (y + 0.5) / n);
  }
  const words = directory(p);
  if (words) gpu.writeBuffer(p.table, 0, words);;$run.rule=$r;
}finally{$run.rule=$r;$run.thing=$t}}
function settles(n) { easing[n].ease = easing[n].cut = false; easing[n] = easing[--easingN]; }

function flats() {
  for (let k = 0; k < stirred.length; k++) { const s = stirred[k]; s.stir = false; if (s.i >= 0 && !s.named) shadowed(s.i, 0); }
  for (let k = 0; k < easingN; k++) { const s = easing[k]; s.ease = false; if (s.i >= 0 && !s.named) shadowed(s.i, 0); }
  stirred.length = easingN = 0; now.fill(0);
  for (let k = 0; k < namedN; k++) { const s = named[k], o = ROW * s.i; if (s.i < 0) continue; now[4 * k] = rows[o]; now[4 * k + 1] = rows[o + 1]; now[4 * k + 2] = Math.abs(rows[o + 3]); now[4 * k + 3] = 1; shadowed(s.i, k + 1); }
  said();
}
function said() {
  let same = true;
  for (let i = 0; i < now.length && same; i++) same = lampNow[i] === now[i];
  if (!same) { lampNow.set(now); gpu.writeBuffer(ringNow, LAMPS, 4 * SHADES); }
}

function wakesAll() {
  if (!asks && heads[0] < firstN) { asks = true; $later("light/marched.js", () => import("./marched.js")).then((m) => { marched = m; }); }
  if (marched === null) return;
  if (asked.length) { for (const s of asked) if (s.i >= 0 && (s.cell >= 0 || s.to >= 0)) wakes(s); return; }
  for (let room = still ? Infinity : WORK * detail, s = null; room > 0 && (s = next()) !== null; ) { wakes(s); room -= (s.to >= 0 ? s.next : s.big) ? 4 * TILE * TILE : TILE * TILE; if (ran) done(s); else asked.push(s); }
  taken();
}
export const shader = `
// (a lamp's pictures: a part that says lampShadow stands in them by that, and by its castShadow where it says none: the part's own, so this text says no castShadow)
fn lampShadow(c: VertexOutput) -> bool { return castShadow(c); }
`;;$run.rule=3;

;$run.rule=2;$module("light/shadows.js",$m,{});
