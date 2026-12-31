import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./gallowswheel.js";$run.rule=3;
import {build,material} from "./mesh/mesh.js"
import {beam,rnd,surfaces as stock} from "./stuff.js"
export {attributes} from "./mesh/mesh.js"
export const schema={part:'u8',slot:'u8'}
export const bounds=46
export const pointerEvents='none'
export const surfaces={starIron:'cdn/texture-iron.png.pbr.json',starWood:stock.beamwood}
export const shader=material(surfaces,{},0,{recolor:['starIron','starWood'],vertex:`
 let kind=gallowswheel_part(k);
 if(kind>0.){
 let slot=gallowswheel_slot(k);
 let a=camera.time*.078539816+slot*.314159265;
 let swing=.059*sin(camera.time*1.74533+slot*8.)+.022*cos(a*4.);
 let t=select(a,swing,kind>1.);
 let r=mat2x2f(cos(t),sin(t),-sin(t),cos(t));
 let vpos=r*c.local.yz+select(vec2f(0.),17.62*vec2f(cos(a),sin(a)),kind>1.);
 c.at=toWorld(vec3f(c.local.x,vpos),k);
 c.normal=vec3f(c.normal.x,r*c.normal.yz);
 }`,fragment:`
 if(s.metalness>.15){
 let p=c.local.zy+vec2f(.79,.34)*c.local.x;
 let chip=smoothstep(.56,.72,bellNoise(p*3.)*.6+bellNoise(p*23.)*.4);
 s.color=mix(s.color,vec3f(.106,.031,.009),chip);
 s.roughness+=chip*.42;
 s.emissive+=s.color*.085;
 }
 if(s.emissive.r>1.){s.emissive*=.94+.06*sin(camera.time*21.+c.local.z*3.);}
`})
const PI=Math.PI,D=PI/10,red='#a64030',jade='#398080',bone='#edd2a2',gold='#dc9949',black='#343235'
export function mesh(m,lod,o){build(m,g=>{
 const {part,slot}=o.gallowswheel
 function coat(c,wood=false){g.emissive(null);g.surface(wood?'starWood':'starIron',1.7);g.color(c);g.metalness(wood?.03:.44);g.roughness(.29)}
 const box=(x,y,z,w,h,d,b=0)=>g.box([x-w/2,y-h/2,z-d/2],[x+w/2,y+h/2,z+d/2],b)
 const rod=(a,b,w)=>beam(g,a,b,w,w,0)
 function bulb(p,r=.105,on=true,c='#ffb358'){g.surface(null);g.metalness(.04);g.roughness(.22);g.color(on?bone:black);g.emissive(on?c:null,on?12:0);if(part===0&&p[1]<4){g.sphere(p,r,7);return}const [x,y,z]=p;let u=[x-r,y,z],v=[x+r,y,z],e=[[x,y-r,z],[x,y,z+r],[x,y+r,z],[x,y,z-r]];for(let j=0;j<4;j++){g.tri(u,e[j],e[(j+1)%4]);g.tri(v,e[(j+1)%4],e[j])}}
 const P=(x,r,i)=>[x,r*Math.cos(i*D),r*Math.sin(i*D)]
 const shaft=(x,y,z,w,r,n=16)=>g.cylinder([x-w/2,y,z],[x+w/2,y,z],r,r,n)
 if(part===1){
 for(let i=0;i<20;i++){
 coat(black);shaft(0,...P(0,17.62,i).slice(1),4.45,.12,8)
 for(let s of [-1,1]){
 let x=2*s
 coat(red);rod(P(x,17.62,i),P(x,17.62,i+1),.29)
 coat(bone);rod(P(x,16.35,i),P(x,16.35,i+1),.16)
 coat(jade);rod(P(x,1,i),P(x,17.62,i),.18)
 for(let j of [-1,1]){coat(gold);rod(P(x,1,i+j*2),P(x,16.35,i),.062);coat(red);rod(P(x,10,i),P(x,16.35,i+j*.5),.102)}
 for(let j=0;j<6;j++){coat(bone);rod(P(x,j%2?16.25:17.46,i+j/6),P(x,j%2?17.46:16.25,i+(j+1)/6),.08)}
 coat(gold);shaft(x,...P(x,17.62,i).slice(1),.49,.37,10)
 for(let j=0;j<8;j++)bulb(P(2.21*s,17.62-.21*Math.sin(PI*j/8),i+j/8),.143,i!==6&&rnd(i*73+j+1)>.12)
 if(i%2===0&&s<0)for(let j=0;j<11;j++)bulb(P(-2.11,5+j,i),.11,rnd(i*12+j)>.18,'#ff5520')
 }
 }
 return}
 if(part===2){
 let c=[jade,red,'#825338',red][slot%4];coat(c)
 g.lathe([[0,-2.66],[.72,-2.66],[1.06,-2.35],[1.12,-1.62],[1,-1.62],[.93,-2.33],[0,-2.33]],12)
 coat(bone);g.lathe([[1.08,-2.24],[1.11,-2.06]],12);g.lathe([[1.15,-1.7],[1.15,-1.59],[1,-1.59]],12)
 coat(black);for(let s of [-1,1]){box(s*.69,-2.04,0,.44,.13,1.28);for(let j of [-1,1])rod([s*1.09,0,0],[s*.88,-1.88,.56*j],.074)}
 coat(c);g.lathe([[1.25,-.66],[1.25,-.46],[.62,-.21],[.13,-.09],[0,-.09]],12)
 coat(gold);g.lathe([[1.27,-.69],[1.27,-.59]],12)
 for(let i=0;i<12;i++){let a=i*PI/6;bulb([1.25*Math.sin(a),-.65,1.25*Math.cos(a)],.078,slot%7!==2&&rnd(i+slot*20)>.15)}
 return}
 
 coat(black);shaft(0,21.24,0,7.1,.51,24)
 for(let s of [-1,1]){
 for(let j of [-1,1]){
 const A=(u,d)=>[s*(4.2-1.36*u),.42+20.82*u,j*9.3*(1-u)+d]
 coat(black);box(s*4.2,.36,j*9.3,2,.88,3,.08)
 for(let d of [-.53,.53]){coat(red);rod(A(0,d),A(1,d),.38);coat(gold);rod(A(0,d).map((q,k)=>k?q:q+s*.2),A(1,d).map((q,k)=>k?q:q+s*.2),.065)}
 for(let i=0;i<17;i++){coat(jade);rod(A(i/17,i%2?.55:-.55),A((i+1)/17,i%2?-.55:.55),.25);let p=A(i/17,.53*j);p[0]+=s*.25;bulb(p,.115,rnd(i+32*j)>.18)}
 }
 coat(red);shaft(s*2.9,21.24,0,1,1.72,24)
 }
 g.save();g.translate(0,21.24,0)
 
 for(let j=0;j<16;j++){
 let a=j*1.25,r=j%2?3.4:5.1
 for(let d of [-1,1]){let u=P(-3.58,1.68,a+d*.63),v=P(-3.58,r,a);coat(d===1?red:gold);g.tri(u,v,[-3.6,0,0]);rod(u,v,.082);for(let k=0;k<5;k++)bulb(u.map((x,l)=>x+(v[l]-x)*k/5),.114,true,j%2?'#fa481b':'#ffd581')}
 }
 coat(jade);shaft(-3.75,0,0,.32,1.68,32);coat(gold);shaft(-4,0,0,.22,1.25,32)
 for(let i=0;i<24;i++)bulb(P(-3.94,1.49,i*20/24),.122)
 g.restore()
 
 coat(black);box(0,.27,0,9,.58,12)
 for(let i=0;i<31;i++){coat(i%4? '#715442':'#59493f',true);box(-.3,.637,i*.39-5.85,9.6,.17,.379,.012)}
 for(let i=0;i<4;i++){coat(red,true);box(-5.3-.38*i,.54-.151*i,0,.39,.26,4.4,.018)}
 for(let s of [-1,1]){coat(jade);for(let j=0;j<6;j++)box(-5,1.25,s*(2.18+j*.73),.072,1.14,.072);for(let y of [1.2,1.79])box(-5,y,s*4,.096,.087,3.8);bulb([-5,1.89,s*2.18],.158)}
 
 g.save();g.translate(-6,0,9.3);coat(black);box(0,.15,0,2.72,.32,3.02,.03)
 for(let i=0;i<20;i++){coat(i%3?jade:'#305956',true);box(-1.22,.8,i*.143-1.36,.11,1.17,.136,.008)}
 coat(red,true);box(1.20,1.55,0,.116,2.91,2.71);for(let s of [-1,1]){box(0,.81,s*1.393,2.34,1.25,.117);for(let u of [-1,1]){coat(bone,true);box(u*1.22,1.63,s*1.39,.15,2.94,.15,.012)}}
 coat(black,true);box(-1.28,1.39,0,.59,.1,3,.013);box(0,2.97,0,3.22,.22,3.51,.04)
 coat(gold);for(let i=-6;i<=6;i++)if(i!==1)rod([-1.23,1.4,.2*i],[-1.23,2.84,.2*i+(i===0?.21:0)],.037)
 coat(red,true);rod([-1.32,1.5,-1.31],[-1.32,2.12,.85],.17);rod([-1.34,1.42,1.23],[-1.34,1.83,.38],.21)
 coat(gold);box(-1.316,.48,0,.032,.07,2.74);box(-1.316,1.24,0,.032,.06,2.74);for(let i=0;i<17;i++){let z=i*.2-1.6;coat(i%2?red:bone,true);box(-1.54,2.8,z,.079,.39+rnd(i)*.29,.195);bulb([-1.64,2.98,z],.068,i%7!==2)}
 coat(jade);g.lathe([[1.7,3.07],[.32,3.9],[0,4]],8);coat(gold);box(0,2.62,0,.05,.55,.05);bulb([0,2.28,0],.147);g.restore()
 for(let i=0;i<13;i++){coat(i%2?red:'#674631',true);g.save();g.translate(-6.48+rnd(i),.09+i*.013,4+rnd(27+i)*3);g.rotate(.03,i*4,.04);box(0,0,0,.15,.047,.67+rnd(71+i));g.restore()}
})}

;$run.rule=2;$module("gallowswheel.js",$m,{"game":true});
