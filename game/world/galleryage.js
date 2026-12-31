import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./galleryage.js";$run.rule=3;import {kitOf} from "./bellart.js"

export function galleryage(g){
 const {B,R,L,S,line,r}=kitOf(g),wood='#634534',deep='#33221e',gold='#9a7750',grey='#89775b',pair=[-1,1],pi=Math.PI
 function carving(x,y,z,w,h){
  g.save().texture('ivyBell').roughness(.63).metalness(.02).color('#e2bc94').quad([x-w/2,y-h/2,z,0,1],[x+w/2,y-h/2,z,1,1],[x+w/2,y+h/2,z,1,0],[x-w/2,y+h/2,z,0,0]);g.restore()
 }
 
 for(let s of pair){
  L(2.15*s,0,0,-s*pi/2,()=>{
   S('bw',1.41,.49)
   for(let x of [2.25,5.78,10.11]){
    x*=-s
    for(let [y,w,h] of [[.38,.401,.5],[.689,.43,.096],[.79,.376,.109],[3.37,.37,.114],[3.539,.428,.24],[3.72,.48,.086],[3.84,.525,.106]])B(x,y,0,w,h,w,wood,.016)
    carving(x,3.54,.216,.231,.219)
    for(let u of pair){
     B(x+u*.128,1.99,.12,.038,2.34,.059,deep,.009)
     R([x+u*.11,.77,.123],[x+u*.11,3.35,.123],gold,.018,.016,7)
     if(Math.abs(x)>10&&u*x>0)continue
     let path=Array.from({length:12},(_,i)=>{let a=i*pi/22;return [x+u*(.142+.94*(1-Math.cos(a))),2.968+.887*Math.sin(a),.061]})
     g.color(deep).tube(path,.088,8);g.color(wood).tube(path.map(([a,b])=>[a,b,.148]),.029,6)
     for(let j=0;j<5;j++){let a=.35+j*.094,b=3.82-Math.sqrt(.89*.89-(.94-a+.14)**2);R([x+u*a,3.95,.076],[x+u*a,Math.max(3.53,b+.27),.076],wood,.02,.018,6)}
    }
   }
   for(let [y,w,c] of [[3.92,.268,deep],[4.103,.305,wood],[4.211,.28,deep]])B(-s*7.18,y,0,10.81,.102,w,c,.009)
   for(let i=0;i<25;i++){
    let x=-s*(2.07+i*.425)
    if(i!==8||s<0){B(x,4.006,.084,.416,.184,.147,wood,.008);carving(x,4.008,.159,.392,.169)}
   }
  })
  
  for(let z of [-15.81,-.195])L(0,0,z,z> -1?pi:0,()=>{
   if(z> -1&&s===1)return
   if(z< -1&&s===1)return
   S('bw',1.07,.52)
   for(let j=-4;j<=4;j++){
    if(z> -1&&(j===1||j===-1||Math.abs(j)===2))continue
    let h=z< -1?4.92:4.62
    L(j*.922,h,.047,0,()=>{
     B(0,0,0,.837,.771,.098,deep,.014);carving(0,0,.052,.721,.699)
     for(let sign of pair){B(sign*.388,0,.059,.044,.754,.06,wood,.007);B(0,sign*.36,.063,.798,.037,.047,wood,.006)}
    },j===3?.056:0)
   }
  })
 }
 
 function hanging(x,z,y,empty){L(x,y,z,-Math.sign(x)*pi/2,()=>{
  S('bi',.78,.44,.48);R([-1.078,0,.18],[1.078,0,.18],gold,.022,.022,11)
  for(let s of pair){R([s*.92,0,0],[s*.92,0,.185],deep,.041,.025,8);g.color(gold).sphere([s*1.098,0,.18],[.096,.059,.059],10)}
  for(let j=-4;j<=4;j++)if(!empty||j!==1)g.color(gold).torus([j*.184,-.028,.18],[1,0,0],.056,.009,9)
  if(empty){g.color('#6e563f').tube([[.73,-.055,.18],[.679,-.56,.136],[.69,-.77,.195],[.64,-.865,.194]],.013,5);R([.64,-.845,.194],[.64,-1.014,.194],grey,.034,.064,7);return}
  let hem=u=>.024*Math.cos(18*u)+.059*Math.sin(4*u)-.34*Math.exp(-Math.abs(u-.79)*29)-.16*Math.exp(-Math.abs(u-.11)*38)
  let fold=(u,v)=>[1.64*(u-.5)+.02*v*Math.cos(u*7),-.077-v*(2.563+hem(u))-.064*Math.abs(Math.sin(pi*u*8))*(1-v)**2,.182+.046*Math.sin(47*u+v*1.69)+.036*Math.sin(11*u-3*v)+.055*v*v,u,v]
  g.save().texture('oldHart').roughness(.99).metalness(0).color('#fff').parametric(fold,56,16);g.restore();S('bv',1.21,.94)
  for(let i=0;i<=73;i++){
   let u=i/73,a=fold(u,1);if(r()<.16)continue
   R(a.slice(0,3),[a[0]+r()*.036-.018,a[1]-.056-r()*.135,a[2]-.016],r()<.61?grey:wood,.005,.001,4)
  }
 })}
 hanging(-4.392,-14.24,7.647,false);hanging(4.392,-14.24,7.647,true)
 
 S('bw',1.66,.53)
 for(let x of [-4.26,-2.82,-1.39,1.39,2.82,4.26]){
  B(x,8.025,-8,.135,.166,15.67,wood,.015)
  B(x,7.942,-8,.215,.051,15.69,deep,.012)
  B(x,7.91,-8,.118,.038,15.71,wood,.006)
 }
 for(let z of [-1.05,-3,-5,-7,-9,-11,-13,-14.96]){
  B(0,7.96,z,8.56,.111,.186,deep,.01)
  for(let x of [-4.26,-2.82,-1.39,1.39,2.82,4.26]){
   B(x,7.887,z,.276,.111,.267,wood,.009)
   R([x,7.84,z],[x,7.76,z],gold,.094,.026,8)
  }
 }
 for(let [z,w] of [[-4.55,1.126],[-11.91,.952]])L(0,0,z,0,()=>{
  S('bp',.84,.86);R([0,8.117,0],[0,7.9,0],'#6a5742',w,w*.95,40)
  for(let d of [.21,.58,.88,1])g.color(d===.58?gold:wood).torus([0,7.893,0],[0,1,0],w*d,.041,32)
  for(let j=0;j<16;j++)L(0,7.879,0,j*pi/8,()=>{g.color('#927755').sphere([0,0,.681*w],[.069,.036,.198*w],7);g.color(deep).sphere([0,-.011,.714*w],[.024,.035,.071],6)})
 })
 
 for(let s of pair)for(let z of [-12.52,-1.92])L(2.18*s,4.23,z,0,()=>{
  for(let k=0;k<4;k++)L(0,0,0,k*pi/2,()=>{carving(0,.575,.089,.116,.205);R([0,.301,.081],[0,.416,.081],gold,.018,.009,6)})
 })
}

;$run.rule=2;$module("galleryage.js",$m,{"game":true});
