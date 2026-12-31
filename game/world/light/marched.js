import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./marched.js";$run.rule=3;

import { CELL } from "../sdf/levels.js";
import { SIDE, TILE, GUARD } from "./lamps.js";
import { shortLine } from "./now.js";
import { OPEN } from "../shape/unshaped.js";
export const listed = [];
export const passes = [{ label: "lamp shadows marched", shader: "lampTiles", target: "lampFar", tiles: [SIDE, SIDE], awake: "lampWake", quicker: shortLine }];
export const shader = `
var<storage, read> lampWake: array<u32>;
var<storage, read> lampRows: array<vec4u>;
// the way an octahedral picture's place is of, e from -1 to 1 (past it, what lies over the edge).
fn lampWay(e: vec2f) -> vec3f {
  let f = max(abs(e.x) + abs(e.y) - 1.0, 0.0); let x = abs(e.x) - f; let z = abs(e.y) - f; let s = abs(x) + abs(z) - 1.0;
  return normalize(vec3f(select(x, -x, e.x < 0.0), select(-s, s, f > 0.0), select(z, -z, e.y < 0.0)));
}
fn lampTiles(p: Pixel) -> f32 {
  let w = lampWake[p.px.x / ${TILE}u + ${SIDE}u * (p.px.y / ${TILE}u)]; let n = ${TILE}u << (w >> 16u); let b = 3u * ((w & 0xffffu) - 1u);
  // (no read gathers a picture's outer ring: lampMarched)
  if (any(((p.px + 1u) & vec2u(n - 1u)) < vec2u(2u))) { return ${OPEN}; }
  let head = bitcast<vec4f>(lampRows[b]); let own = lampRows[b + 2u]; let half = vec3f(unpack2x16float(own.x), unpack2x16float(own.y).x); let body = bitcast<f32>(own.z);
  let way = lampWay((vec2f(p.px & vec2u(n - 1u)) + ${0.5 - GUARD}) / f32(n - ${2 * GUARD}u) * 2.0 - 1.0);
  // (its ball, lamps.js: a flame's moves, and it is not made again: 1.25 of its reach by its word's bit 30, else twice. Its own thing stands in the shape round it: its light begins at its sides)
  var start = max(body, 0.0); if (body < 0.0) { start = lampSides(way, own, lampRows[b + 1u].z, 0.05); }
  // (A LAMP IN A SURFACE, a fire among its logs, a bulb in its lantern on a pole: in rock, or within the half cell a read of the shape smooths over, where its side
  // cannot be told. What lies within a cell of it is its own: a cell of the level that answers there, two meters far from the eye)
  let h = sdfIn_(camera.space, head.xyz, 0u); let cell = ${CELL[0]} * f32(1u << h.l); if (h.rock || (h.s.w >= 0.0 && h.s.w < 0.5 * cell)) { start = max(start, cell); }
  let far = select(2.0 * abs(head.w) + length(half), 1.25 * (abs(head.w) + length(half)), lampRows[b + 1u].w > 0x3fffffffu) - start; if (far <= 0.0) { return ${OPEN}; }
  let t = lampMarch(head.xyz + way * start, way, far);
  return select(start + t, ${OPEN}, t >= far);
}
`;

;$run.rule=2;$module("light/marched.js",$m,{});
