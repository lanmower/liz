import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./unshaped.js";$run.rule=3;

export const listed = ["lampMarch", "sdfIn_"];
export const OPEN = "60000.0";
export const shader = `
struct Unshaped { s: vec4f, l: u32, rock: bool }
fn sdfIn_(space: u32, at: vec3f, least: u32) -> Unshaped { return Unshaped(vec4f(0.0, 0.0, 0.0, -1.0), 0u, false); }
fn lampMarch(from: vec3f, way: vec3f, far: f32) -> f32 { return far; }
`;

;$run.rule=2;$module("shape/unshaped.js",$m,{});
