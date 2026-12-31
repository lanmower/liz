import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./joint.js";$run.rule=3;











export const schema = {
  kind: ["ball", "hinge", "fixed", "rope", "spring", "wheel", "slider"], placed: "bool", grounded: "bool", a: { is: "thing", has: "physics/body", required: true }, b: { is: "thing", has: "physics/body" },
  anchorA: "vec3f", anchorB: "vec3f", axis: "vec3f", axle: "vec3f", frame: "quat",
  min: "f32", max: "f32", speed: "f32", force: { is: "f32", min: 0 }, stiffness: { is: "f32", min: 0 }, damping: { is: "f32", min: 0 }, steer: "f32",
  breaks: { is: "f32", min: 0 }, id: "u32",
};
export const starts = { axis: [0, 1, 0], axle: [1, 0, 0], frame: [0, 0, 0, 1] };
export const local = ["id"];

;$run.rule=2;$module("physics/joint.js",$m,{});
