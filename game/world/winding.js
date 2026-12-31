import{mainCamera}from"../../spawn/draw/gpu.mjs";import{module as $module,time}from"../../spawn/core/world.mjs";import{me,room}from"../../spawn/net/players.mjs";import{page}from"../../spawn/device/device.mjs";import{run as $run}from"../../spawn/core/run.mjs";import*as $m from"./winding.js";$run.rule=3;
import {sound} from "./sound/sound.js"
import {ledger,down} from "./requiem.js"
export const schema={drawn:'f32',pressing:'f32',flutter:'f32'}
export const local=['drawn','pressing','flutter']
const feet='cdn/sfx-running-barefoot-on-wooden-floor.mp3',bang='cdn/sfx-heavy-bang-on-glass-then-rattling-metal-short.mp3'
const gasp='cdn/sfx-woman-drawing-in-a-sharp-rasping-breath.mp3'
export function step(t,dt=$run.dt){const $r=$run.rule,$t=$run.thing;try{
 const a=mainCamera?.at;if(!a)return
 const low=t.at.x>0,d=t.at.z-a.z,N=time.now,w=t.winding
 const near=a.space===1 && Math.abs(a.x-t.at.x)<1.24 && Math.abs(d)<4.75 && Math.abs(a.y-(t.at.y-.7+(low?.713:-.713)*d))<1.84
 if(!near&&!t.rush&&!w.drawn&&!w.flutter&&!w.pressing){t.previous=undefined;return}
 const prev=t.previous;t.previous=near?d:undefined
 
 $run.rule=2;if(low&&!t.spent&&!t.rush&&near&&prev>d&&d<=3.45&&d>1.7&&mainCamera.forward.z>.52&&!me.god&&!room.build){
  const q=ledger()
  if(q?.seal&&!q.final&&!q.win&&down(q,me)<0){
   t.spent=true;t.rush=N;t.run=sound(feet,[1,3.25,-2.56,61.2],{rate:1.18,gain:.52})
  }
 }
 if(t.rush){
  if(!near||me.god){t.run.stop(.1);t.rush=0}
  else if(d<2.48||N-t.rush>.47){
   t.run.stop(.05);t.rush=0
   sound(bang,[1,4.22,-1.22,59.74],{gain:.34,rate:.64});sound(gasp,null,{gain:.19,rate:.98})
   page.moment('The footsteps stopped right in front of me',10,8)
  }
 };$run.rule=$r;
}finally{$run.rule=$r;$run.thing=$t}}

;$run.rule=2;$module("winding.js",$m,{"step":"each","game":true});
