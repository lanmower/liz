import{module as $module,time}from"../../spawn/core/world.mjs";import{mainCamera}from"../../spawn/draw/gpu.mjs";import{run as $run}from"../../spawn/core/run.mjs";import*as $m from"./chaosleague.js";$run.rule=3;import {build} from "./mesh/mesh.js"
import {material} from "./oddweather.js"
import {sound} from "./sound/sound.js"
export {attributes} from "./mesh/mesh.js"
export const schema='u8'
export const surfaces={leagueCanvas:'cdn/texture-canvas.png.pbr.json',leagueStone:'cdn/texture-stone.png.pbr.json'}
export const shader=material(surfaces)
const {sin,cos,PI,abs}=Math
export function kit(g){return [(c,p=.14,r=.32,m=0)=>g.color(c).surface(null).roughness(r).metalness(m).emissive(c,p),(x,y,z,w,h,d,b=0)=>g.box([x-w/2,y-h/2,z-d/2],[x+w/2,y+h/2,z+d/2],b),(a,b,r,n=6)=>g.cylinder(a,b,r,r,n)]}
export function mesh(m,l,t){build(m,g=>{
 let [c,b,r]=kit(g),k=t.chaosleague
 if(!k){
 c('#256598',.1,.14).surface('leagueStone',3); b(0,-.014,0,20,.05,32)
 function stripe(x,z,w,d){b(x,.024,z,w,.01,d)}
 function arc(y,z,rad,a=PI){g.parametric((u,v)=>[(rad+v*.09)*sin(2*a*(u-.5)),y,z+(rad+v*.09)*cos(2*a*(u-.5))],40,1)}
 c('#fffdea',.46);arc(.033,0,1.83);stripe(0,0,15,.09)
 for(let s of [-1,1]){g.save().rotate(0,s<0?PI:0,0)
 c('#ef4427',.28,.17);b(0,.018,-11.1,4.9,.009,5.8)
 c('#fffef5',.52);stripe(0,-14,15,.09);stripe(7.5,-7,.09,14);stripe(-7.5,-7,.09,14);stripe(0,-8.2,5,.09);arc(.036,-8.2,1.8);arc(.035,-12.4,6.7,1.8)
 for(let x of [-2.45,2.45])stripe(x,-11.1,.09,5.8)
 c('#889ca9',.13,.21,.7);r([0,0,-15],[0,3.45,-15],.11);r([0,2,-15],[0,3.45,-12.95],.1)
 c('#fbfffb',.56);b(0,3.49,-13,1.82,1.1,.09,.03)
 c('#ff2514',.85);for(let x of [-.3,.3])b(x,3.29,-12.94,.038,.46,.03);for(let y of [3.06,3.52])b(0,y,-12.94,.63,.04,.03)
 b(0,3.05,-12.84,.12,.05,.22);g.torus([0,3.05,-12.48],[0,1,0],.24,.024,16)
 c('#fffaf3',.7);for(let i=0;i<8;i++){let a=i*PI/4;for(let j of [-.68,.68])r([.24*sin(a),3.05,-12.48+.24*cos(a)],[.145*sin(a+j),2.65,-12.48+.145*cos(a+j)],.006,3)}
 g.restore()}
 }else if(k===1){
 const bone='#ffeacf'; c(bone,.29)
 for(let s of [-1,1]){let knee=[s*.19,.51,-.17],hip=[s*.11,.94,0];r(hip,knee,.034);g.sphere(knee,.055,7);r(knee,[s*.24,.1,.02],.028);r(knee,[s*.28,.09,.01],.014);g.sphere(hip,[.08,.105,.06],7);c('#ff3415',.62);b(s*.24,.089,-.064,.137,.117,.3,.042);c(bone,.29)}
 r([-.13,.93,0],[.13,.93,0],.044);r([0,.93,0],[0,1.65,-.09],.036)
 for(let i=0;i<7;i++){let w=.193-.004*(i-3)**2;g.tube(Array.from({length:11},(_,j)=>[w*sin(j*PI/5),1.23+i*.041+.028*cos(j*PI/5),-.115+.104*cos(j*PI/5)]),.014,4)}
 r([0,1.21,-.21],[0,1.48,-.21],.019);r([-.22,1.48,-.1],[.22,1.48,-.1],.031);r([-.21,1.48,-.1],[-.38,1.23,-.12],.03);r([-.38,1.23,-.12],[-.19,1,-.11],.025);r([.21,1.48,-.1],[.39,1.24,-.1],.03)
 g.sphere([0,1.739,-.153],[.128,.145,.14],12);b(0,1.627,-.218,.157,.097,.117,.027);c('#241421');for(let s of [-1,1])g.sphere([s*.053,1.725,-.275],[.041,.047,.024],8);b(0,1.619,-.283,.14,.025,.016);b(0,1.67,-.286,.026,.04,.03);c(bone,.6);for(let i=-3;i<=3;i++)b(.019*i,1.625,-.294,.016,.017,.01);c('#ff3220',1);r([0,1.787,-.155],[0,1.827,-.155],.132,14)
 }else if(k===2){c('#ffedd9',.57);r([0,0,0],[.05,-.076,-.32],.025);for(let i=-2;i<=2;i++)r([.05,-.076,-.32],[.05+i*.034,-.144,-.443+.012*i*i],.009,4)}else{c('#ff6317',.89);g.sphere([0,0,0],.123,14);c('#371c18');for(let i=0;i<3;i++)g.torus([0,0,0],[+(i===0),+(i===1),+(i===2)],.123,.004,14)}
})}
let beat=-1
export function step(t){const $r=$run.rule,$t=$run.thing;try{let k=t.chaosleague;if(!k)return
 let u=time.now*1.55,f=u%1,h=4*f*(1-f)
 if(k===2)t.rotation.x=-.67+h*.61
 if(k===3){t.at.y=.22+.93*h;t.rotation.y=(u*3)%(2*PI);if(Math.floor(u)!==beat){beat=Math.floor(u);$run.rule=2;if(mainCamera?.at&&Math.hypot(mainCamera.at.x+93,mainCamera.at.z-88)<15)sound('cdn/sfx-single-basketball-bounce-on-hard-concrete.mp3',[1,-92.56,.2,87.5],{gain:.62});$run.rule=$r;}}
}finally{$run.rule=$r;$run.thing=$t}}

;$run.rule=2;$module("chaosleague.js",$m,{"step":"each","game":true});
