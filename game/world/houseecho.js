import{mainCamera}from"../../spawn/draw/gpu.mjs";import{module as $module,time}from"../../spawn/core/world.mjs";import{run as $run}from"../../spawn/core/run.mjs";import*as $m from"./houseecho.js";$run.rule=3;import {sound} from "./sound/sound.js"
export const schema='bool'
export const local=true
let entered=false,when=0,which=0
const lanes=[[-3.9,5.3,48.6],[3.6,2.5,44.8],[1,7.8,52.8],[-3,2.4,41.2]]
const thud='cdn/sfx-two-muffled-low-hollow-knocks-from-inside-old-wooden-cupboard-then-quiet.mp3'
const strain='cdn/sfx-distant-very-slow-buckling-old-timber-joist-creak-and-faint-metal-chain-rattle-in-mansion.mp3'
const scratch='cdn/sfx-faint-pattering-and-scraping-of-tiny-claws-inside-a-plaster-wall.mp3'
export function step(t,dt=$run.dt){const $r=$run.rule,$t=$run.thing;try{
 const p=mainCamera?.at
 if(!p||p.space!==1||Math.abs(p.x)>11.9||p.z<39.12||p.z>55||p.y<0||p.y>8.25){entered=false;return}
 if(!entered){when=Math.max(when,time.now+4.6);entered=true}
 if(time.now<when)return
 const i=which%4,pt=lanes[i]
 $run.rule=2;sound([thud,strain,scratch,strain][i],[1,...pt],{gain:[.29,.23,.16,.17][i],rate:[.87,.91,.82,.79][i]})
 when=time.now+[24.8,32.1,22.9,39.4][i];which++;$run.rule=$r;
}finally{$run.rule=$r;$run.thing=$t}}

;$run.rule=2;$module("houseecho.js",$m,{"step":"each","game":true});
