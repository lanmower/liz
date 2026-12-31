import{gpu,mainCamera}from"../../spawn/draw/gpu.mjs";import{me}from"../../spawn/net/players.mjs";import{pointer}from"../../spawn/device/device.mjs";import{destroy,module as $module,spawnAt as $spawnAt,time}from"../../spawn/core/world.mjs";import{run as $run,site as $site}from"../../spawn/core/run.mjs";import*as $m from"./sightRing.js";$run.rule=3;const $s0=$site("sightRing.js",17,0),$s1=$site("sightRing.js",18,1),$s2=$site("sightRing.js",19,2),$s3=$site("sightRing.js",20,3),$s4=$site("sightRing.js",21,4),$s5=$site("sightRing.js",22,5),$s6=$site("sightRing.js",23,6);

import {rows} from "./sightRows.js"
export const schema='bool',local=true
const cells=new Map(),resident=new Map()
let lastX=Infinity,lastZ=Infinity,lastCheck=-1,lastReach=0
for(const row of rows){
 const id=65536*Math.floor(row.at[1]/24)+Math.floor(row.at[3]/24)
 if(!cells.has(id))cells.set(id,[])
 cells.get(id).push(row)
}
function make(row){
 const base={sightRing:true,passable:true,at:row.at}
 if(row.rotation)base.rotation=row.rotation
 if(row.size)base.size=row.size
 if(row.color)base.color=row.color
 if(row.winterwalk!==undefined)return $spawnAt($s0, {...base,winterwalk:row.winterwalk})
 if(row.lostacre!==undefined)return $spawnAt($s1, {...base,lostacre:row.lostacre})
 if(row.windbreak!==undefined)return $spawnAt($s2, {...base,windbreak:row.windbreak})
 if(row.greylamp!==undefined)return $spawnAt($s3, {...base,greylamp:row.greylamp})
 if(row.yewyard!==undefined)return $spawnAt($s4, {...base,yewyard:row.yewyard})
 if(row.bellgrounds)return $spawnAt($s5, {...base,bellgrounds:row.bellgrounds})
 return $spawnAt($s6, {...base,'light/lamp':row['light/lamp']})
}
export function step(){const $r=$run.rule,$t=$run.thing;try{
 const a=mainCamera?.at
 if(!a||a.space!==1)return
 const x=a.x,z=a.z,far=me.god||x< -48
 const indoors=Math.abs(x)<13&&z>39&&z<64.5
 const lightDevice=pointer.touch||gpu.benchmark>3
 const reach=far?124:indoors?(a.y<0?20:lightDevice?36:45):lightDevice?48:66
 if(reach===lastReach&&Math.abs(x-lastX)+Math.abs(z-lastZ)<2&&time.now-lastCheck<1)return
 lastX=x;lastZ=z;lastCheck=time.now;lastReach=reach
 const halo=reach+10,r=Math.ceil(reach/24)
 $run.rule=2;for(const [o,t] of resident){const u=o.at[1]-x,v=o.at[3]-z;if(u*u+v*v>halo*halo){destroy(t);resident.delete(o)}}
 const id=65536*Math.floor(x/24)+Math.floor(z/24)
 for(let i=-r;i<=r;i++)for(let j=-r;j<=r;j++){
  const todo=cells.get(id+i*65536+j);if(!todo)continue
  for(const o of todo){if(resident.has(o))continue
   const u=o.at[1]-x,v=o.at[3]-z
   if(u*u+v*v<=reach*reach)resident.set(o,make(o))
  }
 };$run.rule=$r;
}finally{$run.rule=$r;$run.thing=$t}}

;$run.rule=2;$module("sightRing.js",$m,{"step":"tool","game":true});
