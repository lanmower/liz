import{module as $module,time}from"../../spawn/core/world.mjs";import{run as $run}from"../../spawn/core/run.mjs";import*as $m from"./shock.js";$run.rule=3;import {hurtStart,effortBeat,hush as entryHush} from "./threshold.js"
import {sound} from "./sound/sound.js"
let next=0,heal=-Infinity,exit=-100,phase=0,step=0
export function pulse(level,bpm){if(entryHush()||time.now<next||level<=0)return;next=time.now+60/bpm;sound('cdn/value.280213d95157c426855ab3396fcf7918765a57606ad58e64f752041a8b40c6ea.mp3',null,{gain:.56*level,rate:.94+.13*level})}
export function bruised(){hurtStart();heal=Infinity;exit=time.now;phase=step=0}
export function limp(body,h,dt,speed=.65,recoverySeconds=240){const $r=$run.rule,$t=$run.thing;try{let age=time.now-exit;let f=Math.max(0,1-age/19);pulse(f,78+61*f);if(heal===Infinity&&body.at.z>=40&&Math.abs(body.at.x)<4)heal=time.now;let r=Math.min(1,Math.max(0,(time.now-heal)/recoverySeconds));let pain=(1-r)*(1-.4*r);let travel=Math.min(1,Math.hypot(h.move.right,h.move.forward)+(h.rush.held?1:0));step+=((body.motion.move.airborne?0:travel)-step)*(1-Math.exp(-12*dt));let slow=1-(1-speed)*pain;const before=phase;phase+=dt*step*slow*(7.9+2*(1-pain));$run.rule=2;if(heal===Infinity&&step>.52&&travel>.1&&!body.motion.move.airborne&&Math.floor((phase+3.6)/6.283185)>Math.floor((before+3.6)/6.283185))effortBeat();
 body.soreFoot=.29-pain*(.14-.105*(.5-.5*Math.cos(phase)));body.limpPain=pain;
 let drag=step*pain*(.5-.5*Math.cos(phase))**2;return {pace:(1-.29*pain-.32*drag)*slow,drop:.055*pain+.095*drag,roll:.013*pain+.045*drag}}finally{$run.rule=$r;$run.thing=$t}}

;$run.rule=2;$module("shock.js",$m,{"game":true});
