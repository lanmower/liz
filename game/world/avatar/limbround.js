import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./limbround.js";$run.rule=3;avatarAbout.wgsl=`fn avatarAbout(x: f32, y: f32, z: f32, nx: f32, ny: f32, nz: f32, u: f32, v: f32, low: f32, out: f32) -> vec4f {
  let s: i32 = select((-1), 1, (x >= 0.0));
  let side: f32 = (x * f32(s));
  let on: bool = (select(max(max((0.15 - side), ((1.373 - side) - y)), (0.7 - y)), (min(u, (1.0 - u)) - min((0.215 + (0.6 * v)), (0.6575 - (1.5 * v)))), (u != 0.0)) < 0.0);
  let one: bool = (y < (low + (out * min(side, 0.18))));
  let deep: f32 = select(select(1.35, 1.0, one), 1.0, on);
  let r: f32 = select(select(0.15279, 0.076394, one), 0.0573, on);
  let a: f32 = select(select(x, (x - (0.1 * f32(s))), one), (0.7071 * ((nx * f32(s)) + ny)), on);
  let b: f32 = (select(z, nz, on) * deep);
  let l: f32 = max(((a * a) + (b * b)), 0.00001);
  let k: f32 = select((r / l), (1.0 / sqrt(l)), on);
  return vec4f((atan2(a, b) * r), select(y, (0.7071 * (y - side)), on), (b * k), (((-a) * k) * deep));
}`;
import { CORNER, FABRIC as FB, MATTER as M, TALL, smooth } from "./person.js";

export function avatarAbout(x, y, z, nx, ny, nz, u, v, low, out) {
  const s = x >= 0 ? 1 : -1, side = x * s, on = (u !== 0 ? Math.min(u, 1 - u) - Math.min(0.215 + 0.6 * v, 0.6575 - 1.5 * v) : Math.max(Math.max(0.15 - side, 1.373 - side - y), 0.7 - y)) < 0;
  const one = y < low + out * Math.min(side, 0.18), deep = on ? 1 : one ? 1 : 1.35, r = on ? 0.0573 : one ? 0.076394 : 0.15279;
  const a = on ? 0.7071 * (nx * s + ny) : one ? x - 0.1 * s : x, b = (on ? nz : z) * deep, l = Math.max(a * a + b * b, 0.00001), k = on ? 1 / Math.sqrt(l) : r / l;
  return [Math.atan2(a, b) * r, on ? 0.7071 * (y - side) : y, b * k, -a * k * deep];
}

const T = [0, 0, 0], _cIn = new Float64Array(8).fill(NaN), _cOut = new Float64Array(6);
function charcoalAt(a, k, felted, s) {
  const r = a[k], g = a[k + 1], b = a[k + 2], f = felted ? 1 : 0, i4 = s * 4, i3 = s * 3;
  if (r === _cIn[i4] && g === _cIn[i4 + 1] && b === _cIn[i4 + 2] && f === _cIn[i4 + 3]) { a[k] = _cOut[i3]; a[k + 1] = _cOut[i3 + 1]; a[k + 2] = _cOut[i3 + 2]; return; }
  const d = r - g, warm = 0.5 * (r + g) - b;
  const maxc = r > g ? (r > b ? r : b) : (g > b ? g : b);
  const gray = (1 - smooth(0.045, 0.07, Math.sqrt(d * d + warm * warm))) * (1 - smooth(0.28, 0.42, maxc));
  const y = 0.3 * r + 0.6 * g + 0.1 * b, mixk = 0.6 * gray * smooth(0, 0.02, warm);
  const by = felted ? Math.sqrt(1 + (0.04 * gray * smooth(0.02, 0.15, y)) / Math.max(y * y, 0.0004)) : 1;
  const or = (r + (y - r) * mixk) * by, og = (g + (y - g) * mixk) * by, ob = (b + (y - b) * mixk) * by;
  _cIn[i4] = r; _cIn[i4 + 1] = g; _cIn[i4 + 2] = b; _cIn[i4 + 3] = f;
  a[k] = _cOut[i3] = or; a[k + 1] = _cOut[i3 + 1] = og; a[k + 2] = _cOut[i3 + 2] = ob;
}

export function saysOnce(a, o) {
  const m = Math.round(a[o + 10] * 255); if (m === M.skin || m === M.hair || m === M.metal) return; const cell = a[o + 27], print = Math.round(a[o + 14] * 255), wool = cell >= 100 && Math.trunc((cell - 100) / 7) === FB.wool;
  charcoalAt(a, o + 7, wool, 0); charcoalAt(a, o + 11, wool, 1);
  if (a[o + 28] & 32) { const u = Math.trunc(Math.max(a[o + 16], 0) + 0.25); T[0] = (u & 255) / 255; T[1] = ((u >> 8) & 255) / 255; T[2] = ((u >> 16) & 255) / 255; charcoalAt(T, 0, false, 1); a[o + 16] = Math.round(T[0] * 255) + 256 * Math.round(T[1] * 255) + 65536 * Math.round(T[2] * 255); }
  if (cell >= 100 && cell < 106 && (print === 0 || print === CORNER.trim) && (m === M.cloth || m === M.knit)) {
    const x = -a[o] * TALL, y = (a[o + 1] + 0.5) * TALL, u = a[o + 15], v = a[o + 16], t = avatarAbout(x, y, -a[o + 2] * TALL, -a[o + 3], a[o + 4], -a[o + 5], u, v, m === M.knit ? 0.82 : 0.95, m === M.knit ? 0 : 0.3); a[o + 17] = Math.abs(t[0]); a[o + 18] = t[1];
  }
}

;$run.rule=2;$module("avatar/limbround.js",$m,{});
