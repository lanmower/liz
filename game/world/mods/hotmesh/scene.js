import{me}from"../../../../spawn/net/players.mjs";import{mainCamera}from"../../../../spawn/draw/gpu.mjs";import{destroy,drop as $drop,havingAt as $havingAt,module as $module,spawnAt as $spawnAt}from"../../../../spawn/core/world.mjs";import{adds as $adds,run as $run,site as $site}from"../../../../spawn/core/run.mjs";import{runs as $runs}from"../../../../spawn/net/authority.mjs";import*as $m from"./scene.js";$run.rule=3;const $z=(v)=>{$run.add=0;return v};const $s0=$site("mods/hotmesh/scene.js",26,0),$s1=$site("mods/hotmesh/scene.js",80,1),$s2=$site("mods/hotmesh/scene.js",83,2),$s3=$site("mods/hotmesh/scene.js",93,3),$s4=$site("mods/hotmesh/scene.js",100,4),$s5=$site("mods/hotmesh/scene.js",103,5),$s6=$site("mods/hotmesh/scene.js",111,6);import {bindings,register,valid} from "./catalog.js"
const ITEM='mods/hotmesh/item', PERSONAL='mods/hotmesh/personal', STAGE='shown'
const history=[], ids=new Map(),future=[]
let next=0,placement=0
function ref(t,key,path){
 const identity=t
 if(!ids.has(identity))ids.set(identity,++next)
 register(path)
 return {t,key,path,readonly:key!==ITEM&&key!==PERSONAL&&(!me.builds||key!==STAGE&&t[key]!==true),id:ids.get(identity),privateView:key===ITEM&&t[key].privateView}
}
export function rootSpace(t){
 let place=t?.at?.space,depth=0
 while(place?.at&&depth++<32)place=place.at.space
 return typeof place==='number'?place:null
}
export function describe(t,across=false){
 if(!t||t['mods/hotmesh/turn']||t.player||!t.at||!t.at.space||!across&&rootSpace(t)!==(mainCamera?.hmParking||mainCamera?.at?.space))return null
 if(t[PERSONAL])return ref(t,PERSONAL,t[PERSONAL].path)
 if(t[ITEM]){const a=t[ITEM];return ref(t,ITEM,a.privateView?a.mine:a.path)}
 if(t[STAGE]&&t[STAGE].path!==undefined)return ref(t,STAGE,t[STAGE].path)
 for(const [key,path] of bindings)if(t[key]!==undefined&&t[key]!==false&&t[key]!==null)return ref(t,key,path)
 return null
}
export function collect(across=false){const $r=$run.rule,$t=$run.thing;try{
 const out=[]
 for(const t of $havingAt($s0, 'at')){let $g0=$run.rule=$runs($run.thing=t);
  const a=describe(t,across);if(!a||!a.path||!a.path.startsWith('mesh:')&&!valid(a.path))continue
  a.parent=t.at.space?.at?t.at.space:null;$run.rule=2;a.space=rootSpace(t);if(!a.space)continue;a.remote=a.space!==(mainCamera?.hmParking||mainCamera?.at?.space);if(a.remote)a.readonly=true
  out.push(a);$run.rule=$g0;
 };$run.rule=$r;$run.thing=$t;
 return out
}finally{$run.rule=$r;$run.thing=$t}}
function write(a,path,priv=false){const $r=$run.rule,$t=$run.thing;try{
 const {t,key}=a
 if(key===STAGE){t[key].path=path;return}
 if(key===PERSONAL){t[key].path=path;return}
 if(key===ITEM){
  const d=t[key]
  $run.rule=2;if(!me.builds){d.privateView=priv;d.mine=priv?path:''}else d.path=path
  return
 }
 
 if(path===a.path){if(t[ITEM])$drop(t, ITEM);t[key]=true}
 else {t[key]=false;t[ITEM]={source:key,original:a.path,path,height:1}}
}finally{$run.rule=$r;$run.thing=$t}}
export function undoBlockers(){const op=history[history.length-1];return op?op.filter(e=>!validBefore([e])).length:0}
function validBefore(op){
 return op.every(e=>{const now=describe(e.a.t);return now&&now.path===e.after&&(!e.spawned||now.key===e.a.key)})
}
export function edit(rows,to){const $r=$run.rule,$t=$run.thing;try{
 if(!rows.length||rows.some(a=>{if(a.readonly||a.path.startsWith('mesh:')||to.startsWith('mesh:'))return true;const now=describe(a.t);return !now||now.path!==a.path||now.key!==a.key}))return null
 const op=rows.map(a=>({a,after:to}))
 $run.rule=2;for(const {a} of op)write(a,to,true)
 return op
}finally{$run.rule=$r;$run.thing=$t}}
export function pendingUndo(){const op=history[history.length-1];if(!op)return '';return (op[0].spawned?'place':op[0].after?'swap':'remove')+' ×'+op.length}
export function commit(op){future.length=0;history.push(op);if(history.length>40)history.shift()}
export function canUndo(){return history.length>0}
export function reverse(op){const $r=$run.rule,$t=$run.thing;try{
 if(!op||!validBefore(op))return false
 $run.rule=2;for(const {a,spawned} of op){if(spawned)destroy(a.t);else write(a,a.path,a.privateView)}
 return true
}finally{$run.rule=$r;$run.thing=$t}}
export function undo(){const $r=$run.rule,$t=$run.thing;try{const op=history[history.length-1];$run.rule=2;if(!reverse(op))return false;history.pop();if(!op[0].spawned)future.push(op);else future.length=0;return true}finally{$run.rule=$r;$run.thing=$t}}
export function canRedo(){return future.length>0}
export function redo(){const $r=$run.rule,$t=$run.thing;try{
 const op=future[future.length-1];if(!op)return false
 const rows=op.map(e=>describe(e.a.t))
 if(rows.some((a,i)=>!a||a.path!==op[i].a.path||a.key!==op[i].a.key||a.privateView!==op[i].a.privateView||a.readonly))return false
 $run.rule=2;for(let i=0;i<op.length;i++)write(rows[i],op[i].after,true)
 future.pop();history.push(op);return true
}finally{$run.rule=$r;$run.thing=$t}}
let pending=[],proposalSpace=null
export function turnPlacement(){const $r=$run.rule,$t=$run.thing;try{$run.rule=2;for(const q of pending){$z(q.yaw+=$adds(Math.PI/4));q.ghost.rotation.y=q.yaw};$run.rule=$r;}finally{$run.rule=$r;$run.thing=$t}}
export function cancelPlace(){const $r=$run.rule,$t=$run.thing;try{$run.rule=2;for(const q of pending)if(q.ghost.at)destroy(q.ghost);pending=[];proposalSpace=null;$run.rule=$r;}finally{$run.rule=$r;$run.thing=$t}}
export function propose(paths){const $q=$run.rule,$t=$run.thing;let $r=$q;try{
 const camera=mainCamera;if(!camera?.at||!paths.length||paths.some(p=>!valid(p)))return false
 $run.rule=2;cancelPlace();const p=camera.at,at=camera.hmParking?{x:p.x,y:p.y,z:p.z,space:camera.hmParking}:p,yaw=camera.rotation?.y||0,si=Math.sin(yaw),co=Math.cos(yaw)
 let floor=at.y-1.45,dist=3,studio=false
 for(const t of $havingAt($s1, 'at'))if(t[STAGE]?.path!==undefined&&t.at.space===at.space){floor=t.at.y-t.size.y*.5;dist=Math.max(1.8,Math.hypot(at.x-t.at.x,at.z-t.at.z));studio=true;break}
 proposalSpace=at.space
 const occupied=[]
 for(const t of $havingAt($s2, 'at'))if(t.at.space===at.space&&(t.player||t[ITEM]||t[PERSONAL]||t[STAGE]))occupied.push([t.at.x,t.at.z])
 let n=0
 for(const path of paths){let pos=null
  for(let trial=0;trial<120;trial++){
   const i=n++, x=(i%2?1:-1)*(1.12+(Math.floor(i/2)%4)*1.08),z=dist+(Math.floor(i/8)%2?-1:1)*Math.ceil(Math.floor(i/8)/2)*1.14
   const X=at.x-si*z+co*x,Z=at.z-co*z-si*x
   if(studio&&(Math.abs(X)>6.2||Math.abs(Z)>6.2)||occupied.some(([xx,zz])=>Math.hypot(xx-X,zz-Z)<1.02))continue
   pos=[at.space,X,floor,Z];occupied.push([X,Z]);break
  }
  if(!pos){cancelPlace();return false}
  const ghost=$spawnAt($s3, {at:pos,size:[1,1,1],rotation:[0,yaw,0],passable:true,'mods/hotmesh/ghost':{path}})
  pending.push({ghost,path,pos,yaw:yaw+Math.PI});ghost.rotation.y=yaw+Math.PI
 }
 return true
}finally{$run.rule=$q;$run.thing=$t}}
export function place(){const $r=$run.rule,$t=$run.thing;try{
 if(!pending.length||(mainCamera?.hmParking||mainCamera?.at?.space)!==proposalSpace)return false
 for(const t of $havingAt($s4, 'player','at'))if(t.at.space===proposalSpace&&pending.some(q=>Math.hypot(q.pos[1]-t.at.x,q.pos[3]-t.at.z)<.85))return false
 const op=[],prop=me.builds?ITEM:PERSONAL
 $run.rule=2;for(const {path,pos,yaw} of pending){
  const t=$spawnAt($s5, {at:pos,size:[1,1,1],rotation:[0,yaw,0],passable:true,[prop]:{path,original:path,height:1}})
  op.push({a:{t,key:prop},after:path,spawned:true})
 }
 cancelPlace();commit(op);return true
}finally{$run.rule=$r;$run.thing=$t}}

export function protectedPaths(){
 const used=new Set()
 for(const t of $havingAt($s6, 'at')){
   if(t[STAGE])used.add(t[STAGE].path)
   for(const key of [PERSONAL,ITEM])if(t[key]){used.add(t[key].path);used.add(t[key].original);used.add(t[key].mine)}
   for(const [key,p] of bindings)if(t[key])used.add(p)
 }
 for(const op of [...history,...future])for(const e of op){used.add(e.after);used.add(e.a.path)}
 return used
}

;$run.rule=2;$module("mods/hotmesh/scene.js",$m,{"game":true});
