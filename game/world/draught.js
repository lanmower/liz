import{me}from"../../spawn/net/players.mjs";import{destroy,havingAt as $havingAt,module as $module,spawnAt as $spawnAt,time}from"../../spawn/core/world.mjs";import{pointer}from"../../spawn/device/device.mjs";import{run as $run,site as $site}from"../../spawn/core/run.mjs";import*as $m from"./draught.js";$run.rule=3;const $s0=$site("draught.js",110,0),$s1=$site("draught.js",115,1),$s2=$site("draught.js",116,2);

import {build} from "./stoneBudget.js"
import {kitOf,wood,trim,edge,gold,ash,lead,cream} from "./bellart.js"
import {slate} from "./cellarSlate.js"
import {cellarFinish,surfaces,textures} from "./bellcellar.js"
import {material} from "./mesh/mesh.js"
import {reportKiln} from "./underlight.js"
import {sound} from "./sound/sound.js"
export {attributes} from "./mesh/mesh.js"
export {surfaces,textures}
export const schema='bool'
export const shader=material(surfaces,textures,0,{recolor:Object.keys(surfaces),wear:.25,vertex:`
 // Rotate only the cast wheel, around the spindle. A dog on the rim shows the turn.
 let hubD=vec3f(-14.01,-2.64,48.405);let lever=c.at-hubD;
 if(abs(lever.z)<.091 && length(lever.xy)<.31){
  let a=-2.58*bankedCoals.z;let sK=sin(a);let cK=cos(a);
  c.at=hubD+vec3f(mat2x2f(cK,sK,-sK,cK)*lever.xy,lever.z);
 }`,fragment:cellarFinish+`
 let kHeat=bankedCoals.z;
 if(s.emissive.r>.01){
  if(c.at.z<48.22 && c.at.x< -13.){
   let uvF=vec2f(c.at.x+15.25,c.at.y+3.45);
   let curl=bellNoise(uvF*vec2f(7.,3.)-vec2f(0.,camera.time*2.));
   let coal=bellNoise(uvF*vec2f(21.,12.)+vec2f(.2,curl)-vec2f(0.,camera.time*3.));
   let licking=1.-smoothstep(.05,1.13,uvF.y-.54*curl-.22*coal-.29*kHeat);
   let core=pow(licking,2.)*(.42+1.4*curl+.43*coal);
   s.emissive=vec3f(.15,.008,.002)+vec3f(1.5,.17+.21*core,.022+.016*core)*core*(.23+1.54*kHeat);
  }else{s.emissive=vec3f(1.,.39,.073)*(.055+2.46*kHeat);}
 }else if(c.at.z<48.26 && abs(c.at.x+15.25)<1.76){
  let smut=bellNoise(c.at.xy*vec2f(6.,2.4));let chimney=1.-smoothstep(.51,1.3,abs(c.at.x+15.25)+.43*smut);
  s.color*=1.-.76*chimney*smoothstep(-2.55,-1.72,c.at.y);
 }`})
export function mesh(m){build(m,g=>{
 const {B,L,R,S,frame,line,r}=kitOf(g),stone='#787570',iron='#353736',brass='#bd8b4d',rust='#884529',black='#1d1a19',brick='#717980',pair=[-1,1]
 L(0,-3.98,0,0,()=>{
  S('bs');B(-14,-.097,50.7,9.18,.194,9.52,stone);B(-14,3.48,50.7,9.22,.216,9.52,'#444445')
  slate(g,-18.56,-9.5,46.04,55.46,16,.86,915)
  function wall(x,z,w,a=0){L(x,0,z,a,()=>{S('bb',1.43,.8);B(0,1.69,0,w,3.4,.3,brick);S('bs');B(0,.19,0,w,.37,.38,'#4f4c47',.009);B(0,.39,0,w,.069,.44,stone,.008)})}
  wall(-14,46,9.44);wall(-18.6,50.65,9.55,Math.PI/2);wall(-11.94,53.91,2.89,Math.PI/2)
  
  S('bb',1.42,.77);B(-10.91,1.7,46.94,2.66,3.4,1.85,brick)
  S('bs');B(-10.91,.22,46.94,2.77,.43,1.95,stone,.012)
  L(-9.42,0,49.65,Math.PI/2,()=>{
   S('bs');B(0,.015,0,2.21,.034,.61,'#979385',.012)
   for(let j of pair){for(let i=0;i<7;i++)B(j*1.051,.154+i*.304,0,.223,.3,.43,i%2?stone:ash,.007);B(j*1.05,2.065,0,.312,.134,.53,stone,.012)}
   B(0,2.225,0,2.44,.193,.52,ash,.012)
  })
  for(let z of [48.87,52.66,55.08]){
   S('bo');B(-14.04,3.211,z,8.96,.31,.227,edge,.009)
   for(let x of [-18.37,-9.66]){S('bs');B(x,2.96,z,.37,.23,.33,stone,.012);B(x,2.79,z,.276,.145,.244,ash,.008)}
  }
  
  L(-15.25,0,46.97,0,()=>{
   S('bb',1.42,.83);B(0,1.26,0,3.21,2.54,1.74,'#605348',.018);B(0,2.87,0,1.64,1.14,1.4,brick)
   S('bs');B(0,.171,.098,3.46,.34,2.11,'#514b46',.022);B(0,.35,.1,3.4,.111,2.04,ash,.013)
   for(let j of pair){for(let i=0;i<6;i++)B(j*1.332,.551+.291*i,.866,.516,.286,.302,i%2?'#645648':'#715e4c',.01)}
   B(0,2.43,.076,3.43,.184,1.95,'#726959',.02);B(0,2.578,.05,3.29,.113,1.87,stone,.013)
   S('bi',.71,.52,.66);B(0,1.21,.886,2.18,1.66,.116,black,.026)
   for(let i=0;i<17;i++){
    let p=(j,r)=>[r*Math.cos(j*Math.PI/17),1.158+r*Math.sin(j*Math.PI/17)]
    g.save().translate(0,0,.941).surface('bs',.7).metalness(.05).color(i===8?'#ad845c':i%2?'#755945':'#835e44').extrude([p(i+.013,.863),p(i+.013,1.065),p(i+.987,1.065),p(i+.987,.863)],.176,.006);g.restore()
   }
   for(let j of pair){B(j*.966,.786,1.022,.212,.765,.173,iron,.009);B(j*.966,1.16,1.033,.283,.09,.221,rust,.007)}
   
   let arc=[];for(let i=0;i<=28;i++){let a=i*Math.PI/28;arc.push([.82*Math.cos(a),1.15+.82*Math.sin(a),1])}
   g.save().surface(null).metalness(0).emissive('#e75d14',.29).color('#401c0f')
   for(let i=0;i<28;i++)g.tri([0,1.15,1],arc[i],arc[i+1]);g.quad([-.82,.579,1],[.82,.579,1],[.82,1.15,1],[-.82,1.15,1]);g.restore()
   for(let i=0;i<28;i++){
    const [x,y]=arc[i],[u,v]=arc[i+1];line(x,y,u,v,1.073,.111,.095,rust);line(x,y,u,v,1.126,.027,.019,brass)
   }
   for(let i=-6;i<=6;i++){let x=i*.124,y=1.15+Math.sqrt(.82**2-x*x);B(x,(.57+y)*.5,1.063,.036,y-.57,.076,black,.006)}
   for(let y of [.68,1.13]){B(0,y,1.1,1.69,.068,.06,iron,.008);for(let j=-4;j<=4;j++)R([j*.186,y,1.123],[j*.186,y,1.14],brass,.015,.014,7)}
   for(let i=0;i<43;i++)g.color(i%6?black:rust).sphere([r()*1.52-.76,.632+r()*.14,1.018],[.06+r()*.055,.035+r()*.084,.045],6)
   B(0,.492,1.047,1.765,.187,.195,iron,.022);for(let i=-7;i<=7;i++)B(i*.108,.49,1.148,.065,.112,.014,black,.005)
   
   g.save().translate(0,1.34,1.14).color(black).extrude([[-.42,-.24],[-.2,-.044],[-.115,.086],[.018,.132],[.057,.227],[.134,.27],[.213,.258],[.302,.19],[.396,.134],[.241,.114],[.215,-.051],[.113,-.156],[-.122,-.125],[-.393,-.275]],.039,.004);g.restore()
   for(let i=0;i<4;i++)R([.054,1.4-.022*i,1.189],[-.136-i*.025,1.342-.032*i,1.189],rust,.013,.006,6)
   R([.166,1.54,1.179],[.166,1.54,1.201],gold,.019);for(let j of pair)R([j*.052,1.23,1.16],[j*.09,1.14,1.15],black,.015)
   
   R([1.24,1.34,.99],[1.24,1.34,1.464],brass,.056);R([1.24,1.34,1.01],[1.24,1.34,1.131],iron,.198,.176,24)
   g.color('#a7371d').torus([1.24,1.34,1.435],[0,0,1],.233,.032,28)
   for(let i=0;i<5;i++){let a=i*1.25664;R([1.24,1.34,1.435],[1.24+.234*Math.cos(a),1.34+.234*Math.sin(a),1.435],brass,.019)}
   R([1.47,1.34,1.435],[1.47,1.34,1.512],cream,.034)
   for(let j of pair){R([j*1.42,2.6,.48],[j*1.42,3.4,.48],iron,.12);R([j*1.42,2.63,.48],[j*1.42,2.72,.48],rust,.162)}
  })
  
  S('bi',.8,.39,.54)
  for(let j of pair){let y=2.74+j*.098
   g.color(j<0?'#895135':'#565044').tube([[-13.84,y,47.46],[-13.84,y,49.39],[-13.78,y,49.56],[-13.58,y,49.65],[-10.12,y,49.65],[-9.92,y,49.65],[-9.79,y-.14,49.65],[-9.79,2.15,49.65]],.063,10)
   for(let i=0;i<4;i++)R([-13.22+i,y,49.65],[-13.15+i,y,49.65],gold,.084)
  }
  for(let [x,z,a] of [[-15.25,54.93,Math.PI],[-9.84,49.65,-Math.PI/2]])L(x,0,z,a,()=>{
   let y=x< -12?2.39:2.24;R([0,y+.15,0],[0,3.1,0],iron,.021);R([0,y+.074,0],[0,y+.19,0],iron,.168,.04,12)
   g.save().emissive('#ffc277',.13);R([0,y-.119,0],[0,y+.08,0],cream,.093,.105,12);g.restore()
   R([0,y-.141,0],[0,y-.119,0],iron,.117);for(let i of pair)B(i*.094,y,0,.011,.274,.035,black)
  })
  
  L(-17.95,0,50.6,Math.PI/2,()=>{
   S('bo',.83);for(let j=0;j<6;j++)B(0,.109+j*.144,0,2.65,.14,.978,j%2?wood:edge,.008)
   S('bi');for(let j of pair)for(let x of [-1.13,.91])B(x,.484,.49*j,.064,.94,.035,iron)
   S('bs',.35,.95);for(let i=0;i<80;i++)g.color(i%5?'#212124':'#383439').sphere([r()*2.45-1.22,.87+r()*.114,r()*.77-.38],[.14,.128,.127],6)
  })
  S('bs',.54);for(let i=0;i<53;i++)g.color(i%3?'#28272a':'#4e4842').sphere([-16.94+r()*3.25,.031,48.17+r()**3*.73],[.016+.074*r(),.014+r()*.032,.047],5)
  S('bi');R([-16.34,.032,48.58],[-16.67,1.336,47.995],iron,.017);g.color(iron).torus([-16.67,1.336,47.995],[0,0,1],.068,.013,12)
 })
})}
let prompt,lit=0,rumble
export function step(t,dt=$run.dt){const $r=$run.rule,$t=$run.thing;try{
 let a;for(let p of $havingAt($s0, 'player','motion/move'))if(p.player===me)a=p.at
 const remaining=t.kilnHeat.until-time.now
 const active=remaining>0
 const close=a&&a.y< -1.3&&a.space===1&&Math.hypot(a.x+14.01,a.z-48.405)<2.63&&a.z>48.14
 $run.rule=2;if(close&&!active){
  if(!prompt)prompt=$spawnAt($s1, {text:(pointer.touch?'':'E  ·  ')+'Open furnace draught',press:{},style:'position:absolute;bottom:17%;left:50%;transform:translateX(-50%);background:#171310e8;color:#ebd6ac;border:1px solid #b48b4d;padding:13px 18px;font:16px Georgia;white-space:nowrap'})
  for(let k of $havingAt($s2, 'hand','player')){$run.thing=k;if(k.player===me&&(k.hand.use.pressed||prompt.press.pressed))t.kilnHeat.until=time.now+32;};$run.thing=$t;
 }else if(prompt){destroy(prompt);prompt=null}
 const h=Math.max(0,Math.min(1,(32-remaining)*1.4,remaining*.6));reportKiln(h);$run.rule=$r;
 if(active&&lit!==t.kilnHeat.until){
  lit=t.kilnHeat.until
  sound('cdn/sfx-heavy-old-iron-chain-creak-short-strain.mp3',[1,-14,-2.64,48.4],{gain:.38})
  sound('cdn/sfx-match-strike-then-small-furnace-fire-whoosh.mp3',[1,-15.25,-2.86,48.1],{rate:.78,gain:.55})
  rumble=sound('cdn/sfx-flamethrower-roaring-fierce-pulsing-fire-jet-loop.mp3',[1,-15.25,-2.86,48.1],{rate:.62,gain:.064,loop:true})
 }
 if(!active&&rumble){rumble.stop(.65);rumble=null;lit=0}
}finally{$run.rule=$r;$run.thing=$t}}

;$run.rule=2;$module("draught.js",$m,{"step":"each","game":true});
