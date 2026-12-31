import{later as $later,module as $module}from"../../../spawn/core/world.mjs";import{run as $run}from"../../../spawn/core/run.mjs";import*as $m from"./art.js";$run.rule=3;









import { PRINTS } from "./glimpse.js";
import { MATTER as M, FABRIC as FB, PRINT as PR, WEAVES, FI as F, FACE_BIT } from "./person.js";
import { nobody, roll } from "./dice.js";
export { none, holds, lacks } from "./packs.js";
export { tables, homed, words, came } from "./homes.js";
export { textures, buffers, warms, unworn, wears, stirs } from "./sheets.js";

import { wornLayer } from "./sheets.js";
import { saysOnce } from "./limbround.js";
import { both, near } from "./walls.js";
import { drape } from "./drapeway.js";
import { avatarLine, LINE } from "./thinline.js";
import { netted, LODS, nearOf } from "./dressed.js";
import * as nets from "./dressed.js";

import { listed as shared, SENDS } from "./corner.js";
import { listed as skinned, glints } from "./skins.js";
import { STRANDS, TRESS, WIDE } from "./strands.js";
import { DYEASKED, DYELAID } from "./hairdye.js";
import { PIECED } from "./pieced.js";
import { RIGGED } from "./rigged.js";
import "./spinning.js";
import { avatarWordShares, avatarWordLight, avatarWorded, avatarHash, avatarBlot, avatarFlower, avatarLaid, avatarWebbed, PRINTFAR, printShare } from "./prints.js";
import { noise3 } from "../noise/noise.js";
import * as LIES from "./lies.js";
import { HANDED, avatarHand, handPainted } from "./handpaint.js";
import { avatarFoot, footPainted } from "./feet.js";
import { hersIn } from "./hers.js";
import { SKINSAYS } from "./herskin.js";
import { EASED } from "./eased.js";
import { BLOOD, BLOODED, ROSY } from "./blood.js";
import { AGED } from "./aged.js";
import { stuffMatters } from "./stuffs.js";
import { mouthMoods } from "./mood.js";
import { gone } from "./jaws.js";

import "./threads.js";
export { nobody, roll };



export const stands = true;
export const mesh = (m, lod, thing) => !LIES.opaque(thing) || thing["avatar/turning"]?.all ? (m.none?.(), 0) : coated(m, lod, thing.avatar.bodied || thing.avatar.drawn, thing.avatar.home, thing.avatar.l0, thing.avatar.l1, thing.avatar.l2, thing.avatar.home ? thing.avatar.lost : thing.avatar.head, thing.avatar.lies > 15, thing["avatar/turning"] === undefined ? 0 : 1);

export const byText = true;

export const stead = true;

export const whole = true;

let _slots = new Int32Array(0), _flatId = new Int32Array(0), _sig = new Float64Array(352), _E = new Float32Array(0), _E64 = new Float64Array(0), _SR = new Float64Array(64);
const _freeArt = () => { _slots = new Int32Array(0); _flatId = new Int32Array(0); _E = new Float32Array(0); _E64 = new Float64Array(0); };


const ARM_TAG = 64;

const RESPONSE = 1 << 19, PLAIN = 1 << 20;
function said(m, flat = false, hand) {
  const paintRow = hand ? (a, o) => { saysOnce(a, o); a[o + 10] += hand(a, o) * (ARM_TAG / 255); } : saysOnce;
  m.rests?.(_freeArt);
  const put = m.vertex, putR = put.r?.p ? put.r : null, putRp = putR ? putR.p : null;
  let slots, E, flatId, sigN = 0, lastSig = 0;
  let c = 0, fId = -1, d0 = null, o0 = 0;
  let f7 = 0, f8 = 0, f9 = 0, f10 = 0, f11 = 0, f12 = 0, f13 = 0, f14 = 0, f27 = 0, f28 = 0, f30 = 0;
  const tagOf = (d, o) => {
    const a7 = d[o + 7], a8 = d[o + 8], a9 = d[o + 9], a10 = d[o + 10], a11 = d[o + 11], a12 = d[o + 12], a13 = d[o + 13], a14 = d[o + 14], a27 = d[o + 27], a28 = d[o + 28], a30 = d[o + 30];
    if (a7 !== a7 || a8 !== a8 || a9 !== a9 || a10 !== a10 || a11 !== a11 || a12 !== a12 || a13 !== a13 || a14 !== a14 || a27 !== a27 || a28 !== a28 || a30 !== a30) return 0;
    if (lastSig > 0) {
      const s = (lastSig - 1) * 11;
      if (_sig[s + 8] === a27 && _sig[s + 9] === a28 && _sig[s] === a7 && _sig[s + 1] === a8 && _sig[s + 2] === a9 && _sig[s + 3] === a10 && _sig[s + 4] === a11 && _sig[s + 5] === a12 && _sig[s + 6] === a13 && _sig[s + 7] === a14 && _sig[s + 10] === a30) return lastSig;
    }
    for (let k = 0, s = 0; k < sigN; k++, s += 11) {
      if (_sig[s + 8] === a27 && _sig[s + 9] === a28 && _sig[s] === a7 && _sig[s + 1] === a8 && _sig[s + 2] === a9 && _sig[s + 3] === a10 && _sig[s + 4] === a11 && _sig[s + 5] === a12 && _sig[s + 6] === a13 && _sig[s + 7] === a14 && _sig[s + 10] === a30) return (lastSig = k + 1);
    }
    const need = (sigN + 1) * 11;
    if (_sig.length < need) { const nxt = new Float64Array(Math.max(need, _sig.length * 2)); nxt.set(_sig); _sig = nxt; }
    const s = sigN * 11;
    _sig[s] = a7; _sig[s + 1] = a8; _sig[s + 2] = a9; _sig[s + 3] = a10; _sig[s + 4] = a11; _sig[s + 5] = a12; _sig[s + 6] = a13; _sig[s + 7] = a14; _sig[s + 8] = a27; _sig[s + 9] = a28; _sig[s + 10] = a30;
    return (lastSig = ++sigN);
  };
  const loadFirst = () => {
    if (d0 !== null) {
      f7 = d0[o0 + 7]; f8 = d0[o0 + 8]; f9 = d0[o0 + 9]; f10 = d0[o0 + 10]; f11 = d0[o0 + 11]; f12 = d0[o0 + 12]; f13 = d0[o0 + 13]; f14 = d0[o0 + 14]; f27 = d0[o0 + 27]; f28 = d0[o0 + 28]; f30 = d0[o0 + 30];
      d0 = null;
    }
  };
  const sameFlat = (a, o) => a[o + 27] === f27 && a[o + 28] === f28 && a[o + 7] === f7 && a[o + 8] === f8 && a[o + 9] === f9 && a[o + 10] === f10 && a[o + 11] === f11 && a[o + 12] === f12 && a[o + 13] === f13 && a[o + 14] === f14 && (a[o + 30] === f30 || ((a[o + 28] & 6) === 6 && Math.round(a[o + 10] * 255) === M.hair));
  const applyFlat = (a) => {
    if (c === 0) {
      f7 = a[7]; f8 = a[8]; f9 = a[9]; f10 = a[10]; f11 = a[11]; f12 = a[12]; f13 = a[13]; f14 = a[14]; f27 = a[27]; f28 = a[28]; f30 = a[30];
      d0 = null; fId = -1; c = 1; return;
    }
    loadFirst();
    if (!sameFlat(a, 0)) {
      const beard = (a[28] & 6) === 6 && Math.round(a[10] * 255) === M.hair;
      a[7] = f7; a[8] = f8; a[9] = f9; a[10] = f10; a[11] = f11; a[12] = f12; a[13] = f13; a[14] = f14; a[27] = f27; a[28] = f28;
      if (!beard) a[30] = f30;
    }
    if (++c === 3) c = 0;
  };
  const vertex = (...a) => { if (flat) applyFlat(a); paintRow(a, 0); put(...a); };
  
  
  
  const colorRows = (d, w, faces) => {
    const rows = d.length / w;
    if (_slots.length < rows) _slots = new Int32Array(rows);
    else _slots.fill(0, 0, rows);
    slots = _slots;
    let n = 0;
    for (let k = 0, L = faces.length; k < L; k++) {
      const r = faces[k];
      if (!slots[r]) slots[r] = ++n;
    }
    if (flat) {
      if (_flatId.length < n) _flatId = new Int32Array(n);
      flatId = _flatId; sigN = 0; lastSig = 0;
    }
    const need = n * w;
    if (d.BYTES_PER_ELEMENT === 4) {
      if (_E.length < need) _E = new Float32Array(need);
      E = _E.subarray(0, need);
    } else {
      if (_E64.length < need) _E64 = new Float64Array(need);
      E = _E64.subarray(0, need);
    }
  };
  if (put.row) vertex.row = flat
    ? (d, r, w) => {
        const slot = slots[r];
        let i;
        if (slot > 0) {
          slots[r] = -slot;
          i = slot - 1;
          const to = i * w, from = r * w;
          for (let k = 0; k < w; k++) E[to + k] = d[from + k];
          flatId[i] = tagOf(d, from);
          paintRow(E, to);
        } else {
          i = -slot - 1;
        }
        const tag = flatId[i];
        if (c === 0) { fId = tag; d0 = d; o0 = r * w; c = 1; return put.row(E, i, w); }
        if (tag === fId && fId > 0) { if (++c === 3) c = 0; return put.row(E, i, w); }
        loadFirst();
        const o = r * w;
        if (sameFlat(d, o)) { if (++c === 3) c = 0; return put.row(E, i, w); }
        if (putR) {
          const beard = (d[o + 28] & 6) === 6 && Math.round(d[o + 10] * 255) === M.hair;
          for (let k = 0; k < w; k++) putR[k] = d[o + k];
          putR[7] = f7; putR[8] = f8; putR[9] = f9; putR[10] = f10; putR[11] = f11; putR[12] = f12; putR[13] = f13; putR[14] = f14; putR[27] = f27; putR[28] = f28;
          if (!beard) putR[30] = f30;
          paintRow(putR, 0);
          if (++c === 3) c = 0;
          return putRp(w);
        }
        const a = new Array(w); for (let k = 0; k < w; k++) a[k] = d[o + k];
        applyFlat(a); paintRow(a, 0); put(...a);
      }
    : (d, r, w) => {
        const slot = slots[r];
        if (slot > 0) {
          slots[r] = -slot;
          const i = slot - 1, to = i * w, from = r * w;
          for (let k = 0; k < w; k++) E[to + k] = d[from + k];
          paintRow(E, to);
          return put.row(E, i, w);
        }
        return put.row(E, -slot - 1, w);
      };
  if (putR) {
    if (_SR.length < putR.length) _SR = new Float64Array(putR.length);
    const r = (vertex.r = _SR);
    r.p = flat
      ? (w, y) => { for (let k = 0; k < w; k++) putR[k] = r[k]; applyFlat(putR); paintRow(putR, 0); return putRp(w, y); }
      : (w, y) => { for (let k = 0; k < w; k++) putR[k] = r[k]; paintRow(putR, 0); return putRp(w, y); };
  }
  return { __proto__: m, vertex, colorRows };
}

export function coated(m, lod, text, home, l0, l1, l2, head, whole, part = 0, eased = true) { const near = nearOf(lod) < 5, K = (at) => JSON.stringify((nets.sizeReads ?? ((at, ...all) => all))(at, text, home, l0, l1, l2, head, whole, part, ...(eased ? [] : [0]))); do { const far = lod > LODS.length; if (m.same?.([], K(nearOf(lod)), () => [...LODS, 0].map((_, l) => K(nearOf(far ? lod : l + 1))))) return;
  netted(said(m, true), nearOf(lod), text, home, body(), l0, l1, l2, false, whole, lod === 1, undefined, part, false, home && (head & 16) !== 0, home ? head % 32 : 1, nearOf(far ? 0 : m.more?.(1) ?? 0), eased); if (near || !text) return; } while ((lod = m.more?.())); }


export function turned(m, lod, text, home, l0, l1, l2, whole, of, part = 2, lost = 0) { return netted(of ? of(said(m, true, of.hand)) : said(m, true), nearOf(lod), text, home, body(), l0, l1, l2, false, whole, lod === 1, undefined, part, false, (lost & 16) !== 0); } export const wholly = true;

export const through = (m, lod, text, home, l0, l1, l2, lost = 0) => netted(said(m, false), nearOf(lod), text, home, body(), l0, l1, l2, true, false, lod === 1, undefined, 0, false, (lost & 16) !== 0, 1, 0, true);
export const schema = {};
export const head = true;
export const requires = ["avatar/head"];

export const clear = true;
export const body = () => ({});
const motion = $later("avatar/motion.js", () => import("./motion.js"));
export const moves = () => motion;
export const listed = []; void shared; void skinned;
export const attributes = { normal: "snorm8x4", tone: "unorm8x4", tone2: "unorm8x4", uv: "float32x2", strip: "float32x2", bones: "uint8x4", weights: "unorm8x4", more: "uint8x4",  under: "float16" };

export const pipeline = { depthWriteEnabled: true, cullMode: "none" };

export const ahead = "place";


export const lods = LODS, detailRange = [0.2, 1];
const avatarGrain = (p) => Math.min(1, Math.max(0, 0.5 + 0.7 * noise3(p[0], p[1], p[2])));;avatarGrain.wgsl=`fn noise3_sskjo6(x: f32, y: f32, z: f32) -> f32 {
  let i: f32 = floor(x);
  let j: f32 = floor(y);
  let k: f32 = floor(z);
  let a: f32 = (x - i);
  let b: f32 = (y - j);
  let c: f32 = (z - k);
  let u: f32 = ease_1rvszf0(a);
  let v: f32 = ease_1rvszf0(b);
  return mix__1mm36jn(face_mneqdn(i, j, jsInt(k), a, b, c, u, v), face_mneqdn(i, j, jsInt((k + 1.0)), a, b, (c - 1.0), u, v), ease_1rvszf0(c));
}
fn jsInt(v: f32) -> i32 { let t = trunc(v); if (abs(t) < 2147483648.0) { return i32(t); } return bitcast<i32>(u32(t - floor(t / 4294967296.0) * 4294967296.0)); }
fn ease_1rvszf0(t: f32) -> f32 {
  return (((t * t) * t) * ((t * ((t * 6.0) - 15.0)) + 10.0));
}
fn mix__1mm36jn(a: f32, b: f32, t: f32) -> f32 {
  return (a + ((b - a) * t));
}
fn face_mneqdn(i: f32, j: f32, k: i32, a: f32, b: f32, d: f32, u: f32, v: f32) -> f32 {
  return mix__1mm36jn(mix__1mm36jn(corner3_r9fnb5(jsInt(i), jsInt(j), k, a, b, d), corner3_r9fnb5(jsInt((i + 1.0)), jsInt(j), k, (a - 1.0), b, d), u), mix__1mm36jn(corner3_r9fnb5(jsInt(i), jsInt((j + 1.0)), k, a, (b - 1.0), d), corner3_r9fnb5(jsInt((i + 1.0)), jsInt((j + 1.0)), k, (a - 1.0), (b - 1.0), d), u), v);
}
fn corner3_r9fnb5(i: i32, j: i32, k: i32, x: f32, y: f32, z: f32) -> f32 {
  let pick: u32 = lattice_bkbvx1(i, j, k);
  var edge: u32 = pick;
  if (pick == 12u) {
    edge = 0u;
  }
  if (pick == 13u) {
    edge = 1u;
  }
  if (pick == 14u) {
    edge = 9u;
  }
  if (pick == 15u) {
    edge = 11u;
  }
  let first: i32 = select(1, (-1), ((bitcast<i32>(edge) & 1) != 0));
  let second: i32 = select(1, (-1), ((bitcast<i32>(edge) & 2) != 0));
  if (edge < 4u) {
    return (((f32(first) * x) + (f32(second) * y)) + 0.0);
  }
  if (edge < 8u) {
    return (((f32(first) * x) + (f32(second) * z)) + 0.0);
  }
  return (((f32(first) * y) + (f32(second) * z)) + 0.0);
}
fn lattice_bkbvx1(x: i32, y: i32, z: i32) -> u32 {
  var h: i32 = (((x * 668265261) ^ (y * 374761393)) ^ (z * 461845907));
  h = ((h ^ bitcast<i32>((bitcast<u32>(h) >> 15u))) * 739982445);
  return (bitcast<u32>(h) >> 28u);
}
fn avatarGrain(p: vec3f) -> f32 {
  return min(1.0, max(0.0, (0.5 + (0.7 * noise3_sskjo6(p[0], p[1], p[2])))));
}`;



const BLENDED = `
  let air = fogged(vec3f(0.0), c.at); let lit = max(lit_(vec3f(1.0), c.at, n) - air, vec3f(0.0)); let bright = lit.g;
  let nh = max(dot(n, avatarKey(v)), 0.0);
  let shine = lit * pow(nh, 40.0) * (1.0 - rough) * 0.5;
  color = color * lit + glows + shine; var shows = avatarShows(flag); let rim = off * off;
  // Clear shapes default to gel (40). Glass reflects 4% head-on and more
  // at grazing angles. Split its transmittance between the two walls.
  if (m == ${M.glass}u && (print <= 40u || print >= 80u)) {
    let reflection = mix(0.04, 1.0, rim * rim * off);
    shows = mix(1.0 - sqrt(1.0 - shows), 1.0, reflection);
    color = lit * tone * reflection + glows + shine;
  } else if (print >= 40u && print < 80u) {
    let kind = print - 40u; let wet = pow(nh, 70.0) * bright;
    // (its grain's two places by its kind, asked from one: a device's compiler lays the grain again at each place that asks it)
    var grain = vec2f(0.0); var place = c.rest * vec3f(46.0, 9.0, 46.0) + vec3f(0.0, camera.time * 7.0, 0.0); var second = c.rest * vec3f(120.0, 22.0, 120.0) + vec3f(3.0, camera.time * 15.0, 1.0);
    if (kind == 6u) { place = c.rest * 34.0 + vec3f(0.0, camera.time * 0.5, 0.0); } if (kind == 7u) { place = c.rest * 60.0; second = c.rest * 22.0; }
    for (var i = 0u; i < 2u; i++) { if (kind != 4u && kind != 7u && (kind != 6u || i > 0u)) { break; } grain = vec2f(avatarGrain(place), grain.x); place = second; }
    if (kind == 4u) { let run = grain.y; let thin = grain.x; let foam = smoothstep(0.62, 0.8, run * 0.7 + thin * 0.45); color = tone * lit * (0.5 + 0.7 * run) + lit * vec3f(0.9) * foam + wet; shows = clamp(0.34 + 0.5 * rim + 0.5 * foam, 0.0, 0.96); }
    else if (kind == 6u) { let in_ = grain.x; color = tone * lit * (0.75 + 0.4 * in_) + tone * 0.18 * bright + wet * 1.6 + lit * rim * 0.25; shows = clamp(0.6 + 0.36 * rim, 0.0, 0.97); }
    else if (kind == 7u) { let frost = grain.y; let crack = 1.0 - smoothstep(0.0, 0.05, abs(grain.x - 0.5)); color = mix(tone, vec3f(0.95, 0.98, 1.0), 0.35 * frost + 0.5 * crack) * lit * 1.05 + wet * 1.3 + lit * rim * 0.35; shows = clamp(0.5 + 0.45 * rim + 0.3 * crack + 0.15 * frost, 0.0, 0.97); }
    else { color = color * 0.9 + tone * bright * 0.1 + wet * 1.2 + lit * rim * 0.18; shows = clamp(shows * 0.75 + 0.5 * rim, 0.0, 0.95); }
  } else { shows = clamp(shows + 0.35 * rim, 0.0, 0.97); color += tone * bright * rim * 0.25; }
  ${both}
  return vec4f((avatarOver(color, k, c.rest, nv, c.pixel.xy) + air) * shows, shows - shows * (1.0 - shows) * saturate(2.0 * tone.g) * max(1.0 - bright, 0.0));`;
const SKINCOAT = LIES.body(false);

const weaveLight = (f) => { const [a, b, p, away] = WEAVES[f]; return `${a} + ${b} * pow(${away ? "1.0 - nv0" : "nv0"}, ${p.toFixed(1)})`; };

const SHINES = ["satin", "velvet", "fishnet", "sequins", "vinyl", "mail", "scale", "holo", "brocade", "lame"].reduce((b, f) => b | (1 << FB[f]), 0);


const openFabric = ({ fabric }) => FB[fabric] >= FB.lace && FB[fabric] <= FB.fishnet;
export const cutouts = (P) => openFabric(P.skin) || P.wear.some(openFabric);
const clothMask = (name) => `// (lace, net and tulle are seen through where they have no thread)
fn ${name}(c: VertexOutput) -> bool {
  let cell = c.what.z & 255u; if (cell < 100u) { return ${near}; } let fab = (cell - 100u) / 7u; if (fab < ${FB.lace}u || fab > ${FB.fishnet}u || c.shade.y < 0.1) { return true; }
  if (fab == ${FB.tulle}u) { let p = vec2u(c.pixel.xy); return ((p.x + p.y * 3u) & 3u) < 2u; }
  if (fab == ${FB.fishnet}u) { /* (wide even meshes, a thread never less than a pixel: where a mesh is too narrow for that, far off and at a limb's sides, it is a sheer gray) */ let q = c.strip / 0.034; let wide = 1.41 / (pixels(1.0, c.at) * 0.034); let p = vec2u(c.pixel.xy);
    if (wide > 0.24 * abs(dot(normalize(c.normal), -eyeWay_(c.at)))) { return ((p.x + p.y) & 1u) == 0u; } return min(abs(fract(q.x + q.y) - 0.5), abs(fract(q.x - q.y) - 0.5)) < max(0.05, 0.62 * wide); }
  // (a net's threads are finer than a texel of the sun's picture, a flat one: there lace is the cloth it hems, or its roses' own shade lay on a leg as scratches)
  if (isDepth_ && camera.fov == 0.0 && pixels(1.0, c.at) < 520.0) { return true; }
  // (roses and their leaves, close worked, in a fine net: a petal's own line and a leaf's rib are open. A net too fine for the glass is half of its pixels)
  let q = c.strip / 0.06; let e = fract(q) - 0.5; let r = length(e); if (avatarFlower(e.x, e.y) < 0.0) { return abs(r - 0.13) > 0.016 && (r < 0.13 || abs(cos(atan2(e.x, e.y) * 2.5)) > 0.2); }
  let l = fract(q + 0.5) - 0.5; let u = (l.x + l.y) * 0.707; let w = (l.x - l.y) * 0.707; if (length(vec2f(u / 0.22, w / 0.075)) < 1.0) { return abs(w) > 0.012; }
  if (pixels(1.0, c.at) < 520.0) { let p = vec2u(c.pixel.xy); return ((p.x + p.y) & 1u) == 0u; }
  return min(abs(fract((q.x + q.y) * 4.5) - 0.5), abs(fract((q.x - q.y) * 4.5) - 0.5)) < 0.12;
}
`, WOVEN = `  // HOW A CLOTH IS MADE, over what it is made of
  if (fab > 0u) {
    var q = c.strip; if (isWord) { let l9 = abs(cross(dpdx(c.rest), dpdy(c.rest))); q = avatarLaid(c.rest.x, c.rest.y, c.rest.z, l9.x, l9.y, l9.z); } var g = vec2f(0.0); ply.steep = 0.0; let nv0 = saturate(dot(n, v));
    // A satin weave reflects in a broad ribbon across the grain.
    // The narrow highlight in it picks up the light's color. Both
    // follow the same folds as the silhouette, including across seams.
    let lame9 = fab == ${FB.lame}u; var shine9 = 0.0;
    if (fab == ${FB.satin}u || lame9 || fab == ${FB.sequins}u) {
      if (!avatarGlints()) {
        let r = reflect(-v, n);
        let band = 1.0 - smoothstep(0.05, 0.55, abs(r.y - 0.45));
        tone = tone * (0.75 + 0.6 * band) + mix(0.07, 0.24, f32(lame9)) * band * ao;
        rough = 0.8; sheen = 0.2; metal = 0.0;
      } else {
        let hard9 = select(u32(lame9), 2u, m == ${M.metal}u && fab != ${FB.sequins}u);
        let light9 = sunDirection();
        let side9 = clamp(dot(light9, camera.right) * 2.0 + 0.37 * (dot(light9, light9) - 1.0), -1.0, 1.0);
        let refl9 = reflect(-v, n);
        let skew9 = dot(refl9, camera.right) * side9;
        let across9 = refl9.y + 0.39 * skew9 - 0.52;
        let fill9 = skew9 + 0.59;
        let width9 = vec3f(2.16, 2.86, 3.52)[hard9];
        let glint9 = exp(-width9 * width9 * across9 * across9);
        let edge9 = exp(-16.0 * fill9 * fill9);
        let top9 = max(max(tone.r, tone.g), tone.b);
        let dye9 = tone / max(top9, 0.045);
        shine9 = (glint9 + 0.42 * edge9 * (1.0 - glint9)) * smoothstep(0.02, 0.72, ao);
        rough = 1.0;
        sheen = 0.2 * ao;
        metal = 0.0;
        if (fab != ${FB.sequins}u) {
          let core9 = shine9 * shine9;
          let deep9 = mix(vec3f(0.59, 0.46, 0.22)[hard9], 0.97, saturate(avatarLuma(tone)));
          tone *= deep9 + vec3f(0.61, 0.95, 0.85)[hard9] * shine9;
          tone += mix(dye9, vec3f(1.0), 0.18 + 0.54 * core9) * vec3f(0.095, 0.43, 0.75)[hard9] * (0.35 + 0.65 * sqrt(max(0.0, top9))) * core9 * core9;
          if (lame9) { tone *= 1.0 + 0.34 * (avatarHash(floor(q * 500.0)) - 0.5) * avatarFine(px, 0.002); }
        }
      }
    }
    if (fab == ${FB.velvet}u) { rough = 1.0; sheen = 1.9; let own9 = tone; tone *= (${weaveLight("velvet")}) * (0.92 + 0.16 * aged9); /* (a black one's pile lights up at its edges, more on the side of the light) */ tone += avatarBlack(own9, 0.17 * pow(1.0 - nv0, 1.6) * (1.0 - 0.6 + 0.6 * saturate(2.0 * dot(n, avatarKey(v)) - 0.4)) * ao); }
    else if (fab == ${FB.wool}u) { if (m == ${M.knit}u) { ply = avatarPly(75.0, -135.0, 90.0, 0.8, 0.5); } else { sheen = 1.1; /* (a coat's wool is felted: no thread of it is seen, and it is lighter where one looks along its hairs) */ tone *= (0.88 + 0.56 * (1.0 - nv0)) * (1.0 + (0.46 - 0.35 * saturate(first.g)) * (aged9 - 0.5)); } }
    else if (fab == ${FB.tweed}u) { let h = avatarHash(floor(q * 330.0)); sheen = 0.8; tone *= mix(1.0, 0.62 + 0.76 * h, avatarFine(px, 0.003)); ply = avatarPly(0.0, 200.0, 200.0, 0.4, 0.12); }
    else if (fab == ${FB.sequins}u) { if (avatarGlints()) { let e = q / 0.0046; let row = floor(e.y); let on8 = vec2f(e.x + 0.5 * fract(row * 0.5) * 2.0, e.y); let cc = vec2f(floor(on8.x), row); let disc9 = length(fract(on8) - 0.5); let h1 = avatarHash(cc); let h2 = avatarHash(cc + 7.3); let seen9 = avatarFine(px, 0.0046); g = (vec2f(h1, h2) - 0.5) * seen9;
      /* (where the light falls on them nearly all of them flash; beside that one here and there does, and the rest is the cloth's own tone. Too fine to be told apart, they are as bright as their share of them) */ let lit9 = clamp(0.9 * shine9, 0.03, 0.92);
      let on9 = mix(lit9, step(1.0 - lit9, h2), seen9); tone = tone * (0.28 + 0.45 * h1 * h1) + on9 * (0.07 + 1.7 * tone) * (0.6 + 0.6 * h1); /* (each is round, and the cloth between them dark) */ tone *= 1.0 - 0.55 * seen9 * smoothstep(0.4, 0.56, disc9); } }
    else if (fab == ${FB.vinyl}u) { rough = 0.3; sheen = 0.06; if (avatarGlints()) { var dot9 = 0.8;
      /* (VINYL IS PATENT LEATHER, a skirt's of cloth, and a boot's under glass: it is deep in its own tone, and two or three long narrow lights run down it, the brightest on the side the sun is on. They lie on the piece, eight round each leg and eight round a hip or a skirt, none of them at its front, its back or its sides, and the light says only how bright each is. Where a legging goes from hip to leg the ones fade out as the others come. By the way the cloth faces alone they were a white blotch wherever it is flat before one, and broke at each small fold; and the sun's own wide light on it laid a gray sheet over a lifted thigh. On a chest, which is round both ways, there is one small window) */
      let key9 = avatarKey(v);
      if (m == ${M.cloth}u || m == ${M.glass}u) { glow = 0.0; rough = 1.0; dot9 *= 1.0 - smoothstep(0.1, 0.16, c.rest.y); let up9 = dot(n.xz, n.xz); let to9 = max(dot(n.xz, key9.xz), 0.0); let sun9 = to9 * to9 / max(up9 * dot(key9.xz, key9.xz), 1.0e-5); let eye9 = dot(n, v) * dot(n, v); let low9 = select(0.0, 0.17, !isCloth || (cell - 100u) % 7u != 6u);
        let at9 = fract(4.3 * c.rest.y) * 2.0 - 1.0; let x9 = vec2f(c.rest.x, c.rest.x - 0.11 * sign(c.rest.x)) + 0.032 * at9 * (1.0 - abs(at9)); let z9 = vec2f(c.rest.z); let far9 = x9 * x9 + z9 * z9; var line9 = 4.0 * x9 * z9 * (z9 * z9 - x9 * x9) / max(far9 * far9, vec2f(1.0e-9)); line9 *= line9; line9 *= line9; line9 *= line9; let wide9 = line9; line9 *= line9; line9 *= line9; line9 *= wide9;
        var lit9 = mix(line9.x, line9.y, (1.0 - smoothstep(0.6, 0.66, c.rest.y - low9)) * (1.0 - smoothstep(0.0121, 0.0225, far9.y))) * smoothstep(0.09, 0.72, up9) * max(0.9 * sun9 * sun9 * sun9 * sun9, 0.3 * eye9 * eye9);
        let high9 = smoothstep(1.02, 1.1, c.rest.y); if (high9 > 0.0) { lit9 = mix(lit9, 0.7 * avatarWindow(n, 0.6, 9.0, 4.0), high9); }
        tone = avatarGlossed(tone, n, v, 0.025) + avatarShine(tone) * lit9; }
      tone += dot9 * pow(max(dot(n, key9), 0.0), 260.0); } }
    else if (fab == ${FB.corduroy}u) { sheen = 0.9; ply = avatarPly(0.0, 150.0, 0.0, 1.0, 0.34); }
    else if (fab == ${FB.canvas}u) { sheen = 0.2; ply = avatarPly(600.0, 0.0, 600.0, 0.5, 0.22); }
    else if (fab == ${FB.holo}u) { /* (its colours run across what swells and down what falls, by where a place is on them and not in its piece: at a side's seam they broke off; a third on, a chest has the colours it had by its piece, and its light lies soft and broad where a place looks level: the sun's own was a round spot on each breast) */ let hue = nv0 * 1.7 + n.y * 2.0 + dot(c.rest.xy, vec2f(3.5, 3.0)) + 0.33; let level9 = (n.y - 0.12) * 9.0; tone = mix(mix(tone, 0.56 + 0.42 * cos(6.2832 * (vec3f(hue) + vec3f(0.0, 0.33, 0.67))), 0.8), vec3f(1.5), 0.8 * exp(-level9 * level9) * smoothstep(0.4, 0.85, nv0)); metal = 1.0; rough = 0.8; }
    else if (fab == ${FB.ribbed}u) { ply = avatarPly(0.0, 125.0, 0.0, 1.2, 0.34); }
    else if (fab >= ${FB.mail}u && !lame9) {
      // Cavity, pigment and slopes are fixed by the weave. Apply the light
      // here, on the moving garment, after filtering those three together.
      let cloth = avatarWeave(fab, q, px);
      tone *= cloth.x; ao *= cloth.y; g = cloth.zw;
      if (fab == ${FB.mail}u) { metal = 1.0; rough = 0.62; }
      if (fab == ${FB.scale}u) { rough = 0.65;
        if (m == ${M.metal}u) { metal = 1.0; rough = 0.7; tone += 1.2 * tone * pow(max(dot(n, avatarKey(v)), 0.0), 8.0); }
      }
      if (fab == ${FB.cable}u) { sheen = 0.8; }
      if (fab == ${FB.brocade}u) { rough = 0.95 - (cloth.x - 0.86) * (0.20 / 0.54); }
      if (fab == ${FB.bandage}u) { rough = 0.97; }
    }
    // (what of them stands up has a slope)
    if (avatarRelief()) { if (${['sequins', 'mail', 'quilt', 'cable', 'bandage'].map((f) => `fab == ${FB[f]}u`).join(' || ')}) { n = avatarFrame_(n, dpdx(rel_), dpdy(rel_), dpdx(q), dpdy(q), -g, 1.0); } }
  }
`;
export const weaves = (P) => [P.skin, ...P.wear].some((x) => x.fabric && x.fabric !== "none");






const paint = ({ through = false, cutout = through, skin = "motionSkin", more = "" }) => {
  
  
  const visibility = skin === "motionSkin" ? "unseen_" : "false";
  const pose = skin === "motionSkin" || skin === "motionPose_"
    ? "avatarSpun(at_, way_.xyz, v.bones, v.weights, v.strip.x, k)"
    : `${skin}(at_, way_.xyz, v.bones, v.weights, k)`;
  
  const held = `let arm = matter_ / ${ARM_TAG}u;
  if (!isDepth_ && !isPick_ && arm != 0u) {
    if (avatarIdle(k, arm == 2u)) { return c; }
    matter_ &= ${ARM_TAG - 1}u;
  } else `;
  return `
diagnostic(off, derivative_uniformity);
struct VertexOutput { at: vec3f, normal: vec3f, uv: vec2f, strip: vec2f, rest: vec3f, faces: vec4f, footprint: f32, shade: vec4f, limb: vec3f, ${through ? "" : "@interpolate(flat, either) "}what: vec4u }
// Fine relief belongs to the opaque material at full detail.
// Keep its silhouette, printed colors, hair, highlights and pose.
${glints}
fn avatarRelief() -> bool { return ${through ? "false" : "avatarGlints()"}; }
${PRINTFAR}
${avatarHash.wgsl}
${avatarLaid.wgsl}
${avatarWebbed.wgsl}
${avatarWordShares.wgsl}
${avatarWordLight.wgsl}
${avatarWorded.wgsl}
${through ? "" : drape("avatarRelief()")}
${avatarLine}
${through ? avatarGrain.wgsl : ""}
${avatarBlot.wgsl}
${avatarHand.wgsl}
${avatarFoot.wgsl}
${AGED}
${STRANDS}
${TRESS}
${PIECED}
${through ? "" : mouthMoods + gone(F)}
${avatarFlower.wgsl}
${clothMask(through ? "keep" : "cut_")}
${!through ? `fn keep(c: VertexOutput) -> bool { return ${cutout ? "cut_(c)" : "true"}; }` : ""}
${wornLayer}
${SKINSAYS}${BLOOD}
// (BLACK CLOTH HAS FORM: what is added to it so that it shows at least this much light, half of it its own hue. It was a hole, with no bust and no waist. From a charcoal on up a tone shows its own, and nothing is added)
fn avatarBlack(tone: vec3f, least: f32) -> vec3f { let is9 = max(avatarLuma(tone), 1.0e-3); return max(least * (1.0 - smoothstep(0.006, 0.018, is9)) - is9, 0.0) * mix(vec3f(1.0), tone / is9, 0.5); }
${EASED(F.elbow, F.knee)}fn vertex(v: VertexInput, k: Thing) -> VertexOutput {
  // (A SHADOW ASKS WHERE THEY STAND AND NO MORE. A line lies on its cloth and what one sees of one who sits lies on their skin, so neither has a shade beside theirs; what lies behind what by an eye's line, how wide a line is on the glass and which way a corner faces are the eye's. In the programs that draw a shadow each is no letter: with them those took a computer's compiler twice as long)
  var c: VertexOutput;
  var matter_ = u32(v.tone.a * 255.0 + 0.5);
  _ = ${visibility};
  ${through ? "" : held}if (avatar_stead(k) > 0.0) { return c; } if (isDepth_) { if (u32(v.tone2.a * 255.0 + 0.5) == ${LINE}u || (v.under < 0.0 && v.under > -2.0)) { return c; } } var ends_ = v.more.zw; ${through ? "let fx_ = u32(v.tone2.a * 255.0 + 0.5); var at_ = v.at; if (fx_ == 44u || fx_ == 46u) { let q_ = avatarRest(v.at); at_ += v.normal.xyz * ((sin(q_.y * 24.0 + camera.time * 5.0 + q_.x * 15.0) + sin(q_.x * 31.0 + camera.time * 3.7)) * select(0.0016, 0.0026, fx_ == 46u)); }" : `var at_ = v.at;`}${through ? "" : ` at_ += avatarGone(v.bones, v.weights, k); if ((v.more.y & 6u) == 6u && matter_ == ${M.hair}u) { /* (a beard goes with the jaw, and with what the skin it grows on does about the mouth: where it lies there, dressed.js mouthed) */ let feels = headFeels(k); ends_ = vec2u(0u); at_ += vec3f(0.0, v.strip) * (avatar_face(k, ${F.open}) + feels.jaw.x); let s_ = avatar_face(k, ${F.headS}) / avatarTall; let m_ = (f32(v.more.z) - 128.0) / 48.0; if (!isDepth_) { if (feels.on) { let d_ = headMouthMoves(feels, m_, (f32(v.more.w) - 128.0) / 48.0, sign(m_), saturate(-v.strip.x / (0.016 * s_))); at_ += vec3f(-d_.x, d_.y, -d_.z) * s_; } } }`} var line_ = vec4f(0.0, 0.0, 0.0, 1.0); if (!isDepth_) { line_ = avatarLine(v, k); at_ += line_.xyz; } let tone_ = vec4f(mix(v.tone2.rgb, v.tone.rgb, abs(line_.w)), f32(matter_) / 255.0); let tone2_ = vec4f(v.tone2.rgb, select(v.tone2.a, 0.0, line_.w < 0.0)); var way_ = v.normal; if (!isDepth_) { if (matter_ == ${M.skin}u && v.more.x == 0u && v.strip.y < 3.5 && v.uv.x < ${HANDED} && (v.uv.x != 0.0 || v.uv.y != 0.0)) { way_ = avatarFolds(way_.xyz, way_.w, v.uv, k); } }
  let s = ${pose};
  var normal_ = s.normal;
  if (!isDepth_ && v.bones.y < ${RIGGED}u) { normal_ = avatarEased(s.normal, way_.xyz, v.at, s.at, v.bones, v.more, k); }
  // The shadow pass draws the true surface. Sorting a layer farther
  // down the eye ray must not move it into its own shadow. The last
  // component of faces carries that distance back to the light.
  c.rest = avatarRest(v.at); c.at = avatarAt(toWorld(s.at, k), k, c.rest, select(1.0, 0.0, matter_ == ${M.skin}u)); var offset_ = 0.0; if (!isDepth_) { let surface_ = c.at; c.at = avatarBehind(surface_, v.under, k); if (v.under > 0.0) { offset_ = distance(c.at, surface_); } c.normal = rotate(normal_, k); c.at = avatarLineOver(c.at, c.normal, line_.w, k); }${more}
  c.faces = vec4f(v.normal.xyz * vec3f(-1.0, 1.0, -1.0), offset_); c.uv = v.uv; c.strip = select(v.strip, vec2f(0.0), line_.w < 0.0);
  let layer_ = avatarLayer(v.more.x, k); let flags_ = layer_ | (v.more.y << 8u);
  let rosy = avatarRosy(v.more);
  c.shade = vec4f(way_.w, select(f32(ends_.x) / 255.0, 0.0, matter_ == ${M.skin}u && rosy > 0.0), avatarLent(v.under), 0.0);
  // Keep the weave and front-face flags for holes. Position passes can
  // stop before the color, wear and sheen are computed for each corner.
  ${cutout && !through ? "if (isDepth_ || isPick_) { c.what.z = flags_; return c; }" : ""}
  if (matter_ == ${M.denim}u) { /* (denim says there how pale it is washed where it is worn: a heroine's jeans are the palest) */ c.shade.w = 1.5 + 0.6 * ${hersIn(F.hers)}; }
  else if (matter_ == ${M.skin}u) { /* (a skin says there what it is: herskin.js) */ let hers = ${hersIn(F.hers)}; let own = avatarLinear(v.tone.rgb); c.shade.z = -avatarSkinSays(own, (u32(avatar_face(k, ${F.bits}) + 0.5) & ${FACE_BIT.grown}u) != 0u, hers); /* (and how near its blood is, where what is worn says its wear, how light it lies and where it shines: blood.js) */ c.shade.w = ${ROSY} * rosy; c.shade.x -= 0.4 * rosy;
    if (avatarRelief()) { let bloom = avatar_face(k, ${F.bloom}); let lives = avatarBloom(v.bones, v.weights, c.faces.xyz, sign(c.rest.x), bloom); let shows = avatarBloodShows(own); c.shade.w += select(min(shows, 1.0), mix(shows, min(shows, 1.35), lives.w * bloom), lives.x > 0.0) * lives.x; c.shade.x += min(shows, 1.4) * lives.y; /* (THE LIGHT ON A BODY LIES BROAD AND SOFT, on hers 0.66 rough and on anybody's over bone 0.62: as smooth as her face is, a thigh, a belly and an arm, which are large and round, had each a small white spot of the sun as on plastic. The same light spread wider: nobody is lighter or darker for it. Her neck is as her face) */ let says = fract(-c.shade.z); let broad = mix(says, 0.66, hers * lives.w); let sheen = min(max(hers, 1.0 - smoothstep(0.02, 0.2, own.g)) * shows, 1.0) * (broad - 0.62);
    // Leave a quarter of the gloss where the skin folds. Half left
    // a bright triangle in the studio light. Removing it completely
    // made the skin look flat during a lift.
    c.shade.z += says - broad + select(sheen, 0.75 * (1.0 - broad), lives.z < 0.0) * lives.z;
    }
  }
  // Perspective interpolation carries the size of a screen pixel in body units.
  c.footprint = avatarTall / (max(pixels(1.0, c.at), 1.0e-3) * max(size_y(k), 1.0e-6));
  let cell_ = layer_ & 255u; let free_ = avatar_move(k, 3u) > 0.5; if (cell_ >= 100u) { let back_ = 0.45 * avatarLuma(avatarLinear(v.tone.rgb)) * (1.0 - c.shade.x) * select(1.0, smoothstep(0.1, 0.6, c.shade.x), free_); /* (and where a place is shut no light comes in that it could give back: the fork of white trousers was as pale as their front) */ c.shade.x = (1.0 + c.shade.x) / (1.0 - back_) - 1.0; if (matter_ == ${M.denim}u || (cell_ - 100u) % 7u != 6u) { /* (inside a thigh it is a third as deep: it was a hard dark band there) */ c.shade.x = mix(c.shade.x, 1.0, 0.65 * (1.0 - smoothstep(0.8, 0.95, c.rest.y))); } } c.what = vec4u(pack4x8unorm(tone_), pack4x8unorm(tone2_), flags_ | select(0u, 65536u, free_) /* (they are held for no child) */ | (ends_.y << 24u), u32(max(select(v.strip.x, v.uv.y, (v.more.y & 32u) != 0u), 0.0) + 0.25));
  var response_ = matter_ >= avatarLawFrom && matter_ <= avatarLawTo;
  // Preserve the uncoated surface of a child with ice skin.
  if (matter_ == ${M.ice}u && (cell_ == 0u || cell_ >= 100u)) { response_ = (u32(avatar_face(k, ${F.bits}) + 0.5) & ${FACE_BIT.grown}u) != 0u; }
  c.what.z |= select(0u, ${RESPONSE}u, response_);
  ${LIES.limb}
  // Without surface relief, cotton and denim read only the last third of
  // the drape. Resolve the layer and UV bounds here, once per vertex.
  ${through ? "" : `let pattern_ = c.what.y >> 24u;
  let cached_ = pattern_ > ${PR.speckle}u && pattern_ < ${PRINTS.length}u && pattern_ != ${PR.fade}u && pattern_ != 22u && pattern_ != ${PR.web}u;
  if (!avatarRelief() && cell_ >= 100u && cell_ < 107u && (matter_ == ${M.cloth}u || matter_ == ${M.denim}u) && (pattern_ == 0u || cached_) && (c.what.z & ${(8 << 8) | (3 << 17)}u) == 0u) {
    c.what.z |= ${PLAIN}u;
    let dn_ = cell_ - 100u; let di_ = avatarDrapes[dn_ >> 2u][dn_ & 3u];
    c.what.w |= select(255u, di_, dn_ < 6u && di_ < textureNumLayers(drapeWay)) << 24u;
    c.strip /= max(f32(c.what.z >> 24u) / 500.0, 0.004);
    let e_ = 1.5 / f32(textureDimensions(drapeWay).y);
    c.uv.y = (clamp(c.uv.y, e_, 1.0 - e_) + 2.0) / 3.0;
    c.shade.z = f32(avatarDrapes[1].w == 1u);
  } else if (!avatarRelief() && matter_ == ${M.skin}u && cell_ == 0u && (c.what.y >> 24u) == 0u && (c.what.z & (3u << 17u)) == 0u && c.shade.y == 0.0) {
    c.what.z |= ${PLAIN}u;
  }`}
  return c;
}
fn avatarStitch(edge: f32, hem: f32, px: f32) -> f32 { return 1.0 - smoothstep(0.0006, 0.0012 + px, abs(edge - hem)); }
fn avatarDouble(tone: vec3f, px: f32, edge: f32) -> vec3f { return mix(tone, select(1.5 * tone + 0.05, 0.6 * tone, tone.g > 0.5), 0.8 - 0.8 * smoothstep(0.0006, 0.0012 + px, abs(abs(edge - 0.013) - 0.003))); }
fn avatarWash(c: VertexOutput, edge: f32, ao: f32, green: f32) -> f32 {
  let pale = saturate(smoothstep(0.45, 1.0, c.faces.z) * (1.0 - smoothstep(0.04, 0.32, abs(c.rest.y - 0.64))) + 1.0 - smoothstep(0.004, 0.03, edge)) * saturate(4.0 * ao - 1.8) * (1.0 - green * green);
  return mix(0.86, c.shade.w, pale);
}
fn avatarLining(what: vec4u, tone: vec3f) -> vec3f { return select(tone * 0.6, avatarTone(f32(what.w & 16777215u)) * 0.8, (what.z & 8192u) != 0u); }
fn avatarFoldLight(lay: f32, depth: f32, edge: f32) -> f32 {
  return mix(1.0, depth, 0.8) * (1.0 + 1.35 * (lay - 0.5)) * mix(0.68, 1.02, smoothstep(0.0, 0.07, edge));
}
${SENDS}fn fragment(c: VertexOutput) -> ${through ? "vec4f" : "Painted_"} {
  let k = c.thing; let laid = c.what.x >> 24u; var m = laid; let print = c.what.y >> 24u; let cell = c.what.z & 255u; let flag = (c.what.z >> 8u) & 255u; let psize = f32(c.what.z >> 24u) / 500.0; var n = normalize(c.normal);
  let v = -eyeWay_(c.at); let back = dot(n, v) < -0.05 && !c.frontFacing; if (back) { n = select(-n, v, m == ${M.hair}u && c.uv.y < 1.5); }
  let first = avatarUnpack(c.what.x); var tone = first; var rough = 1.0; var soft = 0.5; var sheen = 0.15; var metal = 0.0; var glow = 0.0; var ao = c.shade.x;
  let px = c.footprint;
  let isWord = cell > 0u && cell < 100u; let isCloth = cell >= 100u; let lent = c.shade.z; let piece = isWord && c.shade.y > 0.9; var word9 = vec2f(0.0, 1.0); let edge = c.shade.y * 0.1;
  // (an arm raised high draws a fold of its cloth open, and its corners' normals look far away from how its faces lie, all of it glancing, and leather gray as the sky. A corner's normal is the sum of what its bones make of it, and the shorter the further they turn apart: from 60 degrees to 120 what glances is turned to the eye and has no shine, by what goes over from corner to corner, so no face of the fold is lit by itself. And a narrow gown that a stride draws taut between two legs is seen from the side, where its corners look behind her, past the eye: patent, scales and sequins were white there. drawn9: 0 there)
  let drawn9 = select(1.0, 1.0 - max((1.0 - smoothstep(0.5, 0.87, length(c.normal))) * (1.0 - smoothstep(0.1, 0.5, dot(n, v))), smoothstep(0.0, 0.2, -dot(n, v))), isCloth); n = normalize(n + (1.0 - drawn9) * v);
  // A painted item takes its shine from the original surface, weighted by its dye.
  let responds = (c.what.z & ${RESPONSE}u) != 0u; let surfaceNormal = n;
  if (!isWord && m == ${M.skin}u) { let says9 = avatarSkinSaid(-c.shade.z); rough = says9.x; soft = says9.y; sheen = 0.2; tone *= ${BLOODED("c.shade.w")}; }
  // Skin, cotton and denim without coatings have no other layers to read at this scale.
  // All materials share the rim, emission and final color below.
  ${through ? "" : `if (!avatarRelief() && (c.what.z & ${PLAIN}u) != 0u) {
    if (back) { tone = avatarLining(c.what, tone); }
    else if (isCloth) {
      var f = vec2f(1.0, 0.5);
      let layer = c.what.w >> 24u;
      if (layer < 255u) { f = textureSampleLevel(drapeWay, linearSampler, c.uv, i32(layer), 0.0).ba; }
      if (print > 0u && psize > 0.0) {
        let w = fwidth(c.strip);
        let share = avatarPrintInk(print, c.strip, max(w.x, w.y));
        tone = mix(tone, select(vec3f(0.5), avatarUnpack(c.what.y), share > 0.0), abs(share));
      }
      let lay = select(0.5, f.y, c.shade.z > 0.5);
      if (m == ${M.denim}u) {
        tone = avatarDouble(tone, px, edge) * avatarWash(c, edge, ao, first.g);
        tone *= mix(0.95, 1.04, lay) * mix(0.9, 1.02, smoothstep(0.0, 0.07, edge));
      } else {
        let st = avatarStitch(edge, 0.016, px);
        tone = max(tone, vec3f(0.008 * max(n.y + 0.5, 0.0)));
        tone *= avatarFoldLight(lay, f.x, edge) * (1.0 - 0.3 * st);
        ao *= 1.0 - 0.25 * st;
      }
    }
    if (isCloth) { sheen = select(0.5, 0.3, m == ${M.denim}u); }
  } else {`}
  var response = select(drawn9, 0.0, isWord && !piece);
  var fab = select(select(select(0u, u32(c.shade.y * 255.0 + 0.5), isWord), c.what.z >> 26u, piece), (cell - 100u) / 7u, isCloth);
  let lines9 = piece && ((c.what.z >> 24u) & 3u) == 2u; var ply = avatarPly(0.0, 0.0, 0.0, 0.0, 0.0); var lay9 = 0.5; var thread9 = 0.5; var fold9 = 1.0; let plain9 = isCloth && (m == ${M.cloth}u || m == ${M.knit}u) && (fab == 0u || fab == ${FB.ribbed}u);
  // (denim is washed where it is worn; a coat's wool is felted of hairs of many tones, its nap, which a drape's picture holds, and any drape's where it hangs with none. Plain cloth has no light of its own to show: it is told by how it lies, broad, to its hems, and by a thread that runs round and along the limb, near by)
  let felt9 = fab == ${FB.wool}u && m == ${M.cloth}u;

  if (piece) { tone = select(avatarPieced(c.uv, cell - 1u + select(0u, 256u, ((c.what.z >> 24u) & 3u) == 1u), c.what.y, vec2f(f32(c.what.w), max(c.strip.y, 0.0)), first).rgb, first, lines9 && !c.frontFacing); rough = select(0.7, 1.0, lines9); sheen = 0.1; if (((c.what.z >> 24u) & 3u) == 1u) { rough = 0.88; sheen = 0.3; m = ${M.hair}u;
    // (a painted hair of more than one tone says in its strip's second how far from its root a place is, as a hair of strands does)
  }
  }
  else if (isWord || isCloth) {
    var way = vec3f(0.5);
    ${through ? "if (isCloth) { way.z = 1.0; }" : `if (isCloth && (m != ${M.metal}u || fab > 0u)) { let dn = (cell - 100u) % 7u; if (dn < 6u) { let hung9 = avatarCloth(dn, c.uv, c.strip, felt9); way = hung9.way; lay9 = hung9.lay; thread9 = hung9.thread; fold9 = way.z; way = mix(way, vec3f(0.5, 0.5, 1.0), max(lent, select(0.0, f32(c.what.z >> 24u) / 255.0 * avatarBand(c.rest.y, 0.98, 1.1, 1.3, 1.36) * (1.0 - smoothstep(0.12, 0.17, abs(c.rest.x))) * smoothstep(0.0, 0.06, c.rest.z), print == 0u || print == 22u))); ao = min(ao, mix(1.0, way.z, 0.7)); } else if (felt9) { thread9 = select(0.5, drapeWay(avatarThread(c.strip, true), 0u).a, avatarDrapes[1].w == 1u); } }`}
    else {
      let li = cell - 1u; var pic = vec3f(0.6, 0.0, 0.0); if (li < textureNumLayers(wordPaint)) { pic = wordPaint(c.uv, li).rgb; } if (pic.r < max(pic.g, pic.b)) { fab = 0u; }
      ${through ? "way = vec3f(0.5, 0.5, 0.0);" : `if (li < textureNumLayers(wordWay)) { let e = 1.5 / f32(textureDimensions(wordWay).y); let y = clamp(c.uv.y, e, 1.0 - e); way.z = wordWay(vec2f(c.uv.x, (y + 2.0) / 3.0), li).r;
        if (avatarRelief()) { way.x = wordWay(vec2f(c.uv.x, y / 3.0), li).r; way.y = wordWay(vec2f(c.uv.x, (y + 1.0) / 3.0), li).r; } }`}
      tone = avatarWorded(pic, first, avatarUnpack(c.what.y), avatarTone(f32(c.what.w))); let ws9 = avatarWordShares(pic); word9 = vec2f(ws9.w * (1.0 - ws9.z), avatarWordLight(pic, ws9.xyz)); if ((flag & 2u) != 0u) { tone *= 0.3; }
      // (4 on a word's corner: its third tone is their own skin, a foot in a sandal, and takes light as their skin does: as leather it was gray in its shade, where the leg over it is warm)
      if ((flag & 4u) != 0u) { soft = max(soft, smoothstep(0.2, 0.4, (pic.b - max(pic.r, pic.g)) / max(pic.b, 0.001))); }
      // (A SHOE IS AS SMOOTH AS ITS PICTURE SAYS, so leather has one clear light on its toe, and what of it is near black sends half of the sky's light that a paler one does: all of it lay over black shoes as a gray, beside trousers as black as they. A thigh boot is one up to its rim: 16 on a word's corner)
      let steel = step(0.5, way.z); metal = steel; rough = max(select(way.z * 2.0, way.z * 2.0 - 1.0, steel > 0.5), 0.35); sheen = 0.3; if (steel < 0.5) { if (c.rest.y < 0.6 || (flag & 16u) != 0u) { sheen = 0.0; metal = 1.0 - smoothstep(0.02, 0.07, max(tone.r, max(tone.g, tone.b))); } else { let r = max(1.0 - rough, 0.1); rough = 1.0 - r * r; } }
      // (a shoe is of its matter where it is of its first tone, its upper: its sole and its laces, the other two, are as they are painted. It is so up a thigh boot's whole shaft. And where a place is of it but for a hair, it is all of it: a store's picture holds a trace of another tone in squares of four by four texels, and where leather was mixed to a hair under a roughness of 1 the lights gave it the sky's mirror, in small gray squares on a black boot. A head, a hat and a thing in the hand are as they are painted all over)
      ${through ? "" : `if (isWord && responds && c.rest.y < 0.9 && abs(c.rest.x) < 0.3 && !(laid == ${M.glass}u && fab == ${FB.vinyl}u)) { let w9 = avatarWordShares(pic); response = saturate(1.15 - 1.3 * w9.w * (w9.y + w9.z)) * (1.0 - steel); }`}
    }
    ${through ? "" : `if (avatarRelief()) { let d = vec2f(way.x * 2.0 - 1.0, 1.0 - way.y * 2.0);
    n = avatarFrame_(n, dpdx(rel_), dpdy(rel_), dpdx(c.uv), dpdy(c.uv), d, sqrt(max(1.0 - dot(d, d), 0.05))); }`}
  }
  // PRINTS, by the way round the limb or the trunk; a word's, on the plane its face lies nearest (prints.js avatarLaid: l9, the face's way, by how the place changes over the glass)
  if (print > 0u && print < ${PRINTS.length}u && print != 22u && psize > 0.0) { let l9 = abs(cross(dpdx(c.rest), dpdy(c.rest))); var q = c.strip; if (isWord) { q = avatarLaid(c.rest.x, c.rest.y, c.rest.z, l9.x, l9.y, l9.z); } if (print == ${PR.web}u) { q = avatarWebbed(c.rest.x, c.rest.y - c.strip.y, c.rest.z); } q /= max(psize, 0.004); let two = avatarUnpack(c.what.y); let lum = vec3f(0.3, 0.6, 0.1);
    ${printShare()}
    tone = mix(tone, select(two, two * dot(tone, lum) / max(dot(first, lum), 0.02), isWord), max(share9, 0.0)); tone = mix(tone, vec3f(0.5), max(-share9, 0.0)); }
  if ((isCloth || print == 22u) && edge < 0.038 + px) {
    // A HEM: turned under and sewn, as wide as its cloth asks; a knit's is a rib.
    let hemW = select(select(0.016, 0.034, m == ${M.knit}u), 0.012, m == ${M.leather}u);
    /* (a trim is the share of this pixel's cloth that lies nearer the edge than the trim is wide: one finer than a pixel is a whole line still, and fainter) */ if (print == 22u) { let h9 = max(0.5 * px, 0.001); let in9 = max(edge - h9, 0.0); tone = mix(tone, avatarUnpack(c.what.y), clamp((hemW + 0.003 - in9) / (edge + h9 - in9), 0.0, 1.0)); }
    if (m == ${M.denim}u) { /* (denim is sewn twice, in a paler thread; white denim in a darker) */ tone = avatarDouble(tone, px, edge); }
    else if (!felt9 && (m == ${M.cloth}u || m == ${M.knit}u || m == ${M.leather}u || m == ${M.paper}u)) { let st = avatarStitch(edge, hemW, px); tone *= 1.0 - 0.3 * st; ao *= 1.0 - 0.25 * st; }
    // (a plate's edge is turned and catches the light, with a line pressed in behind it)
    if (m == ${M.metal}u && print != 22u) { tone = mix(tone, tone * 1.5 + 0.06, 1.0 - smoothstep(0.004, 0.006 + px, edge)); tone *= 1.0 - 0.55 * (1.0 - smoothstep(0.002, 0.004 + px, abs(edge - 0.014))); }
    if ((flag & 8u) != 0u) { let band = 1.0 - smoothstep(0.011, 0.013, edge); tone = mix(tone, tone * 1.35 + 0.04, band); ao *= 1.0 - 0.45 * (1.0 - smoothstep(0.0008, 0.002 + px, abs(edge - 0.0125))); }
  }
  var lieAt = c.rest; var lieWay = c.faces.xyz; var dh = vec2f(0.0); if (c.limb.x > 0.5 && c.strip.y < 3.5) { let s = sign(c.rest.x + 1.0e-5); let turn = mat3x3f(0.7071, -0.7071 * s, 0.0, 0.7071 * s, 0.7071, 0.0, 0.0, 0.0, 1.0); lieAt = turn * lieAt; lieWay = turn * lieWay; }
  if (!isWord) {
    if (m == ${M.cloth}u) { sheen = 0.5; }
    else if (m == ${M.hair}u) { soft = 0.45; if (c.uv.y > 3.5) { if (avatarGlints()) { let l9 = avatarLockLit(c.uv, avatarLockRuns(c.strip, c.rest, c.at), c.what.z >> 24u, c.at, n, v, avatarKey(v), first, avatarUnpack(c.what.y), ao); tone = l9.tone; n = l9.n; ao = l9.ao; rough = 1.0; sheen = 0.0; }
      else { rough = 0.9; sheen = 0.35; } }
    else if (c.uv.y > 1.5) { let light = 0.2 + 1.1 * ao;
      if (c.uv.y > 2.5) { let s = avatarStrandsLit(c.uv.x * ${WIDE}, light); let most = max(max(tone.r, tone.g), max(tone.b, 0.02)); let own = tone * ((0.93 + 0.12 * (s.z - 0.5) + 0.06 * (s.w - 0.5)) * (1.0 - 0.18 * smoothstep(0.2, 0.6, most))); tone = mix(mix(own, tone * 0.45, s.y), tone * 1.55 + 0.05 * mix(vec3f(1.0), tone / most, 0.55), s.x); } else { tone *= light; }
      ao = mix(0.6, 1.0, ao); rough = 0.88; sheen = 0.3;
    } else { let s = avatarStrands(c.uv.x * ${WIDE}, c.uv.y, ao); let under = avatarUnpack(c.what.y); let most = max(max(tone.r, tone.g), max(tone.b, 0.02)); let pale = smoothstep(0.25, 0.7, avatarLuma(tone));
      let band = tone * (1.5 - 0.2 * pale) + (0.06 - 0.03 * smoothstep(0.01, 0.12, most)) * mix(vec3f(1.0), tone / most, 0.7) + 0.22 * pale * max(vec3f(1.0) - tone, vec3f(0.0)); let own = tone + (0.02 - 0.02 * smoothstep(0.01, 0.07, most)) * mix(vec3f(1.0), tone / most, 0.5); tone = mix(mix(under, own * (1.0 + 0.05 * (s.z - 0.5)), select(s.x, 0.0, back)), band, select(s.y, 0.0, back)); n = normalize(mix(n, v, select(0.6 * (1.0 - s.x), 0.0, back))); ao = 1.0; rough = 1.0; sheen = 0.0; }
    }
    else if (m == ${M.fur}u) { sheen = 0.4; }
    else if (m == ${M.stone}u) { sheen = 0.1; }
    else if (m == ${M.knit}u) { sheen = 2.2; ply = avatarPly(500.0, -900.0, 600.0, 0.8, 0.42); }
    else if (m == ${M.denim}u) { sheen = 0.3; let blue9 = 1.0 - 0.7 * first.g * first.g; /* (a white twill shows its threads less) */ ply = avatarPly(0.0, 125.0, 175.0, 0.4 * blue9, 0.26 * blue9);
      // (denim's dye goes where it is worn, and it is a lighter blue there of its own: along a thigh's front and a knee, and at each edge)
      // Use the same filtered weave that follows the garment's cut.
      tone *= avatarWash(c, edge, ao, first.g) * (1.0 + 0.35 * blue9 * (thread9 - 0.5)); }
    else if (m == ${M.moss}u) { sheen = 0.9; tone *= vec3f(0.935, 0.96, 0.675); }
    else if (m == ${M.slime}u) { soft = 1.0; }
    else if (m == ${M.paper}u) { sheen = 0.5; }
  }
  if (m == ${M.hair}u && (piece || !isWord)) {
${DYEASKED}${DYELAID}  }
  if (responds && (!isWord || response > 0.0)) { let a9 = avatarMatter(laid, vec4f(rough, metal, sheen, glow)); let by9 = select(1.0, response, isWord);
    if (avatarGlints()) { tone = mix(tone, avatarMatterTone(select(laid, ${M.cloth}u, !isWord && (fab == ${FB.velvet}u || fab == ${FB.satin}u || fab == ${FB.lame}u || (fab == ${FB.vinyl}u && m == ${M.glass}u))), tone, select(n, surfaceNormal, isWord), v), response); } rough = mix(rough, a9.x, by9); metal = mix(metal, a9.y, by9); sheen = mix(sheen, a9.z, by9); glow = mix(glow, a9.w, by9); }
  if (!isWord) {
    // (what is fur, stone, wood, leather, bone or moss is of its stuff's picture: stuffs.js)
    let stuff = ${stuffMatters.reduce((to, [w, l]) => `select(${to}, ${l}u, m == ${M[w]}u)`, "255u")};
    if (stuff < 255u) { let s = avatarStuff(stuff, lieAt, lieWay, 0.0); tone *= mix(s.light, 1.0, 0.85 * first.g); rough = s.rough; dh = s.dh; if (m == ${M.leather}u) { tone = mix(tone, tone * 1.5 + 0.015, 0.6 * (1.0 - smoothstep(0.001, 0.005, edge)) * select(0.0, 1.0, isCloth)); } }
    if (avatarRelief()) {
${handPainted("normalize(c.faces.xyz)", true)}
${footPainted("normalize(c.faces.xyz)", true)}
      // (and with age a hand's back and a neck fold: aged.js)
      if (m == ${M.skin}u && (flag & 1u) != 0u) { let old9 = avatar_face(k, ${F.lined}); if (old9 > 0.0) { let rx8 = dpdx(c.rest); let ry8 = dpdy(c.rest); var high8 = 0.0;
        if (hand9) { let f9 = normalize(c.faces.xyz); let o9 = avatarOldHand(c.uv.x - 8.0, c.uv.y, 0.70711 * (select(-1.0, 1.0, c.rest.x > 0.0) * f9.x + f9.y), old9, px); tone *= o9.x; high8 = o9.y; }
        else { let s9 = max(avatar_face(k, ${F.headS}), 1.0e-4); let o9 = avatarOldNeck((c.rest - vec3f(avatar_face(k, ${F.headX}), avatar_face(k, ${F.headY}), avatar_face(k, ${F.headZ}))) / s9, rx8 / s9, ry8 / s9, old9); tone *= 1.0 - 0.3 * max(o9.x, 0.0) * vec3f(0.77, 1.04, 1.16); dh -= 0.0011 * o9.yz; }
        dh += vec2f(dpdx(high8), dpdy(high8)); } }
    }
    tone = mix(tone, tone * 1.4 + 0.05, select(0.0, c.shade.y, !isCloth && m != ${M.hair}u && !(${ handPainted("", true).match(/let hand9 = ([^;]+);/)[1]}) && print != 22u && (flag & 4u) == 0u) * (1.0 - glow) * 0.55);
  }
  // Dye fades along raised folds. Felt wears in its nap.
  let aged9 = select(lay9, 0.5 + 1.2 * (thread9 - 0.5), felt9);
${WOVEN}  // (and black that does not shine has a soft broad light on the side the light comes from and where it lies out; a seam in it stays darker)
  if (isCloth && (m == ${M.cloth}u || m == ${M.knit}u || m == ${M.denim}u) && ((${SHINES}u >> fab) & 1u) == 0u) { tone += avatarBlack(tone, 0.03 * pow(saturate(dot(n, avatarKey(v))), 3.0) * (0.7 + 0.6 * lay9) * (1.0 - 0.3 * saturate(dot(n, sunDirection()))) * ao) * min(1.0, (tone.g + 0.001) / (first.g + 0.001)); }
  // (a thread narrower than four pixels beats against them, in lines like a wood's grain: from there on a cloth is asked for none. A knit's ribs are so wide that they are seen from further off)
  // (how a place changes to the next pixel is asked where every pixel near asks it: what is a triangle's own, and how far off, where nothing is seen yet)
  if (avatarRelief()) {
    if (px < 0.0122 && (ply.steep > 0.0 || isWord)) {
      let rx9 = dpdx(c.rest); let ry9 = dpdy(c.rest); let to9 = vec2f(dpdx(edge), dpdy(edge)); let fine9 = px * max(length(ply.way), ply.columns);
      let rib9 = select(1.0, edge / 0.034, m == ${M.knit}u && isCloth);
      if (ply.steep > 0.0 && (fine9 < 0.28 || rib9 < 1.0)) {
        let near9 = 1.0 - smoothstep(0.18, 0.28, fine9); ply.steep *= near9; ply.dark *= near9;
        let on = avatarRound(c.rest, rx9, ry9, c.faces.xyz, c.uv, select(vec2f(0.0), select(vec2f(0.95, 0.3), vec2f(0.82, 0.0), m == ${M.knit}u), c.uv.x != 0.0));
        // (a knit is gathered by ribs, hangs over them, and they lie in its shade, where its edge goes round a limb, at its hem, cuffs and collar: not down an opening, nor at a shoulder's seam, whose edge lies further out than a neck's, 10 cm. Round a trunk as many to a palm as round a wrist: half as many stood there as the gathers of a frill. They end 5 mm short of the edge, which is cast off in one line)
        if (rib9 < 1.0) { let round = vec2f(on.x.x, on.y.x); let from9 = abs(c.rest.x) - edge * sign(c.rest.x) * dot(to9, vec2f(rx9.x, ry9.x)) / max(dot(to9, to9), 1.0e-12);
          // The distance into a waistband increases up the knit. The
          // distance into a collar decreases. Both can sit at the same
          // height on two different people.
          let hem9 = on.at.y == c.rest.y && dot(to9, vec2f(on.x.y, on.y.y)) > 0.0;
          if ((hem9 || from9 < 0.1 || abs(c.rest.x) > 0.22) && abs(dot(to9, round)) < 0.94 * length(to9) * length(round)) { let seen9 = 1.0 - select(smoothstep(0.008, 0.012, px), smoothstep(0.004, 0.006, px), hem9); let end9 = seen9 * smoothstep(0.05, 0.2, rib9); ply = avatarPly(0.0, select(50.0, 100.0, hem9), 0.0, select(1.1, 0.7, hem9) * end9, 0.5 * end9); tone *= 1.0 - (0.1 + 0.35 * smoothstep(0.5, 0.95, rib9)) * seen9; } }
        if (m == ${M.denim}u) { /* (a warp's thread is thick and thin along itself) */ let slub9 = avatarBlot(on.at.x * 260.0, on.at.y * 45.0); tone *= 1.0 + 1.9 * ply.dark * (slub9 - 0.5); ply.dark *= 2.0 * slub9; }
        let t = avatarThreads(on, ply); tone *= t.x; dh += t.yz;
      }
    }
  }
${SKINCOAT}  // (asked of every pixel: in a branch of its own it has no neighbour to tell by how far it lies from it, and a Pixel's cloth was peppered with black dots)
  // (plain cloth has no slope of its own. What parts them is a triangle's own: how a place changes to the next pixel is asked by every pixel near or by none)
  if (avatarRelief()) { if (!isCloth || m != ${M.cloth}u || cell >= 107u) { n = avatarBump(n, c.at, dh); } } rough = mix(1.0, rough, drawn9); sheen *= drawn9;
  // (the inside of cloth: in its shade, and of its lining's tone where it has one, 32; a lining that is made looks in, and its other side is out where a fold lets it)
  if (back != lines9 && (laid != ${M.hair}u || c.uv.y > 1.5)) { tone = avatarLining(c.what, tone); }
  if (isCloth && metal < 0.5) {
    if (plain9) { tone *= avatarFoldLight(lay9, fold9, edge) * (1.0 + (0.12 - 0.075 * saturate(first.g)) * 2.0 * (thread9 - 0.5)); }
    else { tone = mix(tone * 0.95, mix(tone, vec3f(avatarLuma(tone)), 0.04) * 1.04, aged9) * mix(0.9, 1.02, smoothstep(0.0, 0.07, edge)); }
  }
  ${through ? "" : "}"}
  // (cloth and hair are paler at their rim)
  // (a face in a crease may be turned past the eye: it is no rim. And of who is held for no child none of it is where a place is shut: the inner side of a thigh is seen along itself as one whole face, and lay under the fork as a pale wedge)
  let nv = abs(dot(n, v)); let off = saturate(1.0 - nv); /* (nor is cloth a mirror where it is seen along itself: at a limb's edge that is a line, and there it was the whole side of a gown) */ if (isCloth && m != ${M.metal}u) { rough = mix(1.0, rough, smoothstep(0.0, 0.35, nv)); }
  // (and cloth from further in: its threads stand up into the light; a knit's and a velvet's, longer, at its very edge, so a black one is black. What is worn is paler where it is rubbed and darker toward its edges, its said tone the middle of it. No cloth mirrors what is round it)
  var color = tone * (0.55 + 0.45 * ao) + off * off * select(off, 1.0, isCloth && sheen < 1.5) * sheen * 0.35 * (1.0 - metal) * (0.7 + 0.3 * n.y) * (tone + 0.12) * select(1.0, ao, (c.what.z & 65536u) != 0u);
  var glows = vec3f(0.0); if (glow > 0.0) { glows = tone * (0.95 + 0.75 * clamp(0.5 + 0.5 * dot(n, normalize(vec3f(-0.4, 0.8, 0.45))), 0.0, 1.0) + 0.5 * off * off * off) * glow * 0.9; color *= 1.0 - 0.9 * glow; }
  occlusion(0.5 + 0.5 * ao); soft_(avatarFlesh * soft * (1.0 - min(glow, 1.0)), tone);
  ${through ? BLENDED : "if (layerDepth__said) { layerDepth_(c.faces.w, v); } return avatarPixel(color, glows, c.at, n, rough, metal, k, c.rest, nv, c.pixel.xy);"}
}
`;
};
export const shader = paint({});

export const handed = true, painted = (skin, more) => paint({ skin, more });

export const hides = 0, turns = nets.turnable === true, turning = () => shader;

export const turningAhead = turns ? ahead : undefined;
export const blended = paint({ through: true }), sheer = blended, sheercoat = blended;
const STUFFED = new RegExp(`"(${stuffMatters.map(([w]) => w).join("|")}|glass|ice)"`), ARMLESS = /^(shoes|socks|legs|skirt|belt)$/;

export const coat = shader, woven = coat, wovencoat = coat;
export const lookcoat = paint({ cutout: true }), dyes = true;
export function bares(P) { return 2 * !STUFFED.test(JSON.stringify({ ...P, told: 0, raw: 0, wear: P.wear.filter((w) => !ARMLESS.test(w.kind)), also: P.also.filter((a) => /arm|hand|shoulder/i.test(a.on)) })); }

;$run.rule=2;$module("avatar/art.js",$m,{});
