import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./spinecar.js";$run.rule=3;
import {build,material} from "./mesh/mesh.js"
import {beam,rnd,surfaces as stock} from "./stuff.js"
export {attributes} from "./mesh/mesh.js"
export const schema='bool',pointerEvents='none'
const bone='#ffe5ad',wine='#aa362e',ink='#252129',sea='#316364',gold='#de9c49'
const knots=[[-34,5,0],[-46,6,1],[-49,11,18],[-39,18,36],[-16,9,43],[9,5,29],[26,12,9],[43,24,-11],[44,25,-32],[28,16,-43],[8,8,-31],[-8,6,-8],[-23,14,14],[-9,21,27],[16,25,36],[39,17,40],[47,7,23],[30,5,5],[14,15,-10],[-3,34,-18],[-22,25,-35],[-37,17,-38],[-34,10,-20],[-15,9,-17],[-5,16,3],[-17,10,2]]

const N=knots.length
function curve(t){let i=Math.floor(t),u=t-i,p=j=>knots[(i+j+N)%N];return p(0).map((b,k)=>{let a=p(-1)[k],c=p(1)[k],d=p(2)[k];return b+.5*u*((c-a)+u*((2*a-5*b+4*c-d)+u*(3*(b-c)+d-a)))})}
let path=[curve(0)],lengths=[0],len=0
for(let i=1;i<=N*40;i++){let p=curve(i/40);len+=Math.hypot(...p.map((x,k)=>x-path[i-1][k]));path.push(p);lengths.push(len)}
export const circuit=len
export function sample(d){d=(d%len+len)%len;let a=0,b=path.length-1;while(b>a+1){let i=(a+b)>>1;if(lengths[i]<d)a=i;else b=i}return path[a].map((x,k)=>x+(path[b][k]-x)*(d-lengths[a])/(lengths[b]-lengths[a]))}
const board=new OffscreenCanvas(512,128),ctx=board.getContext('2d')
ctx.fillStyle='#711d1b';ctx.fillRect(0,0,512,128);ctx.strokeStyle='#e8a249';ctx.lineWidth=4;ctx.strokeRect(6,6,500,116);ctx.textAlign='center';ctx.fillStyle=bone;ctx.font='bold 74px Georgia,serif';ctx.fillText('THE SPINE',256,77,456);ctx.font='bold 24px Georgia,serif';ctx.fillText('ONE WAY  •  SIX FEET UNDER',256,108);for(let i=0;i<800;i++){ctx.fillStyle='#260e0b66';ctx.fillRect(rnd(i)*512,rnd(998+i)*128,1+rnd(i+2)*5,1+rnd(i+3)*2)}
export const surfaces={spOak:stock.beamwood},textures={spBoard:{source:board}}
export const shader=material(surfaces,textures,0,{recolor:['spOak'],fragment:`
 if(s.emissive.r>1.){s.emissive*=.72+.28*sin(camera.time*13.+dot(c.local,vec3f(.3,.32,.2)));}
 else {let dirt=bellNoise(c.local.zy*vec2f(4.,.75)+c.local.x*.96);s.color*=.57+.55*dirt;s.emissive+=s.color*select(.235,1.25,c.local.y>19.9&&c.local.x< -37.);}
`})
export function mesh(m){build(m,g=>{
 const paint=(c,wood=true)=>{g.color(c);g.emissive(null);g.surface(wood?'spOak':null,2.5);g.roughness(.54);g.metalness(0)}
 const bar=(a,b,w)=>beam(g,a,b,w,w,0)
 function pearl([x,y,z],r,c='#ffbe62'){paint(bone,false);g.emissive(c,22);let A=[x-r,y-r,z-r],B=[x+r,y-r,z+r],C=[x-r,y+r,z+r],D=[x+r,y+r,z-r];g.tri(A,B,C);g.tri(B,C,D);g.tri(C,D,A);g.tri(D,A,B)}
 const count=176
 function frame(i){let d=i*len/count,[x,y,z]=sample(d),a=sample(d-.6),b=sample(d+.6),t=Math.atan2(b[0]-a[0],b[2]-a[2]);return (r,h=0,l=0)=>[x+r*Math.cos(t)+l*Math.sin(t),y+h,z-r*Math.sin(t)+l*Math.cos(t)]}
 for(let i=0;i<count;i++){
 let P=frame(i),Q=frame(i+1),H=P(0)[1];
 for(let s of [-1,1]){
 const rail=p=>[p(s*.91,.07),p(s*1.23,.07),p(s*1.05,-.43)]
 let a=rail(P),b=rail(Q);for(let k=0;k<3;k++){paint(k?wine:gold,k>0);g.quad(a[k],b[k],b[(k+1)%3],a[(k+1)%3])}
 if(rnd(211+i+s)>.07)pearl(P(s*1.23,.13),.114,s<0?'#ff4b26':'#ffc160')
 }
 for(let h of [0,.5]){let F=h?frame(i+h):P;paint(i%5? '#976142':sea);g.quad(F(-1.46,-.18,-.18),F(1.46,-.18,-.18),F(1.46,-.18,.18),F(-1.46,-.18,.18));g.quad(F(-1.46,-.18,.18),F(1.46,-.18,.18),F(1.46,-.39,.18),F(-1.46,-.39,.18))}
 if(i%4===0){
 
 let clash=false
 for(let n=0;n<count;n++){
 let [x,y,z]=sample(n*len/count),[u,v,w]=P(0)
 if(v-y>2 && Math.hypot(x-u,z-w)<5.6){clash=true;break}
 }
 if(clash)continue
 paint(sea);bar(P(-1.7,-.53),P(1.7,-.53),.42)
 let j=i/4%2?1:-1
 for(let s of [-1,1]){paint(i%12? '#905e43':wine);bar(P(s*1.15,-.5),P(s*(1.5+H*.07),-H-.2),.37);if(H>10){paint('#be9161');bar(P(s*1.18,-1),P(-s*1.6,3.7-H),.22)}}
 if(H>12 && i%8===0){let R=frame(i+4);paint(sea);bar(P(j*1.22,-1),R(j*1.57,4-R(0)[1]),.29);bar(P(-1.6,4-H),P(1.6,4-H),.25)}
 }
 }
 
 g.save();g.translate(-34,0,0);g.rotate(0,-Math.PI/2,0)
 function oval(c,x,y,z,w,h,d,n=10){paint(c);g.sphere([x,y,z],[w,h,d],n)}
 const box=(x,y,z,w,h,d)=>g.box([x-w/2,y-h/2,z-d/2],[x+w/2,y+h/2,z+d/2],0)
 oval(bone,0,14.2,0,8,6.1,4.3,16)
 for(let s of [-1,1]){
 paint(wine);box(s*6.75,4,0,3.5,8,5.4);paint(sea);box(s*6.75,.55,0,4,1.2,6);paint(gold);box(s*6.75,1.2,0,3.9,.22,5.9)
 oval(bone,s*6.2,9,.45,2.9,3.9,3.1)
 oval(ink,s*3.63,14.2,3.25,2.56,2.32,1.26,12)
 oval('#ca2816',s*3.63,14.1,4.34,.91,1,.55)
 pearl([s*3.63,14.1,4.92],.38,'#ff2608')
 paint(ink);g.tri([s*.13,13.3,4.48],[s*1.09,11.22,4.38],[s*.14,11.36,4.38]);
 paint(wine);bar([s*1.4,15.65,4.17],[s*6.24,17.32,2.72],.43)
 for(let i=0;i<4;i++){let x=s*(.62+i*1.17);paint(i===3?gold:bone);g.cylinder([x,10.6,2.34],[x*.96,8.26-i*i*.24,2.37],.89,i===3?.098:.49,6)}
 for(let j=0;j<10;j++)pearl([s*6.7,1.6+.53*j,2.77],.132)
 }
 oval(wine,0,10.1,2.33,6,.65,1.26)
 for(let i=-10;i<=10;i++)pearl([.53*i,10.1,3.65-.008*i*i],.098)
 g.translate(0,18,0);g.rotate(0,0,-.073);paint(ink);g.cylinder([0,0,0],[0,.53,0],9,9,18);g.cylinder([0,.5,0],[0,6,0],5.3,6.22,16);paint(wine);g.cylinder([0,.55,0],[0,2.18,0],5.49,5.77,16)
 g.translate(0,0,2.85);paint(gold);box(0,3.3,6.26,14.6,3.8,.34);paint('#ffffff',false);g.texture('spBoard');g.quad([-7,5.05,6.46,0,0],[7,5.05,6.46,1,0],[7,1.55,6.46,1,1],[-7,1.55,6.46,0,1]);g.texture(null)
 for(let i=-12;i<=12;i++)for(let y of [1.39,5.21])pearl([i*.59,y,6.56],.12)
 g.restore()
})}

;$run.rule=2;$module("spinecar.js",$m,{"game":true});
