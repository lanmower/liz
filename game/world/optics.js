import{gpu,mainCamera}from"../../spawn/draw/gpu.mjs";import{run as $run,site as $site}from"../../spawn/core/run.mjs";import{havingAt as $havingAt,module as $module}from"../../spawn/core/world.mjs";import*as $m from"./optics.js";$run.rule=3;const $s0=$site("optics.js",38,0);
export const axis=new Float32Array(8)
let yaw=0,pitch=0,weight=0,gait=0,reach=0,life=0
const bound=(x,k)=>Math.max(-k,Math.min(x,k))
export function stow(){life=0;weight=0;if(axis[3]){axis[3]=0;gpu.writeBuffer(axis)}}
export function carry(light,p,h,dt,inside,on,tap){const $r=$run.rule,$t=$run.thing;try{
 const power=tap?.[0]??1,kick=tap?.[1]??0
 const {x,y,z}=p.at,m=p.motion.move,low=p.duckDrop||0
 const turn=h.look.turn,tilt=h.look.tilt
 const v=Math.min(1.35,Math.hypot(m.x,m.z)*.22)
 
 const entry=Math.max(0,Math.min(1,(z-35)/8,(5-Math.abs(x))/1.75))*(z<39?1:0)
 const step=1-Math.exp(-dt*10)
 reach+=((inside&&z<43?Math.max(entry,(z-35)/8):Math.max(entry,Number(inside)))-reach)*step
 weight+=(v-weight)*step
 gait+=Math.PI*dt*(1.96+1.38*Math.min(1,v))*Math.min(1,v*4)
 
 const brake=Math.exp(-dt*(20-low*5)),delta=yaw-turn
 yaw=turn+bound(Math.atan2(Math.sin(delta),Math.cos(delta))*brake,.091)*reach
 pitch=tilt+bound((pitch-tilt)*brake,.066)*reach
 life=on?life+dt:0
 const swing=Math.sin(gait)*weight,drop=Math.cos(gait*2)*weight
 const a=yaw+reach*.002*swing+.058*kick
 const b=pitch+reach*(.001*drop-.011)-.155*kick
 const f=.105+.086*Math.cos(tilt)
 const eye=mainCamera?.at
 const useEye=eye&&Math.hypot(eye.x-x,eye.z-z)<1.1&&Math.abs(eye.y-y)<1.6
 const X=useEye?eye.x:x-f*Math.sin(turn),Z=useEye?eye.z:z-f*Math.cos(turn),Y=useEye?eye.y:y+.77-low+.086*Math.sin(tilt)
 $run.rule=2;light.at=[1,X,Y,Z];light.rotation=[b,a,0]
 const lens=light.light.lamp;$run.rule=$r;
 lens.range=inside?19.25:13
 lens.angle=.97-.10*reach
 lens.castShadow=false
 lens.intensity=on?.67*power*((z<9?3.6:6+reach*(-.4+.476*Math.exp(-life*11)))):0
 axis[0]=X;axis[1]=Y;axis[2]=Z;axis[3]=on?.67*power*(inside||z>9?1:entry):0
 axis[4]=-Math.sin(a)*Math.cos(b);axis[5]=Math.sin(b);axis[6]=-Math.cos(a)*Math.cos(b)
 axis[7]=11.9
 for(const t of $havingAt($s0, "torchTune")){axis[7]=t.torchTune.reach.value;break}
 gpu.writeBuffer(axis)
}finally{$run.rule=$r;$run.thing=$t}}

;$run.rule=2;$module("optics.js",$m,{"game":true});
