import{WeakMap}from"../../../spawn/core/weak.mjs";import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./policy.js";$run.rule=3;import { AXIS, NAX, NA, HEELS, TOES, BODYPLAN, toAction } from "./sim3.js";
import { solid, anglesOf } from "./track.js";

const SIGN = BODYPLAN.AXSG, LO = BODYPLAN.AXLO, HI = BODYPLAN.AXHI, SCALE = .5, SIZES = [512, 256, 128, NAX];
export const SENSES = 9 + 3 + 1 + 3 * NAX + 2 * NAX + 5 + 4 * 5 + 4 + 2;

export function load(bytes) {
  const f = new Float32Array(bytes.buffer, bytes.byteOffset, bytes.byteLength / 4), n = SENSES; let at = 2 * n, from = n; const layers = [];
  for (const to of SIZES) { layers.push({ from, to, w: f.subarray(at, at + from * to), b: f.subarray(at + from * to, at + from * to + to) }); at += from * to + to; from = to; }
  if (at !== f.length) throw Error('policy has ' + f.length + ' numbers, expected ' + at);
  return { mean: f.subarray(0, n), scale: Float32Array.from(f.subarray(n, 2 * n), (v) => 1 / Math.sqrt(v + 1e-6)), layers, acts: SIZES.map((s) => new Float32Array(s)) };
}
import {bytes as readNet} from "./film.js"
export function unpack(text) {
  const u=readNet(text.trim());
  const head = 2 * SENSES, h = new Uint16Array(u.buffer, 4 * head), f = new Float32Array(head + h.length); f.set(new Float32Array(u.buffer, 0, head));
  if(typeof Float16Array!=="undefined") f.set(new Float16Array(u.buffer,4*head),head);else for (let i = 0; i < h.length; i++) { const v = h[i], e = (v >> 10) & 31, m = v & 1023; f[head + i] = (v & 32768 ? -1 : 1) * (e ? 2 ** (e - 15) * (1 + m / 1024) : m * 2 ** -24); }
  return load(new Uint8Array(f.buffer));
}
export function think(net, x) {
  let input = net.scratch??=new Float32Array(SENSES); for (let i = 0; i < SENSES; i++) input[i] = Math.max(-6, Math.min(6, (x[i] - net.mean[i]) * net.scale[i]));
  net.layers.forEach(({ from, to, w, b }, l) => { const out = net.acts[l]; for (let r = 0; r < to; r++) { let s = b[r]; const o = r * from; for (let c = 0; c < from; c++) s += w[o + c] * input[c]; out[r] = l < 3 ? (s > 0 ? s : Math.expm1(s)) : s; } input = out; });
  return input;
}

const known = new WeakMap();
export function posture(record) { if (record.ang) return record; let p = known.get(record); if (!p) { const s = solid(record), q = anglesOf(s.F); p = { at: s.P[11], front: s.F[11][0], up: s.F[11][1], ang: Float64Array.from(q, (v, i) => v * SIGN[i]), support: record.support }; known.set(record, p); } return p; }
const heading = (front, up) => { let x = front[0], z = front[2]; if (x * x + z * z <= .04) { const s = -Math.sign(front[1] + 1e-6); x = up[0] * s; z = up[2] * s; } const n = Math.sqrt(x * x + z * z + 1e-9); return [x / n, z / n]; };

export function sense(a, k, at, last, x = new Float32Array(SENSES)) {
  const e = a.walkers[k], R = a.RM, r = 108 * k + 99, o = 36 * k + 33, col = (c) => [R[r + c], R[r + 3 + c], R[r + 6 + c]], front = col(0), up = col(1), h = heading(front, up); let n = 0;
  const into = (v, s = 1) => { x[n++] = s * (v[0] * h[0] + v[2] * h[1]); x[n++] = s * v[1]; x[n++] = s * (v[2] * h[0] - v[0] * h[1]); }, get = (A) => [A[o], A[o + 1], A[o + 2]], put = (v) => { for (const q of v) x[n++] = q; };
  const here = get(a.p), [r0, r1, r6, r15] = [1, 3, 8, 18].map((t) => posture(at(t))), q = anglesFrom(a, k), u = a.X ? a.X.u : null;
  into(up); into(front); into(get(a.v)); into(get(a.w), .25); x[n++] = here[1] - r0.at[1]; put(q); for (let i = 0; i < NAX; i++) x[n++] = u ? .1 * u[k * 28 + 6 + i] : 0; put(last); put(r0.ang); put(r6.ang); put(e.stam);
  for (const p of [r0, r1, r6, r15]) { const s = n; into([p.at[0] - here[0], p.at[1] - here[1], p.at[2] - here[2]]); for (let i = s; i < n; i++) x[i] = Math.max(-1.5, Math.min(1.5, x[i])); const g = heading(p.front, p.up); x[n++] = g[0] * h[0] + g[1] * h[1]; x[n++] = h[0] * g[1] - h[1] * g[0]; }
  put(r0.support.map(Number)); put(r6.support.map(Number)); for (let s = 0; s < 2; s++) x[n++] = e.touch[HEELS[s]] | e.touch[HEELS[s] + 1] | e.touch[TOES[s]] | e.touch[TOES[s] + 1] ? 1 : 0;
  for (let i = 0; i < n; i++) x[i] = Math.max(-10, Math.min(10, x[i])); return x;
}
export function anglesFrom(a, k) { const R = a.RM, r = 108 * k, q = anglesOf(Array.from({ length: 12 }, (_, b) => [0, 1, 2].map((c) => [R[r + 9 * b + c], R[r + 9 * b + 3 + c], R[r + 9 * b + 6 + c]]))); return q.map((v, i) => v * SIGN[i]); }



const terrainWeights=[-1.2583766454691654, 1.2589649045733078, 0.5758902966550631, -0.0477540398472238, 0.25471574171193245, -0.38411606951891997, 0.031239166599145926, 0.03294652565532773, 0.9288255347792904, -0.24476581614927542, -0.46815336588821077, -0.5593266826534585, 0.8671199014654525, -0.2075873007800046, -0.47090907248682784, 0.3094955224319702, -0.5243434902079522, 0.684277165627625, 0.03621842851366972, 0.045715124460281975, 0.5057984360236709, 0.6779510758542973, -0.8054021813910063, -0.032490361257941525, 0.511898084846776, 0.17587885269094516, 0.11941575169917286, -0.5062486437108679, -0.3485458711800896, -0.6806062313636083, 0.018047908897828147, -0.9562306815311131, -0.6919479312917874, 0.03784690507066743, 0.5280976195034026, -0.23450270589751904, 0.36046472598180845, 0.48280480424836997, -0.6428085835615145, 0.24166662360647387, 0.3671109851813633, -0.30168241541367546, -0.25502716714270374, 0.35735598236653976, -0.36117344133973384, -0.2587111998427989, -0.3407173910792074, -0.6268033311099831, -0.4864002363305926, 0.536586357316307, 0.47832792742904484, 0.11636316954410167, 0.08314025869069713, -0.39481904710654514, 0.6556287163773638, 0.4206225177445013, -0.03743427934643148, 0.3685487729096504, 0.06962126781830372, 1.0068754332258925, 0.08141164934231676, 0.5217738776631613, 0.9193434357392661, -1.0336293966381043, -0.3489521608590746, 1.0093923539013607, -0.36005235155554616, 0.28199272369537404, -0.7535612415257806, -0.1776109188905846, -0.5338361350688591, 0.8886527310211809, -0.4309537234329958, 0.3853470875609435, 0.6761747321952145, 0.3902825113093954, 0.3456162372159049, 0.247351059480174, 0.6428859162928484, -0.09026719884074696, 1.280301642904156, 0.8334219854288161, 0.6495203524471032, -0.8000717277123558, -1.182062935887049, -0.5129756009355666, 0.9517338343629496, -1.3490628193917533, -0.5069510594890569, 0.711449238241169, -0.9758941956776335, -0.6188100446075205, 0.927413691633552, 0.9933841034959338, 0.7259302193773625, -0.093515038920227, 0.15101844667845113, 1.139298645068506, -0.5419885923786825, 0.1087751089268949, 0.5663912997539706, 0.7193434350848013, 0.22115182794315372, -0.5633660015071495, -0.44632588472418844, -0.9262690321934296, -0.06828583678505737, -0.13080888347792674, -0.0899258396455635, -0.7560935852464586, -1.0024909951915801, -0.22198948510668567]
export function drive(a, k, net, at, out, mem) {
  const e = a.walkers[k], last = mem.last || (mem.last = new Float32Array(NAX)), act = think(net, sense(a, k, at, last, mem.x || (mem.x = new Float32Array(SENSES)))), aim = posture(at(1)).ang;
 if(a.adapt){const w=terrainWeights,p=a.p,c=a.RM[99],s=a.RM[105],x=p[33],z=p[35],ground=p[34]-.95
 const scan=[.18,.39,.65,.96].map(d=>Math.max(0,Math.min(1.5,a.course.hf[Math.floor((x+c*d)*4)*128+Math.floor((z+s*d)*4)]-ground-.25)))
 const h=[0,0,0,0];for(let j=0;j<4;j++)h[j]=Math.tanh(scan.reduce((sum,v,i)=>sum+w[4*j+i]*v,0))
 for(let i=0;i<24;i++){let y=0;for(let j=0;j<4;j++)y+=h[j]*w[16+4*i+j];if(i<22)act[i]+=y;else e.grip[i-22]=+(y>.1)}
 }
  if (!e.springs) e.springs = { kp: new Float64Array(NAX).fill(260), kd: new Float64Array(NAX).fill(20), goal: new Float64Array(NAX) }; e.pilot = null; e.paced = false;
  for (let i = 0; i < NAX; i++) { const g = Math.max(LO[i], Math.min(HI[i], aim[i] + SCALE * act[i])); e.springs.goal[i] = g * SIGN[i]; out[i] = toAction(i, g * SIGN[i]); last[i] = act[i]; }
  out[NA - 2] = out[NA - 1] = -1;
}

;$run.rule=2;$module("ww/policy.js",$m,{"game":true});
