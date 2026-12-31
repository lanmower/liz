import{module as $module,time}from"../../spawn/core/world.mjs";import{run as $run}from"../../spawn/core/run.mjs";import*as $m from"./ratrustle.js";$run.rule=3;import {gap} from "./missingBeat.js"
import {hush} from "./threshold.js"
import {sound} from "./sound/sound.js"
const brass='cdn/sfx-mouse-tiny-claws-rapid-light-scurrying-ticks-on-hollow-metal.mp3'
const boards='cdn/sfx-small-rat-running-rapid-light-scratching-paws-over-wood-floor.mp3'
const thump='cdn/sfx-small-soft-thump-and-tiny-claws-skid-on-wood-floor.mp3'
export function ratSound(t,i,gain,rate=1){if(!i||hush()||gap())return;if(i===1){if(time.now<(t.brassWait??0))return;t.brassWait=time.now+5;gain*=.54}return sound([brass,boards,thump][i-1],t,{gain,rate})}

;$run.rule=2;$module("ratrustle.js",$m,{"game":true});
