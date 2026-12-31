import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./lunair.js";$run.rule=3;
import {build} from "./mesh/mesh.js"
import {material} from "./oddweather.js"
export {attributes} from "./mesh/mesh.js"
export const schema='u8',bounds=94,pointerEvents='none'
const white='#f5faff',iron='#303745',silver='#9baabd',red='#ec1533',navy='#182780',gold='#ffae20',mint='#43ffee',pink='#ff278d',black='#100e1a',cream='#fff0b9',pi=Math.PI
export const surfaces={luMetal:'cdn/texture-iron.png.pbr.json',luWood:'cdn/texture-oak.png.pbr.json'}
function print(i){let c=new OffscreenCanvas(768,128),p=c.getContext('2d');p.fillStyle=[white,cream,black][i];p.fillRect(0,0,768,128);p.font=i===0?'italic 900 111px sans-serif':'bold 92px Georgia';p.textAlign='center';p.fillStyle=[navy,red,cream][i];p.fillText(['✈  AERO LUNA','DRINK   MORE   MILK','666   NOT IN SERVICE'][i],384,96,728);return c}
export const textures={luSigns:{source:[0,1,2].map(print)}}
export const shader=material(surfaces,textures,0,{recolor:['luMetal','luWood'],vertex:`
let mode=lunair(k);let t=camera.time;
if(mode==4. && c.local.y<.6){let a=t*2.7;let r=mat2x2f(cos(a),-sin(a),sin(a),cos(a));let p=r*c.local.xz;let n=r*c.normal.xz;c.at=toWorld(vec3f(p.x,c.local.y,p.y),k);c.normal=vec3f(n.x,c.normal.y,n.y);}
if(mode==3.){let jerk=smoothstep(.87,.99,sin(t*1.8));c.at+=vec3f(jerk*.105*cos(t*47.),.21*sin(t*2.)+jerk*.19*sin(t*44.),0.);}
`,fragment:`
let p=c.local;let grime=bellNoise(vec2f(p.x+p.z*.77,p.y*.19-p.x*.12)*13.);s.color*=.69+.39*grime;s.roughness+=.11*grime;
let mode=lunair(c.thing);if((mode==0. && abs(p.x)>19.8)||mode==3.){s.emissive*=select(.025,1.,sin(camera.time*6.4)> .57);}
s.emissive+=s.color*(.23+.17*max(0.,c.normal.y)+.12*abs(c.normal.x));
`})
export function mesh(m,l,t){build(m,g=>{
const sides=[-1,1],type=t.lunair
function paint(c,e=0){return g.color(c).emissive(c,e)}
function box(c,x,y,z,w,h,d,b=0,e=0){paint(c,e).box([x-w/2,y-h/2,z-d/2],[x+w/2,y+h/2,z+d/2],b)}
function rod(c,a,b,r,h=r,n=10,e=0){paint(c,e).cylinder(a,b,r,h,n)}
function spin(c,P,n=24,e=0){paint(c,e).lathe(P,n)}
function sign(i,w,h){g.save().surface(null).texture('luSigns',i).color(white).emissive(white,0).quad([-w/2,h/2,0,0,0],[w/2,h/2,0,1,0],[w/2,-h/2,0,1,1],[-w/2,-h/2,0,0,1]);g.restore()}
g.surface('luMetal',2).roughness(.27).metalness(.19)
if(type===0){
 
 spin(white,[[1.15,-.15],[1.56,3],[2.33,8],[2.48,11],[2.48,39],[2.38,41],[2.06,42.9],[1.68,44],[1,45.42],[.6,45.84],[0,46]],32)
 spin(navy,[[1.2,0],[1.62,3],[2.39,8],[2.51,10]],32);spin(red,[[2.51,10],[2.52,10.65]],32);spin(gold,[[2.52,10.66],[2.52,10.86]],32)
 spin(navy,[[2.28,41.83],[2.08,43.05]],32);spin(silver,[[2.29,41.8],[2.29,41.91]],32)
 for(let i=0;i<10;i++){g.save().rotate(0,pi+(i-4.5)*.196,0);paint(black).quad([-.194,42,2.28],[.194,42,2.28],[.16,42.91,2.09],[-.16,42.91,2.09]);g.restore()}
 function foil(x,y,w,Y,W,z){g.hull([[x,y,z],[x,y+w,z],[x,y+w*.7,z+.72],[x,y+w*.7,z-.52],[Y,W,z-.1],[Y,W+1.89,z],[Y,W+1.32,z+.16]])}
 for(let s of sides){
 paint(white);foil(s*1.7,15,10,s*20.3,10,-.6);paint(silver);foil(s*2,3.1,4.2,s*8.3,.82,0)
 g.save().translate(s*20,10,-.6);paint(red).hull([[-.3,0,0],[.3,0,0],[0,1.94,0],[s*.68,-1,2.4],[s*.68,.05,2.4],[s*.52,-.8,2.4]]);box(s<0?red:'#21ff62',s*.4,.34,.2,.69,.72,.72,.1,14);g.restore()
 for(let j=0;j<4;j++){let x=5+j*3.4;rod(silver,[s*x,15.29-x*.27,-.57],[s*x,13.5-x*.27,-.57],.23,.026)}
 
 g.save().translate(s*8.1,21,-3.52);box(silver,0,-1.45,1.93,.58,4,2,.14)
 spin(navy,[[1.28,-2.6],[1.66,-1.4],[1.76,1],[1.66,2.3]],20);spin(silver,[[1.66,2.3],[1.62,2.45],[1.39,2.45],[1.32,1.6]],20);spin(red,[[1.72,1.5],[1.71,1.96]],20)
 spin(iron,[[1.27,-2.6],[1.17,-2.93],[.89,-2.92],[.71,-2.36],[0,-2.36]],20);rod(silver,[0,-3.53,0],[0,-2.42,0],.12,.72,16);rod(black,[0,1.55,0],[0,1.61,0],1.37,1.37,20);rod(silver,[0,1.63,0],[0,2.16,0],.39,.05)
 for(let j=0;j<20;j++){g.rotate(0,pi/10,0);paint(silver).quad([0,1.7,.25],[.16,1.64,.25],[.58,1.69,1.23],[.29,1.94,1.31])}g.restore()
 for(let side of [0,pi]){g.save().rotate(0,side+s*2.17,0);box(navy,0,25,2.46,.85,30,.079);box(red,.47,25,2.463,.11,30,.07)
 for(let j=0;j<39;j++){let y=11.3+j*.72;if(j===15||j===16)continue;paint(j%7===0?black:cream,j%7===0?0:1.65).quad([-.16,y-.22,2.53],[.16,y-.22,2.53],[.16,y+.22,2.53],[-.16,y+.22,2.53])}g.restore()}
 g.save().translate(0,32,s*2.51).rotate(0,s<0?pi:0,0).rotate(0,0,pi/2);sign(0,11.8,1.84);g.restore()
 }
 g.save().rotate(0,-pi/2,0);paint(red);foil(1,1.2,9,9,0,0);g.restore()
 for(let i=0;i<18;i++){g.rotate(0,pi/9,0);rod(iron,[0,-.2,1.66],[0,.16+.28*Math.sin(i*3),1.85],.96,.42,5)}
}
if(type===1){
 
 g.save().translate(0,2.34,0).rotate(0,0,.238)
 spin(silver,[[0,-2.5],[3,-2.25],[5,-1.59],[8.95,-.52],[9.51,-.32],[9.5,.25],[8.96,.51],[5,1.62],[4,1.8]],40)
 spin(iron,[[9.54,-.26],[9.54,.23]],40);spin(mint,[[9.55,-.16],[9.55,-.026]],40,4);spin(pink,[[4.96,1.68],[4.8,1.86],[4.35,1.93]],32,2)
 spin('#175271',[[4.45,1.72],[4.15,2.91],[3.44,3.85],[2,4.6],[0,4.93]],32,.36)
 for(let i=0;i<24;i++){g.rotate(0,pi/12,0);box(iron,0,.91,7.44,1.26,.45,.54);box(i%3?mint:pink,0,.97,7.71,.91,.26,.11,0,3);box(iron,0,-.96,6.94,.35,.43,1.32);box(pink,0,-1.26,6.79,.27,.14,.86,0,1.9)}g.restore()
 g.save().translate(3,0,-7.67).surface('luWood',.94).rotate(0,0,.16)
 box('#348672',0,.8,0,2.97,2.2,2.38);for(let i=-6;i<=6;i++)box('#59ad91',i*.22,.75,-1.2,.192,2.13,.062)
 box('#653928',0,.75,-1.27,1.15,2,.11);box(gold,.4,.8,-1.4,.11,.14,.12)
 for(let s of sides){g.save().translate(s*.81,2,0).rotate(0,0,-s*.29);box('#412f39',0,0,0,1.95,.18,2.84);box(cream,0,0,-1.41,1.97,.2,.12);g.restore();box(cream,s,.88,-1.28,.62,.73,.11,0,.51);box(iron,s,.88,-1.36,.05,.75,.06)}g.restore()
}
if(type===2){
 g.save().translate(0,4.44,0).rotate(0,0,pi)
 box(red,0,2.46,0,11.5,3.92,2.57,.24);box(iron,0,.51,0,11.55,.22,2.49);box(black,0,.35,0,10,.35,1.77,.11)
 for(let s of sides){g.save().rotate(0,s<0?pi:0,0)
 box(cream,0,2.39,1.29,11.24,.7,.054);g.save().translate(0,2.39,1.328);sign(1,7.44,.66);g.restore()
 for(let j=-4;j<=4;j++)for(let y of [1.54,3.46]){let x=j*1.21;box(iron,x,y,1.298,1.136,1.067,.042);box((j+Math.floor(y))%3?'#45859b':cream,x,y,1.33,1.02,.94,.041,0,j%3?.26:.063);box(silver,x,y+.19,1.36,1.08,.04,.046)}
 for(let x of [-3.77,3.77]){rod(black,[x,.56,.78],[x,.56,1.4],.675,.675,20);rod(silver,[x,.56,1.4],[x,.56,1.44],.43,.43,16);rod(red,[x,.56,1.44],[x,.56,1.48],.3,.29)}
 g.translate(5.76,0,0).rotate(0,pi/2,0);for(let a of sides){for(let y of [1.55,3.46])box('#243748',a*.58,y,0,1.09,1,.04);rod(cream,[a*.94,.82,0],[a*.94,.82,.09],.133,.133,10,3)}
 box(black,0,2.41,0,2.24,.54,.1);g.translate(0,2.41,.064);sign(2,2.14,.45);g.restore()}
 g.restore()
}
if(type===3){
 g.rotate(.17,.74,-.11);box(gold,0,.63,.44,1.41,.78,2.24,.12);box(iron,0,1,.02,1.32,.13,1.23);box(gold,0,1.05,1.22,1.43,.56,.74,.11)
 for(let s of sides){for(let z of [-.52,1.14]){rod(black,[s*.45,.39,z],[s*.83,.39,z],.42,.42,14);rod(gold,[s*.83,.39,z],[s*.86,.39,z],.245,.24)}
 for(let z of [-.49,.97])box(iron,s*.58,1.72,z,.1,1.81,.1)
 box(iron,s*.48,1.39,-.95,.17,2.84,.2);box(silver,s*.48,1.5,-1.06,.072,2.45,.048)
 box(iron,s*.39,.91,-1.21,.14,1.14,.13);box(silver,s*.39,.36,-1.88,.14,.09,1.46)
 box(white,s*.56,2.47,-.61,.18,.11,.16,0,5)}
 box(gold,0,2.58,.27,1.43,.16,1.84,.047);box(iron,0,1,-1.14,1.4,.46,.13);box(black,0,1.2,.39,.7,.2,.69,.071);box(black,0,1.51,.69,.72,.66,.17,.07);rod(iron,[0,1,-.52],[0,1.58,-.28],.06);g.color(black).torus([0,1.58,-.28],[0,1,.4],.23,.029,12);rod(gold,[0,2.66,.94],[0,2.91,.94],.13,.117,12,7)
}
if(type===4){
 rod(iron,[0,.69,0],[0,4,0],.21);spin(gold,[[.3,3.37],[1.17,4],[1.18,4.33],[0,4.33]],16)
 spin(gold,[[0,-1.43],[1.42,-1.12],[2,-.67],[2,.29],[1.25,.57],[.3,.59],[.28,1.12]],24);spin(iron,[[2.02,-.41],[2.02,.16]],24);spin(cream,[[0,-2.37],[.68,-2.22],[1.16,-1.81],[1.23,-1.08]],20,3)
 for(let i=0;i<5;i++){g.rotate(0,2*pi/5,0);rod(gold,[0,-.26,1],[0,-.26,4.41],.32);g.save().rotate(0,0,.105).surface('luWood',3);box('#da8141',0,-.22,8.4,2.37,.25,10,.11);box(cream,0,-.37,12.43,2.29,.055,.32,0,.57);box(gold,0,-.44,4.42,1.12,.21,1.61,.1);g.restore()}
 rod(gold,[0,-1,1.63],[0,-5,1.63],.04);rod(gold,[0,-5,1.63],[0,-5.41,1.63],.09,.24)
}
})}

;$run.rule=2;$module("lunair.js",$m,{"game":true});
