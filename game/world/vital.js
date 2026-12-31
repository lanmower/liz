import{destroy,module as $module,spawnAt as $spawnAt}from"../../spawn/core/world.mjs";import{pointer}from"../../spawn/device/device.mjs";import{me}from"../../spawn/net/players.mjs";import{run as $run,site as $site}from"../../spawn/core/run.mjs";import*as $m from"./vital.js";$run.rule=3;const $s0=$site("vital.js",9,0),$s1=$site("vital.js",10,1),$s2=$site("vital.js",11,2),$s3=$site("vital.js",12,3),$s4=$site("vital.js",13,4),$s5=$site("vital.js",13,5),$s6=$site("vital.js",14,6),$s7=$site("vital.js",31,7);import {sound} from "./sound/sound.js"

const burst=6.5, recovery=3, rest=.38, wind=.3
let energy=1, delay=0, spent=false, active=false, beat=0, widen=0, toggle=false, hint=0
let dial, mark, band, tag, touchBtn, lastTag='', lastLevel=-1, lastPulse='', lastBox='', lastBtn=''
const gold='#ffe3a8', scarlet='#ff8a6b'
export function showFeet(visible){if(dial){destroy(dial);dial=null}if(touchBtn){destroy(touchBtn);touchBtn=null}lastBox=lastPulse=lastTag=lastBtn='';toggle=false}
function hud(){
 mark=$spawnAt($s0, {style:'position:absolute'})
 band=$spawnAt($s1, {style:'position:absolute'})
 tag=$spawnAt($s2, {style:'position:absolute'})
 dial=$spawnAt($s3, {style:'position:absolute;pointer-events:none',children:[
  $spawnAt($s4, {style:'position:absolute;left:8%;right:2%;height:11px;top:16px;background:linear-gradient(#0d1011,#241b16);border:1px solid #ad8c5e;box-shadow:0 2px 6px #000;border-radius:1px',children:[band,$spawnAt($s5, {style:'position:absolute;inset:1px;background:repeating-linear-gradient(90deg,transparent 0%,transparent 9.45%,#302013b0 9.45%,#302013b0 10%)'})]}),
  $spawnAt($s6, {style:'position:absolute;right:0;top:17px;width:9px;height:9px;background:#39271b;box-shadow:0 0 2px #090706;border:1px solid #e1be81;transform:rotate(45deg)'}),
  mark,tag]})
}
function show(low){const $r=$run.rule,$t=$run.thing;try{
 if(!dial)hud()
 let small=pointer.touch, f=spent||energy<=.24, ink=f?scarlet:gold
 const note=spent?'WINDED':small?'':hint>0?'HOLD SHIFT  ·  RUN':'STAMINA'
 let box=[small,energy===1&&hint<=0&&!active,spent].join(':')
 $run.rule=2;if(lastBox!==box){lastBox=box;dial.style=`position:absolute;pointer-events:none;left:50%;transform:translateX(-50%);width:${small?'min(33vw, 222px)':'min(238px, 58vw)'};bottom:calc(env(safe-area-inset-bottom) + ${small?'1vmin':'3.5vmin'});height:48px;opacity:${energy===1&&hint<=0&&!active?0:1};transition:opacity .45s`}
 if(lastTag!==note+ink){lastTag=note+ink;tag.text=note;tag.style=`position:absolute;left:55%;top:${small?'-4px':'-5px'};transform:translateX(-50%);font:bold 12px Georgia,serif;color:${ink};text-shadow:0 1px 3px black,0 1px 6px #000,0 0 8px #000;letter-spacing:2px;white-space:nowrap`}
 const level=Math.round(energy*200);$run.rule=$r;
 if(lastLevel!==level+(f?300:0)){lastLevel=level+(f?300:0);band.style=`position:absolute;left:1px;top:2px;height:5px;width:calc(${level/2}% - ${level/100}px);background:linear-gradient(0deg,${f?'#a22f24':'#b48047'},${ink} 72%,${f?'#ffc7a6':'#fff9d9'});box-shadow:0 0 7px ${ink}88`}
 const pulse=(beat<.115||beat>.19&&beat<.26)&&!me.reduceMotion
 $run.rule=2;if(lastPulse!==ink+pulse){lastPulse=ink+pulse;mark.style=`position:absolute;left:-8px;top:0;width:43px;height:43px;background:url('${f?'faint.svg':'vitals.svg'}') center/contain no-repeat;transform:scale(${pulse?1.08:1});transition:transform .09s`};$run.rule=$r;
 if(touchBtn){let text=spent?'REST':toggle&&!low?'WALK':'SPRINT';if(lastBtn!==text){lastBtn=text;touchBtn.text=text;touchBtn.style=`position:absolute;bottom:calc(env(safe-area-inset-bottom) + max(38vmin,132px));right:calc(env(safe-area-inset-right) + 7vmin);@media(orientation:landscape){right:calc(env(safe-area-inset-right) + 88px)}width:max(90px,24vmin);height:max(48px,12vmin);background:${toggle?'#644528de':'#0b191ede'};color:${ink};border:1px solid #e6c9928a;border-radius:40px;font:bold 14px Georgia;display:flex;align-items:center;justify-content:center;&:active{background:#594430}`}}
}finally{$run.rule=$r;$run.thing=$t}}
export function running(h,blocked,forward){const $r=$run.rule,$t=$run.thing;try{
 $run.rule=2;if(pointer.touch&&!touchBtn)touchBtn=$spawnAt($s7, {press:{},style:'position:absolute'})
 if(touchBtn?.press.pressed&&!spent)toggle=!toggle
 if(blocked)toggle=false
 active=!!(!blocked&&!spent&&(h.run.held||h.rush.held||toggle)&&Math.hypot(h.move.right,forward)>.15)
 return active
}finally{$run.rule=$r;$run.thing=$t}}
export function exert(body,x,z,dt){const $r=$run.rule,$t=$run.thing;try{
 let moving=active&&Math.hypot(body.at.x-x,body.at.z-z)>dt*.45
 $run.rule=2;if(moving){
  hint=0;delay=rest;energy=Math.max(0,energy-dt/burst)
  if(energy<=0){spent=true;toggle=false;sound('cdn/sfx-short-winded-shaky-breath-exhale-after-running.mp3',null,{gain:.38})}
 }else{
  hint-=dt;delay=Math.max(0,delay-dt)
  if(!delay)energy=Math.min(1,energy+dt/recovery)
  if(spent&&energy>=wind)spent=false
 }
 beat+=dt
 if(beat>1.16-(1-energy)*.54-(moving?.17:0)){
  beat=0
  if(energy<.92)sound('cdn/sfx-single-muted-human-heartbeat-lub-dub.mp3',null,{gain:.045+.27*(1-energy)**2,rate:.98+.16*(1-energy)})
 }
 body.endurance=energy; body.winded=spent;$run.rule=$r;
 show(body.duck?.down)
 widen+=((moving?1:0)-widen)*(1-Math.exp(-dt*6))
 return me.reduceMotion?0:widen*.052
}finally{$run.rule=$r;$run.thing=$t}}

;$run.rule=2;$module("vital.js",$m,{"game":true});
