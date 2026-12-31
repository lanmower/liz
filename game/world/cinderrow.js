import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./cinderrow.js";$run.rule=3;
import {build,material} from "./stoneBudget.js"
import {kitOf,surfaces,textures as art,wood,edge,trim,gold,cream,ash,lead} from "./bellart.js"
export {attributes} from "./mesh/mesh.js"
export {surfaces}
export const textures={sarouk:art.sarouk,bellArt:art.bellArt,damaskPaper:art.damaskPaper}
export const schema='u8'
import {material as scenePaint} from "./mesh/mesh.js"
export const shader=scenePaint(surfaces,textures,0,{recolor:Object.keys(surfaces),wear:.09,fragment:`
 let q=vec2f(c.at.x+c.at.z,c.at.y);
 let grime=bellNoise(q*vec2f(5.,.7))*.6+bellNoise(q*vec2f(66.,5.))*.4;
 s.color*= (.55+.48*smoothstep(.32,.68,grime))*(.54+.46*smoothstep(.1,1.5,c.at.y));
 s.emissive*=.22+grime*grime*1.5;
`})
export function mesh(m,lod,t){build(m,g=>{
 const {B,L,S,R,line,r,frame}=kitOf(g),pi=Math.PI, A=[-1,1],flip=t.cinderrow===1, h=flip?8:9, brick=flip?'#915849':'#726963',roof='#303039',fine=lod<=1
 function sash(x,y,z,warm=false,hh=2.25){
  L(x,y,z,0,()=>{
   S('bs');B(0,-hh/2,0,1.89,.17,.45,ash);B(0,hh/2,0,1.77,.21,.31,cream)
   S('bi',.48,.21,.3);g.emissive(warm?'#ffab62':'#83aed8',warm?.67:.047)
   B(0,0,0,1.42,hh,.071,'#20202a');g.emissive(null);S()
   for(let i of fine?[-1,0,1]:[0]){B(i*.71,0,.03,i?.13:.06,hh,.16,edge);B(0,i*hh*.21,.05,1.4,.064,.11,wood)}
   if(fine&&r()<.23)line(-.94,-.34,.93,.27,.18,.24,.08,trim)
  })
 }
 function peak(x,y,z,w,rise,d){L(x,y,z,0,()=>{
  S('bb',2);g.color(brick)
  for(let a of A)g.tri([-w,0,a*d/2],[w,0,a*d/2],[0,rise,a*d/2])
  g.quad([-w,0,d/2],[w,0,d/2],[w,0,-d/2],[-w,0,-d/2])
  for(let a of A){S('bi');line(a*(w+.18),-.21,0,rise+.1,0,.23,d+.52,roof);S();line(a*(w+.18),-.28,0,rise+.04,d/2+.29,.16,.1,cream)}
 })}
 S('bo',2,.42);B(0,-.081,0,21,.2,14,wood);B(0,3.97,0,21,.22,14,trim)
 for(let a of A){
  S('bb',2);B(a*10.34,h/2,0,.32,h,14,brick);B(a*5.8,h/2,6.83,9.4,h,.34,brick)
  L(a*10.51,0,0,a*pi/2,()=>{
   S('bb',2);g.color(brick).tri([-7,h,0],[7,h,0],[0,h+4,0]);for(let x of [-4,0,4])for(let y of [2,h-2])sash(x,y,0,x===0&&a<0&&y>2)
  })
  S('bs');for(let y of [.32,3.99,h-.18]){B(a*5.8,y,7,9.45,.28,.36,ash);B(a*10.5,y,0,.36,.28,14,ash)}
  S('bi',1.4,.39);g.save().translate(0,h+1.97,a*3.6).rotate(a*.519,0,0);B(0,0,0,22,.23,8.46,roof);g.restore()
  for(let x of [3.4,6.1,8.7])for(let y of [2,h-2])sash(x*a,y,7.04,r()<.19)
  for(let x of [-7,-3,3,7])sash(x,a===1?h-2:2,-7.04,r()<.1)
  S('bb',2);let x=a*8.7,top=h+(flip?5:6);B(x,h+1,-1.9,1.38,4.2,1.14,brick);B(x,top-1.5,-1.9,1.42,3,1.17,brick);B(x,top,-1.9,1.65,.24,1.45,ash)
  for(let j of A)R([x+j*.35,top,-1.9],[x+j*.35,top+.74,-1.9],brick,.26,.18,7)
  
  S();B(a*1.22,1.56,7,.28,3.12,.75,trim);B(a*2.84,1.58,10,.29,3.15,.29,wood)
  for(let y of [.33,2.98])B(a*2.84,y,10,.5,.51,.5,ash,.029)
  line(a*2.84,2.2,a*1.83,3.19,10,.15,.18,trim)
  L(a*1.08,0,7.05,-a*1.22,()=>{B(-a*.53,1.46,0,1.06,2.91,.09,wood);for(let y of [.81,2.14])frame(-a*.53,y,.051,.88,1.18,.07,.043,trim,0)})
 }
 S('bb',2);B(0,h/2,-6.84,20.37,h,.32,brick);B(0,(h+3)/2,6.84,2.2,h-3,.32,brick)
 sash(0,h-2,7.045,true)
 let X=flip?5:-5
 peak(X,h-.1,4.04,4,5,6.15);sash(X,h+1.46,7.16,true,2)
 for(let a of A){let x=-X+a*1.75;S('bb');B(x,h+.72,5,2.52,1.5,3.2,brick);peak(x,h+1.44,5,1.26,1.76,3.2);sash(x,h+.85,6.63,false,1.32)}
 S('bs');B(0,3.25,8.69,6.68,.26,4.03,ash);B(0,-.051,9,6.67,.14,4,ash);peak(0,3.36,8.7,3.22,1.48,3.8)
 if(lod>2)return
 
 S();for(let a of A){B(a*5,3.66,0,.23,.43,13.6,edge);B(a*5,1.8,-4,.34,3.6,.34,wood);B(a*5,1.8,4,.34,3.6,.34,wood)}
 g.save().texture('damaskPaper').color('#b39873').quad([-10,.1,-6.65,0,2],[10,.1,-6.65,12,2],[10,3.84,-6.65,12,0],[-10,3.84,-6.65,0,0]);g.restore()
 B(0,.55,-6.59,20,1.1,.09,edge);B(0,1.1,-6.52,20,.11,.13,trim)
 for(let x of [-6,0,6]){B(x,2.35,-6.49,2.05,2.15,.14,trim);let u=(x===0?.5:0),v=flip?.5:0;g.save().texture('bellArt').color(cream).quad([x-.91,1.4,-6.41,u,v+.5],[x+.91,1.4,-6.41,u+.5,v+.5],[x+.91,3.3,-6.41,u+.5,v],[x-.91,3.3,-6.41,u,v]);g.restore()}
 g.save().texture('sarouk').color(cream).quad([-2,.025,-6,0,0],[2,.025,-6,1,0],[2,.025,6,1,1],[-2,.025,6,0,1]);g.restore()
 for(let a of A){S();let x=5*a;B(x,.88,0,3.75,.14,1.85,wood,.035);for(let i of A)for(let j of A)R([x+i*1.61,0,j*.71],[x+i*1.61,.86,j*.71],edge,.064,.125,8)
 for(let i=0;i<8;i++)L(x+r()*2-1,.99+i*.084,0,r(),()=>B(0,0,0,.34,.084,.52,i%2?trim:edge))
 S('bv');for(let z of [-4,4])for(let i of A){let cage=Array.from({length:25},(_,k)=>r()*.48);g.color('#918370').parametric((u,v)=>{let k=Math.round(u*22);return [x+i*(.15+u*(1.7-v*.86)),.06+cage[k]*(1-v)+3.53*v,z+(cage[k]+4*cage[k+1]+cage[k+2])/6]},22,3)}
 }
 S('bi');R([0,3.94,4],[0,2.98,4],lead,.024,.024,6);R([0,3,4],[0,2.76,4],gold,.14,.4,12);g.emissive('#ffcc7b',2).sphere([0,2.71,4],.13,10)
})}

;$run.rule=2;$module("cinderrow.js",$m,{"game":true});
