import{module as $module,on,time}from"../../spawn/core/world.mjs";import{WeakMap}from"../../spawn/core/weak.mjs";import{canvas}from"../../spawn/device/device.mjs";import{detail}from"../../spawn/draw/gpu.mjs";import{run as $run}from"../../spawn/core/run.mjs";import*as $m from"./oct.js";$run.rule=3;

import {capacity,batch,edge,levels,submit,record308} from "./plate.js"
const clip=(x,a,b)=>Math.max(a,Math.min(x,b)),sg=x=>x<0?-1:1
export function octCell(x,y,z,last,N){
 const f=N/Math.max(1e-8,Math.abs(x)+Math.abs(y)+Math.abs(z)),hold=(a,b)=>Math.abs(a-b)<(N===24?.63:.65)?b:Math.round(a)
 let u=hold(y>=0?x*f:sg(x)*(N-Math.abs(z)*f),last?.u),v=hold(y>=0?z*f:sg(z)*(N-Math.abs(x)*f),last?.v)
 let b=N-Math.abs(u)-Math.abs(v),a=b<0?sg(u)*(N-Math.abs(v)):u,c=b<0?sg(v)*(N-Math.abs(u)):v,h=Math.hypot(a,c),l=Math.hypot(a,b,c)
 
 
 const mag=Math.hypot(x,y,z)||1
 let score=(a*x+b*y+c*z)/(l*mag)
 if(score<.997){
  const U=u,V=v
  for(let i=Math.max(-N,U-1);i<=Math.min(N,U+1);i++)for(let j=Math.max(-N,V-1);j<=Math.min(N,V+1);j++){
   const B=N-Math.abs(i)-Math.abs(j),A=B<0?sg(i)*(N-Math.abs(j)):i,C=B<0?sg(j)*(N-Math.abs(i)):j,L=Math.hypot(A,B,C),q=(A*x+B*y+C*z)/(L*mag)
   if(q>score){score=q;u=i;v=j;a=A;b=B;c=C;l=L;h=Math.hypot(a,c)}
  }
 }
 return {u,v,id:(a+N)*(2*N+1)**2+(b+N)*(2*N+1)+c+N,axis:[a/l,b/l,c/l],right:h?[c/h,0,-a/h]:[1,0,0]}
}
export const defaults={reach:196,normal:73,flat:11,mip:-0.5,fps:12,poly:false,mips:true}
export function octSettings(d){let p=d.oct||{},s={};for(let k in defaults)s[k]=typeof p[k]===typeof defaults[k]?p[k]:defaults[k];s.reach=clip(s.reach,48,320);s.normal=clip(s.normal,16,s.reach-8);s.flat=clip(s.flat,3,s.normal-4);s.fps=clip(s.fps,1,60);s.mip=clip(s.mip,-2,2);return s}
const bank=Array.from({length:capacity},(_,slot)=>({slot,used:-100,revision:2})),store=new Map([])
let epoch=0,serial=0,awake=false,prev=[],reads=0,version=0
on('gpu',()=>{awake=true;version++;reads=0;activeJobs=[];store.clear();for(let e of bank){e.used=-100;e.valid=e.busy=false}})
let activeJobs=[],stamp=0,frame308=0
on('frame',()=>{frame308++})


function tickets(){const $r=$run.rule,$t=$run.thing;try{$run.rule=2;if(activeJobs.length&&frame308!==stamp){for(let {e,o} of activeJobs){e.busy=false;e.valid=!!o.at;if(!e.valid)store.delete(e.key)}activeJobs=[]};$run.rule=$r;}finally{$run.rule=$r;$run.thing=$t}}
function band(px,s,old){let t=px>s.reach?0:px>s.normal?1:px>s.flat?2:3;if(t!==old&&old!=null&&Math.abs(t-old)===1){let wall=[s.reach,s.normal,s.flat][Math.min(t,old)];if(Math.abs(px-wall)<wall*.06)return old}return t}


const retry=new WeakMap();let nextId=0
function artKey(o,p){if(!o.artOct){let k=o.clay!=null?'C':'K';o.artOct=k+(p?JSON.stringify([352,p.k,p.parts352,p.steps,p.w,p.h,p.d,p.finish,p.rough62,p.grain30,p.metal103,p.glow103,p.check103,p.graph101,p.points,p.faces,p.side288,p.uv288,p.atlas291,!!o.octCopy]):'actor'+(++nextId))}return o.artOct}
function spanOf(o,p){let s=o.size;if(!p)return 1.68*s.y;if(p.points){let r=0;for(let i=0;i<p.points.length;i+=3)r=Math.max(r,Math.hypot(p.points[i]*s.x,p.points[i+1]*s.y,p.points[i+2]*s.z));return Math.max(.01,r*2.06)}return Math.hypot(s.x,s.y,s.z)*(p.parts352?3.3:p.k===1?1.13:1.04)}
function xyz(x,y,z,r){let a=Math.cos(r.y),b=Math.sin(r.y),d=Math.cos(r.x),e=Math.sin(r.x),g=Math.cos(r.z),h=Math.sin(r.z),X=a*x-b*z,Z=b*x+a*z,Y=d*y+e*Z;return [g*X+h*Y,g*Y-h*X,d*Z-e*y]}
function lattice346(o,step,d){
 
 
 if(d<=.36)o.coarse346=true
 else if(d>=.68)o.coarse346=false
 return step===1?(o.coarse346?144:576):step===2?(o.coarse346?36:144):16
}
function off(o){let f=o?.plate;if(f){if(f.show)f.show=0;if(f.cells)f.cells=0}}
let stats={}
export function octUpdate(root,doc,objects,view,pawn,copies,skip,exclude){const $r=$run.rule,$t=$run.thing;try{
 if(!awake||!root||!view.at)return
 tickets();epoch++;$run.rule=2;if(!activeJobs.length){for(let o of prev)if(o.plate?.job)o.plate.job=0;prev=[]}
 const s=octSettings(doc),eye=view.at,r=view.rotation,editing=!root.testing,scale=canvas.height*(editing?1:Math.max(.68,detail)),fov=view.camera,span=fov?2*Math.tan(fov*.5):view.size.y,aspect=canvas.width/canvas.height,
 jobs=[],waiting=[],counts=[0,0,0,0],quota=Math.max(1,Math.ceil(batch*detail*detail)),now=time.now
 let index308=0,reuse=0,miss=0,top=0,pose=0
 function inspect(o,p,actor){const $r=$run.rule,$t=$run.thing;try{if(!o?.at)return
 if(o.preview306)p=o.preview306
 let f=o.plate;if(!f){o.plate={};return}
 $run.rule=2;if(skip||o.assembly352?.solo||o.assembly352?.explode||o.clay!=null||p?.decal326||p?.mirror325?.strength||!fov||exclude===o||p?.k===6||o.at.y<-100||o.at.space!==eye.space||actor&&(!o.avatar?.drawn||o['avatar/stead'])){off(o);return}
 let at=o.at,size=o.size,x=eye.x-at.x,y=eye.y-at.y,z=eye.z-at.z,[dx,dy,dz]=xyz(x,y,z,r),max=Math.max(size.x,size.y,size.z)
 let w=span*(fov?Math.max(.01,dz):1),px=scale*max/w
 if(dz<0||Math.abs(dx)>aspect*w*.5+max||Math.abs(dy)>w*.5+max){off(o);return}
 
 const rangePx=editing?scale*max/(span*Math.max(.01,Math.hypot(x,y,z))):px
 const step=band(rangePx,s,o.octBand);o.octBand=step
 const low=s.poly&&step===0&&px<2*s.reach
 if(o.octKind!=null&&low!==!!o.lowPoly){o.lowPoly=low;let kind=o.octKind+(low?16:0);if(o.kit!=null)o.kit=kind;else if(o.clay!=null)o.clay=kind}
 if(!step){off(o);counts[0]++;return}
 const a=fov?xyz(x,y,z,o.rotation):xyz(Math.sin(r.y)*Math.cos(r.x),-Math.sin(r.x),Math.cos(r.y)*Math.cos(r.x),o.rotation),cell=o.octView=octCell(...a,o.octView,actor?24:16)
 const animated=actor||p?.skin81&&p.pose||p?.k===4&&doc.speed281||p?.graph101?.shader?.speed||p?.graph101?.shaderB?.speed
 let beat=animated?Math.floor(now*s.fps):0
 if(actor&&o.octSkin!==o.avatar.drawn){o.artOct=null;o.octSkin=o.avatar.drawn;o.heldOct=null}
 const tint=o.color,family=artKey(o,p)+'@'+[size.x,size.y,size.z,tint?.l,tint?.c,tint?.h,animated?doc.speed281:0].join('/'),base=family+'#'+cell.id,key=base+':'+beat
 const area=p?.points&&!animated?(o.spanOct??=spanOf(o,p)):spanOf(o,p),diameter=rangePx*area/max
 const lod=s.mips?clip(Math.log2(edge/Math.max(.001,diameter*1.24))+s.mip,0,levels-1):0,mip=Math.floor(lod),fraction=lod-mip
 if(store.has(key)&&!store.get(key).group308)store.delete(key)
 const found=store.get(key);let e=found
 
 if(!e)e=bank.find(q=>q.group308&&q.family===family&&(q.valid||q.busy))
 if(e?.group308&&index308<1023){f.index308=++index308;f.family308=e.group308;}
 else e=null
 if(e&&e.group308){e.used=epoch;if(found)found.used=epoch;o.heldOct=e;o.oldOct=e.token;reuse++;if(actor)pose=e.token
 
 let side=edge>>mip,cells=lattice346(o,step,detail)
 if(f.fade302!==Math.round(fraction*255))f.fade302=Math.round(fraction*255)
 if(f.cells!==cells||f.token!==e.token||!o.revision2||f.show!==step||f.side!==side){o.revision2=true;f.slot=e.slot;f.token=e.token;f.show=step;f.cells=cells;f.side=side;f.mip=mip;f.span=e.span;f.axis=e.cell.axis;f.right=e.localRight??e.cell.right}
 counts[step]++;top=Math.max(top,mip)
 }else{off(o);miss++}
 if(!found&&now>=(retry.get(o)||0))waiting.push({o,key,base,family,area,cell,actor,px,tint:p?.c});$run.rule=$r;
 }finally{$run.rule=$r;$run.thing=$t}};$run.rule=$r;
 if(pawn?.avatar){$run.rule=2;inspect(pawn,null,true);$run.rule=$r;}
 for(let i=0;i<objects.length;i++){$run.rule=2;inspect(objects[i],doc.list[i],false);$run.rule=$r;};$run.rule=$r;
 for(let q of copies||[])if(q.octCopy){$run.rule=2;inspect(q,q.octCopy,false);$run.rule=$r;};$run.rule=$r;
 $run.rule=2;if(waiting.length&&!activeJobs.length){waiting.sort((a,b)=>Number(b.actor)-Number(a.actor)||b.px-a.px)
 for(let req of waiting){if(jobs.length>=quota)break;if(store.has(req.key))continue
 let e=null;for(let q of bank)if(!q.busy&&q.used<epoch-1&&(!e||q.used<e.used))e=q
 if(!e)break
 const {o,area,cell,key,base,tint}=req;let f=o.plate;if(store.get(e.key)===e)store.delete(e.key)
 Object.assign(e,{revision:3,family:req.family,key,base,tint,art:o.artOct,span:area,cell,valid:false,busy:true,token:++serial,used:epoch});store.set(key,e);o.nextOct=e;o.nextToken=e.token
 
 f.job=jobs.length+1;const M=o.rotation,U=xyz(1,0,0,M),V=xyz(0,1,0,M),W=xyz(0,0,1,M),dot=u=>u[0]*cell.axis[0]+u[1]*cell.axis[1]+u[2]*cell.axis[2],d=e.dir=[dot(U),dot(V),dot(W)],yaw=Math.atan2(d[0],d[2]),pitch=-Math.asin(clip(d[1],-1,1));e.side=[Math.cos(yaw),0,-Math.sin(yaw)]
 e.localRight=xyz(...e.side,M)
 e.group308=bank.find(q=>q!==e&&q.family===e.family&&q.group308)?.group308||serial;record308(e)
 f.fresh=d;f.tangent=e.side;f.width=area;prev.push(o);let pos=o.at;let frame=[pos.x+area*d[0],pos.y+area*d[1],pos.z+area*d[2],pitch,yaw,area];jobs.push({slot:e.slot,token:e.token,e,o,frame})
 }}
 if(!activeJobs.length){submit(jobs);activeJobs=jobs;stamp=frame308}else{let q=activeJobs[0],p=q.o.at;if(p){let d=q.e.dir;for(let i=0;i<3;i++)q.frame[i]=[p.x,p.y,p.z][i]+q.e.span*d[i]}}stats={counts,miss,reuse,top,pose,issued:serial,reads,waiting:waiting.length,settings:s};root.octStats=stats;$run.rule=$r;
}finally{$run.rule=$r;$run.thing=$t}}

;$run.rule=2;$module("oct.js",$m,{"game":true});
