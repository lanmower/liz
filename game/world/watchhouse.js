import{havingAt as $havingAt,module as $module,random as $random,time}from"../../spawn/core/world.mjs";import{run as $run,site as $site}from"../../spawn/core/run.mjs";import{runs as $runs}from"../../spawn/net/authority.mjs";import*as $m from"./watchhouse.js";$run.rule=3;const $s0=$site("watchhouse.js",18,0),$s1=$site("watchhouse.js",37,1),$s2=$site("watchhouse.js",41,2);import {fixedObstacles} from "./outerGrid.js"
import {washDoor,barred} from "./wards.js"

const D=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y,a.z-b.z),pt=(x,y,z)=>({x,y,z})
function zone(p){if(p.y< -1.95&&p.z>61.65)return 22;if(p.z>55)return Math.abs(p.x)>2?Math.sign(p.x)*20:p.y>3?21:22;if(p.y< -1)return 22;if(p.y>7)return 21;return (p.y>3?10:0)+(Math.abs(p.x)<4.6?0:(p.x>0?1:3)+(p.z>47?1:0))}
function path(p){let k=zone(p),y=p.y>3?4.24:.14,x=Math.sign(p.x)*3.25,z=p.z>47?51:43
 if(k===22||k===21){let s=k===21?-1:1,h=s<0?8.34:-3.96;return [pt(0,h,54),pt(0,h,62.6),pt(s*3.25,h,62.6),pt(s*3.25,h,61.6),...path(pt(s*3.25,y,57))]}
 let r=Math.abs(k)===20?[pt(x,y,54)]:k%10?[pt(x*1.72,y,z),pt(x,y,z)]:[]
 if(y>3)r.push(pt(x,y,53),pt(0,y,53),pt(0,.14,46));else r.push(pt(x,y,45),pt(0,y,46));return r}
function clear(a,b){
 const dx=b.x-a.x,dz=b.z-a.z,ll=dx*dx+dz*dz
 if(ll<.04)return true
 for(let o of allBoxes()){let p=o.at;if(Math.abs(p.y-a.y-1)>o.size.y*.5)continue
 let u=Math.max(0,Math.min(1,((p.x-a.x)*dx+(p.z-a.z)*dz)/ll));if(Math.abs(p.x-a.x-u*dx)<o.size.x*.5&&Math.abs(p.z-a.z-u*dz)<o.size.z*.5)return false}
 return true
}
export function watch(t,team,dt,n){const $r=$run.rule,$t=$run.thing;try{let q=t.requiem,e=q.enemy,N=time.now
 if(N>q.tick){q.event=1+(q.event+Math.floor($random()*3))%4;q.tick=N+7+$random()*12-n*.6;if(q.event===2){for(let d of $havingAt($s0, 'belldoor')){let $g0=$run.rule=$runs($run.thing=d);if(d.belldoor.open&&$random()<.45)d.belldoor.open=false;};$run.rule=$r;$run.thing=$t;}}
 if(q.until>N){q.mode=0;q.next=N+5;t.route=[];q.focus=null;for(let b of team){let a=b.at,d=D(a,e);if(d<3.2){let x=pt(e.x+(e.x-a.x)*dt*1.5,e.y,e.z+(e.z-a.z)*dt*1.5);if(zone(x)===zone(e)&&x.z>40&&x.z<63&&Math.abs(x.x)<11&&clear(e,x)){e.x=x.x;e.z=x.z}}}return}
 let target=null,best=99,seen=false
 for(let b of team){if([0,1,2,3].some(i=>q['down'+i]===b.player))continue;let a=b.at,d=D(e,a),m=b.motion.move,v=Math.hypot(m.x,m.z),eyes=zone(a)===zone(e)&&d<10&&Math.abs(a.y-e.y)<2.3&&clear(e,a)
 if(d<best&&(eyes||d<v*2.3+n*.35&&v>.6)){target=b;best=d;seen=eyes}}
 const alarm=q.provoked>N&&team.find(b=>b.player===q.focus&&![0,1,2,3].some(i=>q['down'+i]===b.player))
 if(alarm&&!(target&&seen&&N>=q.next)){
  target=alarm;q.mode=2;t.search=N+4;t.strike=Math.max(t.strike||0,N+.65)
 }else if(target&&seen&&N>=q.next){if(q.mode!==2)t.strike=N+1.35;q.mode=2;q.focus=target.player;t.search=N+4
 if(best<1.42&&N>t.strike){for(let j=0;j<4;j++)if(!q['down'+j]){q['down'+j]=target.player;break}q.next=N+7;q.mode=0;t.route=[];return}}
 else if(q.mode===2){q.mode=3;t.search=N+5;q.focus=null}
 else if(q.mode===3&&N>t.search)q.mode=0
 if(target&&q.mode!==2&&(!seen||N>=q.next-6))q.mode=1
 if(!t.route?.length||target&&N>(t.plan||0)&&q.mode!==0){t.plan=N+.55;let a=target&&q.mode!==0?pt(target.at.x,target.at.y-.88,target.at.z):pt(($random()-.5)*6,.14,41+$random()*12)
 if(!target&&q.mode===3)a=pt(e.x+($random()-.5)*1.6,e.y,e.z+($random()-.5)*1.6)
 if(!target&&q.mode===1)q.mode=0
 let r=path(e),s=path(a);while(r.length>1&&s.length>1&&D(r.at(-2),s.at(-2))<.1){r.pop();s.pop()}
 t.route=zone(e)===zone(a)?[a]:[...r,...s.reverse(),a]}
 let v=t.route[0],d=D(e,v);if(d<.12){t.route.shift();return}
 for(let door of $havingAt($s1, 'belldoor')){let $g1=$run.rule=$runs($run.thing=door);if(!(washDoor(door)&&barred(q)&&!(q.wards&4))&&!door.belldoor.pair&&D(e,door.at)<1.7&&(Math.abs(Math.abs(door.at.x)-4.6)<.01?q.wards&(door.at.x>0?1:2):true))door.belldoor.open=true;};$run.rule=$r;$run.thing=$t;
 let u=Math.min(1,dt*(q.mode===2?2.05+n*.32:q.mode===1?1.55:.67+n*.11)/d);for(let k of ['x','y','z'])e[k]+=(v[k]-e[k])*u
}finally{$run.rule=$r;$run.thing=$t}}

function* allBoxes(){yield* $havingAt($s2, 'bellblock');yield* fixedObstacles}

;$run.rule=2;$module("watchhouse.js",$m,{"game":true});
