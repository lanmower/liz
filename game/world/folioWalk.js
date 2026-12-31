import{me}from"../../spawn/net/players.mjs";import{haptic,pointer}from"../../spawn/device/device.mjs";import{mainCamera}from"../../spawn/draw/gpu.mjs";import{adds as $adds,run as $run}from"../../spawn/core/run.mjs";import{later as $later,module as $module}from"../../spawn/core/world.mjs";import*as $m from"./folioWalk.js";$run.rule=3;const $z=(v)=>{$run.add=0;return v};

import { move } from "./motion/move.js";
export const schema = { look:"aim",move: "stick", jump: "button",jay:"button",kay:"button",pa:"button",pb:"button",rb:"button", slow: "button" };
export const starts = { jump:"Space",jay:"KeyJ",kay:"KeyK",pa:"PadA",pb:"PadB",rb:"PadRB", slow: ["ShiftLeft", "PadL3"] };
const RUN = 4.6; 
const EASE = 7; 
const LEAP = 6.8; 
const HEAVY = 11.2; 
const LATE = .1; 
const SOFT = 3, HARD = 12; 

let pad = null, asked = false, wants = 0, stood = 0;
export function step(own, dt=$run.dt) {const $r=$run.rule,$t=$run.thing;try{
  if (!me || own.player !== me) return;
  const go = own.motion.move;
  
  $run.rule=2;if (dt === 0 || own.at.parent !== null) { if (go.x !== 0 || go.z !== 0) go.x = go.z = 0; return; }
  if(own.control303){go.x=go.z=0;wants=stood=0;return}
  const hand=own.folioWalk||own.walk;if(!hand)return;const c=own.drive156||{},u=hand.move.right,v=own.side50?0:hand.move.forward,len=Math.hypot(u,v),dead=(c.dead156||0)*.01,
    gainStick=len<=dead?0:Math.pow((Math.min(1,len)-dead)/(1-dead),c.curve156||1)/len/(hand.slow.held?2.6:1),right=u*gainStick,forward=v*gainStick;
  if(own.side50){own.at.z=own.plane156;go.z=0}
  if (pointer.touch && !asked) { asked = true; $later("folioPad.js", () => import("./folioPad.js")).then((file) => { pad = file; }); }
  const key=c.key315===1?hand.jay:c.key315===2?hand.kay:hand.jump,game=c.pad315===1?hand.pb:c.pad315===2?hand.rb:hand.pa; const press=pad?.pressed()||key.pressed||game.pressed,held=!!(pad?.held()||key.held||game.held),delay=(c.hold156||0)*.001;
  if(press){own.charge156=0;own.fired156=false;wants=0}
  if(held||press)own.charge156=(own.charge156||0)+dt;
  if((press||held)&&!own.fired156&&own.charge156>=delay){own.fired156=true;wants=LATE}else if(wants>0)wants-=dt;
  const released=own.was156&&!held;own.was156=held;
  if (!go.airborne) stood = Math.max(.001,(c.grace156??100)*.001); else if (stood > 0) stood -= dt;
  if (wants <= 0 && right === 0 && forward === 0 && go.x === 0 && go.z === 0 && !go.airborne) return;
  const turn = own.side50?0:(mainCamera?.rotation?.y || 0), sin = Math.sin(turn), cos = Math.cos(turn);
  const wx = (right * cos - forward * sin) * (own.runSpeed||RUN), wz = (-right * sin - forward * cos) * (own.runSpeed||RUN), gain = 1 - Math.exp(-dt * (c.ease156||EASE));
  const vx = go.x + (wx - go.x) * gain, vz = go.z + (wz - go.z) * gain;
  go.x = Math.abs(wx - vx) < .01 ? wx : vx; go.z = Math.abs(wz - vz) < .01 ? wz : vz;
  if (wants > 0 && stood > 0) { go.vy = own.leap||LEAP; wants = 0; stood = 0; }
  else if (go.airborne) { if (go.vy > 0 && released) go.vy *= 1-(c.cut156??50)*.01; $z(go.vy -= $adds((HEAVY + ((own.gravity30||1)-1)*(HEAVY+9.8)) * dt)); }
  const fell = go.airborne ? -go.vy : 0;
  move(own, dt);if(own.side50)own.at.z=own.plane156;
  if (fell > SOFT && !go.airborne) haptic(fell > HARD ? "heavy" : "soft");;$run.rule=$r;
}finally{$run.rule=$r;$run.thing=$t}}

;$run.rule=2;$module("folioWalk.js",$m,{"step":"each","game":true});
