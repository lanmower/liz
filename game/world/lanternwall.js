import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./lanternwall.js";$run.rule=3;import {material as scenePaint} from "./mesh/mesh.js"
const {sin,cos}=Math

import {build} from "./stoneBudget.js"
import {kitOf,edge,trim,wood,gold,lead,cream,ash,claret} from "./bellart.js"
export {attributes} from "./mesh/mesh.js"
import {surfaces,textures} from "./bellart.js"
import {material} from "./mesh/mesh.js"
import {damp} from "./ageing.js"
export {surfaces,textures}
export const shader=scenePaint(surfaces,textures,0,{recolor:Object.keys(surfaces),wear:.07,fragment:damp})
export const schema='bool'
export function mesh(m){build(m,g=>{
 const {B,S,L,R,line,pic,r,frame}=kitOf(g),sides=[-1,1],pi=Math.PI,ink='#263535',sand='#a39279',red='#5c2427',ebony='#2a1d19'
 const brass=()=>S('bi',.43,.3,.58),oak=()=>S('bw',1.54,.49),cloth=()=>S('bv',1.4,.81)
 const stone=()=>S('bs',1.63,.78)
 
 for(let s of sides){S('bs',1.36);B(3.68*s,-2.25,0,.19,4.63,13.78,'#423c36');B(2*s,-1.01,0,.17,2,13.78,ebony);oak();B(1.9*s,-1.43,2.76,.09,2.56,8.3,wood)
 for(let j=0;j<12;j++)B(1.825*s,-1.33,j*.612-1.08,.135,2.45,.128,edge,.009)
 stone();line(3.61*s,-3.32,4.39*s,-4.56,0,.163,13.63,lead)}
 for(let z of [-6.67,6.67]){S('bs',1.24);B(0,-.68,z,7.36,1.35,.202,'#423c36');B(0,1.72,z,7.36,3.52,.24,'#423c36');g.color('#423c36').tri([-3.7,3.41,z],[3.7,3.41,z],[0,5.39,z]);oak();B(0,1.47,z*.979,7.21,3.54,.093,ink);B(0,3.52,z*.973,7.3,.32,.14,edge)}
 for(let z of [-.94,6.57]){oak();B(0,-.86,z,4,1.74,.16,wood);for(let s of sides){B(1.82*s,-1.421,z,.172,2.42,.174,edge)}}
 
 for(let s of sides){stone();line(0,5.374,s*4.12,3.13,0,.186,14.29,'#30363b');for(let i=0;i<17;i++)line(s*.241*i,5.47-.131*i,s*(.241*i+.264),5.376-.131*i,0,.044,14.32,i%3?'#343e45':'#464c4d')
  stone();for(let h of [.04,.25,3.21])B(s*3.761,h,0,.281,.165,13.94,sand,.014)
  for(let z of [-6.86,6.86]){line(0,5.5,s*4.03,3.29,z,.196,.282,ash,.012);line(0,5.28,s*3.79,3.21,z,.081,.391,trim);B(s*3.6,1.71,z,.375,3.59,.436,ash,.028)}
  for(let i=0;i<5;i++)L(3.656*s,0,(i-2)*2.62,-s*pi/2,()=>{
    S('bs',1.45);B(0,1.73,0,2.64,3.56,.16,'#423c36');stone();B(0,.67,-.164,1.86,.14,.28,sand,.012);B(0,2.842,-.127,1.89,.171,.25,ash,.015)
    for(let a of sides){B(.834*a,1.79,-.107,.173,2.16,.235,ash,.01);B(1.266*a,1.63,-.117,.153,3.31,.28,ash)}
    for(let a of sides){brass();g.save().emissive(i===1&&s>0?'#ffbd83':'#7fa8d1',a<0?.105:.191);B(0,1.82,.165*a,1.56,1.96,.085,'#283744');g.restore();oak();frame(0,1.822,.215*a,1.65,2.11,.097,.115,edge);for(let j=-1;j<2;j++){B(j*.38,1.83,.227*a,j?.033:.077,1.96,.054,trim);B(0,1.82+.48*j,.23*a,1.51,j?.025:.068,.06,wood)}}
    oak();B(0,.393,.18,2.62,.83,.23,edge);for(let j=-1;j<=1;j++)frame(.83*j,.416,.311,.75,.51,.049,.07,trim);B(0,.791,.267,2.66,.084,.179,wood,.009);B(0,.128,.269,2.64,.151,.143,trim);B(0,3.18,.17,2.645,.58,.226,wood);B(0,2.96,.316,2.65,.126,.16,trim,.012)
    cloth();for(let a of sides){B(a*1.09,1.87,.15,.52,2.12,.13,ink);g.color(s===1?'#2e4843':'#592430').parametric((u,v)=>[a*(.755+u*.48+.174*sin(v*pi)),2.956-2.84*v+.057*cos(17*u),.407+.072*sin(u*26+v*3)],17,8)}
   })
 }
 oak();B(0,5.407,0,.296,.27,14.286,edge,.024);B(0,3.56,0,7.28,.194,13.37,wood)
 for(let z of [-6.43,-3.91,-1.29,1.33,3.95,6.43]){oak();B(0,3.356,z,7.02,.236,.197,edge,.016);for(let s of sides){B(s*3.262,1.68,z,.206,3.39,.248,edge,.014);line(s*3.28,2.373,s*2.294,3.35,z,.16,.169,wood,.012);B(s*3.26,3.061,z,.319,.163,.33,trim,.012)}}
 for(let z of [-6.89,6.89]){brass();R([0,5.18,z],[0,6.59,z],lead,.069,.014);g.color(gold).sphere([0,5.78,z],.169,12);B(0,6.242,z,.626,.079,.079,lead)}
 
 function partition(z,x){for(let s of sides){let end=s*3.49,start=x+s*.82,m=(end+start)/2,w=Math.abs(end-start);oak();B(m,1.698,z,w,3.42,.166,ink);B(start,1.33,z,.139,2.67,.29,trim,.012);for(let j=0;j<Math.floor(w/.57);j++){let X=start+s*(.346+j*.56);frame(X,.722,z,.49,1.09,.054,.238,wood);frame(X,2.19,z,.49,1.544,.05,.232,wood)}}B(x,3.026,z,1.71,.86,.18,wood);B(x,2.621,z,1.912,.159,.336,trim,.02);brass();for(let i=-3;i<=3;i++)B(x+i*.197,2.95,z,.041,.265,.213,gold)}
 
 for(let [x,z,w,d] of [[0,-4.87,3.08,2.77],[1.381,2.103,1.751,7.26]]){g.save().texture('sarouk').color('#b89374').roughness(.83);g.quad([x-w/2,.009,z-d/2,0,0],[x+w/2,.009,z-d/2,1,0],[x+w/2,.009,z+d/2,1,1],[x-w/2,.009,z+d/2,0,1]);g.restore()}
 function taper(x,y,z){L(x,y,z,0,()=>{brass();g.color(gold).lathe([[0,0],[.102,.01],[.111,.037],[.025,.07],[.019,.179],[.069,.201],[0,.212]],14);S('bv');R([0,.212,0],[0,.436,0],cream,.038,.034);g.save().surface(null).emissive('#ff8625',5).color('#ffeab2').sphere([0,.487,0],[.019,.071,.022],9);g.restore()})}
 
 for(let s of sides){let x=-.91+s*.881;oak();B(x,.99,2.82,.098,.087,6.889,trim,.017);for(let j=0;j<=32;j++){let z=-.579+j*.212;L(x,0,z,0,()=>{g.color(j%4?wood:trim).lathe([[.035,0],[.038,.24],[.058,.34],[.031,.44],[.022,.68],[.041,.857],[.037,.98]],7)})}}
 B(-.91,.991,6.249,1.821,.094,.093,trim)
})}

;$run.rule=2;$module("lanternwall.js",$m,{"game":true});
