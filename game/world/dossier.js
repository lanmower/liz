import{destroy,module as $module,spawnAt as $spawnAt}from"../../spawn/core/world.mjs";import{canvas,pointer}from"../../spawn/device/device.mjs";import{me}from"../../spawn/net/players.mjs";import{run as $run,site as $site}from"../../spawn/core/run.mjs";import*as $m from"./dossier.js";$run.rule=3;const $s0=$site("dossier.js",10,0),$s1=$site("dossier.js",20,1),$s2=$site("dossier.js",21,2),$s3=$site("dossier.js",22,3),$s4=$site("dossier.js",23,4);import {sound} from "./sound/sound.js"
import {restHouse} from "./listening.js"
const pages=[
 ['CONTENT ADVISORY','Before you listen','Flashing lights, sudden loud sounds and disturbing scenes.','Set a comfortable volume.'],
 ['01    /    MISSING PERSONS','Miles Cambridge','You and your partner, Mara, investigate disappearances.','Bellgrave’s groundskeeper said he’d meet you at the gate.'],
 ['02    /    OUTGOING CALL','Elizabeth’s room','Last night, someone called from inside Bellgrave Manor.','The line had been cut six days earlier.']]
let clock=0,root,next,tag,title,body,line,group,idx=-1,key,hum,rain,trace,stamp,dots=[],ticks=[]
export let briefing=false
export function closeFile(){if(root)destroy(root);root=null;idx=-1;clock=0;briefing=false;key?.stop(.1);hum?.stop(.6);rain?.stop(.8);for(let a of ticks)a.stop(.1);ticks=[];dots=[];key=hum=rain=null}
const text=(style,text='')=>$spawnAt($s0, {style,text})
const mono='font:11px monospace;letter-spacing:.16em;color:#cd9e74;'
export function readFile(dt,jump){const $r=$run.rule,$t=$run.thing;try{
 $run.rule=2;if(!root){restHouse();briefing=true
 tag=text(mono)
 title=text('font:normal clamp(26px,6vmin,54px)/1 Georgia;color:#f1e4cb;letter-spacing:.01em;margin:2.6vmin 0 3vmin;text-shadow:0 1px 22px #da976437')
 body=text('font:clamp(16px,2.8vmin,23px)/1.32 Georgia;color:#e0dacf')
 line=text('font:italic clamp(16px,2.8vmin,23px)/1.32 Georgia;color:#c8b8a0;margin-top:1.3vmin')
 stamp=text(mono+'margin-top:1.7vmin;font-size:10px;')
 for(let i=0;i<89;i++)dots.push(text(''))
 trace=$spawnAt($s1, {children:dots})
 group=$spawnAt($s2, {children:[tag,title,body,line,trace,stamp]})
 next=$spawnAt($s3, {press:{},text:pointer.touch||canvas.width<580?'Skip to drive  ›':'Space   /   Skip to drive',style:'position:absolute;right:7%;bottom:2%;font:12px monospace;color:#d1c1ae;padding:12px;cursor:pointer'})
 root=$spawnAt($s4, {style:'position:absolute;inset:0;background:repeating-linear-gradient(0deg,#0002 0px,transparent 1px,transparent 4px),radial-gradient(ellipse at 34% 38%,#30251c 0%,#171614 28%,#0a0c0d 60%,#020203 93%);display:flex;align-items:center;justify-content:center;z-index:150',children:[group,next]})
 hum=sound('cdn/value.220d27c506df5cec096d9e6014b074e8b18087f55db011786d1a82230488c9c4.mp3',null,{gain:.074,group:'music'})
 }
 const prev=clock;clock+=Math.min(dt,.12)
 if(clock>=15||jump||next.press.pressed){closeFile();return false}
 const i=clock<4?0:clock<9.6?1:2,u=clock-[0,4,9.6][i],left=[4,9.6,15][i]-clock
 if(i!==idx){idx=i;tag.text=pages[i][0];title.text=pages[i][1];line.text='';stamp.text=['BELLGRAVE     /     AUDIO ON','FIELD NOTES     /     M. CAMBRIDGE','LINE STATUS    /    DISCONNECTED'][i]
 if(i)key=sound('cdn/value.0d6aa421c04252dee24b87b5d2de5653f2ab99d9e06b2c1a34a6228866de6159.mp3',null,{gain:.12})
 trace.style='display:flex;align-items:center;justify-content:space-between;height:clamp(25px,6vmin,50px);margin-top:3vmin;background:linear-gradient(transparent 49%,#b58d6044 49%,#b58d6044 51%,transparent 51%);'
 for(let [k,d] of dots.entries()){
 let v=i===2?Math.exp(-Math.abs(k-29)*.25)+Math.exp(-Math.abs(k-60)*.18):i===1?.14:0
 d.style=`width:.54%;height:${2+v*(38+60*Math.sin(k*15.11)**2)}%;background:${v>.28?'#ffcf85':'#9a7352'};box-shadow:0 0 6px #fc9a4345`
 }}
 for(let n of [11.96,13.32])if(clock>=n&&prev<n)ticks.push(sound('cdn/sfx-click.mp3',null,{gain:.21,rate:n<13?.71:.56}))
 if(clock>12&&!rain)rain=sound('cdn/sfx-heavy-rain-on-car-roof-interior-loop.mp3',null,{gain:.12,loop:true})
 const [,,a,b]=pages[i],n=i&&!me.reduceMotion?Math.max(0,Math.floor((u-.12)*61)):999
 const first=a.slice(0,n)+(n<a.length?'▏':''),second=n>a.length+14?b.slice(0,n-a.length-14)+(n<a.length+14+b.length?'▏':''):''
 if(body.text!==first)body.text=first;if(line.text!==second)line.text=second
 const css=`width:min(78%,660px);margin-right:4%;height:min(73%,340px);opacity:${Math.min(1,u*4,left*3)};text-align:left`
 if(group.style!==css)group.style=css
 return true
}finally{$run.rule=$r;$run.thing=$t}}

;$run.rule=2;$module("dossier.js",$m,{"game":true});
