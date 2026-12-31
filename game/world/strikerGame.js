import{me}from"../../spawn/net/players.mjs";import{destroy,havingAt as $havingAt,module as $module,spawnAt as $spawnAt,time}from"../../spawn/core/world.mjs";import{pointer}from"../../spawn/device/device.mjs";import{gpu}from"../../spawn/draw/gpu.mjs";import{adds as $adds,run as $run,site as $site}from"../../spawn/core/run.mjs";import*as $m from"./strikerGame.js";$run.rule=3;const $z=(v)=>{$run.add=0;return v};const $s0=$site("strikerGame.js",8,0),$s1=$site("strikerGame.js",11,1),$s2=$site("strikerGame.js",15,2),$s3=$site("strikerGame.js",15,3),$s4=$site("strikerGame.js",15,4),$s5=$site("strikerGame.js",15,5),$s6=$site("strikerGame.js",15,6),$s7=$site("strikerGame.js",21,7);import {buffers} from "./striker.js"
import {sound} from "./sound/sound.js"
export const schema='bool'
let ui,key,needle,msg,start=-10,peak,score,barks=['A sickly moth!','The vicar’s left knee!','A most violent crumpet!','MOTHER IS AWAKE!'],tries=0,pending=false
export function step(t,dt=$run.dt){const $r=$run.rule,$t=$run.thing;try{
 if(!me)return
 let body,h
 for(const b of $havingAt($s0, 'player','at','motion/move'))if(b.player===me)body=b
 let x=body?.at?.x-43,z=body?.at?.z-81
 let now=time.now,a=now-start
 if(body?.at?.space===1&&!body.saddled&&x>1.7&&x<5.8&&Math.abs(z)<2.2&&Math.abs(body.at.y-1)<2)for(const b of $havingAt($s1, 'player','hand'))if(b.player===me)h=b.hand
 let active=h&&Math.sin(h.look.turn)*x+Math.cos(h.look.turn)*z>.48*Math.hypot(x,z)
 $run.rule=2;if(!active&&ui){destroy(ui);ui=null}
 if(!active&&a>3)return
 if(active&&!ui){ui=$spawnAt($s2, {style:`position:absolute;left:50%;transform:translateX(-50%);bottom:max(14%,72px);@media(max-width:600px){bottom:31%};width:min(276px,72vw);padding:8px;background:#24110df5;border:3px double #d3ac68;text-align:center;color:#ffe4ad;font:bold 14px Georgia;z-index:45;`,children:[msg=$spawnAt($s3, {text:'Hit the gold for tickets',style:'color:#ffe4ad'}),$spawnAt($s4, {style:'position:relative;margin:9px auto;height:10px;width:94%;background:linear-gradient(to right,#41221e 23%,#9d4932 23% 35%,#27736d 35% 44%,#ffc254 44% 56%,#27736d 56% 65%,#9d4932 65% 77%,#41221e 77%);',children:[needle=$spawnAt($s5, {style:''})]}),key=$spawnAt($s6, {text:pointer.touch?'SWING':'E   •   SWING',press:{},style:'display:grid;place-items:center;height:48px;background:#7b281c;border:1px solid #ac7138;color:#ffe6ab;letter-spacing:2px;'})]})}
 let v=Math.sin(now*3.85)
 if(ui){if(a>=2.25){if(a<3)msg.text='Hit the gold for tickets';needle.style=`position:absolute;top:-5px;left:${50+v*50}%;width:4px;height:20px;background:#fff;box-shadow:0 0 5px black;`
 if(h.use.pressed||key.press.pressed){start=now;pending=true;a=0;tries++;let d=Math.abs(v);score=d<.12?3:d<.30?2:d<.54?1:0;peak=score===3?4.94:4.78-4.53*d;msg.text='The jury deliberates…';key.text='✦   ✦   ✦'}}else key.text='✦   ✦   ✦'}
 if(a>=.21&&a-dt<.21)sound('cdn/sfx-heavy-steel-elevator-gate-slam-locking-bolt.mp3',null,{gain:.54,rate:1.35})
 if(a>=.72&&pending){pending=false;if(score===3){sound('cdn/sfx-deep-church-bell-resonant-single-strike.mp3',null,{gain:1.2});sound('cdn/sfx-single-high-bronze-bell-toll-with-long-eerie-metallic-decay.mp3',null,{gain:.93})}
 for(const p of $havingAt($s7, 'fairbook','player')){$run.thing=p;if(p.player===me)$z(p.fairbook.tickets+=$adds(score));};$run.thing=$t;
 if(ui)msg.text=score?barks[score]+'  +'+score+' ticket'+(score===1?'':'s'):['A sickly moth!','Summon the wet nurse!','Was that a sneeze, sir?'][tries%3]}
 if(a>=2.25&&ui)key.text=pointer.touch?'SWING':'E   •   SWING'
 let u=(a-.21)/.51,b=Math.max(0,a-.72),p=buffers.strikerPose
 p[0]=a<.21?1.34*(1-(a/.21)**2):Math.min(1.34,(a-.21)*1.72)
 p[1]=(peak||0)*Math.max(0,u*(2-u));p[2]=score===3?.32*Math.sin(14*b)*Math.exp(-3*b):0;p[3]=score===3&&b>0?Math.exp(-4*b):0
 gpu.writeBuffer(p);$run.rule=$r;
}finally{$run.rule=$r;$run.thing=$t}}

;$run.rule=2;$module("strikerGame.js",$m,{"step":"each","game":true});
