import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./forecourt.js";$run.rule=3;import {pave} from "./yorkstone.js"
import {surfaces,textures} from "./bellart.js"

import {build as bakeShared} from "./stoneBudget.js"
import {kitOf,lead,ash} from "./bellart.js"
export {attributes} from "./mesh/mesh.js"
export {surfaces,textures} from "./bellart.js"
import {houseCoat} from "./bellart.js"
export const shader=houseCoat(textures,`
 if(p.y>.12 && abs(abs(p.x)-3.666)<.44){
 let stoneUV=vec2f(p.x+p.z,p.y);
 let veil=bellNoise(stoneUV*vec2f(28.,3.))*.44+bellNoise(stoneUV*6.)*.34+bellNoise(stoneUV*113.)*.22;
 let moss=smoothstep(.57,.76,veil+.22*(1.-smoothstep(.18,.73,p.y)));
 s.color*=mix(vec3f(.48,.46,.425),vec3f(.18,.225,.095),moss)*(.68+veil*.54);
 s.roughness=mix(.32,.76,moss);
 }
 if(p.z>14.8 && p.z<35.96 && p.y<.12){
 let row=floor((p.z-14.8)/.65);let stepSide=2.*fract(row*.5)*2.-1.;
 let turnIn=exp(-row*.29);let centerX=-3.16*turnIn-.45+.17*sin(row*.44)+stepSide*.113;
 let dz=p.z-15.13-row*.65;let dx=p.x-centerX;
 let u=(dx-dz*(1.28*turnIn+.13*stepSide))/(1.+.56*turnIn);let v=dz+.42*turnIn*dx;
 let grit=bellNoise(p.xz*122.);
 let heel=length(vec2f(u/.051,(v+.095)/.048));let toe=length(vec2f((u-.007*stepSide)/.063,(v-.052)/.097));
 let outline=min(heel,toe);let mud=(1.-smoothstep(.81,1.08,outline+.33*(grit-.5)))*smoothstep(.11,.43,grit+.19*outline-.009*row);
 let tread=smoothstep(.13,.24,abs(fract(39.*v+12.*abs(u))-.5));
 s.color=mix(s.color,vec3f(.009,.003,.001)*(.43+grit),sqrt(mud)*(.99-.25*tread));s.roughness=mix(s.roughness,.35,mud);
 }
`)
export const schema='bool'
function slabRun(g){
 const {S,B,r}=kitOf(g);S('bs',1.94,.294)
 
 for(let [z,w,l] of [[10.24,4.43,10.77],[21.01,7.28,8.34],[29.35,4.35,6.63]]){
  g.save().translate(0,0,z);g.color('#302d24').box([-w/2,-.052,0],[w/2,.061,l]);S('bs',.74,.52)
  pave(g,Math.floor(z*521),w,l,.079,true);g.restore()
 }
}

function post(g){
 const {S,B}=kitOf(g);S('bs',.85,.46)
 const band=(y,h,w,c)=>B(0,y,0,w,h,w,c,Math.min(.012,h*.23))
 band(.674,1.31,.505,'#49433a');band(.143,.286,.693,'#766e59');band(.317,.056,.657,'#a69980');band(.376,.064,.585,'#887c69')
 for(let i=0;i<3;i++)band(.514+i*.212,.206,.546+.004*Math.sin(i*3),'#9c9079')
 for(let [y,h,w,c] of [[1.067,.04,.56,'#736450'],[1.112,.053,.608,'#a99c81'],[1.18,.08,.571,'#827861'],[1.247,.053,.641,'#90826e'],[1.306,.073,.711,'#ada08d'],[1.364,.047,.664,'#847863']])band(y,h,w,c)
 for(let i=0;i<4;i++){
 g.save().rotate(0,i*Math.PI/2,0)
 B(0,.733,.277,.436,.527,.029,'#847a65',.013)
 B(0,.733,.293,.395,.482,.017,'#605a4d',.008)
 g.color('#af9f82').torus([0,.739,.304],[0,0,1],.166,.014,24)
 for(let j=0;j<4;j++){let a=j*Math.PI/2;g.save().translate(0,.739,.307).rotate(0,0,a);g.torus([0,.083,0],[0,0,1],.062,.014,15);g.sphere([.142,.181,0],[.021,.031,.018],8);g.restore()}
 g.sphere([0,.739,.312],[.044,.044,.03],12);g.restore()}
 g.color('#928870').lathe([[.307,1.386],[.224,1.45],[.172,1.455],[.172,1.48],[.103,1.49]],24)
 S('bi',.49,.29,.59);g.color('#544c3b').lathe([[.139,1.47],[.14,1.515],[.082,1.552],[.081,1.582],[.147,1.61],[.16,1.68],[.138,1.764],[.084,1.826],[.028,1.86],[0,1.869]],28)
 for(let j=0;j<14;j++){g.rotate(0,Math.PI/7,0);g.color('#766449').tube([[.093,1.587,0],[.153,1.616,0],[.161,1.682,0],[.142,1.762,0],[.083,1.825,0],[.021,1.861,0]],[.009,.019,.021,.017,.012,.003],6)}
 g.color('#a08250').torus([0,1.57,0],[0,1,0],.083,.012,20);g.sphere([0,1.883,0],.041,12)
}
function rail(g){
 const {S,B}=kitOf(g);S('bi',.52,.36,.57)
 for(let y of [.219,.762,.961])B(0,y,23.74,.063,.044,4.32,'#393535',.006)
 for(let i=0;i<21;i++){let z=21.74+.2*i;B(0,.57,z,.033,.994,.031,'#403934',.004)
 g.color('#594d3c').hull([[0,1.01,z],[0,1.09,z-.049],[0,1.09,z+.049],[.029,1.09,z],[-.029,1.09,z],[0,1.207,z]])
 B(0,1.015,z,.064,.032,.064,'#9b7d49',.005)
 if(i<20)g.color('#504538').torus([0,.862,z+.1],[1,0,0],.087,.011,12)
 if(i%5===0)B(0,.56,z,.059,1,.061,'#393532',.005)
 }
}
export function mesh(m){build(m,g=>{
 slabRun(g)
 for(let s of [-1,1]){
  for(let z of [21.31,26.17]){g.save().translate(s*3.666,0,z);post(g);g.restore()}
  g.save().translate(s*3.666,0,0);rail(g);g.restore()
 }
})}
function build(m,draw){bakeShared(m,draw,surfaces,textures)}

;$run.rule=2;$module("forecourt.js",$m,{"game":true});
