import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./wail.js";$run.rule=3;import {sound} from "./sound/sound.js"
export function roar(t){
 sound('cdn/sfx-terrifying-woman-banshee-scream-layered-with-deep-throaty-beast-roar-abrupt-attack-two-seconds.mp3',t,{gain:.88})
 sound('cdn/sfx-distant-rumbling-feral-monster-roar-in-a-large-stone-room.mp3',null,{gain:.31,rate:.84})
}

;$run.rule=2;$module("wail.js",$m,{"game":true});
