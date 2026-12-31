import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./bellhall.js";$run.rule=3;import {foundling} from "./hareloom.js"
import {dustrooms} from "./dustrooms.js"
import {dustlitter} from "./dustlitter.js"
import {dustlustre} from "./dustlustre.js"
import {galleryage} from "./galleryage.js"
import {build} from "./stoneBudget.js"
import {kitOf,wood,edge,trim,gold,claret,ash,lead,cream} from "./bellart.js"
export {attributes} from "./mesh/mesh.js"
export {surfaces,textures,coat as shader} from "./bellart.js"
export const schema='bool'
export function mesh(m){build(m,g=>{
 const {B,L,R,S,frame,pic,line,r}=kitOf(g)
 const deep='#32241c',honey='#6b4630',cap='#a87c44'
 
 
 function rail(X,Y,Z,common=false){
  const reach=Math.hypot(X,Z),rake=Y/reach,ramp=!!Y,n=ramp?46:X?20:50
  
  const lift=ramp?1.047*Math.hypot(1,rake)-1.036:0
  const gripSection=[[.061,.883],[.069,.894],[.069,.914],[.053,.923],[.048,.938],[.051,.954],[.067,.967],[.076,.982],[.075,1.002],[.065,1.02],[.041,1.032],[0,1.036]]
  const socketFoot=[[.035,.23],[.046,.246],[.046,.264],[.031,.279],[.032,.297],[.046,.319],[.05,.354],[.049,.386],[.039,.423],[.026,.454],[.021,.5],[.019,.604],[.023,.657],[.032,.696],[.043,.704],[.043,.722],[.031,.733],[.034,.75]]
  L(0,0,0,X?0:Math.PI/2,()=>{
   function sweep(a,b,half,base){
    const profile=half.concat(half.slice(0,half[half.length-1][0]===0?-1:half.length).reverse().map(([w,h])=>[-w,h]))
    const grainRun=Math.hypot(1,rake)/1.69
    const point=(d,[w,h])=>[d,h+rake*d+(base?0:lift),w,.31+w*1.62+(h-1)*.32,d*grainRun]
    g.save().flat()
    for(let j=0;j<profile.length;j++){
     let u=profile[j],v=profile[(j+1)%profile.length],h=(u[1]+v[1])*.5
     let touch=h>.962
     S(null,1,touch?.32:.58);g.texture('rubbedPanel').color(base?h>.12?'#d5b497':'#9b856f':touch?h>1.02?'#fff5d5':'#e3c6a0':h>.916?'#987659':'#d6ab83')
     g.quad(point(a,u),point(a,v),point(b,v),point(b,u))
    }
    g.restore()
   }
   let prev=0
   for(let i=0;i<=n;i++){
    let x=reach*i/n,post=i===0||i===n||(!ramp&&!X&&(i===16||i===33))||(ramp&&i===23)
    if(post&&i){
     sweep(prev+.082,x-.082,gripSection,false)
     sweep(prev+.076,x-.076,[[.073,.012],[.078,.028],[.078,.093],[.082,.1],[.083,.119],[.058,.14]],true)
     prev=x
    }
    if(common&&(i===0||i===n))continue
    L(x,x*rake,0,0,()=>{
     S('bo',1.47,.43)
     if(post){
      const hopCap=ramp&&i===23
      B(0,.476+lift*.5,0,.172,1.067+lift,.172,wood,.008)
      for(let [h,w,d,c] of [[.05,.218,.202,deep],[.17,.236,.043,wood],[.205,.209,.036,honey],[.795,.19,.035,deep],[.828,.212,.035,wood],[.951,.204,.212,wood],[1.061,.226,.027,honey],[1.097,.246,.049,deep],[1.13,.203,.025,wood]])if(!hopCap||h<1)B(0,h+(h>.8?lift:0),0,w,d,w,c,.006)
      for(let j=0;j<4;j++)L(0,0,0,j*Math.PI/2,()=>{
       B(0,.502+lift/2,.086,.116,.516+lift,.008,deep,.003)
       B(0,.502+lift/2,.09,.081,.476+lift,.014,'#75452a',.006)
       for(let s of [-1,1])R([s*.051,.248,.091],[s*.051,.757+lift,.091],honey,.007,.007,5)
       L(0,.95+lift,.103,0,()=>B(0,0,0,.102,.102,.018,deep,.005),.7854)
       S('bi',.46,.31,.6);R([0,.95+lift,.11],[0,.95+lift,.123],cap,.024,.014,8);S('bo',1.35,.4)
      })
      if(hopCap){
       
       
       S('bi',.51,.34,.58)
       let rim=[]
       for(let a of [-.108,.108])for(let b of [-.111,.111])rim.push([a,1.05+lift,b],[a,1.111+lift+rake*a,b])
       g.color(cap).hull(rim)
       return
      }
      if(ramp){
       
       S('bi',.51,.34,.58);B(0,1.148+lift,0,.169,.019,.169,cap,.006)
       return
      }
      S('bi',.54,.32,.61);g.color(cap).lathe([[.073,1.139],[.074,1.154],[.047,1.17],[.042,1.193],[.065,1.201]],14)
      S('bo',1.34,.3);g.color('#774b30').lathe([[.056,1.192],[.081,1.21],[.087,1.245],[.077,1.276],[.049,1.302],[.022,1.32],[0,1.347]],12)
     }else{
      
      let stain=['#704932','#80563b','#65422c','#765039','#68452e'][(i*7+Math.round(x*7))%5]
      B(0,.174,0,.078,.138,.078,stain,.004);B(0,.825+lift*.5,0,.078,.181+lift,.078,stain,.004)
      g.color(stain).lathe(socketFoot,9)
     }
    })
   }
  })
 }
 for(let s of [-1,1]){L(1.81*s,.204,-5.64,0,()=>rail(0,4.016,-6.86));L(2.18*s,4.23,-1.92,0,()=>rail(0,0,-10.6));L(2.15*s,4.22,-7,0,()=>{S();for(let y of [-.11,-.22])B(0,y,0,.23,.088,11.07,y>-.2?trim:edge,.01);for(let z of [-3.11,1.22,4.75]){R([0,-4.1,z],[0,-.19,z],wood,.135,.117,10);for(let y of [-3.93,-3.33,-.6,-.31])B(0,y,z,.39,.18,.39,trim,.013)}})}
 L(-2.18,4.23,-1.92,0,()=>rail(4.36,0,0,true))
 
 for(let s of [-1,1]){
  S('bw',1.62,.31)
  L(s*1.86,2.17,-9.05,Math.PI/2,()=>{
   B(0,-.065,0,8.03,.32,.117,wood,.019)
   for(let t of [-.19,.048]) B(0,t,0,8.03,.044,.15,honey,.008)
  },Math.atan2(4.1,6.9))
  for(let y of [.076,.94,1]){B(1.995*s,4.224+y,-12.504,.39,.093,.13,y> .95?honey:deep,.016)}
  B(1.99*s,4.63,-12.504,.071,.8,.071,wood,.007)
  
  B(1.99*s,4.114,-12.492,.51,.215,.22,wood,.015)
  
  L(1.81*s,.12,-5.64,0,()=>{
   for(let [y,w,d,c] of [[.005,.253,.04,deep],[.04,.23,.087,wood],[.124,.244,.041,honey]])R([0,y,0],[0,y+d,0],c,w,w,24)
   const curve=[];for(let j=0;j<=32;j++){let a=j*.157,r=.265-.031*a;curve.push([s*(.265-r*Math.cos(a)),.995-.116*Math.sin(Math.min(1,a)*1.57),r*Math.sin(a)])}
   for(let j of [7,15,23,32]){let [x,y,z]=curve[j];R([x,0,z],[x,y,z],wood,.04,.031);R([x,.02,z],[x,.14,z],deep,.062,.053);R([x,.58,z],[x,.64,z],honey,.051,.042)}
   R([.255*s,0,0],[.255*s,.123,0],wood,.27,.27,24);R([.255*s,.12,0],[.255*s,.16,0],honey,.277,.277,24)
   g.color(honey).tube(curve,.062,14)
   S('bi',.44,.28,.68);g.color(gold).sphere(curve[32],.066,14)
  })
 }
 
 const soffitLength=Math.hypot(6.9,4.1)
 S('bw',1.8,.48)
 L(0,2.036,-9.05,Math.PI/2,()=>{
  B(0,0,0,soffitLength+.13,.12,3.72,deep,.008)
  for(let i=-6;i<=6;i++)B(0,-.074,i*.28,soffitLength+.08,.036,.278,i%3?wood:'#503728',.005)
  for(let s of [-1,1])B(0,-.095,s*1.765,soffitLength+.08,.083,.095,honey,.008)
 },Math.atan2(4.1,6.9))
 B(0,4.056,-12.518,3.76,.31,.105,wood,.009)
 
 g.save().rotate(0,Math.PI,0).translate(0,0,-39)
 const rise=4.1/6.9, crown=z=>1.94+rise*(z-48.05)
 S('bw',1.62,.42)
 for(const side of [-1,1]){
  const X=side*1.839
  
  for(const x of [X,X-side*.08])g.color(deep).quad([x,.1,44.91],[x,.1,51.49],[x,3.71,51.49],[x,.12,44.91])
  for(let j=0;j<30;j++){
   let z=45.1+j*.2,h=crown(z)-.13
   if(h>.13)B(X,.5*(.11+h),z,.055,h-.11,.197,j%3?wood:'#593a2a',.003)
  }
  for(let z of [46.32,47.59,48.86,50.13,51.02]){
   let h=crown(z);B(X,.5*(h+.1),z,.159,h-.1,.156,deep,.009)
   B(side*1.923,(h+.1)*.5,z,.022,h-.24,.092,honey,.005)
  }
  B(X,.212,48.15,.15,.214,5.9,deep,.008);B(X,.339,48.21,.161,.05,5.76,honey,.006)
  B(X,1.12,49.02,.157,.095,4.02,deep,.008)
  L(X,crown(48.08)-.062,48.08,-Math.PI/2,()=>B(0,0,0,7.03,.161,.169,wood,.008),Math.atan(rise))
 }
 
 B(0,3.836,51.451,3.82,.277,.276,deep,.015)
 g.save().translate(0,0,-.38)
 B(0,3.669,51.455,3.76,.15,.21,wood,.008)
 B(0,1.91,51.434,3.68,3.61,.13,deep)
 for(let s of [-1,1]){
  B(s*1.783,1.935,51.469,.192,3.65,.183,wood,.012)
  for(let [y,w,h] of [[.31,.23,.39],[.538,.242,.049],[3.495,.256,.19],[3.63,.316,.092]])B(s*1.783,y,51.458,w,h,w,deep,.012)
 }
 S('bo',1.45,.58)
 for(let x of [-.829,.829])B(x,2,51.52,.116,3.45,.079,wood,.006)
 for(let [y,h] of [[.224,.22],[.382,.064],[1.073,.124],[2.243,.119],[3.62,.138]])B(0,y,51.524,3.42,h,.084,wood,.007)
 for(let [x,w] of [[-1.274,.73],[0,1.51],[1.274,.73]])for(let [y,h] of [[.712,.575],[1.657,1.012],[2.919,1.19]]){
  B(x,y,51.508,w,h,.047,'#71503a',.012)
  for(let s of [-1,1]){
   B(x+s*(w/2-.021),y,51.538,.025,h,.026,wood,.007)
   B(x,y+s*(h/2-.021),51.538,w-.075,.025,.026,wood,.007)
  }
 }
 g.restore();g.restore()
 
 function strip(A,B,va,vb){let w=1.143;g.save().texture('sarouk').roughness(.95).metalness(0).color('#efd1c5').quad([-w,...A,0,va],[w,...A,1,va],[w,...B,1,vb],[-w,...B,0,vb]);g.restore()}
 for(let i=0;i<23;i++){
   let y=.12+(i+1)*4.1/23,z=-5.6-(i+.5)*.3,v=1-(i%12)/12,t=1/12
   S('bv',2.7,.93);B(0,y+.006,z+.027,2.3,.012,.327,'#4c2e23');B(0,y-.083,z+.194,2.3,.18,.011,'#412522')
   strip([y-.165,z+.202],[y+.008,z+.202],v,v-.363*t)
   strip([y+.008,z+.202],[y+.015,z+.193],v-.363*t,v-.385*t)
   strip([y+.015,z+.193],[y+.015,z-.099],v-.385*t,v-t)
   for(let s of [-1,1]){
    S('bv',.68,.87);let x=s*1.139
    g.color('#b28b55').tube([[x,y-.164,z+.202],[x,y+.004,z+.206],[x,y+.018,z+.19],[x,y+.018,z-.098]],.012,7)
    S('bw',1.7,.33);R([s*1.15,y-.021,z+.183],[s*1.766,y-.021,z+.183],honey,.024,.024,12)
    B(1.449*s,y-.089,z+.152,.596,.032,.027,wood,.005)
    S('bi',.4,.36,.68);for(let xx of [1.176,1.67])g.color(cap).sphere([s*xx,y-.091,z+.17],.012,7)
   }
   S('bi',.41,.24,.71);R([-1.23,y+.035,z-.076],[1.23,y+.035,z-.076],gold,.013)
   for(let sign of [-1,1]){B(sign*1.18,y+.024,z-.076,.048,.043,.058,cap,.007);g.color(gold).sphere([1.23*sign,y+.035,z-.076],.026,10)}
 }
 function rug(x,y,z,w,d,rotate=false){L(x,y,z,rotate?1.5708:0,()=>{let X=(rotate?d:w)*.5,Z=(rotate?w:d)*.5;S('bv',2.4,.98);B(0,.011,0,2*X,.019,2*Z,'#45291f',.005);let n=Math.max(1,Math.round(Z/X*.48));for(let i=0;i<n;i++){let a=-Z+i*2*Z/n,b=a+2*Z/n;g.save().texture('sarouk').color('#f4e4d3').quad([-X,.023,a,0,0],[X,.023,a,1,0],[X,.023,b,1,1],[-X,.023,b,0,1]);g.restore()}
 for(let j of [-1,1])for(let i=0;i<X*84;i++){let rx=-X+i/42;R([rx,.014,j*Z],[rx+r()*.011,.004,j*(Z+.03+r()*.041)],r()<.5?'#a58b66':'#796344',.006,.004,4)}
 })}
 rug(0,.12,-3.08,2.31,4.91);rug(0,4.22,-14,7.77,2.48,true);for(let s of [-1,1])rug(3.35*s,4.22,-7,1.53,11.12)
 g.save();dustlustre(g,false);g.restore() 

 g.save();dustrooms(g);g.restore()
 foundling(g)
 
 for(let i=0;i<15;i++){let z=-.41-r()*4.6;L((r()>.5?-1:1)*(.77+r()*1.12),.158+i*.00013,z,r()*5,()=>{S('bp',.61);B(0,0,0,.106,.005,.17,r()>.5?'#baa178':'#82694a');for(let j=0;j<5;j++)B(-.012,.003,.01+j*.013,.067,.001,.003,ash)})}
})}

;$run.rule=2;$module("bellhall.js",$m,{"game":true});
