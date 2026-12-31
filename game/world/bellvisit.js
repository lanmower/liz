import{destroy,havingAt as $havingAt,module as $module,nearAt as $nearAt,random as $random,spawnAt as $spawnAt,time}from"../../spawn/core/world.mjs";import{me}from"../../spawn/net/players.mjs";import{page,pointer}from"../../spawn/device/device.mjs";import{adds as $adds,run as $run,site as $site}from"../../spawn/core/run.mjs";import{runs as $runs}from"../../spawn/net/authority.mjs";import*as $m from"./bellvisit.js";$run.rule=3;const $z=(v)=>{$run.add=0;return v};const $s0=$site("bellvisit.js",16,0),$s1=$site("bellvisit.js",18,1),$s2=$site("bellvisit.js",26,2),$s3=$site("bellvisit.js",30,3),$s4=$site("bellvisit.js",43,4),$s5=$site("bellvisit.js",60,5),$s6=$site("bellvisit.js",61,6),$s7=$site("bellvisit.js",65,7),$s8=$site("bellvisit.js",65,8),$s9=$site("bellvisit.js",65,9),$s10=$site("bellvisit.js",76,10),$s11=$site("bellvisit.js",81,11),$s12=$site("bellvisit.js",86,12),$s13=$site("bellvisit.js",89,13);import {approach,hush,slamming,aftershock} from "./threshold.js"
import {listen,restHouse} from "./listening.js"
import {invite,gardens,answered} from "./invitation.js"
import {contact} from "./looseContact.js"
import {rites,locked,ledger,unlock,down} from "./requiem.js"
import {carry,stow} from "./optics.js"
import {hinge,breath} from "./bellquiet.js"
let glow,cast=0,recital=false, draft
import {sound} from "./sound/sound.js"
let visit,away=false,torch,hold=0,lamp,shine=true
export function travel(){if(visit){destroy(visit);visit=null}return false}
let use,held,foot=0,just=false

export function showTorch(on){const $r=$run.rule,$t=$run.thing;try{if(!on){stow();if(lamp){destroy(lamp);lamp=null}$run.rule=2;if(torch){destroy(torch);torch=null};$run.rule=$r;}}finally{$run.rule=$r;$run.thing=$t}}
export function flashlight(){const $r=$run.rule,$t=$run.thing;try{
 let key;for(const t of $havingAt($s0, 'bellpass','player'))if(t.player===me)key=t.bellpass
 if(!key)return shine
 $run.rule=2;if(!torch)torch=$spawnAt($s1, {text:pointer.touch?'Torch':'F  ·  Torch',press:{},style:'position:absolute;top:calc(env(safe-area-inset-top) + 16px);right:calc(env(safe-area-inset-right) + 160px);background:#141310a1;border:1px solid #eec98755;color:#f5e2bc;padding:12px 16px;font:14px Georgia,serif'})
 if(!pointer.touch)torch.style="display:none";if(key.torch.pressed||torch.press.pressed){shine=!shine;sound('cdn/sfx-flashlight-switch-click.mp3',null,{gain:.38})}
 const label=(pointer.touch?'':'F  ·  ')+(shine?'Torch':'Torch off')
 if(torch.text!==label)torch.text=label
 return shine
}finally{$run.rule=$r;$run.thing=$t}}
export function manor(dt,gallery){const $r=$run.rule,$t=$run.thing;try{
 
 for(const t of $havingAt($s2, 'viewLight','at')){let $g0=$run.rule=$runs($run.thing=t);if(Math.abs(t.at.x+.43)<.0005&&Math.abs(t.at.z-56.06)<.0005&&t.light?.lamp?.range<4)destroy(t);};$run.rule=$r;$run.thing=$t;

 const inviting=invite(dt,ledger())
 
 for(const t of $havingAt($s3, 'belldoor')){const $h1=t;let $g1=$run.rule=$runs($run.thing=t);
   const d=t.belldoor,sg=d.pair||1,ajar=inviting&&d.pair===1&&!d.open,target=d.open?(d.side||1):ajar?.31:0
   
   const fold=Math.abs(Math.abs(t.at.x)-4.6)<.02&&Math.abs(t.at.z-51)<.74&&target<=0
   const travel=fold?2.46:1.565
   if(d.a===target && (!fold||!target||Math.abs(t.rotation.y-(d.base-travel))<.001))continue
   if(ajar)d.side=1
   let a=d.a+Math.max(-dt*(ajar?.19:d.pair&&slamming()?3.4:d.pair?.83:1.02),Math.min(dt*(ajar?.19:d.pair&&slamming()?3.4:d.pair?.83:1.02),target-d.a))
   if(Math.abs(target-a)<.0001)a=target
   const u=Math.abs(a), sweep=u*u*(3-2*u)+.024*Math.sin(4*Math.PI*u)*Math.sin(Math.PI*u)**2
   const angle=d.base+sg*(fold&&a<0?travel:1.565)*Math.sign(a)*sweep
   
   let stop=false
   for(const body of $havingAt($s4, 'player','motion/move')){
     if(body.at.space!==t.at.space||Math.abs(body.at.y-t.at.y-.9)>1.3)continue
     let x=body.at.x-t.at.x,z=body.at.z-t.at.z
     if(x*x+z*z>3.4)continue
     const dist=w=>Math.hypot(Math.max(0,Math.abs(sg*(x*Math.cos(w)-z*Math.sin(w))-(d.pair?.61:.715))-(d.pair?.61:.715)), x*Math.sin(w)+z*Math.cos(w))
     let next=dist(angle)
     if(next<.315&&next<dist(t.rotation.y)-.00001){stop=true;break}
   }
   if(!stop){
    const old=Math.abs(d.a)
    if(d.pair!==-1){
     if((old<.09&&u>=.09)||(old>.89&&u<=.89))t.creaking=sound(hinge,[1,t.at.x,t.at.y+1.35,t.at.z],{gain:.19,rate:(d.pair?.88:1.05)*(d.open?1:.94)})
     if(!u&&old>0&&!(d.pair&&slamming()))sound('cdn/sfx-wood-door-close-clunk-latch.mp3',[1,t.at.x,t.at.y+1,t.at.z],{gain:.23})
    }
    d.a=a;t.rotation.y=angle
   }else if(t.creaking){t.creaking.stop(.08);t.creaking=null}
 };$run.rule=$r;$run.thing=$t;
 let gap=0;for(let d of $havingAt($s5, 'belldoor'))if(d.belldoor.pair)gap=Math.max(gap,Math.abs(d.belldoor.a))
 if(!glow)glow=$spawnAt($s6, {riteGlow:true,passable:true,at:[1,0,2.05,40.25],color:[.83,.101,68],'light/lamp':{range:6.7,intensity:0,castShadow:false}})
 let rite=ledger();cast+=(gap-cast)*(1-Math.exp(-dt*2.3));let f=rite?.tick-time.now
 let escape=rite?.final&&!rite.win?1+Math.sin(time.now*13)*.75:0
 glow.light.lamp.intensity=escape*9+cast*14+(rite?.event===4&&f>6?1.4*(1+Math.sin(36*time.now)):0)
 let p,h,key;for(let k of $havingAt($s7, 'player','motion/move'))if(k.player===me)p=k;for(let k of $havingAt($s8, 'hand','player'))if(k.player===me)h=k.hand;for(let k of $havingAt($s9, 'bellpass','player'))if(k.player===me)key=k.bellpass
 let inside=p&&p.at.z>39&&((p.at.z<55&&Math.abs(p.at.x)<12)||(p.at.z<64&&Math.abs(p.at.x)<4.65)||(p.at.y< -1.2&&p.at.z>=45.7&&p.at.z<64.65&&p.at.x< -4&&p.at.x> -18.8))
 $run.rule=2;if(p&&p.at.y< -1.95&&Math.hypot(p.at.x-5.96,p.at.z-54.09)<4.36&&!recital){recital=true;sound('cdn/value.6a5d758c3040a5f7e8f3dead3e934ef8f7a08e52f71a7fd34f8acc41e211b00f.mp3',[1,5.96,-2.84,54.23],{gain:.46})}
 if(p&&p.at.y>.55)recital=false;$run.rule=$r;
 if(!gallery){$run.rule=2;approach(p);$run.rule=$r;}
 $run.rule=2;if(p&&!me.god&&!hush()&&!slamming()&&(aftershock()||(inside&&!gallery&&p.at.z>40.55)))listen(p,dt,rite,!shine,recital);else restHouse()
 if(inside&&!draft&&!hush())draft=sound(breath,null,{gain:.028,loop:true})
 if(draft){draft.gain=(p?.at.y<0||p?.at.y>8?.038:.026);if(!inside||hush()){draft.stop(hush()?.02:.7);draft=null}}
 const gardenUse=gardens(p,h,gallery||!h||!key)
 if(!p||!h||!key||gallery){stow();if(lamp){destroy(lamp);lamp=null}if(use){destroy(use);use=null}return}
 const x=p.at.x,y=p.at.y,z=p.at.z,m=p.motion.move
 if(!lamp?.light?.lamp)lamp=$spawnAt($s10, {viewLight:true,at:[1,x,y+.62,z],rotation:[0,0,0],passable:true,color:[.97,.036,85],'light/lamp':{intensity:0,angle:.97,range:13,castShadow:false}})
 let a=h.look.turn;carry(lamp,p,h,dt,inside,shine,contact(lamp,p,rite,shine,down(rite,me)>=0))
 if(z<9){rites(p,h,dt);if(use){destroy(use);use=null}return}
 foot-=dt;let speed=Math.hypot(m.x,m.z);if(!hush()&&!p.onRing&&!m.airborne&&speed>.8&&foot<0){foot=speed>4?.303:.49;sound(z<12.55?'cdn/sfx-single-shoe-step-on-hollow-tiled-hospital-floor.mp3':y<0?'cdn/sfx-single-shoe-step-on-hollow-tiled-hospital-floor.mp3':z<39&&Math.abs(x)<2.1?'cdn/sfx-single-shoe-step-on-hollow-tiled-hospital-floor.mp3':z<39||(z>55&&Math.abs(x)>4.6)||Math.abs(x)>12?'cdn/sfx-single-shoe-step-on-wet-stone-tap.mp3':'cdn/sfx-single-shoe-footstep-and-realistic-short-old-wood-floor-creak.mp3',null,{gain:p.soreFoot??.29,rate:.85+.24*$random()})}
 let closest=null,D=2.62
 for(const t of $nearAt($s11, p,4,'belldoor')){$run.thing=t;let b=t.belldoor;if(Math.abs(t.at.y+.9-y)>1.3)continue;let v=b.pair||1,l=b.pair?.61:.715;let dx=x-t.at.x,dz=z-t.at.z;let far=Math.hypot(dx-v*l*Math.cos(b.base),dz+v*l*Math.sin(b.base));if(far<D&&(((dx-v*l*Math.cos(b.base))*Math.sin(a)+(dz+v*l*Math.sin(b.base))*Math.cos(a))>far*.84)){closest=t;D=far}
 let co=Math.cos(t.rotation.y),si=Math.sin(t.rotation.y);let u=dx*co-dz*si-v*l,k=dx*si+dz*co;
 if(Math.abs(u)<l+.13&&Math.abs(k)<.305){let add=(k<0?-.315:.315)-k;$z(p.at.x+=$adds(si*add));$z(p.at.z+=$adds(co*add))}
 };$run.thing=$t;
 if(rites(p,h,dt)||!closest||gardenUse){if(use){destroy(use);use=null}return}
 let sealed=closest.belldoor.pair&&ledger()?.seal&&!ledger()?.final;let msg=(pointer.touch?'':'E   ·   ')+(closest.belldoor.open?'Close':'Open')+(closest.belldoor.pair?' front doors':closest.at.y< -2?' door':closest.at.z>54?(closest.at.x>0?' cellar':' attic'):' door');if(!use)use=$spawnAt($s12, {text:msg,press:{},style:'position:absolute;left:50%;bottom:23%;transform:translateX(-50%);background:#150f0ddd;border:1px solid #c1976b88;box-shadow:0 2px 13px #0009;color:#eee;padding:11px;white-space:nowrap;font:14px Georgia,serif;letter-spacing:1px'});let k=locked(closest);if(k===4)msg=ledger().iron?(pointer.touch?'Unlock laundry':'E · Unlock laundry'):'Daisy lock · search the piano';else if(k)msg=(ledger().taken&k?(pointer.touch?'Unlock':'E · Unlock'):'Needs')+(k===1?' brass key':' silver key');if(sealed)msg="Sealed";if(msg!==use.text)use.text=msg
 if(!sealed&&(h.use.pressed||use.press.pressed)){if(k){if(k===4){if(!ledger().iron)sound('cdn/sfx-wood-door-close-clunk-latch.mp3',null,{rate:.84,gain:.24});else unlock(k);return}if(!(ledger().taken&k))return;unlock(k)}if(closest.belldoor.pair)answered();let next=!closest.belldoor.open
 const b=closest.belldoor,side=(x-closest.at.x)*Math.sin(b.base)+(z-closest.at.z)*Math.cos(b.base)>=0?1:-1
 for(let t of $havingAt($s13, 'belldoor')){$run.thing=t;if(t===closest||closest.belldoor.pair&&t.belldoor.pair){if(next&&Math.abs(t.belldoor.a)<.001)t.belldoor.side=side;t.belldoor.open=next;};};$run.thing=$t;sound('cdn/sfx-single-antique-brass-door-latch-click.mp3',null,{gain:.18});if(next&&closest.belldoor.pair&&!just){just=true;page.moment('Someone left Bellgrave unlocked',7,8)}};$run.rule=$r;
}finally{$run.rule=$r;$run.thing=$t}}

;$run.rule=2;$module("bellvisit.js",$m,{"game":true});
