import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./handpaint.js";$run.rule=3;

import { MATTER as M } from "./person.js";
import { BEDS } from "./fingers.js";
import { FINGER, HANDS } from "./handmap.js";
export { handMap, fingersOut } from "./handmap.js";
import { FLUSHES, PALES } from "./flushes.js";

export const HANDED = HANDS - 1;
const { across: ACROSS, face: FACE } = BEDS.Thumb;
const DIGITS = Array.from({ length: FINGER.length / 4 }, (_, i) => FINGER.slice(4 * i, 4 * i + 4));

const f5 = (v) => v.toFixed(5);
const HAND = `
const avatarHandDigits_ = array<vec4f, ${DIGITS.length}>(${DIGITS.map((r) => `vec4f(${r.map(f5).join(", ")})`).join(", ")});
fn avatarHandLine_(d: f32, r: f32, w: f32) -> f32 { return 1.0 - smoothstep(0.4 * r, r + w, abs(d)); }
fn avatarHandPair_(x: f32, d: f32, r: f32, w: f32) -> f32 { return avatarHandLine_(x - d, r, w) + avatarHandLine_(x + d, r, w); }
fn avatarHand(a: f32, z: f32, na: f32, nz: f32, nu: f32, px: f32, worn: f32) -> vec4f {
  var f = 0u; var s = 1.0; var x = 0.0; var near = 9.0; var dart = 9.0;
  for (var i = 0u; i < 5u; i++) {
    let tip = avatarHandDigits_[2u * i]; let joints = avatarHandDigits_[2u * i + 1u];
    let p = tip.x - a; let q = tip.y - z; let b = p * tip.z + q * tip.w; let c = p * tip.w - q * tip.z;
    let d = abs(c) / joints.x + max(0.0, b - joints.w) * 60.0;
    if (d < near) { near = d; f = i; s = b; x = c; }
    if (i > 0u && i < 4u) { dart = min(dart, max(abs(c), abs(b - joints.w - 0.028) - 0.018)); }
  }
  let tip = avatarHandDigits_[2u * f]; let joints = avatarHandDigits_[2u * f + 1u];
  let wide = joints.x; let at = abs(x) / wide; let root = joints.w; let thumb = select(0.0, 1.0, f < 1u);
  let on = smoothstep(-0.005, 0.025, a); let w = max(px, 0.00025);
  let back = select(nu, dot(vec3f(${FACE.map(f5).join(", ")}), vec3f(na, nz, nu)), thumb > 0.0);
  let finger = 1.0 - smoothstep(root - 0.016, root + 0.002, s);
  let j1 = s - joints.y; let j2 = s - joints.z + thumb; let j3 = s - root;
  let b1 = smoothstep(0.0, 0.6, back); let p1 = smoothstep(0.0, 0.6, -back); let round = 1.0 - smoothstep(0.95, 1.35, at);
  let side = select(nz * tip.z - na * tip.w, dot(vec3f(${ACROSS.map(f5).join(", ")}), vec3f(na, nz, nu)), thumb > 0.0);
  let next = select(select(select(abs(side), 0.0, thumb > 0.0), side, f == 4u), -side, f == 1u);
  let deep = smoothstep(0.3, 0.95, next) * (0.4 + 0.6 * smoothstep(0.012, root - 0.012, s)) * (1.0 - smoothstep(root, root + 0.012, s));
  var light = 1.0 - 0.42 * deep; var flush = 0.0; var nail = 0.0; var high = 0.0;
  light -= 0.16 * b1 * smoothstep(0.75, 1.25, at) * (1.0 - smoothstep(0.006, 0.02, abs(j3 + 0.004))) * (1.0 - thumb);
  let fine = 1.0 - smoothstep(0.0005, 0.002, px);
  if (worn < 0.5) {
    flush = max(finger * (1.0 - smoothstep(0.002, 0.017, s)) * 0.9, b1 * max(0.6 * (1.0 - smoothstep(0.001, 0.009, abs(j1))), max(0.95 * (1.0 - smoothstep(0.002, 0.015, abs(j2))) * round, 0.9 * (1.0 - smoothstep(0.003, 0.019, abs(j3))) * (1.0 - smoothstep(0.5, 1.15, at)) * (1.0 - thumb))));
    flush = max(flush, p1 * 0.25);
    let bow = 0.0012 * at * at; let span = (1.0 - smoothstep(0.6, 1.05, at)) * (1.0 - smoothstep(root + 0.004, root + 0.02, s));
    light -= fine * span * (b1 * (0.15 * avatarHandLine_(j2, 0.0006, w) + 0.11 * avatarHandPair_(j2, 0.0026 + bow, 0.0005, w) + 0.1 * avatarHandPair_(j1, 0.0012 + bow, 0.0005, w)) + p1 * finger * (0.2 * avatarHandLine_(j1, 0.0008, w) + 0.22 * avatarHandLine_(j2, 0.0009, w) + 0.2 * avatarHandLine_(j3 + 0.016, 0.001, w)));
    let life = length(vec2f(a - 0.022, z - 0.036)) - 0.04; let head = 0.92 * (a - 0.0585 - 0.36 * z); let heart = 0.95 * (a - 0.076 - 6.0 * (z + 0.012) * (z + 0.012));
    light -= fine * smoothstep(0.3, 0.8, -nu) * smoothstep(root - 0.004, root + 0.01, s) * 0.2 * max(avatarHandLine_(life, 0.001, w) * (1.0 - smoothstep(0.02, 0.032, z)) * smoothstep(0.0, 0.012, a), max(avatarHandLine_(head, 0.0008, w) * avatarBand(z, -0.03, -0.018, 0.026, 0.034), avatarHandLine_(heart, 0.0009, w) * (1.0 - smoothstep(0.01, 0.018, z))));
    let nx = x / (0.8 * wide); let ny = (s - 0.0068) / (0.0062 + 0.0012 * thumb); let r = sqrt(sqrt(nx * nx * nx * nx + ny * ny * ny * ny)); let off = (1.0 - r) * 0.8 * wide; let faces = smoothstep(0.05, 0.3, back);
    nail = smoothstep(-0.5 * w, 0.5 * w, off) * faces; light -= 0.3 * faces * (1.0 - nail) * smoothstep(-0.0016 - w, -0.0001, off) * smoothstep(0.002, 0.0045, s) * finger; high = 0.0004 * smoothstep(-0.0002, 0.0007, off) * faces;
    light += nail * (0.12 + fine * (0.1 * smoothstep(0.45, 0.9, ny) + 0.22 * (1.0 - smoothstep(0.0016, 0.0026, s)))); flush *= 1.0 - 0.7 * nail; nail -= 0.9 * p1 * on;
  } else {
    let seam = max(avatarHandLine_(0.5 * (abs(side) - abs(back)), 0.05, w) * (1.0 - smoothstep(root - 0.012, root + 0.004, s)) * (1.0 - smoothstep(1.25, 1.6, at)), avatarHandLine_(dart, 0.0007, w) * smoothstep(0.2, 0.7, nu));
    light -= 0.26 * seam * (1.0 - smoothstep(0.001, 0.003, px)) + 0.16 * (1.0 - smoothstep(0.001, 0.004, px)) * (1.0 - smoothstep(0.7, 1.3, at)) * (1.0 - smoothstep(root - 0.002, root + 0.012, s)) * max(max(avatarHandLine_(j1, 0.0016, w), avatarHandLine_(j2, 0.002, w)), max(0.7 * avatarHandLine_(j2 - 0.0055, 0.0014, w), 0.7 * avatarHandLine_(j2 + 0.0055, 0.0014, w)));
    high = -0.0002 * seam;
  }
  return vec4f(flush * on, 1.0 - (1.0 - light) * on, nail, high);
}
`;
export const avatarHand = { wgsl: HAND };



export const handRegion = `c.uv.x > ${HANDED}.0 && abs(c.uv.y) < 0.2 && m != ${M.hair}u && !isCloth`;


export const handPainted = (faces, stands) => `    let hand9 = ${handRegion};${stands ? " var high9 = 0.0;" : ""} if (hand9 && !((flag & 1u) != 0u && m == ${M.fur}u)) { let s9 = select(-1.0, 1.0, c.rest.x > 0.0); let f9 = ${faces}; let bare9 = (flag & 1u) != 0u; let h9 = avatarHand(c.uv.x - ${HANDS}.0, c.uv.y, 0.70711 * (s9 * f9.x - f9.y), f9.z, 0.70711 * (s9 * f9.x + f9.y), px, select(1.0, 0.0, bare9));
      if (bare9) { tone = mix(tone, ${PALES}, abs(h9.z)); tone *= ${FLUSHES("h9.x")};${stands ? " rough = mix(rough, 0.4, max(h9.z, 0.0));" : ""} }
      // (a glove's open end, at its wrist or at each finger, is a roll of it, sewn: c.shade.y, how far from it, a tenth of a meter)
      if (!bare9) { let e9 = c.shade.y * 0.1; let soft9 = max(px, 0.0004); tone *= 1.0 - 0.45 * (1.0 - smoothstep(0.0, soft9 + 0.0012, abs(e9 - 0.0055))) * (1.0 - smoothstep(0.0012, 0.004, px));${stands ? " high9 = 0.0011 * (1.0 - smoothstep(0.0035, 0.0055, e9));" : ""} }
      tone *= h9.y;${stands ? " high9 += h9.w;" : ""} }${stands ? "\n    if (!isCloth) { dh += vec2f(dpdx(high9), dpdy(high9)); }" : ""}`;

;$run.rule=2;$module("avatar/handpaint.js",$m,{});
