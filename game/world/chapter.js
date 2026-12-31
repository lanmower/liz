import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./chapter.js";$run.rule=3;import {material as scenePaint} from "./relief.js"
const horn=[[0.025, 0], [0.032, 0.11], [0.056, 0.2], [0.102, 0.29], [0.176, 0.36], [0.272, 0.407], [0.284, 0.412], [0.279, 0.422], [0.17, 0.37], [0.093, 0.294], [0.049, 0.203], [0.025, 0.11], [0.019, 0]]
import {build} from "./mesh/mesh.js"
import {wood,edge,trim,gold,cream,lead,kitOf} from "./bellart.js"
export {attributes} from "./mesh/mesh.js"
import {material} from "./mesh/mesh.js"
import {surfaces,textures} from "./bellstudy.js"
export {surfaces,textures}
export const shader=scenePaint(surfaces,textures,0,{recolor:Object.keys(surfaces),wear:.23,fragment:`
 let q=c.at.xy+vec2f(.45,.83)*c.at.z;
 let tarnish=bellNoise(q*8.)*.43+bellNoise(q*31.)*.34+bellNoise(q*115.)*.23;
 let grime=smoothstep(.39,.75,tarnish);
 s.color*=mix(vec3f(1.02),vec3f(.23,.34,.31),grime*(.34+.98*s.metalness))*(.43+.57*smoothstep(-4.,-3.52,c.at.y));
 s.roughness=clamp(s.roughness+.37*(grime-.25),.24,.95);
 s.color+=vec3f(.054,.045,.035)*max(0.,c.normal.y)*grime;`})
export const schema={sounder:'bool'}
export function mesh(m,lod,t){build(m,g=>{
 const {B,L,R,S,r,frame}=kitOf(g),pair=[-1,1],pi=Math.PI,song=t.chapter.sounder
 const W=()=>S('oldLibrary',1.22,.49),M=()=>S('vaultMetal',.42,.41,.52),cloth=()=>S('oldCloth',.36,.83)
 const ox='#70382c',bronze='#aa7641',blue='#314a48',black='#231917',paper='#d0b78e'
 
 W();B(0,.41,0,2.62,.75,.79,black);B(0,.07,0,2.71,.14,.88,edge,.018)
 for(let y of [.15,.775,.84])B(0,y,0,2.78,.064,.92,y==.775?trim:wood,.01)
 for(let i=-2;i<=2;i++)for(let j=0;j<3;j++){
  let x=i*.516,y=.28+j*.183,z=.421+(i===1&&j==1?.075:0)
  W();B(x,y,z-.062,.502,.175,.19,wood,.009);B(x,y,z+.037,.46,.131,.018,edge,.005)
  M();B(x,y,z+.05,.179,.068,.019,bronze,.005);B(x,y,z+.061,.146,.045,.006,cream)
  for(let k=0;k<3;k++)B(x,y+.011-k*.011,z+.065,.053+.06*r(),.004,.002,wood)
  for(let s of pair)R([x+s*.147,y,z+.044],[x+s*.147,y,z+.081],gold,.023,.016,8)
  R([x-.148,y,z+.08],[x+.148,y,z+.08],bronze,.014,.014,8)
 }
 W();B(0,1.67,-.39,2.61,1.62,.048,edge);B(0,2.48,-.18,2.69,.086,.54,wood,.008);B(0,2.544,-.18,2.78,.053,.55,trim,.009)
 function volume(x,y,z,w,h){let i=Math.floor(r()*14),u=i/14+.002,v=(i+1)/14-.002
  cloth();B(x,y+h/2,z-.126,w,h,.248,[ox,blue,black,trim][i%4]);B(x,y+h-.001,z-.126,w-.009,.004,.233,paper)
  g.save().texture('binding').color('#fff').quad([x-w/2,y,z,u,1],[x+w/2,y,z,v,1],[x+w/2,y+h,z,v,0],[x-w/2,y+h,z,u,0]);g.restore()}
 function heap(x,y,z,n){for(let j=0;j<n;j++)L(x,y+j*.06,z,.28*r()-.14,()=>volume(.03,-.175,.127,.06,.35),-pi/2)}
 for(let s of pair){for(let x of [.688,1.26]){W();B(x*s,1.65,-.16,.072,1.59,.42,wood,.009);B(x*s,1.65,.062,.091,1.59,.047,edge,.007);B(x*s,1.65,.086,.028,1.58,.012,trim,.003)}
 for(let j=0;j<4;j++){let y=.872+j*.39;W();B(s*.974,y+.018,-.15,.514,.036,.434,wood,.004)
 if((s<0&&j==1)||(s>0&&j==2)){heap(s*.976,y+.036,-.074,4);continue}
 for(let k=0;k<7;k++)volume(s*(.762+.071*k),y+.036,.013+r()*.045,.067,.245+r()*.086)} }
 
 W();for(let j=0;j<24;j++){let a=j*pi/24,b=(j+1)*pi/24
 const pt=(q,k)=>[k*.826*Math.cos(q),2.566+k*.351*Math.sin(q),.02]
 g.color(wood).quad(pt(a,.76),pt(a,1),pt(b,1),pt(b,.76));if(j%3===0)R([0,2.56,.008],pt(a,1),trim,.011)}
 for(let k of [1,.76])g.color(trim).tube(Array.from({length:25},(_,j)=>[k*.826*Math.cos(j*pi/24),2.566+k*.351*Math.sin(j*pi/24),.02]),.024,7)
 M();R([0,2.566,-.03],[0,2.566,.079],bronze,.117,.094,16)
 heap(-.993,.872,.265,song?3:5);heap(1.025,.872,.272,2)
 if(song){
 W();B(0,.97,.06,.564,.185,.506,wood,.012);for(let y of [.897,1.075])B(0,y,.06,.61,.046,.553,edge,.007)
 M();frame(0,.982,.319,.492,.124,.013,.016,bronze,.002)
 R([0,.982,.319],[0,.982,.332],bronze,.054,.05,16)
 R([0,.982,.332],[0,.982,.335],ox,.037,.037,16)
 R([0,1.098,.071],[0,1.127,.071],gold,.21,.212,32);R([0,1.127,.071],[0,1.143,.071],lead,.209,.209,32);R([0,1.143,.071],[0,1.147,.071],ox,.065,.065,16)
 g.color(bronze).tube([[.28,.98,.08],[.377,.98,.08],[.377,.98,.211],[.452,.98,.211]],.013,8)
 g.color(gold).tube([[-.18,1.06,-.154],[-.18,1.41,-.154],[-.128,1.486,-.115],[-.082,1.524,-.071]],.026,12)
 g.color(gold).tube([[-.18,1.28,-.154],[-.18,1.28,.084],[-.117,1.185,.142]],.017,9)
 R([-.14,1.185,.142],[-.1,1.185,.142],lead,.043,.043,14)
 L(-.082,1.524,-.071,.49,()=>{g.rotate(.985,0,0);for(let j=0;j<40;j++){
 const P=(i,n)=>{let a=n*pi/20,[r,y]=horn[i];r*=1+.048*Math.cos(10*a);return [r*Math.cos(a),y,r*Math.sin(a)]}
 for(let i=0;i<horn.length;i++){let k=(i+1)%horn.length;g.color(i===6?'#e1b865':j%4<2?'#cc9446':bronze).quad(P(i,j),P(i,j+1),P(k,j+1),P(k,j))}
 }})
 }else{
 W();B(0,.93,.086,.974,.116,.546,wood,.013);heap(.02,.988,.087,3)
 M();for(let s of pair){let x=s*.383;R([x,.988,.08],[x,1.72,.08],blue,.048,.04,10);for(let y of [1.02,1.604,1.72])R([x,y-.03,.08],[x,y+.03,.08],bronze,.071,.067,12)}
 B(0,1.616,.08,.949,.143,.171,blue,.027);B(0,1.21,.08,.632,.084,.44,blue,.009)
 B(0,1.616,.172,.32,.092,.017,bronze,.007);B(0,1.616,.182,.261,.064,.007,black)
 for(let x of [-.143,.143])R([x,1.616,.18],[x,1.616,.189],gold,.011,.008,6)
 for(let i=-2;i<=2;i++)L(.042*i,1.616,.188,0,()=>B(0,0,0,.018,.018,.007,gold),pi/4)
 R([0,1.246,.08],[0,1.94,.08],lead,.041);for(let i=0;i<21;i++)R([0,1.263+i*.031,.08],[0,1.275+i*.031,.08],bronze,.05,.049,10)
 R([0,1.249,.08],[0,1.341,.08],blue,.117,.055,14);R([0,1.89,.08],[0,1.985,.08],bronze,.08)
 for(let j=0;j<5;j++){let a=j*pi*.4;R([0,1.94,.08],[.335*Math.cos(a),1.94,.08+.335*Math.sin(a)],blue,.024,.014,8)}
 g.color(bronze).torus([0,1.94,.08],[0,1,0],.335,.023,28)
 }
})}

;$run.rule=2;$module("chapter.js",$m,{"game":true});
