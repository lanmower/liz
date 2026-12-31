import{WeakMap}from"../../../spawn/core/weak.mjs";import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./track.js";$run.rule=3;import { AXIS, NAX } from "./sim3.js";

const PARENT = [11, 1, 2, 11, 4, 5, 0, 7, 0, 9, 0], CHILD = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
const MIRROR = [1, 1, 1, -1, -1, -1, 1, 1, -1, -1, 1];
const LEG = .45, HIP = .09, SHOULDER = .17, FULL = 6 + NAX;

const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const add = (a, b, s = 1) => [a[0] + s * b[0], a[1] + s * b[1], a[2] + s * b[2]];
const unit = (a) => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
const clamp = (x, lo, hi) => Math.min(hi, Math.max(lo, x));
const forwardOf = (yaw) => [Math.cos(yaw), 0, Math.sin(yaw)];
const sideOf = (yaw) => [-Math.sin(yaw), 0, Math.cos(yaw)];
const frameUp = (up, side) => { const y = unit(up), z = unit(add(side, y, -dot(side, y))); return [cross(y, z), y, z]; };

export function describe(target) {
  const b = target.bones, side = sideOf(target.yaw);
  const down = (i) => frameUp([b[i][0] - b[i][3], b[i][1] - b[i][4], b[i][2] - b[i][5]], side);
  return {
    pelvis: b[11].slice(0, 3), yaw: target.yaw,
    trunk: frameUp([b[0][3] - b[0][0], b[0][4] - b[0][1], b[0][5] - b[0][2]], side),
    feet: [3, 6].map((i) => ({ at: [(b[i][0] + b[i][3]) / 2, (b[i][1] + b[i][4]) / 2, (b[i][2] + b[i][5]) / 2], yaw: Math.atan2(b[i][5] - b[i][2], b[i][3] - b[i][0]), pitch: Math.atan2(b[i][4] - b[i][1], Math.hypot(b[i][3] - b[i][0], b[i][5] - b[i][2])) })),
    arms: [7, 8, 9, 10].map(down), support: target.support,
  };
}

export function assemble(d) {
  const F = [], P = [], side = sideOf(d.yaw), up = [0, 1, 0];
  F[11] = frameUp(up, side); P[11] = add(d.pelvis, up, .12);
  const waist = add(d.pelvis, up, .24);
  F[0] = d.trunk; P[0] = add(waist, F[0][1], .18);
  for (let s = 0; s < 2; s++) {
    const sign = s ? 1 : -1, foot = d.feet[s], pelvis = d.legPelvis?.[s] || d.pelvis, flat = forwardOf(foot.yaw), tip = foot.pitch || 0, front = [flat[0] * Math.cos(tip), Math.sin(tip), flat[2] * Math.cos(tip)], crown = [-flat[0] * Math.sin(tip), Math.cos(tip), -flat[2] * Math.sin(tip)];
    const top = add(pelvis, side, sign * HIP), ankle = add(add(foot.at, front, -.06), crown, .035);
    let span = add(top, ankle, -1); const length = Math.min(Math.hypot(...span), 2 * LEG - .0005), axis = unit(span);
    const F1 = frameUp(axis, sideOf(foot.yaw)), bend = Math.sqrt(LEG * LEG - length * length / 4);
    const knee = add(add(top, axis, -length / 2), F1[0], bend), end = add(top, axis, -length);
    F[1 + 3 * s] = frameUp(add(top, knee, -1), F1[2]); F[2 + 3 * s] = frameUp(add(knee, end, -1), F1[2]);
    P[1 + 3 * s] = add(top, F[1 + 3 * s][1], -LEG / 2); P[2 + 3 * s] = add(knee, F[2 + 3 * s][1], -LEG / 2);
    F[3 + 3 * s] = [front, crown, sideOf(foot.yaw)]; P[3 + 3 * s] = foot.at;
    const upper = 7 + 2 * s, shoulder = add(add(P[0], F[0][1], .13), F[0][2], sign * SHOULDER);
    F[upper] = d.arms[2 * s]; F[upper + 1] = d.arms[2 * s + 1];
    P[upper] = add(shoulder, F[upper][1], -.15); P[upper + 1] = add(add(shoulder, F[upper][1], -.30), F[upper + 1][1], -.16);
  }
  return { F, P };
}

export function anglesOf(F) {
  const q = new Float64Array(NAX);
  for (let i = 0; i < NAX; i++) {
    const [j, axis] = AXIS[i], p = F[PARENT[j]], c = F[CHILD[j]];
    const raw = axis === 0 ? Math.atan2(-dot(p[0], c[1]), dot(p[1], c[1])) : axis === 1 ? Math.asin(clamp(dot(p[2], c[1]), -1, 1)) : Math.atan2(-dot(p[2], c[0]), dot(p[2], c[2]));
    q[i] = axis ? MIRROR[j] * raw : raw;
  }
  return q;
}

const bodies = new WeakMap();
export function solid(record) {
  if (typeof record.body !== 'function') return record.body || assemble(describe(record));
  let body = bodies.get(record); if (!body) bodies.set(record, body = record.body()); return body;
}
export const rotate = (R, v) => [0, 1, 2].map((i) => R[0][i] * v[0] + R[1][i] * v[1] + R[2][i] * v[2]);
export function hinge(a, b, c, back = false) {
  const ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b), cc = Math.cos(c), sc = Math.sin(c);
  const M = [[ca * cc - sa * sb * sc, sa * cc + ca * sb * sc, -cb * sc], [-sa * cb, ca * cb, sb], [ca * sc + sa * sb * cc, sa * sc - ca * sb * cc, cb * cc]];
  return back ? [0, 1, 2].map((i) => M.map((v) => v[i])) : M;
}

export function stand(a, k, record, x = record.p[11][0], z = record.p[11][2], yaw = 0) {
  const C = Math.cos(yaw), S = Math.sin(yaw), spin = (v) => [C * v[0] - S * v[2], v[1], S * v[0] + C * v[2]], at = solid(record), e = a.walkers[k], root = at.P[11], q = anglesOf(at.F);
  for (let b = 0; b < 12; b++) {
    const p = spin(add(at.P[b], [root[0], 0, root[2]], -1)), [X, Y, Z] = at.F[b].map(spin), r = 9 * (12 * k + b), w = Math.sqrt(Math.max(0, 1 + X[0] + Y[1] + Z[2])) / 2;
    e.p.set([p[0] + x, p[1], p[2] + z], 3 * b); a.RM.set([X[0], Y[0], Z[0], X[1], Y[1], Z[1], X[2], Y[2], Z[2]], r);
    e.q.set(w > .05 ? [(Y[2] - Z[1]) / (4 * w), (Z[0] - X[2]) / (4 * w), (X[1] - Y[0]) / (4 * w), w] : [0, 1, 0, 0], 4 * b);
  }
  e.v.fill(0); e.w.fill(0); e.lie = 0; e.stood = 1; e.hurt = 0; e.downT = 0; e.stam.fill(1); e.strain.fill(0); e.touch.fill(0);
  for (let i = 0; i < NAX; i++) { e.target[i] = q[i]; e.goal[i] = q[i]; }
  if (a.X) a.X.u.fill(0, k * FULL, (k + 1) * FULL);
}

;$run.rule=2;$module("ww/track.js",$m,{"game":true});
