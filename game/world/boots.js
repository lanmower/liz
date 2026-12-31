import{me}from"../../spawn/net/players.mjs";import{module as $module,time}from"../../spawn/core/world.mjs";import{adds as $adds,run as $run}from"../../spawn/core/run.mjs";import*as $m from"./boots.js";$run.rule=3;const $z=(v)=>{$run.add=0;return v};import {sound} from "./sound/sound.js"
const wet='cdn/sfx-single-shoe-step-on-wet-stone-tap.mp3',grit='cdn/sfx-single-footstep-gravel-crunch.mp3',oak='cdn/sfx-single-shoe-footstep-and-realistic-short-old-wood-floor-creak.mp3',stone='cdn/sfx-soft-single-leather-shoe-step-on-polished-marble-with-long-open-reverb.mp3'
const takes=[.98,1.06,1.015,1.035,.953,1.083,1.003,1.055, .971,1.019]
function floor(x,y,z,inside){
 if(y<0)return 'slate'
 if(inside)return z<41&&Math.abs(x)<1.15?'mat':'oak'
 const width=z<21.01?2.22:z<29.35?3.64:2.18
 if(Math.abs(x)<width&&z>=10.24||z>36&&z<39&&Math.abs(x)<4)return 'flags'
 return 'grit'
}

export function bootContact(p,dt,inside,quiet){const $r=$run.rule,$t=$run.thing;try{
 const {x,y,z}=p.at,m=p.motion.move
 let b=p.bootTrack
 if(!b||quiet||p.onRing||me.god||dt<=0||dt>.3||time.now-b.time>.35){p.bootTrack=quiet||p.onRing||me.god?null:{x,z,time:time.now,left:.12,index:0,air:0,fall:0,rest:0};return}
 const d=Math.hypot(x-b.x,z-b.z);$run.rule=2;b.x=x;b.z=z;b.time=time.now
 if(d>dt*14+.09){b.left=.12;b.air=b.fall=0;return}
 if(m.airborne){b.air+=dt;b.fall=Math.max(b.fall,-m.vy);return}
 const land=b.air>.105&&b.fall>2.2,impact=Math.min(1,b.fall/8);b.air=b.fall=0
 const speed=d/dt,low=p.duck?.down,pain=p.limpPain||0
 if(!land){
  if(speed<.18){$z(b.rest+=$adds(dt));if(b.rest>.24)b.left=.12;return}
  b.rest=0;$z(b.left-=$adds(d));if(b.left>0)return
 }
 const n=b.index++%takes.length,weak=n%2===1,run=Math.min(1,Math.max(0,(speed-3.45)/3.1))
 const interval=low?.49:Math.min(.54,.49-.17*run+.04*pain)
 b.left=Math.max(.32,speed*interval)*(1+(weak?-.14:.14)*pain)+(land?0:Math.max(-.14,b.left))
 const mat=floor(x,y,z,inside),gain=(land?.31+.15*impact:(low?.095:.242+.073*run)*(weak?1-.36*pain:1))*(mat==='mat'?.45:1)
 const rate=takes[n]*(land?.81:low?.93:1+.07*run)*(weak?1+.044*pain:1)
 const clip=mat==='oak'?oak:mat==='grit'?grit:mat==='slate'?stone:wet
 sound(clip,null,{gain,rate:rate*(mat==='mat'?.74:mat==='slate'?.86:.94)})
 if(mat==='flags'||mat==='grit')sound(mat==='flags'?grit:wet,null,{gain:gain*(mat==='flags'?.34:.43),rate:1.12/rate})
 else if(mat==='oak'&&(land||n===4||n===7))sound(wet,null,{gain:gain*.35,rate:.75*rate})
 b.material=mat;b.weight=gain;b.landed=land;$run.rule=$r;
}finally{$run.rule=$r;$run.thing=$t}}

;$run.rule=2;$module("boots.js",$m,{"game":true});
