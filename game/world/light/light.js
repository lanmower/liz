import{canvas}from"../../../spawn/device/device.mjs";import{changedAt as $changedAt,goneAt as $goneAt,havingAt as $havingAt,later as $later,module as $module,on,spawnAt as $spawnAt}from"../../../spawn/core/world.mjs";import{gpu}from"../../../spawn/draw/gpu.mjs";import{run as $run,site as $site}from"../../../spawn/core/run.mjs";import{runs as $runs}from"../../../spawn/net/authority.mjs";import*as $m from"./light.js";$run.rule=3;const $s0=$site("light/light.js",199,0),$s1=$site("light/light.js",200,1),$s2=$site("light/light.js",201,2),$s3=$site("light/light.js",234,3),$s4=$site("light/light.js",236,4),$s5=$site("light/light.js",236,5),$s6=$site("light/light.js",236,6),$s7=$site("light/light.js",236,7),$s8=$site("light/light.js",423,8),$s9=$site("light/light.js",425,9),$s10=$site("light/light.js",426,10),$s11=$site("light/light.js",429,11),$s12=$site("light/light.js",430,12),$s13=$site("light/light.js",431,13),$s14=$site("light/light.js",432,14),$s15=$site("light/light.js",433,15),$s16=$site("light/light.js",447,16);



import { eye, focusPlace, seconds } from "../lib/eye.mjs";
import { boxOf, lensOf } from "../lib/lens.mjs";
import { sentence } from "../lib/sentence.mjs";
import { shaped } from "../lib/shaped.mjs";
import "../frame/surfaces.js";
import "../fog/before.js";
import { DISC8, WEIGHTS } from "./filter.js";
import { GUARD, resolution, phase, directory, pool, mark, allocate, imageOf, gridOf, column, line, publish, pageText } from "./pages.mjs";
import { receivers } from "./receivers.js";
import { DISC } from "./skies.js";
import { DEEP, MOVES, FOOT, ABOVE, SQUARE, OVER_PX, WIDES, OVER, OVER_MORE, inDepth, squareText, restsText, partsText } from "./stirred.js";
import "../gloss/gloss.js";
import "../gloss/grain.js";
import { linear, plane, ringNow, shone, through, affords, dear, floored, gathers, shortLine, FOLLOWED, FARS, BOXES, SUNS, TOPS, OVERS, WORDS, SHADES, SKIES } from "./now.js";
const LEVELS = 4;
const sunPool = pool(LEVELS), refinements = [], indices = new Map();
const tile = k => indices.get(suns[k]) ?? k;
const SKY_SPREAD = 0.2; 



const RATIO = 4, SIDE = Object.freeze([24, 96, SQUARE, 1536]), PX = 1024, OVER_SIDE = Object.freeze(SIDE.slice(0, OVERS)), MSIDE = Object.freeze([SIDE[0] / 8, SIDE[0] / 2, SIDE[1] / 2, SIDE[2] / 2, SIDE[0] / 2]);



const STEP = 0.75, LAST = SIDE[LEVELS - 1], TURNS = Math.floor(2 * Math.log2(LAST / SIDE[0] / 1.7 ** (LEVELS - 1))), sides = SIDE.slice(), leveled = { n: 0, only: Infinity, step: 1 };
let rung = 0, room = 0;
const nextWidth = (now, need) => need > now + STEP || need < now - STEP ? Math.max(0, Math.round(need)) : now;
function levels(casting) {
  
  const only = casting ? -1 : Infinity;
  if (only !== leveled.only) {
    if (coming >= 0 || fading >= 0) parks();
    leveled.only = only;
    leveled.n++; by[0] = NaN;
  }
  if (!casting) return;
  const h = canvas.height;
  if (!(h > 0)) return;
  const focus = tall(eye.ahead) / h;
  const outer = nextWidth(room, 2 * Math.log2(Math.max(1, focus * Math.hypot(h, canvas.width) / (LAST * INSIDE))));
  const inner = Math.min(TURNS + outer, nextWidth(rung, 2 * Math.log2(Math.max(1, PX * 4 * focus / SIDE[0]))));
  if (outer === room && inner === rung) return;
  room = outer; rung = inner;
  const first = SIDE[0] * 2 ** (rung / 2);
  const up = (LAST * 2 ** (room / 2) / first) ** (1 / (LEVELS - 1));
  for (let k = 0; k < LEVELS; k++) sides[k] = Math.fround(first * up ** k);
  leveled.n++; by[0] = NaN;
}
const sunWide = (k) => suns[lies[k]]?.light?.cascade?.wide || sides[k], moveWide = (k) => (k ? sunWide(k - 1) / 2 : sunWide(0) / 8);
const EDGE = SIDE.map((side) => side / PX / 2);

const SIDE2 = Object.freeze([SIDE[1] / 2, SIDE[2] / 2]), PX2 = 512, MPX2 = 256;




const NARROW = 2, WIDE = NARROW * RATIO, LEAST = 1.25, SUN = 0.0093, BROAD = +((DEEP / 2) * (SUN / 2) / ((WIDE / 2) * SIDE[LEVELS - 2] / PX)).toFixed(2), AMID = Math.round(((2 * SIDE[LEVELS - 2] / PX) / (SUN / 2) + DEEP / 2) / 2);

const LIFT = 2;


const HOLD = 0.125, SLIDE = 1 / 16, SOON = HOLD - 0.02, INSIDE = 0.36, BAND = 0.04, MHOLD = 1 / 64, MINSIDE = 0.5 - 2.5 * MHOLD;


const MHOLE = 2 * ((MINSIDE / RATIO - 12 / PX) / Math.SQRT2 - MHOLD);




const AGAIN = 1 / 1024, NEAR = 0.25, ALONG = 0.125, OLD = 2, AGED = ((0.5 - INSIDE - HOLD) * PX - WIDE / 2) / 2, DOWN = -Math.PI / 2, MDEEP = DEEP / 8;

const EDGE2 = SIDE2.map((side) => side / PX2 / 2);
export { SIDE, sides, leveled, EDGE, SIDE2, EDGE2, HOLD, INSIDE };
export const redo = Array(LEVELS + 1).fill(0);







const FOOT_BLOCKS = 64, BESIDE = FOOT_BLOCKS / 4, LEAN = 0.4, DARK = 0.75, FOOT_WAYS = [[0, 0], ...[0, 1, 2, 3, 4].map((k) => [0.3 * Math.cos((k * 2 * Math.PI) / 5), 0.3 * Math.sin((k * 2 * Math.PI) / 5)])], FOOT_RISES = [0.1, 0.35, 0.75, 1.3];
const FOOT_DEEP = 64, FOOT_HIGH = 0.25, BLOCK_PX = 128, SLANT = 0.6, SKY_TURN = 0.02;


const OVER_SIDE2 = OVER_SIDE[1], TAPS = 4, BORDER = (TAPS + 0.5) / PX2;
const overWide = (k) => k < OVERS ? OVER_SIDE[k] : OVER_SIDE2;
export const skyEdge = [...SIDE.map((w, k) => k < OVERS ? w / (2 * OVER_PX) : Infinity), OVER_SIDE2 / (2 * OVER_PX)];
const discOf = (reach) => 4 * reach * reach / Math.PI, DISC_12 = discOf(4 * OVER_SIDE[OVERS - 1] / OVER_PX);
const wideX = (k) => WIDES.slice(0, k).reduce((x, w) => x + w[1], OVERS * BLOCK_PX);

const UNDER = 0.1, FADE = 0.08, SLOPES = 0.8;

const STEPS = 24, MOST = 32, QUARTERS = [0, 1, 2, 3].map((k) => `vec2f(${(k & 1) - 0.5}, ${(k >> 1) - 0.5})`);
const NOWHERE = 2147483000, CLOSED = Object.freeze([0, 0, 0, 0]);




const FLAT_PX = 512, WALK = 64, SINK = 0.8;
export const FLAT_SAMPLES = FLAT_PX * (SHADES + SKIES + 1);


export const fieldSun = { beam: "sunBeam_", reach: "sunField_" };
export const listed = ["castShadow", "openAt", "sunlight", "sunReach", fieldSun.beam, fieldSun.reach, "sunReaches", "ambient", "occlusion", "faceNormal", "facing_", "faced_", "soft_", "softly_", "softFill_", "opened_", "partTold", "skylight", "skyShare", "skyAbove", "lamplight", "reflection", "specular", "mirrorMet", "mirrorOver", "mirrorAir_", "lightAt", "lighted_", "specular_plainer", "lampSight_", "Lit", "lit", "pbr", "finish_", "sunDirection", "sunColor", "environment", "sky", "fogShadow", "cloudShadow", "skyPlain_", "lampsAt", "lampsLaid", "lampsGlint_", "lampsPlain_", "lampsRound", "flatLamp", "flatLit", "partOpen", "lightRow", "lightFlat", "lightBox", "eyeAt", "sunShade_", "keptOn_", "mirrorRound_", "lampsShow_", "partShut", "partFace", "partShade", "shadeNormal_", "Gathered_", "gathered_", "squaresAre_", "sunLifts_", "throughA", "throughB", "flatRow"];



const roofGrid = new Uint32Array(64 * 64), corners = new Uint8Array(10 * 10);
const roofDue = new Float64Array(64), roofAt = new Float32Array(4);
let roofNews = 0, roofWork = false;
$run.rule=2;on("draw", () => {const $r=$run.rule,$t=$run.thing;try{
  const field = shaped.sdf;
  if (!field?.news?.n || !lightNow[8] || !eye.space) return;
  const { n, boxes, moved } = field.news;
  const x = Math.round(focusPlace[1] / 16), z = Math.round(focusPlace[3] / 16);
  
  const y = Math.abs(focusPlace[2] - roofAt[1]) < 16 ? roofAt[1] : 16 * Math.round(focusPlace[2] / 16);
  const dx = x - roofAt[0] / 16, dz = z - roofAt[2] / 16;
  const reset = roofAt[3] !== eye.space || y !== roofAt[1] || Math.max(Math.abs(dx), Math.abs(dz)) >= 8;
  if (reset || n - roofNews > moved.length || n < roofNews) {
    if (reset) { roofGrid.fill(0); gpu.writeBuffer(roofGrid); }
    roofNews = n;
    
    for (let i = 0; i < 64; i++) if (reset || !roofDue[i]) roofDue[i] = n + 1;
    roofWork = true;
  }
  if (dx || dz || reset) {
    roofAt[0] = 16 * x; roofAt[1] = y; roofAt[2] = 16 * z; roofAt[3] = eye.space;
    gpu.writeBuffer(roofAt);
  }
  
  while (roofNews < n) {
    const q = roofNews++ % moved.length, o = 8 * q;
    if (moved[q] || boxes[o] !== eye.space || boxes[o + 2] > y + 32 || boxes[o + 5] < y - 32) continue;
    const u0 = Math.max(x - 4, Math.ceil((boxes[o + 1] - 17) / 16)), u1 = Math.min(x + 3, Math.floor((boxes[o + 4] + 1) / 16));
    const v0 = Math.max(z - 4, Math.ceil((boxes[o + 3] - 17) / 16)), v1 = Math.min(z + 3, Math.floor((boxes[o + 6] + 1) / 16));
    for (let v = v0; v <= v1; v++) for (let u = u0; u <= u1; u++) {
      roofDue[(u & 7) + 8 * (v & 7)] ||= n + 1;
      roofWork = true;
    }
  }
  if (!dx && !dz && !roofWork) return;

  
  
  let first = Infinity, tile, loX, loZ;
  for (let v = -4; v < 4; v++) for (let u = -4; u < 4; u++) {
    const i = ((x + u) & 7) + 8 * ((z + v) & 7);
    if (!reset && (Math.abs(dx + u + 0.5) > 4 || Math.abs(dz + v + 0.5) > 4)) {
      roofGrid.fill(0, i * 64, (i + 1) * 64);
      gpu.writeBuffer(roofGrid, i * 64, 64);
      roofDue[i] = n + 1;
    }
    if (!roofDue[i]) continue;
    const rank = 64 * roofDue[i] + (u + 0.5) ** 2 + (v + 0.5) ** 2;
    if (rank < first) { first = rank; tile = i; loX = (x + u) * 16; loZ = (z + v) * 16; }
  }
  roofWork = first < Infinity;
  if (!roofWork) return;
  roofDue[tile] = 0;
  
  
  $run.rule=2;for (let v = 0, i = 0; v < 10; v++) for (let u = 0; u < 10; u++, i++) {
    const t = field.raymarch(eye.space, loX + 2 * u - 1, y + 32, loZ + 2 * v - 1, 0, -1, 0, 64, 0, true);
    corners[i] = Math.min(255, Math.round((64 - t) * 4));
  }
  for (let v = 0; v < 9; v++) for (let i = 10 * v; i < 10 * v + 9; i++)
    corners[i] = Math.min(corners[i], corners[i + 1], corners[i + 10], corners[i + 11]);
  let dirty = false;
  for (let v = 0, i = tile * 64; v < 8; v++) for (let j = 10 * v; j < 10 * v + 8; j++, i++) {
    const h = (corners[j] | corners[j + 1] << 8 | corners[j + 10] << 16 | corners[j + 11] << 24) >>> 0;
    if (roofGrid[i] !== h) { roofGrid[i] = h; dirty = true; }
  }
  if (dirty) gpu.writeBuffer(roofGrid, tile * 64, 64);;$run.rule=$r;
}finally{$run.rule=$r;$run.thing=$t}});
export const textures = {
  sunDepth: { format: "depth16unorm", size: [PX, PX] },   
  sunMoving: { format: "depth16unorm", size: [PX, PX] },
  overMoving: { format: "depth16unorm", size: [OVER_PX, OVER_PX] },
  overDepth: { format: "depth16unorm", size: [OVER_PX, OVER_PX] },
  overBlock: { format: "rgba16float", size: [FLAT_PX, BLOCK_PX] },
  overStood: { format: "rgba16float", size: [FLAT_PX, BLOCK_PX] },
  footStands: { format: "rgba16float", size: [FOOT_BLOCKS, FOOT_BLOCKS] }, footPools: { format: "rg16float", size: [FOOT_BLOCKS, FOOT_BLOCKS] },
  gatheredRound: { format: "rgba16float", size: 0.5, page: true },
  gatheredLamps: { format: "rgba16float", size: 0.5, page: true },
  gatheredSent: { format: "rg11b10ufloat", size: 0.5, page: true },
  gatheredBy: { format: "rg32uint", size: 0.5, page: true },
  gatheredOpen: { format: "rg8unorm", size: 0.5, page: true },
  gatheredNear: { format: "r32uint", size: 0.5, page: true },
  seenSmall: { format: "rgba16float", size: 0.25 },
  seenSoft: { format: "rgba16float", size: 0.0625 },
};
export const cascades = $havingAt($s0, "light/cascade");
export const movings = $havingAt($s1, "light/moving");
export const overs = $havingAt($s2, "light/over");




export const lightNow = new Float32Array(12), eyesNow = ringNow.subarray(0, FOLLOWED), followed = ringNow.subarray(FOLLOWED, FARS), farNow = ringNow.subarray(FARS, FARS + 4 + 4 * SKIES), sunsNow = ringNow.subarray(SUNS), topsNow = ringNow.subarray(TOPS);



const HERS = 12 * (LEVELS + MOVES) + 20, EYES = ((8192 / PX2) ** 2 - (LEVELS + 1) * (PX / PX2) ** 2) / 2, eyesSuns = new Float32Array(48 * EYES), flatWoke = new Uint32Array(1);
export const skyNow = new Float32Array(8), buffers = { sunPages: sunPool.table, roofAt, roofGrid, lightNow, skyNow, eyesSuns, flatWoke, flatDepth: () => 4 * FLAT_SAMPLES };
const inRoom = () => +!plane.flat, inStill = () => +(lightNow[3] === 0 && followed[0] === 1);

const casterLine = () => plane.flat ? Infinity : shortLine();
export const passes = [
  { label: "sun shadows", quicker: casterLine, shader: "castShadow", target: "sunDepth", camera: [cascades, "sunView"], pipeline: { cullMode: "none" }, moving: false },
  { label: "sun shadows of what moves", quicker: casterLine, shader: "castShadow", target: "sunMoving", camera: [movings, "movingView"], pipeline: { cullMode: "none" }, moving: true },
  
  
  { label: "sky shade of what moves", quicker: shortLine, shader: "castShadow", target: "overMoving", camera: [overs, "overView"], pipeline: { cullMode: "none" }, moving: true },
  { label: "sky shade depth", quicker: shortLine, shader: "castShadow", target: "overDepth", camera: [overs, "overView"], pipeline: { cullMode: "none" }, moving: false },
  { label: "sky shade of what stands smoothed", quicker: shortLine, shader: "overStands", target: "overBlock", times: inStill },
  { label: "sky shade of what stands kept", quicker: shortLine, shader: "overStands", target: "overStood", times: inDepth },
  { label: "sky shade smoothed", quicker: shortLine, shader: "overBlocks", target: "overBlock", times: inDepth },
  { label: "what stands close over the ground", quicker: shortLine, shader: "footBlocks", target: "footStands", times: inRoom },
  { label: "the shade it lays there", quicker: shortLine, shader: "footPool", target: "footPools", times: inRoom },
  ...gathers,
  { label: "reflections", shader: "seenSmalls", target: "seenSmall", late: true },
  { label: "soft reflections", shader: "seenSofts", target: "seenSoft", late: true },
];



const page1 = () => { mixed = true; return $spawnAt($s3, { "light/cascade": { px: 1, space: NOWHERE } }); };
const movingLevel = (k) => k < ABOVE ? k : k + OVERS;
const sun1 = (k) => { mixed = true; return k === LEVELS ? $spawnAt($s4, { "light/cascade": { space: NOWHERE, deep: DEEP } }) : $spawnAt($s5, { "light/cascade": { level: k < LEVELS ? k : k - 1, space: NOWHERE } }); }, moving1 = (k) => { mixed = true; return $spawnAt($s6, { "light/moving": { level: movingLevel(k), space: NOWHERE } }); }, over1 = (k) => { mixed = true; return $spawnAt($s7, { "light/over": { level: k, space: NOWHERE, deep: OVER + OVER_MORE } }); };


const suns = [], moves = [], tops = []; let mixed = true;


const COMES = [8, 16, 32, 32], lies = [0, 1, 2, 3, LEVELS], T0 = new Float64Array(8); let coming = -1, left = 0, over = 0, fading = -1, faded = 0, pitch0 = 0, yaw0 = 0;
const again = (list, t, one) => { const k = list.indexOf(t); if (k < 0) return false; list[k] = one(k); box[4] = NaN; return true; };


function sorts(list, set, anew) {
  const met = []; for (const t of set) if (list.includes(t)) met.push(t);
  if (met.length < list.length) return false;
  if (met.some((t, k) => t !== list[k])) { met.forEach((t, k) => { list[k] = t; anew(t, k); }); box[4] = NaN; }
  return true;
}
function sorted() {
  const a = sorts(suns, cascades, (t, k) => { const c = t.light.cascade; c.level = k < LEVELS ? k : k - 1; c.space = NOWHERE; c.wide = 0; c.deep = k === LEVELS ? DEEP : 0; c.frames = 0; if (k <= LEVELS) lies[k] = k; coming = fading = -1; });
  const b = sorts(moves, movings, (t, k) => { const c = t.light.moving; c.level = movingLevel(k); c.space = NOWHERE; c.wide = c.deep = c.px = c.omit = 0; }), d = sorts(tops, overs, (t, k) => { const o = t.light.over; o.level = k; o.space = NOWHERE; o.deep = 0; });
  indices.clear();
  let slot = 0;
  for (const t of cascades) indices.set(t, slot++);
  mixed = !(a && b && d) || refinements.some(t => !indices.has(t));
  routeViews();
  revision = -1; by[9] = NaN;
}
function routeViews() {
  
  
  const sun = ~(plane.sunLevels ?? -1) & ((1 << LEVELS) - 1);
  const move = ~(plane.movingLevels ?? -1) & ((1 << ABOVE) - 1);
  if ((coming >= 0 && (sun >> coming & 1)) || (fading >= 0 && (sun >> fading & 1))) parks();
  waiting &= ~sun;
  for (let i = 0; i < ABOVE; i++) {
    const c = moves[i].light.moving;
    c.omit = move;
    if (move >> i & 1) { c.space = NOWHERE; c.deep = 0; rooms[i] = Infinity; }
  }
  for (let i = 0; i < suns.length; i++) {
    const c = suns[i].light.cascade;
    c.omitted = i <= LEVELS && !!(sun >> lies.indexOf(i) & 1);
    if (c.omitted) { c.space = NOWHERE; c.deep = c.wide = 0; }
  }
}
const parks = () => { const c = suns[lies[LEVELS]].light.cascade; coming = fading = -1; c.space = NOWHERE; c.frames = 0; };

function made() {
  box[4] = NaN; stirs = true;
  for (let k = 0; k < LEVELS; k++) if (suns[k]?.light?.cascade === undefined) suns[k] = sun1(k);
  for (let k = 0; k < ABOVE; k++) if (moves[k]?.light?.moving === undefined) moves[k] = moving1(k);
  for (let k = 0; k < OVERS; k++) if (tops[k]?.light?.over === undefined) tops[k] = over1(k);
}




const ROLL = Math.PI / 4, EIGHTH = Math.SQRT1_2, AXES = new Float64Array(9);
let axesPitch, axesYaw, axesAbove;
function axes(pitch, yaw, above) {
  if (pitch === axesPitch && yaw === axesYaw && above === axesAbove) return;
  axesPitch = pitch; axesYaw = yaw; axesAbove = above;
  const cq = Math.cos(pitch), sq = Math.sin(pitch), cz = Math.cos(yaw), sz = Math.sin(yaw), c = above ? 1 : EIGHTH, s = above ? 0 : EIGHTH;
  AXES[0] = c * cz + s * sq * sz; AXES[1] = s * cq; AXES[2] = s * sq * cz - c * sz; AXES[3] = c * sq * sz - s * cz; AXES[4] = c * cq; AXES[5] = c * sq * cz + s * sz; AXES[6] = -cq * sz; AXES[7] = sq; AXES[8] = -cq * cz;
}

function lands(to, o, n, from = ROWS) { let is = false; for (let k = 0; k < n; k++) if (to[o + k] !== from[k]) { to[o + k] = from[k]; is = true; } return is; }
const upon = (k, x, y, z) => x * AXES[k] + y * AXES[k + 1] + z * AXES[k + 2];



const LEFT = HERS - 12; let rowLo, rowHi, slid = 0; 
function markRows(o, n) { rowLo = Math.min(rowLo, o); rowHi = Math.max(rowHi, o + n); }
function firstAt() { const o = 12 * (LEVELS + MOVES), by = Math.max(sunsNow[o + 1] / sunsNow[o], sunsNow[o + 2] / sunsNow[o + 1], sunsNow[o + 3] / sunsNow[o + 2]); if (!(by > 1)) return; if (sunsNow[o + 6] !== Math.fround(by)) { sunsNow[o + 6] = by; markRows(o + 6, 1); } }
function rowed(to, o, wide, lies, c) {
  const { deep } = c;
  
  if (deep === 0) { if (to[o + 3] !== 1e9 || to[o + 1] !== lies) { to[o] = 1; to[o + 1] = lies; to[o + 3] = 1e9; markRows(o, 4); } return; }
  axes(c.pitch, c.yaw, false); ROWS[0] = AXES[0] / wide; ROWS[1] = lies; ROWS[2] = AXES[2] / wide; ROWS[3] = c.x; ROWS[7] = c.y; ROWS[11] = c.z; for (let k = 0; k < 3; k++) { ROWS[4 + k] = -AXES[3 + k] / wide; ROWS[8 + k] = AXES[6 + k] / deep; }
  if (lands(to, o, 12)) markRows(o, 12);
}
const across = (k, n, sides) => (k < n ? sides[k] : SIDE2[(k - n) & 1]);
function looks(c, roll, wide, px, out) {
  out.at.space = c.space; out.at.x = c.x; out.at.y = c.y; out.at.z = c.z;
  out.rotation.x = c.pitch; out.rotation.y = c.yaw; out.rotation.z = roll;
  out.fov = 0;
  out.size.x = wide; out.size.y = wide; out.size.z = c.deep;
  out.resolution.x = out.resolution.y = px; if (c.space === NOWHERE) out.scissor = CLOSED;
}
function emptyView(_t, out) { out.scissor = CLOSED; out.resolution.x = out.resolution.y = 1; }
function directional(t, out) {
  const c = t.light.cascade, k = c.level;
  if (c.omitted) return emptyView(t, out);
  looks(c, ROLL, c.wide || across(k, LEVELS, SIDE), c.px || (k >= LEVELS ? PX2 : PX), out);
  out.inner = -c.far; out.blur = k >= 3 ? 4 : k === 2 ? 3 : 2;
}
export function sunView(t, out) {
  if (t.light.cascade.px) return pageView(t, out);
  directional(t, out);
  out.frames = t.light.cascade.frames;
}

export function movingView(t, out) {
  const c = t.light.moving, k = c.level;
  if (c.omit >> k & 1) return emptyView(t, out);
  const wide = c.wide || (MSIDE[k] ?? SIDE2[k & 1]);
  looks(c, k === FOOT ? 0 : ROLL, wide, c.px || (k < MOVES ? PX : k === FOOT ? OVER_PX : MPX2), out);
  if (k > 1 && k < MOVES - (c.deep === 1)) out.inner = (c.omit >> (k - 1) & 1) ? 0 : MHOLE * wide;
  if (k > 0 && k <= FOOT) out.blur = 4;
}
export function overView(t, out) {
  const o = t.light.over, k = o.level;
  out.at.space = o.space; out.at.x = o.x; out.at.y = o.y + OVER_MORE / 2; out.at.z = o.z;
  out.rotation.x = DOWN; out.rotation.y = 0; out.rotation.z = 0;
  out.fov = 0;
  out.size.x = out.size.y = overWide(k);
  out.size.z = o.deep;
  out.blur = 6; if (o.space === NOWHERE) out.scissor = CLOSED;
}
const ROWS = new Float32Array(12), next = new Float32Array(12), far = new Float32Array(farNow.length), kept = [NaN, 0];

const foci = [], second = (n) => foci[n] ?? null;






function takes(c, pitch, yaw) { T0[0] = c.space; T0[1] = c.x; T0[2] = c.y; T0[3] = c.z; T0[4] = T0[6] = pitch; T0[5] = T0[7] = yaw; }
function puts(c) { c.space = T0[0]; c.x = +T0[1]; c.y = +T0[2]; c.z = +T0[3]; }

function lays(focus, flat, now, turned, busy, hold, parts, slid, above) {
  axes(T0[4], T0[5], above); const side = box[0], deep = box[1], up = box[2], space = focus[0];
  const gx = focus[1], gy = focus[2], gz = flat ? +plane.z : focus[3], eu = upon(0, gx, gy, gz), ev = upon(3, gx, gy, gz), ew = upon(6, gx, gy, gz), down = deep / 2 - up, near = down !== 0;
  const high = box[6], back = down + high; let ox = T0[1], oz = T0[3], oh = T0[2]; if (back !== 0) { ox += back * Math.cos(T0[6]) * Math.sin(T0[7]); oz += back * Math.cos(T0[6]) * Math.cos(T0[7]); oh -= back * Math.sin(T0[6]); }
  const cu = upon(0, ox, oh, oz), cv = upon(3, ox, oh, oz), cw = upon(6, ox, oh, oz) + high;
  const off = Math.max(Math.abs(eu - cu), Math.abs(ev - cv)), on = Math.abs(ew - cw), most = near ? side * ALONG : deep * 0.2, far = off > side * hold || (flat ? ew !== cw : on > most);
  if (!far) box[3] = Math.min(box[3], side * hold - off, flat ? box[3] : most - on);
  if (T0[0] !== space) now = true;
  if (!now && !(turned || far)) return false;
  if (!now && busy) { deferred = true; return false; }
  const step = side / parts, along = near ? step : deep / 16, from = now || flat ? 0 : 1, lies = !(far || from === 0), au = Math.abs(eu - cu) / hold, av = Math.abs(ev - cv) / hold, aw = (on * side) / most, way = !slid || now || turned || flat ? -1 : au >= av && au >= aw ? 0 : av >= aw ? 1 : 2, to = (k, e, c, step) => (lies || (way >= 0 && way !== k) ? c : from * c + Math.round((e - from * c) / step) * step), u = to(0, eu, cu, step), v = to(1, ev, cv, step), w = flat ? ew : to(2, ew, cw, along) + down;
  T0[0] = space; for (let k = 0; k < 3; k++) T0[1 + k] = u * AXES[k] + v * AXES[3 + k] + w * AXES[6 + k];
  return true;
}

function past(focus, side = box[0], hold = 0.5) {
  axes(T0[4], T0[5], false); const dx = focus[1] - T0[1], dy = focus[2] - T0[2], dz = focus[3] - T0[3], has = side * hold - Math.max(Math.abs(upon(0, dx, dy, dz)), Math.abs(upon(3, dx, dy, dz)));
  box[3] = Math.min(box[3], has); return T0[0] === focus[0] && has < 0;
}

const tall = (far) => { const fov = lensOf(), size = fov > 0 ? undefined : boxOf(); return fov > 0 ? far * Math.tan(fov / 2) : Math.max((size?.x * canvas.height) / canvas.width, size?.y) / 2; };


function spans() {
  const z = plane.z, a = canvas.width / canvas.height, lens = lensOf() > 0, h = tall(1);
  const cp = Math.cos(eye.tilt), sp = Math.sin(eye.tilt), cy = Math.cos(eye.turn), sy = Math.sin(eye.turn), fx = -cp * sy, fz = -cp * cy, cr = Math.cos(eye.roll), sr = Math.sin(eye.roll);
  let most = 0;
  for (let k = 0; k < 4; k++) {
    
    const p = k & 1 ? h * a : -h * a, q = k & 2 ? h : -h, r = cr * p - sr * q, u = sr * p + cr * q, x = cy * r + sp * sy * u, y = cp * u, w = sp * cy * u - sy * r;
    const ox = lens ? eye.x : eye.x + x, oy = lens ? eye.y : eye.y + y, oz = lens ? eye.z : eye.z + w, dx = lens ? fx + x : fx, dy = lens ? sp + y : sp, dz = lens ? fz + w : fz;
    const t = (z - oz) / dz;
    if (!(lens ? t > 0 : Math.abs(t) < Infinity)) return SIDE[LEVELS - 1];
    most = Math.max(most, Math.hypot(ox + dx * t - focusPlace[1], oy + dy * t - focusPlace[2]));
  }
  return Math.min(2 * most, SIDE[LEVELS - 1]);
}
let twice = false, lead = 0, advanced = false, deferred = false, waiting = 0;


const by = new Float64Array(18 + 4 * EYES).fill(NaN), box = new Float64Array(7), rooms = new Float64Array(MOVES), eyed = new Float64Array(4 * (OVERS + EYES)).fill(NaN); let same = false, whole = false;
function held(i, v) { if (by[i] !== v) { by[i] = v; same = false; } }

const metBy = new Float64Array(4).fill(NaN); let walked = 0;
function roomy() { for (let k = 0; k < MOVES; k++) if (!(walked < rooms[k])) return false; return box[5] < box[4]; }


const lit = new Float32Array(8); let pitch = -1, yaw = 0, stirs = false, woke, drawer;;$run.rule=3; eye.lit = () => {const $r=$run.rule,$t=$run.thing;try{ $run.rule=2;if (woke !== undefined) woke = drawer.wake();;$run.rule=$r; }finally{$run.rule=$r;$run.thing=$t}};


plane.casters = [passes[0], { ran: false }];

{ made(); $run.rule=2;const ear = drawer = on("draw", () => {const $r=$run.rule,$t=$run.thing;try{
  if (woke === undefined) { woke = false; woken(plane, "flat"); woken(plane, "atlas"); woken(plane, "sunLevels", true); woken(plane, "movingLevels", true); woken(shone, "to"); woken(through, "of"); woken(dear, "benchmark"); woken(floored, "pixels"); for (const k in redo) woken(redo, k); }
  
  if (!suns[LEVELS]) { for (let k = 0; k <= LEVELS; k++) lies[k] = k; coming = fading = -1; if (!suns.length) made(); }
  
  let ended = false; for (const t of $goneAt($s8, "light/cascade")) {let $g0=$run.rule=$runs($run.thing=t);if (again(suns, t, sun1)) ended = true; else again(refinements, t, page1);;};$run.rule=$r;$run.thing=$t;
  if (ended && suns[lies[LEVELS]]) parks();
  for (const t of $goneAt($s9, "light/moving")) {let $g1=$run.rule=$runs($run.thing=t);again(moves, t, moving1);;};$run.rule=$r;$run.thing=$t;
  for (const t of $goneAt($s10, "light/over")) {let $g2=$run.rule=$runs($run.thing=t);again(tops, t, over1);;};$run.rule=$r;$run.thing=$t;
  if (mixed) sorted();
  const { space } = eye, flat = plane.flat, given = affords(), open = given === false ? OVERS : +(shone.to !== null), lone = seconds.length === 0, plain = !flat && through.of === null;
  for (const s of $changedAt($s11, 0, "light/sun", "rotation")) stirs = true;
  for (const s of $changedAt($s12, 0, "light/sun", "color")) stirs = true;
  for (const s of $goneAt($s13, "light/sun")) stirs = true;
  for (const s of $goneAt($s14, "rotation")) if (s.light?.sun !== undefined) stirs = true;
  for (const s of $goneAt($s15, "color")) if (s.light?.sun !== undefined) stirs = true;
  if (space !== 0) {$run.rule=2;levels(flat || given === true);;$run.rule=$r;}
  same = true;
  
  
  held(12, +given); held(0, space === 0 ? NaN : focusPlace[0]); held(9, open); held(17, seconds.length);
  for (let e = 0; e < seconds.length; e++) { const f = seconds[e].focus, o = 4 * (seconds[e].n + OVERS - 1); if (!(followed[3] === tops.length - OVERS && f[0] === eyed[o] && Math.hypot(f[1] - eyed[o + 1], f[2] - eyed[o + 2], f[3] - eyed[o + 3]) < box[4])) same = false; }
  $run.rule=2;return asked(space, flat, open, lone, plain);
}finally{$run.rule=$r;$run.thing=$t}});
  const woken = (o, k, slots = false, v = o[k]) => Object.defineProperty(o, k, { configurable: true, get: () => v, set: (x) => {const $r=$run.rule,$t=$run.thing;try{ if (v !== x) { v = x; if (slots) mixed = true; by[9] = NaN; $run.rule=2;ear.wake();;$run.rule=$r; } }finally{$run.rule=$r;$run.thing=$t}} });;$run.rule=3; }
function asked(space, flat, open, lone, plain) {const $r=$run.rule,$t=$run.thing;try{
  $run.rule=2;if (!same || !plain || stirs) {
  if (stirs) {
    let many = 0; pitch = -1; yaw = lit[4] = lit[5] = lit[6] = 0;
    for (const s of $havingAt($s16, "light/sun", "rotation")) { many++; pitch = s.rotation.x; yaw = s.rotation.y; linear(lit, 4, s.color, s.light.sun.intensity); lit[7] = s.light.sun.angle; }
    
    const cp = Math.cos(pitch); lit[0] = cp * Math.sin(yaw); lit[1] = -Math.sin(pitch); lit[2] = cp * Math.cos(yaw);
    if (many > 1 && !twice) Promise.reject(sentence("light-suns", new Error("light: one sun per world. only the last light/sun shines. for fill use light/lamp with at and castShadow:false")));
    twice = many > 1;
  }
  next.set(lit); next[3] = +flat; next[8] = +(by[12] === 0 && !flat); if (flat && flatWoke[0] === 0) { flatWoke[0] = 1; gpu.writeBuffer(flatWoke); $later("light/flats.js", () => import("./flats.js")); }
  if (through.of !== null) through.of(next);
  const is = Math.max(next[4], next[5], next[6]); const alike = !lands(lightNow, 0, 12, next); if (!alike) gpu.writeBuffer(lightNow, 0, 12);
  stirs = !alike || pitch !== by[4] || yaw !== by[5];
  { const was = Math.max(skyNow[4], skyNow[5], skyNow[6]);
    if (Math.abs(next[0] - skyNow[0]) + Math.abs(next[1] - skyNow[1]) + Math.abs(next[2] - skyNow[2]) > SKY_TURN || Math.abs(is - was) > 0.04 * Math.max(is, was) || (is === 0) !== (was === 0)) {
      const up = Math.min(Math.max((next[1] + 0.1) / 0.4, 0), 1); for (let k = 0; k < 7; k++) skyNow[k] = next[k]; skyNow[3] = up * up * (3 - 2 * up) * Math.min(is / 3, 1); gpu.writeBuffer(skyNow);
    } }
  if (space === 0) return;
  let wide = followed[2];
  if (flat) {
    
    wide = spans();
    const line = wide / FLAT_PX, step = wide / WALK, cx = focusPlace[1], cy = focusPlace[2];
    if (!(Math.hypot(cx - kept[0], cy - kept[1]) <= wide)) { kept[0] = cx; kept[1] = cy; }
    for (let k = 0, o = 0; k <= SKIES; k++, o += 4) {
      const long = is === 0 ? 0 : Math.hypot(next[0], next[1]), slant = (k - 1 - (SKIES - 1) / 2) * SLANT;
      const wx = k ? Math.sin(slant) : long < 0.05 ? 0 : next[0] / long, wy = k ? Math.cos(slant) : long < 0.05 ? 0 : next[1] / long;
      const across = Math.round(((cy - kept[1]) * wx - (cx - kept[0]) * wy) / line) * line, along = Math.round(((cx - kept[0]) * wx + (cy - kept[1]) * wy) / step) * step;
      far[o] = wx; far[o + 1] = wy; far[o + 2] = kept[0] + wx * along - wy * across; far[o + 3] = kept[1] + wy * along + wx * across;
    }
    if (lands(farNow, 0, far.length, far)) gpu.writeBuffer(ringNow, FARS, far.length);
  }
  const level = flat ? plane.z : followed[1];
  
  const eyes = flat || lone ? 0 : tops.length - OVERS;
  ROWS[0] = open; ROWS[1] = level; ROWS[2] = wide; ROWS[3] = eyes; if (lands(followed, 0, 4)) gpu.writeBuffer(ringNow, FOLLOWED, 4);
  foci.length = 0; for (let e = 0; e < seconds.length; e++) foci[seconds[e].n] = seconds[e].focus;
  for (let e = 0; e < seconds.length && !flat; e++) {
    suns[LEVELS] ??= sun1(LEVELS); while (suns.length <= LEVELS + 2 * seconds[e].n) { suns.push(sun1(suns.length)); moves.push(moving1(moves.length)); }
    while (tops.length < OVERS + seconds[e].n) tops.push(over1(tops.length));
  }
  held(4, pitch); held(5, yaw); held(6, !flat && is === 0 ? -1 : next[7]); held(7, +flat); held(8, flat ? plane.z : 0); held(10, suns.length - 1 + tops.length); held(11, moves.length); }
  for (let k = 0; k < 3; k++) ROWS[k] = flat ? eyesNow[k] : focusPlace[k + 1]; ROWS[3] = followed[3] === 0 ? 0 : space; if (lands(eyesNow, 0, 4)) gpu.writeBuffer(ringNow, 0, 4);
  const went = box[5] = Math.hypot(focusPlace[1] - by[1], focusPlace[2] - by[2], focusPlace[3] - by[3]), to = (flat ? null : eye.meets?.()) ?? focusPlace; walked = Math.hypot(to[1] - metBy[1], to[2] - metBy[2], to[3] - metBy[3]); if (walked !== walked) same = false;
  if (!(went < box[4] || (lone && box[4] >= 0))) same = false;
  if ((same && coming < 0 && !mixed && roomy()) || canvas.getContext === undefined) return plain && lone && !stirs && woke && "loop";
  
  
  const dark = !flat && (!by[12] || Math.max(next[4], next[5], next[6]) === 0), count = Math.max(LEVELS, suns.length - 1), all = count + tops.length;
  sunLaid(flat, dark, open, count, all); if (!(same && dark)) movingLaid(flat, dark, to);
  
  const block = MSIDE[FOOT] / FOOT_BLOCKS, on = (i) => Math.round(focusPlace[i] / block) * block; if (!(moves[FOOT].light.moving.omit >> FOOT & 1)) setAt(moves[FOOT].light.moving, flat || !by[12] ? NOWHERE : focusPlace[0], FOOT_DEEP, -DOWN, on(1), on(2), on(3)); box[5] = walked = 0;
  if (same && roomy()) return;
  rowsSaid(flat);;$run.rule=$r;
}finally{$run.rule=$r;$run.thing=$t}}


const yawBy = (d) => Math.abs(d) <= Math.PI ? d : d - 2 * Math.PI * Math.round(d / (2 * Math.PI));

function sunLaid(flat, dark, open, count, all) {
  by.set(focusPlace); box[4] = Infinity;
  const cp = Math.cos(pitch), turn = Math.abs(pitch - pitch0) + Math.abs(yawBy(yaw - yaw0) * cp); pitch0 = pitch; yaw0 = yaw; 
  if (fading >= 0 && (faded += turn / over) >= 1) parks();
  if (coming >= 0 && suns[lies[LEVELS]].light.cascade.wide !== sides[coming]) parks();
  if (coming >= 0 && --left !== 0) suns[lies[LEVELS]].light.cascade.frames = left;
  else if (coming >= 0) { const on = coming, was = lies[on]; lies[on] = lies[LEVELS]; lies[LEVELS] = was; suns[lies[on]].light.cascade.frames = 0; same = false; coming = -1; if (over > 0) { fading = on; faded = 0; } else parks(); }
  whole = !same;
  
  
  if (advanced) { same = false; advanced = false; }
  for (let n = 0, on, laid, from = lead, moved = false; n < all; box[4] = Math.min(box[4], by[18 + on] = laid ? 0 : box[3]), n++) {
    on = n < count ? (from + n) % count : n; const k = on - count; laid = false;
    
    
    const held = on < LEVELS ? !(waiting & (1 << on)) : k >= 0 && k < OVERS;
    if ((same || (!whole && held)) && (box[3] = by[18 + on] - box[5]) > 0) continue;
    box[3] = Infinity;
    if (k < 0) {
      const own = on < LEVELS, t = suns[own ? lies[on] : on + 1], c = t.light.cascade, focus = dark ? null : own ? focusPlace : flat ? null : second(1 + ((on - LEVELS) >> 1));
      if (c.omitted) continue;
      if (focus === null) { if (c.space !== NOWHERE) c.space = NOWHERE; if (own && (coming >= 0 || fading >= 0)) { parks(); box[4] = NaN; } continue; }
      
      takes(c, c.pitch, c.yaw); const was = c.deep;
      const wide = box[0] = across(on, LEVELS, sides), deep = box[1] = flat ? 1 : Math.max(DEEP, wide) + (redo[Math.min(on, LEVELS)] & 1) * AGAIN, other = Math.abs(was - deep) > AGAIN, up = box[2] = flat || on >= LEVELS - 2 ? deep / 2 : Math.min(DEEP / 2, Math.max(NEAR * wide, NARROW * (sides[1] / sides[0]) * wide / PX / next[7]) + (INSIDE + ALONG) * wide), reach = 2 * up < deep ? 2 * up : 0; box[6] = flat || on !== LEVELS - 1 ? 0 : AMID;
      const dy = yawBy(yaw - T0[7]), off = Math.hypot(T0[6] - pitch, dy * cp), aside = PX * up / wide, old = Math.max(OLD, Math.min(AGED, next[7] / 2 * aside)) / aside, share = (2 * old) / (LEVELS + 2), comes = Math.max(1, Math.min(COMES[Math.min(on, LEVELS - 1)], Math.floor(share / 2 / turn))), late = off + comes * turn > 2 * old, turned = flat ? T0[6] !== 0 || T0[7] !== 0 : off > old;
      if (flat) T0[4] = T0[5] = 0; else if (turned) { T0[4] = pitch; T0[5] = yaw; }
      const resized = own && !flat && was !== 0 && c.wide !== wide;
      const leapt = own && !flat && was !== 0 && past(focus, resized ? c.wide || wide : wide, resized ? HOLD : 0.5);
      deferred = false;
      const stands = own && !flat && by[12] && was !== 0 && T0[0] === focus[0] && !leapt, waits = stands && ((turned && !late) || resized);
      
      if (waits && !moved && coming < 0 && (suns[LEVELS] ??= sun1(LEVELS)) && !mixed) {
        const mix = turned ? Math.max(share / 2, share - comes * turn) : 0;
        if (turned) { const go = (old - mix) / off; T0[4] += (T0[4] - T0[6]) * go; T0[5] += dy * go; } else if (resized) { T0[4] = pitch; T0[5] = yaw; }
        if (!lays(focus, false, other || resized, fading < 0, false, SOON, 16, false, false)) { T0[4] = T0[6]; T0[5] = T0[7]; } else { const s = suns[lies[LEVELS]].light.cascade; s.level = on; s.frames = comes; puts(s); s.deep = deep; s.pitch = +T0[4]; s.yaw = +T0[5]; s.wide = wide; s.far = reach; coming = on; fading = -1; left = comes; over = mix; laid = true; }
      } else if (waits) { T0[4] = T0[6]; T0[5] = T0[7]; }
      if (!laid && (!resized || !stands) && (laid = lays(focus, flat, !stands && (other || leapt || resized), (turned && !waits) || other, moved, SLIDE, 16, true, false))) { puts(c); c.deep = deep; c.pitch = +T0[4]; c.yaw = +T0[5]; c.level = on; c.frames = 0; c.far = reach; if (own) { if (c.wide !== wide) { c.wide = wide; whole = true; } slid |= 1 << on; } if (fading === on || (coming === on && !waits)) parks(); }
      if (own) waiting = turned || resized || deferred ? waiting | (1 << on) : waiting & ~(1 << on);
      if (resized && !laid) box[3] = 0;
      if (!resized && was !== deep) { c.deep = deep; laid = true; if (own) slid |= 1 << on; }
    } else {
      const t = tops[k], o = t.light.over, focus = flat || !by[12] || k < open ? null : k < OVERS ? focusPlace : second(k - OVERS + 1);
      if (focus === null) { if (o.space !== NOWHERE) o.space = NOWHERE; eyed[4 * k] = NaN; continue; }
      for (let i = 0; i < 4; i++) eyed[4 * k + i] = focus[i];
      const deep = OVER + OVER_MORE + ((redo[k < OVERS ? k : LEVELS] >> 1) & 1) * AGAIN;
      box[0] = overWide(k); box[1] = OVER; box[2] = OVER / 2; box[6] = 0;
      takes(o, DOWN, 0);
      if ((laid = lays(focus, false, false, false, false, SLIDE, 16, true, true))) puts(o);
      if (o.deep !== deep) { o.deep = deep; laid = true; }
    }
    if (laid) { same = false; if (k < 0) { if (coming !== on) advanced = true; if (!moved) { moved = true; lead = on + 1; } } }
  }
}




function setAt(c, space, deep, pitch, x, y, z) {
  if (c.space !== space) c.space = space; if (space === NOWHERE) return;
  if (c.deep !== deep) { c.deep = deep; c.pitch = pitch; } if (c.x !== x) c.x = x; if (c.y !== y) c.y = y; if (c.z !== z) c.z = z;
}
function movingLaid(flat, dark, to) {
  for (let i = 0; i < 4; i++) metBy[i] = to[i];
  for (let level = 0; level < (same ? MOVES : moves.length); level++) {
    if (!whole && level < MOVES && (rooms[level] -= walked) > 0) continue;
    const t = moves[level], c = t.light.moving, own = level < MOVES, was = c.deep;
    if (level === FOOT || (c.omit >> level & 1)) continue;
    takes(c, c.pitch, c.yaw);
    const focus = dark ? null : own ? to : flat ? null : second(1 + ((level - ABOVE) >> 1));
    if (focus === null) { if (T0[0] !== NOWHERE) c.space = NOWHERE; rooms[level] = Infinity; continue; }
    const deep = flat ? 1 : level ? DEEP : MDEEP;
    
    const p = T0[4] = flat ? 0 : pitch, y = T0[5] = flat ? 0 : yaw;
    const wide = box[0] = own ? moveWide(level) : across(level, ABOVE, MSIDE); box[1] = deep; box[2] = own && !flat ? deep - (MINSIDE * moveWide(MOVES - 1) + (0.5 - MINSIDE + ALONG) * wide) : deep / 2; box[3] = Infinity; box[6] = 0;
    
    const widened = own && c.wide !== wide; if (widened) c.wide = wide;
    if (lays(focus, flat, was !== deep || widened, T0[6] !== Math.fround(p) || T0[7] !== Math.fround(y), false, MHOLD, 64, false, false)) { puts(c); c.deep = deep; c.pitch = p; c.yaw = y; box[3] = 0; }
    if (own) rooms[level] = box[3]; else box[4] = by[18] = Math.min(box[4], box[3]);
  }
}



let revision = -1;
const anchor = new Float64Array(LEVELS * 2);
function pageView(t, out) {
  const c = t.light.cascade;
  if (c.space === NOWHERE) return emptyView(t, out);
  directional(t, out);
  
  
  out.scissor.x = out.scissor.y = (c.px - c.crop) / 2;
  out.scissor.width = out.scissor.height = c.crop;
}


$run.rule=2;on("draw", () => {const $r=$run.rule,$t=$run.thing;try{
  const p = sunPool;
  const active = eye.space !== 0 && !plane.flat && passes[0].ran && Math.max(lightNow[4], lightNow[5], lightNow[6]) > 0;
  $run.rule=2;receivers.sun = active;
  if ((!active && !refinements.length) || (revision === receivers.version && !mixed && active === (p.px > 0))) return;
  revision = receivers.version;
  
  
  
  const moving = active ? receivers.px * Math.sqrt(receivers.limit) : 0;
  for (let k = 1; k <= 2; k++) {
    const c = moves[k]?.light?.moving;
    if (!c || (c.omit >> k & 1)) continue;
    const side = resolution(c.px, Math.max(PX, moving / k), 4096);
    if (c.px === side) continue;
    c.px = side;
    const o = LEFT - 5 + k;
    sunsNow[o] = 1 / side;
    gpu.writeBuffer(ringNow, SUNS + o, 1);
  }
  p.px = active ? receivers.px : 0; p.limit = active ? receivers.limit : 0;
  const { points, end } = receivers;
  if (active && receivers.space === eye.space) {
    let hi = -1;
    for (let k = 0; k < LEVELS; k++) {
      const c = suns[lies[k]].light.cascade, w = c.wide;
      if (!(w > 0 && c.space === eye.space)) continue;
      axes(c.pitch, c.yaw, false);
      const x = upon(0, c.x, c.y, c.z) / w, y = -upon(3, c.x, c.y, c.z) / w;
      anchor[2 * k] = x; anchor[2 * k + 1] = y;
      const lo = hi; hi = Math.max(lo, (INSIDE * w) ** 2);
      for (let j = 4; j < end; j += 4) {
        const pixel = points[j + 3];
        if (!(pixel > 0 && w > PX * pixel)) continue;
        const u = points[j], v = points[j + 1], z = points[j + 2];
        const far = (u - focusPlace[1]) ** 2 + (v - focusPlace[2]) ** 2 + (z - focusPlace[3]) ** 2;
        if (far <= lo || far >= ((INSIDE - BAND) * w) ** 2) continue;
        const a = upon(0, u, v, z) / w, b = -upon(3, u, v, z) / w;
        if (Math.abs(a - x) >= 0.5 || Math.abs(b - y) >= 0.5) continue;
        mark(p, k, a - Math.floor(a), b - Math.floor(b), w / pixel, PX);
      }
    }
  }
  const was = p.last;
  allocate(p);
  let levels = 0;
  for (let i = 0; i < Math.max(was, p.last); i++) {
    const key = p.keys[i];
    if (!key) {
      if (refinements[i] && refinements[i].light.cascade.space !== NOWHERE) refinements[i].light.cascade.space = NOWHERE;
      publish(p, i, -1); continue;
    }
    const k = imageOf(key), n = gridOf(key), root = suns[lies[k]].light.cascade, w = root.wide;
    const t = refinements[i] ??= page1(), c = t.light.cascade;
    axes(root.pitch, root.yaw, false);
    const x = (column(key, n) + 0.5) / n, y = (line(key, n) + 0.5) / n;
    const u = (x + Math.round(anchor[2 * k] - x)) * w;
    const v = -(y + Math.round(anchor[2 * k + 1] - y)) * w;
    
    
    const z = upon(6, root.x, root.y, root.z);
    const old = upon(6, c.x, c.y, c.z);
    if (c.space !== root.space || c.pitch !== root.pitch || c.yaw !== root.yaw || Math.abs(old - z) > root.deep / 65535 ||
        Math.abs(upon(0, c.x, c.y, c.z) - u) > w / (2 * n * p.px) || Math.abs(upon(3, c.x, c.y, c.z) - v) > w / (2 * n * p.px)) {
      for (let a = 0; a < 3; a++) T0[1 + a] = u * AXES[a] + v * AXES[3 + a] + z * AXES[6 + a];
      T0[0] = root.space; puts(c); c.pitch = root.pitch; c.yaw = root.yaw;
    }
    
    const size = n * (p.px - 2 * GUARD);
    if (c.crop !== p.px) c.crop = p.px;
    if (c.px !== size) c.px = size;
    if (c.deep !== root.deep) c.deep = root.deep;
    if (c.wide !== w) c.wide = w;
    if (c.far !== root.far) c.far = root.far;
    if (c.level !== k) c.level = k;
    const slot = indices.get(t);
    if (slot === undefined) { publish(p, i, -1); eye.lit?.(); continue; }
    const dx = c.x - root.x, dy = c.y - root.y, dz = c.z - root.z;
    levels |= 1 << k;
    publish(p, i, slot, 0.5 + upon(0, dx, dy, dz) / w, 0.5 - upon(3, dx, dy, dz) / w);
  }
  for (let k = 0; k < LEVELS; k++) phase(p, k, levels >> k & 1 ? tile(lies[k]) : -1, anchor[2*k] - 0.5, anchor[2*k+1] - 0.5);
  const words = directory(p);
  if (words) gpu.writeBuffer(p.table, 0, words);;$run.rule=$r;
}finally{$run.rule=$r;$run.thing=$t}});
function rowsSaid(flat) {
  rowLo = HERS; rowHi = 0; const changed = whole || box[4] !== box[4] ? -1 : slid; slid = 0;
  if (changed) revision = -1;
  for (let k = 0; k < MOVES; k++) if (whole || !(rooms[k] > 0)) rowed(sunsNow, 12 * (LEVELS + k), moveWide(k), k, moves[k].light.moving);
  for (let k = 0; k < LEVELS; k++) if (changed & (1 << k)) { const c = suns[lies[k]].light.cascade, wide = c.wide || sides[k]; rowed(sunsNow, 12 * k, wide, tile(lies[k]), c); { const o = 12 * (LEVELS + MOVES) + k; if (sunsNow[o] !== Math.fround(wide)) { sunsNow[o] = wide; markRows(o, 1); } } }
  firstAt();
  
  
  
  const mix = fading < 0 ? 0 : Math.fround(fading + 1 + 0.5 * faded);
  if (sunsNow[LEFT - 1] !== mix) { sunsNow[LEFT - 1] = mix; markRows(LEFT - 1, 1); }
  if (fading >= 0) { const c = suns[lies[LEVELS]].light.cascade; rowed(sunsNow, LEFT, c.wide || sides[fading], tile(lies[LEVELS]), c); }
  if (rowHi) gpu.writeBuffer(ringNow, SUNS + rowLo, rowHi - rowLo);
  rowLo = eyesSuns.length; rowHi = 0;
  const most = seconds.length === 0 || flat ? 0 : Math.min(EYES, (suns.length - LEVELS - 1) >> 1);
  for (let j = 0, o = 0; j < 2 * most && !same; j++, o += j & 1 ? 12 : 36) { const s = LEVELS + 1 + j, m = ABOVE + j; rowed(eyesSuns, o, SIDE2[j & 1], tile(s), suns[s].light.cascade); rowed(eyesSuns, o + 24, SIDE2[j & 1], m, moves[m].light.moving); }
  if (rowHi) gpu.writeBuffer(eyesSuns, rowLo, rowHi - rowLo);
  let shifted = false;
  for (let k = 0; k < OVERS && !same; k++) { const t = tops[k], o = t.light.over; ROWS[0] = o.x; ROWS[1] = o.y + OVER_MORE / 2; ROWS[2] = o.z; ROWS[3] = o.deep; shifted = lands(topsNow, 4 * k, 4) || shifted; }
  if (shifted) gpu.writeBuffer(ringNow, TOPS, 4 * OVERS);
}

const FACE = "at: vec3f, normal: vec3f";

const GATHERS = (1 / 512 - 0.5).toFixed(8);

const exact = (x) => (Number.isInteger(x) ? x.toFixed(1) : String(x)), SHY = 0.03;

const sideText = (name, n, own, px, px2) => `fn ${name}Side(k: u32) -> f32 { if (!isEye) { return select(${own(`min(k, ${n - 1}u)`)}, select(${SIDE2[0]}.0, ${SIDE2[1]}.0, (k & 1u) > 0u), k >= ${n}u); } return ${own("k")}; }
fn ${name}Share_(k: u32) -> f32 { if (!isEye) { return select(${px}, ${exact(1 / px2)}, k >= ${n}u); } return ${px}; }
fn ${name}Texel(k: u32) -> f32 { return ${name}Side(k) * ${name}Share_(k); }
`;













const AT = [..."fghi"].flatMap((v) => [..."xyzw"].map((c) => v + "." + c)), four = (n) => (n > 4 ? `mat${n / 4}x4f` : "vec4f"), reads = (of, w, n) => AT.slice(0, n).map((p, i) => `let ${of[0]}${i} = ${of}InRead(${w}, ${p}); `).join(""), read = (c, n) => `${four(n)}(${AT.slice(0, n).map((p, i) => c + i)})`;
const LAID = "let a = sunLine_(o); let b = sunLine_(o + 1u); let c = sunLine_(o + 2u); let d = at - vec3f(a.w, b.w, c.w);", laid = (v) => `vec3f(dot(a.xz, ${v}.xz) - b.y * ${v}.y, dot(b.xyz, ${v}), dot(c.xyz, ${v}))`;
const inText = (of, tex, row, leaves, n, shy, deep, name = `${of}In`) => `var<private> ${name}View_: vec2f; var<private> ${name}Walk_: array<mat3x2f, ${n}>; var<private> ${name}Now_: mat3x2f;
fn ${name}(at: vec3f, k: u32) -> vec4f {
  let o = ${row}(k); ${LAID}
  let t = 0.5 + ${laid("d")}; let view = ${tex}_camera[u32(a.y)].viewport; ${name}View_ = view.zw;
  ${leaves ? "sunUV_ = t.xy; sunSlot_ = u32(a.y);" : ""}
  return vec4f(view.xy + t.xy * view.zw, min(t.z, 1.0), select(0.5 - max(abs(t.x - 0.5), abs(t.y - 0.5)), 0.0, t.z <= 0.0));
}
fn ${name}Walk(at: vec3f, way: vec2f) { for (var k = 0u; k < ${n}u; k++) {
  // (a way along a side meets it nowhere near)
  let o = ${row}(k); ${LAID} let t = 0.5 + ${laid("d")}.xy; let m = ${laid("vec3f(way, 0.0)")}.xy; let i = 1.0 / select(m, vec2f(1e-9), abs(m) < vec2f(1e-9)); let on = (0.5 - t) * i; let off = abs(0.496 * i); let l = on - off; let h = on + off; let view = ${tex}_camera[u32(a.y)].viewport;
  ${name}Walk_[k] = mat3x2f(view.xy + t * view.zw, m * view.zw, vec2f(max(l.x, l.y), min(h.x, h.y)));
} }
fn ${name}Read(w: mat3x2f, far: f32) -> f32 { return textureSampleCompareLevel(${tex}, shadowSampler, w[0] + w[1] * far, 0.9995); }
fn ${name}Holds(far: f32, end: f32) -> bool {
  var w = ${name}Now_;
  if (far < w[2].x || far >= w[2].y) {
    var to = 1e30; w[1] = vec2f(0.0);
    for (var k = 0u; k < ${n}u; k++) { let s = ${name}Walk_[k]; if (far < s[2].x) { to = min(to, s[2].x); } else if (far < s[2].y) { w = s; to = min(to, s[2].y); break; } }
    w[2] = vec2f(far, to); ${name}Now_ = w;
  }
  return (end < w[2].y) & (dot(w[1], w[1]) != 0.0);
}
fn ${name}Open(far: f32) -> f32 { if (${name}Holds(far, far)) { return ${name}Read(${name}Now_, far); } return 1.0; }
${[4, 8].map((n) => `fn ${name}Opens${n}(f: vec4f${n > 4 ? ", g: vec4f" : ""}) -> ${four(n)} { if (${name}Holds(f.x, ${AT[n - 1]})) { let w = ${name}Now_; ${reads(of, "w", n)}return ${read(of[0], n)}; } return ${four(n)}(${AT.slice(0, n).map((p) => `${name}Open(${p})`)}); }`).join("\n")}
fn ${name}Aside(k: u32, way: vec3f) -> vec2f { let o = ${row}(k); let a = sunLine_(o); let b = sunLine_(o + 1u); return vec2f(dot(a.xz, way.xz) - b.y * way.y, dot(b.xyz, way)); }
fn ${name}Rise(k: u32, side: f32, normal: vec3f) -> vec2f { return ${name}Aside(k, normal) * (-side * side / (max(dot(normal, lightNow.toSun), 0.05) * ${deep})); }
fn ${name}Gaps(nigh: vec4f, t: vec2f, k: u32, rise: vec2f, lean: vec2f${leaves ? ", share: f32" : ""}) -> vec4f {
  let r = rise * ${leaves ? "share" : "movingShare_(k)"}; let up = dot(rise, lean) - dot(r, t); return (nigh - max(vec4f(r.y, r.x + r.y, r.x, 0.0) + up, vec4f(0.0))) * ${deep} - ${shy};
}
fn ${name}Disc(${FACE}, k: u32, side: f32, reach: f32, gap: f32, past: f32${leaves ? ", fine: bool" : ""}) -> f32 {
  let n = clamp(dot(normal, lightNow.toSun), 0.05, 1.0); let lift = (0.6 + 1.6 * (1.0 - n)) / n * side * ${of}Share_(k); let face = clamp(0.5 * gap - sqrt(1.0 - n * n) / n * reach, 0.0, lift); let before = max(face, past);
  ${leaves ? "let left = sunLeft_(k); var all = 0.0; for (var q = 0u; q <= u32(left > 0.0); q++) { sunOld_ = q == 1u; " : "var all = 1.0; {"} let p = ${name}(at + normal * ((lift - face) * n), k); var sum = 1.0; if (p.w > 0.0) {
    let d = reach / side; let lean = ${name}Aside(k, lightNow.toSun) * gap; let rise = ${name}Rise(k, side, normal);
    var center = p.xy + ${name}View_ * lean; var scale = ${name}View_;
    ${leaves ? `if fine { let page = sunPage_(sunUV_ + lean, sunSlot_, d);
    if page.w > 0.0 { center = page.xy; scale = 1.0 / (page.z * vec2f(textureDimensions(sunDepth))); } }` : ""}
    let q = mat3x2f(center, scale * d, rise * d); let e = vec3f(p.z - (${shy} + before) / ${deep}, dot(rise, lean), max(0.5 * gap - before, 0.0) / ${deep});
    sum = solarDisc_(${tex}, q, e, gap / ${deep});
  } ${leaves ? "all += sum * select(1.0 - left, left, sunOld_); } sunOld_ = false;" : "all = sum; }"}
  return all;
}
fn ${name}Reads(at: vec3f, k: u32) -> vec2f {
  let p = ${name}(at, k); if (p.w <= 0.01) { return vec2f(0.0); }
  let bias = (0.05 + 2.0 * ${of}Texel(k)) / ${deep};
  return vec2f(1.0, ${leaves ? "sunCompare_(p, bias)" : `textureSampleCompareLevel(${tex}, shadowSampler, p.xy, p.z - bias)`});
}
`;



const PER = OVER_PX / BLOCK_PX, REACH = (2 / BLOCK_PX).toFixed(7);
const overText = (name, moves) => `${squareText(`${name}Tops`, moves)}fn ${name}(p: Pixel) -> vec4f {
  let k = p.px.x / ${BLOCK_PX}u; let q = vec2u(p.px.x % ${BLOCK_PX}u, p.px.y);
  // (no load here: an Adreno 6xx reads nothing by one behind a road that samples)
  if (k >= ${OVERS}u) {
  ${WIDES.map(([reach, px, n], k) => {
    const on = `if (p.px.x >= ${wideX(k)}u && p.px.x < ${wideX(k + 1)}u && p.px.y < ${px}u)`, tile = `vec2u(p.px.x - ${wideX(k)}u, p.px.y)`;
    return moves ? `${on} { return ${partsText(k, tile)}; }` : `${on} { var sum = vec2f(0.0); for (var i = 0u; i < ${n * n}u; i += 4u) { sum += ${name}Tops(${OVERS - 1}u, (vec2f(${tile}) + 0.5) * ${(1 / px).toFixed(7)}, ${(reach / SQUARE).toFixed(7)}, ${n}.0, f32(i)); } return vec4f(sum / ${4 * n * n}.0, 0.0, 1.0); }`;
  }).join("\n  ")}
  return vec4f(0.0); }
  ${moves ? `if (overRests_(k, max(${PER}u * q, vec2u(${3 * PER / 2}u)) - ${3 * PER / 2}u, ${PER}u * q + ${2 * PER}u)) { return textureSampleLevel(overStood, nearestSampler, (vec2f(p.px) + 0.5) * vec2f(${1 / FLAT_PX}, ${1 / BLOCK_PX}), 0.0); }
  ` : ""}let t = (vec2f(q) + 0.5) * ${(1 / BLOCK_PX).toFixed(7)}; let own = ${name}TopsOne(k, t); let sum = ${name}Tops(k, t, ${REACH}, 3.0, 0.0) + ${name}Tops(k, t, ${REACH}, 3.0, 5.0) + vec2f(dot(own, vec4f(1.0)), dot(own, own));
  return vec4f(sum / 36.0, most4_(own), ${moves ? "2.0" : "1.0"});
}
`;


const otherDirect = `!isEye && !isMainCamera && lightRow(${FOLLOWED / 4}u).x >= ${OVERS}.0`;
const skyCorners = (depth) => ["+ d", "- d", "+ vec2f(d.x, -d.y)", "+ vec2f(-d.x, d.y)"].map(off =>
  `textureSampleCompareLevel(${depth}, shadowSampler, on ${off}, z)`).join(" + ");
const skyText = (name, told, adds = "", ends = "") => `fn ${name}(at: vec3f) -> f32 {
  if (lightNow.flat > 0.5) { return flatSky(at.xy); }
  if (!isEye) { if (lightNow.roofed > 0.5) { return 1.0; } let e = eyeAt(at); if (e != 0u) { return skySecond(at, e); } }
  let far = distance(at, followedAt()); var sum = 0.0; var had = 0.0; var shut = 0.0; var ups = 0.0; var moves = false;
  if (far >= ${(INSIDE * OVER_SIDE[OVERS - 1]).toFixed(1)}) { return 1.0; }
  for (var k = u32(ringNow[${FOLLOWED / 4}].x); k < ${OVERS}u; k++) {
    if (!(had < 1.0)) { break; }
    // (a picture the place lies past is left before the place is laid in it)
    let side = overSide[k]; if (far >= ${INSIDE} * side) { continue; }
    let p = overIn_(at, k); let t = p.xy;
    let edge = min(min(min(t.x, t.y), min(1.0 - t.x, 1.0 - t.y)), ${INSIDE} - far / side);
    // (A PLACE UNDER A PICTURE'S DEPTH IS UNDER THE TOPS THE PICTURE HOLDS OVER IT: overAt holds its depth to the picture's last.
    // Said open, as a place past the picture's sides is, every way of the light that comes round that left its box downward
    // through no surface brought the whole sky: the room behind a wall and under a floor was lit from below)
    if (edge <= 0.0 || p.z <= 0.0) { continue; }
    let on = vec2f((f32(k) + clamp(t.x, ${(0.5 / BLOCK_PX).toFixed(5)}, ${(1 - 0.5 / BLOCK_PX).toFixed(5)})) * ${BLOCK_PX / FLAT_PX}, t.y); let r = overs_(on, true);
    // (not filled yet: an open sky)
    var open = 1.0; var up = 0.0; ${told}
    let part = clamp(edge / ${FADE}, 0.0, 1.0) * (1.0 - had); let lost = (1.0 - open) * part; sum += lost; had += part; ${adds}
  }
  ${ends}
  return 1.0 - sum;
}
`;

const walk = (over) => { const name = over ? "mirrorOver" : "mirrorMet", size = over ? "vec2f(textureDimensions(depth))" : "seenSize_()", at = (p) => (over ? `mirrorOverAt(${p}, size)` : `seenNigh(${p}, size)`); return `fn ${name}Half(h: vec3f, o: vec2f, along: vec2f, e: vec3f, size: vec2f) -> vec3f { let mid = (h.x + h.y) * 0.5; let m = ${at("o + along * mid")}; return select(vec3f(mid, h.yz), vec3f(h.x, mid, m), m > e.x - e.y * mid && m < e.z); }
fn ${name}(at: vec3f, normal: vec3f, way: vec3f, rough: f32, fine: f32, dots: f32, count: i32) -> vec4f {
  // (NO OTHER CAMERA WALKS THE PICTURE: the walk is in no program of a pass that says one)
  if (isEye) {
  let s = ${over ? "seenBy" : "seenKept_"}(); let d = at - s.at; let z = dot(d, s.forward); let ahead = dot(way, s.forward);
  if (fine <= 0.0 || lightNow.flat > 0.5 || mainCamera.fov == 0.0 || ahead <= 0.0 || z <= 0.0) { return vec4f(0.0); }
  let size = ${size}; let unit = ${over ? "mainCamera.deep_" : "1.0"}; let across = vec2f(dot(d, s.right), dot(d, s.up)); let goes = vec2f(dot(way, s.right), dot(way, s.up));
  let from = (s.middle + s.reach * across / z) * size; var along = (s.middle + s.reach * (across + goes) / (z + ahead)) * size - from; let long = length(along); if (long < 0.001) { return vec4f(0.0); }
  along /= long; let invZ = 1.0 / z; let nigh = unit * invZ; let less = unit * ahead / (z * (z + ahead) * long); let leans = select(along, vec2f(0.00001), abs(along) < vec2f(0.00001)); let room = select(-from, size - from, leans > vec2f(0.0)) / leans;
  let ends = min(nigh / less, ${over ? "room.y" : "min(room.x, room.y)"}) - 0.01; if (ends <= 0.0) { return vec4f(0.0); } let px = vec2u(from * 4.0) & vec2u(3u); let starts = dots * f32(((px.x * 4u + px.y) * 7u) & 15u) / 16.0;
  // (plane height dot(s.at + seenWay(uv, s) * deep - at, normal) is affine in out: p0 * (1 - deep * invZ) + deep * n1 * out, keeping Seen out of registers across the march)
  let p0 = -dot(d, normal); let n1 = dot(s.right, normal) * (along.x / (size.x * s.reach.x)) + dot(s.up, normal) * (along.y / (size.y * s.reach.y)); let reachY = abs(s.reach.y);
  // (THE WAY GOES FROM THE EYE: what stands nearer than where it begins, a lantern over the near water before a place far out, is met by none of it, however deep it may be. A two hundredth of that, two texels of a picture 400 high, and a tenth of a meter are the picture's own doubt)
  let most = nigh * (1.005 + 0.1 / z);
  let steps = min(count, max(i32(ceil(ends)), 1));
  let each = 1.0 / f32(steps); var i = steps; var top = vec2f(0.0); var last = vec2f(0.0); var hitStands = 0.0;
  // (a loop that ends at a number is counted once, and one whose end a compiler is not told twice more at every turn)
  for (var g = 0; g < ${MOST / 4}; g++) {
    if (4 * g >= steps) { break; }
    let part = (vec4f(1.0, 2.0, 3.0, 4.0) + f32(4 * g) - starts) * each; let out = ends * part * part; let what = vec4f(${[..."xyzw"].map((k) => at(`from + along * out.${k}`)).join(", ")}); let asked = part < vec4f(1.0 + 0.5 * each); let is = (what > nigh - less * out) & asked;
    let seen = asked & !(is | vec4<bool>(false, is.x, is.x | is.y, is.x | is.y | is.z));
    ${[..."xyzw"].map((k) => `if (seen.${k}) { last = vec2f(out.${k}, what.${k}); if (what.${k} > 0.0) { top = last; } }`).join(" ")}
    if (any(is)) { i = 4 * g + select(select(select(3, 2, is.z), 1, is.y), 0, is.x); hitStands = select(select(select(what.w, what.z, is.z), what.y, is.y), what.x, is.x); break; }
  }
  let by = max(f32(i) - starts, 0.0) * each; var was = ends * by * by; var clear = was; var past = most; var hit = false; var lies = vec4f(0.0); var firstHit = true;
  for (; i < steps; i++) {
    let part = (f32(i) + 1.0 - starts) * each; let out = ends * part * part; var stands = hitStands; if (!firstHit) { stands = ${at("from + along * out")}; } firstHit = false;
    last = vec2f(out, stands); if (stands <= nigh - less * out) { clear = out; past = most; if (stands > 0.0) { top = last; } } else if (stands < past) {
      var h = vec3f(was, out, stands); let e = vec3f(nigh, less, past); ${`h = ${name}Half(h, from, along, e, size); `.repeat(over ? 6 : 4)}let near = h.x; let far = h.y; let met = h.z;
      let first = nigh - less * near; let deep = unit / met; let gone = (nigh - met) / less; let hitOut = select(clamp(gone, near, far), far, gone < near); let spot = from + along * hitOut;
      // (a way that comes to the thing behind its face is laid at the thing's first pixel)
      // (how far behind the thing's face the way comes to it, past what the way gains of depth since it was last seen before all that stands: some meters a texel, low over a water. A THING IS AS DEEP AS IT IS LONG ALONG THE WAY: one that
      // ends sooner, an oar, is gone by, and neither it nor what lies within a tenth of it is asked again till the way is seen before all that stands. Within a texel's width of its face, which is all the picture tells, the way is at the face.
      // Seen a step ago, the way was seen at near too: held to the whole step, a thin bar was met by every step that fell on it, a ladder of bars down a wet street)
      let grain = deep / (reachY * size.y); let behind = unit / first - deep - 2.0 * unit * (far - select(clear, near, clear == was) + 1.0) * less / (first * first);
      if (behind > grain && ${at("from + along * min(far + behind / grain, ends)")} < 0.9 * met) { past = 0.9 * met; }
      // (what lies under the face's plane is not mirrored; of a face the picture itself shows, what it cannot tell from that: 6 cm and a texel's reach there)
      // (WHAT IS MET IS SHOWN BEHIND THE WALK, which ends there: a D3D compiler works longest over what a loop holds. lies: its pixel, what stands there, the pixels past it its own picture is read at)
      else if (p0 * (1.0 - deep * invZ) + deep * n1 * hitOut > ${over ? "-0.5 * grain" : "grain + 0.06"}) { hit = true; lies = vec4f(spot, met, select(0.0, ${over ? "3.0" : "1.5"}, gone < near)); break; }
    }
    was = out;
  }
  // (NO STEP LEAPS OVER A TOP. The steps grow, and the last is a sixth of the way: a hill whose top stood between two of them was met by none, and the sky lay on the water from there on, in a line as level as the steps are. So where nothing was met, what was seen last behind the way (top) is asked again where the way comes as far as that: there it is met, or the way is over it, or what stands there is farther and is asked in its turn.
  // WHERE THE WAY IS LOST before it comes so far, as it goes over the glass's top or behind what is nearer than where it began, what was seen last goes on, the less surely the farther the way has yet to go; and where a thing hides the way's whole end, its last tenths too (a wire hides one point of it), the water at that thing's foot mirrors the thing. One that leaves by a side goes on up along that side. The sky there was a block beside the dark of a near hill and a band down each side of the glass, that moved as the eye did)
  var share = 1.0;
  if (!hit) {
    share = 0.0; var w = top;
    for (var k = 0; k < 3; k++) {
      if (w.y <= 0.0) { break; } let out = (nigh - w.y) / less; let on = out < ends; let stands = select(last.y, ${at("from + along * min(out, ends)")}, on);
      if (stands <= 0.0) { break; } if (!on || stands >= most) { share = w.y / (nigh - less * w.x); break; }
      // (what is nearer there, a wire before a hill, hides the hill and is not met)
      let met = stands > 0.98 * w.y; if (stands < 1.05 * w.y) { w = vec2f(out, stands); } if (met) { share = 1.0; break; }
    }
    if (last.y >= most && ${at("from + along * last.x * 0.85")} >= most) { let hides = smoothstep(0.5, 0.9, nigh / last.y); if (hides > share) { share = hides; w = last; } }
    if (share > 0.0) { let deep = unit / w.y; hit = p0 * (1.0 - deep * invZ) + deep * n1 * w.x > ${over ? "-0.5 * deep / (reachY * size.y)" : "deep / (reachY * size.y) + 0.06"}; lies = vec4f(from + along * w.x, w.y, 0.0); }
  }
  if (hit) {
        let spot = lies.xy; let met = lies.z; let uv = spot / size;
${over ? `        let ss = seenSize_(); let k = seenKept_(); let b = seenBy(); let to = b.at + seenWay(uv, b) * (unit / met) - k.at; let q = dot(to, k.forward); let mine = (k.middle + k.reach * vec2f(dot(to, k.right), dot(to, k.up)) / q) * ss;
        let inner = spot + along * lies.w; let own3 = scene(inner / size).rgb;
        // (WHAT LIES OVER WHAT STANDS THERE AND WRITES NO DEPTH, a glow before the eye, is in the picture, and not in the frame's own, which a water reads ahead of it: where the picture is brighter by an eighth than all it is spread over is in the frame's own, it is not what stands there, and the frame's own is read)
        let spread = rough * reachY; var soft = seenSoft_(mine, along, spread * ss.y); let lit = dot(soft.rgb, vec3f(4.0)); var most3 = dot(own3, vec3f(1.0));
        if (lit > 4.5 * most3) {
          for (var j = 0; j < 4; j++) { most3 = max(most3, dot(scene((inner + along * (spread * size.y * 0.35 * f32(j)) + vec2f(12.0 * f32((j & 1) * 2 - 1), 0.0)) / size).rgb, vec3f(1.0))); }
          soft = vec4f(mix(soft.rgb, own3, saturate(lit / max(most3, 0.000001) - 4.5)), soft.a);
        }${seenOwn}
        return vec4f(soft.rgb, soft.a * share * fine);` : `        // (before the sky a texel's edge is no stair: it goes over the texel's half)
        let held = clamp(spot, vec2f(0.5), size - 0.5); let g = textureGather(3, seenSmall, linearSampler, held / size); let f = fract(held - 0.5);
        let open = dot(select(vec4f(0.0), fours_(f), g <= vec4f(0.0)), vec4f(1.0));
        let soft = seenSoft_(spot + along * lies.w, vec2f(0.0), rough * reachY * size.y);
        return vec4f(soft.rgb, soft.a * saturate(1.0 - 2.0 * open) * share * fine * clamp(min(min(uv.x, uv.y), min(1.0 - uv.x, 1.0 - uv.y)) / 0.05, 0.0, 1.0));`}
  }${over ? ` else if (airSeen_()) { let air = mirrorAir_(at, way, rough); return vec4f(air.rgb, air.a * fine); }` : ""}
  }
  return vec4f(0.0);
}`; };
const seenOwn = `
        // (what stands in this frame's depth and not in the picture's meters is read in this frame's own picture, whole)
        let aside = q <= 0.0 || any(mine != clamp(mine, vec2f(0.0), ss)); if (aside || q * seenNigh(mine, ss) < 0.85) {
        let g4 = textureGather(3, seenSmall, linearSampler, clamp(mine, vec2f(0.5), ss - 0.5) / ss); let n4 = max(g4, vec4f(0.0));
        if (aside || q * most4_(n4) < 0.85) {
          // (0.85: a seventh nearer than the kept picture shows there is what stands in none of it. A thing is broad where what lies three pixels off it each way stands within a tenth of its meters: what is thinner, a pine's tip, is in the picture's share, and a rim of one is no thing)
          var broad = 0.0;
          for (var j = 0; j < 4; j++) { let s_ = f32((j & 1) * 2 - 1); let h_ = f32(j >> 1u); let m = mirrorOverAt(inner + 3.0 * s_ * vec2f(h_, 1.0 - h_), size); broad += select(0.0, 0.25, abs(m - met) < 0.1 * met); }
          let own = saturate(broad * 2.0 - 1.0); soft = vec4f(mix(soft.rgb * soft.a, own3, own) / max(mix(soft.a, 1.0, own), 0.0001), mix(soft.a, 1.0, own));
        }
        }`;

const GIVEN = "irradiance_said || lamp_said";
const roundText = `let r = irradiance(overFoot_(at, normal), select(normal, way, more)); if (more) { along = vec4f(r.rgb, 1.0); } else { kept = r; if (roundSent__said) { along = roundSent_; } }
  // (ONE ASKING; more: its second turn, the mirror's way. What is spread 0.36 of a radian or more is sent the face's own round: one so rough sends a twentieth on)
  if (isEye) { if (mirrorRound__asked) { if (kept.a < 1.0) { if (rough > 0.6 || along.a > 0.0) { round = select(along, kept, rough > 0.6).rgb * (1.0 - kept.a); } else { more = true; } } } }`;;$run.rule=3;
export const shader = `
struct LightNow { toSun: vec3f, flat: f32, sun: vec3f, sunAngle: f32, roofed: f32 }
var<uniform> lightNow: LightNow;
var<uniform> ringNow: array<vec4f, ${WORDS / 4}>;
var<uniform> skySH: array<vec4f, 4>;
fn most4_(v: vec4f) -> f32 { return max(max(v.x, v.y), max(v.z, v.w)); }
fn lightBox(l: i32) -> vec4f { return ringNow[${BOXES / 4} + l]; }
fn lightRow(i: u32) -> vec4f { return ringNow[i]; }
var<storage, read> eyesSuns: array<vec4f>;
fn lightFlat() -> bool { return lightNow.flat > 0.5; }
${sideText("sun", LEVELS, (k) => `rowSide_(${k})`, exact(1 / PX), PX2)}${sideText("moving", ABOVE, (k) => `rowSide_(max(${k}, 1u) - 1u) * select(0.5, 0.125, ${k} == 0u)`, `moverScale_(k)`, MPX2)}
fn moverScale_(k: u32) -> f32 {
  let s = ringNow[${(SUNS + LEFT) / 4 - 1}u].xy;
  let inner = select(s.x, s.y, k == 2u);
  return select(${exact(1 / PX)}, inner, (k == 1u || k == 2u) && inner > 0.0);
}
fn sunDirection() -> vec3f { return lightNow.toSun; }
fn sunColor() -> vec3f { return lightNow.sun; }
fn sunIs_() -> bool { return lightNow.sun.x + lightNow.sun.y + lightNow.sun.z > 0.0; }

// THE PICTURES FROM ABOVE, SMOOTHED. overBlock: of the six by six depths round a texel's place, of what stands or what moves, whichever is higher, the mean of their tops, in eighths of a meter down from the picture's middle, and of their squares; and in a level's tile the lowest of the two by two in their middle.
// (a picture's depth as the number kept of it: eighths of a meter down from the followed height, held to OVER / 2 under it. A
// picture begins OVER_MORE nearer the sky, as far over that height as the sun's own pictures see: a roof the sun's shadow knows
// stands in it at its own height. Held to OVER / 2 over the followed height too, a dish 100 m up shut the sky of its arm to that height and of none of it above: a ruler's edge that went as the person went)
// overIn_: a place in one of them, its uv and depth, by its row of ringNow (topsNow: where its middle stands, and how deep it sees): by its camera's row it was seven loads
fn overIn_(at: vec3f, k: u32) -> vec3f { let o = ringNow[${TOPS / 4}u + k]; return 0.5 + vec3f((at.xz - o.xz) / overSide[k], (o.y - at.y) / o.w); }
fn overAt(z: f32) -> f32 { return clamp(z * ${OVER + OVER_MORE}.0 - ${OVER_MORE + OVER / 2}.0, -${OVER_MORE + OVER / 2}.0, ${OVER / 2}.0) * 0.125; }
${restsText}${overText("overBlocks", true)}${overText("overStands", false)}const overSide = array<f32, ${OVERS}>(${OVER_SIDE.map((s) => s.toFixed(1)).join(", ")});
// A SECOND EYE'S: of five places, the place and four TAPS texels round it, the share nothing stands over by more than a texel's
// rise on a slope of SLOPES. Past its picture: open.
fn skySecond(at: vec3f, e: u32) -> f32 {
  if (e == NOEYE_) { return 1.0; }
  let k = ${OVERS - 1}u + e; let p = project(at, overDepth_camera[k]); let view = overDepth_camera[k].viewport; let t = p.xy; let on = view.xy + t * view.zw;
  if (min(min(t.x, t.y), min(1.0 - t.x, 1.0 - t.y)) <= ${((TAPS + 2) / OVER_PX).toFixed(4)} || p.z <= 0.0 || p.z >= 1.0) { return 1.0; }
  let z = p.z - ${(SLOPES * OVER_SIDE2 / OVER_PX / (OVER + OVER_MORE)).toFixed(6)}; let d = view.zw * ${(TAPS / OVER_PX).toFixed(5)};
  return 0.2 * (textureSampleCompareLevel(overDepth, shadowSampler, on, z) + ${skyCorners("overDepth")});
}
// THE SKY THAT COMES IN UNDER A ROOF'S EDGE, as a share of the half ball. up: meters the top stands over a place. The widest picture's texel holds the tops of 12 m round (eight texels of it a side): of two
// heights, the roof's and its surround's, its mean and squares say the roof's share (roof) and how high the other lies over the place (other). The roof is a disc of that area (wide: its
// radius, squared): of a half ball, under its edge lies the edge's height by its way off, less what lies under the other's top. A roof with no edge there, none of the 36 depths, lets in none.
// (A TOP HIGHER OVER THE PLACE THAN HALF A TEXEL'S WAY IS ASKED HOW FAR IT GOES ON: of the squares round the place, its own 12 m and WIDES, the share as high, each a ring of the sky by the top's height. So what stands far over one hides what it is wide of its sky,
// and little more as it nears the top. ITS HEIGHTS STAND NO FARTHER APART THAN THEIR NUMBERS TELL: halves hold the mean and the squares to a two thousandth each. Read as they stood, a flat top 300 m up, a quarter of a meter between two
// steps of its height, was a thin roof over a deep hole along each step: black bands down all that lay under it. What hides three fourths is a room's roof and lets in none. Asked four ways at one slope, all of an arm under a dish was dark over a ruler's edge and light under it. NO LOOP SAYS THE WIDER SQUARES: a phone's driver lays a counted one out in memory)
fn skyRoof_(r: vec4f, z: f32, up: f32) -> vec2f { let mean = (z - r.x) * 8.0; let less = max(up - mean, 0.001); let spread = max(r.y - r.x * r.x, 0.0015 * r.y) * 64.0 + 0.0001; return vec2f(spread / (less * less + spread), max(mean - spread / less, 0.0)); }
fn skyWide_(s: vec4f, held: f32, w: vec4f, t: vec2f, z: f32, up: f32, moves: bool) -> vec4f {
  let h = skyRoof_(overs_((vec2f(w.x, 0.0) + clamp(t * w.y, vec2f(0.5), vec2f(w.y - 0.5))) * vec2f(${1 / FLAT_PX}, ${1 / BLOCK_PX}), moves), z, up);
  let part = skyDisc_(w.z, up); return vec4f(s.x + clamp((h.x * w.z - held) * w.w, 0.0, 1.0) * (part - s.y), part, h);
}
fn skyRound(at: vec3f, up: f32, moves: bool) -> f32 {
  let p = overIn_(at, ${OVERS - 1}u); let t = p.xy; let z = overAt(p.z);
  let r = overs_(vec2f((${OVERS - 1}.0 + t.x) * ${BLOCK_PX / FLAT_PX}, t.y), moves); if (r.a < 0.5) { return 0.0; }
  let own = skyRoof_(r, z, up); let wide = own.x * ${DISC_12.toFixed(3)};
  let near = clamp(up / sqrt(up * up + wide) - own.y / sqrt(own.y * own.y + wide), 0.0, 1.0) * clamp(36.0 * (1.0 - own.x), 0.0, 1.0);
  let high = clamp(up * ${(OVER_PX / (4 * OVER_SIDE[OVERS - 1])).toFixed(5)} - 1.0, 0.0, 1.0); if (high == 0.0) { return near; }
  var s = vec4f(own.x * skyDisc_(${DISC_12.toFixed(3)}, up), skyDisc_(${DISC_12.toFixed(3)}, up), own.x, 0.0);
  ${WIDES.map(([reach, px], k) => `s = skyWide_(s, s.z * ${k ? discOf(WIDES[k - 1][0]).toFixed(1) : DISC_12.toFixed(3)}, vec4f(${wideX(k)}.0, ${px}.0, ${discOf(reach).toFixed(1)}, ${(1 / (discOf(reach) - discOf(k === 0 ? 6 : WIDES[k - 1][0]))).toFixed(8)}), t, z, up, moves);${k ? "" : ` let walls = (1.0 - s.z) * s.w / sqrt(s.w * s.w + ${reach ** 2}.0);`}`).join(" ")}
  return mix(near, (1.0 - s.x) * clamp(3.0 - 4.0 * s.x, 0.0, 1.0) * (1.0 - walls), high);
}
fn skyDisc_(wide: f32, up: f32) -> f32 { return wide / (wide + up * up); }
// (WHAT MOVES OPENS NOTHING THAT WHAT STANDS SHUTS: a texel with a mover over it, its last number past 1, is asked of what stands alone too, and the less open is taken. A mote over a jet's back is one height of 36 far over the rest: their
// squares grew by it, and the jet's belly took a square of open sky under each spark. What comes in under a roof's edge, skyRound, is asked of what stands alone wherever the roof stands, and of both where the roof is what moves: by one mote's height every top round the jet was its roof, and its underside went dark for that beat. Which it is, moves, is handed on and kept in no memory of the program's:
// what stores is asked anew at each asking (../../../maker/src/link/once.rs, alone), and all that asks the sky, the wind at a place among it, was worked out as often as it was asked)
fn overs_(on: vec2f, moves: bool) -> vec4f { if (moves) { return textureSampleLevel(overBlock, linearSampler, on, 0.0); } return textureSampleLevel(overStood, linearSampler, on, 0.0); }
fn skyTop_(r: vec4f, z: f32) -> vec2f { let under = (z - r.x) * 8.0 - ${UNDER}; if (r.a < 0.5 || under <= 0.0) { return vec2f(1.0, 0.0); } let wide = max(r.y - r.x * r.x, 0.0) * 64.0; return vec2f((wide + 0.02) / (wide + 0.02 + under * under), under + wide / under); }
${skyText("skyShare", `let z = overAt(p.z); var top = skyTop_(r, z); if (r.a > 1.001) { let s = skyTop_(overs_(on, false), z); if (top.x < s.x) { moves = true; } else { top = s; } }
    open = top.x; if (k < ${OVERS - 1}u || top.y > ${(4 * OVER_SIDE[OVERS - 1]).toFixed(1)} / ${OVER_PX}.0) { up = top.y; }`, "if (up > 0.0) { shut += lost; ups += lost * up; }", "if (shut > 0.0) { sum -= shut * skyRound(at, ups / shut, moves); }")}${skyText("skyAbove", `if (r.a > 0.5) { open = clamp(1.0 - ((overAt(p.z) - r.z) * 8.0 - ${UNDER}) / (side * ${(SLOPES / OVER_PX).toFixed(6)}), 0.0, 1.0); }`)}fn followedAt() -> vec3f { return ringNow[0].xyz; }
fn movingWide_(at: vec3f, far: f32) -> f32 { let a = sunLine_(${3 * LEVELS}u); let b = sunLine_(${3 * LEVELS + 1}u); let d = at - vec3f(a.w, b.w, sunLine_(${3 * LEVELS + 2}u).w); return select(0.125 * rowSide_(0u) * length(vec2f(dot(a.xz, d.xz) - b.y * d.y, dot(b.xyz, d))), far, far > ${MINSIDE / 2} * rowSide_(2u)); }
fn movingFirst(far: f32) -> u32 { let s = ${MINSIDE / 2} * ringNow[${SUNS / 4 + 3 * (LEVELS + MOVES)}u]; return u32(far > 0.25 * s.x) + u32(far > s.x) + u32(far > s.y) + u32(far > s.z); }
fn rowSide_(k: u32) -> f32 { return ringNow[${SUNS / 4 + 3 * (LEVELS + MOVES)}u][k]; } fn sunRatio() -> f32 { return ringNow[${SUNS / 4 + 3 * (LEVELS + MOVES) + 1}u].z; } fn sunFirst(far: f32) -> u32 { let s = ${INSIDE} * ringNow[${SUNS / 4 + 3 * (LEVELS + MOVES)}u]; return u32(far > s.x) + u32(far > s.y) + u32(far > s.z) + u32(far > s.w); }
// sunLeft_: how much of a level is still of the picture it leaves (light.js fading), sunOld_: whether that is read. sunRow_, movingRow_: where the rows a level is read by begin; sunLine_: one of them.
var<private> sunOld_: bool;
// sunLifts_: how many meters toward the sun a surface is kept from shading itself: LIFT texels of its level, from one level to the next as they are handed on; past the last, where no picture stands, more than anything is tall. What knows its own depth toward the sun (lib/geometry's crowns) shades itself by that much
fn sunLifts_(at: vec3f) -> f32 {
  let far = distance(at, followedAt()); let k = sunFirst(far); if (k >= ${LEVELS}u) { return 99.0; }
  return ${exact(LIFT)} * mix(sunTexel(k), select(sunTexel(k + 1u), 50.0, k == ${LEVELS - 1}u), clamp(1.0 - (${INSIDE} - far / sunSide(k)) / ${BAND}, 0.0, 1.0));
}
fn sunLine_(i: u32) -> vec4f { if (!isEye && i >= ${HERS / 4}u) { return eyesSuns[i - ${HERS / 4}u]; } return ringNow[${SUNS / 4}u + i]; }
fn sunLies_(y: f32) -> u32 { return u32(y); }
fn sunLeft_(k: u32) -> f32 { let left = ringNow[${(SUNS + LEFT) / 4 - 1}].w; return select(0.0, 1.0 - 2.0 * fract(left), k + 1u == u32(left)); }
${[["sunRow_", LEVELS, 0, HERS / 4], ["movingRow_", ABOVE, 3 * LEVELS, HERS / 4 + 6]].map(([name, n, own, hers], moves) => { const left = (t) => (moves ? t : `select(${t}, ${LEFT / 4}u, sunOld_)`); return `fn ${name}(k: u32) -> u32 { if (!isEye) { let j = k - ${n}u; return ${left(`select(${own}u + 3u * k, ${hers}u + 12u * (j >> 1u) + 3u * (j & 1u), k >= ${n}u)`)}; } return ${left(`${own}u + 3u * k`)}; }`; }).join("\n")}
fn sunDeep_(k: u32) -> f32 { return max(${DEEP}.0, sunSide(k)); }
${pageText("sun", "sunDepth", LEVELS, true)}
var<private> sunUV_: vec2f;
var<private> sunSlot_: u32;
// Compare the four depths before interpolation. Sampling the center
// of their quad keeps the gather and weights on the same four texels,
// even where the sampler rounds UVs at lower precision.
fn sunBilinear_(uv: vec2f, z: f32) -> f32 {
  let size = vec2f(textureDimensions(sunDepth));
  let corner = uv * size - 0.5;
  let v = textureGatherCompare(sunDepth, shadowSampler, (floor(corner) + 1.0) / size, z);
  let f = fract(corner);
  return mix(mix(v.w, v.z, f.x), mix(v.x, v.y, f.x), f.y);
}
fn sunCompare_(p: vec4f, bias: f32) -> f32 {
  let page = sunPage_(sunUV_, sunSlot_, 0.0);
  let z = p.z - bias;
  let uv = select(p.xy, page.xy, page.w > 0.0);
  var open = sunBilinear_(uv, z);
  if page.w > 0.0 && page.w < 1.0 {
    open = mix(sunBilinear_(p.xy, z), open, page.w);
  }
  return open;
}
// The two sun projections share their blocker search and filter.
fn solarDisc_(depths: texture_depth_2d, q: mat3x2f, e: vec3f, gap: f32) -> f32 {
  let size = vec2f(textureDimensions(depths));
  // Subtexel and contact footprints only need the original disc.
  let strata = select(1u, clamp(u32(lightRow(${FOLLOWED / 4}u).y), 1u, 4u), q[1].x * size.x > 2.0 && !lightFlat());
  var ends = vec2f(gap);
  if strata > 1u {
    let ring = array<vec2f,8>(${DISC8.join(",")});
    for (var j = 0u; j < 8u; j++) {
      let v = ring[j];
      let h = e.x - textureLoad(depths, vec2i((q[0] + q[1]*v)*size), 0);
      if h > max(0.0, e.y + dot(q[2],v)) {
        ends = vec2f(min(ends.x, h), max(ends.y, h));
      }
    }
  }
  return depthTrace_(depths, q[0], q[1], e.x, vec4f(q[2],e.yz), ends, 0.0, strata, e.x, vec4f(q[0], q[1]));
}
${inText("sun", "sunDepth", "sunRow_", true, LEVELS, exact(SHY), "sunDeep_(k)")}// (how far before a place what moves must stand to shade it, meters: a texel, and on a person, whose picture may be cast by a coarser form than the eye's, two. No more than what stands has)
fn movingShy_(k: u32) -> f32 { return min(select(1.0, 2.0, partTold > 0.0) * movingTexel(k), ${SHY}); }
fn movingDeep_(k: u32) -> f32 { return select(${DEEP}.0, ${MDEEP}.0, k == 0u); }
${inText("moving", "sunMoving", "movingRow_", false, MOVES, "movingShy_(k)", "movingDeep_(k)")}
// WHAT STANDS BEFORE A PLACE, by the four depths round it in one level, each by how near it lies (a smoothed read's weights): the meters it stands off, and how much was met, 0 to 1, in two parts: what stands within past meters of it, and what stands
// farther (what stands about that far is of both: no line shows between).
// least: the edge's meters under which what is met softens nothing at that level. It grows from nought as the place nears what is met, so an edge ends at no texel's side.
// A LEVEL NONE OF WHOSE FOUR STANDS BEFORE THE PLACE SAYS SO AT ONCE, by depth alone where each is under 3 cm before it (a rise takes from a gap, adds to none), AND WHAT IS MET IS WHAT STANDS BEFORE IT, by its meters and not by how soft: a sun of no width softens
// nothing, and the mean of all four, which the disc leans by, is hundreds under nought where a texel holds nothing: a picture older than the sun's turn, read that far aside, stands each near shadow there twice.
// seen: of the four, by how near each lies, what stands so near that its edge is no wider than half a texel here, and what is open (sunBehind_): two numbers a level, held through the reads behind.
// (parts: what is near, its meters and how much it is, then what is far's)
struct SunMet_ { parts: vec4f, seen: vec2f, stood: f32 }
fn sunMet(near: vec4f, on: vec2f, share: f32, has: f32, lean: vec2f, normal: vec3f, c: u32, least: f32, past: f32, next: u32) -> SunMet_ {
  let side = sunSide(c); let none = vec4f(0.0); let t = fract(on * vec2f(textureDimensions(sunDepth)) + ${GATHERS});
  let gap = sunInGaps(near, t, c, sunInRise(c, side, normal), lean, share); if (all(gap < none)) { return SunMet_(none, vec2f(0.0, has), 0.0); } let soft = gap * (0.5 * lightNow.sunAngle);
  let by = fours_(t) * has; let one = vec4f(1.0); let edge = vec4f(0.5 * side * share); let met = select(none, by, (soft >= least * edge) & (gap >= none)); let seen = vec2f(dot(select(none, by, (gap >= edge) & (soft <= edge)), one), dot(select(none, by, gap <= none), one)); if (all(met == none)) { return SunMet_(none, seen, 0.0); }
  let far = met * smoothstep(vec4f(0.75 * past), vec4f(1.33 * past), gap); let nigh = met - far; let parts = vec4f(dot(nigh, gap), dot(nigh, one), dot(far, gap), dot(far, one)); return SunMet_(parts, seen, sunStood_(parts, next));
}
// the meters off what one level met stands, for the next finer, which sees it as far as it sees
fn sunStood_(parts: vec4f, c: u32) -> f32 { let side = sunSide(c); let gap = (parts.x + parts.z) / max(parts.y + parts.w, 0.0001); return select(0.0, gap, gap < sunSees_(c, side) + ${INSIDE + ALONG} * side); }
// the meters up the sun's way a level's picture sees from each place it answers for (a second eye's: all there is)
fn sunSees_(c: u32, side: f32) -> f32 { return select(side * sunSeen_(c), 1.0e6, c >= ${LEVELS - 1}u); }
// (those meters in sides of the level, of one that is not the last. Of a second eye's: past what any asks)
fn sunSeen_(c: u32) -> f32 { let seen = max(${NEAR}, ${exact(NARROW / 2 / PX)} * sunRatio() / max(0.5 * lightNow.sunAngle, 0.000001)); if (!isEye) { return select(seen, 1.0e6, c >= ${LEVELS}u); } return seen; }
// sunBehind_: how surely a place lies behind what stands near it, where something far stands over both: by what shows beside the far one, what stands so near that its edge is no wider than half a texel here against what is open.
fn sunBehind_(seen: vec2f) -> f32 { return smoothstep(0.5, 1.0, seen.x / max(seen.x + seen.y, 0.0001)) * min(4.0 * seen.x, 1.0); }
// what moves, in one level, by a search and the disc, each where what stands has its own (up): none read where no depth searched is nearer the sun
// THE SEARCH IS AS WIDE AS THE DISC: the sixteen texels round a place, each by its share of a square three texels wide and by how far before the place it stands (counted whole or not at all, a neck's shade ended at the picture's own texels, with hard edges).
// On soft materials use the footprint itself. Cubic coverage keeps
// a wire one texel wide faint (1/27 across three texels) and full
// shade opaque. A hard onset outlined the texel steps under a fold.
// On the ground keep the footprint that hides the texels round feet, 1.6 of the full picture's texels. Measuring it in the reduced picture doubled its width there
// and washed out the shade of what moved. As for what stands, the disc is at least LEAST across in the picture it reads.
// asked_: half the meters across the square of the glass one ask answers for (gathersAt_: a stored depth is the camera's deep_ over the meters; nought: a place's own). THE DISC IS NO NARROWER THAN ITS SQUARE, AND AS DARK AS THE NARROW ONE WAS: on a phone held sideways a square of a town seen from above is 30 cm, and legs 10 cm wide fell between two asks: a trunk's shade lay by itself, off the feet.
var<private> asked_: f32;
// movingMet_: of one gather's four, how much of the square they fill, in texels, and that times the meters they stand off (s: how far the place lies from the first of them, texels)
fn movingMet_(near: vec4f, s: vec2f, m: u32, rise: vec2f, shy: f32) -> vec2f {
  let gap = movingInGaps(near, s, m, rise, vec2f(0.0)); let a = clamp(vec4f(2.0 - s, 1.0 + s), vec4f(0.0), vec4f(1.0)); var w = a;
  if (partTold > 0.0) {
    // Integrate the four depths with a continuous first derivative.
    // Weights on each axis sum to three at every subtexel offset.
    let d = abs(vec4f(s, s - 1.0));
    w = 0.75 * select(2.0 - d * d, a * a, d >= vec4f(1.0));
  }
  let met = w.xzzx * w.wwyy * smoothstep(vec4f(0.0), vec4f(shy), gap); return vec2f(dot(met, vec4f(1.0)), dot(met, gap));
}
// A PERSON IS READ 12 MM OFF THEIR OWN FACE: who stands is seen to breathe by up to a centimeter, and their shade keeps still (motion/breath.js avatarBreathes), so now and then a bare shoulder lay under its own and was patched by it. Off the face and not up the sun's way, along which that centimeter is three where the sun grazes
fn sunMoves(${FACE}, up: vec3f, m: u32) -> f32 {
  let side = movingSide(m); let share = movingShare_(m); let texel = side * share; let p = movingIn(at + up * texel + normal * select(0.0, 0.012, partTold > 0.0), m); if (p.w <= 0.0) { return 1.0; }
  let shy = movingShy_(m);
  let px = vec2f(textureDimensions(sunMoving)); let o = vec2f(1.0, -1.0);
  ${["yy", "xy", "yx", "xx"].map((v, i) => `let n${i} = p.z - textureGather(sunMoving, nearestSampler, p.xy + o.${v} / px);`).join(" ")}
  if (all(max(max(n0, n1), max(n2, n3)) < vec4f(shy / movingDeep_(m)))) { return 1.0; }
  let t = fract(p.xy * px + ${GATHERS}); var rise = movingInRise(m, side, normal);
  // A soft surface curves away under a fold. Extrapolating its
  // tangent by many texels at grazing angles cuts wedges in the shade.
  if (partTold > 0.0) { rise *= saturate(dot(normal, lightNow.toSun)); }
  let met = ${["yy", "xy", "yx", "xx"].map((v, i) => `movingMet_(n${i}, t - o.${v}, m, rise, shy)`).join(" + ")}; if (met.x <= 0.0) { return 1.0; }
  if (partTold > 0.0) {
    // At contact the material already shades the crease. In a
    // moving depth map a fold thinner than the filter footprint
    // alternates between one blocker and none as the camera turns.
    // Fade in the cast shadow over the depth of that footprint.
    let cover = met.x / 9.0;
    let scatter = 3.0 * (shy + 0.012) * takes_();
    let covered = saturate(cover) * smoothstep(0.0, 3.0 * met.x * scatter, met.y);
    return 1.0 - covered * covered * covered;
  }
  let mean = met.y / met.x; let most = ${WIDE / 2}.0 * texel; let own = clamp(0.5 * lightNow.sunAngle * mean, max(1.6 * min(share, ${exact(1 / PX)}) * side, ${LEAST / 2} * texel), most); let reach = clamp(asked_, own, most);
  // The blocker search already integrates a three-texel square. Reuse it for contact shadows
  // until the penumbra exceeds the radius of the disc of equal area.
  let radius = reach / texel;
  // Integrate over the actual footprint. Four texels already held at the
  // inner corners of the search give the coverage of the central texel.
  // A three-texel square alone washes out even a sharp contact edge.
  let inner = vec4f(n2.z, n3.w, n1.x, n0.y);
  let gap = movingInGaps(inner, t, m, rise, vec2f(0.0));
  let hit = smoothstep(vec4f(0.0), vec4f(shy), gap);
  let center = mix(mix(hit.w, hit.z, t.x), mix(hit.x, hit.y, t.x), t.y);
  let spread = max(asked_, 0.5 * lightNow.sunAngle * mean) / texel;
  let contact = saturate(mix(center, met.x / 9.0, smoothstep(0.5, 1.5, spread)) * reach / own);
  if (radius <= ${exact(3 / Math.sqrt(Math.PI))}) { return 1.0 - contact; }
  let wide = min((1.0 - movingInDisc(at, normal, m, side, reach, mean, 0.0)) * min(met.x / 3.0, 1.0) * reach / own, 1.0);
  return 1.0 - mix(contact, wide, saturate(radius - ${exact(3 / Math.sqrt(Math.PI))}));
}
// both. A SECOND EYE'S two levels by the same. PAST THEM THE EYE'S OWN LEVELS ANSWER where the eye stands in the camera's space (sunEye_: the eye whose pictures of the sun a place is asked in), so the shade of what is far in a second eye's picture does not come and go as one eye or the other is the nearer (a second's wider level holds a place as a level of the eye's does); with no eye there, no shadow is known.
fn sunEye_(at: vec3f) -> u32 { let e = eyeAt(at); if (e == 0u || e == NOEYE_ || u32(ringNow[0].w) != camera.space || !(sunIn(at, ${LEVELS - 1}u + 2u * e).w < ${(0.5 - INSIDE - HOLD).toFixed(4)})) { return e; } return 0u; }
fn sunStands(${FACE}, up: vec3f, k: u32, last: u32, band: f32, held: vec4f, view: vec2f, fine: bool) -> f32 {
  let end = last - 1u; let half = 0.5 * lightNow.sunAngle; let four = k + 3u <= end; let many = 3.0 + f32(four); let k1 = min(k + 1u, end); let k2 = min(k + 2u, end); let texel = sunShare_(k);
  let own = sunSide(k); let wide = sunSide(k1); let wide2 = sunSide(k2); let span = sunSide(min(k + 3u, end)) * texel; let from = at + up * (own * texel);
  // (what its own picture sees is one part, what the wider see past that the other: in the hand-on band, by what the next level's sees)
  let past = mix(sunSees_(k, own), sunSees_(k1, wide), band);
  // The wider blocker determines the parallax of the next search. Reuse the first projection.
  var a: SunMet_; if (isEye) { a.stood = ${AMID}.0; }
  var parts = a.parts; var seen = a.seen; var over = a.seen;
  let heldUV = sunUV_; let heldSlot = sunSlot_;
  var finest = texel;
  var lean = sunInAside(end, lightNow.toSun) * a.stood;
  for (var n = u32(!four); n < 4u; n++) {
    over = seen; seen = a.seen;
    if (n == 2u && k1 == k2 && a.parts.y + a.parts.w <= 0.0) { lean = vec2f(0.0); continue; }
    let c = min(k + 3u - n, end); let next = min(k + 2u - min(n, 2u), end);
    var q = held;
    if (n < 3u || q.w < 0.0) { q = sunIn(from, c); } else { sunInView_ = view; sunUV_ = heldUV; sunSlot_ = heldSlot; }
    var on = q.xy + sunInView_ * lean; var share = texel;
    if n == 3u && fine {
      let page = sunPage_(sunUV_ + lean, sunSlot_, 0.0);
      if page.w > 0.0 { on = page.xy; share = page.z; finest = mix(texel, share, page.w); }
    }
    let near = q.z - textureGather(sunDepth, nearestSampler, on);
    a = SunMet_(vec4f(0.0), vec2f(0.0, step(0.0, q.w)), 0.0);
    if (!all(near < vec4f(${SHY} / sunDeep_(c)))) {
      a = sunMet(near, on, share, a.seen.y, lean, normal, c, select(0.35, 0.0, n == 3u), past, next);
      parts += a.parts;
    }
    lean = vec2f(0.0);
    if (n < 3u && a.stood > 0.0) { lean = sunInAside(next, lightNow.toSun) * a.stood; }
  }
  // (a place nothing stands before is lit; one with all round it met, nearer than half a texel of the widest of them, is shut. Neither reads the disc)
  if (parts.y >= many - 0.001 && half * parts.x < 0.25 * many * span) { return 0.0; }
  if (parts.y + parts.w <= 0.0) { return 1.0; } var lit = 1.0; var nigh = 1.0; let round = smoothstep(0.0, 0.5, parts.y + parts.w); let both = min(parts.y, parts.w) > 0.0;
  let wider = sunRatio() * texel * ${BROAD * NARROW / 2}; let sees = sunSeen_(k); let by = max(sunBehind_(a.seen), sunBehind_(seen)); let shows = 1.0 - (1.0 - a.seen.y) * vec2f(by, max(by, sunBehind_(over)));
  let least = ${LEAST / 2} * mix(own * finest, wide * texel, band);
  // (what is far; what is near; and where there are both, how much of what the near's read met is the far's: what is near is known by what shows beside it)
  for (var i = 0; i < 3 && lit > 0.0; i++) {
    let met = select(parts.xy, parts.zw, i == 0); if (met.y <= 0.0 || (i == 2 && !both)) { continue; } let gap = met.x / met.y;
    // (where an edge is wider than what the gathers reach it narrows, as the place leaves what is met, to the level's least; in the hand-on band it widens to the next level's. It is read in a level that sees it)
    let soft = half * gap; let reach = max(soft * mix(1.0, round, smoothstep(0.5 * span, span, soft)), least); let asks = max(${BROAD} * reach / wider, gap / sees);
    let j = max(k, min(k + u32(asks > own) + u32(asks > wide) + u32(asks > wide2), end - u32(reach <= wider * sunSide(end - 1u))));
    // (in the hand-on band the place's own level and the next share the edge, so a line of the eye's way shows in none)
    let j0 = select(j, k1, j == k && band >= 1.0); let pastBy = past * select(select(1.33, 0.75, i == 0), 0.0, i == 1); let s0 = sunSide(j0);
    var part = sunInDisc(at, normal, j0, s0, clamp(reach, select(${NARROW / 2}.0 * texel, ${LEAST / 2} * finest, j0 == k) * s0, wider * s0), gap, pastBy, fine && j0 == k);
    if (j0 == k && band > 0.0 && band < 1.0) {
      part = mix(part, sunInDisc(at, normal, k1, wide, clamp(reach, ${NARROW / 2}.0 * texel * wide, wider * wide), gap, pastBy, false), band);
    }
    if (i == 2) { part = mix(1.0, nigh / max(part, 0.0001), smoothstep(0.02, 0.1, part)); } else if (i == 1 && both) { nigh = part; continue; }
    if (j > k) { part *= select(shows.x, shows.y, j > k + 1u); }
    lit = min(lit, part);
  }
  // (what the gathers met little of shuts as little: a stud thinner than a texel is met in its own texel alone, and the disc, wider, ended at that texel's side)
  return mix(1.0, lit, round);
}
fn sunShades(${FACE}) -> f32 {
  if (lightNow.roofed > 0.5) { return sunReaches_plainer(at); }
  var k = 0u; var last = ${LEVELS}u; var own = true; var m = 0u; var mLast = ${MOVES}u;
  if (!isEye) { let e = sunEye_(at); if (e != 0u) { if (e == NOEYE_) { return 1.0; } k = ${LEVELS - 2}u + 2u * e; last = k + 2u; m = ${ABOVE - 2}u + 2u * e; mLast = m + 2u; own = false; } }
  let far = distance(at, followedAt()); let wide = movingWide_(at, far); let lean = dot(normal, lightNow.toSun); let off = ${exact(LIFT)} * (1.1 - 0.8 * saturate(lean)); let up = lightNow.toSun * (off * clamp(lean, 0.05, 1.0));
  // (A LEVEL ANSWERS WHERE ITS BOX HOLDS THE PLACE: behind a fast eye, one picture made at a time, it holds none of the road ahead and answers sun under a roof: the next wider is asked. held: the gather's place in it)
  var held = vec4f(-1.0); if (own) { k = sunFirst(far); m = movingFirst(wide); for (var j = k; j < ${LEVELS - 1}u; j++) { let p = sunIn(at + up * sunTexel(j), j); if (!(p.w < ${(0.5 - INSIDE - HOLD).toFixed(4)})) { held = p; break; } k = j + 1u; } }
  var lit = 1.0;
  if k < last {
    let side = sunSide(k); let band = select(0.0, saturate(1.0 - (${INSIDE} - far / side) / ${BAND}), own);
    // A cascade changes both the blocker search and the filter radius.
    // Ease the page into its parent before handing off to the next root.
    // A page transition and a root transition never overlap.
    if held.w < 0.0 { held = sunIn(at + up * sunTexel(k), k); }
    let uv = sunUV_; let slot = sunSlot_; let view = sunInView_;
    var weight = 0.0;
    if own && band == 0.0 && any(bitcast<vec4f>(sunPages[0]) == vec4f(f32(slot + 1u))) {
      let inner = select(far - ${INSIDE} * sunSide(k - min(k, 1u)), side, k == 0u);
      let outer = ${INSIDE - BAND} * side - far;
      weight = smoothstep(0.0, ${BAND} * side, min(inner, outer));
      if weight < 1.0 && sunPage_(uv, slot, 0.0).w <= 0.0 { weight = 0.0; }
    }
    for (var i = 0u; i <= u32(weight > 0.0 && weight < 1.0); i++) {
      sunUV_ = uv; sunSlot_ = slot;
      let part = sunStands(at, normal, up, k, last, band, held, view, weight == 1.0 || i > 0u);
      lit = select(part, mix(lit, part, weight), i > 0u);
    }
  }
  if (m < mLast && lit > 0.0) { let band = select(0.0, saturate(1.0 - (${MINSIDE} - wide / movingSide(m)) / ${BAND}), own && m + 1u < mLast); var moved = 1.0; for (var j = u32(m > 0u); j < select(2u, 3u, band > 0.0); j++) { var p = at; if (j == 0u) { let o = movingIn(at, m); if (o.w > 0.0) { p += lightNow.toSun * (o.z * movingDeep_(m)); } } let one = sunMoves(p, normal, up, m + u32(j != 1u)); moved = select(min(moved, one), mix(moved, one, band), j == 2u); } lit = min(lit, moved); }
  return lit;
}
fn sunReaches(at: vec3f) -> f32 {
  if (lightNow.roofed > 0.5) { return sunReaches_plainer(at); }
  return sunAt_(at);
}
fn sunAt_(at: vec3f) -> f32 {
  if (!sunIs_()) { return 0.0; }
  if (lightNow.flat > 0.5) { return flatFrom(0, at.xy); }
  let far = distance(at, followedAt()); var k = sunFirst(far); var up = 0u; var m = movingFirst(movingWide_(at, far)); var mUp = 0u;
  if (!isEye) { let e = sunEye_(at); if (e == NOEYE_) { return 1.0; } if (e != 0u) { k = ${LEVELS - 2}u; up = 2u * e; m = ${MOVES - 2}u; mUp = up + ${ABOVE - MOVES}u; } }
  var lit = 1.0;
  // (what stands far up the sun's way is in the wider levels alone: each holding the place is asked till one shuts it, AND A WIDER ONE FOR WHAT STANDS PAST WHAT THE FINER SEES, as sunStands asks it. past: those meters up that way. Asked from the place itself, each laid what stands right before it over the fine shade once more, in texels of 9 and of 37 cm and by a coarser form: leaves threw blots, and a wood's floor had no sun; up: to a second eye's two)
  var past = 0.0; for (var j = k; j < ${LEVELS}u; j++) { if (!(lit > 0.0)) { break; } let s = sunInReads(at + lightNow.toSun * past, j + up); if (s.x > 0.0) { lit *= s.y; past = sunSees_(j + up, sunSide(j + up)); } }
  if (lit > 0.0) { lit *= cloudShadow(at); }
  for (var j = max(m, 1u); j < ${MOVES}u; j++) { if (!(lit > 0.0)) { break; } let s = movingInReads(at, j + mUp); if (s.x > 0.0) { return min(lit, s.y); } }
  return lit;
}
// (through the air too; a flat place is seen through none)
fn sunReach(at: vec3f) -> f32 { return throughFog_(at, sunReaches(at)); }
fn sunBeam_(at: vec3f) -> f32 {
  if (sunReaches_said) { return sunReaches(at); }
  return sunAt_(at);
}
fn sunField_(at: vec3f) -> f32 {
  if (sunReach_said) { return sunReach(at); }
  return throughFog_(at, sunBeam_(at));
}
fn throughFog_(at: vec3f, s: f32) -> f32 { if (s <= 0.0 || lightNow.flat > 0.5) { return s; } return s * fogShadow(at); }
var<private> sunOf: f32;
var<private> sunHas: vec4f;
var<private> sunFaced: vec3f;
fn sunOn_(at: vec3f, face: vec3f) -> f32 {
  if (sunHas.w < 0.5 || any(bitcast<vec3u>(sunHas.xyz) != bitcast<vec3u>(at)) || any(bitcast<vec3u>(sunFaced) != bitcast<vec3u>(face))) {
    // Secondary cameras/mirrors evaluate per pixel with no gathered pass: use single-tap PCF sunReach instead of 24+ tap sunShades.
    if (!isEye && !isMainCamera) { sunOf = sunReach(at); } else { sunOf = sunShades(at, face); if (sunOf > 0.0) { sunOf *= fogShadow(at) * cloudShadow(at); } }
    sunHas = vec4f(at, 1.0); sunFaced = face;
  }
  return sunOf;
}
fn sunShade_(at: vec3f, normal: vec3f) -> f32 { return sunOn_(at, faced_(normal)); }
// (a word and _once: whether what it answers is read, of what it is handed. The linker asks such a word once of the same values: a driver lays a function again at each call)
fn sunShade__once(${FACE}) -> bool { return lightNow.flat < 0.5 && sunIs_() && (dot(normal, lightNow.toSun) > 0.0 || any(softly_(facing_(normal, lightNow.toSun)) > vec3f(0.0))); }
// (partShut, partFace, partShade: what a fragment says of its surface beside its answer. Where it is stored they are stored with it)
var<private> partShut: f32;
fn occlusion(open: f32) { partShut = 1.0 - open; }
fn partOpen(normal: vec3f) -> f32 { return 1.0 - partShut * step(0.25, dot(normal, normal)); }
fn partOpen_once(normal: vec3f) -> bool { return true; }
// underfoot_: WHAT STANDS CLOSE OVER A FACE THAT LOOKS UP SHUTS IT TO ALL BUT A LOW SKY: by the picture of what moves as the ground sees it, from below, four texels by four round the place, each by how little it stands over it (nought from FOOT_HIGH meters on), so a sole has its dark line and a lifted foot loses it.
// What lies under the place itself is what it is of; AND WHAT MOVES HAS ITS OWN FACE IN THAT PICTURE, at the place's own height where it is thin: a floor in the picture it comes in, a carpet that flies. Where the four texels nearest the place lie, by their mean there, at its own height, what is seen is either that (own), which shuts none of it, or a sole on the ground. IT IS ITS OWN WHERE IT LIES ALL ROUND, wider than a sole is, or where the sun's picture of what moves has the place itself (movingOwn_): over the ground at a sole that has the shoe.
// A BODY ASKS NOTHING OF IT: what lies lowest over or under a place of it is its own sole, and a foot was hatched by each texel where its side went from its own to another's. Its shade lies on what it stands on.
fn underfoot_(${FACE}) -> f32 {
  if (!isEye || lightNow.flat > 0.5 || normal.y <= 0.0 || partTold > 0.0) { return 1.0; }
  let d = at - sunMoving_camera[${FOOT}u].at; let side = ${exact(MSIDE[FOOT])}; let t = vec2f(0.5 + d.x / side, 0.5 - d.z / side); let edge = min(min(t.x, t.y), min(1.0 - t.x, 1.0 - t.y)); if (edge < 0.02 || sunMoving_camera[${FOOT}u].space != camera.space) { return 1.0; }
  let pool = textureSampleLevel(footPools, linearSampler, t, 0.0).xy; if (pool.x < 0.004) { return 1.0; }
  let view = sunMoving_camera[${FOOT}u].viewport; let p = t * ${exact(OVER_PX)} - 0.5; let f = fract(p); let by = view.zw * ${1 / OVER_PX}; let o = view.xy + (floor(p) + 1.0) * by; let z = d.y / ${exact(FOOT_DEEP)};
  ${[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([x, y], i) => `let g${i} = textureGather(sunMoving, nearestSampler, o + vec2f(${x}.0, ${y}.0) * by) - z;`).join(" ")}
  let lies = vec4f(g0.y, g1.x, g2.z, g3.w) * ${exact(FOOT_DEEP / FOOT_HIGH)}; let fours = vec4f(1.0 - f.x, f.x, 1.0 - f.x, f.x) * vec4f(1.0 - f.y, 1.0 - f.y, f.y, f.y); let by4 = select(vec4f(0.0), fours, abs(lies) < vec4f(0.5)); let many = dot(by4, vec4f(1.0)); let high = dot(by4, lies) / max(many, 0.0001);
  var own = smoothstep(0.5, 0.75, many) * select(1.0 - smoothstep(0.02, 0.05, high), 0.0, high < -0.125); let thin = vec4f(${exact(0.5 * FOOT_HIGH / FOOT_DEEP)});
  if (own > 0.0) { if (!all((abs(g0) < thin) & (abs(g1) < thin) & (abs(g2) < thin) & (abs(g3) < thin))) { own *= movingOwn_(at, normal); } }
  let x = 0.25 * vec4f(1.0 - f.x, 2.0 - f.x, 1.0 + f.x, f.x); let y = 0.25 * vec4f(1.0 - f.y, 2.0 - f.y, 1.0 + f.y, f.y);
  let s0 = underBy_(g0); let s1 = underBy_(g1); let s2 = underBy_(g2); let s3 = underBy_(g3);
  let shut = y.x * (dot(x.xy, s0.wz) + dot(x.zw, s1.wz)) + y.y * (dot(x.xy, s0.xy) + dot(x.zw, s1.xy)) + y.z * (dot(x.xy, s2.wz) + dot(x.zw, s3.wz)) + y.w * (dot(x.xy, s2.xy) + dot(x.zw, s3.xy));
  // (a place that lies on what moves is shut by none of that: no block knows it from another's)
  let on = dot(select(vec4f(0.0), fours, lies < vec4f(-0.125)), vec4f(1.0)); let part = (1.0 - own) * normal.y * smoothstep(0.02, 0.18, edge);
  return (1.0 - shut * part) * (1.0 - ${exact(DARK)} * (1.0 - on) * part * pool.x * (1.0 - smoothstep(0.15, 0.7, abs(pool.y / pool.x - d.y + ${exact(FOOT_DEEP / 2)}))));
}
// footPool: A BLOCK'S SHADE, at the height the lowest of what stands by it stands at, told beside it (times the shade): a place so high has it whole, one a step higher or lower less, and one that is by nothing reads no more than this
fn footPool(p: Pixel) -> vec4f {
  let q = vec2i(p.px / ${FOOT_BLOCKS / BESIDE}u); let q0 = max(q - 1, vec2i(0)); let q1 = min(q + 1, vec2i(${BESIDE - 1}));
  // At the center of a 4x4 tile, a gather reads one texel from each of four quads.
  var nearby = vec4f(1.0);
  for (var y = q0.y; y <= q1.y; y++) { for (var x = q0.x; x <= q1.x; x++) {
    nearby = min(nearby, textureGather(2, footStands, nearestSampler, (vec2f(vec2i(x, y)) + 0.5) / ${BESIDE}.0));
  } }
  let low = min(min(nearby.x, nearby.y), min(nearby.z, nearby.w));
  if (low >= 1.0) { return vec4f(0.0); }
  let rise = (low - 0.5) * ${exact(FOOT_DEEP)}; let shut = footShuts_((vec2f(p.px) + 0.5) / ${exact(FOOT_BLOCKS)}, rise); return vec4f(shut, shut * rise, 0.0, 1.0);
}
// footShuts_: WHO STANDS IN NO SUN HAS A SHADE ON THE GROUND STILL, soft and on the side away from the light: the light that comes round comes from above and most from the sun's side, and a body shuts what it stands in the way of. By the blocks, each way's rises one behind another: how much of each is shut.
fn footShuts_(t: vec2f, rise: f32) -> f32 {
  let sun = lightNow.toSun; let aside = length(sun.xz); var lean = vec2f(0.0); if (aside > 0.001 && sun.y > 0.0) { lean = vec2f(sun.x, -sun.z) * (${exact(LEAN / 12)} / aside); }
  return (${FOOT_WAYS.map(([x, z], i) => `footWay_(t, lean + vec2f(${exact(x / 12)}, ${exact(z / 12)}), rise)`).join(" + ")}) * ${exact(1 / FOOT_WAYS.length)};
}
fn footWay_(t: vec2f, way: vec2f, rise: f32) -> f32 { return 1.0 - ${FOOT_RISES.map((h) => `(1.0 - footBlock_(t + way * ${exact(h)}, rise, ${exact(h)}))`).join(" * ")}; }
// (a block: how much of it something is over, and that times how high over the picture's middle it lies. What lies lower than a slope does that far aside is not over the place)
fn footBlock_(t: vec2f, rise: f32, h: f32) -> f32 {
  let s = textureSampleLevel(footStands, linearSampler, saturate(t), 0.0); let over = s.y / max(s.x, 0.001) - rise;
  return s.x * smoothstep(-0.35, -0.2, over) * (1.0 - smoothstep(h, h + 0.35, over));
}
fn footBlocks(p: Pixel) -> vec4f {
  let view = sunMoving_camera[${FOOT}u].viewport; let by = view.zw * ${1 / OVER_PX};
  let at = view.xy + (vec2f(p.px) * ${exact(OVER_PX / FOOT_BLOCKS)} + 1.0) * by; var sum = vec2f(0.0); var low = 1.0;
  for (var i = 0u; i < 4u; i++) { let g = textureGather(sunMoving, nearestSampler, at + vec2f(vec2u(i % 2u, i / 2u)) * 2.0 * by); low = min(low, min(min(g.x, g.y), min(g.z, g.w))); let is = select(vec4f(0.0), vec4f(1.0), g < vec4f(1.0)); sum += vec2f(dot(is, vec4f(1.0)), dot(is, g - 0.5) * ${exact(FOOT_DEEP)}); }
  // Each fine derivative gives the other lane's depth difference, with sign set by parity.
  // Keep the 2x2 minimum in blue beside the original coverage and height.
  let parity = 1.0 - 2.0 * vec2f(p.px & vec2u(1u));
  let pair = low + min(0.0, parity.x * dpdxFine(low));
  let quad = pair + min(0.0, parity.y * dpdyFine(pair));
  return vec4f(sum * 0.0625, quad, 1.0);
}
// movingOwn_: 1 where what the sun's picture of what moves holds at a place is the place's own surface, within what that rises in half a texel and 3 mm; 0 under another thing, and where it holds nothing
fn movingOwn_(${FACE}) -> f32 {
  let m = movingFirst(movingWide_(at, distance(at, followedAt()))); if (m >= ${MOVES}u) { return 0.0; } let p = movingIn(at, m); if (p.w <= 0.0) { return 0.0; }
  return step(abs(textureSampleLevel(sunMoving, nearestSampler, p.xy, 0) - p.z), dot(abs(movingInRise(m, movingSide(m), normal)), vec2f(0.5 * movingShare_(m))) + ${exact(0.003 / DEEP)});
}
fn underBy_(over: vec4f) -> vec4f { let h = over * ${exact(FOOT_DEEP / FOOT_HIGH)}; return select(vec4f(0.0), saturate(1.0 - h), h > vec4f(-0.125)); }
// soft_: WHAT A SURFACE TAKES IN IT GIVES BACK BESIDE WHERE IT FELL (flesh, wax, a leaf, snow): so far round its turn from a light, in that light's own cosine, 0 to 1, the channel its color
// sends most of; another by its share of that one to a power between two and three, from 0.55 of the way on, less so the less it sends at all (what is dark gives back its own color). So an edge of light is as wide as that and as warm as the surface is, what is shut in is reached through it, and it gathers from wider than it faces. 0: none.
// FROM 0.48 TO 0.66 IT IS A SKIN THAT LIVES, a plainly grown woman's, whole at 0.612 (lib/avatar herskin.js; other flesh says 0.45, and a surface kept in four bits gives that back as 0.467): its shade is lifted further the paler it is and is redder, on dark skin where it is turned from what light there is and nowhere else, and its edge is its own red (partLives, 0.163 of hers whole: one number, and what follows from it is worked out where it is used. Three kept lay in a phone's memory and not in its registers)
// (takes_: 0 a surface that takes no light in, to 1. One that takes it in by a quarter or less, cloth, gives it back where it fell: it is filled, and what comes from all round is mixed in it. FROM AN EIGHTH TO A SIXTH IT IS CLOTH THAT IS A SHEET AND HAS NO EDGE, as a person of paper or of squares is: no line of the sun lies on it, rimmed_)
var<private> partTold: f32;
var<private> partGive: vec3f;
var<private> partLuma: f32;
var<private> partBlood: f32;
var<private> partLives: f32;
fn soft_(soft: f32, color: vec3f) {
  partTold = soft; if (soft <= 0.0) { return; } partLuma = dot(color, weighs); partLives = 0.0; if (soft <= 0.25) { return; } let most = max(color.r, max(color.g, color.b)); let share = color / max(most, 0.0001); let red = share * share * (0.5 + 0.5 * share);
  let lives = select(0.0, 1.23 * soft - 0.59, abs(soft - 0.57) < 0.09); partLives = lives; let pale = mix(color.r, share.g, 6.0 * lives);
  partGive = mix(vec3f(1.0), red, min(2.2 * most + 3.0 * lives, 1.0)); partBlood = mix(0.1, 0.5, smoothstep(0.4, 0.8, pale)) + 0.55 * lives;
}
// takes_: how much of a light it takes in, 0 to 1; goes_: how far it goes in what is flesh (nothing in cloth)
fn takes_() -> f32 { return min(8.0 * partTold, 1.0); }
fn goes_() -> f32 { return select(0.0, partTold, partTold > 0.25); }
fn wove_() -> bool { return partTold > 0.21; }
fn reach_() -> f32 { return select(0.35 * takes_(), partTold, partTold > 0.25); }
// how much of a light falls on a face it stands so far over (its cosine, under nought behind it). Cloth's threads stand off it and take a light in a little past where the face turns from it: a sleeve's round cut off at its cosine is a black stripe by one lamp
fn softly_(facing: f32) -> vec3f {
  if (partTold <= 0.0) { return vec3f(max(facing, 0.0)); } 
  let w = reach_() * select(vec3f(1.0), 0.55 + 0.45 * partGive, partTold > 0.25); let t = max(facing + w, vec3f(0.0)); return select(t * t / (4.0 * w), vec3f(facing), vec3f(facing) >= w);
}
// softFill_: WHAT TAKES LIGHT IN IS FILLED BY IT: the stronger a light and the paler what it falls on, the less of it more is given back, to under white (so dark skin keeps its sun's key, and a pale one is not blown; flesh by how pale it is alone and by all three channels' light as one: a dark brow keeps the light that shows its form, a lamp's red is not all that is left of it). A sun is three or four times white and of its
// own color: what gave all of it back stood at the glass's white whatever its tone, and in the sun's color more than its own. FLESH KEEPS ITS HUE: it takes a light's color by the less the further light goes in it, or a low sun's red on brown is brick.
fn softFill_(light: vec3f) -> vec3f { if (partTold <= 0.0) { return light; } let white = vec3f(dot(light, weighs)); let flesh = min(2.2 * goes_(), 1.0); let sent = mix(light, white, 0.66 * goes_()); return mix(sent, sent / (1.0 + 0.24 * (1.0 - flesh) * max(sent.r, max(sent.g, sent.b)) + mix(0.775, 1.2, flesh) * partLuma * mix(sent, white, flesh)), takes_()); }
// WHO STANDS WITH THE SUN BEHIND THEM IS A ROUND SHAPE AND NOT A CUT ONE. What comes from all round is alike on a cheek and a brow, so a face it alone lights is flat. edged_: flesh that turns aside from the eye sends back less, and a little redder: the light that would come to the eye
// there goes through more of it. rimmed_: a sun beyond them meets the edge of them at a glance and is sent on to the eye by it: a line of its light, wide on cloth's threads and fine on flesh, as strong on what is dark as on what is pale. Both are the eye's alone (no mirror's, no water's). eyeWay_: the way it looks to a place
fn edged_(${FACE}) -> vec3f {
  if (partTold <= 0.0 || !isEye) { return vec3f(1.0); } let off = 1.0 - min(abs(dot(normal, eyeWay_(at))), 1.0); if (partTold <= 0.25) { return vec3f(1.0 + select(0.0, 0.16, wove_()) * off * sqrt(off) / (partLuma + 0.02)); } return mix(vec3f(1.0), mix(vec3f(0.62), 0.72 * partGive, 0.15 + partLives), 1.1 * off * sqrt(off));
}
fn rimmed_(${FACE}, facing: f32) -> f32 {
  if (!isEye || partTold < 0.17) { return 0.0; } let way = eyeWay_(at); let on = dot(way, lightNow.toSun); if (on <= 0.4) { return 0.0; } let off = 1.0 - min(abs(dot(normal, way)), 1.0);
  return 0.9 * smoothstep(0.4, 0.8, on) * smoothstep(0.0, 0.5, facing) * off * off * mix(1.5 * off, off * off, min(2.2 * goes_(), 1.0)) * partOpen(normal) / (partLuma + 0.08);
}
// how open the pixel lies, by the channel
fn opened_(normal: vec3f) -> vec3f { let open = partOpen(normal); if (partTold <= 0.25) { return vec3f(open); } return open + (1.0 - open) * 0.9 * partTold * partGive; }
// faceNormal: the face's own normal. A LEAN ALONE TURNS NO TEXEL TO OR FROM A LIGHT: it counts as far as the face stands
// from the light's horizon, by the lean's own reach.
var<private> partFace: vec3f;
var<private> partShade: bool;
fn faceNormal(normal: vec3f) { partFace = normal; partShade = false; }
// (shadeNormal_: the land's. A relief painted on it is lit by its lean whole, as a low sun lights it, and its shadow alone is read by this, the slope the sun's picture holds: read by the lean a face that turned to a low sun lay within the picture's own step, and was striped. A face that is said stands)
fn shadeNormal_(normal: vec3f) { if (dot(partFace, partFace) < 0.25) { partFace = normal; partShade = true; } }
fn facing_(normal: vec3f, to: vec3f) -> f32 {
  let lean = dot(normal, to); if (partShade | (dot(partFace, partFace) < 0.25)) { return lean; }
  let own = dot(partFace, to); return mix(own, lean, min(abs(own) / max(length(cross(normal, partFace)), 0.000001), 1.0));
}
// (A SHADOW IS READ BY THE FACE where one is said: a picture's depth is the face's, and a lean would move the read from ripple to ripple)
fn faced_(normal: vec3f) -> vec3f { if (dot(normal, normal) < 0.25 || dot(partFace, partFace) < 0.25) { return normal; } return partFace; }
fn plain_() -> bool { return false; }
fn sunlight(at: vec3f, normal: vec3f) -> vec3f {
  if (${otherDirect}) { return sunlight_plainer(at, normal); }
  if (plain_()) {
    var f = dot(normal, lightNow.toSun);
    if (!partShade && dot(partFace, partFace) >= 0.25) { f = facing_(normal, lightNow.toSun); }
    if (f <= 0.0) { return vec3f(0.0); }
    return lightNow.sun * (f * sunShade_(at, normal) * partOpen(normal));
  }
  return sunlit_(at, normal);
}
fn sunlit_(${FACE}) -> vec3f {
  if (!sunIs_()) { return vec3f(0.0); }
  if (lightNow.flat > 0.5) { return lightNow.sun * (flatFrom(0, at.xy) * partOpen(normal)); }
  let facing = facing_(normal, lightNow.toSun); var turned = vec3f(facing);
  // (A FACE THAT TAKES NO LIGHT IN IS SAID AHEAD OF ONE THAT DOES, a plain said face's mix by its test: a device runs both sides of a short branch. Both ask their shade at one place)
  if (partTold <= 0.0) { if (!(facing > 0.0)) { return vec3f(0.0); } } else { turned = softly_(facing); if (all(turned <= vec3f(0.0))) { return vec3f(0.0); } }
  let shade = sunShade_(at, normal);
  if (partTold <= 0.0) { return lightNow.sun * (facing * shade * partOpen(normal)); } if (shade <= 0.0) { return vec3f(0.0); }
  // (threads stand up into what comes from all round: in the sun the edge of cloth is its rim's alone, or a black coat is gray and a raven's wing seen from the side, all edge, is white)
  var edge = vec3f(1.0); if (goes_() > 0.0) { edge = edged_(at, normal); }
  return softFill_(lightNow.sun) * turned * (shade + shade * (1.0 - shade) * goes_() * partGive) * opened_(normal) * edge + lightNow.sun * (shade * rimmed_(at, normal, facing));
}

fn flatLine(start: vec2f, way: vec2f) { let at = vec3f(start, ringNow[${FOLLOWED / 4}].y); movingInWalk(at, way); sunInWalk(at, way); }
// The flat and spatial sun share one texture budget. Only the spatial sun needs a texture.
var<uniform> flatDepth: array<vec4f, ${FLAT_SAMPLES / 4}>;
fn flatFirst(f: vec4f, on: vec4<bool>) -> f32 { return select(select(select(f.w, f.z, on.z), f.y, on.y), f.x, on.x); }
fn flatRow(i: i32) -> f32 {
  let px = vec2i(i % ${FLAT_PX}, i / ${FLAT_PX}); let u = (f32(px.x) + 0.5) / ${FLAT_PX}.0; var reach = ringNow[${FOLLOWED / 4}].z;
  if (px.y >= ${SHADES}) {
    // (r, a far light's four of farNow: its lines run across its way from half the rows' width toward it; where the last pictures hold something 96 m toward it, two a step, the line is all shade)
    let r = ringNow[${FARS / 4} + (px.y - ${SHADES})]; if (dot(r.xy, r.xy) < 0.5) { return 100000.0; }
    flatLine(r.zw + vec2f(-r.y, r.x) * ((u - 0.5) * reach) + r.xy * (reach * 0.5), -r.xy);
    let a = sunInWalk_[${LEVELS - 1}]; let b = movingInWalk_[${MOVES - 1}];
    for (var far = 0.0; far > -96.0; far -= 32.0) { let f = far - vec4f(0.0, 2.0, 4.0, 6.0); let g = f - 8.0; let h = f - 16.0; let i = f - 24.0; ${reads("sun", "a", 16)}${reads("moving", "b", 16)}let s = ${read("s", 16)}; let m = ${read("m", 16)}; if (any(${[..."fghi"].map((v, k) => `min(s[${k}], max(m[${k}], vec4f((${v} < b[2].xxxx) | (${v} >= b[2].yyyy))))`).reduce((x, y) => `min(${x}, ${y})`)} < vec4f(0.5))) { return -100.0; } }
  } else {
    let lamp = flatLamp(px.y); if (lamp.w < 0.5) { return 0.0; }
    let turn = u * 6.2831853; flatLine(lamp.xy, vec2f(cos(turn), sin(turn))); reach = lamp.z;
  }
  let step = reach / ${WALK}.0; var far = step;
  for (var i = 0; i < ${WALK / 8}; i++) {
    let b = far + step; let c = b + step; let f = vec4f(far, b, c, c + step); let d = f.w + step; let e = d + step; let h = e + step; let g = vec4f(d, e, h, h + step);
    let m = movingInOpens8(f, g); let s = sunInOpens8(f, g); let shut = min(m[0], s[0]) < vec4f(0.5); let then = min(m[1], s[1]) < vec4f(0.5);
    if (any(shut | then)) { far = select(flatFirst(g, then), flatFirst(f, shut), any(shut)); break; }
    far = g.w + step;
  }
  if (far > reach) { return reach + 1000.0; }
  var back = step * 0.5;
  for (var i = 0; i < 2; i++) { let h = back * 0.5; let a = far - back; let f = vec4f(a - h, a, far - h, far - h); let on = min(movingInOpens4(f), sunInOpens4(f)) < vec4f(0.5); far = select(select(far, f.z, on.z), select(a, f.x, on.x), on.y); back = h * 0.5; }
  return far;
}
fn flatLit(row: i32, u: f32, far: f32) -> f32 {
  let x = u * ${FLAT_PX}.0 - 0.5; let a = i32(floor(x)); let f = x - f32(a);
  let i = row * ${FLAT_PX} + (a + ${FLAT_PX}) % ${FLAT_PX}; let j = row * ${FLAT_PX} + (a + 1) % ${FLAT_PX};
  let near = flatDepth[i / 4][i % 4]; let next = flatDepth[j / 4][j % 4];
  if (near == 0.0 || next == 0.0) { return 1.0; }
  return mix(1.0 - smoothstep(0.0, ${SINK}, far - near), 1.0 - smoothstep(0.0, ${SINK}, far - next), f);
}
fn flatFrom(k: i32, at: vec2f) -> f32 {
  if (lightNow.flat <= 0.5) { return 1.0; }
  let r = ringNow[${FARS / 4} + (k)]; let wide = ringNow[${FOLLOWED / 4}].z; let off = at - r.zw; let u = dot(off, vec2f(-r.y, r.x)) / wide + 0.5;
  if (u <= 0.002 || u >= 0.998 || dot(r.xy, r.xy) < 0.5) { return 1.0; }
  return flatLit(${SHADES} + k, u, wide * 0.5 - dot(off, r.xy));
}
fn flatFrom_once(k: i32, at: vec2f) -> bool { return lightNow.flat > 0.5; }
fn flatSky(at: vec2f) -> f32 { return (${Array.from({ length: SKIES }, (_, k) => `flatFrom(${k + 1}, at)`).join(" + ")}) / ${SKIES}.0; }
// (the lamps': none, where a world has none: lamps.js says these again)
fn lampsAt(at: vec3f, normal: vec3f, mirror: vec3f, rough: f32) -> vec3f { return vec3f(0.0); }
fn lamplight(at: vec3f, normal: vec3f) -> vec3f { return vec3f(0.0); }
fn lampsLaid(at: vec3f, normal: vec3f, soft: f32) -> vec3f { return vec3f(0.0); }
fn lampsPlain_(at: vec3f, normal: vec3f) -> vec3f { return vec3f(0.0); }
fn lampsGlint_(at: vec3f, normal: vec3f, mirror: vec3f, rough: f32) -> vec3f { return vec3f(0.0); }
fn lampsRound(at: vec3f) -> mat2x4f { return mat2x4f(vec4f(0.0), vec4f(0.0)); }
fn flatLamp(row: i32) -> vec4f { return vec4f(0.0); }
// WHAT LIES ALONG THE MIRROR'S WAY: the picture of what the eye saw, walked across the glass, each step longer than the
// last (drawn out by the pixel's place): where the way first passes behind what a texel shows, that place's
// light; Use the lighting environment in uncovered directions and for broad glints.
// Mix the directional sample into the gathered sky with zero slope at both ends. Spread is roughness squared.
// (WHERE THE SKY IS SHUT OUT, THE LIGHT THAT COMES ROUND ALONG THE WAY: with nothing there, a cave's wet wall showed its lit floor
// while the floor was on the glass and went dark as the eye turned from it. kept: the face's own round and its share of the sky, keptOn_)
fn mirrorOpen(at: vec3f, way: vec3f, rough: f32, kept: vec4f) -> vec3f {
  var sum = vec3f(0.0);
  if (kept.a > 0.0) { sum = skyReflect_(way, rough) * kept.a; }
  // Roughness is squared here. Broad finishes already have their reflected room light
  // in the diffuse sample. Fade to it on each surface, without a second texture read.
  if (irradiance_said && kept.a < 1.0) {
    let broad = kept.rgb * (1.0 - kept.a);
    if (rough >= 0.36) { sum += broad; }
    else { sum += mix(mirrorRound_(at, way, kept), broad, smoothstep(0.0, 0.36, rough)); }
  }
  return sum;
}
// (seenSize_: texels of the fine picture. seenNigh: what a texel shows, in shares of a meter along the eye's way, which a straight way crosses the glass by evenly, to nought where it goes off
// to, the walk's end. The sky, at nought, is never met)
fn fours_(f: vec2f) -> vec4f { return ${WEIGHTS}; }
fn seenSize_() -> vec2f { return vec2f(textureDimensions(seenSmall)); }
fn seenNigh(spot: vec2f, size: vec2f) -> f32 { return max(textureLoad(seenSmall, vec2i(clamp(spot, vec2f(0.0), size - 1.0)), 0).a, 0.0); }
// (seenSoft_: the light of what stands at a spot of the picture and how much of it, spread over so many texels: along the way alone where one is told, as a wave seen low leans to it, else all round. Over more than one: the coarse picture, four reads)
fn seenSoftTap(at: vec2f, size: vec2f, m: vec2f) -> vec4f { return textureSampleLevel(seenSoft, linearSampler, clamp(at / size * m, vec2f(0.5), m - vec2f(0.5, 1.5)) / m, 0.0); }
fn seenSoft_(spot: vec2f, along: vec2f, spread: f32) -> vec4f {
  let size = seenSize_(); let wide = min(0.5 * log2(max(spread, 1.0)), 1.0); var light = vec4f(0.0);
  if (wide < 1.0) { light = vec4f(textureSampleLevel(seenSmall, linearSampler, clamp(spot, vec2f(0.5), size - 0.5) / size, 0.0).rgb, 1.0) * (1.0 - wide); }
  if (wide > 0.0) {
    let m = vec2f(textureDimensions(seenSoft)); let r = max(0.5 * spread, 2.0) - 2.0; let iso = vec2f(1.0 - dot(along, along));
    light += (${[0, 1, 2, 3].map((j) => `seenSoftTap(spot + mix(along * (spread * (0.1 + 0.35 * f32(${j}))), vec2f(${2 * (j & 1) - 1}.0, ${(j & 2) - 1}.0) * r, iso), size, m)`).join(" + ")}) * (0.25 * wide);
  }
  return vec4f(light.rgb / max(light.a, 0.0001), light.a);
}
// -> THE MOVING AIR A MIRROR SHOWS BEFORE THE SKY, which stands in no depth: negative 1 / m in seenSmall (seenSmalls).
fn mirrorAir_(at: vec3f, way: vec3f, spread: f32) -> vec4f {
  if (!isEye || !airSeen_() || lightNow.flat > 0.5 || mainCamera.fov == 0.0) { return vec4f(0.0); }
  let s = seenKept_(); let ahead = dot(way, s.forward); let size = seenSize_(); let d = at - s.at; let z = dot(d, s.forward); if (ahead <= 0.0 || z <= 0.0) { return vec4f(0.0); }
  let across = vec2f(dot(d, s.right), dot(d, s.up)); let goes = vec2f(dot(way, s.right), dot(way, s.up));
  let from = (s.middle + s.reach * across / z) * size; var along = (s.middle + s.reach * (across + goes) / (z + ahead)) * size - from; let long = length(along); if (long < 0.001) { return vec4f(0.0); }
  along /= long; let nigh = 1.0 / z; let less = ahead / (z * (z + ahead) * long);
  let aSpot0 = from + along * (nigh / less); if (any(aSpot0 < vec2f(0.5)) || any(aSpot0 > size - 0.5)) { return vec4f(0.0); }
  var am = -textureLoad(seenSmall, vec2i(aSpot0), 0).a; if (am <= 0.0 || am >= nigh) { return vec4f(0.0); }
  let aSpot = from + along * ((nigh - am) / less); if (any(aSpot < vec2f(0.5)) || any(aSpot > size - 0.5)) { return vec4f(0.0); }
  am = -textureLoad(seenSmall, vec2i(aSpot), 0).a; if (am <= 0.0 || am >= nigh) { return vec4f(0.0); }
  let aUv = aSpot / size;
  return vec4f(textureSampleLevel(seenSmall, linearSampler, aUv, 0.0).rgb, clamp(min(min(aUv.x, aUv.y), min(1.0 - aUv.x, 1.0 - aUv.y)) / 0.05, 0.0, 1.0));
}
// (mirrorMet, mirrorOver: what the walk met and how much of it counts, mirrorMet of the picture alone. MIRROROVER WALKS THIS FRAME'S OWN DEPTH, ALL THAT
// STANDS IN IT, at its own pixels: for what is drawn behind all that stands and reads it, a water, whose sky is its own (lib/water).
// fine: the share of it that counts. count: its steps, out by their square, the same at every pixel at dots 0, as the library's mirrors ask them: begun at sixteen lengths (1) they are dots on a still mirror. ONE OVER THE METERS ALONG THE EYE'S WAY IS A STRAIGHT LINE ACROSS THE PICTURE: a step is a product, a division and a read. At nought the way meets the horizon)
${walk(false)}
fn mirrorOverAt(p: vec2f, size: vec2f) -> f32 { return 1.0 - textureLoad(depth, vec2i(clamp(p, vec2f(0.0), size - 1.0)), 0); }
${walk(true)}
// (skyAlong_: the lighting environment, kept for a way asked of it again: a look's second mirror of one face)
var<private> skyOf_: vec3f;
var<private> skyHas_: vec4f;
fn skyAlong_(way: vec3f) -> vec3f {
  if (skyHas_.w < 0.5 || any(bitcast<vec3u>(skyHas_.xyz) != bitcast<vec3u>(way))) { skyOf_ = environment(way); skyHas_ = vec4f(way, 1.0); }
  return skyOf_;
}
// (ONE CALL of mirrorOpen: a driver lays a function again at each call)
fn mirrored(${FACE}, way: vec3f, rough: f32) -> vec3f {
  // Measure the blur on the full display. A coarser frame must not turn rough paint into a mirror.
  var got = vec4f(0.0);
  if (isEye) {
    let fine = saturate(4.0 - log2(max(rough * abs(seenBy().reach.y) * (mainCamera.display.y * ${textures.seenSmall.size}), 1.0)));
    if (fine > 0.0) { got = mirrorMet(at, normal, way, rough, fine, 0.0, ${STEPS}); if (got.a >= 1.0) { return got.rgb; } }
  }
  return mix(mirrorOpen(at, way, rough, keptOn_(at, normal)), got.rgb, got.a);
}
// (the way a mirror at a place sends the eye's look on; and the sun's glint along such a way, through its shadow)
fn mirrorWay(${FACE}) -> vec3f {
  if (!isEye) { return reflect(eyeWay_(at), normal); }
  return reflect(select(normalize(at - mainCamera.at), mainCamera.forward, mainCamera.fov == 0.0), normal);
}
// (THE LIGHTS' GLINTS ARE THE MAIN CAMERA'S: a pass with a camera of its own holds none, and one call each of the lamps, the sun's shadow and the light come round to a face. A driver lays a
// function again at each call: a part's program of such a camera held three of each, for points of light in a picture of a picture)
fn lampsShow_(at: vec3f, normal: vec3f, way: vec3f, rough: f32) -> vec3f { if (isEye) { return lampsAt(at, normal, way, rough); } return vec3f(0.0); }
fn solarLobe_(way: vec3f, rough: f32, facing: f32) -> f32 {
  let radius = 0.5 * lightNow.sunAngle;
  return grained_(facing, rough) * glint(way, lightNow.toSun, rough * rough + radius * radius);
}
fn sunGlint(${FACE}, way: vec3f, rough: f32) -> vec3f {
  if (isEye) {
    let flat = lightNow.flat > 0.5;
    if (!sunIs_() | !(flat | (dot(normal, lightNow.toSun) > 0.0))) { return vec3f(0.0); }
    var lit = 0.0;
    if (flat) { lit = flatFrom(0, at.xy); } else { lit = sunShade_(at, normal); }
    if (lit <= 0.0) { return vec3f(0.0); }
    var sun = lightNow.sun; if (partTold > 0.25) { sun = mix(sun, softFill_(sun), min(2.2 * partTold, 1.0)); }
    return sun * (lit * solarLobe_(way, rough, select(dot(normal, lightNow.toSun), 1.0, flat)));
  }
  return vec3f(0.0);
}
// (what a mirror that rough sends the eye, white: every light's glint and what lies along its way)
fn reflection(at: vec3f, normal: vec3f, roughness: f32) -> vec3f {
  let way = mirrorWay(at, normal); let rough = roughness * roughness;
  return (lampsShow_(at, normal, way, rough) + mirrored(at, normal, way, rough) + sunGlint(at, normal, way, rough)) * partOpen(normal);
}

fn castShadow(c: VertexOutput) -> bool { return true; }

// First-order diffuse irradiance from skies.js. A zero normal gives the spherical mean.
fn skyOn(n: vec3f) -> vec3f {
  let v = vec4f(1.0, n);
  return max(vec3f(0.0), vec3f(dot(v, skySH[0]), dot(v, skySH[1]), dot(v, skySH[2])));
}
// Sky irradiance blurs the horizon. A polished surface sees the lighting environment along the reflected ray.
fn skyReflect_(way: vec3f, rough: f32) -> vec3f {
  let wide = skyOn(way);
  if (rough >= ${SKY_SPREAD}) { return wide; }
  return mix(min(skyAlong_(way), vec3f(${DISC}.0)), wide, smoothstep(0.0, ${SKY_SPREAD}, rough));
}
fn skylight(normal: vec3f) -> vec3f { return skyOn(normal) * partOpen(normal); }
// (irradiance where no shape says it, the linker: none, and the sky's share)
fn openAt(at: vec3f, normal: vec3f) -> vec4f { return vec4f(0.0, 0.0, 0.0, skyShare(at + normal * 0.06)); }
// (keptOn_: irradiance, kept for a face asked of it twice: \`specular\`, \`ambient\`)
var<private> keptOf: vec4f;
var<private> keptHas: vec4f;
var<private> keptFaced: vec3f;
fn keptOn_(at: vec3f, normal: vec3f) -> vec4f {
  if (keptHas.w < 0.5 || any(bitcast<vec3u>(keptHas.xyz) != bitcast<vec3u>(at)) || any(bitcast<vec3u>(keptFaced) != bitcast<vec3u>(normal))) { keptOf = irradiance(overFoot_(at, normal), normal) * underfoot_(at, normal); keptHas = vec4f(at, 1.0); keptFaced = normal; }
  return keptOf;
}
fn keptOn__once(${FACE}) -> bool { return true; }
// (WHAT LOOKS DOWN ON A PERSON HAS THE LIGHT OF WHERE IT IS: a cell's step along its face, under a sole, is in the floor or below it, and a sole's rim over a thin floor had the light of the room or the sky beneath)
fn overFoot_(${FACE}) -> vec3f { if (partTold <= 0.0) { return at; } return vec3f(at.x, at.y + 0.25 * max(-faced_(normal).y, 0.0), at.z); }
// (the round a mirror's way, sky shut out; a game's own camera: the face's own; irradiance unsaid: none)
fn mirrorRound_(at: vec3f, way: vec3f, kept: vec4f) -> vec3f { if (!irradiance_said) { return vec3f(0.0); } if (isEye) { return irradiance(overFoot_(at, way), way).rgb * (1.0 - kept.a); } return kept.rgb * (1.0 - kept.a); }
// WHAT CHANGES SLOWLY ACROSS THE PICTURE IS ASKED ONCE A SQUARE, its pictures' texel (page), two pixels wide, on a denser glass two of the page's, by uv (camera.resolution binds its own row): a stored surface's share of sun, lamps and
// round at its pixel nearest the eye (storedNear_; none under open sky; wider: four gathers half a square apart, and the nearest of them that stored one): one a page's pixel wide before another is always one. WHERE ONE LIES A TENTH OF THE WAY BEHIND ANOTHER, THE SQUARES TAKE TURNS as a chessboard's fields: the nearest, the farthest, so a pixel of either has its own among its four (all the nearest: grass between two legs had the legs' shade).
// The squares hold diffuse bounce and sky visibility, direct lamp light and sun visibility,
// and reflected room light. The guide stores the surface normal and depth in x and lamp highlights with their roughness in y.
// WHAT NO LIGHT OF THE WORLD READS IS IN NO LETTER OF THESE (the linker's name_asked); a picture read for it alone none draws (lamps asked, no sun's shade);
// NO LAMP, NO ROUND SAID: gatheredOpen, each share's lack of one; gatheredNear, the square.
struct Gathered_ { gatheredRound: vec4f, gatheredLamps: vec4f, gatheredSent: vec4f, gatheredBy: vec2u }
const weighs = vec3f(0.2126, 0.7152, 0.0722);
// (a word: a surface's way, a byte each way over the octahedron from 1, nought facing none; one over its meters, a half float; a flat camera's share of depth, whole)
// Perspective depth is positive. Its unused sign bit certifies that the
// contributing lamps had no occlusion. Four such samples on the same
// surface let sharp highlights reuse visibility without more shadow reads.
var<private> lampSight_: i32;
fn squareBy_(z: f32, v: vec3f) -> u32 {
  let m = abs(v.x) + abs(v.y) + abs(v.z); var q = vec2u(0u);
  if (m > 0.0001) { var o = v.xy / m; if (v.z < 0.0) { o = (1.0 - abs(o.yx)) * select(vec2f(-1.0), vec2f(1.0), o >= vec2f(0.0)); } q = vec2u(o * 127.0 + 128.5); }
  var far = pack2x16float(vec2f(z, 0.0)); if (lamp_said && lampsShow__asked && lampSight_ == 0) { far |= 32768u; } if (camera.fov == 0.0) { far = u32(saturate(z) * 65535.0 + 0.5); } return q.x | (q.y << 8u) | (far << 16u);
}
struct Open_ { gatheredOpen: vec4f, gatheredNear: u32 }
fn gathers(p: Pixel) -> Gathered_ { if (${GIVEN}) { return gathersAt_(p); } return Gathered_(); }
fn gathersOpen(p: Pixel) -> Open_ { if (${GIVEN}) { return Open_(); } let g = gathersAt_(p); return Open_(vec4f(1.0 - g.gatheredLamps.a, 1.0 - g.gatheredRound.a, 0.0, 0.0), g.gatheredBy.x); }
fn which4_(v: vec4f, a: f32) -> u32 { return select(select(select(3u, 2u, v.z == a), 1u, v.y == a), 0u, v.x == a); }
fn least4_(v: vec4f) -> f32 { return min(min(v.x, v.y), min(v.z, v.w)); }
fn farther_(p: vec2u, near: f32, far: f32) -> bool { return ((p.x ^ p.y) & 1u) == 1u && select((0.9 - 0.9 * near) > (1.0 - far), (far - near) * camera.deep_ > 0.5, camera.fov == 0.0); }
fn gathersAt_(p: Pixel) -> Gathered_ {
  let n = vec2f(textureDimensions(depth)); let f = abs(bitcast<vec2f>(p.px | vec2u(0x4b000000u)) - 8388608.0); let k = max(0.5 * n * select(p.uv, camera.viewport.xy + p.uv * camera.viewport.zw, camera.layer_ > 0.5) / (f + 0.5), vec2f(1.0)); let c = f * 2.0 * k + 0.5; var b = vec4u(vec2u(c), 0u, 0u); var s: Stored_;
  var a = b.xy; var r = textureGather(depth, nearestSampler, vec2f(a + 1u) / n); var m = vec4f(1.0); var back: bool; var near: f32; var far: f32;
  // (two pixels across: one gather. Wider: the farthest of all sixteen, not of four nearest blades hiding shaded ground)
  if max(k.x, k.y) > 1.001 {
    b = vec4u(a, vec2u(c + k)); let u = vec4f(b + 1u) / n.xyxy;
    let g = mat4x4f(r, ${["zy", "xw", "zw"].map((at) => `textureGather(depth, nearestSampler, u.${at})`).join(", ")}); let d = transpose(g);
    m = min(min(d[0], d[1]), min(d[2], d[3])); let e = max(max(fract(d[0]), fract(d[1])), max(fract(d[2]), fract(d[3])));
    near = least4_(m); far = most4_(e); back = farther_(p.px, near, far); let q = which4_(select(m, e, back), select(near, far, back));
    a = select(b.xy, b.zw, vec2<bool>((q & 1u) == 1u, q > 1u)); r = g[q];
  } else { near = least4_(r); m.x = near; far = most4_(fract(r)); back = farther_(p.px, near, far); }
  // Partial ties follow storedNear_. Only rotate when the whole square has equal depth.
  if !(near < 1.0) { discard; return Gathered_(); }
  if back | all(a + 1u < textureDimensions(depth)) {
    let j = select(select(select(1u, 0u, r.x == near), 2u, r.z == near), 3u, r.w == near);
    // Rotate ties so a regular finish pattern cannot vanish in every square.
    var pick = j;
    if (lamp_said && lampsShow__asked && isEye) { let tie = (p.px.x & 1u) | ((p.px.y & 1u) << 1u); pick = select(j, tie, all(r == vec4f(near))); }
    let i = select(pick, which4_(fract(r), far), back); s = storedAt_(a + vec2u(vec2(i - 1u < 2u, i < 2u)));
  }
  for (var i = 0; i < 4 && !s.is; i++) {
    let l = least4_(m); if !(l < 1.0) { break; }
    let k = which4_(m, l); m = select(m, vec4f(1.0), vec4u(0u, 1u, 2u, 3u) == vec4u(k)); s = storedNear_(select(b.xy, b.zw, vec2<bool>((k & 1u) == 1u, k > 1u)));
  }
  if (!s.is) { discard; return Gathered_(); }
  asked_ = 2.0 * tan(0.5 * camera.fov) * k.y * camera.deep_ / (n.y * camera.viewport.w * s.z); return gathered_(true, s.at, s.normal, s.rough, s.z);
}
fn gathered_(is: bool, at: vec3f, normal: vec3f, rough: f32, z: f32) -> Gathered_ {
  if (!is) { return Gathered_(vec4f(0.0, 0.0, 0.0, 1.0), vec4f(0.0, 0.0, 0.0, 1.0), vec4f(0.0), vec2u(0u)); }
  var matte = vec3f(0.0); var kept = vec4f(0.0, 0.0, 0.0, 1.0); var round = vec3f(0.0); var sun = 0.0;
  // (the sun's shade first: no read of it holds the lamps' or the round's light)
  if (sunShade__asked) {
    let face = faced_(normal);
    if ((lightNow.flat < 0.5) & sunIs_() & (dot(face, lightNow.toSun) > -reach_())) { sun = sunShades(at, face); if (sun > 0.0) { sun *= fogShadow(at) * cloudShadow(at); } }
  }
  let way = mirrorWay(at, normal);
  var gloss = 0u;
  if (isEye && lampsShow__asked) {
    // Compress each HDR channel into one byte. lamplight reuses this lamp walk.
    let v = sqrt(max(lampsAt(at, normal, way, rough * rough), vec3f(0.0)));
    gloss = pack4x8unorm(vec4f(v / (1.0 + v), rough));
  }
  if (lamplight_asked || lampsShow__asked) { matte = lamplight(at, normal); }
  if (keptOn__asked) {
    if (irradiance_said && mirrorRound__asked && isEye) {
      if (roundSent__said) {
        if (rough <= 0.6 && all(faced_(way) == faced_(normal))) { roundWay_ = way; }
        kept = irradiance(overFoot_(at, normal), normal);
        if (kept.a < 1.0) { round = select(roundSent_, kept, rough > 0.6 || roundSent_.a <= 0.0).rgb * (1.0 - kept.a); }
      } else {
        var along = vec4f(0.0); var more = false;
        for (var t = 0; t < 2; t++) { if (t < 1 || more) { ${roundText} } else { break; } }
      }
    } else { kept = irradiance(overFoot_(at, normal), normal); }
    kept *= underfoot_(at, normal);
  }
  return Gathered_(kept, vec4f(matte, sun), vec4f(round, 0.0), vec2u(squareBy_(z, normal), gloss));
}
var<private> gatheredA: vec4f;
var<private> gatheredB: vec4f;
var<private> gatheredC: vec4f;
var<private> gatheredLow: f32;
var<private> glossAt_: vec2f;
var<private> glossBy_: vec4f;
// lightsBy_: a pixel's own of the four squares round it, each by how far its surface is the pixel's: one over the meters, its way. ALL FOUR: the sampler mixes them, a read each, ASKED AHEAD OF THE FOUR'S SUMS; else each row by what they are, the rows by both: one test. NONE: the four a square up, down, before, behind, till one is of it. gatheredOpen's MIX IS READ FIRST: lacks are nought to one, so nought, or the sun's one, is each square's: none read.
// Save the interpolated coordinates until a reflective material actually needs the room light.
// (depth, normal: litAt_'s. One over the meters: straight over a plane's picture. A twentieth apart: two surfaces; a flat camera's share, two steps.
// A square's way: 127ths over the octahedron, folded facing down, past its corner facing none. ONLY HOW THE FOUR STAND TO EACH OTHER IS READ: four of one way, by depth. Whole numbers: single_'s bits. WHERE NONE IS OF THE SURFACE THE ONE LEAST FAR OFF IS TAKEN: level with far grass each second row of it found none of its own, and beside a leg had the leg's shade)
// (A PLACE IS IN SQUARES. gatheredIn_, a draw's: the window's last middle, a square's step over a pass's pictures, one size. a: a row's first middle; off it the edge)
// (A SQUARE'S LIGHT LIES WHERE IT WAS ASKED: at its pixel nearest the eye (gathersAt_), the one of its corners a surface leans to the eye by, which the pixel's own normal says across and down the glass. Laid at the square's middle, a ground's light lay half a pixel up the glass and half aside: the edge of a shadow along a street 1.5 pixels off its place, read, and far off, where a row is no square's neighbour by depth, each second row had the row before's)
fn squaresAre_(w: vec4u, z: f32, normal: vec3f) -> vec4f {
  var off = vec4f(0.0); let k = vec4u(0x4b000000u);
  if (camera.fov == 0.0) { off = abs(abs(bitcast<vec4f>((w >> vec4u(16u)) | k) - 8388608.0) / 65535.0 - z) * 32768.0; } else { let d = abs(vec4f(unpack2x16float(w.x).y, unpack2x16float(w.y).y, unpack2x16float(w.z).y, unpack2x16float(w.w).y)); off = abs(d - z) * 20.0 / max(d, vec4f(z)); }
  let off2 = off * off; let by = 0.0001 / (1.0 + off2 * off2) + max(1.0 - off, vec4f(0.0)); let way = w & vec4u(65535u); if (all(way == way.xxxx)) { return by; }
  var x = bitcast<vec4f>((way & vec4u(255u)) | k) - 8388736.0; var y = bitcast<vec4f>((way >> vec4u(8u)) | k) - 8388736.0; let a = 127.0 - abs(x); let b = 127.0 - abs(y); let up = a - abs(y); x = clamp(x, -b, b); y = clamp(y, -a, a);
  let turn = max(select(x * normal.x + y * normal.y + up * normal.z, vec4f(0.0), up < vec4f(-128.0)), vec4f(0.0)); let turn2 = turn * turn / (x * x + y * y + up * up); let turn4 = turn2 * turn2;
  return by * (0.01 + turn4 * turn4);
}
fn lightsBy__gathered(px: vec2u, z: f32, normal: vec3f) { lightsMixed_(px, z, normal); }
fn gatheredAt_(at: vec2f) -> mat2x4f {
  if (${GIVEN}) { var a = vec4f(0.0, 0.0, 0.0, 1.0); var b = a; if (keptOn__asked) { a = textureSampleLevel(gatheredRound, linearSampler, there_(at), 0.0); } if (lamplight_asked || sunShade__asked || lampsShow__asked) { b = textureSampleLevel(gatheredLamps, linearSampler, there_(at), 0.0); } return mat2x4f(a, b); }
  let o = textureSampleLevel(gatheredOpen, linearSampler, there_(at), 0.0); return mat2x4f(vec4f(0.0, 0.0, 0.0, 1.0 - o.g), vec4f(0.0, 0.0, 0.0, 1.0 - o.r));
}
fn gatheredBy_(at: vec2f) -> vec4u { if (${GIVEN}) { return textureGather(0, gatheredBy, nearestSampler, there_(at)); } return textureGather(0, gatheredNear, nearestSampler, there_(at)); }
fn glintsBy_() -> vec4u { if (${GIVEN}) { return textureGather(1, gatheredBy, nearestSampler, there_(glossAt_)).wzxy; } return vec4u(0u); }
fn gatheredIn_() -> vec4f { if (${GIVEN}) { let n = vec2f(textureDimensions(gatheredRound)); return vec4f(n - 0.5, gatheredRound_uv_(vec2f(0.5)) / (0.5 * n)); } let n = vec2f(textureDimensions(gatheredOpen)); return vec4f(n - 0.5, gatheredOpen_uv_(vec2f(0.5)) / (0.5 * n)); }
fn lightsMixed_(px: vec2u, z: f32, normal: vec3f) { if (keptOn__asked || sunShade__asked || lamplight_asked || lampsShow__asked || mirrorRound__asked) {
  let n = gatheredIn_(); let k = vec2u(0x4b000000u); let sq = min((n.xy + 0.5) / abs(bitcast<vec2f>(textureDimensions(depth) | k) - 8388608.0), vec2f(0.5)); var at = abs(bitcast<vec2f>(px | k) - 8388607.5) * sq + select(0.5 * sq - 0.5, 0.5 - 0.5 * sq, vec2f(dot(normal, camera.right), -dot(normal, camera.up)) >= vec2f(0.0));
  // (OFF EVERY MIDDLE BY A HUNDREDTH OF A SQUARE: each of the four has a share of the mix, so what it says of all is said of each. On a middle it was one square's alone: a lit blade's, and the ground in shade behind it had sunlit dots and lines a pixel wide)
  var a = floor(at + 0.5) - 0.5; at = a + clamp(at - a, vec2f(0.01), vec2f(0.99)); var uv = min(at, n.xy) * n.zw; var c = vec4f(uv, uv); var low = 0.0;
  var m: mat2x4f;
  if (!(${GIVEN})) { m = gatheredAt_(uv); gatheredA = m[0]; gatheredB = m[1]; if ((m[0].a == 1.0) & (fract(m[1].a) == 0.0)) { return; } }
  if (lamp_said && lampsShow__asked) {
    let f = at - a; let g = 1.0 - f;
    glossBy_ = vec4f(g.x, f.x, g.x, f.x) * vec4f(g.yy, f.yy);
  }
  var need = false; if (${GIVEN}) { need = true; }
  // (a device read short, by the line of now.js, as its program is made: the four squares' mix as the sampler gives it, no square weighed by how far its surface is the pixel's)
  if (gpuBenchmark <= ${Math.min(dear.benchmark, 3.4028234e38)}) {
    let guide = gatheredBy_((a + 0.5) * n.zw).wzxy; var is = squaresAre_(guide, z, normal); var most = most4_(is);
    if ((most < 0.000102) | !(min(min(is.x, is.y), min(is.z, is.w)) > 0.5 * most)) {
      if (most < 0.000102) {
        let own = at; let s = select(vec2f(-1.0), vec2f(1.0), at - a >= vec2f(0.5));
        for (var i = 0u; i < 2u && most < 0.000102; i++) { let at2 = clamp(own + select(vec2f(s.x, 0.0), vec2f(0.0, s.y), i == 0u), vec2f(0.0), n.xy - 0.01); let a2 = floor(at2 + 0.5) - 0.5; let is2 = squaresAre_(gatheredBy_((a2 + 0.5) * n.zw).wzxy, z, normal); let most2 = most4_(is2); if (most2 > most) { at = at2; a = a2; is = is2; most = most2; } }
      }
      let f = at - a; let g = 1.0 - f; let by = is * vec4f(g.x, f.x, g.x, f.x) * vec4f(g.yy, f.yy);
      if (lamp_said && lampsShow__asked) { glossBy_ = by; }
      let rows = by.xz + by.yw; low = rows.y / max(rows.x + rows.y, 1.0e-30); c = min(vec4f(a.x + by.y / max(rows.x, 1.0e-30), a.y, a.x + by.w / max(rows.y, 1.0e-30), a.y + 1.0), n.xyxy) * n.zwzw;
      if (low <= 0.002) { low = 0.0; } else if (low >= 0.998) { c = vec4f(c.zw, c.zw); low = 0.0; }
      need = true;
    } else {
      if (lamp_said && lampsShow__asked && camera.fov > 0.0 && all(guide >= vec4u(0x80000000u))) { lampSight_ = 1; }
    }
  }
  if (need) { m = gatheredAt_(c.xy); if (low > 0.0) { m = m * (1.0 - low) + gatheredAt_(c.zw) * low; } }
  if (lamp_said && lampsShow__asked) { glossAt_ = (a + 0.5) * n.zw; }
  gatheredC = c; gatheredLow = low; gatheredA = m[0]; gatheredB = m[1];
} }
fn sunShade__gathered(${FACE}) -> f32 { return gatheredB.a; }
// (A ROUND WORLD'S PLAIN FACE: one test, 3 sums; \`&\`, \`|\` lay none, \`&&\` 1. A dark sun's light is nought)
fn plain__gathered() -> bool { return (partTold <= 0.0) & !(lightNow.flat > 0.5); }
fn keptOn__gathered(${FACE}) -> vec4f { return gatheredA; }
fn mirrorRound__gathered(at: vec3f, way: vec3f, kept: vec4f) -> vec3f { return sentRound_(); }
fn sentRound_() -> vec3f {
  if (!irradiance_said) { return vec3f(0.0); }
  let c = textureSampleLevel(gatheredSent, linearSampler, there_(gatheredC.xy), 0.0).rgb;
  if gatheredLow > 0.0 { return mix(c, textureSampleLevel(gatheredSent, linearSampler, there_(gatheredC.zw), 0.0).rgb, gatheredLow); }
  return c;
}
fn lamplight_gathered(${FACE}) -> vec3f { return gatheredB.rgb; }
fn lampsShow__gathered(${FACE}, way: vec3f, rough: f32) -> vec3f {
  if (rough >= 0.99 || !any(gatheredB.rgb > vec3f(0.0))) { return vec3f(0.0); }
  let v = glintsBy_();
  let colors = transpose(mat4x4f(unpack4x8unorm(v.x), unpack4x8unorm(v.y), unpack4x8unorm(v.z), unpack4x8unorm(v.w)));
  let guide = gatheredBy_(glossAt_).wzxy;
  let key = vec4i(i32(squareBy_(0.0, normal) & 65535u));
  let oct = vec4i(guide & vec4u(65535u));
  let dx = (oct & vec4i(255)) - (key & vec4i(255));
  let dy = (oct >> vec4u(8u)) - (key >> vec4u(8u));
  // Normalizing an octahedral face can stretch distances by 3. A mirror
  // turns twice as far as its normal. Weight by the GGX angular width.
  let radius = rough * (127.0 / 6.0);
  let x = max(abs(dx) - vec4i(1), vec4i(0)); let y = max(abs(dy) - vec4i(1), vec4i(0));
  let angular = (1.0 + radius * radius) / (1.0 + radius * radius + vec4f(x*x + y*y));
  // GGX uses squared roughness. Its first nonzero step here is (1/255)^2.
  let r0 = max(rough, 1.0 / 65025.0);
  let r1 = max(colors[3] * colors[3], vec4f(1.0 / 65025.0));
  let peak = min(vec4f(r0), r1) / max(vec4f(r0), r1);
  let lobe = angular * peak;
  // Evaluate this pixel when no sampled finish overlaps to one step of the packed color.
  if (all(peak * peak < vec4f(1.0 / 255.0))) { return lampsAt(at, normal, way, rough); }
  let w = glossBy_ * lobe * lobe;
  let total = dot(w, vec4f(1.0));
  if (total > 0.0) {
    let q = vec3f(dot(colors[0], w), dot(colors[1], w), dot(colors[2], w));
    let r = q / max(total - q, vec3f(total / 255.0));
    return r * r;
  }
  return vec3f(0.0);
}
var<private> throughA: vec4f;
var<private> throughB: vec4f;
fn sunShade__through(${FACE}) -> f32 { return throughB.a; }
fn keptOn__through(${FACE}) -> vec4f { return throughA; }
fn mirrorRound__through(at: vec3f, way: vec3f, kept: vec4f) -> vec3f { return throughA.rgb * (1.0 - kept.a); }
fn lamplight_through(${FACE}) -> vec3f { return throughB.rgb; }
// A broad key preserves the shape of a shaded face when diffuse sky light varies little.
fn keyed_(${FACE}) -> f32 {
  if (partTold <= 0.0 || lightNow.flat > 0.5) { return 1.0; }
  var side = 0.0; if (sunIs_()) { side = dot(normal, lightNow.toSun); } let turned = smoothstep(0.1, 1.0, 0.5 + 0.264 * (normal.y + side) - 0.231 * dot(normal, eyeWay_(at)));
  return mix(1.0, 0.35 + 0.9 * turned, 0.85 * takes_());
}
fn ambient(at: vec3f, normal: vec3f) -> vec3f {
  if (${otherDirect}) { return ambient_plainer(at, normal); }
  let kept = keptOn_(at, normal); var sum = kept.rgb; if (plain_() & (kept.a > 0.0)) { return (sum + skyOn(normal) * kept.a) * partOpen(normal); }
  if (kept.a > 0.0) { sum += skyOn(select(normal, vec3f(0.0, 1.0, 0.0), lightNow.flat > 0.5)) * kept.a; }
  if (partTold <= 0.0) { return sum * partOpen(normal); }
  // (what comes from all round goes in on every side and comes out mixed, nearer white than the sky over it: white is white in its own shade.
  // OUT OF THE SUN'S REACH AN EYE OPENS TO WHO STANDS THERE: the darker what they send back, the more it is lifted, by a root of how far under a quarter of white it is, flesh by four ninths and hair by a fifth, or a dark face in shade, and by night, is a hole with eyes; dark cloth is dark there, and its form is the light its edges take (edged_); and flesh by more of its own color, by how much red its tone sends back (partBlood: where skin is pale its blood shows through, half of it; tan and brown a tenth: at six tenths they were brick red, and a pale face with a tenth was ash). All of it as the glass shows it, and never past their own tone in a white light. lit: how much of them the sun lights, where none is added, and half lit nearly all: a cheek the sun only grazes was grayer than the neck in shade)
  var fell = mix(sum, dot(sum, weighs) * vec3f(1.04, 1.0, 0.94), 0.85 * takes_()); let shows = max(dot(fell, weighs) * eyeOpen_(), 0.0001); let key = keyed_(at, normal); fell *= key * opened_(normal) * edged_(at, normal);
  var lit = 0.0; let sun = dot(lightNow.sun, weighs); if (sun > 0.0) { lit = saturate(1.5 * min(sun, 1.0) * dot(softly_(facing_(normal, lightNow.toSun)), weighs) * sunShade_(at, normal)); }
  if (partTold > 0.25) { let away = saturate(1.0 - key); fell *= 1.0 + (partGive - dot(partGive, weighs)) * (partBlood + partLives * max(14.0 - 35.0 * partLuma, 0.0) * away * away) * (1.0 - lit * lit); }
  return fell * mix(clamp(pow((0.25 + 3.4 * partLives * partLuma) / max(shows * partLuma, 0.0001), select(select(0.2, 0.0, wove_()), 0.44, partTold > 0.25)), 1.0, max(1.0 / shows, 1.0)), 1.0, lit);
}
fn lightAt(at: vec3f) -> vec4f {
  return vec4f(0.25 * lampsRound(at)[0].xyz, skyShare(at));
}
// THE PICTURE A MIRROR'S WAY IS WALKED ACROSS, read backwards by the eye's own lens (Seen: its glass's middle, and how far a meter
// aside reaches across it a meter out, each way). seenSmall: a texel's light (rgb; none where no number) and its meters along the eye's way
// (a; 60000: the sky; ALL OF IT, UNREAD, WHERE NO WAY IS WALKED: a flat place, an eye of no depth). seenSoft: a quarter as fine each way,
// a texel the mean of sixteen of seenSmall's. DRAWN BEHIND THE SCENE (late), its light and depth still near a GPU: a mirror reads the frame before's.
// THE EYE THAT DREW IT LIES IN SEENSOFT'S LAST ROW (seenKept_; seenEye_: its four texels: forward and the lens; right and the place's number; where it stood, whole meters of 1,024 and the rest): the frame before's, or an older
// one's where no mirror was on the glass since. Walked by this frame's eye, what a turning eye mirrored lay where it had stood on the glass.
struct Seen { at: vec3f, forward: vec3f, right: vec3f, up: vec3f, middle: vec2f, reach: vec2f }
fn seenFrom_(at: vec3f, forward: vec3f, right: vec3f, t: f32) -> Seen {
  let half = 0.5 * mainCamera.viewport.zw;
  return Seen(at, forward, right, cross(right, forward), mainCamera.viewport.xy + half, half / vec2f(t * mainCamera.resolution.x / mainCamera.resolution.y, -t));
}
fn seenBy() -> Seen { return seenFrom_(mainCamera.at, mainCamera.forward, mainCamera.right, tan(mainCamera.fov * 0.5)); }
fn seenEye_(k: u32) -> vec4f {
  var is = array<vec4f, 4>(vec4f(mainCamera.forward, tan(mainCamera.fov * 0.5)), vec4f(mainCamera.right, f32(mainCamera.space & 1023u)), vec4f(floor(mainCamera.at) - 1024.0 * floor(mainCamera.at / 1024.0), 0.0), vec4f(fract(mainCamera.at), 0.0));
  return is[min(k, 3u)];
}
fn seenKept_() -> Seen {
  let low = textureDimensions(seenSoft).y - 1u; let f = textureLoad(seenSoft, vec2u(0u, low), 0); let r = textureLoad(seenSoft, vec2u(1u, low), 0);
  let off = textureLoad(seenSoft, vec2u(2u, low), 0).xyz + textureLoad(seenSoft, vec2u(3u, low), 0).xyz - mainCamera.at;
  return seenFrom_(mainCamera.at + off - 1024.0 * round(off / 1024.0), select(vec3f(0.0), f.xyz, r.w == f32(mainCamera.space & 1023u)), r.xyz, f.w);
}
fn seenLight_(c: vec3f) -> vec3f { return select(c, vec3f(0.0), bitcast<u32>(c.r + c.g + c.b) >= 2139095040u); }
fn seenSmalls(p: Pixel) -> vec4f {
  // (THE INVERTED METERS 1 / m ALONG THE EYE'S WAY, as the walk counts them: 0 sky, positive geometry, negative moving air for mirrorAir_)
  if (lightNow.flat > 0.5 || mainCamera.fov == 0.0) { return vec4f(0.0); }
  let uv = (vec2f(p.px) + 0.5) / seenSize_(); let far = textureLoad(depth, vec2i(uv * vec2f(textureDimensions(depth))), 0); let c = seenLight_(scene(uv).rgb); var m = meters(far, mainCamera); var inv = 0.0;
  if (m >= 60000.0) { let air = airFar_(uv); if (air > 0.0) { inv = -length(seenWay(uv, seenBy())) / max(air, 0.001); } } else { inv = 1.0 / max(m, 0.001); }
  return vec4f(c, inv);
}
fn seenSofts(p: Pixel) -> vec4f {
  if (p.px.y + 1u == textureDimensions(seenSoft).y) { if (lightNow.flat > 0.5 || mainCamera.fov == 0.0) { return vec4f(0.0); } return seenEye_(p.px.x); }
  // (no sky in it: a mirror's own sky lies beside it, and a pine's light mixed with the sky's is a pale pine. a: how much of it stands, moving air too)
  let wide4 = 0.5 / vec2f(textureDimensions(seenSoft)); let uv = (2.0 * vec2f(p.px) + 1.0) * wide4; ${QUARTERS.map((q, k) => `let t${k} = uv + ${q} * wide4;`).join(" ")}
  // (a read lies where four of its texels meet: their light's mean, counted where two stand. A BLOCK'S READS ARE ASKED TOGETHER, behind no test: a thread waits once)
  ${QUARTERS.map((_, k) => `let m${k} = textureGather(3, seenSmall, linearSampler, t${k}); let c${k} = textureSampleLevel(seenSmall, linearSampler, t${k}, 0.0).rgb;`).join(" ")}
  var on = vec4f(${QUARTERS.map((_, k) => `dot(vec4f(m${k} > vec4f(0.0)), vec4f(1.0))`).join(", ")}) >= vec4f(2.0); var stands = dot(vec4f(on), vec4f(0.25));
  if (stands == 0.0) { if (dot(vec4f(${QUARTERS.map((_, k) => `m${k} < vec4f(0.0)`).join(") + vec4f(")}), vec4f(1.0)) < 8.0) { return vec4f(0.0); } stands = 1.0; on = vec4<bool>(true); }
  return vec4f(0.25 * (${QUARTERS.map((_, k) => `select(vec3f(0.0), c${k}, on[${k}])`).join(" + ")}), stands);
}
fn seenWay(uv: vec2f, s: Seen) -> vec3f {
  let off = (uv - s.middle) / s.reach;
  return s.forward + s.right * off.x + s.up * off.y;
}
// THE SKY is a game's own to say; this plain one is the start: blue by day as bright as its sun, dark by night.
struct SkyNow { toSun: vec4f, sun: vec4f }
var<uniform> skyNow: SkyNow;
fn sky(direction: vec3f) -> vec3f { return skyPlain_(direction); }
fn skyPlain_(direction: vec3f) -> vec3f {
  let day = skyNow.toSun.w; let high = mix(vec3f(0.0012, 0.002, 0.007), vec3f(0.06, 0.17, 0.52), day); let low = mix(vec3f(0.004, 0.007, 0.018), vec3f(0.42, 0.58, 0.84), day);
  // (under the horizon, where the first mix is low whole, it dims to three tenths: one factor)
  return mix(low, high, pow(max(direction.y, 0.0), 0.42)) * (0.3 + 0.7 * smoothstep(-0.3, 0.0, direction.y));
}
fn environment(direction: vec3f) -> vec3f { return sky(direction); }
fn fogShadow(at: vec3f) -> f32 { return 1.0; }
fn cloudShadow(at: vec3f) -> f32 { return 1.0; }
// A FACE IN A WORLD WITH NO fn lit OF ITS OWN IS LIT BY THIS, and seen through the world's air (lib/fog).
fn lighted_(color: vec3f, at: vec3f, normal: vec3f) -> vec3f { return fogged(color * (sunlight(at, normal) + lamplight(at, normal) + ambient(at, normal)), at); }
// Direct light uses the same preintegrated sky and BRDF as a stored surface.
fn specular_plainer(at: vec3f, normal: vec3f, roughness: f32, f0: vec3f) -> vec3f {
  if (roughness >= 1.0 && all(f0 <= vec3f(0.04))) { return vec3f(0.0); }
  let way = mirrorWay(at, normal);
  let rough = roughness * roughness;
  let sun = lightNow.sun * solarLobe_(way, rough, dot(normal, lightNow.toSun));
  var lamps = vec3f(0.0);
  // Fade out a broad, weak reflection when its peak (F0 / (pi * rough²))
  // falls to the reflectance of a dielectric. Keep strong metal glints.
  let peak = saturate(max(f0.r, max(f0.g, f0.b)) / 0.04 - 3.14159265 * rough * rough);
  // A shared call on a matte face uses -1 to skip glints.
  let shine = isEye && peak > 0.0;
  if (shine) { lamps = lampsGlint_(at, normal, way, select(-1.0, rough, shine)) * peak; }
  return (lamps + (skyReflect_(way, rough) + sun) * roofShare_(at)) * partOpen(normal) * mirrorSent(f0, roughness, dot(normal, way), 0.0);
}
// The water shader fills a missed screen trace with its own sky and glint.
fn mirrorOver_plainer(at: vec3f, normal: vec3f, way: vec3f, rough: f32, fine: f32, dots: f32, count: i32) -> vec4f { return vec4f(0.0); }
fn reflection_plainer(at: vec3f, normal: vec3f, roughness: f32) -> vec3f { return specular_plainer(at, normal, roughness, vec3f(1.0)); }
// Direct 3D light has no shadow maps. Flat lighting still uses its wall distances.
var<uniform> roofAt: vec4f;
var<uniform> roofGrid: array<vec4u, 1024>;
fn roofShare_(at: vec3f) -> f32 {
  if (sdf_said && lightNow.roofed > 0.5 && camera.space == u32(roofAt.w)) {
    let uv = at.xz * 0.5;
    let c = vec2u(vec2i(floor(uv))) & vec2u(63u);
    let i = ((c.y & 56u) << 6u) | ((c.x & 56u) << 3u) | ((c.y & 7u) << 3u) | (c.x & 7u);
    let h = unpack4x8unorm(roofGrid[i >> 2u][i & 3u]);
    let w = fract(uv);
    let d = at - roofAt.xyz;
    let edge = 64.0 - max(max(abs(d.x), abs(d.z)), abs(d.y) * 2.0);
    // Mix the four covered fractions. A cliff one sample away cannot put a roof over this place.
    let shut = smoothstep(vec4f(0.25), vec4f(1.0), 63.75 * h - (32.0 + d.y));
    let q = mix(shut.xz, shut.yw, w.x);
    return 1.0 - mix(q.x, q.y, w.y) * saturate(edge / 8.0);
  }
  return 1.0;
}
fn skyShare_plainer(at: vec3f) -> f32 { return roofShare_(at); }
fn sunlight_plainer(${FACE}) -> vec3f { if (lightFlat()) { return lightNow.sun * flatFrom(0, at.xy); } return lightNow.sun * max(0.0, dot(normal, lightNow.toSun)) * roofShare_(at); }
fn ambient_plainer(${FACE}) -> vec3f { return skyOn(select(normal, vec3f(0.0, 1.0, 0.0), lightFlat())) * partOpen(normal) * roofShare_(at); }
fn sunReaches_plainer(at: vec3f) -> f32 {
  if (!sunIs_()) { return 0.0; } return roofShare_(at);
}
fn lightAt_plainer(at: vec3f) -> vec4f { return vec4f(lamplight_plainer(at, vec3f(0.0)), roofShare_(at)); }
fn lamplight_plainer(${FACE}) -> vec3f { return lampsPlain_(at, normal); }
// WHAT A FACE SENDS THE EYE OF ITSELF, beside its matte light: every light's glint and the sky along the mirror's way, the picture apart
// (\`reflection\` walks it, at a pass's cost). f0: what a face that looks at the eye sends, 0.04 of no metal, a metal's own color: more at a
// glancing eye. A glint's spread: the roughness squared, radians. All rough and no metal: none. The sky
// is the game's \`environment\`, which lights the world: its \`sky\` may read pictures, and a program holds sixteen.
// (MOST FACES, plain, no sharper than the sky's mean, PASS ONE TEST: their own arm; sky: first the sharp one)
fn specular(at: vec3f, normal: vec3f, roughness: f32, f0: vec3f) -> vec3f {
  if (${otherDirect}) { return vec3f(0.0); }
  if ((roughness >= 1.0) & all(f0 <= vec3f(0.04))) { return vec3f(0.0); }
  let rough = roughness * roughness; let way = mirrorWay(at, normal); let kept = keptOn_(at, normal);
  var sky = mirrorOpen(at, way, rough, kept);
  let open = partOpen(normal);
  var facing = dot(normal, way); var flesh = 0.0;
  if (partTold > 0.0) { sky = mix(sky, dot(sky, weighs) * vec3f(1.04, 1.0, 0.94), 0.85 * takes_()); }
  if (partTold > 0.25) { facing = mix(1.0, facing, smoothstep(0.5, 1.0, open)); flesh = min(2.2 * goes_(), 1.0); }
  let sun = sunGlint(at, normal, way, rough);
  return (lampsShow_(at, normal, way, rough) + sky + sun) * open * mirrorSent(f0, roughness, facing, flesh);
}
// The default finish of a lit surface also receives a model's materials.
// glossed_ hands the game's own fields to lit when it defines a different surface.
struct Lit { color: vec3f, at: vec3f, normal: vec3f, roughness: f32, metalness: f32, emissive: vec3f }
// (finish_: what \`pbr\` is inside a game's own \`lit\`, link/passes.rs finished: a face with no look of its game's, its air left for that \`lit\`)
fn finish_(color: vec3f, at: vec3f, normal: vec3f, roughness: f32, metalness: f32, emissive: vec3f) -> vec3f {
  let sent = specular(at, normal, roughness, mix(vec3f(0.04), color, metalness));
  let matte = sunlight(at, normal) + lamplight(at, normal) + ambient(at, normal);
  return color * (1.0 - metalness) * matte + sent + emissive;
}
fn lit(s: Lit) -> vec4f {
  return vec4f(fogged(finish_(s.color, s.at, s.normal, s.roughness, s.metalness, s.emissive), s.at), 1.0);
}
fn pbr(color: vec3f, at: vec3f, normal: vec3f, roughness: f32, metalness: f32, emissive: vec3f) -> vec3f {
  return lit(glossed_(color, at, normal, roughness, metalness, emissive)).rgb;
}

// eyeAt(at) -> the eye that holds a place: of those in the pass's camera's space, the one with the nearest focus over the ground, a second's as its
// picture from above lies round it (a picture of the sun sees as far up and down as the ground is wide). NOEYE_: none. 0: the eye.
const NOEYE_ = 0xffffffffu;
fn eyeAt(at: vec3f) -> u32 {
  if (ringNow[${FOLLOWED / 4}].w < 0.5) { return 0u; }
  var best = NOEYE_; var least = 1.0e30; if (u32(ringNow[0].w) == camera.space) { best = 0u; least = distance(at.xz, ringNow[0].xz); }
  for (var e = 1u; e <= u32(ringNow[${FOLLOWED / 4}].w); e++) { let k = ${OVERS - 1}u + e; if (overDepth_camera[k].space != camera.space) { continue; } let far = distance(at.xz, overDepth_camera[k].at.xz); if (far < least) { least = far; best = e; } }
  return best;
}
`;

;$run.rule=2;$module("light/light.js",$m,{});
