import{module as $module,on}from"../../../spawn/core/world.mjs";import{canvas}from"../../../spawn/device/device.mjs";import{detail,gpu}from"../../../spawn/draw/gpu.mjs";import{run as $run}from"../../../spawn/core/run.mjs";import*as $m from"./receivers.js";$run.rule=3;

import "../frame/lens.js";
import { FOLLOWED, plane, ringNow } from "./now.js";
import { SAMPLES, budget } from "./pages.mjs";
export const listed = [];
const points = new Float32Array(4 * (SAMPLES * SAMPLES + 1));
const scored = points.slice();
export const receivers = { points: scored, end: 4, sun: false, lamps: false, space: 0, version: 0, px: 0, limit: 0, area: 0 };
export const buffers = { shadowReceivers: points };
let samples = 0, reading = 0;
const count = () => receivers.sun || receivers.lamps ? samples : 0;
export const passes = [{ label: "shadow receivers", shader: "shadowRequests", late: true, anew: true, count }];

function received() {
  const end = 4 + 4 * points[1];
  const requested = reading; reading = 0;
  if (end > requested || end <= 4) return;
  receivers.end = end;
  receivers.space = points[0] * 65536 + points[3];
  for (let i = 0; i < end; i += 4) {
    const pixel = points[i + 3], slack = i ? pixel : 0;
    if (Math.abs(pixel - scored[i + 3]) <= slack / SAMPLES &&
        Math.abs(points[i] - scored[i]) <= slack &&
        Math.abs(points[i + 1] - scored[i + 1]) <= slack &&
        Math.abs(points[i + 2] - scored[i + 2]) <= slack) continue;
    for (let j = 0; j < end; j++) scored[j] = points[j];
    receivers.version++;
    break;
  }
}
on("draw", () => {const $r=$run.rule,$t=$run.thing;try{
  const ratio = typeof devicePixelRatio === "number" ? devicePixelRatio : 1;
  const pixels = canvas.width * canvas.height * ratio * ratio;
  $run.rule=2;if (budget(receivers, pixels, gpu.benchmark, detail, gpu.renderScale || 1)) {
    
    samples = receivers.area < 256 ** 2 ? 64 : receivers.area < 1024 ** 2 ? 256 : SAMPLES ** 2;
    receivers.version++;
  }
  
  
  if (!plane.flat && ringNow[FOLLOWED + 1] !== receivers.strata) {
    ringNow[FOLLOWED + 1] = receivers.strata;
    gpu.writeBuffer(ringNow, FOLLOWED + 1, 1);
  }
  if (!reading && count() > 0) {
    reading = 4 * (samples + 1);
    gpu.readBuffer(points, 0, reading, true, received);
  };$run.rule=$r;
}finally{$run.rule=$r;$run.thing=$t}});
export const shader = `
var<storage, read_write> shadowReceivers: array<vec4f>;
@compute @workgroup_size(64) fn shadowRequests(@builtin(global_invocation_id) id: vec3u, @builtin(num_workgroups) groups: vec3u) {
  let i = id.x;
  let side = select(select(8u, 16u, groups.x >= 4u), ${SAMPLES}u, groups.x >= 16u);
  if i >= side * side { return; }
  let size = vec2f(textureDimensions(depth));
  let port = mainCamera.viewport;
  let cell = vec2u(i % side, i / side);
  let span = port.zw * size / f32(side);
  let start = port.xy * size + vec2f(cell) * span;
  // Reduce covered samples on the GPU. Alternate near and far surfaces
  // at discontinuities without changing the pattern from frame to frame.
  let near = ((cell.x ^ cell.y) & 1u) == 0u;
  let n = select(2u, 4u, side >= 32u);
  var px = floor(start + 0.5 * span);
  var z = textureLoad(depth, vec2i(px), 0);
  for (var j = 0u; j < n * n; j++) {
    let q = floor(start + (vec2f(vec2u(j % n, j / n)) + 0.5) * span / f32(n));
    let d = textureLoad(depth, vec2i(q), 0);
    if d < 1.0 && (z >= 1.0 || select(d > z, d < z, near)) { z = d; px = q; }
  }
  var point = vec4f(0.0);
  if z < 1.0 {
    let uv = ((px + 0.5) / size - port.xy) / port.zw;
    let q = vec2f(2.0, -2.0) * uv + vec2f(-1.0, 1.0);
    let m = meters(z, mainCamera);
    let pixel = 2.0 * lensHalf_().y * select(m, 1.0, mainCamera.fov == 0.0) / (size.y * port.w);
    point = vec4f(lensFrom_(q) + lensWay_(q) * m, pixel);
  }
  shadowReceivers[i + 1u] = point;
  if i == 0u {
    let space = u32(mainCamera.space);
    shadowReceivers[0] = vec4f(f32(space >> 16u), f32(side * side), 0.0, f32(space & 65535u));
  }
}
`;

;$run.rule=2;$module("light/receivers.js",$m,{});
