import{havingAt as $havingAt,module as $module,spawnAt as $spawnAt,time}from"../../../../spawn/core/world.mjs";import{adds as $adds,run as $run,site as $site}from"../../../../spawn/core/run.mjs";import*as $m from"./queue.js";$run.rule=3;const $z=(v)=>{$run.add=0;return v};const $s0=$site("mods/hotmesh/queue.js",16,0),$s1=$site("mods/hotmesh/queue.js",53,1);
export const schema={serial:'u32',current:'thing',batch:'text',hmBudget:'u32',edit:'text',page:'u32',started:'time',next:'time',error:'text',done:'bool'}
export const width=16
export const batchId=n=>'batch'+n.toString(16).padStart(8,'0')
export const part=(ticket,i)=>ticket+'p'+i
export const supported=p=>typeof p==='string'&&/^cdn\/(?:value\.[a-f0-9]{64}|model-[a-z0-9-]+)\.glb$/.test(p)
export const preset=n=>[4000,9000,20000].includes(n)
export const encoded=s=>/^([0-9a-f]{2}){1,480}$/.test(s)
export function problem(code){
 return ['refused','lost','blocked','limit','timeout','fits','invalid request','invalid receipt','missing receipt'].includes(code)?code:'worker error'
}


export function receipts(){
 const out=new Map()
 for(const t of $havingAt($s0, 'mods/hotmesh/results')){
  const raw=t['mods/hotmesh/results'];if(!raw)continue
  let rows;try{rows=JSON.parse(raw)}catch(e){continue}
  if(Array.isArray(rows))for(const r of rows)if(typeof r?.id==='string')out.set(r.id,r)
 }
 return out
}
export function checked(r,paths){
 if(!Array.isArray(r?.results)||r.results.length!==paths.length)return null
 const wanted=new Set(paths)
 for(const row of r.results){
  if(!wanted.delete(row?.src)||!['kept','ok','failed'].includes(row.state))return null
  if(row.state==='ok'&&!supported(row.path))return null
 }
 return wanted.size?null:r.results
}
export function step(t,dt=$run.dt){
 const q=t['mods/hotmesh/queue']
 if(q.done||!q.serial||!q.batch||!q.edit||time.now<q.next)return
 q.next=time.now+.8
 const all=q.batch.split(','),id=batchId(q.serial)
 if(!preset(q.hmBudget)||!encoded(q.edit)||new Set(all).size!==all.length||!all.every(supported)){
  q.error='invalid request';q.done=true;return
 }
 if(q.page){
  const key=part(id,q.page-1),r=receipts().get(key)
  if(!r){
   const a=q.current?.['mods/hotmesh/bake']
   if(a?.error&&a.error!=='waits'){q.error=problem(a.error);q.done=true}
   else if(time.now-q.started>7200){q.error='timeout';q.done=true}
   return
  }
  if(!checked(r,all.slice((q.page-1)*width,q.page*width))){q.error='invalid receipt';q.done=true;return}
 }
 const paths=all.slice(q.page*width,(q.page+1)*width)
 if(!paths.length){q.done=true;return}
 const ticket=part(id,q.page)
 q.current=$spawnAt($s1, {'mods/hotmesh/bake':{wake:true,ticket,models:[ticket,'remesh',q.hmBudget,q.edit,...paths].join(' ')}})
 $z(q.page += $adds(1));q.started=time.now
}

;$run.rule=2;$module("mods/hotmesh/queue.js",$m,{"step":"each","game":true});
