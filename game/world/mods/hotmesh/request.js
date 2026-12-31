import{havingAt as $havingAt,module as $module,spawnAt as $spawnAt}from"../../../../spawn/core/world.mjs";import{run as $run,site as $site}from"../../../../spawn/core/run.mjs";import*as $m from"./request.js";$run.rule=3;const $s0=$site("mods/hotmesh/request.js",19,0),$s1=$site("mods/hotmesh/request.js",22,1),$s2=$site("mods/hotmesh/request.js",27,2),$s3=$site("mods/hotmesh/request.js",28,3),$s4=$site("mods/hotmesh/request.js",30,4),$s5=$site("mods/hotmesh/request.js",31,5),$s6=$site("mods/hotmesh/request.js",37,6);import {batchId,encoded,preset,supported} from "./queue.js"
export const schema={scanned:'bool',batch:'text',serial:'u32',asked:'u32',sent:'u32',ticket:'text',mode:'text',hmBudget:'u32',edit:'text',rejected:'text'}
export function encode(words){
 let hex='';for(const n of new TextEncoder().encode(words))hex+=n.toString(16).padStart(2,'0')
 return hex
}
export function eligible(mode,paths,budget){
 return ['remesh','clean','redraw','optimize'].includes(mode)&&preset(budget)&&paths.length>0&&
  (mode==='optimize'||paths.length<=(mode==='redraw'?1:16))&&new Set(paths).size===paths.length&&paths.every(supported)
}

export function enqueue(a){
 const paths=a.batch.split(',')
 if(a.mode==='create'){
  const token='create'+a.serial
  if(!a.serial||!a.edit.trim()||a.edit==='…'||new TextEncoder().encode(a.edit).length>480)return false
  if(a.ticket==='Batch'){
   if(paths.length<2||paths.length>16||paths.some(p=>!/^(mesh:[a-zA-Z0-9_/-]+|cdn\/[a-z0-9.-]+\.glb)$/.test(p)))return false
   $spawnAt($s0, {'mods/hotmesh/batch':{token,wake:true,sources:a.batch,brief:a.edit}});return true
  }
  if(['Remix','Preview'].includes(a.ticket)?!/^mesh:[a-zA-Z0-9_/-]+$/.test(a.batch):a.batch!=='new'||!['Procedural','Tripo'].includes(a.ticket))return false
  $spawnAt($s1, {'mods/hotmesh/create':{token,wake:true,design:a.edit,subject:a.batch,method:a.ticket}});return true
 }
 if(!eligible(a.mode,paths,a.hmBudget)||!encoded(a.edit)||!/^[a-z0-9]{8,32}$/.test(a.ticket))return false
 if(a.mode==='optimize'){
  if(!a.serial)return false
  for(const t of $havingAt($s2, 'mods/hotmesh/queue'))if(t['mods/hotmesh/queue'].serial===a.serial)return true
  $spawnAt($s3, {'mods/hotmesh/queue':{serial:a.serial,edit:a.edit,batch:a.batch,hmBudget:a.hmBudget}});return true
 }
 for(const t of $havingAt($s4, 'mods/hotmesh/bake'))if(t['mods/hotmesh/bake'].ticket===a.ticket)return true
 $spawnAt($s5, {'mods/hotmesh/bake':{wake:true,ticket:a.ticket,models:[a.ticket,a.mode,a.hmBudget,a.edit,...paths].join(' ')}})
 return true
}
export function step(t,dt=$run.dt){
 const a=t['mods/hotmesh/request']
 if(a.asked<=a.sent)return
 if(!a.batch&&a.mode==='scan'){a.sent=a.asked;$spawnAt($s6, {'mods/hotmesh/scan':{wake:true}});return}
 if(!a.batch||!a.mode||!a.ticket||!a.edit)return
 a.sent=a.asked
 if(!enqueue(a))a.rejected=a.mode==='create'?'create'+a.serial:a.mode==='optimize'?batchId(a.serial):a.ticket
}

;$run.rule=2;$module("mods/hotmesh/request.js",$m,{"step":"each","game":true});
