import{module as $module,nearAt as $nearAt}from"../../../spawn/core/world.mjs";import{run as $run,site as $site}from"../../../spawn/core/run.mjs";import*as $m from"./rail.js";$run.rule=3;const $s0=$site("ww/rail.js",10,0);
const railBay=3.666
export function acrossIron(p,q){
 if(p.space!==1||Math.abs(p.y)>.28||Math.abs(q.y)>.28||Math.min(p.z,q.z)<21.96||Math.max(p.z,q.z)>25.52)return false
 return [railBay,-railBay].some(x=>(p.x-x)*(q.x-x)<0)
}

export function obstacles(p){
 const out=[]
 for(const b of $nearAt($s0, [p.space,p.x,p.y,p.z],10,'bellblock')){
  const a=b.at,s=b.size
  if(!s||a.space!==p.space||Math.abs(a.x-p.x)>s.x/2+4||Math.abs(a.z-p.z)>s.z/2+4)continue
  if(Math.abs(Math.abs(a.x)-railBay)<.002&&Math.abs(a.z-23.74)<.002){
   
   out.push([a.x,23.74,.125,2.215,1.155])
   for(const z of [21.31,26.17])out.push([a.x,z,.35,.35,1.9])
   continue
  }
  const y=a.y+s.y/2
  if(y>p.y+.1&&a.y-s.y/2<p.y+.28&&y-p.y<2.6)out.push([a.x,a.z,s.x/2,s.z/2,y])
 }
 return out
}

;$run.rule=2;$module("ww/rail.js",$m,{"game":true});
