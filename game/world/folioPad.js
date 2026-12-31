import{destroy,module as $module,spawnAt as $spawnAt}from"../../spawn/core/world.mjs";import{pointer}from"../../spawn/device/device.mjs";import{run as $run,site as $site}from"../../spawn/core/run.mjs";import*as $m from"./folioPad.js";$run.rule=3;const $s0=$site("folioPad.js",7,0);
let button = null;
export function hide(){if(button){destroy(button);button=null}}
export function held(){return !!button?.press.held}
export function pressed() {const $r=$run.rule,$t=$run.thing;try{
  $run.rule=2;if (!pointer.touch) { if (button !== null) { destroy(button); button = null; } return false; }
  button ??= $spawnAt($s0, { press: {}, text: "JUMP", style: `position:absolute; right:calc(env(safe-area-inset-right) + min(12vmin, 54px)); bottom:calc(env(safe-area-inset-bottom) + min(16vmin, 72px)); width:min(20vmin, 90px); height:min(20vmin, 90px); display:flex; align-items:center; justify-content:center; font:600 min(4.2vmin, 19px) sans-serif; color:rgba(244,240,222,.95); border-radius:50%; border:1.5px solid rgba(244,240,222,.9); background:rgba(0,0,0,.2); &:active { background:rgba(255,255,255,.45) }` });
  return button.press.pressed;
}finally{$run.rule=$r;$run.thing=$t}}

;$run.rule=2;$module("folioPad.js",$m,{"game":true});
