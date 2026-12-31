import{havingAt as $havingAt,module as $module,spawnAt as $spawnAt,time}from"../../spawn/core/world.mjs";import{me,room}from"../../spawn/net/players.mjs";import{mainCamera}from"../../spawn/draw/gpu.mjs";import{page}from"../../spawn/device/device.mjs";import{run as $run,site as $site}from"../../spawn/core/run.mjs";import*as $m from"./afterimage.js";$run.rule=3;const $s0=$site("afterimage.js",5,0),$s1=$site("afterimage.js",11,1),$s2=$site("afterimage.js",20,2),$s3=$site("afterimage.js",24,3);import {sound} from "./sound/sound.js"
import {wake,hymn} from "./lastlineaudio.js"
export const schema='bool',local=true
let returned=false,live=null,echo=null
function flash(x,z,power,reach){return $spawnAt($s0, {afterimage:true,passable:true,at:[1,x,-1.88,z],color:[.91,.058,239],'light/lamp':{range:reach,intensity:power,castShadow:false},ends:time.now+.29})}
export function passage(p,q,fallen){const $r=$run.rule,$t=$run.thing;try{
 const a=p.at,N=time.now,active=!room.build&&!me.god&&q?.briefed&&!q.win&&!fallen&&a.space===1
 $run.rule=2;if(live){
  const t=N-live.start
  if(!active){live.score.stop(.2);live=null;return}
  if(t<.29){const k=Math.exp(-Math.max(0,t-.095)*24);for(const lamp of $havingAt($s1, 'afterimage')){$run.thing=lamp;lamp.light.lamp.intensity=k*(lamp.at.x<0?live.key:live.key*.43);};$run.thing=$t;}
  if(t>.18&&!live.rise){live.rise=true;sound(wake,null,{gain:.24,rate:.82})}
  live.score.gain=.16*Math.min(1,t/2.1)**2
  if(t>3.1){live.score.stop(2.4);live=null}
  return
 }
 if(!active||a.y> -1.96||a.z<39||a.z>64||Math.abs(a.x)>10){returned=false;return}
 
 if(a.z<54.6){returned=true;return}
 if(returned&&!echo){echo=$spawnAt($s2, {revenant:{heat:0,fade:0},at:[1,-.17,-3.955,56.98],rotation:[0,Math.PI,0],size:[1.15,1.7,.45],passable:true});return}
 if(!returned||a.z<61.15||Math.abs(a.x)>1.53||!mainCamera?.rotation||Math.abs(mainCamera.rotation.x)>.39)return
 const yaw=mainCamera.rotation.y,dx=-.17-a.x,dz=56.98-a.z
 if((-Math.sin(yaw)*dx-Math.cos(yaw)*dz)/Math.hypot(dx,dz)<.958)return
 for(const owner of $havingAt($s3, 'player','petition')){$run.thing=owner;if(owner.player===me&&!owner.petition.sawCellarFlash){
  owner.petition.sawCellarFlash=true;returned=false
  const key=me.reduceFlashing?15:89
  flash(-1.39,57.72,key,6.2);flash(1.34,60.35,key*.43,4.6)
  
  echo.rotation.y=Math.atan2(dx,dz);echo.revenant.fade=1;echo.ends=N+.196
  sound('cdn/sfx-lightning-strike-overhead-sharp-thunder-crack-rolling-for-five-seconds.mp3',null,{from:.235,gain:.27})
  live={start:N,key,score:sound(hymn,null,{gain:.001,loop:true})}
  page.moment('She was there for one flash',10,8)
  break
 };};$run.thing=$t;;$run.rule=$r;
}finally{$run.rule=$r;$run.thing=$t}}

;$run.rule=2;$module("afterimage.js",$m,{"game":true});
