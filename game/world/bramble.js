import{havingAt as $havingAt,module as $module,spawnAt as $spawnAt}from"../../spawn/core/world.mjs";import{run as $run,site as $site}from"../../spawn/core/run.mjs";import*as $m from"./bramble.js";$run.rule=3;const $s0=$site("bramble.js",11,0),$s1=$site("bramble.js",12,1),$s2=$site("bramble.js",53,2);import {fixedObstacles} from "./outerGrid.js"
import {stored} from "./motion/stored.js"
import {play,stop,pose} from "./motion/motion.js"
import {ratSound} from "./ratrustle.js"
export const model='cdn/model-bramble-rat-brown-p9lc4s7b.glb'
export const schema='bool',local=true
export const rig=stored(model,{holds:[]})
const gait=rig.motion('Scurry',{loop:true}), leap=rig.motion('Jump',{loop:false})
export function makeRat(at,height=.131664){
 const k=height/.131664
 const body=$spawnAt($s0, {at:[at[0],at[1],at[2]+.055*k,at[3]],size:[.236*k,.11*k,.098*k],passable:true,brambleBody:true})
 const t=$spawnAt($s1, {at,size:[.391*k,height,.13*k],rotation:[0,Math.PI,0],bramble:true,passable:true})
 t.collider=body;t.scaleRat=k;t.phaseRat='idle';t.ageRat=0;t.strideRat=.03234*16/7*k
 return t
}


function travel(t,d){
 const a=t.at,b=t.collider,k=t.scaleRat,c=Math.cos(t.rotation.y),s=Math.sin(t.rotation.y)
 const x=a.x-c*d,z=a.z+s*d, bx=x-.056*k*c,bz=z+.056*k*s
 const w=k*(.236*Math.abs(c)+.098*Math.abs(s)),l=k*(.098*Math.abs(c)+.236*Math.abs(s))
 for(const o of allBoxes())if(o.at.space===a.space&&Math.abs(o.at.y-b.at.y)<(b.size.y+o.size.y)/2&&Math.abs(bx-o.at.x)<(w+o.size.x)/2&&Math.abs(bz-o.at.z)<(l+o.size.z)/2)return false
 b.at.x=bx;b.at.z=bz;b.size.x=w;b.size.z=l;a.x=x;a.z=z;return true
}
function idle(t,w){
 const tm=t.ageRat,breath=Math.sin(tm*8),sniff=Math.sin(tm*3.4)
 for(const [name,x,y,z] of [['Spine',0,0,.017*breath],['Skull',.13*sniff,.07*Math.sin(tm*5),.055*sniff],['EarL',.24*Math.exp(-170*(tm-.81)**2),0,0],['EarR',-.26*Math.exp(-230*(tm-1.04)**2),0,0]]){
 const key=Object.keys(rig.bones).find(k=>k.replace(/[^a-z]/gi,'')===name)
 if(key)pose(t,key,x,y,z,w,true,true)
 }
}
export function act(t,mode,value=0){
 if(t.phaseRat==='jump'&&t.ageRat<1)return
 if(t.phaseRat==='idle')idle(t,0)
 if(t.phaseRat==='run')stop(t,gait,.045)
 t.phaseRat=mode;t.ageRat=0;t.driveRat=value
 if(mode==='run'){play(t,gait,{here:true,rate:value/t.strideRat,fade:.04});ratSound(t,2,.12)}
 if(mode==='jump')play(t,leap,{here:true,rate:1,fade:.045,out:.046})
}
export function step(t,dt=$run.dt){
 if(!rig.bones||!t.collider?.at)return
 const prev=t.ageRat;t.ageRat+=dt
 if(t.phaseRat==='idle'){idle(t,Math.min(1,t.ageRat*7));travel(t,0)}
 if(t.phaseRat==='run'&&!travel(t,t.driveRat*dt))act(t,'idle')
 if(t.phaseRat==='jump'){
 const air=x=>Math.max(0,Math.min(1,(30*x-6)/12))
 travel(t,t.driveRat*(air(t.ageRat)-air(prev)))
 if(prev<.6&&t.ageRat>=.6)ratSound(t,3,.17)
 if(t.ageRat>=1)act(t,'idle')
 }
}

function* allBoxes(){yield* $havingAt($s2, 'bellblock');yield* fixedObstacles}

;$run.rule=2;$module("bramble.js",$m,{"step":"each","game":true});
