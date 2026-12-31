import{destroy,later as $later,module as $module,spawnAt as $spawnAt,time}from"../../../../spawn/core/world.mjs";import{me}from"../../../../spawn/net/players.mjs";import{files,pointer,pointers}from"../../../../spawn/device/device.mjs";import{adds as $adds,run as $run,site as $site}from"../../../../spawn/core/run.mjs";import*as $m from"./inspector.js";$run.rule=3;const $z=(v)=>{$run.add=0;return v};const $s0=$site("mods/hotmesh/inspector.js",136,0),$s1=$site("mods/hotmesh/inspector.js",211,1),$s2=$site("mods/hotmesh/inspector.js",230,2),$s3=$site("mods/hotmesh/inspector.js",231,3);import {stored} from "../../motion/stored.js"
import {play,stop} from "../../motion/motion.js"
let pose=null
export function clipChange(action){
 const p=pose;if(!p||!ticket||p.path!==ticket.path)return
 const names=p.r.clips;if(!names?.length)return
 if(action==='next'){if(p.id&&model)stop(model,p.id,0);p.i=(p.i+1)%names.length;p.phase=0;p.id=null;p.on=false}
 else if(action==='play')p.on=!p.on
 else{p.on=false;p.phase=(p.phase+action+1)%1}
 p.active=true;manual();if(mode===6){mode=neutral;wireOff();if(wire){destroy(wire);wire=null}}
}
function clipFrame(view,t,dt){
 if(!model||!view.clipNext&&pose?.path!==t.path)return
 if(!pose||pose.path!==t.path)pose={path:t.path,r:stored(t.path,undefined,true),i:0,phase:0,active:false,on:false}
 const p=pose,list=p.r.clips
 if(!list?.length){if(view.clipNext)view.clipNext.text=p.r.fault||list?'No clips':'Reading…';return}
 if(view.clipNext)view.clipNext.text=(p.i+1)+' · '+(list[p.i]||'Clip')+' ›'
 if(view.clipPlay)view.clipPlay.text=p.on?'Freeze':'Play'
 if(!p.active)return
 if(mode===6){if(p.id)stop(model,p.id,0);p.active=false;p.on=false;return}
 if(!p.id)p.id=p.r.motion(list[p.i],{loop:true})
 if(p.on)p.phase=(p.phase+Math.min(.1,time.now-(p.last??time.now))*.5)%1;p.last=time.now
 play(model,p.id,{here:true,start:time.now-p.phase,rate:1,fade:0})
 if(!p.on)play(model,p.id,{here:true,rate:0,fade:0})
 if(view.clipPlay)view.clipPlay.text=(p.on?'Stop ':'▶ ')+Math.round(p.phase*100)+'%'
}
import {measureShape} from "./inspectShape.js"
import {setGauge,clearGauge,visible} from "./monitor.js"
import {wireOn,wireOff} from "./filament.js"



const cache=new Map(),homeEye=()=>[0,0,3],vel=[0,0,0,0]
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),half=Math.PI/2
const views=['front','side','back','top'],modes=['Dark','Light','Checker','Grazing','Clay','Measure','Wire']
let screen,model,wire,padKeys,ticket=null,serial=0,revision=14
let angle=Math.PI,tilt=.12,scale=1,spin=true,spinSet=false,mode=0,neutral=0,precise=false
let eye=homeEye(),yaw=0,pitch=0,armed=true,saved=null,drag=null,pinch=null,message='',ttl=0
const say=(text,seconds=1.8)=>{message=text;ttl=seconds}
const halt=()=>{vel.fill(0);drag=null;pinch=null}
function home(){halt();eye=homeEye();yaw=pitch=0;saved=null;armed=true}
function initial(){angle=ticket?.shape?.angle??Math.PI;tilt=ticket?.shape?.tilt??.12}
function manual(){spin=false;spinSet=true}
export function rotate(){spin=!spin;spinSet=true;if(saved)saved.spin=spin}
export function zoom(f){
 if(!f){home();scale=1;say('Fit · drag to turn',1)}
 else scale=clamp(scale*f,.25,6)
}
export function flightActive(){return !!ticket?.shape&&armed}
function leaveFlight(){
 if(!flightActive())return false
 if(saved){({angle,tilt,scale,yaw,pitch,eye,spin}=saved);saved=null}
 armed=false;halt();say('View restored · click to fly',1.5);return true
}
export function control(key){const $r=$run.rule,$t=$run.thing;try{
 if(key==='escape')return leaveFlight()
 if(key==='precision'){precise=!precise;say(precise?'Precision · drag to pan':'Normal · drag to turn');return}
 if(key==='retry'){
  $run.rule=2;if(ticket){
   const keep=ticket.shape&&{scale,angle,tilt,spin,eye:[...eye],yaw,pitch,saved,armed}
   focus(ticket.path,true)
   if(keep){({scale,angle,tilt,spin,eye,yaw,pitch,saved,armed}=keep);ticket.oriented=true}
  }
  return
 }
 if(key==='light'||['wire','measure','grazing','clay','checker'].includes(key)){
  if(key==='light'){neutral=mode===1?0:1;mode=neutral}
  else{
   const next=modes.findIndex(v=>v.toLowerCase()===key)
   mode=next===mode?neutral:next
  }
  if(wire){destroy(wire);wire=null}
  wireOff();if(ticket)ticket.lines=null
  say(modes[mode]);return
 }
 if(key==='reset'){
  
  halt();initial();manual();say('Angle reset · distance kept');return
 }
 const i=views.indexOf(key)
 if(ticket&&i>=0)ticket.oriented=true
 if(i<0)return
 home();manual();angle=[Math.PI,half,0,Math.PI][i];tilt=i===3?half:0
 say(key[0].toUpperCase()+key.slice(1)+' · drag to turn')
}finally{$run.rule=$r;$run.thing=$t}}
function clearModel(){
 if(wire){destroy(wire);wire=null}
 if(model){destroy(model);model=null}
 if(screen){destroy(screen);screen=null;clearGauge()}
 wireOff()
}
function focus(path,retry=false){const $r=$run.rule,$t=$run.thing;try{
 if(ticket?.fallback&&mode===6)mode=neutral
 clearModel();if(saved)spin=saved.spin
 ticket=null;home();scale=1;ttl=0
 if(!path){if(mode===6)mode=neutral;$run.rule=2;if(padKeys){destroy(padKeys);padKeys=null}return}
 if(!spinSet)spin=!me.reduceMotion
 if(!retry&&mode===6)mode=neutral
 if(retry)cache.delete(path)
 const t=ticket={path,id:serial=serial%16000000+1,shape:cache.get(path),age:0,render:0,next:.22,reading:false,retry}
 if(t.shape){cache.delete(path);cache.set(path,t.shape)}
 if(path.startsWith('mesh:')){
  t.design=true;t.shape={fit:.72,angle:Math.PI-.45,tilt:.48,origin:[0,0,0],y:1,axis:0};initial();return
 }
 if(!/^cdn\/[\w.-]+\.glb$/.test(path))t.error='Unavailable'
 else if(!t.shape){t.estimate=true;t.shape={fit:.72,angle:Math.PI-.24,tilt:.12,origin:[0,0,0],y:1,axis:0}}
 initial()
}finally{$run.rule=$r;$run.thing=$t}}
function failure(e){
 const msg=String(e?.message||e||'')
 if(/not found|unavailable|missing|404|410|does not exist/i.test(msg))return 'Unavailable'
 if(/network|connect|timeout|fetch|offline|interrupted/i.test(msg))return 'Connection lost'
 return 'Read failed'
}
function read(t){
 t.reading=true
 files.bytes(t.path).then(bytes=>{
  if(t!==ticket||t.error)return
  if(!bytes?.byteLength){t.error='Unavailable';return}
  try{t.shape=measureShape(bytes);t.estimate=false}catch(e){t.error='Invalid GLB';return}
  
  if(bytes.byteLength<=8388608)t.bytes=bytes
  cache.set(t.path,t.shape)
  if(cache.size>24)cache.delete(cache.keys().next().value)
  if(!t.oriented)initial()
 }).catch(e=>{if(t===ticket&&!t.error)t.error=failure(e)})
}
function lines(t){
 const request=t.lines={started:t.age}
 const source=t.bytes?Promise.resolve(t.bytes):files.bytes(t.path)
 Promise.all([source,$later("mods/hotmesh/inspectWire.js", () => import("./inspectWire.js"))]).then(([b,r])=>{
  if(t!==ticket||request!==t.lines||request.error||mode!==6)return
  try{
   const count=wireOn(r.triangles(b),t.shape.axis)
   if(!count)throw Error('empty')
   wire=$spawnAt($s0, {'mods/hotmesh/filament':{count},at:[18745,0,0,0],rotation:[0,0,0],size:[1,1,1],passable:true})
   request.count=count
  }catch(e){request.error='Wire unavailable'}
 }).catch(()=>{if(t===ticket&&request===t.lines)request.error='Wire read failed'})
}
function stepProbe(t,dt){
 t.render+=dt
 if(t.seen||t.unknown||t.probing||t.render<t.next)return
 t.probing=true;t.next=t.render+(t.render>2?1:.24)
 visible(t.id).then(ok=>{if(t===ticket){t.probing=false;t.seen=ok===true;t.unknown=ok===null}}).catch(()=>{if(t===ticket){t.probing=false;t.unknown=true}})
}


function fly(k,dt,fine){
 const axis=(p,n)=>Number(k[p].held)-Number(k[n].held)
 const input=[axis('d','a'),axis('up','down'),axis('w','s'),axis('q','e')]
 if(input.some(Boolean)){
  if(!saved)saved={angle,tilt,scale,yaw,pitch,eye:[...eye],spin}
  spin=false;ttl=0
 }
 const ramp=me.reduceMotion?1:1-Math.exp(-dt*14)
 for(let i=0;i<4;i++)vel[i]+=(input[i]-vel[i])*ramp
 if(!saved)return
 angle+=vel[3]*dt*(fine?.48:2.2)
 
 
 const speed=dt*scale*(fine?.26:1.35)/Math.max(1,Math.hypot(vel[0],vel[1],vel[2]))
 const f=vel[2]*Math.cos(pitch)
 eye[0]+=speed*(Math.cos(yaw)*vel[0]-Math.sin(yaw)*f)
 eye[1]+=speed*(vel[1]+vel[2]*Math.sin(pitch))
 eye[2]-=speed*(Math.sin(yaw)*vel[0]+Math.cos(yaw)*f)
}
function pan(dx,dy,side){
 const s=Math.sin(yaw),c=Math.cos(yaw),p=Math.sin(pitch),q=Math.cos(pitch)
 const depth=Math.max(.04,s*q*eye[0]-p*eye[1]+c*q*eye[2]),unit=.333*depth/side
 eye[0]+=unit*(-dx*c+dy*s*p);eye[1]+=unit*dy*q;eye[2]+=unit*(dx*s+dy*c*p)
}
function gesture(view,x,y,side,dt,fine){const $r=$run.rule,$t=$run.thing;try{
 const pad=view.pad.press
 if(!pad.held){
  $run.rule=2;if(drag?.cube&&!drag.moved&&!pinch){
   const face=tilt>1.3?3:Math.abs(Math.cos(angle))<.7?1:Math.cos(angle)>0?2:0
   control(views[(face+1)%4])
  }
  drag=null;pinch=null
  if(spin)angle+=dt*.52
  return
 }
 const u=pointer.x,v=pointer.y
 if(pointer.touch){
  const fingers=pointers.filter(p=>(p.buttons||p.down)&&Math.max(Math.abs(p.x-x),Math.abs(p.y-y))<=side*.55)
  if(fingers.length===2){
   const [a,b]=fingers,mx=(a.x+b.x)/2,my=(a.y+b.y)/2,d=Math.max(8,Math.hypot(a.x-b.x,a.y-b.y))
   if(pinch){
    const old=scale;zoom(d/pinch.d)
    
    
    const dScale=scale/old-1,span=.333*Math.max(.04,eye[2])/side
    pan(mx-pinch.mx-(pinch.mx-x+eye[0]/span)*dScale,my-pinch.my-(pinch.my-y-eye[1]/span)*dScale,side);manual()
   }
   drag=null;pinch={mx,my,d};return
  }
 }
 pinch=null
 if(!drag){drag={u,v,cube:side>=156&&Math.hypot(u-x+side/2-26,v-y+side/2-26)<24};return}
 const dx=u-drag.u,dy=v-drag.v
 if(dx===0&&dy===0)return
 $run.rule=2;drag.u=u;drag.v=v;drag.moved=true
 if(saved&&!pointer.touch){
  const sensitivity=.72/side*(fine?.36:1)*(me.lookSensitivity||1)
  yaw-=dx*sensitivity;pitch=clamp(pitch-dy*sensitivity*(me.invertY?-1:1),-half,half)
 }else if(fine){pan(dx,dy,side);manual()}
 else{angle+=dx*5/side;tilt=clamp(tilt+dy*4/side,-half,half);manual()};$run.rule=$r;
}finally{$run.rule=$r;$run.thing=$t}}
function act(view,x,y,side,dt){const $r=$run.rule,$t=$run.thing;try{
 $run.rule=2;if(!padKeys)padKeys=$spawnAt($s1, {player:me,'mods/hotmesh/flight':{}})
 const k=padKeys['mods/hotmesh/flight']
 if(view.typing||view.menu||view.blocked){halt();return 'Paused · editing'}
 if(view.pad.press.pressed){armed=true;ttl=0}
 if(k?.exit.pressed&&armed){leaveFlight();return message}
 const fine=precise||k?.precise.held
 if(k&&armed)fly(k,dt,fine)
 gesture(view,x,y,side,dt,fine)
 if(saved)return (fine?'Fine':'Fly')+' · drag to look · Esc restores'
 if(!armed)return 'Click preview to fly'
 if(fine)return 'Precision · drag to pan'
 return pointer.touch?'Drag to turn · pinch to zoom':'WASD fly · Q/E turn · ⇧ pan'
}finally{$run.rule=$r;$run.thing=$t}}
function present(t,x,y,side){const $r=$run.rule,$t=$run.thing;try{
 const a=Math.cos(angle),b=Math.sin(angle),c=Math.cos(tilt),s=Math.sin(tilt),k=t.shape.fit*scale
 
 const turn=[Math.asin(clamp(s*a,-1,1)),Math.atan2(b,c*a),Math.atan2(s*b,c)]
 if(1-Math.abs(s*a)<1e-12){turn[1]=a<0?Math.PI:0;turn[2]=0}
 const size=t.dim?t.dim.map(n=>n*k):[k,k,k]
 $run.rule=2;if(!model)model=$spawnAt($s2, {...(t.design?{[t.path.slice(5)]:true}:{}),'mods/hotmesh/turn':{path:t.path,eye,look:[pitch,yaw]},at:[18745,0,0,0],size,rotation:turn,passable:true});$run.rule=$r;
 if(!screen)screen=$spawnAt($s3, {'mods/hotmesh/monitor':true,at:[0,x,y,30001],size:[side,side,2]})
 screen.at.x=x;screen.at.y=y;screen.size=[side,side,2]
 const cam=model['mods/hotmesh/turn'];$run.rule=2;cam.eye=eye;cam.look=[pitch,yaw]
 model.size=size;model.rotation=turn
 if(wire){wire.size=size;wire.rotation=turn}
 const measure=setGauge(mode,side,t.seen?0:t.id,[-a,-s*b,c*b],[0,c,s],[-b,s*a,-c*a],eye,yaw,pitch,k,t.shape)
 if(mode===5)return t.estimate?'Scale unavailable · Retry':measure;$run.rule=$r;
 if(mode===6){$run.rule=2;return t.lines?.error||(wire?'Wire · '+t.lines.count.toLocaleString()+' edges':'Reading wire…')}
 return ''
}finally{$run.rule=$r;$run.thing=$t}}
export function update(view,x,y,w,h,dt){const $r=$run.rule,$t=$run.thing;try{
 const path=view?.path||''
 if(revision||(ticket?.path||'')!==path){revision=0;focus(path)}
 const t=ticket
 if(!t)return
 const side=Math.floor(Math.min(w,h)),step=Math.max(0,dt||0)
 $z(t.age+=$adds(step));ttl-=step
 clipFrame(view,t,step)
 $run.rule=2;view.pause.text=spin?'Pause':'Spin';$run.rule=$r;
 if(side<28){clearModel();t.lines=null;view.keys.text='Enlarge to preview';halt();return}
 if(!t.shape){
  $run.rule=2;if(padKeys){destroy(padKeys);padKeys=null};$run.rule=$r;
  if(t.age>18&&!t.error)t.error='Timed out'
  if(t.error){view.keys.text=t.error+' · ⋯ Retry';return}
  if(!t.reading&&(t.retry||t.age>=.085))read(t)
  view.keys.text=t.age<2?'Loading preview…':'Loading · '+Math.floor(t.age)+' s · ⋯ Retry';return
 }
 if(t.estimate&&!t.reading&&t.age>.085)read(t)
 $run.rule=2;const input=act(view,x,y,side,Math.min(step,.06))
 if(!t.design&&!t.seen&&!t.unknown&&!t.probing&&t.render>4&&!t.recovered&&mode===neutral){
  t.recovered=true;home();initial();scale=1;mode=6;t.fallback=true
 };$run.rule=$r;
 if(mode===6){
  if(!t.lines)lines(t)
  else if(!wire&&!t.lines.error&&t.age-t.lines.started>15)t.lines.error='Wire timed out · Retry'
 }
 if(t.design){const v=view.source?.size,dim=v?[v.x,v.y,v.z]:[1,1,1];const span=Math.max(...dim,.001);t.dim=dim.map(d=>d/span);t.shape.y=span
  if(t.path==='mesh:room'&&view.source?.room===true){t.shape.fit=.038;t.shape.y=19}
 }
 $run.rule=2;const diagnostic=present(t,x,y,side);$run.rule=$r;
 stepProbe(t,step)
 clipFrame(view,t,step)
 $run.rule=2;view.pause.text=spin?'Pause':'Spin'
 view.keys.text=t.estimate&&t.error&&!t.seen?t.error+' · ⋯ Retry':t.fallback&&mode===6?(wire?'3D wire fallback · ⋯ Retry':'Missing view · ⋯ Retry'):!t.seen&&!t.unknown&&t.render>8?'No image · Fit / ⋯ Retry':!t.seen&&!t.unknown&&t.render>1?'Rendering… · ⋯ Retry':t.lines?.error|| (ttl>0?message:saved||view.typing||view.menu||view.blocked?input:diagnostic||input);$run.rule=$r;
}finally{$run.rule=$r;$run.thing=$t}}

;$run.rule=2;$module("mods/hotmesh/inspector.js",$m,{"game":true});
