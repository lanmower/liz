import{me,room}from"../../spawn/net/players.mjs";import{changedAt as $changedAt,destroy,drop as $drop,goneAt as $goneAt,havingAt as $havingAt,module as $module,on,spawnAt as $spawnAt,time}from"../../spawn/core/world.mjs";import{canvas,pointer}from"../../spawn/device/device.mjs";import{adds as $adds,run as $run,site as $site}from"../../spawn/core/run.mjs";import*as $m from"./walk.js";$run.rule=3;const $z=(v)=>{$run.add=0;return v};const $s0=$site("walk.js",27,0),$s1=$site("walk.js",28,1),$s2=$site("walk.js",36,2),$s3=$site("walk.js",37,3),$s4=$site("walk.js",44,4),$s5=$site("walk.js",47,5),$s6=$site("walk.js",56,6),$s7=$site("walk.js",57,7),$s8=$site("walk.js",59,8),$s9=$site("walk.js",107,9),$s10=$site("walk.js",108,10),$s11=$site("walk.js",161,11),$s12=$site("walk.js",164,12),$s13=$site("walk.js",164,13);import {fixedObstacles} from "./outerGrid.js"
import {limp} from "./shock.js"
import {hideGates} from "./invitation.js"
import {rolling,avoidWreck} from "./driveFilm.js"
import {ledger as bookOf,down as captive} from "./requiem.js"
import {visit as crowVisit} from "./bellcrow.js"
import {meetBuilders} from "./meet.js"
import {outfit} from "./investigator.js"
import {crossing, board, ringMove, vault} from "./swingstep.js"
import {route,city} from "./mileage.js"
import {street,corner} from "./gridlimit.js"
import {duck,showCrouch} from "./duck.js"
import {showFeet} from "./vital.js"
import {showTorch} from "./bellvisit.js"
import {running,exert} from "./vital.js"
import {travel,manor,flashlight} from "./bellvisit.js"
let phoneView
export let portrait = false;
import { move } from "./motion/move.js";
const JOG = 4.55, RUN = 6.15, EYE = 0.77, AHEAD = 0.17, EASE = 18, LEAP = 5.2, HEAVY = 4.2, EARLY = 0.14, LATE = 0.1, START = [-2.9, 7, 1.8], PATH = [-8.2, 7, -11.2], HOUSEWARD = -2.95;
let come = false, goX = 0, goZ = 0, asked = -9, stood = -9, eyeY = 0;
let eye = null, padded = false;
export function step(dt=$run.dt) {const $r=$run.rule,$t=$run.thing;try{
 $run.rule=2;crowVisit()
  if (!me) return;
  let hand = null, body = null;
  for (const t of $havingAt($s0, "hand", "player")) if (t.player === me) hand = t;
  for (const t of $havingAt($s1, "player", "at", "rotation", "motion/move")) {$run.thing=t;if (t.player === me) {
    if(t.physics?.body){if(t.avatar)$drop(t, "avatar");$drop(t.motion, "move");$drop(t.physics, "body");continue}
    body=t;
  };};$run.thing=$t;
  if (hand === null || body === null) return;
  const h = hand.hand, m = body.motion.move;
  if(!body.avatar) {body.avatar={};body.at=[1,0,.91,27];h.look.turn=Math.PI;h.look.tilt=0;}
  if(!body.received){body.received=true;if(Math.abs(body.at.x)<4&&Math.abs(body.at.z)<6.2||body.at.z===27){body.at=[1,0,.95,27];h.look.turn=Math.PI;h.look.tilt=.09}}
  if(!eye?.at){eye=$spawnAt($s2, {view:true,camera:1.02,at:[1,0,1,6],rotation:[0,0,0]})}
  if(rolling(body,h,eye,dt)){if(!body.motorView){if(padded){for(const padBtn of $havingAt($s3, "pad")){$run.thing=padBtn;destroy(padBtn);;};$run.thing=$t;padded=false}hideGates();body.motorView=true;showFeet(false);showTorch(false);showCrouch(false);if(phoneView){destroy(phoneView);phoneView=null}}target=null;goX=goZ=0;return}
  let volume=bookOf(),taken=!room.build&&volume?.briefed&&volume.seal&&!volume.win&&body.at.z>39.45&&body.at.z<64.65&&(Math.abs(body.at.x)<12||body.at.y< -1.2&&body.at.x> -18.8&&body.at.x< -4)&&captive(volume,me)>=0
  if(volume?.win&&volume.lost&&time.now-volume.win>6&&body.at.z>39&&body.at.z<64.65&&(Math.abs(body.at.x)<12||body.at.y< -1.2&&body.at.x> -18.8&&body.at.x< -4)){body.at=[1,0,.96,32];m.vy=0;h.look.turn=Math.PI;h.look.tilt=.04}
  if(volume?.seal&&!volume.final&&!volume.win&&body.at.z>38.6&&body.at.z<39.52&&Math.abs(body.at.x)<1.5)body.at.z=39.6
  outfit(body)
  if(body['camera/inside']!==(!portrait&&!me.god))body['camera/inside']=!portrait&&!me.god
  if(!body.clearedRear){body.clearedRear=true
   for(const prop of ['fairdust','pallbearer','wakecloth','oracleDoll']){for(const o of $havingAt($s4, prop,'at')){$run.thing=o;if(o.at.z>55&&o.at.space===1)destroy(o);};$run.thing=$t;}
  }
  const jumpedTo=meetBuilders(body,h);if(jumpedTo){goX=goZ=0;asked=stood=-9;target=null}
  if(me.god){if(padded){for(const padBtn of $havingAt($s5, "pad")){$run.thing=padBtn;destroy(padBtn);;};$run.thing=$t;padded=false}if(phoneView){destroy(phoneView);phoneView=null}if(!body.folioPause){showFeet(false);showCrouch(false);showTorch(false);body.folioPause=true}return}
  if(body.folioPause){body.folioPause=false;showFeet(true);showCrouch(true);showTorch(true)}
  if(body.motorView){body.motorView=false;showFeet(true);showCrouch(true);showTorch(true)}
  if(body.at.space===1 && (body.at.z>366.8 || body.at.x>29.76 || (body.at.x>=-40.52&&body.at.z<10.35&&!(Math.abs(body.at.x)<5&&body.at.z>2)&&(body.at.x< -29.5||body.at.x> -16||body.at.z< -7.6)) || (body.at.z<38.8&&body.at.y>6&&body.at.x> -30) || body.at.x< -4526 || (body.at.z<65&&body.at.x< -40.52&&Math.abs(body.at.z-route(-36-body.at.x))>7))){body.at=[1,0,.95,20];body.velocity=[0,0,0];m.vy=0;h.look.turn=Math.PI;h.look.tilt=.08;goX=goZ=0}
  const low=duck(body,h,dt);body.duckDrop=.47*low;
  flashlight();const gallery=false;
  if(body.at.space===2){body.at=[1,-body.at.x,body.at.y,39-body.at.z];h.look.turn=h.look.turn+Math.PI}
  if(body.at.space===1&&Math.abs(body.at.x+.43)<1.25&&body.at.z>54.65&&body.at.z<57.75&&body.at.y>-.65&&body.at.y<3.4){body.at.z=54.45;body.at.y=1.03;m.vy=0}
  const estate=true;
  if (pointer.touch && !padded) { padded = true; $spawnAt($s6, { pad: true, text: "JUMP", at: [0, 0, 0, 0], size: [1, 1, 0], style: "position:absolute; right:calc(env(safe-area-inset-right) + 8vmin); bottom:calc(env(safe-area-inset-bottom) + max(56px,15vmin)); width:clamp(62px,21vmin,90px); height:clamp(62px,21vmin,90px); display:flex; align-items:center; justify-content:center; border-radius:50%; background:rgba(255,255,255,.22); color:#fff; font:700 4vmin sans-serif", press: {} }); }
  let jump = h.jump.pressed; for (const p of $havingAt($s7, "pad")) if (p.press && p.press.pressed) jump = 1;
  if (h.look.tilt < -1.3) h.look.tilt = -1.3; else if (h.look.tilt > 1.2) h.look.tilt = 1.2;
  let recoverySeconds=240,limpSpeed=.65,pace=3.534,sprint=8.9,response=30,snapJump=.95;for(const cfg of $havingAt($s8, "stride")){recoverySeconds=cfg.stride.recoverySeconds.value||240;limpSpeed=cfg.stride.limpSpeed.value*.01;snapJump=cfg.stride.jumpResponse.value*.01;glide=(cfg.stride.glide.value||22)*.001;pace=cfg.stride.speed.value||JOG;sprint=cfg.stride.sprint.value||6.75;response=cfg.stride.response.value||30;}
  const gravel=body.at.y>-.5&&!(body.at.z>28.9&&body.at.z<39&&Math.abs(body.at.x)<10.2||body.at.y>8.8&&body.at.z>63&&body.at.z<91.2)&&(body.at.x< -15 || body.at.z>=12.55&&(body.at.z<39||body.at.z>55&&Math.abs(body.at.x)>4.6||Math.abs(body.at.x)>12)&&Math.abs(body.at.x)>=2.1); if(gravel){pace*=1.18;sprint*=1.1}
  const injury=limp(body,h,dt,limpSpeed,recoverySeconds);pace*=injury.pace;sprint=Math.max(pace,sprint*injury.pace*(.35+.65*injury.pace));eye.rotation.z=portrait?0:injury.roll;
  const crouched=low>.1||body.duck?.down;
  const forward=h.rush.held&&!crouched&&h.move.forward>=0?1:h.move.forward;
  const fast=running(h,crouched,forward);
  const turn = h.look.turn, tilt = h.look.tilt, sin = Math.sin(turn), cos = Math.cos(turn), top = (low>.1?pace*.45:fast ? sprint : pace)/Math.max(1,Math.hypot(h.move.right,forward));
  const ease = 1 - Math.exp(-dt * (Math.hypot(h.move.right,forward)<.01?response*1.58:response*(fast?.85:1)*(goX*(h.move.right*cos-forward*sin)+goZ*(-h.move.right*sin-forward*cos)<0?1.6:1))), toX = (h.move.right * cos - forward * sin) * top, toZ = (-h.move.right * sin - forward * cos) * top, stands = false; goX = stands ? 0 : goX + (toX - goX) * ease; goZ = stands ? 0 : goZ + (toZ - goZ) * ease; if (!stands && Math.hypot(toX - goX, toZ - goZ) < 0.02) { goX = toX; goZ = toZ; }
  body.songChill=Math.max(0,(body.songChill||0)-dt);const speedFactor=taken?0:body.songChill>0?.42:body.onRing && !jump ? .41 : 1;
  const wx = Math.fround(goX*speedFactor), wz = Math.fround(goZ*speedFactor);
  if (m.x !== wx) m.x = wx; if (m.z !== wz) m.z = wz; if (m.y !== 0) m.y = 0;
  if(taken) asked=-9; else if(jump) asked=time.now; if (!m.airborne||body.onRing) stood = time.now;
  if (time.now - asked < EARLY+.085*snapJump && time.now - stood < LATE+.055*snapJump) {
    
    arcRate=crossing(body)||body.onRing?1:1+.14*snapJump;
    quickEye=snapJump;
    m.vy = crossing(body) && !body.onRing ? 6.25 : LEAP*arcRate; asked = stood = -9; } else if (m.airborne) $z(m.vy -= $adds((HEAVY+14*(arcRate*arcRate-1))*dt));
  else arcRate=1;
  const x0=body.at.x,z0=body.at.z,y0=body.at.y;
  const ride=body.onRing, leapSpeed=m.vy;
  const lifting = !ride && leapSpeed>0 && !m.airborne;
  const settle=body.deckAdjusted;body.deckAdjusted=false;
  move(body, dt);
  
  
  if(settle&&!ride&&dt>0&&(wx||wz||lifting)&&body.at.x===x0&&body.at.z===z0&&body.at.y===y0){
    if(lifting)m.vy=leapSpeed;
    move(body,dt);
  }
  const solvedY=body.at.y;
  
  if(lifting && m.vy<=0 && body.at.y<=y0+.001 && !m.airborne){
    if(!body.jumpRetry)body.jumpRetry=time.now+.12;
    if(time.now<body.jumpRetry)asked=stood=time.now;
  }else body.jumpRetry=0;
  if(ride)ringMove(body,dt,x0,y0,z0,wx,wz,leapSpeed);
  else if(body.ringLeap){
    if(crossing(body)){
      body.at.x=x0+wx*dt;body.at.z=z0+wz*dt;
    }
    vault(body,dt);
  }
  else if(crossing(body)&&leapSpeed>0){body.launchX=wx;body.launchZ=wz}
  else if(!crossing(body)||!m.airborne){body.launchX=0;body.launchZ=0}
  {
    board(body,dt,y0,wx,wz);
    const onSpan=crossing(body);
    let rebuild=firstGrid;firstGrid=false
    for(const o of $goneAt($s9, 'bellblock')){$run.thing=o;blocks.delete(o);rebuild=true};$run.thing=$t;
    for(const o of $changedAt($s10, 'bellblock','at','size')){blocks.set(o,{at:{x:o.at.x,y:o.at.y,z:o.at.z},size:{x:o.size.x,y:o.size.y,z:o.size.z}});rebuild=true}
    if(rebuild){blockGrid.clear();for(const o of blocks.values()){
      const x=o.at.x,z=o.at.z,w=o.size.x*.5+1,d=o.size.z*.5+1
      for(let i=Math.floor((x-w)/5);i<=Math.floor((x+w)/5);i++)for(let j=Math.floor((z-d)/5);j<=Math.floor((z+d)/5);j++){
        let k=i*65536+j;if(!blockGrid.has(k))blockGrid.set(k,[]);blockGrid.get(k).push(o)
      }
    }}
    const pos=body.at,cellKey=Math.floor(pos.x/5)*65536+Math.floor(pos.z/5)
    let bx=pos.x,bz=pos.z,by=pos.y
    for(const o of blockGrid.get(cellKey)||[]){if(onSpan&&o.at.y>4.6&&o.at.y<4.8&&by>5.57)continue;if(Math.abs(o.at.y-by)>o.size.y*.5+.82)continue;let dx=bx-o.at.x,dz=bz-o.at.z,px=o.size.x*.5+.28-Math.abs(dx),pz=o.size.z*.5+.28-Math.abs(dz);if(px>0&&pz>0){if(px<pz)bx+=px*(dx<0?-1:1);else bz+=pz*(dz<0?-1:1)}}
    if(bx!==pos.x)pos.x=bx;if(bz!==pos.z)pos.z=bz
    
    const roadH=body.at.x< -4536&&corner(-36-body.at.x,body.at.z-14)>7?1.10:body.at.x< -40?.962:.928
    if((body.at.x< -27.75 || (body.at.z<37.6&&body.at.z>10.1 && body.at.x< -12))&&body.at.y<roadH&&m.vy<=0){body.at.y=roadH;m.vy=0;m.airborne=false;m.stands=true}
    const breach=body.at.z>12.12&&body.at.z<16.18;
    body.at.z=Math.min(body.at.z,366.5)
    if(body.at.z>65.5){body.at.x=Math.max(-174,Math.min(29.7,body.at.x));if(body.at.x< -29.36)body.at.z=Math.max(66.2,body.at.z)}else if(body.at.x< -40.52 && (x0< -40.52 || Math.abs(body.at.z-14)<5.45)){
      let roadS=-36-body.at.x
      if(roadS>city-10.6||x0<=-36-city+10.56){
       body.at.x=-36-city+12;body.at.z=Math.max(9,Math.min(19,body.at.z))
      }else{
       let mid=route(roadS),reach=roadS<8?5.45:roadS>1990?5.86:roadS%660>261&&roadS%660<339?4.05:roadS>1902?4.98:5.34
       body.at.z=Math.min(mid+reach,Math.max(mid-reach,body.at.z))
      }
    }else if(x0< -29.86){
      body.at.z=Math.max(10.61,Math.min(28.85,body.at.z));
      body.at.x=Math.max(-40.52,Math.min(breach? -29.1:-30.39,body.at.x));
    }else body.at.x=Math.min(29.7,Math.max(breach? -30.54:-29.36,body.at.x));
    if(body.at.x>=-40.52){
      if(body.at.z<10.72&&x0< -16.3&&x0> -29.36){body.at.z=Math.max(-7.32,body.at.z);body.at.x=Math.max(-29.32,Math.min(-16.68,body.at.x))}
      else if(body.at.z<10.72&&Math.abs(x0)<4.6){body.at.z=Math.max(3.1,body.at.z);let edge=body.at.z>9.41?1.91:3.96;body.at.x=Math.min(edge,Math.max(-edge,body.at.x))}
      else body.at.z=Math.max(10.72,body.at.z)
    }
    
    
    const ax=Math.abs(body.at.x),az=body.at.z
    const underHouse=(body.at.y<-.42&&body.at.x>=-18.85&&body.at.x< -4.3&&az>45.7&&az<64.7)||(ax<=12.15&&az>=38.92&&az<=55.16)||(ax<=4.79&&az>=55&&az<=64.18)
    if(body.at.space===1&&!underHouse&&body.at.x>=-29.86&&body.at.x<=29.76){
      const deck=az>=35.82&&az<=39&&ax<4.09?1.02:az<12.55&&ax<1.3?.9:ax<2.1&&az<36?.96:.93
      if(body.at.y<deck){
        body.at.y=deck
        if(m.vy<=0){m.vy=0;m.airborne=false;m.stands=true}
      }
    }

    if(body.at.y< -6){body.at=[1,0,.93,17];m.vy=0;}
  }
  avoidWreck(body,x0,z0);body.deckAdjusted=body.at.y!==solvedY;
  if (body.rotation.y !== turn) body.rotation.y = turn;
  const fov = (canvas.height > canvas.width ? 1.35 : 1.15) + exert(body,x0,z0,dt);
  let ex, ey, ez, up = tilt, yaw = turn;
  const ahead = .105; ex = body.at.x - sin * ahead; ez = body.at.z - cos * ahead;
  const at = body.at.y + EYE - injury.drop - body.duckDrop-(taken?1.1:0); if(!m.airborne&&m.vy<=0)quickEye=Math.max(0,quickEye-dt*8); eyeY += (at - eyeY) * (1 - Math.exp(-dt * (18+110*quickEye))); eyeY = Math.max(at - 0.18, Math.min(at + 0.18, eyeY)); ey = eyeY;
  if(pointer.touch&&!phoneView)phoneView=$spawnAt($s11, {press:{},text:'View',style:'position:absolute;left:calc(env(safe-area-inset-left) + 124px);top:calc(env(safe-area-inset-top) + 16px);@media(orientation:portrait){left:calc(env(safe-area-inset-left) + 12px);top:calc(env(safe-area-inset-top) + 105px)}padding:11px 16px;border:1px solid #e6c99280;border-radius:24px;color:#efd5a0;background:#0b191ede;font:bold 14px Georgia'})
  if(h.inspect.pressed||phoneView?.press.pressed) portrait=!portrait;
  if(portrait){ex=body.at.x-2.4*sin; ez=body.at.z-2.4*cos; ey=body.at.y+0.25-.25*low; yaw=turn+Math.PI; up=-0.1;}
  if (!eye?.at) { eye=null;for (const t of $havingAt($s12, "view", "at")) eye = t; if (eye === null) eye = $spawnAt($s13, { view: true, camera: fov, at: [1, ex, ey, ez], rotation: [up, yaw, 0] }); }
  if (eye.camera !== fov) eye.camera = fov;
  if(eye.at.space!==body.at.space)eye.at=[body.at.space,ex,ey,ez];
  manor(dt,gallery);
  const snap=!target||target.portrait!==portrait||Math.hypot(ex-target.x,ey-target.y,ez-target.z)>1.25;
  if(snap){eye.at.x=ex;eye.at.y=ey;eye.at.z=ez;trail=[];glideTime=0;}
  target={x:ex,y:ey,z:ez,h,portrait};
  if(dt>0||snap){
    trackTime+=dt;trail.push({x:ex,y:ey,z:ez,t:trackTime});
    if(trail.length>10)trail.shift();
    if(snap)glideTime=trackTime-glide;
  }
  eye.rotation.x=up;eye.rotation.y=yaw;;$run.rule=$r;
}finally{$run.rule=$r;$run.thing=$t}}

let quickEye=0,arcRate=1;
const blocks=new Map(fixedObstacles.map(o=>[o,o])),blockGrid=new Map();
let firstGrid=true
let target=null,trail=[],trackTime=0,glideTime=0,glide=.022
$run.rule=2;on('frame',(_,dt)=>{const $r=$run.rule,$t=$run.thing;try{
 if(!eye?.at||!target||me?.god)return;
 const a=eye.at;
 
 const frameGap=trackTime-glideTime-dt;
 const drift=frameGap-glide;
 glideTime=Math.min(trackTime,Math.max(trackTime-glide-.014,glideTime+dt*Math.max(.88,Math.min(1.12,1+drift*11))));
 while(trail.length>1&&trail[1].t<=glideTime)trail.shift();
 const p=trail[0]||target,q=trail[1]||p;
 const u=q===p?0:Math.max(0,Math.min(1,(glideTime-p.t)/Math.max(.001,q.t-p.t)));
 $run.rule=2;a.x=p.x+(q.x-p.x)*u;a.z=p.z+(q.z-p.z)*u;const delayedY=p.y+(q.y-p.y)*u;a.y=delayedY+(target.y-delayedY)*quickEye;
 if(!target.portrait&&target.h?.look){eye.rotation.y=target.h.look.turn;eye.rotation.x=target.h.look.tilt};$run.rule=$r;
}finally{$run.rule=$r;$run.thing=$t}});$run.rule=3;

;$run.rule=2;$module("walk.js",$m,{"step":"tool","game":true});
