import{module as $module,on}from"../../../spawn/core/world.mjs";import{gpu}from"../../../spawn/draw/gpu.mjs";import{adds as $adds,run as $run}from"../../../spawn/core/run.mjs";import*as $m from"./liquid.js";$run.rule=3;const $z=(v)=>{$run.add=0;return v};




import { own } from "./share.js";
import { liquidLifts } from "./risen.js";




export function liquid(under, flow = null, density = 1000, drag = 2, lift = null, stirs = null, hollow = null, tops = null, high = null, asked = null, deep = null, sinks = null) { const it = (own.liquid = { under, flow, density, drag, lift, stirs, hollow, tops, high, asked, deep, sinks, wakes: true }); own.wet?.wake?.(); on("end", () => { if (own.liquid === it) { own.liquid = null; own.wet?.wake?.(); liquidLifts.fill(0); gpu.writeBuffer(liquidLifts); } }); }

export function moved(space, x, y, z, reach, low, high) { $z(own.went += $adds(1)); own.wet?.wake?.(); if (own.wets !== null) own.wets.push(space, x, y, z, reach, low ?? y - reach, high ?? y + reach); if (own.stirs === null) return; own.stirs.push(space, x, y, z, reach, 2); own.bands.push(low, high); }
export { floats, liquidFloats, liquidLifts, lengthens } from "./risen.js";

export const listed = ["liquidLifted_"];
export const shader = `
var<storage, read> liquidLifts: array<f32>;
fn liquidLifted_(at: vec3f, k: Thing) -> vec3f { return at + vec3f(0.0, liquidLifts[u32(physics_body_id(k))], 0.0); }
`;

;$run.rule=2;$module("physics/liquid.js",$m,{});
