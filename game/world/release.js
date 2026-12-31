import{me,room}from"../../spawn/net/players.mjs";import{module as $module,time}from"../../spawn/core/world.mjs";import{run as $run}from"../../spawn/core/run.mjs";import*as $m from"./release.js";$run.rule=3;export const installed=1034001
const label=n=>`${Math.floor(n/1000000)}.${Math.floor(n/1000)%1000}.${n%1000}`
let source,checked=-1000
export function offer(t,project){const $r=$run.rule,$t=$run.thing;try{
 if(!me.builds||!room.build||!t.modPage)return ''
 source=t;let s=t.modPage
 $run.rule=2;if(project&&time.now-checked>300&&!s.pending){checked=time.now;s.check=true}
 return s.state===1?'Requesting…':s.state===2?'Requested · see chat':s.state===3?'Retry update':s.latest>installed?'Update Godmode · '+label(s.latest):s.pending?'Checking version…':s.latest?'Godmode '+label(installed)+' · Check again':'Check for updates · '+label(installed)
}finally{$run.rule=$r;$run.thing=$t}}
export function pressOffer(){const $r=$run.rule,$t=$run.thing;try{if(!source?.modPage||!me.builds)return;let s=source.modPage;if(s.state===1||s.pending)return;$run.rule=2;if(s.latest>=1&&s.latest<=installed)s.check=true;else s.send=true;$run.rule=$r;}finally{$run.rule=$r;$run.thing=$t}}

;$run.rule=2;$module("release.js",$m,{"game":true});
