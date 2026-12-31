import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./stillhall.js";$run.rule=3;import {material as scenePaint} from "./mesh/mesh.js"
import {material,build} from "./stoneBudget.js"
import {surfaces,textures,palette,kit,ink,paper,rust,brass,sid,blocks} from "./stillart.js"
export {surfaces,textures}
export {attributes} from "./mesh/mesh.js"
export const schema='u8'
export const shader=scenePaint(surfaces,textures,0,{...palette,fragment:`
let q=c.at;
let stD=distance(camera.at,q);
let stN=sin(27.*q.z+sin(q.y*2.))+sin(52.*q.z+sin(q.y*3.))+sin(131.*q.z+q.y);
let stW=sin(11.*q.z+2.1*q.y)+sin(9.3*q.z-1.28*q.y)+sin(3.87*q.z+q.y*6.);
if(abs(q.z-3.)>5.56 && s.emissive.b>0.02){
 let veil=clamp(.37+.057*stN+.063*stW,.08,.59)*smoothstep(1.23,3.91,q.y);
 s.emissive*=vec3f(.6,.84,1.)*veil;
 s.color*=.23;
}
let stHaze=smoothstep(3.,19.,stD);s.emissive+=vec3f(.008,.021,.029)*stHaze;
`})
export function mesh(m,l,t){build(m,g=>{
 const {box:B,pipe:R,sign}=kit(g),i=t.stillhall,s=sid(i);let seed=909+i;const r=()=> (seed=seed*16807%2147483647)/2147483647
 const metal=(n=.6)=>g.surface('stIron',.76).roughness(.39).metalness(n), stone=()=>g.surface('stStone',2).metalness(0), plain=()=>g.surface(null).metalness(.1).roughness(.42)
 function glow(x,y,z,w,h,d,c,p){g.save().surface(null).metalness(0).emissive(c,p);B(x,y,z,w,h,d,c);g.restore()}
 function bust(x,y,z,a){g.save().translate(x,y,z).rotate(0,a,.1);g.surface('stCast',.48).metalness(0);g.color('#d2c4a6').lathe([[.15,0],[.26,.036],[.27,.1],[.1,.19],[.072,.28],[.076,.31],[.113,.37],[.128,.53],[.096,.6],[.044,.63],[0,.64]],12);g.color(ink).sphere([0,.47,.12],[.067,.017,.016],8);g.restore()}
 stone();B(0,.01,0,12,.025,14,ink,0);for(let a=-8;a<8;a++)for(let b=-10;b<10;b++){let edge=a===-7||a===6||a===-8||a===7;B(.75*a+.375,.027,b*.7+.35,.742,.026,.693,edge?'#24474a':r()<.2?'#655f56':(a+b)%2?'#77776a':'#717268',.004)}
 g.surface('stCast',3);B(0,4.84,0,12,.2,14,'#2d4044',0)
 for(let f of [-1,1]){
 g.surface('stCast',2.6).metalness(0);B(f*6,2.4,0,.25,4.8,14,'#958b72');B(f*3.61,2.36,-7,4.83,4.72,.25,'#8b826e');B(f*3.61,.87,-6.85,4.83,1.74,.11,'#305054');B(f*3.6,1.76,-6.8,4.8,.084,.12,'#1b3034');
 metal();B(f*1.29,1.6,-6.82,.22,3.2,.35,ink,.03);B(f*1.29,1.52,-6.62,.055,3,.04,brass);for(let j=0;j<9;j++)B(f*1.29,.28+j*.31,-6.585,.08,.055,.03,rust)
 for(let z of [-6.65,-2.6,2.6,6.68]){B(5.73*f,2.32,z,.47,4.64,.29,ink);B(f*5.52,2.34,z,.06,4.65,.42,'#71594a');B(f*4.68,4.18,z,2,.48,.29,ink)}
 for(let z of [-4.63,0,4.63]){
 B(5.77*f,2.4,z,.24,3.94,3.58,ink);glow(5.62*f,2.87,z,.064,2.47,3.36,'#77c7ef',.29)
 for(let j=-3;j<=3;j++)B(5.55*f,2.86,z+j*.46,.11,2.51,.043,ink);for(let j of [1.72,2.44,3.65,4.13])B(5.54*f,j,z,.13,.064,3.5,ink)
 for(let j=0;j<5;j++){let q=z+1.3-j*.65;B(5.65*f,.81,q,.55,1.6,.64,'#273b3c');for(let y of [.32,.82,1.32]){B(5.34*f,y,q,.061,.47,.6,'#465b54',.02);B(5.28*f,y,q,.08,.069,.21,brass)}}
 for(let j=-1;j<2;j++)if(r()<.8)bust(5.55*f,1.6,z+j*.83,-f*1.2+r())
 }
 for(let j=0;j<3;j++)R([f*(2.65+j*.26),4.23,-7],[f*(2.65+j*.26),4.23,7],.09,j===0?rust:ink)
 for(let z of [-5.7,-1,3.1]){B(f*4.68,3.45,z,.11,.1,3,ink);for(let j of [-1,0,1]){let u=z+j*.88,y=2.38+r()*.56;R([4.68*f,3.45,u],[4.68*f,y,u],.019,brass);g.save().translate(f*4.68,y,u).rotate(.13*r(),r()*2,r()*.46-.23);g.color('#5c422a').torus([0,0,0],[0,0,1],.081,.015,10);g.surface('stCast',.75).metalness(0).color('#a8967f').lathe([[.14,-.92],[.19,-.86],[.143,-.56],[.217,-.32],[.246,-.24],[.098,-.18],[.062,-.076]],12);g.restore()}}
 }
 g.surface('stCast',2).metalness(0);B(0,3.92,-7,2.6,1.65,.25,'#97876a');if(!i){for(let a of [-1,1])B(a*3.37,2.4,7,5.26,4.8,.2,'#63645b');B(0,3.64,7,1.49,2.32,.2,'#63645b')}
 metal();B(0,3.16,-6.77,3,.19,.4,ink);B(0,3.64,-6.74,2.75,.83,.18,ink);sign(0,3.64,-6.628,2.61,i);
 for(let z of [-5,1.95]){B(0,4.42,z,11.4,.24,.24,ink);for(let x of [-.88,.88])R([x,3.81,z],[x,4.45,z],.021,ink);B(0,3.81,z,2.4,.12,.37,ink);glow(0,3.72,z,2.19,.065,.19,'#bde8df',2.1)}
 
 if(i===2){B(0,.022,-7,2.52,.044,.21,brass);for(let x of [-1.3,1.3])glow(x,1.55,-6.59,.03,2.85,.024,'#ffe598',2.2)}
 for(let [x,z,w,d] of blocks[i]){metal();B(x,.49,z,w-.1,.86,d-.1,'#37504e',.05);B(x,.98,z,w,.13,d,ink,.034);for(let f of [-1,1])for(let y of [.3,.69]){B(x,y,z+f*d*.5,w-.18,.32,.055,'#55706b');B(x,y,z+f*(d*.5+.06),.32,.039,.065,brass)}for(let j=0;j<Math.floor(w/.56);j++)bust(x-w*.5+.32+j*.56,1.04,z+r()*.34-.17,r()*3-1.5)}
 plain();for(let j=0;j<52;j++){g.save().translate(r()*9-4.5,.043+r()*.002,r()*12-6).rotate(0,r()*5,0);B(0,0,0,.19,.002,.25,r()<.5?'#908574':'#aea484',0);for(let k=0;k<6;k++)B(-.017,.0016,.06-k*.017,.12,.001,.006,ink,0);g.restore()}
 
 metal();R([0,.035,-6.35],[s*3.72,.035,-6.35],.036,brass);R([s*3.72,.035,-6.35],[s*3.72,.035,-5.29],.036,brass)
 for(let y of [2.11,2.3]){R([3.72*s,y,-6.78],[3.72*s,y,-5.41],.054,rust);R([3.72*s,y,-5.41],[3.72*s,.3,-5.41],.064,rust)}
 let x=s*3.72;B(x,1.09,-5.31,1,2.18,.58,ink,.061);B(x,1.13,-5,.91,1.98,.083,'#bf6628',.039);B(x,1.35,-4.94,.72,.83,.08,ink);sign(x,1.92,-4.943,.78,3);for(let j=0;j<6;j++)B(x,.3+j*.085,-4.94,.58,.03,.066,ink);for(let f of [-1,1])B(x+f*.32,2.37,-5.3,.034,.63,.05,ink);B(x,2.69,-5.3,.77,.055,.31,ink)
})}

;$run.rule=2;$module("stillhall.js",$m,{"game":true});
