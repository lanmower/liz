import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./ground.js";$run.rule=3;

import { CELL, LEVELS } from "./levels.js";
import { shaped } from "../lib/shaped.mjs";

const NEAR = 0.4 * CELL[0];

const STEPS = 48;
shaped.out = true;
export const shader = `
// (meters a limp body's sunk joint is lifted out from: the finest cell, nearer than which the shape tells no floor from a shelf)
fn motionSunk() -> f32 { return ${CELL[0]}; }
// (meters the ground told at a place is fine to, where what stands lies within as much of it: a cell of a level coarser than the finest. Nought elsewhere, and by the finest, where a body's programs take the ground as it is told)
fn motionFine(at: vec3f) -> f32 { let h = sdfIn_(camera.space, at, 0u); let c = sdfCell_(h.l); return select(0.0, c, (h.l != 0u) & (h.l < ${LEVELS}u) & (h.s.w < c)); }
// (the first surface under a place that faces up or down, no wall beside it. No step is under half of NEAR: far ends the
// look, and a floor stepped under is within NEAR)
fn sdfUnder(from: vec3f, far: f32) -> vec4f {
  var t = 0.0; var went = false;
  for (var i = 0u; i < ${STEPS}u && t <= far; i++) {
    let p = vec3f(from.x, from.y - t, from.z); let s = sdfAt(p); let d = s.w;
    // (not held, there or lower down before a surface is met: said apart, under -1.5e30)
    if (d < 0.0) { return vec4f(0.0, 1.0, 0.0, -2.0e30); }
    if (abs(s.y) > 0.5 * d) {
      let rise = d * d / s.y; let y = p.y + rise;
      if ((d < ${NEAR} || went) && y <= from.y && y >= from.y - far) { return vec4f(s.xyz * (sign(s.y) / d), y); }
      if (rise < 0.0 && d >= ${NEAR}) { t -= rise + ${0.5 * NEAR}; went = true; continue; }
    }
    t += max(0.9 * d, ${0.5 * NEAR} + 0.08 * t); went = false;
  }
  return vec4f(0.0, 1.0, 0.0, -1.0e30);
}
// (a thing not yet in the shape at its new place is ground by its box's top: sdf.js's sdfOut)
fn motionGround(from: vec3f, far: f32) -> vec4f {
  let g = sdfUnder(from, far); let top = sdfTop(from, far, g.w);
  return select(g, vec4f(0.0, 1.0, 0.0, top), top > g.w);
}
// (the first surface along a way from a place: the way out of its face and how far; under nought: none within far)
fn motionWall(from: vec3f, way: vec3f, far: f32) -> vec4f {
  var t = 0.0;
  for (var i = 0u; i < ${STEPS}u && t <= far; i++) {
    let s = sdfAt(from + way * t); let d = s.w; if (d < 0.0) { break; }
    if (d < ${NEAR}) { return vec4f(-s.xyz / max(d, 1.0e-4), t + d); }
    t += max(0.9 * d, ${0.5 * NEAR} + 0.08 * t);
  }
  return vec4f(0.0, 0.0, 0.0, -1.0);
}
`;

;$run.rule=2;$module("sdf/ground.js",$m,{});
