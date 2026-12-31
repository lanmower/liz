import{later as $later,module as $module,on,time}from"../../../spawn/core/world.mjs";import{withAuthority}from"../../../spawn/net/authority.mjs";import{canvas}from"../../../spawn/device/device.mjs";import{adds as $adds,run as $run}from"../../../spawn/core/run.mjs";import*as $m from"./physics.js";$run.rule=3;const $z=(v)=>{$run.add=0;return v};



import { own } from "./share.js";
import { asked as asking } from "./asked.js";
import "../lib/beside.mjs";
own.asked = asking;

const drive = { has: (t) => { const b = t.physics?.body; return b !== undefined && t.velocity !== undefined && !b.fixed && !b.kinematic; }, goes: (t, x, y, z) => { const v = t.velocity; if (v === undefined) return; if (v.x !== x) v.x = x; if (v.z !== z) v.z = z; }, turns: false, each: true };
(own.drives ??= []).push(drive); on("end", () => { const k = own.drives.indexOf(drive); if (k >= 0) own.drives.splice(k, 1); });


export const gravity = own.gravity;



export const contacts = withAuthority(own.contacts, (c, i) => own.turns[i]);

export const broken = withAuthority(own.broken, () => true);


export const land = own.land;
export const rest = own.rest;





export function shatter(thing, where, pieces = 3) {
  if (thing === null || thing === undefined || thing.physics === undefined || thing.physics.body === undefined) return false;
  
  const at = where === undefined || where === null ? null : [where[0] ?? where.x, where[1] ?? where.y, where[2] ?? where.z], k = own.shatters.indexOf(thing);
  if (k < 0) own.shatters.push(thing, at, pieces); else { own.shatters[k + 1] = at; own.shatters[k + 2] = pieces; }
  return true;
}




export function applyImpulse(thing, impulse, at) {const $r=$run.rule,$t=$run.thing;try{
  const b = thing?.physics?.body, P = own.pushes;
  if (b === undefined || b.fixed || b.kinematic || thing.passable) return false;
  $run.rule=2;canvas.everyTick?.();;$run.rule=$r;
  if (own.rouse !== null) own.rouse(thing);
  if (P.n * 6 + 6 > P.f.length) { const f = new Float64Array(P.f.length * 2); f.set(P.f); P.f = f; }
  const o = P.n * 6, f = P.f;
  P.done[P.n] = false; (P.when ??= [])[P.n] = time.now; (P.prev ??= [])[P.n] = (P.last ??= new Map()).get(thing) ?? -1; P.last.set(thing, P.n); P.of[($z(P.n += $adds(1)) - 1)] = thing;
  f[o] = impulse[0] ?? impulse.x; f[o + 1] = impulse[1] ?? impulse.y; f[o + 2] = impulse[2] ?? impulse.z;
  
  if (at === undefined || at === null) f[o + 3] = NaN; else { const a = thing.at; f[o + 3] = (at[0] ?? at.x) - a.x; f[o + 4] = (at[1] ?? at.y) - a.y; f[o + 5] = (at[2] ?? at.z) - a.z; }
  return true;
}finally{$run.rule=$r;$run.thing=$t}}



export function velocityAt(thing, at, out = [0, 0, 0]) {
  if (own.speed === null || !own.speed(thing, at[0] ?? at.x, at[1] ?? at.y, at[2] ?? at.z, out)) { const v = thing?.velocity; out[0] = v?.x ?? 0; out[1] = v?.y ?? 0; out[2] = v?.z ?? 0; }
  return out;
}




let glue = null;
$later("physics/glue.js", () => import("./glue.js")).then((m) => { glue = m; }, () => {});

export function step() {const $r=$run.rule,$t=$run.thing;try{ $run.rule=2;canvas.everyTick?.();;$run.rule=$r; if (glue !== null) glue.step(); if (own.pushes.n !== 0) keeps(); }finally{$run.rule=$r;$run.thing=$t}}

function keeps() {
  const P = own.pushes, L = P.last ??= new Map(), R = P.prev ??= []; let n = 0;
  L.clear();
  for (let k = 0; k < P.n; k++) if (!P.done[k] && (k >= P.old || (own.holds?.(P.of[k]) !== false && P.of.indexOf(P.of[k], P.old) < 0))) { const t = P.of[n] = P.of[k]; P.f.copyWithin(n * 6, k * 6, k * 6 + 6); R[n] = L.get(t) ?? -1; L.set(t, n); P.done[n++] = false; }
  P.of.length = P.done.length = P.n = P.old = n;
}

export const listed = ["afloat"];
export const shader = `
fn afloat(at: vec3f, k: Thing) -> vec3f { return liquidLifted_(at, k); }
`;

;$run.rule=2;$module("physics/physics.js",$m,{"step":"tool"});
