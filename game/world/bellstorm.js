import{me,room}from"../../spawn/net/players.mjs";import{destroy,havingAt as $havingAt,module as $module,random as $random,spawnAt as $spawnAt,time}from"../../spawn/core/world.mjs";import{gpu,mainCamera}from"../../spawn/draw/gpu.mjs";import{page}from"../../spawn/device/device.mjs";import{run as $run,site as $site}from"../../spawn/core/run.mjs";import{runs as $runs}from"../../spawn/net/authority.mjs";import*as $m from"./bellstorm.js";$run.rule=3;const $s0=$site("bellstorm.js",14,0),$s1=$site("bellstorm.js",25,1),$s2=$site("bellstorm.js",27,2),$s3=$site("bellstorm.js",29,3),$s4=$site("bellstorm.js",32,4),$s5=$site("bellstorm.js",49,5);import {hush} from "./threshold.js"
import {briefing} from "./dossier.js"
import {sound} from "./sound/sound.js"
export const schema='bool',local=true
const flashClock=new Float32Array(4)
const castFrame=new Float32Array(8)
export const buffers={bellFlash:flashClock,shadowCast:castFrame,preload:new Int32Array([1,0,3,38,0,0,0,0])}
let nextBolt=0,first=true,active=false,wind=null,showers=null,volume=0
import {film} from "./driveFilm.js"
export function step(dt=$run.dt){const $r=$run.rule,$t=$run.thing;try{
 const inCabin=film[0]>.5
 const recovering=film[0]>.5&&film[1]>30.5&&film[1]<36.65
 const wake=recovering?Math.max(0,Math.min(1,(film[1]-33.85)/2.8)):1
 let at=null;for(let t of $havingAt($s0, 'motion/move','player'))if(t.player===me)at=t.at
 let here=at?.space===1&&!briefing
 $run.rule=2;if(here&&!showers)showers=sound('cdn/sfx-steady-soft-rain-pattering-on-leaves-and-gravel-no-thunder-loop.mp3',null,{gain:0,loop:true})
 if(showers){
  let x=Math.abs(at?.x||0),z=at?.z||0
  let inside=Math.max(Math.min(12-x,8-Math.abs(z-47)),Math.min(4.8-x,4.8-Math.abs(z-59.5)),Math.min(3.4-Math.abs((at?.x||0)+20),4.5-Math.abs(z-39)))
  let target=!here||at.y>26?0:at.y<0?.034:.095+.32*Math.max(0,Math.min(1,.55-inside*.4))
  volume+=(target*.25-volume)*(1-Math.exp(-dt*3));showers.gain=hush()?0:volume*wake
  if(!here){showers.stop(.7);showers=null;volume=0}
 }
 let preview=false
 if(room.build&&here&&!inCabin){for(const v of $havingAt($s1, 'stormTune')){const $h0=v;$run.thing=v;if(v.stormTune.previewShadow){
  v.stormTune.previewShadow=false;preview=true
  for(const old of $havingAt($s2, 'bellstorm')){$run.thing=old;destroy(old);};$run.thing=$h0;
 };};$run.thing=$t;}
 if(here&&!inCabin&&(!active||time.now>=nextBolt||preview)){first=!active&&!preview;nextBolt=time.now+20+$random()*23;const bolt=$spawnAt($s3, {bellstorm:true,passable:true,at:[1,-3,13,33],ends:time.now+13,color:[.91,.069,241],'light/lamp':{intensity:0,range:27,castShadow:false}});bolt.rehearsal=preview;if(!active)wind=sound('cdn/sfx-haunted-woods-wind-gusts-through-bare-trees-and-rustling-leaves-loop.mp3',null,{gain:0,loop:true})}
 active=here&&!inCabin;if(wind&&(!here||inCabin)){wind.stop(.6);wind=null}if(wind)wind.gain=hush()||recovering?0:at.x< -15&&at.z<11?.046:at.z<14?.006*Math.max(0,at.z-8):at.z<39||at.z>55||Math.abs(at.x)>12?.036:.007
 flashClock[0]=-10;flashClock[1]=me.reduceFlashing?.24:1;flashClock[3]=0;$run.rule=$r;
 for(let t of $havingAt($s4, 'bellstorm')){const $h2=t;let $g2=$run.rule=$runs($run.thing=t);
  $run.rule=2;if(!here||inCabin){destroy(t);continue}
  let a=13+time.now-t.ends,s=a-5
  flashClock[0]=a;flashClock[2]=first?1:0
  if(s>=0&&!t.thundered){
   t.thundered=true;t.struckAt=time.now
   
   t.shadowed=t.rehearsal||$random()<1/100
   if(t.shadowed&&mainCamera?.rotation){
    const yaw=mainCamera.rotation.y,eye=mainCamera.at
    castFrame.set([eye.x,at.y-.9,eye.z,1,-Math.sin(yaw),-Math.cos(yaw),0,0]);gpu.writeBuffer(castFrame)
    if(!t.rehearsal)page.moment('There was no one casting that shadow',5,4)
   }
   if(!hush()&&!inCabin)sound('cdn/sfx-lightning-strike-overhead-sharp-thunder-crack-rolling-for-five-seconds.mp3',null,{from:.235,gain:first?.41:.32})
  }
  
  const age=time.now-(t.struckAt??time.now)
  let hold=.074;for(let tune of $havingAt($s5, 'stormTune'))hold=tune.stormTune.hold.value
  const pulse=s<0||age>hold+.22?0:Math.exp(-Math.max(0,age-hold)*24)*flashClock[1]
  flashClock[3]=pulse;t.light.lamp.intensity=1280*pulse;t.at.x=2.4
 if(s>.18&&!t.burst){t.burst=true;if(first)sound('cdn/sfx-crow-flock-flapping-wings-taking-flight-cawing.mp3',[1,0,9,41],{gain:2});if(first&&at.z>5)page.moment('The crows of Bellgrave',5,6)};$run.rule=$g2;
 };$run.rule=$r;$run.thing=$t;
 if(!flashClock[3]&&castFrame[3]){castFrame[3]=0;gpu.writeBuffer(castFrame)}
 gpu.writeBuffer(flashClock)
}finally{$run.rule=$r;$run.thing=$t}}
export const instances=d=>d<=.25?0:Math.floor(22*d*d)+6
export const vertexCount=18
export const bounds=112
export const shader=`
var<uniform> bellFlash:vec4f;
fn vertex(v:VertexInput,k:Thing,j:u32)->VertexOutput{
 var c:VertexOutput;let seed=hash(j,151u);let i=v.vertexIndex%18u;let flight=bellFlash.x;let f=max(0.,flight-5.-seed.y*.83);
 let s=select(1.,-1.,seed.x>.47);let from=vec3f((seed.z-.5)*18.,10.2+seed.y*2.,-3.);
 let point=from+vec3f(f*s*(1.+seed.w*4.),(2.+seed.x)*sin(min(1.65,f*.9))+f*(.36+seed.y),f*4.64);
 let id=i%9u;let wing=select(1.,-1.,i>8u);let flap=sin(f*21.+seed.w*76.);let wingA=vec3f(wing*.24,flap*.17,0.);let wingB=vec3f(wing*.51,flap*.37-.092,-.09);
 let tail=vec3f(0.,0.,-.27);let head=vec3f(0.,0.,.26);var bird=array<vec3f,9>(wingA,head,tail,wingA,wingB,vec3f(wing*.083,0.,-.17),tail,head,vec3f(.06*wing,.043,.05));
 c.at=vec3f(0.,0.,39.)+(point+bird[id]*smoothstep(0.,.12,f)*bellFlash.z)*vec3f(-1.,1.,-1.);return c;
}
fn fragment(c:VertexOutput)->vec4f{return vec4f(.003,.004,.008,1.);}`

;$run.rule=2;$module("bellstorm.js",$m,{"step":"tool","game":true});
