import{run as $run}from"../../../../spawn/core/run.mjs";import{module as $module}from"../../../../spawn/core/world.mjs";import*as $m from"./proposal.js";$run.rule=3;import {encode,enqueue} from "./request.js"
import {batchId} from "./queue.js"


export const schema={owner:'player',serial:'u32',mode:'text',hmBudget:'u32',batch:'text',hmStyle:'u8',tuning:'u32',state:'u8',dispatch:'bool',forwarded:'bool',copies:'u32',indexed:'bool'}
export const looks=['Preserve the design and refine small details','Hand-painted fantasy miniature','Weathered and overgrown','Polished ceramic with gold inlay']
export const ticket=(mode,n)=>mode==='optimize'?batchId(n):'guest'+n.toString().padStart(10,'0')
export const brief=(mode,tuning,words)=>encode(mode==='remesh'||mode==='optimize'?'tune'+(tuning||0):words?.trim()||looks[0])


export function step(t,dt=$run.dt){
 const p=t['mods/hotmesh/proposal']
 if(!p.dispatch||p.forwarded||p.state!==1||!p.batch||!p.mode)return
 p.forwarded=true
 if(!p.serial||!enqueue({serial:p.serial,ticket:p.mode==='optimize'?'optimize':ticket(p.mode,p.serial),mode:p.mode,batch:p.batch,hmBudget:p.hmBudget,edit:brief(p.mode,p.tuning,looks[p.hmStyle])}))p.state=4
}

;$run.rule=2;$module("mods/hotmesh/proposal.js",$m,{"step":"each","game":true});
