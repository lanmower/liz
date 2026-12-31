import{havingAt as $havingAt,module as $module,time}from"../../spawn/core/world.mjs";import{me}from"../../spawn/net/players.mjs";import{run as $run,site as $site}from"../../spawn/core/run.mjs";import*as $m from"./westcell.js";$run.rule=3;const $s0=$site("westcell.js",86,0);import {dimWest} from "./underlight.js"
import {slate} from "./cellarSlate.js"
import {dress as wine} from "./vintnerKit.js"
import {dress as wash} from "./laundryKit.js"
import {build} from "./stoneBudget.js"
import {kitOf,wood,edge,trim,gold,claret,ash,lead,cream} from "./bellart.js"
import {sound} from "./sound/sound.js"
export {attributes} from "./mesh/mesh.js"
import {cellarFinish,surfaces,textures as roomArt} from "./bellcellar.js"
import {material} from "./relief.js"
import {paperArt,scatter,casts} from "./linenbill.js"
export {surfaces}
export const textures={...roomArt,linenPrint:{source:paperArt()}}
export const shader=material(surfaces,textures,0,{recolor:Object.keys(surfaces),wear:.29,fragment:cellarFinish+casts+`
 // The four caged lamps are the only sockets on this line. Don't dim
 // other emissive details or the player's light on the porcelain.
 if(c.at.y> -1.61 && c.at.y< -1.34 && s.emissive.r>.001){
  let strength=westCurrent(c.at);
  s.emissive*=strength*mix(vec3f(1.,.58,.36),vec3f(1.),smoothstep(.005,.18,strength));
 }
`})
export const schema='bool'
export function mesh(m){build(m,g=>{
 const {B,L,R,S,frame,pic,line,r}=kitOf(g),brick='#747d83',sides=[-1,1]
 L(0,-3.98,0,0,()=>{
 S('bs',1.15,.56);B(-11.56,-.11,59.98,14.34,.22,9.32,'#353537');B(-11.56,3.48,59.98,14.34,.21,9.32,'#55565a')
 slate(g,-18.53,-4.54,55.46,64.55,15,.83,410)
 for(let i=0;i<234;i++)r()
 function wall(x,z,w,rot=0){L(x,0,z,rot,()=>{S('bb',1.43,.79);B(0,1.7,0,w,3.44,.26,brick);S('bs');B(0,.176,0,w,.344,.354,'#534f4a',.007);B(0,.353,0,w,.062,.402,'#716a60',.008)})}
 wall(-11.575,64.56,14.31)
 wall(-17.515,55.4,2.43);wall(-9.31,55.4,9.78)
 opening(-15.25,55.4,0,false,1.05)
 const turn=Math.PI/2
 wall(-18.6,59.98,9.16,turn)
 for(let [x,a,b] of [[-4.55,55.4,61.58],[-4.55,63.4,64.56],[-11.6,55.4,57.16],[-11.6,58.84,61.26],[-11.6,62.94,64.56]])wall(x,(a+b)*.5,b-a,turn)
 function opening(x,z,rot,door,w=.84){L(x,0,z,rot,()=>{
 S('bb',1.43);B(0,3.095,0,2*w,.69,.26,brick)
 if(door){B(0,2.712,0,w*2,.173,.26,brick);S('bw');for(let k of sides){B(k*.807,1.31,0,.167,2.62,.352,edge,.009);B(k*.836,.185,0,.206,.36,.42,wood,.008)}B(0,2.649,0,1.91,.151,.4,wood,.014);return}
 S('bs');for(let k of sides){for(let j=0;j<6;j++)B(k*(w+.034),.164+j*.323,0,.221,.319,.382,j%2?'#696358':'#786e61',.008);B(k*w,1.91,0,.36,.146,.477,ash,.014)}
 for(let j=0;j<13;j++){
  let a=Math.PI*(j+.005)/13,b=Math.PI*(j+.995)/13,p=t=>[(w-.084)*Math.cos(t),1.95+.731*Math.sin(t)],lo=p(a),hi=p(b)
  S('bb',1.43);g.save().translate(0,0,-.127).color(brick).extrude([lo,hi,[hi[0],2.77],[lo[0],2.77]],.254);g.restore()
  S('bs');let P=t=>[(w+.157)*Math.cos(t),1.95+.957*Math.sin(t)];g.save().translate(0,0,-.218).color(j===6?'#a99b83':'#837769').extrude([lo,P(a),P(b),hi],.436,.007);g.restore()
 }
 })}
 opening(-4.55,62.49,turn,false,.91);opening(-11.6,58,turn,true);opening(-11.6,62.1,turn,false)
 for(let x of [-8,-15]){
  for(let k of sides)wall(x+k*2.18,59.65,2.68)
  opening(x,59.65,0,x===-8)
  for(let z of [62.1,57.6]){
   S('bw',1.53);for(let k=-1;k<=1;k++)B(x+k*2.27,3.19,z,.17,.33,4.65,edge,.009)
   S('bi',.65,.44,.54);R([x,2.61,z],[x,3.22,z],lead,.018)
   
   g.save().translate(x,0,z).color('#3d4340').lathe([[.242,2.552],[.25,2.564],[.21,2.59],[.102,2.63],[.066,2.685],[.049,2.69]],24)
   g.color('#91653c').torus([0,2.552,0],[0,1,0],.243,.009,24);g.restore()
   R([x,2.555,z],[x,2.655,z],cream,.051,.056,12)
   g.save().emissive(x===-8?'#a9c9e1':'#ffb279',.26).color(cream).sphere([x,2.503,z],[.092,.118,.092],10);g.restore()
   for(let k of sides){let u=x+k*.126;R([u,2.39,z],[u,2.565,z],lead,.009)}R([x,2.38,z],[x,2.4,z],lead,.135,.142,12)
  }
 }
 scatter(g)
 
 L(-8,0,64.02,Math.PI,()=>{
  S('bo',1.3);B(0,1.07,0,3.47,2.12,.69,edge,.02)
  for(let i=-2;i<=2;i++){
   let x=i*.681;S('bw');B(x,1.1,.367,.656,1.96,.057,wood,.01);frame(x,1.11,.409,.568,1.834,.046,.035,trim)
   for(let j=0;j<5;j++)B(x,1.67+.042*j,.4,.32,.024,.023,'#241d15')
   S('bi');B(x,1.41,.414,.18,.083,.024,gold,.005);R([x+.18,1,.406],[x+.18,1,.482],gold,.031)
  }
 })
 S('bo');for(let j=0;j<8;j++)B(-5.23,.066+j*.117,60.41,.84,.108,.83,wood,.008)
 
 L(-15,0,63.99,Math.PI,()=>{
  S('bw',1.14,.34);B(0,.79,0,2.45,1.54,.58,edge,.036);B(0,1.578,0,2.56,.083,.683,wood,.012)
  for(let i=-1;i<=1;i++)frame(i*.76,1.267,.31,.729,.448,.043,.046,trim,.007)
  B(0,.807,.425,2.38,.137,.402,wood,.017)
  for(let j=0;j<49;j++){let x=(j-24)*.044;S('bp',.2);B(x,.901,.447,.042,.047,.31,j%7===2?'#aa956e':cream,.002);if(![2,6].includes(j%7))B(x+.022,.942,.396,.019,.051,.171,'#211b19',.003)}
  S('bw');for(let k of sides){B(1.12*k,.41,.51,.116,.82,.113,wood,.01);R([k*.69,1.63,0],[k*.69,1.8,0],gold,.078,.041)}
  S('bi');B(0,1.71,.012,.502,.183,.297,gold,.009);B(0,1.816,.012,.539,.051,.329,claret,.008);for(let k of sides){B(k*.19,1.729,.165,.026,.187,.012,gold,.003);for(let y of [1.672,1.787])R([k*.19,y,.172],[k*.19,y,.176],lead,.006)}B(0,1.734,.167,.079,.063,.011,edge,.004);R([0,1.738,.173],[0,1.738,.181],gold,.014);R([.255,1.739,0],[.371,1.739,0],gold,.019);B(.372,1.739,0,.026,.126,.028,gold)
 })
 L(-18,0,62.1,turn,()=>{S('bw');B(0,.41,0,2.29,.81,.78,wood,.016);B(0,.856,0,2.38,.098,.846,edge,.013);pic(0,1.946,-.432,1.09,1.38,0);for(let j=0;j<5;j++)B(.69, .953+j*.097,0,.474,.09,.411,j%2?claret:wood,.009)})
 L(-8,0,56.15,0,()=>wash(g));L(-17.91,0,57.54,turn,()=>wine(g))
 })
})}
let melody,heard=false
export function step(t,dt=$run.dt){const $r=$run.rule,$t=$run.thing;try{dimWest(time.now);if(heard)return;$run.rule=2;for(let p of $havingAt($s0, 'player','motion/move')){$run.thing=p;if(p.player===me&&p.at.y< -2&&Math.hypot(p.at.x+15,p.at.z-63.6)<2.43){heard=true;melody=sound('cdn/sfx-small-windup-music-box-play-three-mournful-notes.mp3',[1,-15,-2.25,63.8],{gain:.47})};};$run.thing=$t;;$run.rule=$r;}finally{$run.rule=$r;$run.thing=$t}}

;$run.rule=2;$module("westcell.js",$m,{"step":"each","game":true});
