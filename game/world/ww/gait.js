import{adds as $adds,run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./gait.js";$run.rule=3;const $z=(v)=>{$run.add=0;return v};import { table } from "./lesson.js";
import { carriage } from "./manner.js";
import { describe, assemble, hinge, rotate } from "./track.js";

const DEGREES = 180 / Math.PI, TICK = 30, G = 9.81, LEG = .45, REACH = .8972, HIP = .09, SOLE = .035;
const MASSES = [11, 6, 3.5, 1.2, 6, 3.5, 1.2, 2, 1.5, 2, 1.5, 7], TOTAL = 46.4;
export const LEAD = 14;
export const TUNE = { bow: .8, toe: .62, deep: .86, soft: .30, sit: 0, back: -.11, front: .03, upGo: .40, upGoFor: .38, upLift: .22, upLiftFor: .28, upRise: .32, upRiseFor: .60, downGo: .20, downGoFor: .34, downDrop: .44, downDropFor: .30, downLow: .30, downRoll: .77, slow: 50, reach: .30 };
const freeze = Object.freeze, RADII = table[0].bones.map((b) => b[6]);
const smooth = (x) => { const u = Math.min(1, Math.max(0, x)); return u * u * u * (10 + u * (-15 + 6 * u)); };
const mix = (a, b, s) => a + (b - a) * s;
export const bend = (a, b) => Math.atan2(Math.sin(b - a), Math.cos(b - a));
export const LEVEL = freeze([0, -G, 0]);

export function record(bones, yaw, velocity, support, step, phase, done, moving, body = null) {
  const p = bones.slice(0, 12).map((b) => freeze([(b[0] + b[3]) / 2, (b[1] + b[4]) / 2, (b[2] + b[5]) / 2]));
  const soles = [3, 6].map((i) => freeze([freeze(bones[i].slice(0, 3)), p[i], freeze(bones[i].slice(3, 6))]));
  const pitch = (b) => Math.atan2((b[0] - b[3]) * Math.cos(yaw) + (b[2] - b[5]) * Math.sin(yaw), b[1] - b[4]), knee = [], hip = [], tilt = pitch([...bones[11].slice(3, 6), ...bones[11].slice(0, 3)]);
  for (const j of [1, 4]) { const a = pitch(bones[j]); knee.push((pitch(bones[j + 1]) - a) * DEGREES); hip.push((tilt - a) * DEGREES); }
  return freeze({ p: freeze(p), bones: freeze(bones.map((b) => freeze(b))), soles: freeze(soles), yaw, velocity: freeze(velocity), support: freeze(support), moving, step, phase, done, knee: freeze(knee), hip: freeze(hip), body });
}

export function pressurePoint(a, b, c, gravity = LEVEL, plane = 0) {
  let load = 0, X = 0, Z = 0; const [ox, , oz] = b.p[11];
  for (let i = 0; i < 12; i++) {
    const p = a.bones[i], q = b.bones[i], r = c.bones[i];
    for (const [part, u] of [[1 / 6, 0], [1 / 6, 1], [2 / 3, .5]]) {
      const m = MASSES[i] * part, at = (s, d) => s[d] + u * (s[d + 3] - s[d]), push = (d) => TICK * TICK * (at(p, d) - 2 * at(q, d) + at(r, d)) - gravity[d];
      const n = m * push(1), y = at(q, 1) - plane; load += n; X += n * (at(q, 0) - ox) - m * push(0) * y; Z += n * (at(q, 2) - oz) - m * push(2) * y;
    }
  }
  const firm = Math.max(load, -.3 * TOTAL * gravity[1]); return [ox + X / firm, oz + Z / firm];
}

export const beside = (i, x, z, yaw, y = SOLE) => { const s = i ? HIP : -HIP; return { x: x + .06 * Math.cos(yaw) - s * Math.sin(yaw), z: z + .06 * Math.sin(yaw) + s * Math.cos(yaw), yaw, y, pitch: 0 }; };
export const between = (feet) => { const yaw = feet[0].yaw + bend(feet[0].yaw, feet[1].yaw) / 2; return { x: (feet[0].x + feet[1].x) / 2 - .06 * Math.cos(yaw), z: (feet[0].z + feet[1].z) / 2 - .06 * Math.sin(yaw), yaw }; };
export const feetOf = (target) => target.soles.map(([heel, middle, toe]) => ({ x: middle[0], y: middle[1], z: middle[2], yaw: Math.atan2(toe[2] - heel[2], toe[0] - heel[0]), pitch: Math.atan2(toe[1] - heel[1], Math.hypot(toe[0] - heel[0], toe[2] - heel[2])) }));
const ankle = (f) => { const c = Math.cos(f.pitch), s = Math.sin(f.pitch), d = -.06 * c - SOLE * s; return [f.x + d * Math.cos(f.yaw), f.y - .06 * s + SOLE * c, f.z + d * Math.sin(f.yaw)]; };

export function weave(start, moves = [], { gravity = LEVEL, tail = LEAD, window = 220, overlap = 60, crouch = 0, rise = 50, flair = null } = {}) {
  const X = [], Z = [], dip = [], poses = [], manner = Math.abs(Math.round(37 * (start[0].x + start[1].z))), last = moves.length ? moves[moves.length - 1].t + moves[moves.length - 1].beat + tail : Math.max(tail, crouch ? rise + 10 : 0); let solved = -1;
  const find = (t) => { let lo = 0, hi = moves.length; while (lo < hi) { const q = (lo + hi) >> 1; if (moves[q].t + moves[q].beat > t) hi = q; else lo = q + 1; } return lo; };
  const far = (j) => { const m = moves[j], a = m.feet[m.side], b = m.after[m.side]; return Math.min(1, .25 + Math.hypot(a.x - b.x, a.z - b.z) / .7); }, swagger = (j) => (j <= 0 || j >= moves.length ? 0 : (far(j - 1) + far(j)) / 2);
  const STILL = freeze({ side: -1, u: 1, again: false, before: 0, after: 0 });
  const sample = (t, bare) => {
    const j = find(t), over = j >= moves.length, m = moves[Math.min(j, moves.length - 1)];
    if (!m) { const c = between(start), low = Math.min(start[0].y, start[1].y) - SOLE; return seat({ feet: start, side: -1, gesture: STILL, lift: 0, load: 0, moving: false, step: 0, phase: 'still', done: true, support: [true, true], c, low }, t, bare); }
    const u = over ? 1 : (t - m.t) / m.beat, from = m.feet[m.side], to = m.after[m.side], rise = to.y - from.y, climb = rise > .06, drop = rise < -.06;
    const go = climb ? smooth((u - TUNE.upGo) / TUNE.upGoFor) : drop ? smooth((u - TUNE.downGo) / TUNE.downGoFor) : smooth((u - .24) / .52), high = climb ? smooth((u - TUNE.upLift) / TUNE.upLiftFor) : drop ? smooth((u - TUNE.downDrop) / TUNE.downDropFor) : go;
    const air = go > 0 && go < 1 || high > 0 && high < 1, span = climb || drop ? smooth((u - .20) / .16) * smooth(((climb ? .80 : .66) - u) / .2) : 4 * go * (1 - go);
    const foot = air || over ? { x: mix(from.x, to.x, go), z: mix(from.z, to.z, go), y: mix(from.y, to.y, high) + (over ? 0 : (m.lift ?? .046) * span), yaw: from.yaw + bend(from.yaw, to.yaw) * go, pitch: mix(from.pitch, to.pitch, go) } : go >= 1 ? { ...to } : from;
    if (drop && !over && u > .2) { const pitch = to.pitch - TUNE.toe * smooth((u - .2) / .3) * (1 - smooth((u - TUNE.downRoll) / (.99 - TUNE.downRoll))) + (from.pitch - to.pitch) * (1 - go), c = Math.cos(foot.yaw), s = Math.sin(foot.yaw), tx = foot.x + .12 * c, tz = foot.z + .12 * s; $z(foot.y -= $adds(.12 * Math.sin(pitch - to.pitch))); foot.x = tx - .12 * Math.cos(pitch) * c; foot.z = tz - .12 * Math.cos(pitch) * s; foot.pitch = pitch; }
    const feet = m.feet.map((f, i) => (i === m.side ? (over ? to : foot) : f)), load = over ? 0 : smooth(u / .34) * smooth((1 - u) / (drop ? .2 : .34)), before = Math.min(m.feet[0].y, m.feet[1].y), after = Math.min(m.after[0].y, m.after[1].y);
    const low = mix(before, after, after > before ? smooth((u - TUNE.upRise) / TUNE.upRiseFor) : smooth((u - TUNE.downLow) / (1 - TUNE.downLow))) - SOLE;
    const phase = over ? 'hold' : u <= 0 ? 'pause' : u < .24 ? 'transfer' : u < .39 ? 'lift' : u < .61 ? (m.pivot ? 'turn' : 'swing') : u < .76 ? 'land' : 'accept';
    return seat({ gesture: over ? STILL : { side: m.side, u: Math.max(0, u), again: j > 0 && moves[j - 1].side === m.side, before: swagger(j), after: swagger(j + 1) }, hard: !over && (climb || drop), feet, side: m.side, lift: over ? 0 : span, load, moving: !over && u > 0, step: over ? j : u <= 0 ? j : j + 1, phase, done: over, support: feet.map((f, i) => over || i !== m.side || !air), c: between(feet), low }, t, bare);
  };
  const seat = (s, t, bare) => {
    const { c, feet, side, load, low } = s, C = Math.cos(c.yaw), S = Math.sin(c.yaw), shift = side < 0 ? 0 : (side ? -.082 : .082) * load, a = feet.map(ankle);
    const stagger = (a[1][0] - a[0][0] + 2 * HIP * S) ** 2 + (a[1][2] - a[0][2] - 2 * HIP * C) ** 2, i = Math.max(0, Math.min(X.length - 1, t));
    s.C = C; s.S = S; s.ankles = a; s.X = c.x - S * shift + (X[i] || 0); s.Z = c.z + C * shift + (Z[i] || 0); s.H = low + .966 - .17 * Math.min(.3, stagger) - .015 * load - .008 * s.lift - (bare ? 0 : dip[i] || 0) - crouch * (1 - smooth((t - 4) / rise)) - (flair ? flair(t).crouch : 0); s.t = t; const deep = Math.min(1, Math.max(0, (TUNE.deep - Math.min(s.H - a[0][1], s.H - a[1][1])) / TUNE.soft)); const fold = deep * deep * (3 - 2 * deep); const f = flair && flair(t); s.flair = f; s.bow = TUNE.bow * fold + (f ? f.bow : 0); s.X -= TUNE.sit * fold * C; s.Z -= TUNE.sit * fold * S; return s;
  };
  const need = (t) => { const s = sample(t, true); let d = 0; for (let k = 0; k < 2; k++) { const [x, y, z] = s.ankles[k], g = k ? HIP : -HIP, r = Math.hypot(x - s.X + s.S * g, z - s.Z - s.C * g); d = Math.max(d, s.H - y - Math.sqrt(Math.max(.01, REACH * REACH - r * r))); } return d; };
  const draw = (t) => {
    const s = sample(t), { X: px, Z: pz, H, C, S, feet, load } = s, was = sample(t - 1), will = sample(t + 1), velocity = s.moving ? [TICK / 2 * (will.X - was.X), TICK / 2 * (will.H - was.H), TICK / 2 * (will.Z - was.Z)] : [0, 0, 0];
    const at = (x, y, z) => [px + C * x - S * z, y, pz + S * x + C * z], bones = [], bone = (i, a, b) => { bones[i] = [...a, ...b, RADII[i]]; };
    const lean = .026 * load + (s.bow || 0), style = carriage(manner, s.gesture), waist = at(0, H + .24, 0), base = [[C * Math.cos(lean), -Math.sin(lean), S * Math.cos(lean)], [C * Math.sin(lean), Math.cos(lean), S * Math.sin(lean)], [-S, 0, C]];
    const chest = hinge(style.bow, 0, style.twist, true).map((v) => rotate(base, v)), along = (d, side = 0) => waist.map((v, i) => v + d * chest[1][i] + side * chest[2][i]), limbs = [];
    bone(11, at(0, H, 0), waist); bone(0, waist, along(.36)); bone(12, along(.53), along(.53));
    for (let i = 0; i < 2; i++) {
      const f = feet[i], g = i ? HIP : -HIP, c = Math.cos(f.pitch) * .12, half = [c * Math.cos(f.yaw), .12 * Math.sin(f.pitch), c * Math.sin(f.yaw)];
      bone(3 + 3 * i, [f.x - half[0], f.y - half[1], f.z - half[2]], [f.x + half[0], f.y + half[1], f.z + half[2]]);
      const [x, h, z] = s.ankles[i], top = at(0, H, g), dx = x - top[0], dz = z - top[2], ahead = dx * C + dz * S, d = H - h, b = Math.sqrt(Math.max(1e-6, LEG * LEG - (dx * dx + d * d + dz * dz) / 4)) / Math.hypot(ahead, d);
      const joint = [(x + top[0]) / 2 + C * b * d, (h + H) / 2 + b * ahead, (z + top[2]) / 2 + S * b * d]; bone(1 + 3 * i, top, joint); bone(2 + 3 * i, joint, [x, h, z]);
      const [pitch, spread, roll, fold] = style.arms.slice(4 * i, 4 * i + 4), upper = hinge(pitch + (s.flair ? s.flair.arm[i] : 0), spread, roll).map((v) => rotate(chest, v)), fore = hinge(fold + (s.flair ? s.flair.fold[i] : 0), 0, 0).map((v) => rotate(upper, v));
      const shoulder = along(.31, i ? .17 : -.17), elbow = shoulder.map((v, d) => v - .30 * upper[1][d]), hand = elbow.map((v, d) => v - .32 * fore[1][d]); limbs.push(upper, fore);
      bone(7 + 2 * i, shoulder, elbow); bone(8 + 2 * i, elbow, hand);
    }
    const drawn = record(bones, Math.atan2(S, C), velocity, s.support, s.step, s.phase, s.done, s.moving, () => { const whole = assemble(describe(drawn)); whole.F[0] = chest; limbs.forEach((F, i) => { whole.F[7 + i] = F; whole.P[7 + i] = drawn.p[7 + i]; }); return whole; });
    return drawn;
  };
  const soles = (s) => s.feet.flatMap((f, i) => (s.support[i] ? (f.pitch < -.12 ? [.12] : s.hard ? [TUNE.back, TUNE.front] : [-.12, .12]).map((d) => [f.x + d * Math.cos(f.yaw), f.z + d * Math.sin(f.yaw)]) : []));
  const inside = (c, pts) => {
    let hold = pts.length > 2, best = 1e6, fix = [0, 0];
    for (const a of pts) for (const b of pts) { if (a === b) continue; const dx = b[0] - a[0], dz = b[1] - a[1], x = c[0] - a[0], z = c[1] - a[1];
      if (pts.every((t) => dx * (t[1] - a[1]) - dz * (t[0] - a[0]) >= -1e-10) && dx * z - dz * x < 0) hold = false;
      const u = Math.max(0, Math.min(1, (x * dx + z * dz) / (dx * dx + dz * dz))), l = Math.hypot(x - dx * u, z - dz * u); if (l < best) { best = l; fix = [dx * u - x, dz * u - z]; } }
    const size = Math.hypot(fix[0], fix[1]), scale = size > 1 ? 1 / size : 1; return hold ? [0, 0] : [fix[0] * scale, fix[1] * scale];
  };
  function* solve(limit) {
    const free = solved < 0 ? 0 : solved + 1, base = Math.max(0, free - 24), end = Math.min(last, limit), n = end - base + 1, k0 = free - base;
    for (let i = X.length; i <= end; i++) { X[i] = X[i - 1] || 0; Z[i] = Z[i - 1] || 0; dip[i] = dip[i - 1] || 0; }
    for (let pass = 0; pass < 8; pass++) {
      const spare = []; for (let i = 0; i < n; i++) { spare.push(need(base + i)); if (i % 64 === 63) yield; }
      const wide = spare.map((_, i) => Math.max(...spare.slice(Math.max(0, i - 7), i + 8))), soft = (v) => v.map((_, i) => { const w = v.slice(Math.max(0, i - 4), i + 5); return w.reduce((a, b) => a + b, 0) / w.length; }), low = soft(soft(wide));
      for (let i = k0; i < n; i++) dip[base + i] = low[i];
      const pos = []; for (let i = -1; i <= n; i++) { pos.push(draw(base + i)); if (i % 24 === 23) yield; }
      const rest = (i) => { const q = pos[i + 1], s = sample(base + i), c = pressurePoint(q, q, q, gravity, s.low), level = pressurePoint(q, q, q, LEVEL, s.low); return [level[0] - X[base + i] - c[0], level[1] - Z[base + i] - c[1]]; };
      const first = free === 0 ? rest(0) : [0, 0], final = end === last ? rest(n - 1) : [0, 0], tall = [], aim = [];
      for (let i = 0; i < n; i++) { const q = pos[i + 1], s = sample(base + i); tall.push(MASSES.reduce((a, m, j) => a + m * q.p[j][1], 0) / TOTAL - s.low); aim.push(i <= k0 && free ? [0, 0] : i === 0 ? first : i === n - 1 ? final : inside(pressurePoint(pos[i], q, pos[i + 2], gravity, s.low), soles(s))); if (i % 48 === 47) yield; }
      const steep = -gravity[1];
      for (let axis = 0; axis < 2; axis++) {
        const lo = Math.max(1, k0), a = new Float64Array(n), b = new Float64Array(n), rim = free ? 0 : first[axis]; a[lo - 1] = 0; b[lo - 1] = rim;
        for (let i = lo; i < n - 1; i++) { const r = tall[i] * TICK * TICK / steep, h = 1 + 2 * r - r * a[i - 1]; a[i] = r / h; b[i] = (aim[i][axis] + r * b[i - 1]) / h; }
        b[n - 1] = end === last ? final[axis] : b[n - 2] || 0; for (let i = n - 2; i >= lo; i--) b[i] += a[i] * b[i + 1];
        const out = axis ? Z : X; if (!free) out[base] += rim;
        for (let i = lo; i < n; i++) { const near = free ? 1 : smooth(i / 5), far = end === last ? smooth((n - 1 - i) / 5) : 1, eased = mix(rim, b[i], near); out[base + i] += 1.05 * mix(final[axis], eased, far); }
      }
      yield;
    }
    for (let i = Math.max(0, free - 1); i < poses.length; i++) if (i >= solved) poses[i] = undefined;
    solved = end === last ? last : end - overlap;
  }
  let job = null;
  const work = (until = Infinity, budget = Infinity) => {
    const clock = budget < Infinity ? performance.now() : 0;
    while (solved < Math.min(until, last)) { job ||= solve(solved + 1 + window); if (job.next().done) job = null; if (budget < Infinity && performance.now() - clock > budget) return solved >= Math.min(until, last); }
    return true;
  };
  return {
    moves, work, length: last,
    at(n) { const t = Math.max(0, Math.min(last, n)); if (t > solved) work(t); return poses[t] ||= draw(t); },
  };
}

;$run.rule=2;$module("ww/gait.js",$m,{"game":true});
