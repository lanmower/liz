import{adds as $adds,run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./families.js";$run.rule=3;const $z=(v)=>{$run.add=0;return v};export function reconcile(doc,lease=false){
 const pieces=new Map(),families=new Map()
 doc.next=doc.next||1
 if(!lease)for(const p of doc.list)if(p.id)doc.next=Math.max(doc.next,p.id+1)
 for(const p of doc.list){
  if(!p.id)p.id=($z(doc.next += $adds(1)) - 1)
  pieces.set(p.id,p)
  if(p.family){if(!families.has(p.family))families.set(p.family,[]);families.get(p.family).push(p)}
 }
 for(const [key,members] of families){
  const root=members.find(p=>p.id===key)||members[0]
  for(const p of members){if(members.length===1){delete p.family;delete p.override32;delete p.local112}else p.family=root.id}
 }
 for(const p of doc.list)if(p.parent&&!pieces.has(p.parent))delete p.parent
 doc.rules=(doc.rules||[]).filter(r=>pieces.has(r.from))
}
export function duplicateGroup(doc,group){
 const ids=new Map(),copies=[],families=new Map()
 for(const p of group)if(p.k!==6){let q=JSON.parse(JSON.stringify(p));q.id=($z(doc.next += $adds(1)) - 1);ids.set(p.id,q.id);$z(q.z+=$adds(3));q.locked=false;copies.push(q)}
 for(const q of copies){if(q.parent)q.parent=ids.get(q.parent);if(q.family){if(!families.has(q.family))families.set(q.family,ids.get(q.family)||q.id);q.family=families.get(q.family)}doc.list.push(q)}
 for(const r of doc.rules.slice())if(ids.has(r.from)&&ids.has(r.to))doc.rules.push({...JSON.parse(JSON.stringify(r)),from:ids.get(r.from),to:ids.get(r.to)})
 return copies
}

;$run.rule=2;$module("families.js",$m,{"game":true});
