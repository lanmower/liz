import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./hand.js";$run.rule=3;
export const schema = { shadowTest:"button", skipFilm:"button", crawlOut:"button", intro:"button", outerLap:"button", meet:"button", ignition:"button", handbrake:"button", lullaby:"button", crouch: "button", inspect: "button", move: "stick", look: "aim", run: "button", rush: "button", jump: "button", use: "button" };
export const starts = { shadowTest:"KeyO", skipFilm:"KeyK", crawlOut:"KeyL", intro:"KeyI", outerLap:["KeyX","PadRB"], meet:"KeyT", ignition:["KeyH","KeyE","PadX"], handbrake:["KeyB","Space","PadA"], lullaby:["KeyR","PadY"], crouch: ["KeyC","PadB"], inspect: "KeyV", move: ["KeyA", "KeyD", "KeyS", "KeyW"], run: ["ControlLeft","PadRT"], rush: ["ShiftLeft","ShiftRight"], jump: ["Space", "PadA"], use: ["KeyE", "PadX"] };

;$run.rule=2;$module("hand.js",$m,{"game":true});
