import{havingAt as $havingAt,module as $module,time}from"../../spawn/core/world.mjs";import{adds as $adds,law as $law,run as $run,site as $site}from"../../spawn/core/run.mjs";import*as $m from"./guide.js";$run.rule=3;const $z=(v)=>{$run.add=0;return v};const $s0=$site("guide.js",18,0),$s1=$site("guide.js",45,1),$s2=$site("guide.js",49,2);import {acrossIron} from "./ww/rail.js"
import {ledger,rank} from "./requiem.js"
export const local=true
export const schema={active:'bool',speed:'f32',phase:'f32',rate:'f32',turn:'f32',owner:'thing'}
const {hypot,min,max,atan2,sin,cos,PI,exp}=Math
const dist=(p,b)=>hypot(b.x-p.x,b.y-p.y,b.z-p.z)


export function lead(n,b,dt){
 const g=n.guide,p=n.at,a=b.at,foot={x:a.x,y:a.y-.9+.015,z:a.z},r=n.route??=[foot]
 const rite=ledger()
 if(rite?.seal&&!rite.win&&rite.enemy.space===1){
 let e=rite.enemy,delta=dist(p,e),last=n.lastRef||e
 let v=Math.min(3.7,dist(last,e)/Math.max(.001,dt));n.lastRef={x:e.x,y:e.y,z:e.z}
 g.active=true;n.state=rite.mode===2?'roused':'dormant';n.awake=rite.mode===2?1:0;$z(g.speed+=$adds((v-g.speed)*Math.min(1,dt*9)));g.rate=g.speed*4.9;let before=g.phase;$z(g.phase+=$law(dt*g.rate))
 if(Math.floor(before/PI)!==Math.floor(g.phase/PI))n.stepSound=true
 if(delta>.025){let a=atan2(p.x-e.x,p.z-e.z)-n.rotation.y;g.turn=atan2(sin(a),cos(a));$z(n.rotation.y+=$adds(g.turn*Math.min(1,dt*8)))}
 n.prey=null;for(let b of $havingAt($s0, 'player','motion/move'))if(rite.focus===b.player)n.prey={x:b.at.x,y:b.at.y,z:b.at.z}
 n.at=[1,e.x,e.y,e.z];return}
 const here=a.space===1&&a.z>38.74&&a.z<64&&Math.abs(a.x)<12.3&&a.y<12
 n.prey=g.active?{x:a.x,y:a.y,z:a.z}:null
 let d=dist(r[r.length-1],foot)
 const fresh=n.routeEpoch!==3;n.routeEpoch=3
 if(fresh||d>2||a.space!==p.space){n.route=[foot];g.active=false;n.waitForDoll=false;g.speed=0;n.at=[a.space,foot.x,foot.y-12,foot.z];n.tension=0;n.state='dormant';n.awake=0;n.pulse=0;return}
 
 if((b.motion.move.airborne||!b.motion.move.stands)&&r.length)foot.y=r[r.length-1].y
 if(d>.055){
   
   if(g.active)for(let j=0;j<r.length-5;j++)if(dist(r[j],foot)<.19){r.length=j+1;break}
   r.push(foot)
 }
 
 if(g.active&&acrossIron(p,foot)){
   const total=dist(p,foot)
   if(total>.1&&(!n.ironAim||dist(n.ironAim,foot)>.12)){
    n.ironAim=foot;r.length=0
    const count=Math.ceil(total/.09)
    for(let i=1;i<=count;i++){const u=i/count;r.push({x:p.x+(foot.x-p.x)*u,y:p.y+(foot.y-p.y)*u,z:p.z+(foot.z-p.z)*u})}
   }
 }else n.ironAim=null
 if(n.waitForDoll&&g.active){g.speed=0;return}
 let len=0;for(let i=1;i<r.length;i++)len+=dist(r[i-1],r[i])
 if(!g.active){if(len<1.9)return;g.active=true;n.at=[a.space,r[0].x,r[0].y,r[0].z];n.rotation.y=atan2(r[0].x-r[1].x,r[0].z-r[1].z);return}
 len+=dist(p,r[0]);let gap=max(0,len-1.78),want=min(7.2,gap*3.4),limit=7.2,turnSpeed=13
 let chase=8.4;for(const t of $havingAt($s1, "hushWalk"))chase=t.hushWalk.chase.value||8.4
 limit=chase;want=min(limit,gap*6.4)
 let house=here||p.z>38.8&&a.z>34&&p.z<64&&Math.abs(p.x)<12.3
 if(house){
   let speed=.78;for(const t of $havingAt($s2, 'hushWalk'))speed=t.hushWalk.pace.value||.78
   let q=ledger(),wrath=rank(q);speed*=1+.21*wrath;if(q&&(q.until>time.now||q.win)){g.speed=0;g.rate=0;return}
   let m=b.motion.move,running=here&&hypot(m.x,m.z)>5.4,quiet=hypot(m.x,m.z)<.65
   n.pulse=(n.pulse||0)+dt
   n.awake=n.fury?1:0;n.alert=0;n.tension=0
   
   let phase=n.pulse%6.45,listen=(phase>=1.89&&phase<3.1)||phase>=4.81
   n.catchup=len>4.6||n.catchup&&len>2.8
   if(n.catchup)listen=false
   if(!n.awake&&listen)g.speed=0
   n.state=n.awake?(n.alert>0?'listening':'roused'):listen?'waiting':'dormant'
   if(n.awake&&n.alert>0)n.alert=max(0,n.alert-dt)
   if(n.fury)n.state='roused'
   if(n.fury){gap=max(0,len-.34);chase*=1+.09*wrath}
   limit=n.state==='roused'?chase:speed
   if(n.state==='roused'){turnSpeed=12;want=min(limit,gap*6.4)}
   else{
     turnSpeed=.69
     gap=max(0,len-1.78)
     const dragging=.69+.31*cos(g.phase+.35)
     want=listen||n.state==='listening'?0:min(limit*dragging,gap*2.5)
   }
 }else{n.state='following';n.tension=n.awake=n.pulse=0}
 g.speed=min(limit,g.speed+(want-g.speed)*(1-exp(-dt*(house&&n.state!=='roused'?4:14))))
 if(n.state==='waiting'||n.state==='listening'){g.speed=0;g.rate=0;g.turn=0;return}
 
 const follower=n.trailing||0
 g.speed=Math.min(g.speed,Math.max(.18,min(2.1,1.94*chase/8.4/(1+.47*Math.abs(g.turn)))/(1+min(.7,2.05*Math.abs((r[min(8,r.length-1)]?.y??p.y)-p.y)*2))-Math.max(0,follower-.21)*1.8))
 let left=min(gap,g.speed*dt),walked=left
 if(left===0&&want===0)g.speed=0
 while(left>0&&r.length>1){let h=r[0],l=dist(p,h);if(l<=left){p.x=h.x;p.y=h.y;p.z=h.z;r.shift();left-=l}else{for(let k of ['x','y','z'])$z(p[k]+=$adds((h[k]-p[k])*left/l));left=0}}
 let aim=gap<.18?foot:r[min(4,r.length-1)],delta=atan2(p.x-aim.x,p.z-aim.z)-n.rotation.y
 let angle=atan2(sin(delta),cos(delta));$z(n.rotation.y+=$adds(angle*(1-exp(-dt*turnSpeed))));g.turn=max(-1,min(1,angle))
 let stride=PI/max(house?.47:.76,min(1.52,.48+.17*g.speed)),before=g.phase;g.rate=stride*g.speed;$z(g.phase+=$adds(stride*walked))
 if(Math.floor(before/PI)!==Math.floor(g.phase/PI)&&Math.abs(p.y-foot.y)<2)n.stepSound=true
}

;$run.rule=2;$module("guide.js",$m,{"game":true});
