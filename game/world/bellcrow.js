import{destroy,havingAt as $havingAt,module as $module,random as $random,spawnAt as $spawnAt,time}from"../../spawn/core/world.mjs";import{mainCamera}from"../../spawn/draw/gpu.mjs";import{adds as $adds,run as $run,site as $site}from"../../spawn/core/run.mjs";import*as $m from"./bellcrow.js";$run.rule=3;const $z=(v)=>{$run.add=0;return v};const $s0=$site("bellcrow.js",55,0),$s1=$site("bellcrow.js",61,1),$s2=$site("bellcrow.js",67,2),$s3=$site("bellcrow.js",157,3),$s4=$site("bellcrow.js",163,4),$s5=$site("bellcrow.js",171,5);import {stored} from "./motion/stored.js"
import {play,stop} from "./motion/motion.js"
import {sound} from "./sound/sound.js"
import {ledger,locus,bells} from "./requiem.js"
export const schema='u8', local=true
export const model='cdn/model-crow-black-animated-n0lattyr.glb'
const rig=stored(model),clips={}
import {motion} from "./motion/motion.js"
const {sin,cos,atan2,min,max,hypot,PI}=Math
for(const name of ['Idle','LookAround','Eat','Call','Walk','Run'])clips[name]=rig.motion(name,{loop:true})

for(let side of [-1,1])clips['Preen'+side]=motion(rig,'comb'+side,2.6,(p,t)=>{
 let w=min(1,sin(PI*t)*2.6),stroke=sin(t*PI*8)*w
 p.turn('Chest',-.12*w,side*.24*w,side*.12*w)
 p.turn('Neck1',.21*w,side*.76*w,0);p.turn('Neck2',-.24*w,side*.81*w,0)
 p.turn('Head',-.65*w+.23*stroke,side*(.53*w+.15*stroke),side*.31*w)
 p.turn('Tail1',0,-side*.11*w,.06*stroke)
},{loop:true,keys:46})
clips.Shake=motion(rig,'ruffle',.84,(p,t)=>{
 let a=sin(t*PI),v=sin(t*10*PI)*a;p.turn('Chest',-.09*a,.14*v,.17*v);p.turn('Head',0,-.31*v,-.23*v);p.turn('Tail1',.18*a,.23*v,.17*v)
},{loop:true,keys:38})
clips.Fly=motion(rig,'tuck',1,p=>{
 p.turn('Chest',-.63,0,0);p.turn('Neck1',.36,0,0);p.turn('Head',.18,0,0)
 for(let s of ['Left','Right']){p.turn(s+'UpperLeg',-.72,0,0);p.turn(s+'LowerLeg',-.44,0,0)}
},{loop:true})
let last=-100,alarm=-100,source=null,answered=false
function voice(b,gain,rate){sound('cdn/sfx-single-soft-raspy-crow-caw.mp3',b,{gain,rate})}
function act(b,a,rate){if(b.action===a)return
 let fade=b.crowhome?.pivot ? .045 : a==='Fly'||b.action==='Fly'?.09:.14
 if(clips[b.action])stop(b,clips[b.action],fade)
 play(b,clips[a],{fade,here:true,rate});b.action=a
}


function stepTurn(b,h,n,target,travel){
 let err=target-b.rotation.y,angle=atan2(sin(err),cos(err))
 if(!h.pivot&&Math.abs(angle)>(travel?.14:.36)){
  let count=Math.ceil(Math.abs(angle)/1.08),duration=count*.21
  h.pivot={from:b.rotation.y,angle,count,start:n,duration}
  $z(h.end+=$adds(duration));if(travel)$z(h.start+=$adds(duration))
 }
 let s=h.pivot;if(!s)return false
 let phase=min(s.count,(n-s.start)/.21),beat=Math.floor(phase),u=phase-beat
 let v=min(1,max(0,(u-.14)/.72)),lift=sin(PI*u)**2
 b.rotation.y=s.from+s.angle*(beat+v*v*(3-2*v))/s.count
 b.at=[1,h.x,h.oy+.026*lift,h.z]
 b.rotation.z=(beat%2?-1:1)*.052*lift
 if(n-s.start>=s.duration){h.pivot=null;b.rotation.z=0;b.at=[1,h.x,h.oy,h.z]}
 act(b,'Walk',1/.42);return true
}
function start(h,k,n,len,x=h.x,z=h.z){h.pivot=null;h.k=k;h.start=n;h.end=n+len;h.ax=h.x;h.az=h.z;h.tx=x;h.tz=z}
function wings(b,h,t){
 let span=min(1,t*9,(1-t)*9),beat=.19+.95*sin(t*PI*14-.7)
 for(let s of [-1,1]){
 let w=h[s];if(!w?.at)w=h[s]=$spawnAt($s0, {quills:s,at:[1,h.x,h.y,h.z],passable:true,rotation:[0,0,0]})
 w.at=[1,h.x,h.y+.226,h.z];w.rotation=[0,b.rotation.y,s*beat];w.size=[span,span,span];w.ends=time.now+.12
 }
}
export function blackbird(h){
 let a=.48*h.scale
 return $spawnAt($s1, {bellcrow:101,at:[1,h.x,h.y,h.z],size:[a,a,a],rotation:[0,h.yaw,0],passable:true,'motion/body':{rig:rig.id}})
}
export function airborne(h,bank,pitch,beat,stroke){
 let b=h.b,y=h.y-.034*stroke
 b.at=[1,h.x,y,h.z];b.rotation=[pitch,h.yaw,bank];b.ends=time.now+.35;act(b,'Fly',1)
 for(let s of [-1,1]){
 let a=h.scale,t=h[s];if(!t?.at)t=h[s]=$spawnAt($s2, {quills:s,at:[1,h.x,y,h.z],size:[a,a,a],rotation:[0,0,0],passable:true})
 t.at=[1,h.x,y+.226*a,h.z];t.rotation=[pitch,h.yaw,bank+s*beat];t.ends=time.now+.35
 }
}
export function step(b,dt=$run.dt){const $r=$run.rule,$t=$run.thing;try{
 if(b.bellcrow===101)return
 const q=ledger(),i=b.bellcrow,p=mainCamera?.at;if(!q||p?.space!==1||dt<=0)return
 $run.rule=2;let n=time.now,d=hypot(b.at.x-p.x,b.at.z-p.z,b.at.y+.32-p.y)
 if(i===99){
 let perch=b.bath||(b.bath={})
 if(!perch.start&&d<2.05){perch.start=n;voice(b,.49,.93)}
 if(!perch.start){b.rotation.y=-1.57;act(b,n%5<3?'Eat':'LookAround',.52);return}
 let u=min(1,(n-perch.start)/3.42);perch.x=4.32-5.6*u;perch.z=14.3+13*u*u;perch.y=1.081+6.2*u+1.02*sin(u*PI)
 b.at=[1,perch.x,perch.y,perch.z];b.rotation.y=atan2(5.6,-26*u);act(b,'Fly',1);wings(b,perch,u)
 if(u>=1){flown=q.round;destroy(b);flock.delete(99)}return
 }
 let h=b.crowhome
 if(!h){let {x,y,z}=b.at;h=b.crowhome={x,y,z,ox:x,oy:y,oz:z,prev:hypot(x-p.x,z-p.z),alarm,turn:b.rotation.y,side:x>0?1:-1,choices:[],calm:n+.45,safe:n,call:0};start(h,'LookAround',n,1.45)}
 const flank=i===17?1:i===16||i===10?-1:0
 const mate=flank?flock.get(flank<0?17:q.final?10:16):null
 const ground=h.oy<.2&&h.oy>=0&&[10,13,16,17].includes(i),flight=!!flank
 let range=hypot(h.x-p.x,h.z-p.z),speed=(h.prev-range)/dt;h.prev=range
 let goal=q.final?10:!(q.taken&1)?0:!(q.taken&2)?1:9
 let event=i===9&&b.saved!==undefined&&q.clean!==b.saved;b.saved=q.clean
 if((event||([goal,11,12,13].includes(i)&&d<4.3&&!b.met&&n-last>13))&&d<7){b.met=true;last=n;h.call=n+1.43;voice(b,.22,.92+(i%4)*.041)}
 if(d>9)b.met=false
 if(h.alarm!==alarm){h.alarm=alarm
 if(source!==b&&source?.at&&hypot(source.at.x-h.x,source.at.z-h.z)<19&&Math.abs(source.at.y-h.y)<4){h.answer=n+.48+$random()*.36}}
 if(h.answer&&n>h.answer){h.answer=0;if(!answered){answered=true;h.call=n+1.35;voice(b,.14,.83)}else if(h.k!=='Fly')start(h,'LookAround',n,2)}
 if(n>h.calm&&n>h.safe&&h.k!=='Fly'&&d<3.25&&(range<.52||range<2.25&&speed>1.78||range<1&&speed>.82)){
 h.safe=n+5.7;h.calm=n+3.1
 if(n-alarm>5){alarm=n;source=b;answered=false;voice(b,.26,1.14)}
 if(ground){let dx=(h.x-p.x)/max(.05,range),dz=(h.z-p.z)/max(.05,range)
 let x=h.ox+(flank?flank*max(.68,Math.abs(dx)):dx)*1.09,z=h.oz+dz*1.09
 if(flight){start(h,'Fly',n,1.62,x,z);sound('cdn/sfx-soft-whoosh-of-air-with-feathery-wings-fluttering.mp3',b,{gain:.47})}
 else start(h,'Run',n,.65,x,z)
 }else {start(h,'Shake',n,.8);h.call=n+1.53}
 }
 
 if(mate?.at&&h.duet!==undefined&&n>=h.duet&&n>h.safe&&n>h.call&&d<7&&mate.crowhome&&n>mate.crowhome.safe&&!h.pivot&&!mate.crowhome.pivot&&![h.k,mate.crowhome.k].some(k=>['Walk','Hop','Fly','Run'].includes(k))){
 let other=mate.crowhome
 start(h,'Call',n,1.22);voice(b,.16,flank<0?.83:1.06)
 start(other,'Listen',n,1.24)
 if(h.reply){h.reply=false;h.duet=Infinity;other.duet=n+14+$random()*7;other.reply=false}
 else {h.duet=Infinity;other.duet=n+1.32;other.reply=true}
 }
 if(n>=h.end){
 if(h.k==='Fly'||h.k==='Hop'||h.k==='Walk'||h.k==='Run'){h.y=h.oy;h.x=h.tx;h.z=h.tz;b.at=[1,h.x,h.y,h.z]}
 let k=h.k,r=$random()
 if(k==='Fly'||k==='Run'){start(h,'Call',n,1.4);voice(b,.14,1.02)}
 else if(k==='Walk'||k==='Hop')start(h,'Eat',n,2.18)
 else if(k==='Eat')start(h,'LookAround',n,1.4+r)
 else if(k.startsWith('Preen'))start(h,'Shake',n,.84)
 else if(ground&&hypot(h.x-h.ox,h.z-h.oz)>.83&&hypot(h.ox-p.x,h.oz-p.z)>1.3)start(h,'Walk',n,1.68,h.ox,h.oz)
 else {
 if(!h.choices.length)h.choices=ground?['Idle','Hop','LookAround','Preen','Walk']:['Idle','Shake','Preen','LookAround']
 let next=h.choices.splice(h.choices.length===(ground?5:4)?h.choices.length-1:Math.floor(r*h.choices.length),1)[0]
 if(next==='Hop'||next==='Walk'){
 let a=atan2(h.ox-p.x,h.oz-p.z)+(h.side*1.38),x=h.ox+sin(a)*.42,z=h.oz+cos(a)*.42
 if(flank){x=h.ox+flank*(r*.5-.17);z=h.oz+($random()-.5)*.65}
 start(h,next,n,next==='Hop' ?.44:max(.48,hypot(x-h.x,z-h.z)/.6),x,z)
 }else if(next==='Preen'){h.side*=-1;start(h,next+h.side,n,2.6)}
 else start(h,next,n,next==='Shake'?.84:1.7+$random()*1.5)
 }}
 if(!h.pivot)b.rotation.z=0
 if(h.k==='Walk'||h.k==='Run'){
  h.turn=atan2(h.ax-h.tx,h.az-h.tz)
  if(stepTurn(b,h,n,h.turn,true))return
 }
 let t=max(0,min(1,(n-h.start)/(h.end-h.start))),k=h.k,moving=['Walk','Run','Hop','Fly'].includes(k),f=k==='Fly'
 let u=t*t*(3-2*t),rise=sin(t*PI)
 if(moving){let arc=f?flank*rise*.86:0,dx=h.tx-h.ax,dz=h.tz-h.az
 h.x=h.ax+dx*u+arc;h.z=h.az+dz*u+arc*.54
 h.y=h.oy+(f?rise*(1.72+.046*sin(t*PI*14)):k==='Hop'?.18*rise:0)
 b.at=[1,h.x,h.y,h.z];h.turn=f?atan2(-dx*6*t*(1-t)-flank*2.7*cos(t*PI),-dz*6*t*(1-t)-flank*1.46*cos(t*PI)):atan2(-dx,-dz)
 }else if((k==='LookAround'||k==='Call'||n<h.call)&&d<5)h.turn=atan2(h.x-p.x,h.z-p.z)+h.side*.48
 if(mate?.at&&!moving&&(k==='Call'||k==='Listen'||k==='Eat'||k==='LookAround'&&range>1.3))h.turn=atan2(h.x-mate.at.x,h.z-mate.at.z)+(k==='Listen'?.32*flank:0)
 if(!moving&&stepTurn(b,h,n,h.turn,false))return
 if((f||k==='Hop')&&rise>.06){
  let delta=h.turn-b.rotation.y
  b.rotation.y=b.rotation.y+atan2(sin(delta),cos(delta))*min(1,dt*15)
 }
 if(f)wings(b,h,t)
 let a=k==='Listen'?'LookAround':k==='Hop'?'Fly':!moving&&n<h.call?'Call':k
 act(b,a,a==='Run'?4:a==='Walk'?2.42:a==='Call'?.72:a==='Eat'?.46:a==='Shake'?1/.84:a.startsWith('Preen')?1/2.6:a==='LookAround'?.4:.47);$run.rule=$r;
}finally{$run.rule=$r;$run.thing=$t}}
const flock=new Map()
let flown=-1
export function visit(){const $r=$run.rule,$t=$run.thing;try{
 let q=ledger(),p=mainCamera?.at;if(!q||p?.space!==1)return
 $run.rule=2;if(flown!==q.round&&!flock.get(99)?.at&&hypot(p.x-4.32,p.z-14.3)<16){flock.set(99,$spawnAt($s3, {bellcrow:99,at:[1,4.32,1.081,14.3],size:[.48,.48,.48],rotation:[0,-1.57,0],passable:true,'motion/body':{rig:rig.id}}))}
 if(!q.round)return
 let sites=[[12,6.86,1.0,38.652],[13,-33,.04,14.92],[9,-.67,-3.95,47]]
 if(q.final)sites.push([10,.78,.08,28.5]);else sites.push([16,-1.58,.08,23.26])
 sites.push(q.final?[17,1.94,.08,28.68]:[17,-.42,.08,23.45])
 
 for(let old of $havingAt($s4, 'bellcrow')){$run.thing=old;if([10,16,17].includes(old.bellcrow)&&flock.get(old.bellcrow)!==old)destroy(old);};$run.thing=$t;
 for(let i of [0,1,...bells]){
 let [x,y,z]=locus(q,i)
 if(!(q.taken&(1<<i))&&(i<2||q.wards&(i<4?1:2)))sites.push([i>=10?i+10:i,x-Math.sign(x)*.43,y-.046,z+.12])
 }
 let keep=new Set([99])
 for(let [i,x,y,z] of sites){if(Math.hypot(p.x-x,p.y-y,p.z-z)>14)continue
 keep.add(i);let b=flock.get(i)
 if(!b?.at){b=$spawnAt($s5, {bellcrow:i,at:[1,x,y,z],size:i===17?[.48,.51,.53]:[.47,.47,.47],rotation:[0,i===17?1.42:i===16||i===10?-1.72:i===11?-1.85:.54,0],passable:true,'motion/body':{rig:rig.id}});flock.set(i,b)}
 else if(b.crowhome&&Math.abs(b.crowhome.ox-x)+Math.abs(b.crowhome.oz-z)+Math.abs(b.crowhome.oy-y)>.02){b.at=[1,x,y,z];b.crowhome=null}
 }
 let left=flock.get(q.final?10:16)?.crowhome,right=flock.get(17)?.crowhome
 if(left&&right&&(left.duet===undefined||right.duet===undefined)){left.duet=time.now+.72;right.duet=Infinity;left.reply=right.reply=false}
 for(let [i,b] of flock)if(!keep.has(i)){
 if(i<6&&Math.hypot(b.at.x-p.x,b.at.z-p.z)<4&&q.taken&(1<<i))continue
 destroy(b);flock.delete(i)
 };$run.rule=$r;
}finally{$run.rule=$r;$run.thing=$t}}

;$run.rule=2;$module("bellcrow.js",$m,{"step":"each","game":true});
