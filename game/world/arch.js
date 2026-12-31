import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./arch.js";$run.rule=3;
import { build, material } from "./mesh/mesh.js";
import { WORN, rock, moss, rnd } from "./stuff.js";
export { attributes, lods } from "./mesh/mesh.js";
export const schema = "bool";
export const shader = material(WORN);

const R0 = 1.2, R1 = 1.85, H = 1.9, D = 0.42;
export const mesh = (m, lod) => build(m, (g) => {
  g.scale(1 / 3.8, 1 / 4.3, 1 / 1.3); g.translate(0, -2.15, 0); g.smooth(0.5);
  const stone = (k, d = 0) => { rock(g, 0.16 * (rnd(k * 7.3) - 0.5) + d); }, wedge = (a, b, r0, r1, z) => { const P = []; for (const t of [a, b]) for (const q of [r0, r1]) for (const zz of [-z, z]) P.push([q * Math.cos(t), H + q * Math.sin(t), zz]); g.hull(P); };
  
  const IN = 0.055, NEAR = 0.014; rock(g, -0.3); for (const s of [-1, 1]) g.box([Math.min(s * (R0 + IN), s * (R1 - IN)), -0.1, -D + IN], [Math.max(s * (R0 + IN), s * (R1 - IN)), H, D - IN], 0); for (let k = 0; k < 26; k++) wedge((k / 26) * Math.PI, ((k + 1) / 26) * Math.PI, R0 + NEAR, R1 - NEAR, D - NEAR);
  
  for (const s of [-1, 1]) for (let c = 0; c < 5; c++) { const y0 = c * 0.38, y1 = y0 + 0.37, out = c % 2 ? 0.06 : 0; stone(c + s * 11 + 3); g.box([Math.min(s * R0, s * (R1 + out)), y0, -D - out], [Math.max(s * R0, s * (R1 + out)), y1, D + out], 0.05); }
  stone(40, -0.06); for (const s of [-1, 1]) g.box([Math.min(s * (R0 - 0.1), s * (R1 + 0.16)), -0.14, -D - 0.14], [Math.max(s * (R0 - 0.1), s * (R1 + 0.16)), 0.02, D + 0.14], 0.05);
  
  const N = 13; for (let k = 0; k < N; k++) { const key = k === (N - 1) / 2; stone(k * 3 + 60, key ? 0.1 : 0); wedge((k / N) * Math.PI, ((k + 1) / N) * Math.PI - 0.012, R0, R1 + (key ? 0.16 : 0.04 * (k % 2)), D + (key ? 0.06 : 0)); }
  
  for (const s of [-1, 1]) for (let k = 0; k < 30; k++) { const u = rnd(k * 3.7 + s * 5), on = k % 5, r = 0.035 + 0.06 * rnd(k * 7 + s), up = k % 6 === 5 ? 0.375 : 0.015, far = up > 0.1 ? 0 : 0.03 + 0.06 * rnd(k * 2.3 + s), x = s * (on > 3 ? R1 + far : R0 + 0.03 + 0.6 * u), z = on > 3 ? 0.8 * (u - 0.5) : (on % 2 ? 1 : -1) * (D + far); moss(g, [x, up, z], [r, (up > 0.1 ? 0.35 : 0.6) * r, r], rnd(k * 11 + s)); }
}, WORN, undefined, lod);

;$run.rule=2;$module("arch.js",$m,{"game":true});
