import{adds as $adds,run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./sim3.js";$run.rule=3;const $z=(v)=>{$run.add=0;return v};import { makeCourse3, course3, hAt, pathNear, pathPoint, G, CELL, PAD, START } from "./course3.js";

export const SUB = 3, DT = 1 / 90, CTRL = SUB * DT, ITER = 10, GRAV = -9.81;
export const NB = 12, NJ = 11, NAX = 22, NA = NAX + 2, NG = 5, BSENSE = 14, SCAN = 9, AHEAD = 8, NOTHER = 3;

const G_GO = 3006477107, G_MIN = 90, G_SPAN = 151, HOLD_S = .15, CREEP_C = .5;
function gHash(s, n) { let h = (s ^ Math.imul(n + 1, 0x9E3779B1)) >>> 0; h ^= h >>> 16; h = Math.imul(h, 0x85EBCA6B) >>> 0; h ^= h >>> 13; h = Math.imul(h, 0xC2B2AE35) >>> 0; h ^= h >>> 16; return h >>> 0; }
function gDraw(e) { e.gauge = gHash(e.gS, 2 * e.gN) < G_GO ? 1 : 0; e.gT = G_MIN + gHash(e.gS, 2 * e.gN + 1) % G_SPAN; }

const DEG = Math.PI / 180;
export const TILT = { max: 8 * DEG, rockP: .05, ampLo: 2 * DEG, ampHi: 8 * DEG, perLo: 1.5, perHi: 10 };
function drawTilt(a) {
  const c = a.course, u = new Uint32Array(c.path.buffer, c.path.byteOffset, Math.min(c.path.length, 2 * c.npath, 64));
  let h = (0x9e3779b9 ^ Math.imul(a.level + 1, 0x85ebca6b)) | 0;
  for (let i = 0; i < u.length; i++) { h = Math.imul(h ^ u[i], 0x85ebca6b); h ^= h >>> 13; h = Math.imul(h, 0xc2b2ae35); h ^= h >>> 16; }
  const f = rng(h), T = a.tilt, m = TILT.max * f(), d = 2 * Math.PI * f(), rock = f() < TILT.rockP;
  const ax = (TILT.ampLo + (TILT.ampHi - TILT.ampLo) * f()) * (f() < .5 ? -1 : 1), az = (TILT.ampLo + (TILT.ampHi - TILT.ampLo) * f()) * (f() < .5 ? -1 : 1);
  const per = TILT.perLo + (TILT.perHi - TILT.perLo) * f(), ph = 2 * Math.PI * f();
  T[0] = m * Math.cos(d); T[1] = m * Math.sin(d);
  if (rock) { T[2] = ax; T[3] = az; T[4] = 2 * Math.PI / per; T[5] = ph; } else { T[2] = 0; T[3] = 0; T[4] = 0; T[5] = 0; }
}
export function tiltAngles(a, out = new Float64Array(2)) { const T = a.tilt, t = a.t * CTRL, x = T[4] * t + T[5];
  out[0] = T[0] + T[2] * Math.sin(x); out[1] = T[1] + T[3] * Math.sin(x + 1.5707963); return out; }
const TA = new Float64Array(2);
function gravityNow(a) { tiltAngles(a, TA); const cx = Math.cos(TA[0]), sx = Math.sin(TA[0]), cz = Math.cos(TA[1]), sz = Math.sin(TA[1]), U = a.gu;
  U[0] = -cx * sz; U[1] = cx * cz; U[2] = sx; }
export const MAXT = 900;
export const K_ARENA = 4;
export const ARENA_T = 1800;
export const TUG = { w: 0 };
export const MORPH = { w: 0 };
export const LIE = { p: 1 };
const MORPH_L = 1, MORPH_R = 1, MORPH_M = .15, MPAIR = [0, 1, 2, 3, 1, 2, 3, 4, 5, 4, 5, 6], ASYM_P = .05, ASYM_W = .4, WEIGHT_X = 2, RSIDE = [4, 5, 6, 9, 10];
export const rng = (seed,skip=0) => { seed=(seed+Math.imul(skip,0x6d2b79f5))|0; return () => { seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
const clamp = (x, a, b) => (x < a ? a : x > b ? b : x);

export const BODY = [
  [11, .36, .13, 0], [6, .45, .07, 0], [3.5, .45, .05, 0], [1.2, .24, .035, 1], [6, .45, .07, 0], [3.5, .45, .05, 0], [1.2, .24, .035, 1],
  [2, .3, .045, 0], [1.5, .32, .04, 0], [2, .3, .045, 0], [1.5, .32, .04, 0], [7, .24, .12, 0],
];

const HIPZ = .09, SHZ = .17;
const JOINT = [
  [11, 1, 0, -.12, -HIPZ, 0, .225, 0, 1], [1, 2, 0, -.225, 0, 0, .225, 0, 1], [2, 3, 0, -.225, 0, -.06, .035, 0, 1],
  [11, 4, 0, -.12, HIPZ, 0, .225, 0, -1], [4, 5, 0, -.225, 0, 0, .225, 0, -1], [5, 6, 0, -.225, 0, -.06, .035, 0, -1],
  [0, 7, 0, .13, -SHZ, 0, .15, 0, 1], [7, 8, 0, -.15, 0, 0, .16, 0, 1], [0, 9, 0, .13, SHZ, 0, .15, 0, -1], [9, 10, 0, -.15, 0, 0, .16, 0, -1],
  [0, 11, 0, -.18, 0, 0, .12, 0, 0],
];
const JMUS = [1, 1, 2, 4, 4, 5, 7, 7, 9, 9, 0], JORD = [10, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9], GRPJ = [0, 0, 0, 1, 1, 1, 2, 2, 3, 3, 4], GN = [3, 3, 2, 2, 1];

export const AXIS = [
  [0, 0, -.9, 2.2, 280], [0, 1, -.4, 1.0, 200], [0, 2, -.6, .6, 80], [1, 0, -2.6, .05, 230], [2, 0, -.8, .8, 90], [2, 1, -.4, .4, 50],
  [3, 0, -.9, 2.2, 280], [3, 1, -.4, 1.0, 200], [3, 2, -.6, .6, 80], [4, 0, -2.6, .05, 230], [5, 0, -.8, .8, 90], [5, 1, -.4, .4, 50],
  [6, 0, -1.2, 3.2, 90], [6, 1, -.2, 1.4, 80], [6, 2, -1, 1, 30], [7, 0, 0, 2.4, 60],
  [8, 0, -1.2, 3.2, 90], [8, 1, -.2, 1.4, 80], [8, 2, -1, 1, 30], [9, 0, 0, 2.4, 60],
  [10, 0, -.5, 1.4, 300], [10, 2, -.6, .6, 150],
];

const LIM_PAD = .35, ANK_LIM = 1.6;
const JAX = new Int32Array(NJ * 3).fill(-1); AXIS.forEach((X, i) => { JAX[X[0] * 3 + X[1]] = i; });
const AXSG = Float64Array.from(AXIS, (X) => (X[1] === 0 ? 1 : JOINT[X[0]][8] || 1));
const AXLO = new Float64Array(NAX), AXHI = new Float64Array(NAX);
for (let i = 0; i < NAX; i++) { const [j, k, lo, hi] = AXIS[i], ank = (j === 2 || j === 5) && k === 0, l = ank ? -ANK_LIM : Math.max(lo - LIM_PAD, k === 1 ? -1.5 : -9), h = ank ? ANK_LIM : Math.min(hi + LIM_PAD, k === 1 ? 1.5 : 9);
  if (AXSG[i] > 0) { AXLO[i] = l; AXHI[i] = h; } else { AXLO[i] = -h; AXHI[i] = -l; } }

const FL_O = [.6, -1, 0, .6, -1, 0, 0, 0, 0, 0, 0], FL_W = [1.6, 1.6, 1.2, 1.6, 1.6, 1.2, 0, 0, 0, 0, 0], FL_MIN = .15;
const flen = (j, q) => { const w = FL_W[j]; if (w === 0) return 1; const d = (q - FL_O[j]) / w; return Math.max(FL_MIN, 1 - d * d); };
const WEAR_AT = .22, WEAR_SPAN = .2, WEAR_MIN = .2, wear = (s) => clamp(1 - (s - WEAR_AT) / WEAR_SPAN, WEAR_MIN, 1);

const POINT = [[0, 0, -.18, 0, .13, 1], [0, 0, -.06, 0, .13, 1], [0, 0, .06, 0, .13, 1], [0, 0, .18, 0, .13, 1], [0, 0, .35, 0, .11, 3],
  [11, 0, -.12, 0, .12, 1], [11, 0, 0, 0, .12, 1], [11, 0, .12, 0, .12, 1]];
for (const [th, sh, ft, ua, fa, sd] of [[1, 2, 3, 7, 8, -1], [4, 5, 6, 9, 10, 1]]) {
  POINT.push([th, 0, .225, 0, .07, 0], [th, 0, 0, 0, .07, 0], [th, 0, -.225, 0, .06, 2], [sh, 0, .225, 0, .05, 2], [sh, 0, 0, 0, .05, 0], [sh, 0, -.225, 0, .05, 0],
    [ft, -.12, 0, -.03, .035, 0], [ft, -.12, 0, .03, .035, 0], [ft, .12, 0, -.03, .035, 0], [ft, .12, 0, .03, .035, 0],
    [ua, 0, .15, 0, .045, 0], [ua, 0, 0, 0, .045, 0], [ua, 0, -.15, 0, .045, 0], [fa, 0, .16, 0, .04, 0], [fa, 0, 0, 0, .04, 0], [fa, 0, -.16, 0, .045, 0]);
}
const NP = POINT.length, HEAD_P = 4, PB = Int32Array.from(POINT, (q) => q[0]), PHURT = Uint8Array.from(POINT, (q) => q[5]);
const PL0 = 8, PSIDE = 16;
export const HEELS = [PL0 + 6, PL0 + PSIDE + 6], TOES = [PL0 + 8, PL0 + PSIDE + 8], HANDS = [PL0 + 15, PL0 + PSIDE + 15], KNEES = [PL0 + 2, PL0 + 3, PL0 + PSIDE + 2, PL0 + PSIDE + 3];

const NCOL = 13, COLHURT = Uint8Array.from([1, 2, 0, 0, 2, 0, 0, 0, 0, 0, 0, 1, 3]);

const HURT_TORSO = 24, HURT_KNEE = 30, HURT_MAX = 30, STALL = 5, GAIN = .25, DOWN_T = 5;

const WMAX = 12, AERO = .18, DRAW_HOLD = .25, DRAW_POW = 2.2, STAM_TAU = 12, STAM_MIN = .35, STRAIN_TAU = 30, STRAIN_K = .1, PAIN = 15, PAIN_AT = .25;
const SPEC = .06, GRIP = 450, MU = 1.0;
const FOOT_REV = 1.4, TIP_S = 1, TIP_A = 1, TIP_C = .05, HANG_C = .03, STALL_C = .05, PROG_V = .3, PROG_MAX = 20, HIP_K = 4, TUG_N = 300;
const ARM_FREE = .5 - .5 * Math.cos(35 * Math.PI / 180), armOffC = (c) => Math.max(0, .5 - .5 * c - ARM_FREE) / (1 - ARM_FREE);
const BEND_FREE = .05, BENDK = 1 - Math.exp(-CTRL / 2);
const BEND_A = .25, BEND_K = .1, ARM_D = .21, ARM_A = .5, ACT_K = 1.5, LEG_BAL = .5, LEGK = 1 - Math.exp(-CTRL / 1.5);
const DOWN_H = .82, PACE = 1.3, HEAD_TOUCH = .01;

const RISE_K = 6, STAND_R = 3, RISE_STEP = .05, UP_W = .3;
export const TAU = .08; const LAG = 1 - Math.exp(-DT / TAU);

const FOLLOW_W = .5, STRAY = 3, WIN_R = 10, PAIR_V = 8, NEAR = 2.5;
const PAIR_B = .8;
const MAXCW = 48, MAXPAIR = 192;

const STAND = new Float64Array(NAX); { const f = [.05, .04, 0, -.08, .03, 0], a = [.1, .1, 0, .25]; for (let s = 0; s < 2; s++) { for (let i = 0; i < 6; i++) STAND[6 * s + i] = f[i]; for (let i = 0; i < 4; i++) STAND[12 + 4 * s + i] = a[i]; } STAND[20] = 0; }
const LEAN0 = .03;
export const toTarget = (i, a) => AXIS[i][2] + (clamp(a, -1, 1) + 1) * .5 * (AXIS[i][3] - AXIS[i][2]);
export const toAction = (i, q) => clamp(2 * (q - AXIS[i][2]) / (AXIS[i][3] - AXIS[i][2]) - 1, -1, 1);

export function makeArena3(K = K_ARENA) {
  const N = K * NB, a = {
    K, ending:Array(K).fill(''), course: makeCourse3(), t: 0, level: 0, r: null, auto: true, tilt: new Float64Array(6), gu: Float64Array.of(0, 1, 0),

    L: Float64Array.from(BODY, (b) => b[1]), R: Float64Array.from(BODY, (b) => b[2]), M: Float64Array.from(BODY, (b) => b[0]), im: new Float64Array(NB), iI: new Float64Array(NB * 3),
    tq: Float64Array.from(AXIS, (X) => X[4]), ja: new Float64Array(NJ * 6), pl: new Float64Array(NP * 3), pr: new Float64Array(NP), bs: new Float32Array(BSENSE),
    itS: new Float64Array(48), itH: new Float64Array(48), itOn: new Uint8Array(48),

    p: new Float64Array(N * 3), q: new Float64Array(N * 4), v: new Float64Array(N * 3), w: new Float64Array(N * 3),
    RM: new Float64Array(N * 9), IW: new Float64Array(N * 9),

    JRA: new Float64Array(K * NJ * 3), JRB: new Float64Array(K * NJ * 3), JK: new Float64Array(K * NJ * 9), JE: new Float64Array(K * NJ * 9), JM: new Float64Array(K * NJ * 3),
    JANG: new Float64Array(K * NJ * 3), MACC: new Float64Array(K * NAX), LACC: new Float64Array(K * NJ * 3), HILL: new Float64Array(K * NAX), WR: new Float64Array(K * NAX), TGT: new Float64Array(K * NAX),

    CP: new Int32Array(K * MAXCW + MAXPAIR), nc: 0, CA: new Int32Array(K * MAXCW + MAXPAIR), CB: new Int32Array(K * MAXCW + MAXPAIR), CHA: new Uint8Array(K * MAXCW + MAXPAIR), CHB: new Uint8Array(K * MAXCW + MAXPAIR),
    CN: new Float64Array((K * MAXCW + MAXPAIR) * 3), CRA: new Float64Array((K * MAXCW + MAXPAIR) * 3), CRB: new Float64Array((K * MAXCW + MAXPAIR) * 3),
    CT1: new Float64Array((K * MAXCW + MAXPAIR) * 3), CT2: new Float64Array((K * MAXCW + MAXPAIR) * 3), CD: new Float64Array(K * MAXCW + MAXPAIR), CH: new Float64Array(K * MAXCW + MAXPAIR),
    CMN: new Float64Array(K * MAXCW + MAXPAIR), CM1: new Float64Array(K * MAXCW + MAXPAIR), CM2: new Float64Array(K * MAXCW + MAXPAIR),
    CAN: new Float64Array(K * MAXCW + MAXPAIR), CA1: new Float64Array(K * MAXCW + MAXPAIR), CA2: new Float64Array(K * MAXCW + MAXPAIR), CMAX: K * MAXCW + MAXPAIR,
    DRAW: new Float64Array(NG), CS: new Float64Array(K * NCOL * 7), trunc: new Uint8Array(K), once: new Uint8Array(K), rew: new Float64Array(K), done: new Uint8Array(K), walkers: [],
  };
  for (let k = 0; k < K; k++) a.walkers.push({
    k, p: a.p.subarray(k * NB * 3, (k + 1) * NB * 3), q: a.q.subarray(k * NB * 4, (k + 1) * NB * 4), v: a.v.subarray(k * NB * 3, (k + 1) * NB * 3), w: a.w.subarray(k * NB * 3, (k + 1) * NB * 3),
    hop:new Float64Array(19), sensedDraw:new Float32Array(NG), L: a.L, R: a.R, bs: a.bs, target: new Float64Array(NAX), goal: new Float64Array(NAX), prev: new Float32Array(NA), touch: new Uint8Array(NP), grip: new Uint8Array(2),
    air: new Float64Array(2), legE: new Float64Array(2), legW: new Float64Array(2), tipT: new Float64Array(2), bendW: new Float64Array(4), stam: new Float64Array(NG).fill(1), strain: new Float64Array(NG),
    crossed: new Uint8Array(48), pace: new Float64Array(SUB * NAX), paced: false, eff: 0, effAvg: 0, hurt: 0, downT: 0, t: 0, fell: false, won: false, ended: false, trunc: false, down: false, stall: 0, mark: 0, markY: 0,
    gauge: 1, gT: 0, gN: 0, gS: 1, pi: -1, ps: 0, pd: 0, hipItem: -1, hipBest: 0, tr: 1, tugT: 0, tugGap: 2, tugB: 0, tugX: 0, tugY: 0, tugZ: 0, ret: 0, best: 0, s0: 0, strides: 0, hang: 0, act: 0, tip: 0, stood: 1, riseBest: 0, riseMark: 0,
  });
  return a;
}

function morph3(a, r) {
  const sl = [1, 1, 1, 1, 1, 1, 1], sr = [1, 1, 1, 1, 1, 1, 1], sm = [1, 1, 1, 1, 1, 1, 1];
  if (MORPH.w > 0) for (let g = 0; g < 7; g++) { sl[g] = 2 ** (MORPH.w * MORPH_L * (2 * r() - 1)); sr[g] = 2 ** (MORPH.w * MORPH_R * (2 * r() - 1)); sm[g] = 2 ** (MORPH.w * MORPH_M * (2 * r() - 1)) * (sl[g] * sr[g] * sr[g]) ** WEIGHT_X; }

  const bl = new Float64Array(NB).fill(1), br = new Float64Array(NB).fill(1);
  if (MORPH.w > 0 && r() < ASYM_P) for (const b of RSIDE) { bl[b] = 2 ** (ASYM_W * (2 * r() - 1)); br[b] = 2 ** (ASYM_W * (2 * r() - 1)); }
  a.asym = bl.some((x, b) => x !== 1 || br[b] !== 1) ? 1 : 0;
  for (let g = 0; g < 7; g++) { let ml = 0, mr = 0, n = 0; for (let b = 0; b < NB; b++) if (MPAIR[b] === g) { ml += Math.log2(bl[b]); mr += Math.log2(br[b]); n++; }
    a.bs[2 * g] = Math.log2(sl[g]) + ml / n; a.bs[2 * g + 1] = Math.log2(sr[g]) + mr / n; }
  const L_ = (b) => sl[MPAIR[b]] * bl[b], R_ = (b) => sr[MPAIR[b]] * br[b];
  for (let b = 0; b < NB; b++) {
    const g = MPAIR[b], B = BODY[b], L = B[1] * L_(b), R = B[2] * R_(b), M = B[0] * sm[g] * (bl[b] * br[b] * br[b]) ** WEIGHT_X; a.L[b] = L; a.R[b] = R; a.M[b] = M; a.im[b] = 1 / M;

    const across = 1 / Math.max(M * L * L / 12 + M * R * R / 4, .02), along = 1 / Math.max(M * R * R / 2, .01);
    a.iI[3 * b] = B[3] ? along : across; a.iI[3 * b + 1] = B[3] ? across : along; a.iI[3 * b + 2] = across;
  }
  for (let i = 0; i < NAX; i++) { const b = JMUS[AXIS[i][0]]; a.tq[i] = AXIS[i][4] * L_(b) * R_(b) * R_(b); }

  for (let j = 0; j < NJ; j++) { const J = JOINT[j], fp = L_(J[0]), fc = L_(J[1]), wp = R_(J[0]);
    a.ja[6 * j] = J[2] * fp; a.ja[6 * j + 1] = J[3] * fp; a.ja[6 * j + 2] = J[4] * wp; a.ja[6 * j + 3] = J[5] * fc; a.ja[6 * j + 4] = J[6] * fc; a.ja[6 * j + 5] = J[7] * fc; }
  for (let k = 0; k < NP; k++) { const [b, lx, ly, lz, rr] = POINT[k]; a.pl[3 * k] = lx * L_(b); a.pl[3 * k + 1] = ly * L_(b); a.pl[3 * k + 2] = lz * R_(b); a.pr[k] = rr * R_(b); }
}

function quatMat(a, g) {
  const q = a.q, o = 4 * g, x = q[o], y = q[o + 1], z = q[o + 2], w = q[o + 3], R = a.RM, m = 9 * g;
  R[m] = 1 - 2 * (y * y + z * z); R[m + 1] = 2 * (x * y - z * w); R[m + 2] = 2 * (x * z + y * w);
  R[m + 3] = 2 * (x * y + z * w); R[m + 4] = 1 - 2 * (x * x + z * z); R[m + 5] = 2 * (y * z - x * w);
  R[m + 6] = 2 * (x * z - y * w); R[m + 7] = 2 * (y * z + x * w); R[m + 8] = 1 - 2 * (x * x + y * y);
  const b = g % NB, i0 = a.iI[3 * b], i1 = a.iI[3 * b + 1], i2 = a.iI[3 * b + 2], I = a.IW;
  for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) I[m + 3 * r + c] = R[m + 3 * r] * i0 * R[m + 3 * c] + R[m + 3 * r + 1] * i1 * R[m + 3 * c + 1] + R[m + 3 * r + 2] * i2 * R[m + 3 * c + 2];
}
const T3 = new Float64Array(3), U3 = new Float64Array(3);

function push(a, g, s, px, py, pz, rx, ry, rz) {
  const im = a.im[g % NB] * s, v = a.v, w = a.w, I = a.IW, m = 9 * g, o = 3 * g;
  v[o] += im * px; v[o + 1] += im * py; v[o + 2] += im * pz;
  const tx = (ry * pz - rz * py) * s, ty = (rz * px - rx * pz) * s, tz = (rx * py - ry * px) * s;
  w[o] += I[m] * tx + I[m + 1] * ty + I[m + 2] * tz; w[o + 1] += I[m + 3] * tx + I[m + 4] * ty + I[m + 5] * tz; w[o + 2] += I[m + 6] * tx + I[m + 7] * ty + I[m + 8] * tz;
}

function angK(a, g, rx, ry, rz, nx, ny, nz) {
  const cx = ry * nz - rz * ny, cy = rz * nx - rx * nz, cz = rx * ny - ry * nx, I = a.IW, m = 9 * g;
  return cx * (I[m] * cx + I[m + 1] * cy + I[m + 2] * cz) + cy * (I[m + 3] * cx + I[m + 4] * cy + I[m + 5] * cz) + cz * (I[m + 6] * cx + I[m + 7] * cy + I[m + 8] * cz);
}
const nI = (a, g, nx, ny, nz) => { const I = a.IW, m = 9 * g; return nx * (I[m] * nx + I[m + 1] * ny + I[m + 2] * nz) + ny * (I[m + 3] * nx + I[m + 4] * ny + I[m + 5] * nz) + nz * (I[m + 6] * nx + I[m + 7] * ny + I[m + 8] * nz); };

function toWorld(a, g, lx, ly, lz) { const R = a.RM, m = 9 * g, o = 3 * g; T3[0] = a.p[o] + R[m] * lx + R[m + 1] * ly + R[m + 2] * lz; T3[1] = a.p[o + 1] + R[m + 3] * lx + R[m + 4] * ly + R[m + 5] * lz; T3[2] = a.p[o + 2] + R[m + 6] * lx + R[m + 7] * ly + R[m + 8] * lz; }

function groundBall(c, px, py, pz, r, reach) {
  let best = -1e9; U3[0] = 0; U3[1] = 1; U3[2] = 0;
  const i0 = Math.floor((px - reach) / CELL), i1 = Math.floor((px + reach) / CELL), j0 = Math.floor((pz - reach) / CELL), j1 = Math.floor((pz + reach) / CELL);
  for (let i = i0; i <= i1; i++) for (let j = j0; j <= j1; j++) {
    const top = i < 0 || j < 0 || i >= G || j >= G ? -4 : c.hf[i * G + j], x0 = i * CELL, x1 = x0 + CELL, z0 = j * CELL, z1 = z0 + CELL;
    if (px >= x0 && px <= x1 && pz >= z0 && pz <= z1 && py <= top) {
      let d = top - py, nx = 0, ny = 1, nz = 0;
      if (hAt(c, x0 - .01, pz) < py && px - x0 < d) { d = px - x0; nx = -1; ny = 0; nz = 0; }
      if (hAt(c, x1 + .01, pz) < py && x1 - px < d) { d = x1 - px; nx = 1; ny = 0; nz = 0; }
      if (hAt(c, px, z0 - .01) < py && pz - z0 < d) { d = pz - z0; nx = 0; ny = 0; nz = -1; }
      if (hAt(c, px, z1 + .01) < py && z1 - pz < d) { d = z1 - pz; nx = 0; ny = 0; nz = 1; }
      if (d + r > best) { best = d + r; U3[0] = nx; U3[1] = ny; U3[2] = nz; } continue;
    }
    const dx = px - clamp(px, x0, x1), dy = py - Math.min(py, top), dz = pz - clamp(pz, z0, z1), d = Math.sqrt(dx * dx + dy * dy + dz * dz);
    if (d < reach && d > 1e-9 && r - d > best) { best = r - d; U3[0] = dx / d; U3[1] = dy / d; U3[2] = dz / d; }
  }
  return best;
}

function addContact(a, A, B, hA, hB, nx, ny, nz, cx, cy, cz, dep, hold) {
  const n = a.nc; if (n >= a.CMAX) return; a.nc++;
  a.CP[n] = -1; a.CA[n] = A; a.CB[n] = B; a.CHA[n] = hA; a.CHB[n] = hB; a.CD[n] = dep; a.CH[n] = hold; a.CAN[n] = 0; a.CA1[n] = 0; a.CA2[n] = 0;
  const o = 3 * n, P = a.p; a.CN[o] = nx; a.CN[o + 1] = ny; a.CN[o + 2] = nz;
  const rax = cx - P[3 * A], ray = cy - P[3 * A + 1], raz = cz - P[3 * A + 2]; a.CRA[o] = rax; a.CRA[o + 1] = ray; a.CRA[o + 2] = raz;
  let rbx = 0, rby = 0, rbz = 0; if (B >= 0) { rbx = cx - P[3 * B]; rby = cy - P[3 * B + 1]; rbz = cz - P[3 * B + 2]; } a.CRB[o] = rbx; a.CRB[o + 1] = rby; a.CRB[o + 2] = rbz;

  let t1x, t1y, t1z; if (Math.abs(ny) < .9) { t1x = nz; t1y = 0; t1z = -nx; } else { t1x = 0; t1y = -nz; t1z = ny; }
  const l = Math.sqrt(t1x * t1x + t1y * t1y + t1z * t1z); t1x /= l; t1y /= l; t1z /= l;
  const t2x = ny * t1z - nz * t1y, t2y = nz * t1x - nx * t1z, t2z = nx * t1y - ny * t1x;
  a.CT1[o] = t1x; a.CT1[o + 1] = t1y; a.CT1[o + 2] = t1z; a.CT2[o] = t2x; a.CT2[o + 1] = t2y; a.CT2[o + 2] = t2z;
  const ma = a.im[A % NB], mb = B >= 0 ? a.im[B % NB] : 0;
  a.CMN[n] = 1 / (ma + mb + angK(a, A, rax, ray, raz, nx, ny, nz) + (B >= 0 ? angK(a, B, rbx, rby, rbz, nx, ny, nz) : 0));
  a.CM1[n] = 1 / (ma + mb + angK(a, A, rax, ray, raz, t1x, t1y, t1z) + (B >= 0 ? angK(a, B, rbx, rby, rbz, t1x, t1y, t1z) : 0));
  a.CM2[n] = 1 / (ma + mb + angK(a, A, rax, ray, raz, t2x, t2y, t2z) + (B >= 0 ? angK(a, B, rbx, rby, rbz, t2x, t2y, t2z) : 0));
}

function groundContacts(a, k) {
  const e = a.walkers[k], c = a.course, n0 = a.nc;
  for (let i = 0; i < NP; i++) {
    e.touch[i] = 0; if (a.nc - n0 >= MAXCW) continue;
    const b = PB[i], g = k * NB + b, r = a.pr[i]; toWorld(a, g, a.pl[3 * i], a.pl[3 * i + 1], a.pl[3 * i + 2]);
    const px = T3[0], py = T3[1], pz = T3[2], grip = (i === HANDS[0] && e.grip[0] === 1) || (i === HANDS[1] && e.grip[1] === 1), reach = grip ? r + .04 : r + SPEC;
    const dep = groundBall(c, px, py, pz, r, reach);
    if (grip ? dep <= -.04 : dep <= -SPEC) continue;
    e.touch[i] = grip || dep > 0 ? 1 : 0;
    addContact(a, g, -1, PHURT[i], 0, U3[0], U3[1], U3[2], px - U3[0] * r, py - U3[1] * r, pz - U3[2] * r, dep, grip ? GRIP * DT * (a.grasp??1) : 0); if (a.nc > n0) a.CP[a.nc - 1] = k * NP + i;
  }
}

const SA = new Float64Array(3), SB = new Float64Array(3), SC = new Float64Array(3), SD = new Float64Array(3);
function collider(a, k, c, s, o) {
  const o7 = 7 * (k * NCOL + c), C = a.CS; s[0] = C[o7]; s[1] = C[o7 + 1]; s[2] = C[o7 + 2]; o[0] = C[o7 + 3]; o[1] = C[o7 + 4]; o[2] = C[o7 + 5]; return C[o7 + 6];
}
function colliders3(a) { for (let k = 0; k < a.K; k++) for (let c = 0; c < NCOL; c++) { const r = segOf(a, k, c, SA, SB), o7 = 7 * (k * NCOL + c), C = a.CS; C[o7] = SA[0]; C[o7 + 1] = SA[1]; C[o7 + 2] = SA[2]; C[o7 + 3] = SB[0]; C[o7 + 4] = SB[1]; C[o7 + 5] = SB[2]; C[o7 + 6] = r; } }
function segOf(a, k, c, s, o) {
  if (c === 12) { toWorld(a, k * NB, a.pl[3 * HEAD_P], a.pl[3 * HEAD_P + 1], 0); s[0] = o[0] = T3[0]; s[1] = o[1] = T3[1]; s[2] = o[2] = T3[2]; return a.pr[HEAD_P]; }
  const g = k * NB + c, R = a.RM, m = 9 * g, h = a.L[c] / 2, ax = BODY[c][3] ? 0 : 1;
  const dx = R[m + ax] * h, dy = R[m + 3 + ax] * h, dz = R[m + 6 + ax] * h, P = a.p;
  s[0] = P[3 * g] - dx; s[1] = P[3 * g + 1] - dy; s[2] = P[3 * g + 2] - dz; o[0] = P[3 * g] + dx; o[1] = P[3 * g + 1] + dy; o[2] = P[3 * g + 2] + dz; return a.R[c];
}

function pairContacts(a) {
  if (a.passing) return;
  const P = a.p;
  for (let k = 0; k < a.K; k++) for (let m = k + 1; m < a.K; m++) {
    const hk = 3 * (k * NB + 11), hm = 3 * (m * NB + 11), dx = P[hk] - P[hm], dy = P[hk + 1] - P[hm + 1], dz = P[hk + 2] - P[hm + 2];
    if (dx * dx + dy * dy + dz * dz > NEAR * NEAR) continue;
    for (let ci = 0; ci < NCOL; ci++) {
      const ra = collider(a, k, ci, SA, SB);
      for (let cj = 0; cj < NCOL; cj++) {
        const rb = collider(a, m, cj, SC, SD);

        const d1x = SB[0] - SA[0], d1y = SB[1] - SA[1], d1z = SB[2] - SA[2], d2x = SD[0] - SC[0], d2y = SD[1] - SC[1], d2z = SD[2] - SC[2], rx = SA[0] - SC[0], ry = SA[1] - SC[1], rz = SA[2] - SC[2];
        const A2 = d1x * d1x + d1y * d1y + d1z * d1z, E2 = d2x * d2x + d2y * d2y + d2z * d2z, F = d2x * rx + d2y * ry + d2z * rz;

        const mx = (SA[0] + SB[0] - SC[0] - SD[0]) / 2, my = (SA[1] + SB[1] - SC[1] - SD[1]) / 2, mz = (SA[2] + SB[2] - SC[2] - SD[2]) / 2, reachAB = (Math.sqrt(A2) + Math.sqrt(E2)) / 2 + ra + rb + SPEC;
        if (mx * mx + my * my + mz * mz > reachAB * reachAB) continue;
        let s = 0, t = 0;
        if (A2 < 1e-12 && E2 < 1e-12) { s = 0; t = 0; }
        else if (A2 < 1e-12) { s = 0; t = clamp(F / E2, 0, 1); }
        else { const C = d1x * rx + d1y * ry + d1z * rz;
          if (E2 < 1e-12) { t = 0; s = clamp(-C / A2, 0, 1); }
          else { const B = d1x * d2x + d1y * d2y + d1z * d2z, den = A2 * E2 - B * B; s = den > 1e-12 ? clamp((B * F - C * E2) / den, 0, 1) : 0; t = (B * s + F) / E2;
            if (t < 0) { t = 0; s = clamp(-C / A2, 0, 1); } else if (t > 1) { t = 1; s = clamp((B - C) / A2, 0, 1); } } }
        const pax = SA[0] + d1x * s, pay = SA[1] + d1y * s, paz = SA[2] + d1z * s, pbx = SC[0] + d2x * t, pby = SC[1] + d2y * t, pbz = SC[2] + d2z * t;
        let nx = pax - pbx, ny = pay - pby, nz = paz - pbz; const d = Math.sqrt(nx * nx + ny * ny + nz * nz);
        if (d >= ra + rb + SPEC) continue;
        if (d > 1e-9) { nx /= d; ny /= d; nz /= d; } else { nx = 0; ny = 1; nz = 0; }
        const dep = ra + rb - d, cx = (pax - nx * ra + pbx + nx * rb) / 2, cy = (pay - ny * ra + pby + ny * rb) / 2, cz = (paz - nz * ra + pbz + nz * rb) / 2;
        addContact(a, k * NB + (ci === 12 ? 0 : ci), m * NB + (cj === 12 ? 0 : cj), COLHURT[ci], COLHURT[cj], nx, ny, nz, cx, cy, cz, dep, 0);
      }
    }
  }
}

const KM = new Float64Array(9), SM = new Float64Array(9);
function jointPrep(a, k) {
  const e = a.walkers[k];
  for (let j = 0; j < NJ; j++) {
    const J = JOINT[j], gp = k * NB + J[0], gc = k * NB + J[1], kj = k * NJ + j, R = a.RM, mp = 9 * gp, mc = 9 * gc, ja = a.ja;
    const rax = R[mp] * ja[6 * j] + R[mp + 1] * ja[6 * j + 1] + R[mp + 2] * ja[6 * j + 2], ray = R[mp + 3] * ja[6 * j] + R[mp + 4] * ja[6 * j + 1] + R[mp + 5] * ja[6 * j + 2], raz = R[mp + 6] * ja[6 * j] + R[mp + 7] * ja[6 * j + 1] + R[mp + 8] * ja[6 * j + 2];
    const rbx = R[mc] * ja[6 * j + 3] + R[mc + 1] * ja[6 * j + 4] + R[mc + 2] * ja[6 * j + 5], rby = R[mc + 3] * ja[6 * j + 3] + R[mc + 4] * ja[6 * j + 4] + R[mc + 5] * ja[6 * j + 5], rbz = R[mc + 6] * ja[6 * j + 3] + R[mc + 7] * ja[6 * j + 4] + R[mc + 8] * ja[6 * j + 5];
    a.JRA[3 * kj] = rax; a.JRA[3 * kj + 1] = ray; a.JRA[3 * kj + 2] = raz; a.JRB[3 * kj] = rbx; a.JRB[3 * kj + 1] = rby; a.JRB[3 * kj + 2] = rbz;

    const mm = a.im[J[0]] + a.im[J[1]];
    for (let i = 0; i < 9; i++) KM[i] = i % 4 === 0 ? mm : 0;
    for (let side = 0; side < 2; side++) {
      const I = a.IW, m = side ? mc : mp, x = side ? rbx : rax, y = side ? rby : ray, z = side ? rbz : raz;

      SM[0] = 0; SM[1] = -z; SM[2] = y; SM[3] = z; SM[4] = 0; SM[5] = -x; SM[6] = -y; SM[7] = x; SM[8] = 0;
      for (let r = 0; r < 3; r++) for (let cc = 0; cc < 3; cc++) { let s = 0; for (let u = 0; u < 3; u++) for (let w = 0; w < 3; w++) s += SM[3 * u + r] * I[m + 3 * u + w] * SM[3 * w + cc]; KM[3 * r + cc] += s; }
    }
    const det = KM[0] * (KM[4] * KM[8] - KM[5] * KM[7]) - KM[1] * (KM[3] * KM[8] - KM[5] * KM[6]) + KM[2] * (KM[3] * KM[7] - KM[4] * KM[6]), id = 1 / det, o = 9 * kj, JK = a.JK;
    JK[o] = (KM[4] * KM[8] - KM[5] * KM[7]) * id; JK[o + 1] = (KM[2] * KM[7] - KM[1] * KM[8]) * id; JK[o + 2] = (KM[1] * KM[5] - KM[2] * KM[4]) * id;
    JK[o + 3] = (KM[5] * KM[6] - KM[3] * KM[8]) * id; JK[o + 4] = (KM[0] * KM[8] - KM[2] * KM[6]) * id; JK[o + 5] = (KM[2] * KM[3] - KM[0] * KM[5]) * id;
    JK[o + 6] = (KM[3] * KM[7] - KM[4] * KM[6]) * id; JK[o + 7] = (KM[1] * KM[6] - KM[0] * KM[7]) * id; JK[o + 8] = (KM[0] * KM[4] - KM[1] * KM[3]) * id;
    jointAngles(a, k, j);
    for (let x = 0; x < 3; x++) {
      const ex = a.JE[9 * kj + 3 * x], ey = a.JE[9 * kj + 3 * x + 1], ez = a.JE[9 * kj + 3 * x + 2];
      a.JM[3 * kj + x] = 1 / (nI(a, gp, ex, ey, ez) + nI(a, gc, ex, ey, ez)); a.LACC[3 * kj + x] = 0;
      const i = JAX[3 * j + x]; if (i < 0) continue;
      const ka = k * NAX + i, G0 = GRPJ[j]; a.MACC[ka] = 0;

      a.HILL[ka] = (STAM_MIN + (1 - STAM_MIN) * e.stam[G0]) * wear(e.strain[G0]) * (x === 0 ? flen(j, a.JANG[3 * kj]) : 1);
      a.WR[ka] = (a.w[3 * gc] - a.w[3 * gp]) * ex + (a.w[3 * gc + 1] - a.w[3 * gp + 1]) * ey + (a.w[3 * gc + 2] - a.w[3 * gp + 2]) * ez;
    }
  }
}

function jointAngles(a, k, j) {
  const J = JOINT[j], gp = k * NB + J[0], gc = k * NB + J[1], kj = k * NJ + j, R = a.RM, p = 9 * gp, c = 9 * gc;
  const M01 = R[p] * R[c + 1] + R[p + 3] * R[c + 4] + R[p + 6] * R[c + 7], M11 = R[p + 1] * R[c + 1] + R[p + 4] * R[c + 4] + R[p + 7] * R[c + 7];
  const M21 = R[p + 2] * R[c + 1] + R[p + 5] * R[c + 4] + R[p + 8] * R[c + 7], M20 = R[p + 2] * R[c] + R[p + 5] * R[c + 3] + R[p + 8] * R[c + 6], M22 = R[p + 2] * R[c + 2] + R[p + 5] * R[c + 5] + R[p + 8] * R[c + 8];
  const fa = Math.atan2(-M01, M11), fb = Math.asin(clamp(M21, -1, 1)), fc = Math.atan2(-M20, M22), ca = Math.cos(fa), sa = Math.sin(fa), E = a.JE, o = 9 * kj;
  a.JANG[3 * kj] = fa; a.JANG[3 * kj + 1] = fb; a.JANG[3 * kj + 2] = fc;
  E[o] = R[p + 2]; E[o + 1] = R[p + 5]; E[o + 2] = R[p + 8];
  E[o + 3] = R[p] * ca + R[p + 1] * sa; E[o + 4] = R[p + 3] * ca + R[p + 4] * sa; E[o + 5] = R[p + 6] * ca + R[p + 7] * sa;
  E[o + 6] = R[c + 1]; E[o + 7] = R[c + 4]; E[o + 8] = R[c + 7];
}

function solveJoint(a, k, j) {
  const J = JOINT[j], gp = k * NB + J[0], gc = k * NB + J[1], kj = k * NJ + j, W = a.w, V = a.v, E = a.JE;
  for (let x = 0; x < 3; x++) {
    const o = 9 * kj + 3 * x, ex = E[o], ey = E[o + 1], ez = E[o + 2], km = a.JM[3 * kj + x], ang = a.JANG[3 * kj + x], i = JAX[3 * j + x];
    let vr = (W[3 * gc] - W[3 * gp]) * ex + (W[3 * gc + 1] - W[3 * gp + 1]) * ey + (W[3 * gc + 2] - W[3 * gp + 2]) * ez, l;
    if (i >= 0) {
      const ka = k * NAX + i, vdes = clamp(18 * (AXSG[i] * a.TGT[ka] - ang), -14, 14), cap = a.tq[i] * DT * a.HILL[ka];
      l = km * (vdes - vr); const was = a.MACC[ka]; a.MACC[ka] = clamp(was + l, -cap, cap); l = a.MACC[ka] - was;
      angImp(a, gp, gc, l, ex, ey, ez);
      vr += l / km;

      const lo = AXLO[i], hi = AXHI[i], la = 3 * kj + x;
      if (ang < lo) { l = km * (.2 / DT * (lo - ang) - vr); const w0 = a.LACC[la]; a.LACC[la] = Math.max(w0 + l, 0); angImp(a, gp, gc, a.LACC[la] - w0, ex, ey, ez); }
      else if (ang > hi) { l = km * (.2 / DT * (hi - ang) - vr); const w0 = a.LACC[la]; a.LACC[la] = Math.min(w0 + l, 0); angImp(a, gp, gc, a.LACC[la] - w0, ex, ey, ez); }
    } else { l = km * (.2 / DT * (0 - ang) - vr); angImp(a, gp, gc, l, ex, ey, ez); }
  }
}

const PIN_B = .3, PIN_SLOP = .01;
function solvePin(a, k, j) {
  const J = JOINT[j], gp = k * NB + J[0], gc = k * NB + J[1], kj = k * NJ + j, W = a.w, V = a.v;
  const rax = a.JRA[3 * kj], ray = a.JRA[3 * kj + 1], raz = a.JRA[3 * kj + 2], rbx = a.JRB[3 * kj], rby = a.JRB[3 * kj + 1], rbz = a.JRB[3 * kj + 2], P = a.p;
  const dvx = V[3 * gc] + W[3 * gc + 1] * rbz - W[3 * gc + 2] * rby - V[3 * gp] - (W[3 * gp + 1] * raz - W[3 * gp + 2] * ray);
  const dvy = V[3 * gc + 1] + W[3 * gc + 2] * rbx - W[3 * gc] * rbz - V[3 * gp + 1] - (W[3 * gp + 2] * rax - W[3 * gp] * raz);
  const dvz = V[3 * gc + 2] + W[3 * gc] * rby - W[3 * gc + 1] * rbx - V[3 * gp + 2] - (W[3 * gp] * ray - W[3 * gp + 1] * rax);
  const bx = -PIN_B / DT * (P[3 * gc] + rbx - P[3 * gp] - rax) - dvx, by = -PIN_B / DT * (P[3 * gc + 1] + rby - P[3 * gp + 1] - ray) - dvy, bz = -PIN_B / DT * (P[3 * gc + 2] + rbz - P[3 * gp + 2] - raz) - dvz;
  const K = a.JK, o = 9 * kj, px = K[o] * bx + K[o + 1] * by + K[o + 2] * bz, py = K[o + 3] * bx + K[o + 4] * by + K[o + 5] * bz, pz = K[o + 6] * bx + K[o + 7] * by + K[o + 8] * bz;
  push(a, gp, -1, px, py, pz, rax, ray, raz); push(a, gc, 1, px, py, pz, rbx, rby, rbz);
}
function angImp(a, gp, gc, l, ex, ey, ez) {
  const I = a.IW, W = a.w, mp = 9 * gp, mc = 9 * gc, tx = l * ex, ty = l * ey, tz = l * ez;
  W[3 * gp] -= I[mp] * tx + I[mp + 1] * ty + I[mp + 2] * tz; W[3 * gp + 1] -= I[mp + 3] * tx + I[mp + 4] * ty + I[mp + 5] * tz; W[3 * gp + 2] -= I[mp + 6] * tx + I[mp + 7] * ty + I[mp + 8] * tz;
  W[3 * gc] += I[mc] * tx + I[mc + 1] * ty + I[mc + 2] * tz; W[3 * gc + 1] += I[mc + 3] * tx + I[mc + 4] * ty + I[mc + 5] * tz; W[3 * gc + 2] += I[mc + 6] * tx + I[mc + 7] * ty + I[mc + 8] * tz;
}

function relV(a, n, dx, dy, dz) {
  const A = a.CA[n], B = a.CB[n], o = 3 * n, V = a.v, W = a.w, rx = a.CRA[o], ry = a.CRA[o + 1], rz = a.CRA[o + 2];
  let vx = V[3 * A] + W[3 * A + 1] * rz - W[3 * A + 2] * ry, vy = V[3 * A + 1] + W[3 * A + 2] * rx - W[3 * A] * rz, vz = V[3 * A + 2] + W[3 * A] * ry - W[3 * A + 1] * rx;
  if (B >= 0) { const sx = a.CRB[o], sy = a.CRB[o + 1], sz = a.CRB[o + 2]; vx -= V[3 * B] + W[3 * B + 1] * sz - W[3 * B + 2] * sy; vy -= V[3 * B + 1] + W[3 * B + 2] * sx - W[3 * B] * sz; vz -= V[3 * B + 2] + W[3 * B] * sy - W[3 * B + 1] * sx; }
  return vx * dx + vy * dy + vz * dz;
}
function contactImp(a, n, l, dx, dy, dz) {
  const A = a.CA[n], B = a.CB[n], o = 3 * n;
  push(a, A, 1, l * dx, l * dy, l * dz, a.CRA[o], a.CRA[o + 1], a.CRA[o + 2]);
  if (B >= 0) push(a, B, -1, l * dx, l * dy, l * dz, a.CRB[o], a.CRB[o + 1], a.CRB[o + 2]);
}
function solveContact(a, n) {
  const o = 3 * n, nx = a.CN[o], ny = a.CN[o + 1], nz = a.CN[o + 2], dep = a.CD[n], hold = a.CH[n];

  const pr = a.CB[n] >= 0, bias = dep > 0 ? Math.min((pr ? PAIR_B : .5) / DT * Math.max(dep - .002, 0), pr ? PAIR_V : 8) : dep / DT;
  let l = a.CMN[n] * (bias - relV(a, n, nx, ny, nz)); const was = a.CAN[n]; a.CAN[n] = Math.max(was + l, -hold); l = a.CAN[n] - was; contactImp(a, n, l, nx, ny, nz);

  const t1x = a.CT1[o], t1y = a.CT1[o + 1], t1z = a.CT1[o + 2], t2x = a.CT2[o], t2y = a.CT2[o + 1], t2z = a.CT2[o + 2];
  const f1 = -a.CM1[n] * relV(a, n, t1x, t1y, t1z), f2 = -a.CM2[n] * relV(a, n, t2x, t2y, t2z), w1 = a.CA1[n], w2 = a.CA2[n], cap = (pr ? MU : (a.traction??MU)) * Math.abs(a.CAN[n]) + hold;
  let n1 = w1 + f1, n2 = w2 + f2; const m = Math.sqrt(n1 * n1 + n2 * n2); if (m > cap) { n1 *= cap / m; n2 *= cap / m; }
  a.CA1[n] = n1; a.CA2[n] = n2; contactImp(a, n, n1 - w1, t1x, t1y, t1z); contactImp(a, n, n2 - w2, t2x, t2y, t2z);
}

const upC = (a, g) => { const m = 9 * g, R = a.RM, U = a.gu; return R[m + 1] * U[0] + R[m + 4] * U[1] + R[m + 7] * U[2]; };
function substep(a) {
  const N = a.K * NB, V = a.v, W = a.w;
  const gx = GRAV * DT * a.gu[0], gy = GRAV * DT * a.gu[1], gz = GRAV * DT * a.gu[2];
  for (let g = 0; g < N; g++) { V[3 * g] += gx; V[3 * g + 1] += gy; V[3 * g + 2] += gz; W[3 * g] *= .998; W[3 * g + 1] *= .998; W[3 * g + 2] *= .998; quatMat(a, g); }
  for (let k = 0; k < a.K; k++) { const e = a.walkers[k]; if (e.tugT > 0) { const g = k * NB + e.tugB, im = a.im[e.tugB] * DT; V[3 * g] += e.tugX * im; V[3 * g + 1] += e.tugY * im; V[3 * g + 2] += e.tugZ * im; } }
  a.nc = 0;
  for (let k = 0; k < a.K; k++) { jointPrep(a, k); groundContacts(a, k); }
  if (a.K > 1) { colliders3(a); pairContacts(a); }
  if (a.exact) exactSolve(a);
  else for (let it = 0; it < ITER; it++) {
    for (let k = 0; k < a.K; k++) for (let j = 0; j < NJ; j++) { solveJoint(a, k, j); solvePin(a, k, j); }
    for (let n = 0; n < a.nc; n++) solveContact(a, n);

    for (let k = 0; k < a.K; k++) for (let n = NJ - 1; n >= 0; n--) solvePin(a, k, JORD[n]);
  }

  for (let n = 0; n < a.nc; n++) {
    const an = a.CAN[n];
    for (let s = 0; s < 2; s++) {
      const h = s ? a.CHB[n] : a.CHA[n], g = s ? a.CB[n] : a.CA[n]; if (g < 0 || h === 0) continue;
      const e = a.walkers[(g / NB) | 0];
      if (h === 3) {
        if ((s ? a.CA[n] : a.CB[n]) < 0) { if (an > 0 || a.CD[n] > 0) e.hurt = HURT_MAX + 1; }
        else { const ov = an - HURT_TORSO * a.M[g % NB] / BODY[g % NB][0]; if (ov > 0) e.hurt += ov; }
        continue; }
      if (e.lie && e.t === 0) continue;
      const over = an - (h === 1 ? HURT_TORSO : HURT_KNEE) * a.M[g % NB] / BODY[g % NB][0];
      if (over > 0) e.hurt += h === 1 ? over : .5 * over;
    }
  }

  for (let k = 0; k < a.K; k++) {
    const e = a.walkers[k], D = a.DRAW; D.fill(0);
    for (let i = 0; i < NAX; i++) { const ka = k * NAX + i, u = a.MACC[ka] / (a.tq[i] * DT), u2 = u * u, j = AXIS[i][0]; e.eff += u2; if (j < 6) e.legE[j < 3 ? 0 : 1] += u2; D[GRPJ[j]] += DRAW_HOLD * u2 + DRAW_POW * Math.abs(u * a.WR[ka]) / WMAX; }
    for (let s = 0; s < 2; s++) { const ua = k * NB + 7 + 2 * s, lift = .5 - .5 * upC(a, ua); D[2 + s] += ARM_D * GN[2 + s] * lift * lift; }

    for(let f=0;f<2;f++) D[f]+=GN[f]*soleDraw(e.tipT[f],e.touch[HEELS[f]]|e.touch[HEELS[f]+1],e.touch[TOES[f]]|e.touch[TOES[f]+1]);
    e.hop[0]+=(D[0]+D[1])/(3*SUB);
    for (let g = 0; g < NG; g++) { const d = D[g] / GN[g]; e.sensedDraw[g]=d; e.stam[g] = clamp(e.stam[g] + DT * (d > AERO ? AERO - d : (1 - e.stam[g]) / STAM_TAU), 0, 1); e.strain[g] += DT * (STRAIN_K * d - e.strain[g] / STRAIN_TAU); }
  }

  if (a.exact) { exactMove(a); return; }
  const P = a.p, Q = a.q;
  for (let g = 0; g < N; g++) {
    P[3 * g] += V[3 * g] * DT; P[3 * g + 1] += V[3 * g + 1] * DT; P[3 * g + 2] += V[3 * g + 2] * DT;
    const wx = W[3 * g], wy = W[3 * g + 1], wz = W[3 * g + 2], o = 4 * g, x = Q[o], y = Q[o + 1], z = Q[o + 2], w = Q[o + 3], h = .5 * DT;
    const nx = x + h * (wx * w + wy * z - wz * y), ny = y + h * (wy * w + wz * x - wx * z), nz = z + h * (wz * w + wx * y - wy * x), nw = w - h * (wx * x + wy * y + wz * z), l = 1 / Math.sqrt(nx * nx + ny * ny + nz * nz + nw * nw);
    Q[o] = nx * l; Q[o + 1] = ny * l; Q[o + 2] = nz * l; Q[o + 3] = nw * l;
  }

  for (let g = 0; g < N; g++) quatMat(a, g);
  for (let k = 0; k < a.K; k++) for (let n = 0; n < NJ; n++) {
    const j = JORD[n], gp = k * NB + JOINT[j][0], gc = k * NB + JOINT[j][1];
    toWorld(a, gp, a.ja[6 * j], a.ja[6 * j + 1], a.ja[6 * j + 2]); const ax = T3[0], ay = T3[1], az = T3[2];
    toWorld(a, gc, a.ja[6 * j + 3], a.ja[6 * j + 4], a.ja[6 * j + 5]);
    const ex = ax - T3[0], ey = ay - T3[1], ez = az - T3[2], d = Math.sqrt(ex * ex + ey * ey + ez * ez);
    if (d > PIN_SLOP) { const f = (d - PIN_SLOP) / d; P[3 * gc] += ex * f; P[3 * gc + 1] += ey * f; P[3 * gc + 2] += ez * f; }
  }
}

const QP = new Float64Array(4);
function qmulInto(Q, o, ax, ay, az, aw, bx, by, bz, bw) { Q[o] = aw * bx + ax * bw + ay * bz - az * by; Q[o + 1] = aw * by - ax * bz + ay * bw + az * bx; Q[o + 2] = aw * bz + ax * by - ay * bx + az * bw; Q[o + 3] = aw * bw - ax * bx - ay * by - az * bz; }
function eulerQ(fa, fb, fc) {
  const cz = Math.cos(fa / 2), sz = Math.sin(fa / 2), cx = Math.cos(fb / 2), sx = Math.sin(fb / 2), cy = Math.cos(fc / 2), sy = Math.sin(fc / 2);
  qmulInto(QP, 0, 0, 0, sz, cz, sx, 0, 0, cx); const x = QP[0], y = QP[1], z = QP[2], w = QP[3]; qmulInto(QP, 0, x, y, z, w, 0, sy, 0, cy);
}
const CHAIN = [[10], [0], [0, 1], [0, 1, 2], [3], [3, 4], [3, 4, 5], [10, 6], [10, 6, 7], [10, 8], [10, 8, 9], []];
export const GROUND = { k: 1e6, c: 6e3 };
const LIMIT_KP = 4000;
const DOF = 6 + NAX, AXES = Array.from({ length: NJ }, (_, j) => AXIS.map((X, i) => (X[0] === j ? i : -1)).filter((i) => i >= 0));
const REACHES = CHAIN.map((c) => [0, 1, 2, 3, 4, 5].concat(c.flatMap((j) => AXES[j].map((i) => 6 + i))));
function plantTree(a, k) {
  const P = a.p, Q = a.q, b0 = k * NB, order = [10, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
  for (const j of order) {
    const J = JOINT[j], up = j === 10, gp = b0 + J[0], gc = b0 + J[1], o3 = 3 * (k * NJ + j), i0 = JAX[3 * j], i1 = JAX[3 * j + 1], i2 = JAX[3 * j + 2];
    eulerQ(i0 >= 0 ? a.JANG[o3] : 0, i1 >= 0 ? a.JANG[o3 + 1] : 0, i2 >= 0 ? a.JANG[o3 + 2] : 0);
    const s = 4 * (up ? gc : gp), f = up ? -1 : 1, to = up ? gp : gc, from = up ? gc : gp, ja = 6 * j + (up ? 3 : 0), jb = 6 * j + (up ? 0 : 3);
    qmulInto(Q, 4 * to, Q[s], Q[s + 1], Q[s + 2], Q[s + 3], f * QP[0], f * QP[1], f * QP[2], QP[3]); quatMat(a, to);
    toWorld(a, from, a.ja[ja], a.ja[ja + 1], a.ja[ja + 2]); const x = T3[0], y = T3[1], z = T3[2];
    P[3 * to] = 0; P[3 * to + 1] = 0; P[3 * to + 2] = 0; toWorld(a, to, a.ja[jb], a.ja[jb + 1], a.ja[jb + 2]); P[3 * to] = x - T3[0]; P[3 * to + 1] = y - T3[1]; P[3 * to + 2] = z - T3[2];
  }
}
function makeExact(K) {
  return { J: new Float64Array(K * NB * 6 * DOF), M: new Float64Array(K * DOF * DOF), P: new Float64Array(K * DOF), u: new Float64Array(K * DOF), want: new Float64Array(K * NAX), cap: new Float64Array(K * NAX), mode: new Int8Array(K * NAX), drag: new Float64Array(K * NAX), FELT: new Float64Array(K * NP * 3), rows: [] };
}
function treeJacobian(a, X, k) {
  const R = a.RM, P = a.p, root = k * NB + 11, b0 = k * NB;
  for (let b = 0; b < NB; b++) {
    const o = (b0 + b) * 6 * DOF, J = X.J, g = 3 * (b0 + b), rx = P[g] - P[3 * root], ry = P[g + 1] - P[3 * root + 1], rz = P[g + 2] - P[3 * root + 2];
    for (const c of REACHES[b]) for (let r = 0; r < 6; r++) J[o + r * DOF + c] = 0;
    J[o] = 1; J[o + DOF + 1] = 1; J[o + 2 * DOF + 2] = 1; J[o + 3 * DOF + 3] = 1; J[o + 4 * DOF + 4] = 1; J[o + 5 * DOF + 5] = 1;
    J[o + 4] = rz; J[o + 5] = -ry; J[o + DOF + 3] = -rz; J[o + DOF + 5] = rx; J[o + 2 * DOF + 3] = ry; J[o + 2 * DOF + 4] = -rx;
    for (const j of CHAIN[b]) {
      const s = j === 10 ? -1 : 1, kj = k * NJ + j, gp = 3 * (b0 + JOINT[j][0]), dx = P[g] - P[gp] - a.JRA[3 * kj], dy = P[g + 1] - P[gp + 1] - a.JRA[3 * kj + 1], dz = P[g + 2] - P[gp + 2] - a.JRA[3 * kj + 2];
      for (const i of AXES[j]) { const e = 9 * kj + 3 * AXIS[i][1], ex = s * a.JE[e], ey = s * a.JE[e + 1], ez = s * a.JE[e + 2], c = o + 6 + i;
        J[c] = ey * dz - ez * dy; J[c + DOF] = ez * dx - ex * dz; J[c + 2 * DOF] = ex * dy - ey * dx; J[c + 3 * DOF] = ex; J[c + 4 * DOF] = ey; J[c + 5 * DOF] = ez; }
    }
  }
}
const IB = new Float64Array(9), MJ = new Float64Array(6 * DOF);
function treeMass(a, X, k) {
  const m0 = k * DOF * DOF, p0 = k * DOF, M = X.M, J = X.J, R = a.RM; M.fill(0, m0, m0 + DOF * DOF); X.P.fill(0, p0, p0 + DOF);
  for (let b = 0; b < NB; b++) {
    const g = k * NB + b, o = g * 6 * DOF, r = 9 * g, m = a.M[b], cols = REACHES[b], i0 = 1 / a.iI[3 * b], i1 = 1 / a.iI[3 * b + 1], i2 = 1 / a.iI[3 * b + 2];
    for (let x = 0; x < 3; x++) for (let y = 0; y < 3; y++) IB[3 * x + y] = R[r + 3 * x] * i0 * R[r + 3 * y] + R[r + 3 * x + 1] * i1 * R[r + 3 * y + 1] + R[r + 3 * x + 2] * i2 * R[r + 3 * y + 2];
    for (const c of cols) { const j = o + c; for (let x = 0; x < 3; x++) { MJ[x * DOF + c] = m * J[j + x * DOF]; MJ[(x + 3) * DOF + c] = IB[3 * x] * J[j + 3 * DOF] + IB[3 * x + 1] * J[j + 4 * DOF] + IB[3 * x + 2] * J[j + 5 * DOF]; } }
    for (const c of cols) { let s = 0; for (let x = 0; x < 3; x++) s += MJ[x * DOF + c] * a.v[3 * g + x] + MJ[(x + 3) * DOF + c] * a.w[3 * g + x]; X.P[p0 + c] += s; for (const d of cols) { if (d < c) continue; let t = 0; for (let x = 0; x < 6; x++) t += J[o + x * DOF + c] * MJ[x * DOF + d]; M[m0 + c * DOF + d] += t; if (d !== c) M[m0 + d * DOF + c] += t; } }
  }
}
function factor(A, n) { for (let i = 0; i < n; i++) for (let j = 0; j <= i; j++) { let s = A[i * DOF + j]; for (let q = 0; q < j; q++) s -= A[i * DOF + q] * A[j * DOF + q]; A[i * DOF + j] = i === j ? Math.sqrt(Math.max(s, 1e-9)) : s / A[j * DOF + j]; } }
const EL = Array.from({ length: K_ARENA }, () => new Float64Array(DOF * DOF)), EY = Array.from({ length: K_ARENA }, () => new Float64Array(DOF)), EU = Array.from({ length: K_ARENA }, () => new Int32Array(DOF)), EN = new Int32Array(K_ARENA);
let CAPR = 0, JA, JB, ZA, ZB, KA, KB, V0, LAM, GRAM, INV, RN, RB, RS, RM_, RH;
function roomFor(n) { if (n * 3 <= CAPR) return; CAPR = Math.max(96, n * 3 * 2); JA = new Float64Array(CAPR * DOF); JB = new Float64Array(CAPR * DOF); ZA = new Float64Array(CAPR * DOF); ZB = new Float64Array(CAPR * DOF); KA = new Int32Array(CAPR); KB = new Int32Array(CAPR); V0 = new Float64Array(CAPR); LAM = new Float64Array(CAPR); GRAM = new Float64Array(CAPR * CAPR); INV = new Float64Array(CAPR); RN = new Int32Array(CAPR); RB = new Float64Array(CAPR); RS = new Float64Array(CAPR); RM_ = new Float64Array(CAPR); RH = new Float64Array(CAPR); }
function rowJ(X, out, at, g, dir, n, src) {
  const d = 3 * n, nx = dir[d], ny = dir[d + 1], nz = dir[d + 2], x = src[d], y = src[d + 1], z = src[d + 2], tx = y * nz - z * ny, ty = z * nx - x * nz, tz = x * ny - y * nx, J = X.J, q = g * 6 * DOF, cols = REACHES[g % NB]; out.fill(0, at, at + DOF);
  for (let i = 0; i < cols.length; i++) { const c = cols[i], o = q + c; out[at + c] = J[o] * nx + J[o + DOF] * ny + J[o + 2 * DOF] * nz + J[o + 3 * DOF] * tx + J[o + 4 * DOF] * ty + J[o + 5 * DOF] * tz; }
}
function halfSolve(L, U, n, J, j, Z, z) { for (let i = 0; i < n; i++) { let s = J[j + U[i]]; const o = i * DOF; for (let q = 0; q < i; q++) s -= L[o + q] * Z[z + q]; Z[z + i] = s / L[o + i]; } }
function exactSolve(a) {
  const X = a.X || (a.X = makeExact(a.K)), K = a.K, u = X.u, M = X.M, P = X.P;
  for (let k = 0; k < K; k++) {
    treeJacobian(a, X, k); treeMass(a, X, k); const e = a.walkers[k];
    for (let i = 0; i < NAX; i++) { const ka = k * NAX + i, ang = a.JANG[3 * (k * NJ + AXIS[i][0]) + AXIS[i][1]], out = ang < AXLO[i] ? AXLO[i] - ang : ang > AXHI[i] ? AXHI[i] - ang : 0; X.mode[ka] = 0;
      X.want[ka] = out ? clamp(.2 / DT * out, -14, 14) : e.paced ? clamp((AXSG[i] * e.pace[a.beat * NAX + i] - ang) / DT, -14, 14) : clamp(18 * (AXSG[i] * a.TGT[ka] - ang), -14, 14); X.cap[ka] = out ? 1e9 : a.tq[i] * DT * a.HILL[ka]; }
  }
  roomFor(a.nc); let m = 0; const dirs = [a.CN, a.CT1, a.CT2], held = [a.CAN, a.CA1, a.CA2], stiff = DT * GROUND.k;
  for (let n = 0; n < a.nc; n++) {
    const A = a.CA[n], B = a.CB[n], id = a.CP[n], dep = a.CD[n], d = 3 * n; a.CAN[n] = a.CA1[n] = a.CA2[n] = 0;
    if (dep < 0) { const g = 3 * A, x = a.CRA[d], y = a.CRA[d + 1], z = a.CRA[d + 2], fall = -(a.CN[d] * (a.v[g] + a.w[g + 1] * z - a.w[g + 2] * y) + a.CN[d + 1] * (a.v[g + 1] + a.w[g + 2] * x - a.w[g] * z) + a.CN[d + 2] * (a.v[g + 2] + a.w[g] * y - a.w[g + 1] * x)); if (B < 0 && -dep > .008 + 2 * DT * Math.max(0, fall)) continue; }
    for (let o = 0; o < 3; o++) { const r = m + o; KA[r] = (A / NB) | 0; rowJ(X, JA, r * DOF, A, dirs[o], n, a.CRA); if (B >= 0) { KB[r] = (B / NB) | 0; rowJ(X, JB, r * DOF, B, dirs[o], n, a.CRB); } else KB[r] = -1; LAM[r] = id >= 0 ? X.FELT[3 * id + o] : 0; }
    RN[m] = n; RM_[m] = B >= 0 ? MU : (a.traction ?? MU); RH[m] = a.CH[n]; RS[m] = B >= 0 ? 0 : 1 / (DT * (stiff + GROUND.c));
    RB[m] = dep > 0 ? (B >= 0 ? Math.min(PAIR_B / DT * Math.max(dep - .002, 0), PAIR_V) : Math.min(stiff / (stiff + GROUND.c) * dep / DT, 2)) : dep / DT; m += 3;
  }
  for (let k = 0; k < K; k++) { const e = a.walkers[k]; if (!e.pilot) continue; const own = [];
    for (let r = 0; r < m; r += 3) if (KA[r] === k && KB[r] < 0) { const n = RN[r]; own.push({ body: a.CA[n] % NB, gap: a.CD[n], mu: RM_[r], id: a.CP[n], J: [JA.subarray(r * DOF, (r + 1) * DOF), JA.subarray((r + 1) * DOF, (r + 2) * DOF), JA.subarray((r + 2) * DOF, (r + 3) * DOF)] }); }
    const push = e.pilot({ M, P, u, m0: k * DOF * DOF, p0: k * DOF, beat: a.beat, rows: own });
    for (let i = 0; i < NAX; i++) { const ka = k * NAX + i, ang = a.JANG[3 * (k * NJ + AXIS[i][0]) + AXIS[i][1]]; if (ang < AXLO[i] || ang > AXHI[i]) continue; X.mode[ka] = 2; X.want[ka] = clamp(push[i], -X.cap[ka], X.cap[ka]); }
  }
  for (let k = 0; k < K; k++) { const s = a.walkers[k].springs; if (!s) continue;
    for (let i = 0; i < NAX; i++) { const ka = k * NAX + i, d = 6 + i, ang = a.JANG[3 * (k * NJ + AXIS[i][0]) + AXIS[i][1]]; const stop = ang < AXLO[i] ? AXLO[i] : ang > AXHI[i] ? AXHI[i] : null, kp = stop === null ? s.kp[i] : LIMIT_KP, drag = DT * (s.kd[i] + DT * kp), pull = DT * kp * ((stop ?? AXSG[i] * s.goal[i]) - ang); X.mode[ka] = 3; X.want[ka] = pull; X.drag[ka] = drag; M[k * DOF * DOF + d * DOF + d] += drag; } }
  for (let round = 0; round < 8; round++) {
    for (let k = 0; k < K; k++) {
      const U = EU[k], L = EL[k], y = EY[k], m0 = k * DOF * DOF, p0 = k * DOF; let n = 6; for (let i = 0; i < 6; i++) U[i] = i; for (let i = 0; i < NAX; i++) if (X.mode[k * NAX + i]) U[n++] = 6 + i; else u[p0 + 6 + i] = X.want[k * NAX + i]; EN[k] = n;
      for (let r = 0; r < n; r++) { const c0 = U[r], row = m0 + c0 * DOF; let s = P[p0 + c0]; if (c0 >= 6) { const ka = k * NAX + c0 - 6; s += X.mode[ka] >= 2 ? X.want[ka] : X.mode[ka] * X.cap[ka]; } if (n < DOF) for (let i = 0; i < NAX; i++) if (!X.mode[k * NAX + i]) s -= M[row + 6 + i] * u[p0 + 6 + i]; y[r] = s; for (let c = 0; c <= r; c++) L[r * DOF + c] = M[row + U[c]]; }
      factor(L, n); for (let i = 0; i < n; i++) { let s = y[i]; for (let q = 0; q < i; q++) s -= L[i * DOF + q] * y[q]; y[i] = s / L[i * DOF + i]; }
    }
    for (let r = 0; r < m; r++) {
      const k = KA[r], b = KB[r], U = EU[k], n = EN[k], j = r * DOF; halfSolve(EL[k], U, n, JA, j, ZA, j); let v = 0; for (let i = 0; i < n; i++) v += ZA[j + i] * EY[k][i]; if (n < DOF) for (let i = 0; i < NAX; i++) if (!X.mode[k * NAX + i]) v += JA[j + 6 + i] * u[k * DOF + 6 + i];
      if (b >= 0) { const W = EU[b], w = EN[b]; halfSolve(EL[b], W, w, JB, j, ZB, j); for (let i = 0; i < w; i++) v -= ZB[j + i] * EY[b][i]; if (w < DOF) for (let i = 0; i < NAX; i++) if (!X.mode[b * NAX + i]) v -= JB[j + 6 + i] * u[b * DOF + 6 + i]; }
      V0[r] = v;
      for (let q = 0; q <= r; q++) { const o = q * DOF; let s = 0; if (KA[q] === k) for (let i = 0; i < n; i++) s += ZA[j + i] * ZA[o + i]; if (KB[q] === k) for (let i = 0; i < n; i++) s -= ZA[j + i] * ZB[o + i]; if (b >= 0) { const w = EN[b]; if (KA[q] === b) for (let i = 0; i < w; i++) s -= ZB[j + i] * ZA[o + i]; if (KB[q] === b) for (let i = 0; i < w; i++) s += ZB[j + i] * ZB[o + i]; } GRAM[r * CAPR + q] = GRAM[q * CAPR + r] = s; }
      INV[r] = 1 / (GRAM[r * CAPR + r] + 1e-9);
    }
    const flow = (r) => { let s = V0[r]; const o = r * CAPR; for (let q = 0; q < m; q++) s += GRAM[o + q] * LAM[q]; return s; };
    for (let it = 0; it < 50; it++) { let moved = 0;
      for (let r = 0; r < m; r += 3) { const was = LAM[r], now = Math.max(-RH[r], was + (RB[r] - flow(r) - RS[r] * was) / (1 / INV[r] + RS[r])); LAM[r] = now; moved = Math.max(moved, Math.abs(now - was));
        const w1 = LAM[r + 1], w2 = LAM[r + 2], cap = RM_[r] * Math.abs(now) + RH[r]; let n1 = w1 - flow(r + 1) * INV[r + 1], n2 = w2 - flow(r + 2) * INV[r + 2]; const l = Math.sqrt(n1 * n1 + n2 * n2); if (l > cap) { n1 *= cap / l; n2 *= cap / l; } LAM[r + 1] = n1; LAM[r + 2] = n2; moved = Math.max(moved, Math.abs(n1 - w1), Math.abs(n2 - w2)); }
      if (moved < 2e-4) break; }
    for (let k = 0; k < K; k++) { const n = EN[k], L = EL[k], y = EY[k], U = EU[k]; for (let r = 0; r < m; r++) { const l = LAM[r]; if (!l) continue; const o = r * DOF; if (KA[r] === k) for (let i = 0; i < n; i++) y[i] += l * ZA[o + i]; if (KB[r] === k) for (let i = 0; i < n; i++) y[i] -= l * ZB[o + i]; }
      for (let i = n - 1; i >= 0; i--) { let s = y[i]; for (let q = i + 1; q < n; q++) s -= L[q * DOF + i] * y[q]; y[i] = s / L[i * DOF + i]; u[k * DOF + U[i]] = y[i]; } }
    let changed = false;
    for (let k = 0; k < K; k++) { const m0 = k * DOF * DOF, p0 = k * DOF;
      for (let i = 0; i < NAX; i++) { const ka = k * NAX + i;
        if (X.mode[ka] === 3) { const t = X.want[ka] - X.drag[ka] * u[p0 + 6 + i]; a.MACC[ka] = t; if (Math.abs(t) > X.cap[ka] * 1.0001) { M[m0 + (6 + i) * DOF + 6 + i] -= X.drag[ka]; X.mode[ka] = 2; X.want[ka] = Math.sign(t) * X.cap[ka]; changed = true; } continue; }
        if (X.mode[ka] === 2) { a.MACC[ka] = X.want[ka]; continue; }
        if (X.mode[ka]) { a.MACC[ka] = X.mode[ka] * X.cap[ka]; if (X.mode[ka] * (u[p0 + 6 + i] - X.want[ka]) > 1e-6) { X.mode[ka] = 0; changed = true; } continue; }
        let t = -P[p0 + 6 + i]; const row = m0 + (6 + i) * DOF; for (let c = 0; c < DOF; c++) t += M[row + c] * u[p0 + c];
        for (let r = 0; r < m; r++) { if (KA[r] === k) t -= LAM[r] * JA[r * DOF + 6 + i]; if (KB[r] === k) t += LAM[r] * JB[r * DOF + 6 + i]; }
        a.MACC[ka] = t; if (Math.abs(t) > X.cap[ka] * 1.0001) { X.mode[ka] = Math.sign(t); changed = true; } } }
    if (!changed) break;
  }
  X.FELT.fill(0); for (let r = 0; r < m; r += 3) { const n = RN[r], id = a.CP[n]; for (let o = 0; o < 3; o++) { held[o][n] = LAM[r + o]; if (id >= 0) X.FELT[3 * id + o] = LAM[r + o]; } }
  for (let k = 0; k < K; k++) for (let b = 0; b < NB; b++) { const g = k * NB + b, o = g * 6 * DOF, cols = REACHES[b]; for (let x = 0; x < 3; x++) { let v = 0, w = 0; for (let i = 0; i < cols.length; i++) { const c = cols[i]; v += X.J[o + x * DOF + c] * u[k * DOF + c]; w += X.J[o + (x + 3) * DOF + c] * u[k * DOF + c]; } a.v[3 * g + x] = v; a.w[3 * g + x] = w; } }
}
export const BODYPLAN = { NB, NJ, NAX, NP, DT, SUB, BODY, JOINT, AXIS, POINT, JAX: Array.from(JAX), AXSG: Array.from(AXSG), AXLO: Array.from(AXLO), AXHI: Array.from(AXHI), GRPJ, GN, FL_O, FL_W, FL_MIN, REACHES, GROUND, WEAR_AT, WEAR_SPAN, WEAR_MIN, STAM_MIN, STAM_TAU, STRAIN_TAU, STRAIN_K, DRAW_HOLD, DRAW_POW, WMAX, AERO, ARM_D, MU, GRAV, LAG };
function exactMove(a) {
  const P = a.p, Q = a.q, u = a.X.u;
  for (let k = 0; k < a.K; k++) {
    const g = k * NB + 11, o = 4 * g, q = k * DOF; for (let x = 0; x < 3; x++) P[3 * g + x] += u[q + x] * DT;
    const wx = u[q + 3], wy = u[q + 4], wz = u[q + 5], x = Q[o], y = Q[o + 1], z = Q[o + 2], w = Q[o + 3], h = .5 * DT, nx = x + h * (wx * w + wy * z - wz * y), ny = y + h * (wy * w + wz * x - wx * z), nz = z + h * (wz * w + wx * y - wy * x), nw = w - h * (wx * x + wy * y + wz * z), l = 1 / Math.hypot(nx, ny, nz, nw);
    Q[o] = nx * l; Q[o + 1] = ny * l; Q[o + 2] = nz * l; Q[o + 3] = nw * l; quatMat(a, g);
    for (let i = 0; i < NAX; i++) a.JANG[3 * (k * NJ + AXIS[i][0]) + AXIS[i][1]] += u[q + 6 + i] * DT;
    plantTree(a, k);
  }
}
const ANG = new Float64Array(NAX);
function place(a, k, yaw, lean, hx, hz, speed) {
  const Q = a.q, P = a.p, b0 = k * NB, cy = Math.cos(yaw / 2), sy = Math.sin(yaw / 2), cl = Math.cos(-lean / 2), sl = Math.sin(-lean / 2);
  qmulInto(Q, 4 * b0, 0, sy, 0, cy, 0, 0, sl, cl); P[3 * b0] = 0; P[3 * b0 + 1] = 0; P[3 * b0 + 2] = 0; quatMat(a, b0);
  for (let n = 0; n < NJ; n++) {
    const j = JORD[n], J = JOINT[j], gp = b0 + J[0], gc = b0 + J[1], i0 = JAX[3 * j], i1 = JAX[3 * j + 1], i2 = JAX[3 * j + 2];
    eulerQ(i0 >= 0 ? AXSG[i0] * ANG[i0] : 0, i1 >= 0 ? AXSG[i1] * ANG[i1] : 0, i2 >= 0 ? AXSG[i2] * ANG[i2] : 0);
    const o = 4 * gp; qmulInto(Q, 4 * gc, Q[o], Q[o + 1], Q[o + 2], Q[o + 3], QP[0], QP[1], QP[2], QP[3]); quatMat(a, gc);
    toWorld(a, gp, a.ja[6 * j], a.ja[6 * j + 1], a.ja[6 * j + 2]); const ax = T3[0], ay = T3[1], az = T3[2];
    P[3 * gc] = 0; P[3 * gc + 1] = 0; P[3 * gc + 2] = 0; toWorld(a, gc, a.ja[6 * j + 3], a.ja[6 * j + 4], a.ja[6 * j + 5]);
    P[3 * gc] = ax - T3[0]; P[3 * gc + 1] = ay - T3[1]; P[3 * gc + 2] = az - T3[2];
  }

  const dx = hx - P[3 * (b0 + 11)], dz = hz - P[3 * (b0 + 11) + 2];
  for (let b = 0; b < NB; b++) { P[3 * (b0 + b)] += dx; P[3 * (b0 + b) + 2] += dz; }
  let low = 1e9; for (let i = 0; i < NP; i++) { toWorld(a, b0 + PB[i], a.pl[3 * i], a.pl[3 * i + 1], a.pl[3 * i + 2]); low = Math.min(low, T3[1] - a.pr[i] - hAt(a.course, T3[0], T3[2]) - (i === HEAD_P ? .03 : 0)); }
  const fx = Math.cos(yaw), fz = -Math.sin(yaw);
  for (let b = 0; b < NB; b++) { const g = b0 + b; P[3 * g + 1] += .005 - low; a.v[3 * g] = speed * fx; a.v[3 * g + 1] = 0; a.v[3 * g + 2] = speed * fz; a.w[3 * g] = a.w[3 * g + 1] = a.w[3 * g + 2] = 0; }
}

const SLOT_ROW = .8, SLOT_COL = .8, YAW_J = .4, SPOT_J = .2;
function slot(a, s, rows) { const c = a.course, pp = pathPoint(c, 0), row = (s / 4) | 0, col = s % 4, f = (a.K > 1 || a.practiceSlot) ? (row - (rows - 1) / 2) * SLOT_ROW : 0, l = (a.K > 1 || a.practiceSlot) ? (col - 1.5) * SLOT_COL : 0;
  T3[0] = pp.x + pp.tx * f + pp.tz * l; T3[2] = pp.z + pp.tz * f - pp.tx * l; T3[1] = Math.atan2(-pp.tz, pp.tx); }

const SEG_A = new Float64Array(3), SEG_B = new Float64Array(3);
function clearance(a, k, x, z, fresh) { let m = 1e9;
  for (let o = 0; o < a.K; o++) { if (o === k) continue;
    if (!a.walkers[o].placed) { if (fresh) { slot(a, o, 2); m = Math.min(m, Math.hypot(T3[0] - x, T3[2] - z) - .3); } continue; }
    for (let c = 0; c < NCOL; c++) { const rr = segOf(a, o, c, SEG_A, SEG_B), dx = SEG_B[0] - SEG_A[0], dz = SEG_B[2] - SEG_A[2], ll = dx * dx + dz * dz;
      const u = ll > 1e-12 ? clamp(((x - SEG_A[0]) * dx + (z - SEG_A[2]) * dz) / ll, 0, 1) : 0; m = Math.min(m, Math.hypot(SEG_A[0] + dx * u - x, SEG_A[2] + dz * u - z) - rr); } }
  return m; }

const LIE_X0 = PAD[0] - .9, LIE_X1 = PAD[2] + .35, LIE_Z0 = PAD[1] - .4, LIE_Z1 = PAD[3] + .4, LIE_STEP = .15, LIE_GAP = .06, LIE_N = 48;

const PS = new Float64Array(K_ARENA * NCOL * 5), PBX = new Float64Array(K_ARENA * 4);
function planOf(a, o, ox, oz) { let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9;
  for (let c = 0; c < NCOL; c++) { const rr = segOf(a, o, c, SEG_A, SEG_B), q = 5 * (o * NCOL + c);
    PS[q] = SEG_A[0] - ox; PS[q + 1] = SEG_A[2] - oz; PS[q + 2] = SEG_B[0] - ox; PS[q + 3] = SEG_B[2] - oz; PS[q + 4] = rr;
    x0 = Math.min(x0, PS[q] - rr, PS[q + 2] - rr); x1 = Math.max(x1, PS[q] + rr, PS[q + 2] + rr); z0 = Math.min(z0, PS[q + 1] - rr, PS[q + 3] - rr); z1 = Math.max(z1, PS[q + 1] + rr, PS[q + 3] + rr); }
  PBX[4 * o] = x0; PBX[4 * o + 1] = x1; PBX[4 * o + 2] = z0; PBX[4 * o + 3] = z1; }

function segD2(px, pz, qx, qz, sx, sz, tx, tz) {
  const d1x = qx - px, d1z = qz - pz, d2x = tx - sx, d2z = tz - sz, rx = px - sx, rz = pz - sz, aa = d1x * d1x + d1z * d1z, ee = d2x * d2x + d2z * d2z, f = d2x * rx + d2z * rz;
  let u = 0, v = 0;
  if (aa < 1e-12 && ee < 1e-12) { u = 0; v = 0; } else if (aa < 1e-12) { u = 0; v = clamp(f / ee, 0, 1); }
  else { const c = d1x * rx + d1z * rz; if (ee < 1e-12) { v = 0; u = clamp(-c / aa, 0, 1); }
    else { const b = d1x * d2x + d1z * d2z, den = aa * ee - b * b; u = den > 1e-12 ? clamp((b * f - c * ee) / den, 0, 1) : 0; v = (b * u + f) / ee;
      if (v < 0) { v = 0; u = clamp(-c / aa, 0, 1); } else if (v > 1) { v = 1; u = clamp((b - c) / aa, 0, 1); } } }
  const ex = px + d1x * u - sx - d2x * v, ez = pz + d1z * u - sz - d2z * v; return Math.sqrt(ex * ex + ez * ez); }

function lieFits(a, k, hx, hz) { const b = 4 * k;
  if (hx + PBX[b] < LIE_X0 || hx + PBX[b + 1] > LIE_X1 || hz + PBX[b + 2] < LIE_Z0 || hz + PBX[b + 3] > LIE_Z1) return false;
  for (let o = 0; o < a.K; o++) { if (o === k || !a.walkers[o].placed) continue; const ob = 4 * o;
    if (hx + PBX[b] >= PBX[ob + 1] + LIE_GAP || hx + PBX[b + 1] <= PBX[ob] - LIE_GAP || hz + PBX[b + 2] >= PBX[ob + 3] + LIE_GAP || hz + PBX[b + 3] <= PBX[ob + 2] - LIE_GAP) continue;
    for (let c = 0; c < NCOL; c++) { const q = 5 * (k * NCOL + c), r1 = PS[q + 4];
      const cx0 = hx + Math.min(PS[q], PS[q + 2]) - r1, cx1 = hx + Math.max(PS[q], PS[q + 2]) + r1, cz0 = hz + Math.min(PS[q + 1], PS[q + 3]) - r1, cz1 = hz + Math.max(PS[q + 1], PS[q + 3]) + r1;
      if (cx0 >= PBX[ob + 1] + LIE_GAP || cx1 <= PBX[ob] - LIE_GAP || cz0 >= PBX[ob + 3] + LIE_GAP || cz1 <= PBX[ob + 2] - LIE_GAP) continue;
      for (let d = 0; d < NCOL; d++) { const p = 5 * (o * NCOL + d);
        if (segD2(hx + PS[q], hz + PS[q + 1], hx + PS[q + 2], hz + PS[q + 3], PS[p], PS[p + 1], PS[p + 2], PS[p + 3]) < r1 + PS[p + 4] + LIE_GAP) return false; } } }
  return true; }
function lieSpot(a, k, x, z, jx, jz) {
  for (let o = 0; o < a.K; o++) if (o !== k && a.walkers[o].placed) planOf(a, o, 0, 0);
  planOf(a, k, x, z); const b = 4 * k;
  if (lieFits(a, k, x, z)) { T3[0] = x; T3[2] = z; return true; }
  for (let i = 0; i < LIE_N; i++) { const hx = LIE_X1 - PBX[b + 1] - (i + jx) * LIE_STEP; if (hx + PBX[b] < LIE_X0) break;
    for (let j = 0; j < LIE_N; j++) { const hz = LIE_Z0 - PBX[b + 2] + (j + jz) * LIE_STEP; if (hz + PBX[b + 3] > LIE_Z1) break;
      if (lieFits(a, k, hx, hz)) { T3[0] = hx; T3[2] = hz; return true; } } }
  return false; }

function respawn3(a, k, r, fixedSlot) {
  if (a.X) a.X.FELT.fill(0, 3 * k * NP, 3 * (k + 1) * NP);
  const e = a.walkers[k], lieU = r(), side = r() < .5 ? 1 : -1, leanU = r();
  for (let i = 0; i < NAX; i++) { const u = r(); ANG[i] = AXIS[i][2] + (AXIS[i][3] - AXIS[i][2]) * (.3 + .4 * u); }
  const yawU = r(), jx = r(), jz = r(), sp = r(), tg = r(), tr = r();
  let s = fixedSlot;

  const standR = SHZ * a.L[0] / BODY[0][1] + 2 * a.R[7] + .05, lieR = a.L[0] + a.L[11] + a.L[1] + a.L[2] + .1;
  const fresh = s >= 0, rows = fresh ? 2 : 4;
  if (s < 0) { let best = -1e9; for (let q = 0; q < 16; q++) { slot(a, q, rows); const d = clearance(a, k, T3[0], T3[2], false); if (d > best + 1e-9) { best = d; s = q; } if (d > lieR) break; } }
  slot(a, s, rows); const x = T3[0] + (jx - .5) * SPOT_J, z = T3[2] + (jz - .5) * SPOT_J, yaw = T3[1] + (yawU - .5) * YAW_J;
  const room = clearance(a, k, x, z, fresh); let lying = false;
  e.crowd = room < standR ? 1 : 0;
  if (lieU < LIE.p) {

    const lean = side * (.9 + .35 * leanU); place(a, k, yaw, lean, x, z, 0);
    if (lieSpot(a, k, x, z, jx, jz)) { lying = true; place(a, k, yaw, lean, T3[0], T3[2], 0); }
    else { ANG.set(STAND); place(a, k, yaw, LEAN0, x, z, .3 * sp); if (lieSpot(a, k, x, z, jx, jz)) place(a, k, yaw, LEAN0, T3[0], T3[2], .3 * sp); }
  } else { ANG.set(STAND); place(a, k, yaw, LEAN0, x, z, .3 * sp); if (lieSpot(a, k, x, z, jx, jz)) place(a, k, yaw, LEAN0, T3[0], T3[2], .3 * sp); }
  e.lie = lying ? 1 : 0;
  for (let g = k * NB; g < k * NB + NB; g++) quatMat(a, g);
  e.placed = 1; e.target.set(STAND); e.goal.set(STAND);
  for (let i = 0; i < NAX; i++) e.prev[i] = toAction(i, STAND[i]); e.prev[NAX] = e.prev[NAX + 1] = -1;
  e.drillHops=0; e.hop.fill(0); e.sensedDraw.fill(0); e.grip.fill(0); e.air.fill(0); e.legW.fill(0); e.tipT.fill(0); e.bendW.fill(0); e.stam.fill(1); e.strain.fill(0); e.crossed.fill(0); e.touch.fill(0);
  e.effAvg = 0; e.tugT = 0; e.tugGap = 1 + 2 * tg; e.tr = (tr * 4294967296) >>> 0 || 1; e.gS = e.tr; e.gN = 0; gDraw(e); if(a.red)e.gauge=0; e.strides = 0; e.t = 0; e.fell = false; e.won = false; e.ended = false; e.trunc = false;
  e.ret = 0; e.down = false; e.downT = 0; e.hurt = 0; e.stall = 0; e.hang = 0; e.act = 0; e.tip = 0;
  const h = 3 * (k * NB + 11), pn = pathNear(a.course, a.p[h], a.p[h + 2], -1); e.pi = pn.i; e.ps = pn.s; e.pd = pn.d; e.s0 = pn.s; e.best = 0;
  e.mark = pn.s; e.markY = a.p[3 * k * NB + 1]; e.hipItem = -1; e.hipBest = a.p[h + 1];
  e.stood = lying ? 0 : 1; e.riseBest = a.p[3 * k * NB + 1] - hAt(a.course, a.p[3 * k * NB], a.p[3 * k * NB + 2]); e.riseMark = e.riseBest;
}

export function resetArena3(a, r, level = 0) {
  a.emptyHops=0; a.hopBill=0; a.clearPay=0; a.clearHops=0;
  a.r = r; a.level = level; a.t = 0; course3(a.course, r, level); morph3(a, r); drawTilt(a); gravityNow(a);
  if(a.red){a.course.hf.fill(0);a.course.kf.fill(0);a.course.nitems=0;}
  const c = a.course; a.nit = Math.min(c.nitems, 48);
  for (let i = 0; i < a.nit; i++) { const I = c.items, o = 8 * i, pn = pathNear(c, I[o], I[o + 1], -1); a.itS[i] = pn.s; a.itH[i] = I[o + 4]; a.itOn[i] = I[o + 7] === 0 && I[o + 4] > 0 ? 1 : 0; a.itR = a.itR || new Float64Array(48); a.itR[i] = .5 * Math.max(I[o + 2], I[o + 3]); }
  for (let k = 0; k < a.K; k++) { a.walkers[k].placed = 0; a.once[k] = 0; }
  for (let k = 0; k < a.K; k++) respawn3(a, k, r, a.K > 1 ? k : 0);
  for (let g = 0; g < a.K * NB; g++) quatMat(a, g);
}

const X0 = new Float64Array(64), Y0 = new Float64Array(64);
export function stepArena3(a, acts, rew, done) {
  const K = a.K;
  for (let k = 0; k < K; k++) {
    const e = a.walkers[k], ko = k * NA; a.trunc[k] = 0;
    for (let i = 0; i < NAX; i++) e.goal[i] = toTarget(i, acts[ko + i]);
    e.grip[0] = acts[ko + NAX] > 0 ? 1 : 0; e.grip[1] = acts[ko + NAX + 1] > 0 ? 1 : 0;

    if (TUG.w > 0) { e.tugT -= CTRL;
      if (e.tugT <= -e.tugGap) {
        e.tr = (Math.imul(e.tr, 1664525) + 1013904223) >>> 0; const b = Math.floor(e.tr / 4294967296 * NB);
        e.tr = (Math.imul(e.tr, 1664525) + 1013904223) >>> 0; const f = TUG.w * TUG_N * (b === 0 || b === 11 ? 1 : .33) * Math.sqrt(e.tr / 4294967296);
        e.tr = (Math.imul(e.tr, 1664525) + 1013904223) >>> 0; const ang = 6.283185 * e.tr / 4294967296;
        e.tr = (Math.imul(e.tr, 1664525) + 1013904223) >>> 0; const cy = 2 * e.tr / 4294967296 - 1, ch = Math.sqrt(1 - cy * cy);
        e.tr = (Math.imul(e.tr, 1664525) + 1013904223) >>> 0; e.tugT = .1 + .25 * e.tr / 4294967296;
        e.tr = (Math.imul(e.tr, 1664525) + 1013904223) >>> 0; e.tugGap = 1.5 + 2.5 * e.tr / 4294967296;
        e.tugB = b; e.tugX = f * ch * Math.cos(ang); e.tugY = f * cy; e.tugZ = f * ch * Math.sin(ang);
      } } else e.tugT = 0;
    e.hop[0]=0; e.eff = 0; e.legE[0] = e.legE[1] = 0; X0[k] = a.p[3 * k * NB + 1]; Y0[k] = e.ps;
  }
  gravityNow(a);
  for (let s = 0; s < SUB; s++) {
    for (let k = 0; k < K; k++) { const e = a.walkers[k]; for (let i = 0; i < NAX; i++) { e.target[i] += (e.goal[i] - e.target[i]) * LAG; a.TGT[k * NAX + i] = e.target[i]; } }
    a.beat = s; substep(a);
  }
  for (let k = 0; k < K; k++) if (a.walkers[k].paced) { const e = a.walkers[k]; e.paced = false; for (let i = 0; i < NAX; i++) e.target[i] = e.pace[(SUB - 1) * NAX + i]; }
  for (let g = 0; g < K * NB; g++) quatMat(a, g);
  for (let k = 0; k < K; k++) { rew[k] = reward3(a, k, acts, X0[k], Y0[k]); done[k] = a.walkers[k].ended ? 1 : 0; }
  a.t++;
  if (!a.auto) return;
  let all = 1; for (let k = 0; k < K; k++) { if (done[k]) a.once[k] = 1; all &= a.once[k]; }
  if(a.red) all=done.every(Boolean);
  if (all || a.t >= ARENA_T) { for (let k = 0; k < K; k++) if (!done[k]) { a.ending[k]=a.t>=ARENA_T?'timeout':'arena';done[k] = 1; a.trunc[k] = 1; } resetArena3(a, a.r, a.level); return; }
  for (let k = 0; k < K; k++) if (done[k]) { const e = a.walkers[k]; e.placed = 0; respawn3(a, k, a.r, -1); for (let b = 0; b < NB; b++) quatMat(a, k * NB + b); }
}

export function hopScore(h,c,x,y,z,ps,fy,padY,planted,ended,pay,go=false) {
  let delta=0; h[17]=0;
  if(h[1] && (!planted || h[7])){

    if(++h[7]===1){ h[9]=h[12]+h[13]; h[10]=h[14]+h[15]/.99; }
    h[8]=Math.max(h[8],y-h[3]); h[9]+=h[0]; h[10]=h[10]/.99+pay;
    if(h[8]>=.05) h[16]=1;
    const dx=x-h[2],dz=z-h[4],n=Math.min(16,1+Math.floor(Math.max(Math.abs(dx),Math.abs(dz))/.08));
    for(let i=1;i<=n;i++){
      const top=hAt(c,h[2]+dx*i/n,h[4]+dz*i/n);
      if(top>h[6]+.025 && fy>=top-.02)h[11]=Math.max(top,h[11]);
    }
    h[2]=x;h[4]=z;
    if(planted || ended){
      const clear=planted && !ended && ps>h[5]+.08 && padY>=-.01 && (padY>h[6]+.025 || (h[11]>h[6]+.025 && hAt(c,x,z)<h[11]-.01 && padY<h[11]-.01));
      if(h[16] && clear){
        h[17]=-1;

        if(go && (!h[18] || h[5]>=h[18]-.01)){
          delta+=8; h[17]=-9; h[18]=ps;
        }
      }
      else if(h[16]) {delta-=h[10]+h[9];h[17]=Math.max(.000001,h[9]);}
      h.fill(0,7,17);
    }
  }else if(planted){h[13]=h[12]; h[12]=h[0]; h[15]=h[14]; h[14]=pay;}
  if(planted){h[1]=1;h[2]=x;h[3]=y;h[4]=z;h[5]=ps;h[6]=padY;}
  return delta;
}

function reward3(a, k, acts, y0, s0) {
  const e = a.walkers[k], c = a.course, b0 = k * NB, P = a.p, R = a.RM, c3 = 3 * b0, h3 = 3 * (b0 + 11), ko = k * NA;

  toWorld(a, b0, a.pl[3 * HEAD_P], a.pl[3 * HEAD_P + 1], 0); if (groundBall(c, T3[0], T3[1], T3[2], a.pr[HEAD_P], a.pr[HEAD_P] + HEAD_TOUCH) > -HEAD_TOUCH) e.hurt = HURT_MAX + 1;

  for (let s = 0; s < 2; s++) { const sh = 9 * (b0 + 2 + 3 * s), ft = 9 * (b0 + 3 + 3 * s);
    let tr = 0; for (let i = 0; i < 3; i++) tr += R[sh + i] * R[ft + i] + R[sh + 3 + i] * R[ft + 3 + i] + R[sh + 6 + i] * R[ft + 6 + i];
    if ((tr - 1) / 2 < Math.cos(FOOT_REV)) e.hurt = HURT_MAX + 1; }
  let smooth = 0; for (let i = 0; i < NA; i++) { const d = acts[ko + i] - e.prev[i]; if (i < NAX) smooth += d * d; e.prev[i] = clamp(acts[ko + i], -1, 1); }
  e.t++;
  if (--e.gT <= 0) { e.gN++; gDraw(e); }
  if (a.gHold && a.gHold[k] >= 0) e.gauge = a.gHold[k];
  if(a.red&&!a.followFlat)e.gauge=0;
  const go = e.gauge;
  const pn = pathNear(c, P[h3], P[h3 + 2], e.pi); e.pi = pn.i; e.ps = pn.s; e.pd = pn.d;
  const vs = (pn.s - s0) / CTRL, follow = Math.exp(-((pn.d / FOLLOW_W) ** 2));
  const up = Math.max(0, R[9 * b0 + 4]);
  const hgt = P[c3 + 1] - hAt(c, P[c3], P[c3 + 2]); e.down = hgt < DOWN_H || (a.red && clamp((hgt-.92)/.3,0,1)*up<.5); e.downT = e.down ? e.downT + CTRL : 0;
  const tall = clamp((hgt - .92) / .3, 0, 1) * up;

  const eff = e.eff / (SUB * NAX); e.effAvg = e.effAvg * .98 + eff * .02;
  for (let f = 0; f < 2; f++) e.legW[f] += (e.legE[f] / SUB - e.legW[f]) * LEGK;
  const lw = e.legW[0] + e.legW[1], lop = lw > .05 ? Math.abs(e.legW[0] - e.legW[1]) / lw : 0;

  let hang = 0; for (let s = 0; s < 2; s++) hang += .25 * (armOffC(upC(a, b0 + 7 + 2 * s)) + armOffC(upC(a, b0 + 8 + 2 * s))); e.hang = hang; e.act = eff + ARM_A * hang;

  let el = 0, kn = 0; for (let s = 0; s < 2; s++) { const be = .5 - .5 * Math.cos(a.JANG[3 * (k * NJ + 7 + 2 * s)]), bk = .5 - .5 * Math.cos(a.JANG[3 * (k * NJ + 1 + 3 * s)]); e.bendW[s] += (be * be - e.bendW[s]) * BENDK; e.bendW[2 + s] += (bk * bk - e.bendW[2 + s]) * BENDK; el += Math.max(0, e.bendW[s] - BEND_FREE); kn += Math.max(0, e.bendW[2 + s] - BEND_FREE); }

  $z(e.act += $adds(BEND_A * .5 * el + BEND_K * .5 * kn));

  let tip = 0; for (let f = 0; f < 2; f++) { const h = e.touch[HEELS[f]] | e.touch[HEELS[f] + 1], o = e.touch[TOES[f]] | e.touch[TOES[f] + 1]; e.tipT[f]=soleLoad(e.tipT[f],h,o); tip += .5 * soleDraw(e.tipT[f],h,o)/.14; }
  e.tip = tip; $z(e.act += $adds(TIP_A * tip));
  if (!e.stood) {

    const q = Math.min(hgt, DOWN_H) + UP_W * up;
    if (q > e.riseBest) { e.riseBest = q; if (q > e.riseMark + RISE_STEP) { e.riseMark = q; e.downT = 0; } }
    if (!e.down) { e.stood = 1;  } }
  if (pn.s > e.mark + GAIN || P[c3 + 1] > e.markY + GAIN || (!go && tall > .5)) { e.mark = Math.max(e.mark, pn.s); e.markY = Math.max(e.markY, P[c3 + 1]); e.stall = 0; } else e.stall += CTRL;
  const courseLimits=a.cyanCourseLane!==-2&&k!==a.cyanCourseLane;
  let fell = a.tough ? !Number.isFinite(P[c3] + P[c3 + 1] + P[c3 + 2]) : e.hurt > HURT_MAX || P[c3 + 1] < -1.2 || e.downT > DOWN_T || (courseLimits && (e.stall > STALL || (!a.red && Math.abs(pn.d) > STRAY))) || !Number.isFinite(P[c3] + P[c3 + 1] + P[c3 + 2]);
  e.fell = fell; e.ended = fell || e.won; if (!e.ended && e.t >= MAXT) { e.ended = true; a.trunc[k] = 1; }
  const l=e.touch[HEELS[0]]|e.touch[HEELS[0]+1]|e.touch[TOES[0]]|e.touch[TOES[0]+1];
  const rt=e.touch[HEELS[1]]|e.touch[HEELS[1]+1]|e.touch[TOES[1]]|e.touch[TOES[1]+1];
  const lf=c3+9,rf=c3+18,f=rt && (!l || P[rf+1]<P[lf+1]) ? rf : lf;
  hopScore(e.hop,c,P[h3],P[h3+1],P[h3+2],pn.s,Math.min(P[lf+1],P[rf+1]),hAt(c,P[f],P[f+2]),l|rt,e.ended,0,false);
  if(e.hop[17]>0){a.emptyHops++;a.hopBill+=e.hop[17];} else if(e.hop[17]<0){a.clearHops++;a.clearPay+=-1-e.hop[17];}
  if(a.red && e.hop[17]>0 && ++e.drillHops>=2){
    a.redCulls++; e.fell=true; e.ended=true; a.trunc[k]=0; fell=true;
  }
  if(!a.ending)a.ending=Array(a.K).fill('');
  a.ending[k]=!e.ended?'':e.won?'won':a.trunc[k]?'timeout':a.red&&e.drillHops>=2?'hop':e.hurt>HURT_MAX?'hurt':e.downT>DOWN_T?'down':courseLimits&&e.stall>STALL?'stall':courseLimits&&Math.abs(pn.d)>STRAY?'off route':'other';
  return 0;
}

export function soleLoad(previous,h,t){return h!==t?Math.min(TIP_S,previous+CTRL):Math.max(0,previous-1.5*CTRL)}
export function soleDraw(load,h,t){return h!==t ? .14*Math.max(0,(load-.5)/.5):0}

;$run.rule=2;$module("ww/sim3.js",$m,{"game":true});
