import{havingAt as $havingAt,module as $module,on,spawnAt as $spawnAt}from"../../../spawn/core/world.mjs";import{canvas}from"../../../spawn/device/device.mjs";import{gpu}from"../../../spawn/draw/gpu.mjs";import{run as $run,site as $site}from"../../../spawn/core/run.mjs";import{runs as $runs}from"../../../spawn/net/authority.mjs";import*as $m from"./paint.js";$run.rule=3;const $s0=$site("sdf/paint.js",15,0),$s1=$site("sdf/paint.js",31,1);

import { CELL, B, RB, LAYER } from "./levels.js";
export const listed = [];


export const laid = { n: 0, rows: new Int32Array(12 * 64) };



export const owes = { next: () => false, laid() {}, box() {}, slots: LAYER, rests: false };


const CELLS = B * (2 * RB + 1), PX = 4 * CELLS, NOWHERE = 2147483000;
export const views = $havingAt($s0, "sdf/view");







const SAMPLES = B ** 3 * LAYER;
const sdfWork = new Float32Array(12);
export const buffers = { sdfWork, sdfDrawn: Object.assign(() => drawn ? 20 * SAMPLES : 4, { scratch: true }), sdfTints: () => 4 * B ** 3 * owes.slots };
export const textures = { sdfSlab: { format: "depth16unorm", size: [PX, PX] } };



export const passes = [{ label: "surface colors wiped", shader: "sdfLays", turn: 0, count: () => 5 * wipes }, { label: "surface colors painted", shader: "sdfPaint", target: "sdfSlab", camera: [views, "sdfView"], pipeline: { cullMode: "none", depthCompare: "always", depthWriteEnabled: true, blend: null }, made: true, times: () => draws, dirty: (ts, mesh) => owes.box(ts, mesh) }, { label: "surface colors laid", shader: "sdfLays", turn: 1, count: () => lays }];
$spawnAt($s1, { "sdf/view": { space: NOWHERE, px: PX } });
export function sdfView(t, out) {
  const s = t.sdf.view, a = s.axis, px = s.px;
  out.at.space = s.space; out.at.x = s.x; out.at.y = s.y; out.at.z = s.z;
  out.rotation.x = a === 1 ? -Math.PI / 2 : 0; out.rotation.y = a === 0 ? Math.PI / 2 : 0; out.rotation.z = 0;
  out.fov = 0;
  out.size.x = a === 0 ? s.deep : s.wide; out.size.y = a === 1 ? s.deep : s.high; out.size.z = a === 0 ? s.wide : a === 1 ? s.high : s.deep;
  out.resolution.x = Math.min(PX, Math.max(1, Math.round(out.size.x * px))); out.resolution.y = Math.min(PX, Math.max(1, Math.round(out.size.y * px)));
}


const ROW = new Int32Array(12);
let job = false, step = 0, said = false, wipes = 0, draws = 0, lays = 0, drawn = false;
function rests() {const $r=$run.rule,$t=$run.thing;try{ for (const t of views) {let $g0=$run.rule=$runs($run.thing=t);if (t.sdf.view.space !== NOWHERE) t.sdf.view.space = NOWHERE;;};$run.rule=$r;$run.thing=$t; }finally{$run.rule=$r;$run.thing=$t}}


$run.rule=2;on("draw", () => {const $r=$run.rule,$t=$run.thing;try{
  wipes = draws = lays = 0;
  $run.rule=2;if (said) { said = false; owes.laid(ROW); laid.rows.set(ROW, 12 * (laid.n++ % 64)); }
  if (!job) {
    if (!owes.next(ROW)) { if (step >= 0) { step = -1; rests(); } if (owes.rests) drawn = false; return "tick"; }
    job = true; step = 0;
  }
  if (canvas.making) { step = 0; return; }
  
  drawn = true;
  const r = ROW, o = 0, c = CELL[r[1]];
  if (step === 3) { job = false; step = -1; rests(); lays = (r[8] - r[5] + 1) * (r[9] - r[6] + 1) * (r[10] - r[7] + 1) * B ** 3; said = true; return; }
  draws = 1;
  const x = (r[o + 2] * RB + r[o + 5]) * B, y = (r[o + 3] * RB + r[o + 6]) * B, z = (r[o + 4] * RB + r[o + 7]) * B, w = (r[o + 8] - r[o + 5] + 1) * B, h = (r[o + 9] - r[o + 6] + 1) * B, d = (r[o + 10] - r[o + 7] + 1) * B;
  sdfWork[3] = step;
  if (step === 0) { wipes = w * h * d; sdfWork[0] = r[o + 1]; sdfWork[1] = c; sdfWork[2] = r[o]; sdfWork[4] = x; sdfWork[5] = y; sdfWork[6] = z; sdfWork[8] = w; sdfWork[9] = h; sdfWork[10] = d; gpu.writeBuffer(sdfWork); }
  else gpu.writeBuffer(sdfWork, 0, 4);
  for (const t of views) {$run.thing=t; const v = t.sdf.view; v.axis = step; v.wide = w * c; v.high = h * c; v.deep = d * c; v.x = (x + w / 2) * c; v.y = (y + h / 2) * c; v.z = (z + d / 2) * c; v.px = 4 / c; if (v.space !== r[o]) v.space = r[o]; };$run.thing=$t;
  step++;;$run.rule=$r;
}finally{$run.rule=$r;$run.thing=$t}});

export const shader = `
var<uniform> sdfWork: array<vec4f, 3>;
var<storage, read_write> sdfDrawn: array<atomic<u32>, ${5 * SAMPLES}>;
var<storage, read_write> sdfTints: array<u32>;
// (the cells of the box to be drawn say none: a surface that left sends nothing back)
fn sdfLays(i: u32, turn: u32) {
  if (turn == 0u) { atomicStore(&sdfDrawn[i], 0u); return; }
  let size = vec3u(sdfWork[2].xyz); if (i >= size.x * size.y * size.z) { return; }
  let g = vec3i(sdfWork[1].xyz) + vec3i(vec3u(i % size.x, (i / size.x) % size.y, i / (size.x * size.y))); let b = g >> vec3u(3u);
  let p = sdfPageIn_(u32(sdfWork[0].z), u32(sdfWork[0].x), b); if (p < 2u) { return; }
  // (ITS OWN LIGHT IS ITS BRIGHTEST PIXEL'S TIMES THE SHARE OF ITS PIXELS THAT GLOW: a shard in a wide cell sends what it sends in fine ones)
  let base = 5u * i; let n = atomicLoad(&sdfDrawn[base + 4u]); var m = 0u;
  if (n != 0u) {
    let sum = vec3u(atomicLoad(&sdfDrawn[base]), atomicLoad(&sdfDrawn[base + 1u]), atomicLoad(&sdfDrawn[base + 2u]));
    let t = vec3u(sqrt(vec3f(sum) / (65535.0 * f32(n & 0xffffu))) * vec3f(31.0, 31.0, 15.0) + 0.5);
    m = (t.r << 11u) | (t.g << 6u) | (t.b << 2u) | 1u;
  }
  if (n >= 0x10000u) {
    let e = atomicLoad(&sdfDrawn[base + 3u]); let t = vec3f(f32((e >> 5u) & 31u), f32(e >> 10u), f32(e & 31u)) / 31.0;
    let lit = t * t / max(1.0 - t * t, vec3f(0.03)) * (f32(n >> 16u) / f32(n & 0xffffu)); let s = vec3u(sqrt(lit / (1.0 + lit)) * 31.0 + 0.5);
    m |= 1u | (s.r << 27u) | (s.g << 22u) | (s.b << 17u);
  }
  let k = vec3u(g - b * ${B}); sdfTints[((p & 0x7fffu) - 2u) * ${B ** 3}u + k.x + ${B}u * (k.y + ${B}u * k.z)] = m;
}
// WHAT A SURFACE SENDS BACK IS WHAT ITS PART'S FRAGMENT SAYS: the color of its Lit, 0 to 1, and its emissive, light of its own, where
// the Lit has one. A part whose fragment answers no Lit sends back its thing's color.
struct SdfSent { color: vec3f, emissive: vec3f }
fn sdfSent(c: VertexOutput) -> SdfSent { return fragment(c, SdfSent(tint(c.thing), vec3f(0.0))); }
// Each raster sample has equal projected coverage. A 16-bit linear channel times
// the 16-bit coverage count fits one atomic word. Quantize the mean only once.
// Emission has its own peak and coverage, independent of reflected light.
fn sdfPaint(c: VertexOutput) -> bool {
  if (passable(c.thing) > 0.5) { return true; }
  let lo = vec3i(floor(c.at / sdfWork[0].y)) - vec3i(sdfWork[1].xyz); let size = vec3i(sdfWork[2].xyz);
  if (any(lo < vec3i(0)) || any(lo >= size)) { return true; }
  let n = abs(c.normal); let ax = u32(sdfWork[0].w);
  if (!select(select(n.z > n.x && n.z > n.y, n.y > n.x && n.y >= n.z, ax == 1u), n.x >= n.y && n.x >= n.z, ax == 0u)) { return true; }
  let sent = sdfSent(c); let lit = sent.emissive; let i = 5u * u32(lo.x + size.x * (lo.y + size.y * lo.z));
  let color = vec3u(saturate(sent.color) * 65535.0 + 0.5);
  atomicAdd(&sdfDrawn[i], color.r); atomicAdd(&sdfDrawn[i + 1u], color.g); atomicAdd(&sdfDrawn[i + 2u], color.b);
  let emits = lit.r + lit.g + lit.b > 0.0;
  if (emits) { let t = vec3u(sqrt(lit / (1.0 + lit)) * 31.0 + 0.5); atomicMax(&sdfDrawn[i + 3u], (t.g << 10u) | (t.r << 5u) | t.b); }
  atomicAdd(&sdfDrawn[i + 4u], select(1u, 0x10001u, emits));
  return true;
}
`;;$run.rule=3;

;$run.rule=2;$module("sdf/paint.js",$m,{});
