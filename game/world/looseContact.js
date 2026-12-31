import{havingAt as $havingAt,module as $module,random as $random,time}from"../../spawn/core/world.mjs";import{me,room}from"../../spawn/net/players.mjs";import{run as $run,site as $site}from"../../spawn/core/run.mjs";import*as $m from"./looseContact.js";$run.rule=3;const $s0=$site("looseContact.js",23,0);import {sound} from "./sound/sound.js"


const clack='cdn/sfx-single-hard-palm-smack-against-metal-flashlight-casing-short-dry-clack-and-small-spring-rattle.mp3'
export function contact(light,p,q,on,fallen){const $r=$run.rule,$t=$run.thing;try{
 const now=time.now
 const active=!room.build&&!me.god&&q?.seal&&!q.win&&!q.final&&!fallen&&p.at.space===1
 if(p.contactRound!==q?.round){p.contactRound=q?.round;p.closeContact=false;p.torchSpent=false;p.nextContact=0}
 if(!on){light.tapStart=undefined;return null}
 $run.rule=2;if(light.tapStart!==undefined){
  const t=now-light.tapStart
  if(t>=.54&&!light.tapped){
   light.tapped=true;sound(clack,null,{gain:.25})
   sound('cdn/sfx-wood-door-close-clunk-latch.mp3',null,{gain:.29,rate:1.86})
   sound('cdn/sfx-flashlight-switch-click.mp3',null,{gain:.23,rate:.79})
  }
  if(t>.86){light.tapStart=undefined;return null}
  const u=Math.max(0,t-.54),kick=Math.sin(u*34)*Math.exp(-u*13)
  const fade=me.reduceFlashing?1-.37*Math.sin(Math.min(t/.54,1)*Math.PI):t<.1?.16:t<.19?.76:t<.41?.085:t<.54?.32:1
  return [fade,kick]
 }
 if(!active||p.torchSpent||now<p.nextContact||q.until>now||q.provoked>now)return null
 for(const body of $havingAt($s0, 'veil','at')){$run.thing=body;const liz=body.shade?.at?body.shade:body;
  const a=liz.at,b=p.at,d=Math.hypot(a.x-b.x,a.z-b.z,a.y+.88-b.y)
  if(a.space!==b.space||d>5.4){p.closeContact=false;continue}
  if(p.closeContact||d>2.65||Math.abs(a.y+.88-b.y)>1.45)continue
  p.closeContact=true;p.nextContact=now+32
  if($random()>=.18)continue
  p.torchSpent=true;light.tapped=false;light.tapStart=now
  sound('cdn/sfx-flashlight-switch-click.mp3',null,{gain:.13,rate:1.42})
  return [me.reduceFlashing?1:.16,0]
 };$run.thing=$t;
 return null
}finally{$run.rule=$r;$run.thing=$t}}

;$run.rule=2;$module("looseContact.js",$m,{"game":true});
