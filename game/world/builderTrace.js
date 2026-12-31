import{module as $module,on,spawnAt as $spawnAt,time}from"../../spawn/core/world.mjs";import{mainCamera}from"../../spawn/draw/gpu.mjs";import{me}from"../../spawn/net/players.mjs";import{canvas}from"../../spawn/device/device.mjs";import{run as $run,site as $site}from"../../spawn/core/run.mjs";import*as $m from"./builderTrace.js";$run.rule=3;const $s0=$site("builderTrace.js",4,0);
export const local=true
export const schema={running:'bool',active:'bool',page:'u32',count:'u32',data:'text'}
const recorder=$spawnAt($s0, {builderTrace:{}})
let poses=[],last='',shown=-1
$run.rule=2;on('frame',()=>{const $r=$run.rule,$t=$run.thing;try{
 const t=recorder.builderTrace,c=mainCamera
 if(!me.builds||!t||!c)return
 $run.rule=2;if(t.active){
  const p=c.at,r=c.rotation
  const point=JSON.stringify([p.space,p.x,p.y,p.z,r.x,r.y,r.z,c.camera,canvas.width,canvas.height])
  if(point!==last){last=point;poses.push([time.now,...JSON.parse(point)]);t.count=poses.length}
 }else last=''
 if(shown!==t.page||(!t.active&&shown>=0&&t.count!==recorder.presented)){
  shown=t.page;recorder.presented=t.count;t.data=JSON.stringify(poses.slice(shown*6,shown*6+6))
 };$run.rule=$r;
}finally{$run.rule=$r;$run.thing=$t}});$run.rule=3;

;$run.rule=2;$module("builderTrace.js",$m,{"game":true});
