import{destroy,havingAt as $havingAt,module as $module,spawnAt as $spawnAt,time}from"../../spawn/core/world.mjs";import{room}from"../../spawn/net/players.mjs";import{page,pointer}from"../../spawn/device/device.mjs";import{gpu}from"../../spawn/draw/gpu.mjs";import{adds as $adds,run as $run,site as $site}from"../../spawn/core/run.mjs";import{runs as $runs}from"../../spawn/net/authority.mjs";import*as $m from"./invitation.js";$run.rule=3;const $z=(v)=>{$run.add=0;return v};const $s0=$site("invitation.js",10,0),$s1=$site("invitation.js",20,1),$s2=$site("invitation.js",22,2),$s3=$site("invitation.js",45,3),$s4=$site("invitation.js",45,4),$s5=$site("invitation.js",47,5),$s6=$site("invitation.js",49,6),$s7=$site("invitation.js",50,7),$s8=$site("invitation.js",60,8),$s9=$site("invitation.js",63,9),$s10=$site("invitation.js",68,10),$s11=$site("invitation.js",69,11),$s12=$site("invitation.js",70,12),$s13=$site("invitation.js",76,13),$s14=$site("invitation.js",81,14),$s15=$site("invitation.js",93,15),$s16=$site("invitation.js",96,16);import {sound} from "./sound/sound.js"
export const schema={called:'bool',when:'time',keys:'bool',round:'u32',done:'bool'}
export const spill=new Float32Array(4)
let replayLocked=false
export function introLocks(){replayLocked=true}


function contact(west,fromOpen){return fromOpen?(west?.87:.724):(west?.336:.68)}
export function catchGate(){const $r=$run.rule,$t=$run.thing;try{
 for(let l of $havingAt($s0, 'woodlatch')){let $g0=$run.rule=$runs($run.thing=l);
  const b=l.woodlatch
  if(b.blocked)continue
  const west=l.at.x<0,fromOpen=b.moving?b.fromOpen:b.open
  b.fromOpen=fromOpen;b.open=!fromOpen;b.blocked=true
  b.swing=contact(west,fromOpen);b.moving=false;b.hitAt=0
 };$run.rule=$r;$run.thing=$t;
}finally{$run.rule=$r;$run.thing=$t}}
let hud,ring,heard=false,blink=0,side=1
export function invite(dt,q){const $r=$run.rule,$t=$run.thing;try{
 for(let t of $havingAt($s1, 'invitation')){const $h1=t;let $g1=$run.rule=$runs($run.thing=t);
 let a=t.invitation
 for(let leaf of $havingAt($s2, 'woodlatch')){$run.thing=leaf;
 let b=leaf.woodlatch
 if(q&&q.round!==a.round&&!b.blocked)b.open=false
 const west=leaf.at.x<0
 
 const stop=contact(west,b.fromOpen)
 const target=b.blocked?Math.fround(stop):(b.open?1:0)
 if(Math.abs(b.swing-target)>.000001||b.moving){
  const delta=target-b.swing,travel=dt*(b.blocked?.81:.58)
  if(Math.abs(delta)<=travel){b.swing=target;if(b.blocked)b.hitAt=time.now;b.moving=false}
  else $z(b.swing+=$adds(Math.sign(delta)*travel))
 }
 const age=time.now-b.hitAt
 if(b.blocked&&b.hitAt>0&&age>=0&&age<.88&&leaf.knock!==b.hitAt){
  leaf.knock=b.hitAt
  if(west){const at=[1,b.fromOpen?-1.94:-.31,1,b.fromOpen?8.6:9.25];sound('cdn/sfx-heavy-bang-on-glass-then-rattling-metal-short.mp3',at,{gain:.57,rate:.79});sound('cdn/sfx-hit.mp3',at,{gain:.53,rate:.64})}
  else sound('cdn/sfx-single-hard-palm-smack-against-metal-flashlight-casing-short-dry-clack-and-small-spring-rattle.mp3',leaf,{gain:.24,rate:.67})
 }
 const recoil=b.blocked&&b.hitAt>0&&age>=0&&age<.88?(b.fromOpen?1:-1)*(west?.158:.093)*Math.abs(Math.sin(age*16))*Math.exp(-age*5.3):0
 const angle=1.49*b.swing*b.swing*(3-2*b.swing)+recoil
 const yaw=west?angle:Math.PI-angle
 if(Math.abs(leaf.rotation.y-yaw)>.00001)leaf.rotation.y=yaw
 };$run.thing=$h1;
 if(q&&q.round!==a.round){a.round=q.round;a.called=a.keys=a.done=false;for(let w of $havingAt($s3, 'wicket')){$run.thing=w;w.wicket.open=false;;};$run.thing=$h1;for(let d of $havingAt($s4, 'belldoor')){$run.thing=d;if(d.belldoor.pair)d.belldoor.open=false;};$run.thing=$h1;}
 if(q?.seal)a.done=true
 for(let w of $havingAt($s5, 'wicket')){$run.thing=w;if(w.wicket.swing!==(w.wicket.open?1:0)){let b=w.wicket;b.swing=Math.max(0,Math.min(1,b.swing+(b.open?1:-1)*dt*.68));w.rotation.y=b.side*1.48*b.swing*b.swing*(3-2*b.swing)};};$run.thing=$h1;
 
 if(room.build&&a.called&&!a.done&&!a.keys){let waiting=true;for(let b of $havingAt($s6, 'player','motion/move'))if(b.at.z>14)waiting=false;if(waiting)a.called=false}
 if(!a.called){for(let b of $havingAt($s7, 'player','motion/move')){$run.thing=b;if(b.at.space===1&&b.at.z>22.5&&b.at.z<36&&Math.abs(b.at.x)<7){a.called=true;a.when=time.now;break};};$run.thing=$h1;}
 if(a.called&&!heard&&time.now-a.when<2){heard=true;sound('cdn/sfx-heavy-antique-iron-door-bolt-sliding-back-clack.mp3',null,{gain:.48});page.moment('Someone let us in',6,8)}if(!a.called)heard=false
 let active=a.called&&!a.done&&time.now-a.when>.55
 let f=active?Math.min(1,(time.now-a.when-.55)*.63):0
 if(spill[0]!==Math.fround(f)){spill[0]=f;gpu.writeBuffer(spill)}
 return active
 };$run.rule=$r;$run.thing=$t;
}finally{$run.rule=$r;$run.thing=$t}}
export function gardens(p,h,off){const $q=$run.rule,$t=$run.thing;let $r=$q;try{
 let msg='',action=null
 for(let t of $havingAt($s8, 'invitation')){const $h7=t;let $g7=$run.rule=$runs($run.thing=t);
 let a=t.invitation,x=p?.at.x,z=p?.at.z,y=p?.at.y
 const keys=a.keys&&!replayLocked
 if(!keys&&!ring){side=1;ring=$spawnAt($s9, {keepersRing:true,at:[1,side*2,1.59,39.53],passable:true})}
 if(keys&&ring){destroy(ring);ring=null}
 if(!p||off||p.at.space!==1||y<0||y>3){$run.rule=$r=$g7;break}
 if(Math.abs(x)<3&&Math.abs(z-10.12)<2.8){
 let wreck=false,busy=false
 for(let v of $havingAt($s10, 'saloon'))if(v.at.space===1&&Math.abs(v.at.x)<2.35&&Math.abs(v.at.z-7.17)<1.85&&Math.cos(v.rotation.z)<-.8)wreck=true
 for(let l of $havingAt($s11, 'woodlatch'))if(l.woodlatch.moving||(l.woodlatch.blocked&&l.woodlatch.hitAt>0&&time.now-l.woodlatch.hitAt<.72))busy=true
 for(let leaf of $havingAt($s12, 'woodlatch')){$run.thing=leaf;
 let c=Math.cos(leaf.rotation.y),s=Math.sin(leaf.rotation.y),dx=p.at.x-leaf.at.x,dz=p.at.z-10.12,u=dx*c-dz*s,k=dx*s+dz*c
 if(u>-.14&&u<2.36&&Math.abs(k)<.35){let shift=(k<0?-.36:.36)-k;$z(p.at.x+=$adds(shift*s));$z(p.at.z+=$adds(shift*c))}
 let b=leaf.woodlatch
 if(Math.abs(x)<1.85&&Math.abs(z-10.12)<2.12&&((z-10.12)*Math.cos(h.look.turn)>0)&&!busy&&(b.blocked||b.swing===0||b.swing===1)){
 if(!keys){msg='Locked  ·  Keys in the foyer';action=()=>sound('cdn/sfx-wood-door-close-clunk-latch.mp3',null,{gain:.34});continue}
 msg=b.blocked&&wreck?(b.fromOpen?'Wreck in the way · Push back open':'Wreck in the way · Pull shut'):b.open?'Close carriage gate':'Open carriage gate';action=()=>{const $r=$run.rule,$t=$run.thing;try{let goal=!b.open,jam=wreck&&!b.blocked;for(let other of $havingAt($s13, 'woodlatch')){let $g9=$run.rule=$runs($run.thing=other);let latch=other.woodlatch;latch.fromOpen=!goal;latch.open=goal;latch.blocked=jam;latch.hitAt=0;latch.moving=true;};$run.rule=$r;$run.thing=$t;sound('cdn/sfx-heavy-wrought-iron-gate-creaking-open.mp3',[1,0,1,10.12],{gain:.44,rate:goal?.82:.95})}finally{$run.rule=$r;$run.thing=$t}}
 }
 };$run.thing=$h7;
 }
 if(!keys&&z>39.5&&Math.hypot(x-side*2,z-39.53)<2.32&&((x-side*2)*Math.sin(h.look.turn)+(z-39.53)*Math.cos(h.look.turn)>.18||Math.hypot(x-side*2,z-39.53)<.72)){msg='Take groundskeeper’s keys';action=()=>{a.keys=true;replayLocked=false;sound('cdn/sfx-small-ring-of-metal-keys-jingle.mp3',null,{gain:.45})}}
 for(let w of $havingAt($s14, 'wicket')){$run.thing=w;let b=w.wicket,dx=x-w.at.x,dz=z-w.at.z,span=.12+.16*(w.gardenIron||16)
 if(room.build&&keys){
  if(Math.abs(dx)<3.1&&dz>-.2&&dz<span+.22){
   msg=b.open?'Close garden gate':'Open garden gate'
   action=()=>{b.open=!b.open;sound('cdn/sfx-heavy-wrought-iron-gate-creaking-open.mp3',w,{gain:.4,rate:b.open?1:.87})}
  }
 }else if(!b.open&&Math.abs(dx)<1.72&&dz>-.05&&dz<span+.05){let free=keys;msg=free?'Unlock garden gate':'Locked  ·  Keys in the foyer';action=()=>{sound('cdn/sfx-wood-door-close-clunk-latch.mp3',null,{gain:.35});if(free){b.open=true;sound('cdn/sfx-heavy-wrought-iron-gate-creaking-open.mp3',null,{gain:.35})}}}
 let c=Math.cos(w.rotation.y),s=Math.sin(w.rotation.y),u=dx*s+dz*c,k=dx*c-dz*s
 if(u>-.1&&u<span+.11&&Math.abs(k)<.34){let n=(k<0?-.35:.35)-k;$z(p.at.x+=$adds(n*c));$z(p.at.z-=$adds(n*s))}
 };$run.thing=$h7;
 };$run.rule=$r;$run.thing=$t;
 $run.rule=2;if(!msg){if(hud){destroy(hud);hud=null}return false}
 if(!hud)hud=$spawnAt($s15, {press:{},style:'position:absolute;bottom:17%;@media(pointer:coarse) and (orientation:portrait){bottom:36%}left:50%;transform:translateX(-50%);white-space:nowrap;background:#160f0bef;border:1px solid #ac805a88;color:#ffdfad;font:15px Georgia;padding:13px'})
 hud.text=(pointer.touch?'':'E  ·  ')+msg;if(h.use.pressed||hud.press.pressed)action();return true
}finally{$run.rule=$q;$run.thing=$t}}
export function answered(){const $r=$run.rule,$t=$run.thing;try{for(let t of $havingAt($s16, 'invitation')){let $g11=$run.rule=$runs($run.thing=t);t.invitation.done=true;};$run.rule=$r;$run.thing=$t;}finally{$run.rule=$r;$run.thing=$t}}
export function hideGates(){if(hud){destroy(hud);hud=null}}

;$run.rule=2;$module("invitation.js",$m,{"game":true});
