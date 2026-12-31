import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./skies.js";$run.rule=3;skyWayOf.wgsl=`fn skyWayOf(i: f32) -> vec3f {
  let y: f32 = (1.0 - (((2.0 * i) + 1.0) / 128.0));
  let r: f32 = sqrt((1.0 - (y * y)));
  let a: f32 = (i * 2.39996323);
  return vec3f((r * cos(a)), y, (r * sin(a)));
}`;


export const listed = [];

export const DISC = 3, GATHER = 128;
export function skyWayOf(i) { const y = 1 - (2 * i + 1) / GATHER, r = Math.sqrt(1 - y * y), a = i * 2.39996323; return [r * Math.cos(a), y, r * Math.sin(a)]; }
export const buffers = { skySH: () => 48 };
export const textures = { skyWay: { format: "rgba16float", size: [GATHER, 1] } };
export const passes = [{ label: "sky light samples", shader: "skyWays", target: "skyWay" }, { label: "sky light gathered", shader: "skyGathers", count: 3 * GATHER, anew: true }];
export const shader = `
${skyWayOf.wgsl}
fn skyWays(p: Pixel) -> vec4f { return vec4f(min(environment(skyWayOf(f32(p.px.x))), vec3f(${DISC}.0)), 1.0); }
var<storage, read_write> skySH: array<vec4f, 3>;
var<workgroup> skyParts_: array<vec4f, ${GATHER}>;
@compute @workgroup_size(${GATHER}) fn skyGathers(@builtin(workgroup_id) group: vec3u, @builtin(local_invocation_index) t: u32) {
  let c = textureLoad(skyWay, vec2u(t, 0u), 0)[group.x] / ${GATHER}.0;
  let w = 2.0 * skyWayOf(f32(t));
  skyParts_[t] = vec4f(c, c * w);
  for (var stride = ${GATHER / 2}u; stride > 0u; stride >>= 1u) {
    workgroupBarrier();
    if (t < stride) { skyParts_[t] += skyParts_[t + stride]; }
  }
  if (t == 0u) { skySH[group.x] = skyParts_[0]; }
}
`;

;$run.rule=2;$module("light/skies.js",$m,{});
