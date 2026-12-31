import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./manner.js";$run.rule=3;import {liveClips as CLIPS} from "./film.js";
import { develop } from "./film.js";

const WIDTH = 30, FIRST = 19, SPAN = 10, STEPS = 48, CYCLES = [['35_28', 36, 70], ['16_11', 81, 115], ['12_01', 84, 124], ['32_01', 28, 66]];
const smooth = (x) => { const u = Math.min(1, Math.max(0, x)); return u * u * u * (10 + u * (-15 + 6 * u)); };
const cell = (clip, tick, i) => develop()[(clip[1] + tick) * WIDTH + FIRST + i] / 8000;
const gaits = [];
function gaitOf(choice) {
  const n = choice % CYCLES.length; if (gaits[n]) return gaits[n];
  const [name, from, to] = CYCLES[n];
  const clip = CLIPS.find((c) => c[0] === name), rows = [];
  for (let s = 0; s < STEPS; s++) { const at = (to - from) * s / STEPS, t = Math.floor(at), w = at - t, fade = s / STEPS; rows.push(Float64Array.from({ length: SPAN }, (_, i) => (1 - w) * cell(clip, from + t, i) + w * cell(clip, from + t + 1, i) + (cell(clip, from, i) - cell(clip, to, i)) * (fade - .5))); }
  return gaits[n] = { rows, rest: Float64Array.from({ length: SPAN }, (_, i) => rows.reduce((n, r) => n + r[i], 0) / STEPS) };
}
const cycle = ({ rows }, phase) => { const at = (phase - Math.floor(phase)) * STEPS, n = Math.floor(at) % STEPS, w = at - Math.floor(at), a = rows[n], b = rows[(n + 1) % STEPS]; return a.map((v, i) => v + w * (b[i] - v)); };

export function carriage(choice, step) {
  const gait = gaitOf(choice), { side, u, again, before, after } = step, amp = before + (after - before) * smooth(u), start = side > 0 ? .5 : 0, now = cycle(gait, start + .5 * (u - .24));
  if (again && u < .4) { const old = cycle(gait, start + .38), w = smooth(u / .4); for (let i = 0; i < SPAN; i++) now[i] = old[i] + w * (now[i] - old[i]); }
  return { arms: now.map((v, i) => gait.rest[i] + amp * (v - gait.rest[i])), bow: amp * (now[8] - gait.rest[8]), twist: amp * (now[9] - gait.rest[9]) };
}

;$run.rule=2;$module("ww/manner.js",$m,{"game":true});
