import{WeakMap}from"../../spawn/core/weak.mjs";import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./cellKit.js";$run.rule=3;import {plan} from "./cellPlan.js"
const partRegistry=new WeakMap()

export function assemble(m,lod,t,id,key,draw){
 const batch=plan[key][id-1]
 if(!batch)return draw(m,lod,t)
 for(const [a,d,r,s,at] of batch){
  if(key!=='mailroad'&&(key!=='bellgrounds'||a.kind<6)){draw(m,lod,{[key]:a,at,transform:[d,r,s]});continue}
  let cache=partRegistry.get(draw);if(!cache){cache=new Map();partRegistry.set(draw,cache)}
  const token=JSON.stringify(a);let template=cache.get(token)
  if(!template){template=part=>draw(part,1,{[key]:a});cache.set(token,template)}
  m.instance(template,...d,r,s)
 }
}
export function place(g,t){if(t.transform){const [d,r,s]=t.transform;g.translate(...d).rotate(...r).scale(...s)}}

;$run.rule=2;$module("cellKit.js",$m,{"game":true});
