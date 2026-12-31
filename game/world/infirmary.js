import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./infirmary.js";$run.rule=3;import {material as scenePaint} from "./mesh/mesh.js"
import {build,material} from "./stoneBudget.js"
export {attributes} from "./mesh/mesh.js"
export const schema='bool'
export const surfaces={oak:'cdn/texture-oak.png.pbr.json',oldBrick:'cdn/texture-brick.png.pbr.json',lime:'cdn/texture-stone.png.pbr.json',lead:'cdn/texture-iron.png.pbr.json'}
export const shader=scenePaint(surfaces,{},0,{recolor:Object.keys(surfaces),fragment:`
let q=c.at.xy;
let streak=bellNoise(q*vec2f(14.,1.4));
let paneLight=length(s.emissive);
if(paneLight>.005 && c.at.z<10.){
 let diamond=abs(fract(vec2f(q.x*4.+q.y*3.,q.x*4.-q.y*3.))-.5);
 let bars=smoothstep(.436,.5,max(diamond.x,diamond.y));
 let curtain=.47+.27*sin(q.x*39.+streak)+.25*streak;
 s.emissive*=curtain*(1.-.91*bars)*(.36+.61*exp(-abs(q.y-2.58)));
 s.color*=.44*(1.-.83*bars);
}else if(paneLight<.005){
 s.color*=(.56+.57*streak)*mix(.41,1.,smoothstep(.0,.95,q.y));
 s.emissive+=s.color*vec3f(.096,.102,.12);
}`})
export function mesh(m){build(m,g=>{
let seed=458,r=()=>(seed=seed*16807%2147483647)/2147483647
const S='#a1937b',D='#51483e',M='#263232',R='#7a4433',A='#4c625b',G='#ae8052',pi=Math.PI
function B(x,y,z,w,h,d,c=S,b=.009){g.color(c).box([x-w/2,y-h/2,z-d/2],[x+w/2,y+h/2,z+d/2],b)}
function mat(t='lime'){g.surface(t,t==='lead'?.74:t==='lime'?1.32:2.12).roughness(t==='lead'?.36:.72).metalness(t==='lead'?.52:0)}
function slat(x,y,z,a,w,h,d,c){g.save().translate(x,y,z).rotate(0,0,a);B(0,0,0,w,h,d,c);g.restore()}
function lamp(x,y,z){mat('lead');B(x,y,z-.14,.19,.44,.08,M);B(x,y-.24,z,.29,.08,.42,M);B(x,y+.23,z,.38,.065,.38,M);g.color(M).cylinder([x,y+.26,z],[x,y+.41,z],.25,.042,4);g.save().surface(null).emissive('#ffb058',3);B(x,y,z,.216,.4,.216,'#ffe090');g.restore();for(let s of [-1,1])for(let q of [-1,1])B(x+s*.115,y,z+q*.115,.024,.43,.024,M);B(x,y+.05,z,.273,.027,.272,M)}
function sash(x,y,z,w,h,on){mat();B(x,y,z,w+.28,h+.26,.14,D);B(x,y-h/2-.08,z,w+.44,.145,.36,S);B(x,y+h/2+.09,z,w+.34,.17,.23,S);mat('lead');B(x,y,z+.08,w,h,.066,M);for(let i=-1;i<2;i++)for(let j=0;j<4;j++){g.save().surface(null).roughness(.17).emissive(on?'#ffb063':'#7495a9',(on?.51:.105)*(.5+r()*.65));B(x+i*w/3,y+(j-1.5)*h/4,z+.118,w/3-.046,h/4-.052,.016,on?'#aa784c':'#1d2b33',0);g.restore()}B(x,y,z+.14,w+.1,.06,.07,A)
 mat();let head=y+h/2+.2
 for(let sign of [-1,1]){
  let u=x+sign*(w/2+.108)
  B(u,y,z+.09,.136,h+.09,.19,S)
  for(let k of [-1,1])B(u,y+k*(h/2-.086),z+.12,.217,.15,.25,'#b2a28c')
  for(let j=0;j<5;j++){
   let a=(j+.5)*.228
   slat(x+sign*.91*Math.sin(a),head+.91*(Math.cos(a)-.42),z+.115,-sign*a,.204,.16,.26,j%2?S:'#87796c')
  }
 }
 B(x,head+.52,z+.155,.185,.27,.3,'#bbaa94');mat('lead');g.color(A).torus([x,head+.2,z+.14],[0,0,1],.146,.027,14)
 mat()}

function range(x,z,w,h,n,depth){mat('oldBrick');B(x,h/2,z,w,h,.28,R);mat();for(let [y,t] of [[.31,.62],[.72,.1],[h-.38,.14],[h-.1,.22]])B(x,y,z,w+.22,t,.47,y<.5?D:S);for(let i=0;i<=n;i++){let u=x-w*.5+i*w/n;B(u,h/2,z+.15,.34,h,.29,D);B(u,h-.43,z+.15,.53,.21,.43,S);if(i<n)sash(u+w/n*.5,h*.51,z+.17,1.34,h*.5,r()<.21)}
for(let j=1;j<n;j+=4){
 let u=x-w/2+(j+.5)*w/n
 mat('oldBrick');g.color(R).tri([u-2.14,h-.12,z+.21],[u,h+2.29,z+.21],[u+2.14,h-.12,z+.21]);
 for(let k of [-1,1]){mat();slat(u+k*1.11,h+1.04,z+.28,-k*.846,3.42,.17,.41,S);mat('lead');g.color(M).quad([u,h+2.32,z+.21],[u+k*2.18,h-.09,z+.21],[u+k*1.27,h+.85,z-3.6],[u,h+2.32,z-3.6])}
 mat();g.color(S).torus([u,h+.85,z+.25],[0,0,1],.52,.086,24);mat('lead');g.color(M).cylinder([u,h+.85,z+.22],[u,h+.85,z+.26],.46,.46,24);
 for(let i=0;i<6;i++)g.color(A).torus([u+.281*Math.cos(i*pi/3),h+.85+.281*Math.sin(i*pi/3),z+.292],[0,0,1],.145,.027,10)
 mat();B(u,h+2.33,z+.27,.32,.25,.39,S);g.color(S).cylinder([u,h+2.41,z+.27],[u,h+3.17,z+.27],.18,.01,8)
}
mat('lead');let l=depth*.5+.4;for(let s of [-1,1]){g.save().translate(x,h+.57,z-depth/2+s*l*.5).rotate(s*Math.atan2(1.32,l),0,0);B(0,0,0,w+.77,.19,Math.hypot(l,1.32),M);for(let i=-w/2;i<=w/2;i+=.66)B(i,.106,0,.032,.047,Math.hypot(l,1.32),A,0);g.restore()}B(x,h+1.29,z-depth/2,w+.8,.19,.26,A);for(let s of [-1,1]){mat('oldBrick');g.color(R).tri([x+s*w*.5,h,z],[x+s*w*.5,h+1.27,z-depth/2],[x+s*w*.5,h,z-depth]);B(x+s*w*.5,h/2,z-depth/2,.26,h,depth,R)}
for(let j=0;j<n;j+=3){let u=x-w/2+1.13+j*w/n;mat('oldBrick');B(u,h+1.33,z-depth*.41,.84,2.38,.71,R);mat();B(u,h+2.43,z-depth*.41,1,.21,.86,S);for(let a of [-.21,.21])g.color('#854b37').cylinder([u+a,h+2.5,z-depth*.41],[u+a,h+2.97,z-depth*.41],.168,.125,10)}}
range(28,9.36,42,5.18,15,12)

for(let s of [-1,1]){mat('oldBrick');B(s*2.98,2,6.93,3.04,4,.27,R);mat();B(s*2.98,3.9,6.94,3.1,.32,.46,S);sash(s*3,2.23,7.09,1.56,2.14,s<0)}
mat('lead');for(let s of [-1,1])slat(s*2.36,4.98,.7,-s*.398,5.15,.19,13.3,M)
mat('oldBrick');for(let z of [6.95,-5.56]){g.color(R).tri([-4.67,3.96,z],[4.67,3.96,z],[0,5.93,z])}

for(let s of [-1,1]){mat('oldBrick');B(s*1.96,1.58,12.02,1.54,3.16,.55,R);mat();B(s*1.65,1.26,12.27,.85,2.55,.36,D);for(let i=0;i<8;i++)B(s*1.65,.16+i*.314,12.3,.74,.307,.36,i%3?S:'#968870');for(let [y,h,w] of [[.18,.39,.98],[.42,.1,.85],[2.35,.1,.87],[2.5,.18,1.02]])B(s*1.65,y,12.29,w,h,.61,y<.3?D:S);lamp(s*1.66,1.89,12.67)

const bronze='#ad7c46',ink='#1b2728',verd='#436057'
function rod(a,b,r,c){g.color(c).cylinder(a,b,r,r,12)}
function bracket(z){mat('lead');B(s*1.146,.736,z,.032,.19,.087,ink);rod([s*1.14,.72,z],[s*1.026,.72,z],.017,bronze);rod([s*1.026,.72,z],[s*1.026,.857,z],.018,bronze);for(let y of [.675,.79])g.color(bronze).sphere([s*1.126,y,z],.012,8)}
for(let j=0;j<3;j++){
 let z=7.5+j*1.8;mat('lead');B(s*1.237,.45,z,.124,.82,1.76,verd);B(s*1.19,2.703,z,.18,.29,1.72,ink)
 for(let k=-4;k<=4;k++){B(s*1.167,.46,z+k*.174,.028,.635,.168,k%3?A:'#405650',.004);B(s*1.149,.454,z+k*.174-.066,.014,.635,.016,verd,.003)}
 for(let y of [.123,.785,.862,2.56]){B(s*1.204,y,z,.213,.082,1.72,ink);B(s*1.103,y+.026,z,.038,.019,1.72,verd,.005)}
 for(let f of [-1,1]){B(s*1.233,1.71,z+.795*f,.109,1.7,.073,ink);B(s*1.24,1.72,z+.269*f,.05,1.67,.027,M,.005);B(s*1.197,1.72,z+.269*f,.019,1.67,.014,verd,.003);bracket(z+.579*f)}
 for(let y of [1.39,2.057,2.113]){B(s*1.238,y,z,.077,.035,1.62,ink,.004);B(s*1.191,y+.016,z,.029,.015,1.62,verd,.003)}
 B(s*1.178,2.09,z,.043,.084,.161,bronze);rod([s*1.17,2.092,z],[s*1.108,2.092,z],.021,ink);rod([s*1.108,2.092,z],[s*1.108,2.02,z+.086],.015,bronze)
 for(let f of [-1,1]){let a=z+f*.77;g.color(verd).tube([[s*1.17,2.12,a],[s*1.13,2.31,a],[s*.87,2.59,a],[s*.57,2.73,a]],.039,10);B(s*1.14,2.16,a,.09,.24,.088,M);g.color(bronze).sphere([s*1.09,2.18,a],.024,8)}
 if(s===1){let u=z-.2;B(0,2.867,u,.825,.049,.22,M);for(let f of [-1,1])B(f*.36,2.829,u,.078,.094,.175,ink);for(let l=-3;l<=3;l++)g.color(M).tube([[l*.09,2.86,u-.084],[l*.09,2.806,u-.084],[l*.09,2.795,u+.084],[l*.09,2.86,u+.084]],.005,6)}
}
mat('lead');rod([s*.86,2.69,6.54],[s*.86,2.69,12.02],.032,'#75513a');for(let j=0;j<4;j++){let z=6.6+j*1.8;rod([s*.86,2.69,z-.048],[s*.86,2.69,z+.048],.046,bronze);B(s*1.229,.46,z,.27,.861,.194,ink)}
g.surface('oak',1.2).roughness(.35).metalness(0);rod([s*1.026,.86,6.65],[s*1.026,.86,11.94],.051,'#a06236');for(let j=0;j<76;j++){let z=6.7+r()*5.03,y=.865+r()*.041;rod([s*.985,y,z],[s*.985,y,z+r()*.137],.002,'#d5a970')}
mat('lead');for(let z of [6.65,8.4,10.2,11.94]){rod([s*1.026,.86,z-.035],[s*1.026,.86,z+.035],.058,bronze);if(z<7||z>11)rod([s*1.026,.86,z],[s*1.225,.86,z],.049,bronze)}
mat('lead');B(s*2.32,1.52,12.36,.107,3,.14,A);for(let y of [.35,1.5,2.65])B(s*2.32,y,12.36,.15,.075,.2,M)
}
mat('oldBrick');B(0,3.42,12.05,5.46,.4,.52,R);for(let j=-14;j<=14;j++){let x=j*.089,y=1.75+Math.sqrt(1.54**2-x*x);B(x,(y+3.24)/2,12.05,.09,3.24-y,.52,R,0)}g.color(R).tri([-2.73,3.58,12.31],[2.73,3.58,12.31],[0,5.43,12.31]);mat();for(let s of [-1,1]){slat(s*1.42,4.47,12.18,-s*.596,3.48,.23,.78,S);mat('lead');slat(s*1.43,4.61,9.56,-s*.596,3.57,.135,6.22,M);mat();B(s*2.45,3.45,12.22,.74,.28,.71,S)}
for(let i=-7;i<=7;i++){let a=i*.145;slat(1.54*Math.sin(a),1.75+1.54*Math.cos(a),12.37,-a,.215,i?.39:.47,.31,i?S:'#c3b49b')}

mat();g.color(S).torus([0,4.21,12.34],[0,0,1],.486,.08,24);g.color(M).cylinder([0,4.21,12.3],[0,4.21,12.38],.436,.436,32);g.save().emissive('#ff572a',.56);B(0,4.21,12.4,.17,.66,.08,'#b73823');B(0,4.21,12.4,.65,.175,.081,'#b73823');g.restore()
mat();for(let j=0;j<13;j++)for(let i=-1;i<=1;i++)B(i*.765,.032,6.96+j*.479,.758,.034,.472,r()<.5?'#736c59':'#827d71',.004)
for(let j=0;j<4;j++)for(let i=-3;i<=3;i++)B(i*.54,.026,13.25+j*.49,.532,.052,.48,r()<.5?'#746855':'#877b64')
mat('lead');B(0,.061,12.92,2.64,.035,.18,M);for(let i=-30;i<=30;i++)B(i*.043,.082,12.92,.02,.016,.17,A,0)

for(let s of [-1,1]){
mat('lead');B(s*2.89,3.51,9.63,.16,.13,5.57,A);g.tube([[s*2.89,3.54,12.31],[s*2.89,3.28,12.42],[s*2.32,3.08,12.42],[s*2.32,2.82,12.4]],.062,9)
g.surface(null).metalness(0).roughness(.78)
for(let j=0;j<50;j++){let a=s*(3+r()*23),z=10.36+r()*.065,h=.36+1.54*r()**2;let pts=[];for(let k=0;k<9;k++){let x=a+Math.sin(j+k*.45)*.21,y=k*h/8;pts.push([x,y,z]);for(let t of [-1,1]){let u=x+t*(.12+r()*.14),v=y+r()*.19;g.color('#3c3625').cylinder([x,y,z],[u,v,z+.09],.008,.003,5);for(let n=0;n<4;n++){let b=r()*6.28;g.color(.23+r()*.14,.052,103).quad([u,v,z+.09],[u+.07*Math.cos(b-.78),v+.07*Math.sin(b-.78),z+.13],[u+.13*Math.cos(b),v+.13*Math.sin(b),z+.1+r()*.1],[u+.07*Math.cos(b+.78),v+.07*Math.sin(b+.78),z+.13])}}}g.color('#463225').tube(pts,.014,5)}
}
})}

;$run.rule=2;$module("infirmary.js",$m,{"game":true});
