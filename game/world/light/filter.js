import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./filter.js";$run.rule=3;export const DISC8 = Array.from({ length: 8 }, (_, i) => { const r = Math.sqrt((i + 0.5) / 8), a = i * 2.39996323; return `vec2f(${(r * Math.cos(a)).toFixed(5)}, ${(r * Math.sin(a)).toFixed(5)})`; });

export const WEIGHTS = "vec4f(1.0 - f.x, f.x, f.x, 1.0 - f.x) * vec4f(f.y, f.y, 1.0 - f.y, 1.0 - f.y)";





const traceArgs = "mid: vec2f, scale: vec2f, z: f32, tilt: vec4f, ends: vec2f, source: f32, strata: u32";


export const listed = ["depthTrace_"];
export const shader = `
fn depthTrace_(depths: texture_depth_2d, ${traceArgs}, ceiling: f32, contact: vec4f) -> f32 {
  let size = vec2f(textureDimensions(depths));
  let ring = array<vec2f,8>(${DISC8.join(",")});
  let spread = 1.0 - ends.x / max(ends.y, 1e-12);
  let radius = max(scale.x*size.x, scale.y*size.y);
  let bands = min(strata, select(select(4u, 2u, radius <= 4.0), 1u, radius <= 2.0));
  let steps = select(1u, max(bands, 2u), spread * radius > 1.0);
  let rays = select(8u * bands, 4u, steps > bands);
  let dz = (ends.y - ends.x) / f32(max(steps, 2u) - 1u);
  var total = 0.0;
  for (var j = 0u; j < rays; j++) {
    // Nested, opposite source positions. No time-varying noise or history.
    var dir = ring[select(j & 7u, 2u*j + (j & 1u), rays == 4u)];
    if (j & 8u) != 0u { dir = -dir; }
    if j >= 16u { dir = vec2f(-dir.y, dir.x); }
    if steps == 1u {
      let face = z - clamp(tilt.z + dot(tilt.xy, dir), 0.0, tilt.w);
      // A wide probe must not stretch an unrelated contact
      // into the footprint of the distant blocker.
      total += textureSampleCompareLevel(depths, shadowSampler, mid + scale * dir, min(face, ceiling));
    } else {
      var open = 1.0;
      for (var k = 0u; k < steps; k++) {
        let gap = ends.y - f32(k)*dz;
        let v = dir * (gap / ends.y);
        var uv = mid + scale * v;
        if k + 1u == steps { uv = contact.xy + contact.zw * v; }
        let face = z - clamp(tilt.z + dot(tilt.xy, v), 0.0, tilt.w);
        let t = uv * size - 0.5;
        let f = fract(t);
        let b = textureGather(depths, nearestSampler, (floor(t) + 1.0) / size);
        // Partition depth at half steps. Test each of the four
        // depths before interpolation, including at discontinuities.
        let lo = max(source, select(z - (gap + 0.5*dz), source, k == 0u));
        let hi = min(face, select(z - (gap - 0.5*dz), face, k + 1u == steps));
        let hidden = (b >= vec4f(lo)) & (b < vec4f(hi));
        open *= 1.0 - dot(vec4f(hidden), ${WEIGHTS});
        if open <= 0.0 { break; }
      }
      total += open;
    }
  }
  return total / f32(rays);
}
`;


export function traceText(name = "shadow", tex) {
  const lamp = name === "lamp";
  const map = tex ? "" : "depths: texture_depth_2d, ";
  const extra = !tex ? ", ceiling: f32, contact: vec4f" : lamp ? ", contact: vec4f" : "";
  const last = !tex ? "ceiling, contact" : lamp ? "z - 0.5 * ends.x, contact" : "z, vec4f(mid, scale)";
  return `fn ${name}Trace_(${map}${traceArgs}${extra}) -> f32 {
  return depthTrace_(${tex ?? "depths"}, mid, scale, z, tilt, ends, source, strata, ${last});
}`;
}

;$run.rule=2;$module("light/filter.js",$m,{});
