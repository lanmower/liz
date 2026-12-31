import{having,havingAt as $havingAt,module as $module}from"../../../spawn/core/world.mjs";import{adds as $adds,run as $run,site as $site}from"../../../spawn/core/run.mjs";import*as $m from"./balance.js";$run.rule=3;const $z=(v)=>{$run.add=0;return v};const $s0=$site("ww/balance.js",203,0);import {obstacles} from "./rail.js"


import {BODYPLAN,pair,solve,restore,NA,HEELS,TOES} from "./shove.js"
import {makeCourse3} from "./course3.js"
import {stand} from "./track.js"
import {drive,anglesFrom,unpack} from "./policy.js"
import {fallen} from "./recover.js"
import {hAt} from "./course3.js"
import {weights} from "../veilbrain/weights.js"
import {weights as rise} from "./rising.js"
import {reel,play} from "./reels.js"
import {poseBody,frameRecord,turnBy,product,normalized} from "./roam.js"
let nets
const {min,max,hypot,cos,sin,atan2}=Math
function start(n){let a=pair(1);a.course=makeCourse3();a.walkers[0].stam.fill(1);a.course.hf.fill(0);nets??={follow:unpack(weights),rise:unpack(rise)};return {shove:true,active:n.guide.active,a,mem:{},acts:new Float32Array(NA),pay:new Float32Array(1),done:new Uint8Array(1),time:0,phase:0,v:0,low:0,yaw:-n.rotation.y,ox:n.at.x-16,oz:n.at.z+16,oy:n.at.y,space:n.at.space,clock:0,tiles:[],x:16,z:16}}

const relief=1/.89
function yGround(a,p){return hAt(a.course,p[33],p[35])}
function tick(t,n,r,tx,tz,speed){let {a,acts}=r,e=a.walkers[0],g=n.gait,P=a.p
 
 e.stam.fill(1);e.strain.fill(0);e.t=Math.min(e.t,300);e.stall=0;e.gauge=1;e.won=false;e.drillHops=0;a.t%=1200
 
 
 let heading=-n.rotation.y
 
 
 if(r.help){
   
   
   const up=P[34]-yGround(a,P),progress=up-(r.lastUp??up)
   r.lastUp=up;r.stuck=max(0,min(1,(r.stuck||0)+.019-max(0,progress)*3))
   let fx=(P[9]+P[18])*.5-P[33],fz=(P[11]+P[20])*.5-P[35]
   let dx=tx-P[33],dz=tz-P[35],d=max(.1,hypot(dx,dz))
   let aim=atan2(dz/d-fz*2,dx/d-fx*2)
   let amount=r.stuck*r.stuck
   heading=r.yaw+amount*atan2(sin(aim-r.yaw),cos(aim-r.yaw))
   tx=P[33]+.35*amount*cos(heading);tz=P[35]+.35*amount*sin(heading)
 }else{r.stuck=0;r.lastUp=null}
 if(r.time&&!r.help){
   let dx=tx-P[33],dz=tz-P[35],dist=hypot(dx,dz),moving=speed>.12
   if(dist>(moving?.82:.38))r.pursuing=true
   if(dist<(moving?.45:.21))r.pursuing=false
   if(r.pursuing){
     let pursuitLead=min(.31,dist)/max(.001,dist)
     tx=P[33]+dx*pursuitLead;tz=P[35]+dz*pursuitLead
     heading=atan2(dz,dx);speed=1.08
   }
 }
 let delta=heading-r.yaw;$z(r.yaw+=$adds(max(-.092,min(.092,atan2(sin(delta),cos(delta))))))
 let c=cos(r.yaw),s=sin(r.yaw)
 $z(r.v+=$adds(max(-.13,min(.09,(r.help?0:min(2.1,speed))-r.v))));let rate=min(1,r.v/.65)*(30+3*min(1,max(0,r.v-1.3)))/(35+4*g.skew),blend=min(1,r.v/.92)
 const height=(x,z)=>{let h=0;for(let j=-5;j<=5;j++)h+=hAt(a.course,x+c*j*.1,z+s*j*.1)*(6-Math.abs(j))/36;return h}
 
 
 
 const clip=(film,cycle,fade,k)=>{
  const beat=cycle*Math.PI*2
  const bias=k===0?.26*sin(beat):k===1?-.31*sin(beat):.19*sin(beat+.8)+.08*sin(2*beat)
  cycle+=bias*fade/(2*Math.PI)
  const x=(cycle-Math.floor(cycle))*film.span,leg=+(x>=film.split);
  const pose=play(film,leg,leg?(x-film.split)/(film.span-film.split):x/film.split,fade);
  pose.hold=film.samples[Math.floor(x)].hold
  const weak=k===1?6:0
  const load=fade*(.5+.5*cos(beat+(k===1?Math.PI:k===2?.8:0)))**2
  const bend=load*(k===0?.16:k===1?.21:.25)
  pose.ang[weak]+=.46*bend;pose.ang[weak+3]-=bend;pose.ang[weak+4]+=.3*bend
  $z(pose.y-=$adds(bend*.14));$z(pose.z+=$adds((weak?1:-1)*bend*.12))
  return pose;
 };
 
 const mark=n.prey
 const reach=mark&&r.time&&!r.help&&hypot(mark.x-r.ox-P[35],mark.z-r.oz+P[33])<3.5&&Math.abs(mark.y-r.oy-P[34])<.95
 
 
 const span=hypot(P[0]-(P[9]+P[18])*.5,P[2]-(P[11]+P[20])*.5)
 const supportLoad=max(0,min(1,(a.RM[4]-.78)/.19,(.46-span)/.24))
 r.ready=(r.ready||0)+(supportLoad-(r.ready||0))*(supportLoad<(r.ready||0)?.34:.09)
 r.attack=reach?(r.attack??-1)+1:-1
 function strike(at,ang,i){
   if(!reach)return
   const dx=r.oz-mark.z-at[0],dz=mark.x-r.ox-at[2],front=dx*c+dz*s
   if(front<.15)return
   const age=(r.attack+i)/30,side=dz*c-dx*s
   for(let j=0;j<2;j++){
     
     const k=12+4*j,u=(age+j*1.08)%2.16,sign=j?1:-1
     const ramp=x=>{x=max(0,min(1,x));return x*x*(3-2*x)}
     const coil=ramp((u-.14)/.27)*(1-ramp((u-.41)/.18))
     const cut=ramp((u-.40)/.18)*(1-ramp((u-.75)/.42))
     const w=r.ready*ramp(age/.52)*(.61+.39*cut)
     const high=mark.y+.57-r.oy-at[1]-.37
     const bearing=atan2(side-sign*.17,front)
     const aim=[max(.45,min(2.6,1.81+atan2(high,front)-.84*coil+.26*cut)),max(-.65,min(.65,-bearing-sign*(.14+.46*coil-.23*cut))),sign*(.25*coil-.16*cut),.27+1.15*coil-.24*cut]
     for(let h=0;h<4;h++)ang[k+h]+=(aim[h]-ang[k+h])*w
   }
 }
 const frames=[];const sample=i=>{if(!rate&&!reach)i=0;if(frames[i])return frames[i];let cycle=r.phase+.105+i*rate/30,half=cycle*2,u=half%1,leg=Math.floor(half)%2,ms=[g.reach,g.skew,g.drive],poses=ms.map((w,k)=>clip(reel(k),cycle,blend,k)),mix=f=>poses.reduce((v,m,k)=>v+ms[k]*f(m),0)/max(.00001,ms[0]+ms[1]+ms[2]);let m=poses[0],q=product(turnBy(r.yaw),normalized(m.q.map((_,j)=>mix(p=>p.q[j])))),ang=m.ang.map((_,j)=>mix(p=>p.ang[j])),f=i*r.v/30+mix(p=>p.x),side=mix(p=>p.z),at=[tx+c*f-s*side,height(tx+c*f,tz+s*f)+mix(p=>p.y),tz+s*f+c*side];strike(at,ang,i);let body=poseBody(at,q,ang);return frames[i]=frameRecord({at,q,body,hold:blend<.25?3:poses[ms.indexOf(max(...ms))].hold},null,half|0)}
 if(!r.time){stand(a,0,sample(0));for(let i=0;i<22;i++){let [j,h]=BODYPLAN.AXIS[i];a.JANG[j*3+h]=e.target[i]*BODYPLAN.AXSG[i]}restore(a,0)}
 
 const down=fallen(a,0)
 r.low=down?r.low+1:0;if(!down)r.downed=0
 if(r.low>4){r.clear=0;if(!r.help)r.help={}}
 else if(r.help){
   const chest=P[1]-hAt(a.course,P[33],P[35])
   r.clear=chest>1.07&&a.RM[4]>.78?(r.clear||0)+1:0
   if(r.clear>=8){r.exiting=r.help;r.help=null;r.mem={}}
 }
 
 const mix0=r.mix??(r.help?1:0)
 r.mix=max(0,min(1,mix0+(r.help?.32:-.16)))
 a.adapt=r.mix===0
 if(!a.adapt)e.grip.fill(0)
 if(r.mix<1)drive(a,0,nets.follow,sample,acts,r.mem)
 if(r.mix>0){
   const saved=r.mix<1?e.springs.goal.slice():null
   drive(a,0,nets.rise,sample,acts,r.help||r.exiting||(r.exiting={}))
   if(saved){let w=r.mix*r.mix*(3-2*r.mix);for(let i=0;i<saved.length;i++)e.springs.goal[i]=saved[i]*(1-w)+e.springs.goal[i]*w}
 }else r.exiting=null
 for(let j=0;j<3;j++){a.beat=j;solve(a)}restore(a,0);$z(r.time += $adds(1));$z(r.phase+=$adds(rate/30))
 t.cycles=(t.cycles||0)+1;t.contact=HEELS.map((p,i)=>e.touch[p]|e.touch[p+1]|e.touch[TOES[i]]|e.touch[TOES[i]+1]);r.q=anglesFrom(a,0)
 
 const R=a.RM
 
 r.lastBones=r.bones;r.bones=Array.from(R.slice(0,108))
 r.lastFeet=r.feet; r.pads??=[{},{}]
 r.feet=[3,6].map((b,side)=>{
   const k=9*b,i=3*b
   
   const f=[r.ox+P[i+2],r.oy+P[i+1]*.89,r.oz-P[i],
     R[k+8],R[k+5],-R[k+2],R[k+7],R[k+4],-R[k+1],-R[k+6],-R[k+3],R[k]]
   
   
   const pad=r.pads[side],h=HEELS[side],j=TOES[side],heel=e.touch[h]|e.touch[h+1],toe=e.touch[j]|e.touch[j+1]
   const bias=heel===toe?0:heel?.12:-.12
   const old=r.lastFeet?.[side],raw=pad.raw;pad.raw=f.slice()
   if(old&&raw){
     const point=(a,d)=>a[d]+bias*a[9+d]-.035*a[6+d]
     const drift=hypot(point(raw,0)-point(f,0),point(raw,2)-point(f,2))
     const contact=(heel||toe)||(!r.v&&drift<.014)
     const w=contact?min(1,.025+Math.pow(drift/.046,2)):1
     const targets=[0,2].map(d=>point(f,d)*w+point(old,d)*(1-w))
     const turn=max(w,r.v?.69:.09)
     for(let k=3;k<12;k++)f[k]=old[k]+turn*(f[k]-old[k])
     for(const d of [0,2])f[d]+=max(-.027,min(.027,targets[d/2]-point(f,d)))
     if(!r.v&&contact)f[1]=old[1]+max(-.004,min(.004,(f[1]-old[1])*.12))
   }
   return f
 })
 r.previous=r.solved
 r.solved=[r.ox+P[35],r.oy+P[34]*.89-.95293,r.oz-P[33],-atan2(R[105],R[99]),atan2(R[102],hypot(R[99],R[105])),atan2(-R[104],R[103]),...r.q]
}
export function balance(t,n,dt){let r=t.lane
 if(!r?.shove||r.active!==n.guide.active||r.space!==n.at.space)r=t.lane=start(n)
 
 if(r.time && fallen(r.a,0)){
   r.downed=(r.downed||0)+dt
   if(r.downed>=3-1e-7){t.fallResets=(t.fallResets||0)+1;n.waitForDoll=false;r=t.lane=start(n)}
 }else r.downed=0
 let {p:P,RM:R,course}=r.a
 
 let dx=Math.abs(r.x-16)>8?Math.round(r.x-16):0,dz=Math.abs(r.z-16)>8?Math.round(r.z-16):0
 if(dx||dz){for(let i=0;i<36;i+=3){P[i]-=dx;P[i+2]-=dz}r.oz-=dx;r.ox+=dz;$z(r.x-=$adds(dx));$z(r.z-=$adds(dz));for(let p of r.tiles){$z(p.x-=$adds(dx));$z(p.z-=$adds(dz))}course.hf.fill((n.at.y-r.oy)*relief)}
 let x=r.oz-n.at.z,z=n.at.x-r.ox,y=n.at.y-r.oy
 
 let last=r.tiles[r.tiles.length-1];if(!last||hypot(x-last.x,z-last.z)>.12){r.tiles.push({x,z,y});if(r.tiles.length>46)r.tiles.shift()}
 
 let path=r.tiles.slice();let prev=path[path.length-1],length=0
 for(const p of n.route||[]){let q={x:r.oz-p.z,z:p.x-r.ox,y:p.y-r.oy},d=hypot(q.x-prev.x,q.z-prev.z); if(d<.09)continue;length+=d;if(length>2.6)break;path.push(q);prev=q}
 const rails=obstacles(n.at)
 const level=path.every(v=>Math.abs(v.y-y)<.0001)
 
 if(level&&!rails.length){if(r.hills||r.floorY!==y)course.hf.fill(y*relief);r.hills=false;r.floorY=y}
 else {r.hills=true;course.ramp=false
 for(let i=max(0,Math.floor(x*4)-9);i<=min(127,x*4+9);i++)for(let j=max(0,Math.floor(z*4)-9);j<=min(127,z*4+9);j++){let h=y,best=100;if(!level)for(let v of path){let d=(v.x-(i+.5)/4)**2+(v.z-(j+.5)/4)**2;if(d<best){best=d;h=v.y}}let ground=h
 const wx=r.ox+(j+.5)/4,wz=r.oz-(i+.5)/4
 for(const [cx,cz,rx,rz,top] of rails)if(Math.abs(wx-cx)<=rx&&Math.abs(wz-cz)<=rz)ground=max(ground,top-r.oy)
 course.hf[128*i+j]=relief*ground}}
  
 
 const want=1
 r.tempo=(r.tempo||1)+(want-(r.tempo||1))*(1-Math.exp(-dt*8))
 r.clock=min(.10,r.clock+dt*r.tempo)
 let count=min(dt>.052?1:2,Math.floor(r.clock*30));if(!r.time)count=max(1,count)
 for(let i=1;i<=count;i++){tick(t,n,r,r.x+(x-r.x)*i/count,r.z+(z-r.z)*i/count,n.guide.speed/r.tempo);r.clock=max(0,r.clock-1/30)}
 if(count){r.clock%=1/30;r.x=x;r.z=z}
 if(!P.every(Number.isFinite)||!r.solved?.every(Number.isFinite)||r.previous&&!r.previous.every(Number.isFinite)){t.lane=null;return null}
 
 const remaining=hypot(P[33]-x,P[35]-z)
 n.waitForDoll=!!r.help||remaining>1.15||!!n.waitForDoll&&remaining>.43
 n.trailing=remaining;t.gap=remaining
 if(!r.solved)return null
 const u=min(1,r.clock*30), pose=r.previous?r.previous.map((v,i)=>{
   const d=r.solved[i]-v
   return v+u*(i<3?d:atan2(sin(d),cos(d)))
 }):r.solved
 
 
 const raw=r.lastBones?r.bones.map((v,j)=>r.lastBones[j]*(1-u)+v*u):r.bones
 const data=pose.slice(0,6).concat(raw)
 const state=r.display??={a:data.slice(),b:data.slice()}
 let fast=max(min(1,r.v*3),r.help?1:0,min(1,hypot(...data.slice(0,3).map((x,i)=>x-state.b[i]))*12))
 let decay=10; if(typeof having!=="undefined")for(const h of $havingAt($s0, "hushWalk"))decay=h.hushWalk.settle.value||10
 const alpha=1-Math.exp(-dt*(decay+(61-decay)*fast))
 for(let i=0;i<data.length;i++){
   const d=data[i]-state.a[i]
   state.a[i]+=alpha*(i>=3&&i<6?atan2(sin(d),cos(d)):d)
   state.b[i]+=alpha*(state.a[i]-state.b[i])
 }
 const z0=state.b
 t.at=[r.space,z0[0],z0[1],z0[2]];t.rotation=[0,z0[3],0];t.pitch=z0[4];t.roll=z0[5]
 r.frames=z0.slice(6)
 r.footFrames=r.feet.map((f,i)=>r.lastFeet?f.map((v,j)=>r.lastFeet[i][j]*(1-u)+v*u):f)
 return pose.slice(6)
}

;$run.rule=2;$module("ww/balance.js",$m,{"game":true});
