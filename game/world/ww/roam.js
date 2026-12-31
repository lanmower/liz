import{adds as $adds,run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./roam.js";$run.rule=3;const $z=(v)=>{$run.add=0;return v};import { CALM, LINKS } from "./moves.js";
import {liveClips as CLIPS} from "./film.js";
import { bytes, develop } from "./film.js";
import { BODYPLAN, NAX, rng } from "./sim3.js";
import { record } from "./gait.js";
import { hinge, rotate } from "./track.js";

const WIDTH = 30, BLEND = 12, DWELL = 20, AHEAD = 300, TRIES = 28, FORESEE = 210, STRIDE = 10, APART = 1.25, SETTLED = .25, SOLE = .035, SLICE = 2, BRISK = .55, MOOD = [240, 600], NOTICE = 20, NEARBY = .9;
const { JOINT, JAX, AXIS, AXLO, AXHI } = BODYPLAN, MARGIN = .02, SIDEWAYS = 1.45, ORDER = [10, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9], HALF = [.18, .225, .225, .12, .225, .225, .12, .15, .16, .15, .16, .12], RADII = [.13, .07, .05, .035, .07, .05, .035, .045, .04, .045, .04, .12, .11];
let D = null, LINK = null, STARTS = null, OWNER = null, EXITS = null;
function unpack() {
  if (LINK) return;
  const L = new Int32Array(bytes(LINKS).buffer); STARTS = new Int32Array(bytes(CALM).buffer); LINK = Array.from({ length: L.length / 2 }, (_, i) => ({ from: L[2 * i], to: L[2 * i + 1] }));
  OWNER = Uint16Array.from(CLIPS.flatMap(([, , n], c) => Array(n).fill(c))); EXITS = CLIPS.map(() => []); D = develop(); for (const l of LINK) EXITS[OWNER[l.from]].push(l);
}

const smooth = (x) => { const u = Math.min(1, Math.max(0, x)); return u * u * u * (10 + u * (-15 + 6 * u)); };
const add = (a, b, s = 1) => [a[0] + s * b[0], a[1] + s * b[1], a[2] + s * b[2]];
const times = (a, b) => [a[3] * b[0] + a[0] * b[3] + a[1] * b[2] - a[2] * b[1], a[3] * b[1] - a[0] * b[2] + a[1] * b[3] + a[2] * b[0], a[3] * b[2] + a[0] * b[1] - a[1] * b[0] + a[2] * b[3], a[3] * b[3] - a[0] * b[0] - a[1] * b[1] - a[2] * b[2]];
const even = (q) => { const n = Math.hypot(...q); return q.map((v) => v / n); };
const axes = ([x, y, z, w]) => [[1 - 2 * (y * y + z * z), 2 * (x * y + z * w), 2 * (x * z - y * w)], [2 * (x * y - z * w), 1 - 2 * (x * x + z * z), 2 * (y * z + x * w)], [2 * (x * z + y * w), 2 * (y * z - x * w), 1 - 2 * (x * x + y * y)]];
const headingOf = (q) => { const f = axes(q)[0]; return Math.atan2(f[2], f[0]); };
const spinning = (yaw) => [0, -Math.sin(yaw / 2), 0, Math.cos(yaw / 2)];
const raw = (i) => { const o = i * WIDTH; return { at: [D[o] / 1000, D[o + 1] / 1000, D[o + 2] / 1000], q: even([D[o + 3], D[o + 4], D[o + 5], D[o + 6]]), ang: Float64Array.from({ length: NAX }, (_, k) => D[o + 7 + k] / 8000), hold: D[o + 29] }; };

function build(at, q, ang) {
  const F = [], P = []; F[11] = axes(q); P[11] = at;
  for (const j of ORDER) {
    const J = JOINT[j], turn = hinge(...[0, 1, 2].map((c) => { const i = JAX[3 * j + c]; return i < 0 ? 0 : ang[i]; }), j === 10), a = J.slice(2, 5), b = J.slice(5, 8), [parent, child] = J;
    if (j === 10) { F[parent] = turn.map((v) => rotate(F[child], v)); P[parent] = add(add(P[child], rotate(F[child], b)), rotate(F[parent], a), -1); }
    else { F[child] = turn.map((v) => rotate(F[parent], v)); P[child] = add(add(P[parent], rotate(F[parent], a)), rotate(F[child], b), -1); }
  }
  return { F, P };
}

function grounded(pose) {
  const body = build(pose.at, pose.q, pose.ang), dip = SOLE - Math.min(...[3, 6].map((b) => body.P[b][1] - .12 * Math.abs(body.F[b][0][1])));
  if (dip > 0) { pose.at = add(pose.at, [0, dip, 0]); body.P = body.P.map((p) => add(p, [0, dip, 0])); } pose.body = body; return pose;
}

function picture(pose, before, step) {
  const body = pose.body, { F, P } = body, yaw = headingOf(pose.q), velocity = before ? add(pose.at, before.at, -1).map((v) => 30 * v) : [0, 0, 0], bones = [];
  for (let b = 0; b < 12; b++) { const foot = b === 3 || b === 6, axis = F[b][foot ? 0 : 1], s = foot || b === 0 || b === 11 ? HALF[b] : -HALF[b]; bones[b] = [...add(P[b], axis, -s), ...add(P[b], axis, s), RADII[b]]; }
  const crown = add(P[0], F[0][1], .35); bones[12] = [...crown, ...crown, RADII[12]];
  const speed = Math.hypot(...velocity);
  return record(bones, yaw, velocity, [!!(pose.hold & 1), !!(pose.hold & 2)], step, speed > SETTLED ? 'move' : 'still', false, speed > SETTLED, body);
}

const place = (i, move) => { const o = i * WIDTH, x = D[o] / 1000, z = D[o + 2] / 1000; return [move.x + move.c * x - move.s * z, move.z + move.s * x + move.c * z]; };
const mover = (yaw, i, x, z) => { const m = { yaw, c: Math.cos(yaw), s: Math.sin(yaw), x: 0, z: 0 }, [px, pz] = place(i, m); m.x = x - px; m.z = z - pz; return m; };
const facing = (i) => { const o = i * WIDTH, [x, y, z, w] = even([D[o + 3], D[o + 4], D[o + 5], D[o + 6]]); return Math.atan2(2 * (x * z - y * w), 1 - 2 * (y * y + z * z)); };
const feetAt = (i) => { const r = raw(i), { P } = build(r.at, r.q, r.ang); return [P[3], P[6]]; };
const anchors = new Map(), anchorOf = (i) => { let v = anchors.get(i); if (!v) anchors.set(i, v = feetAt(i)); return v; };
function join(from, to, move) {
  const yaw = move.yaw + facing(from) - facing(to), hold = D[from * WIDTH + 29], next = { yaw, c: Math.cos(yaw), s: Math.sin(yaw), x: 0, z: 0 }, used = hold ? [0, 1].filter((f) => hold & (1 << f)) : [0, 1], A = anchorOf(from), B = anchorOf(to);
  for (const f of used) { next.x += (move.x + move.c * A[f][0] - move.s * A[f][2] - next.c * B[f][0] + next.s * B[f][2]) / used.length; next.z += (move.z + move.s * A[f][0] + move.c * A[f][2] - next.s * B[f][0] - next.c * B[f][2]) / used.length; }
  return next;
}

export function roam(homes, seed, { reach = 2.2, centre = homes[0] } = {}) {
  unpack();
  const wide = Math.max(...homes.map((h) => Math.hypot(h[0] - centre[0], h[1] - centre[1]))) + reach;
  const lanes = homes.map((home, k) => {
    const r = rng(seed + 7919 * k), start = STARTS[Math.floor(r() * STARTS.length)], yaw = -facing(start) + (r() - .5);
    return { home, r, fixed: 0, recent: [], parts: [{ t: 0, i: start, move: mover(yaw, start, home[0], home[1]), n: 0 }], poses: new Map(), records: new Map() };
  });
  const partAt = (lane, t) => { const p = lane.parts; let n = p.length - 1; while (n > 0 && p[n].t > t) n--; return p[n]; };
  const spotAt = (lane, t) => { const p = partAt(lane, t), c = CLIPS[OWNER[p.i]]; return place(Math.min(p.i + t - p.t, c[1] + c[2] - 1), p.move); };
  const exit = (r, i, least = DWELL) => { const all = EXITS[OWNER[i]]; let lo = 0; while (all[lo].from < i + least) lo++; const stay = r() < .5 ? 30 : 90, some = all.filter((l, n) => n >= lo && l.from < i + least + stay); return some.length ? some[Math.floor(r() * some.length)] : all[lo]; };
  function extend(k, budget = Infinity) {
    const lane = lanes[k], tail = lane.parts[lane.parts.length - 1], search = lane.search ||= { n: 0, best: null }, clock = performance.now(); let best = search.best;
    for (; search.n < TRIES; $z(search.n += $adds(1))) {
      if (performance.now() - clock > budget) { search.best = best; return; }
      let part = tail, first = null, bad = .25 * lane.r(), span = 0, went = 0, [px, pz] = place(tail.i, tail.move);
      while (span < FORESEE) {
        const link = exit(lane.r, part.i, Math.max(DWELL, part === tail ? lane.fixed - tail.t : 0)), end = part.t + link.from - part.i;
        for (let t = part.t + STRIDE; t <= end; t += STRIDE) {
          const [x, z] = place(part.i + t - part.t, part.move); went += Math.hypot(x - px, z - pz); px = x; pz = z; const out = Math.hypot(x - centre[0], z - centre[1]) - wide; if (out > 0) bad += 1 + 3 * out;
          lanes.forEach((other, m) => { if (m === k) return; const [ox, oz] = spotAt(other, t), gap = Math.hypot(x - ox, z - oz); if (gap < APART) bad += 6 * (APART - gap); });
        }
        const next = { t: end, i: link.to, move: join(link.from, link.to, part.move), n: part.n + 1, last: link.from }; if (!first) first = next;
        const seen = lane.recent.lastIndexOf(OWNER[link.to]); if (seen >= 0 && span === 0) bad += 1.2 * (seen + 1) / lane.recent.length;
        span += end - part.t; part = next;
      }
      const pace = 30 * went / span; if (lane.wait) bad += 3 * Math.max(0, Math.hypot(px - lane.wait[0], pz - lane.wait[1]) - NEARBY) + 6 * pace; else bad += lane.stroll ? 6 * Math.max(0, BRISK - pace) : 2 * Math.max(0, pace - BRISK);
      if (!best || bad < best.bad) best = { bad, first };
    }
    if (best.first.t > (lane.until || 0)) { lane.stroll = !lane.stroll; lane.until = best.first.t + MOOD[0] + lane.r() * (MOOD[1] - MOOD[0]); }
    lane.search = null; lane.parts.push(best.first); lane.recent.push(OWNER[best.first.i]); if (lane.recent.length > 10) lane.recent.shift();
  }
  const reached = (lane) => { const p = lane.parts[lane.parts.length - 1]; return p.t; };
  const seat = (i, move) => { const r = raw(i), [x, z] = place(i, move); return { at: [x, r.at[1], z], q: times(spinning(move.yaw), r.q), ang: r.ang, hold: r.hold }; };
  function poseAt(k, t) {
    const lane = lanes[k], old = lane.poses.get(t); if (old) return old;
    while (reached(lane) <= t) extend(k);
    const p = partAt(lane, t), age = t - p.t, pose = seat(p.i + age, p.move);
    if (p.n && age < BLEND) {
      if (!p.gap) { const was = lane.parts.indexOf(p) - 1, from = lane.parts[was], A = seat(p.last, from.move), B = seat(p.i, p.move); let turn = times(A.q, [-B.q[0], -B.q[1], -B.q[2], B.q[3]]); if (turn[3] < 0) turn = turn.map((v) => -v); p.gap = { at: add(A.at, B.at, -1), turn, ang: A.ang.map((v, i) => v - B.ang[i]) }; }
      const w = 1 - smooth(age / BLEND), g = p.gap; pose.at = add(pose.at, g.at, w); pose.ang = pose.ang.map((v, i) => v + w * g.ang[i]); pose.q = even(times(even([w * g.turn[0], w * g.turn[1], w * g.turn[2], 1 - w + w * g.turn[3]]), pose.q));
    }
    pose.ang = pose.ang.map((v, i) => { const wide = AXIS[i][1] === 1 ? SIDEWAYS : 9; return Math.min(AXHI[i] - MARGIN, wide, Math.max(AXLO[i] + MARGIN, -wide, v)); });
    grounded(pose); lane.poses.set(t, pose); if (lane.poses.size > 900) lane.poses.delete(lane.poses.keys().next().value); return pose;
  }
  return lanes.map((lane, k) => {
    const show = (time) => { const t = Math.max(0, Math.round(time)), old = lane.records.get(t); if (old) return old; const pose = poseAt(k, t), now = picture(pose, t ? poseAt(k, t - 1) : null, partAt(lane, t).n); lane.records.set(t, now); if (lane.records.size > 300) lane.records.delete(lane.records.keys().next().value); return now; };
    show.wait = (time, x, z) => {
      if (lane.wait) return; lane.wait = [x, z]; lane.search = null;
      const from = lane.fixed = Math.round(time) + NOTICE; while (lane.parts.length > 1 && lane.parts[lane.parts.length - 1].t > from) lane.parts.pop();
      for (const kept of [lane.poses, lane.records]) for (const t of kept.keys()) if (t >= from) kept.delete(t);
    };
    show.resume = () => { lane.wait = null; };
    show.over = () => false; show.clip = (t) => CLIPS[OWNER[partAt(lane, t).i]][0];
    show.prepare = (time) => { while (lane.parts.length > 3 && lane.parts[2].t < time - 400) lane.parts.shift(); if (reached(lane) - time >= AHEAD) return false; extend(k, SLICE); return true; };
    return show;
  });
}


export function walkFrame(name,tick){
 const clip=CLIPS.find(c=>c[0]===name); D ||= develop();
 const r=raw(clip[1]+tick),{F,P}=build(r.at,r.q,r.ang);
 const shoe=k=>[P[k][2],P[k][1],Math.asin(Math.max(-1,Math.min(1,F[k][0][1])))];
 return {...r.ang.slice(12),height:r.at[1],yaw:headingOf(r.q),left:shoe(3),right:shoe(6)};
}


export function captured(name,frame){
 D ||= develop();
 return raw(CLIPS.find(c=>c[0]===name)[1]+frame);
}
export {build as poseBody, axes as poseAxes, times as product, spinning as turnBy, even as normalized, headingOf as heading, picture as frameRecord};

;$run.rule=2;$module("ww/roam.js",$m,{"game":true});
