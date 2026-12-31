import{module as $module,time}from"../../spawn/core/world.mjs";import{run as $run}from"../../spawn/core/run.mjs";import*as $m from"./missingBeat.js";$run.rule=3;import {sound} from "./sound/sound.js"
const tick='cdn/value.2f790967828fbfca1dd0f3f882f063c9754b62385eadd1a6362ee0b9da86ff3b.mp3'
const bow='cdn/value.4e16e6a17149385a882ba242f42fd4f53114cfd01bdd0b33b4214645db7bbe62.mp3'
let beat=0,next=0,last=0,strings,spent=false
export function suspend(){if(strings){strings.stop(.28);strings=null}beat=0;last=0;next=0}
export function gap(){return !!last&&time.now-last<8.7}
export function missing(p,busy){
 if(busy||p.at.y<0||p.at.y>7||p.at.z>55){suspend();return false}
 if(spent&&!last)return false
 const now=time.now
 if(last){
  if(!gap()){last=0;strings=null;return false}
  if(!strings&&now-last>=2.16)strings=sound(bow,null,{gain:.205,group:'music'})
  return true
 }
 if(now>=next){
  next=now+.86
  sound(tick,null,{gain:beat%2?.121:.16,rate:beat%2?.81:.97})
  if(++beat===7){last=now;spent=true;return true}
 }
 return false
}

export function rewindClock(){suspend();spent=false}

;$run.rule=2;$module("missingBeat.js",$m,{"game":true});
