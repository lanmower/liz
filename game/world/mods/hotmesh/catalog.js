import{havingAt as $havingAt,module as $module}from"../../../../spawn/core/world.mjs";import{run as $run,site as $site}from"../../../../spawn/core/run.mjs";import{runs as $runs}from"../../../../spawn/net/authority.mjs";import*as $m from"./catalog.js";$run.rule=3;const $s0=$site("mods/hotmesh/catalog.js",36,0);export const schema='text'
export const entries=new Map(), bindings=new Map()
export const catalog={version:0,indexed:false,files:[]}
export const valid=p=>typeof p==='string' && /^cdn\/[\w.-]+\.glb$/.test(p)
const title=p=>p.replace(/^cdn\/(model-)?/,'').replace(/\.glb$/,'').replace(/^value\.(......).*/,'Model $1').replace(/[-_]+/g,' ')
export function register(path,name=''){
  if(!valid(path)&&!/^mesh:[\w/-]+$/.test(path))return
  if(!entries.has(path))entries.set(path,{path,name:name||title(path),tag:'Model'})
  return entries.get(path)
}
export function index(rows){
  catalog.ready=rows.some(r=>r.repoFiles&&r.autoIndex>=7);catalog.textures=rows.find(r=>r.repoFiles)?.textures||{};catalog.files=rows.find(r=>r.repoFiles)?.repoFiles||[];const sizes=rows.find(r=>r.repoFiles)?.sizes||[];catalog.sizes=new Map(catalog.files.map((f,i)=>[f,sizes[i]]));const keep=[...entries.values()].filter(e=>e.session);entries.clear();bindings.clear()
  for(const r of rows){const a=register(r.path);if(!a)continue
    Object.assign(a,r);a.name=a.name||title(a.path)
    for(const key of a.props||[])bindings.set(key,a.path)
  }
  const count=new Map()
  for(const a of [...entries.values()])if(a.raw)register(a.raw)
  for(const a of entries.values()){
    let parent=a;const seen=new Set()
    while(parent.raw&&entries.has(parent.raw)&&!seen.has(parent.raw)){seen.add(parent.raw);parent=entries.get(parent.raw)}
    a.root=parent.path
    if(a.raw)a.label=a.name
  }
  for(const a of [...entries.values()].reverse())if(a.raw){
    const b=entries.get(a.root);if(!b||b===a)continue
    b.tag='Original';a.name=b.name
    const n=(count.get(a.root)||0)+1;count.set(a.root,n)
    a.tag=(a.kind==='redraw'?'Redraw ':a.kind==='clean'?'Clean ':'Optimized ')+n+(a.label.includes('8°')?' · 8°':'')+(/^\d{4}-\d{2}-\d{2}/.test(a.created||'')?' · '+a.created.slice(5,10):'')
  }
  for(const a of keep)if(!entries.has(a.path))entries.set(a.path,a)
  catalog.version++
}
let prev=''
export function refresh(){const $r=$run.rule,$t=$run.thing;try{
 for(const t of $havingAt($s0, 'mods/hotmesh/catalog')){let $g0=$run.rule=$runs($run.thing=t);const raw=t['mods/hotmesh/catalog'];if(!raw||raw===prev)return
   try{index(JSON.parse(raw));catalog.indexed=true;prev=raw}catch(e){} };$run.rule=$r;$run.thing=$t;
}finally{$run.rule=$r;$run.thing=$t}}
export function sizeText(n){return n==null?'—':n<1024?n+' B':n<1048576?(n/1024).toFixed(1)+' KiB':(n/1048576).toFixed(2)+' MiB'}
export function metrics(a,detail=false){
 if(!a)return ''
 if(a.procedural)return 'Script '+sizeText(catalog.sizes?.get(a.path.slice(5)+'.js'))+' · Runtime geometry · No GLB'
 const d=a.stats
 if(!d)return 'Size unknown · Tris unknown · Not measured'
 const dims=new Map();let total=0
 for(const m of d.maps){const key=m?m[0]+'×'+m[1]:'?';dims.set(key,(dims.get(key)||0)+1);if(m)total+=m[2]}
 const tex=[...dims].map(([k,n])=>k+(n>1?' ×'+n:'')).join(', ')||'No maps'
 return (detail?d.bytes.toLocaleString()+' B':sizeText(d.bytes))+' · '+d.tris.toLocaleString()+' tris · '+tex+(d.maps.length&&!dims.has('?')?' · '+(detail?sizeText(total)+' textures · ':'')+percent(total,d.bytes)+(detail?' of file':' tex'):'')
}
export const percent=(bytes,file)=>file?(100*bytes/file).toFixed(1)+'%':'—'

;$run.rule=2;$module("mods/hotmesh/catalog.js",$m,{"game":true});
