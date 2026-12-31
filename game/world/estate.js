import{pointer}from"../../spawn/device/device.mjs";import{gpu}from"../../spawn/draw/gpu.mjs";import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./estate.js";$run.rule=3;import {pave,washStone} from "./yorkstone.js"
import {loam,litter} from "./loam.js"
import {build,material} from "./stoneBudget.js"
export {attributes} from "./mesh/mesh.js"
export const schema='bool'
export const surfaces={gardenRock:'cdn/texture-stone.png.pbr.json',walkPea:'cdn/texture-stone.png.pbr.json',shale:'cdn/texture-brick.png.pbr.json',railway:'cdn/texture-iron.png.pbr.json'}
export const shader=material(surfaces,{},0,{recolor:Object.keys(surfaces),fragment:`
 if(raw_==2 && c.normal.y>.72){${loam} }else if(raw_==1 && c.at.y<.126){${washStone}}`})
export function mesh(m){build(m,g=>{const $r=$run.rule,$t=$run.thing;try{
let seed=789,r=()=>(seed=seed*16807%2147483647)/2147483647
const {sin,cos,PI}=Math,stone=(c='#777268')=>g.surface('gardenRock',1.8).color(c).roughness(.78),iron=()=>g.surface('railway',.64).color('#283134').metalness(.65),box=(x,y,z,w,h,d,b=.012)=>g.box([x-w/2,y,z-d/2],[x+w/2,y+h,z+d/2],b)

const routes=[
 [[[-20,29.7],[-14.1,29.7],[-9.43,29.63],[-3.81,29.58]],1.55],
 [[[0,19],[-9,19],[-15,23],[-20,29],[-20,36]],2.16],
 [[[-20,32],[-15,35],[0,35],[14,35],[18,37],[23,33],[22,27],[16,23.2],[9,19],[0,19]],2.16],
 [[[-9,19],[-8.6,25],[-9.1,28],[-9.6,30.35],[-9.65,35]],1.66],
 [[[9,19],[9.2,24],[9.56,28],[9.6,29],[7.4,30.4],[5,32],[0,32]],1.56],
 [[[-20,31],[-25,35],[-26,47],[-21,58],[-12,60],[-10,66],[8,66],[10,60],[17,58],[23,49],[24,39],[23,33]],1.72]]
const runs=[]
for(let [points,w] of routes)for(let i=1;i<points.length;i++){
 let [x,z]=points[i-1],[X,Z]=points[i],l=Math.hypot(X-x,Z-z)
 runs.push({x,z,w,l,dx:(X-x)/l,dz:(Z-z)/l})
}
function clearKerb(run,a,b){
 let X=run.x+b*run.dx+a*run.dz,Z=run.z+b*run.dz-a*run.dx
 if(Math.abs(X)<2.61&&Z<33)return false
 for(let other of runs){
  if(other===run)continue
  let x=X-other.x,z=Z-other.z,t=Math.max(0,Math.min(other.l,x*other.dx+z*other.dz))
  if(Math.hypot(x-t*other.dx,z-t*other.dz)<other.w*.5+.28)return false
 }
 return true
}
for(let [i,run] of runs.entries()){$run.rule=$r;
 const {x,z,w,l,dx,dz}=run
 g.save().translate(x,.021+.0016*(i%5),z).rotate(0,Math.atan2(dx,dz),0)
 let start=0,end=l
 if(i===3)start=2.22
 if(Math.abs(x+dx*l)<.01&&Math.abs(z+dz*l-19)<.01)end-=2.22
 if(z===32&&x===5)end-=2.18
 if(end>start){
  g.save().translate(0,0,start).surface('gardenRock',1.33)
  pave(g,317+i*23,w-.13,end-start,.023+.00038*i)
  litter(g,531+i*279,w-.14,end-start,()=>.031+.00038*i);g.restore()
 }
 g.surface('walkPea',.86).color('#312a21').roughness(.46)
 g.parametric((u,v)=>[(u-.5)*(w+.16*r()+.1*sin(v*29)),.00037*sin(u*12),v*(l+.48)-.24],6,Math.ceil(l*3))
 for(let s of [-1,1]){for(let j=.02;j+.37<l;j+=.39){$run.rule=$r;
  let edge=s*w*.5
  if(!clearKerb(run,edge,j+.18))continue
  stone(r()<.3?'#44433b':'#676154');g.box([edge-.076,-.05,j],[edge+.075,.04+r()*.045,j+.365],.022)
  for(let k=0;k<3;k++){$run.rule=$r;
   let a=edge+s*(.16+r()*.26),b=j+r()*.37
   if(!clearKerb(run,a,b))continue
   g.surface(null).color(.25+r()*.19,.045,90)
   $run.rule=2;for(let v=0;v<(pointer.touch||gpu.benchmark>3?2:5);v++)g.tri([a-.02,0,b],[a+.02,.01,b],[a+r()*.32-.16,.05+r()*.21,b+r()*.27-.13]);$run.rule=$r;
  };$run.rule=$r;
 };$run.rule=$r;};$run.rule=$r;
 g.restore()
};$run.rule=$r;

function crown(x,y,z,r){
 g.save().translate(x,y,z).scale(r,r,r)
 stone('#514c41');g.lathe([[1.35,-.05],[1.35,.045],[1.22,.11],[1.16,.11],[1.16,.18],[.88,.26],[.75,.29]],20)
 stone('#847a68');g.lathe([[.75,.28],[.76,.32],[.68,.4],[.58,.42],[.55,.5],[.62,.57],[.7,.6],[.7,.69],[0,.69]],20)
 g.smooth().sphere([0,1.43,0],.995,24);g.restore()
}
function wall(x,z,n,angle,h){g.save();g.translate(x,0,z);g.rotate(0,angle,0);stone('#535149');box(0,0,0,n,h,.43);for(let i=0;i<n;i++){stone(r()<.5?'#68665c':'#575851');box(i+.5-n/2,h,0,.99,.12+r()*.045,.55,.024)}for(let s of [-1,1]){box(s*n/2,0,0,.63,h+.4,.63,.035);box(s*n/2,h+.36,0,.78,.14,.78,.031);stone('#49463f');box(s*n/2,h+.27,0,.672,.063,.672,.009);stone('#786f60');box(s*n/2,h+.316,0,.713,.057,.713,.014);box(s*n/2,h+.493,0,.676,.055,.676,.013);crown(s*n/2,h+.546,0,.163)}g.restore()}

function forecourt(s){g.save();g.scale(s,1,1)
 for(let i=0;i<(s<0?8:9);i++){
 let x=2.5+i*3;stone('#554e45');box(x+1.5,0,10.12,3,.55,.43)
 for(let j=0;j<4;j++){stone(j%2?'#756c60':'#80786c');box(x+.375+j*.75,.54,10.12,.739,.098,.52)}
 stone('#625f54');box(x,0,10.12,.44,1.62,.5);stone();box(x,1.6,10.12,.58,.105,.61);box(x,1.69,10.12,.433,.1,.46);crown(x,1.789,10.12,.122)
 iron();for(let h of [.75,1.44])box(x+1.5,h,10.12,3,.043,.064)
 for(let k=0;k<15;k++){let u=x+.31+k*.17;box(u,.62,10.12,.027,.94,.032,.003);g.cylinder([u,1.54,10.12],[u,1.69,10.12],.047,.002,4);if(k%2)g.torus([u,1.279,10.12],[0,0,1],.147,.012,14)}
 }
 stone('#554f46');box(2.505,0,11.18,.42,.78,2);stone();box(2.505,.77,11.18,.49,.116,2)
 for(let j=0;j<11;j++)for(let i=0;i<8;i++){if(i<2&&j<5||j>8&&i>5)continue;stone((j+i)%3?'#676054':'#776f60');box(1.927+.547*i,.008,10.72+j*.413,.539,.048,.406,.009)}
 for(let i=0;i<11;i++){let x=6.42+.38*i;stone('#595348');box(x,0,10.71,.371,.14,.21);for(let n=0;n<8;n++){let h=.32+.21*sin(n*i+1);g.surface(null).color('#514d32').tube([[x,.1,10.49],[x+.067*n,.2,10.52],[x+.09*n,h,10.6]],.009,4)}}
 g.restore()}
for(let s of [-1,1]){forecourt(s);wall(-20+s*4.45,28,5,0,.67);wall(s<0?5.94:13.3,28,5,0,.55)}
wall(-23.5,21,9,0,.75);wall(24.8,20,7,0,.75);wall(-20,49,7,0,.66);wall(20,44,6,0,.7)

 g.save();g.translate(-20,0,39)
 const lime=()=>stone(['#887f70','#a09580','#766f63','#948974'][Math.floor(r()*4)])
 function voussoir(rad,w,y,z,d,N){for(let i=0;i<N;i++){
 const p=(a,b)=>[b*cos(a),y+b*sin(a)],a=(i+.018)*PI/N,b=(i+.982)*PI/N,k=i===(N-1)/2?.052:0
 lime();g.save();g.translate(0,0,z-k*.5);g.extrude([p(a,rad),p(a,rad+w+k),p(b,rad+w+k),p(b,rad)],d+k,.009);g.restore()}}
 function arch(rad,y,z){for(let j=0;j<16;j++){let a=j*PI/16,b=a+PI/16,x=rad*cos(a),X=rad*cos(b);g.save();g.translate(0,0,z);stone('#514d46');g.extrude([[X,y+rad*sin(b)],[x,y+rad*sin(a)],[x,4.02],[X,4.02]],.34);g.restore()}}
 function lancet(){
 stone('#4d4a42');box(0,0,0,1.24,1.02,.34);arch(.62,2.66,0)
 
 iron();for(let i=-5;i<=5;i++){let x=i*.11;box(x,1.02,0,.013,1.64+Math.sqrt(.3844-x*x),.06,0)}for(let j=0;j<8;j++)box(0,1.19+j*.225,0,1.24,.018,.062,0)
 for(let side of [-1,1]){g.save();g.scale(1,1,side);voussoir(.57,.18,2.66,-.174,.16,13);lime();box(0,.93,-.16,1.63,.13,.32);for(let i of [-1,1]){for(let j=0;j<5;j++){lime();box(i*.66,1.06+j*.32,-.17,.18,.315,.17)}box(i*.29,1.04,-.061,.048,1.62,.08);g.torus([i*.286,2.64,-.07],[0,0,1],.268,.035,20)}iron();g.torus([0,3,-.062],[0,0,1],.124,.022,16);g.restore()}}
 stone('#504e4b');box(0,0,0,6,.09,8);box(0,0,3.83,6,4,.34);arch(1.04,2.31,-3.83)
 for(let z of [-3.83,3.83]){g.save();g.translate(0,4,z);stone('#554f49');g.extrude([[-3,0],[3,0],[0,3]],.34);lime();box(0,3.96,0,6,.13,.51);g.restore()}
 for(let s of [-1,1]){stone('#524e49');box(s*2.02,0,-3.83,1.96,4,.34)
 for(let j=0;j<9;j++){lime();box(s*1.18,j*.25,-4.06,.36,.244,.38);lime();box(s*2.74,j*.43,-3.99,j%2?.52:.37,.42,.19)}
 lime();box(s*1.21,2.19,-4.12,.56,.12,.58);box(s*1.21,0,-4.12,.53,.35,.54)
 for(let x of [1.055,1.35]){g.save();g.translate(s*x,.32,-4.255);g.lathe([[.123,0],[.12,.12],[.09,.17],[.079,.21],[.079,1.65],[.103,1.69],[.09,1.72],[.135,1.87]],12);g.restore()}
 g.save();g.translate(s*2.83,0,0);g.rotate(0,-s*PI/2,0)
 for(let z of [-2.58,0,2.58]){g.save();g.translate(z,0,0);lancet();g.restore()}
 for(let z of [-3.85,-1.29,1.29,3.85]){stone('#544f48');box(z,0,0,1.36,4,.34);for(let i=0;i<9;i++){lime();let d=.73-.047*i;box(z,.36*i,-d/2,.52-.019*i,.355,d,.016);if(i%3===2){lime();box(z,.36*i+.30,-d/2,.61-.019*i,.084,d+.09)}}lime();box(z,0,-.39,.7,.39,.84);g.save();g.translate(z,3.36,-.22);g.rotate(-.59,0,0);box(0,-.16,0,.46,.21,.6);g.restore()}
 for(let j=0;j<16;j++){lime();box(j*.5-3.75,.45,-.136,.495,.114,.28);box(j*.5-3.75,3.68,-.16,.49,.15,.35)}g.restore()
 g.save();g.translate(s*1.62,5.43,0);g.rotate(0,0,-s*.7854);g.surface('shale',1.7).color('#30343e');box(0,0,0,4.8,.17,8.94);for(let i=0;i<20;i++)box(i*.24-2.28,.146,0,.24,.054,8.94);for(let z of [-4.45,4.45])for(let i=0;i<8;i++){lime();box(i*.61-2.135,0,z,.605,.32,.29)}g.restore()}
 voussoir(1,.175,2.31,-4.06,.49,19);voussoir(1.18,.235,2.31,-4.077,.54,21);voussoir(1.42,.093,2.31,-4.135,.52,23)
 for(let rad of [1.05,1.34]){lime();g.tube(Array.from({length:41},(_,i)=>[rad*cos(i*PI/40),2.31+rad*sin(i*PI/40),-4.35]),.05,8)}
 voussoir(.73,.17,4.96,-4,.28,17);g.save();g.translate(0,9.92,0);g.scale(1,-1,1);voussoir(.73,.17,4.96,-4,.28,17);g.restore();
iron();g.torus([0,4.96,-4.08],[0,0,1],.74,.105,20);g.save();g.surface(null).color('#faa04a').emissive('#ff812d',2);g.cylinder([0,4.96,-4],[0,4.96,-4.04],.71,.71,24);g.restore();for(let i=0;i<10;i++)g.cylinder([0,4.96,-4.12],[sin(i*.628)*.72,4.96+cos(i*.628)*.72,-4.12],.033,.034,5)
 stone();box(0,6.98,-3.72,1.6,.25,1);for(let s of [-1,1])box(s*.61,7.2,-3.72,.27,1.27,.72);box(0,8.46,-3.72,1.72,.19,1);iron();box(0,8.6,-3.72,.1,1.34,.1);box(0,9.45,-3.72,.8,.1,.1);g.translate(0,7.39,-3.72);g.lathe([[.48,0],[.41,.09],[.32,.34],[.27,.69],[.04,.83],[.04,1.1]],16);g.sphere([0,-.04,0],.102,10);g.restore()
 stone();box(-20,0,41.4,2,.95,.87);box(-20,.95,41.4,2.25,.15,1);box(-20,1,41.6,.14,2,.14);box(-20,2.38,41.6,1.13,.14,.14)
 
 g.save();g.translate(17,0,31);stone();g.lathe([[2,0],[2,.16],[1.84,.2],[1.84,.54],[1.94,.57],[1.94,.68],[1.67,.68],[1.67,.28],[0,.28]],32);g.save();iron();g.roughness(.14).cylinder([0,.5,0],[0,.52,0],1.68,1.68,32);g.restore();g.lathe([[.68,.47],[.66,.69],[.36,.85],[.21,1.32],[.88,1.62],[.91,1.74],[.17,1.75],[.12,2.27],[.5,2.48],[.51,2.57],[0,2.58]],22);g.sphere([0,2.73,0],.19,12);g.restore()
}finally{$run.rule=$r;$run.thing=$t}})}

;$run.rule=2;$module("estate.js",$m,{"game":true});
