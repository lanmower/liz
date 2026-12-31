import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./box.js";$run.rule=3;
export const schema = "bool";
export const pipeline = {};   
export function mesh(m) {
  for (let a = 0; a < 3; a++) for (const s of [-0.5, 0.5]) for (const [p, q] of [[-1, -1], [1, -1], [1, 1], [-1, -1], [1, 1], [-1, 1]]) { const c = [0, 0, 0]; c[a] = s; c[(a + 1) % 3] = p * s; c[(a + 2) % 3] = q / 2; m.vertex(c[0], c[1], c[2]); }
}

;$run.rule=2;$module("shape/box.js",$m,{});
