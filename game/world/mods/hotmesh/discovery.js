import{run as $run}from"../../../../spawn/core/run.mjs";import{module as $module}from"../../../../spawn/core/world.mjs";import*as $m from"./discovery.js";$run.rule=3;
const normal=s=>String(s||'').toLowerCase().replace(/[-_]+/g,' ').replace(/\s+/g,' ').trim()
const natural=new Intl.Collator(undefined,{numeric:true,sensitivity:'base'})
export const compareNames=(a,b)=>natural.compare(a,b)
export const facets={type:['Any','Original','Version','Rigged','Static','Design'],size:['Any','<1 MiB','1–4 MiB','4+ MiB'],tris:['Any','≤4k','4–9k','9–20k','>20k'],map:['Any','≤1k','2k','4k+','None']}
export const blank=()=>({type:0,size:0,tris:0,map:0})
export const active=f=>Object.keys(facets).filter(k=>f[k])
export function eligible(a,f){
 const d=a.stats
 if(f.type&&![true,!a.raw&&!a.procedural,!!a.raw,d?.joints>0,d?.joints===0,!!a.procedural][f.type])return false
 if(f.size&&(!d||1+Number(d.bytes>=1048576)+Number(d.bytes>=4194304)!==f.size))return false
 if(f.tris&&(!d||1+Number(d.tris>4000)+Number(d.tris>9000)+Number(d.tris>20000)!==f.tris))return false
 if(f.map){if(!d||d.maps.some(m=>!m))return false;const n=Math.max(0,...d.maps.map(m=>Math.max(m[0],m[1])));if((n===0?4:n<=1024?1:n<=2048?2:3)!==f.map)return false}
 return true
}
export function query(text){
 const parts=(text.trim().match(/-?"[^"]+"|\S+/g)||[]).map(p=>[p.startsWith('-'),normal(p.replace(/^-/,'').replace(/"/g,'').replace(/^.*?\/?cdn\//,'cdn/'))])
 return words=>{if(!parts.length)return true;const w=normal(words);return parts.every(([skip,p])=>w.includes(p)!==skip)}
}
export function suggest(text,all){
 const word=normal(text);if(word.length<3||word.length>32)return ''
 let best=3,hit='';const seen=new Set()
 for(const a of all){for(const v of normal(a.name).split(' ')){
  if(seen.has(v)||Math.abs(word.length-v.length)>=best||v.length<3)continue
  seen.add(v);let row=Array.from({length:v.length+1},(_,i)=>i)
  for(let j=1;j<=word.length;j++){const prev=row;row=[j];for(let i=1;i<=v.length;i++)row.push(Math.min(prev[i]+1,row[i-1]+1,prev[i-1]+(v[i-1]!==word[j-1]?1:0)))}
  const d=row[v.length];if(d>0&&d<best){best=d;hit=v}
  if(seen.size>4000)return hit
 }}return hit
}
export function sortBy(a,b,field,rev,counts){
 const value=e=>field==='name'?e.name:field==='placed'?counts.get(e.path)||0:field==='version'?e.tag:field==='tex'?e.stats&&e.stats.maps.every(Boolean)?e.stats.maps.reduce((n,m)=>n+m[2],0):null:e.stats?.[field]
 const x=value(a),y=value(b)
 if(x==null||y==null)return (x==null?1:0)-(y==null?1:0)
 return (rev?-1:1)*(typeof x==='number'?x-y:natural.compare(x,y))
}

;$run.rule=2;$module("mods/hotmesh/discovery.js",$m,{"game":true});
