import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./funeralfern.js";$run.rule=3;
import {build,material} from "./mesh/mesh.js"
export {attributes} from "./mesh/mesh.js"
export const schema='bool'
export const pointerEvents='none'
const {sin,cos,PI}=Math
function random(s){return ()=> (s=s*16807%2147483647)/2147483647}


function print(kind){
 const sheet=new OffscreenCanvas(256,512),p=sheet.getContext('2d'),r=random(5183+171*kind)
 function line(x,y,u,v,w,c){p.beginPath();p.moveTo(x,y);p.lineTo(u,v);p.lineWidth=w;p.strokeStyle=c;p.stroke()}
 if(kind<4){
  const gold=kind===3
  for(let side of [-1,1])for(let i=0;i<24;i++){
   let t=(i+.28*r())/24,y=423-t*390+side*3,w=(.83+.17*r())*(108+12*sin(t*6))*(1-t**1.9),dy=12+.24*w+10*r()
   if(i>1&&r()<.034)continue
   const dead=gold||r()<.055
   p.save();p.translate(128,y);p.scale(side,1)
   p.beginPath();p.moveTo(0,0)
   for(let a of [-1,1])for(let j=0;j<=26;j++){
    const f=a===1?1-j/26:j/26
    let wide=(j%2?8:11)*(1-f**3)*(1-.3*t)
    p.lineTo(w*f,-dy*(f*.55+f*f*.45)+a*wide)
   }
   const g=p.createLinearGradient(0,0,w,-dy)
   g.addColorStop(0,dead?'#694126':'#39472b');g.addColorStop(.67,dead?'#ae7344':r()<.6?'#808945':'#657947');g.addColorStop(1,dead?'#d9ac72':'#b2b36b')
   p.fillStyle=g;p.fill();line(0,0,w*.93,-dy*.885,1.6,'#ecdc976e');p.restore()
  }
  line(128,512,128,18,4,gold?'#b08351':'#a2a550');line(126,512,126,53,2,'#514435')
 }else if(kind<7){
  for(let j=0;j<59;j++){
   let x=75+r()*106,u=7+242*r(),v=27+225*r()+Math.abs(u-128)*.9,w=2+r()*6
   const g=p.createLinearGradient(0,512,0,v);g.addColorStop(0,'#31271f');g.addColorStop(.58,r()<.4?'#837443':'#596039');g.addColorStop(1,r()<.5?'#d6b983':'#97a05e');p.fillStyle=g
   let b=x+(u-x)*.24
   p.beginPath();p.moveTo(x,512);p.quadraticCurveTo(b,v-43,u,v);p.quadraticCurveTo(b+w,v-36,x+w,512);p.fill()
  }
 }else{
  for(let j=0;j<5;j++){
   let x=38+j*44+r()*9,y=57+r()*122;line(x,314,x,y,3.7,'#aa8652');line(x,314,128+(x-128)*.36,512,4,'#866f46')
   for(let k=-4;k<=4;k++){
    let u=x+k*6,v=y-31-r()*11+k*k*.8;line(x,y,u,v,1.8,'#c69a68')
    for(let l=0;l<9;l++){p.fillStyle=r()<.6?'#f7e2b4':'#c9af84';p.beginPath();p.arc(u+r()*11-6,v-6*r(),1+r()*2.8,0,7);p.fill()}
   }
  }
 }
 return sheet
}
export const textures={fernPrint:{source:Array.from({length:9},(_,i)=>print(i))}}
export const shader=material({},textures,.37,{fragment:`
 let top=smoothstep(.02,.42,c.at.y);
 s.color*=.17+.55*top;
 s.normal=normalize(s.normal+vec3f(0.,.47,0.));
 s.roughness=.53-.19*top;
`})
export function mesh(m){build(m,g=>{
 const r=random(710489)
 function plant(x,z,h,kind){
  const fern=kind===0,seed=kind===2
  const n=fern?8:seed?2:3,phase=r()*7
  for(let i=0;i<n;i++){
   let a=phase+i*(fern?2.4:1.11)+r()*.52,dx=cos(a),dz=sin(a),twist=r()-.5
   let l=h*(.7+.5*r()),lean=fern?.35+i*.08:.07+.3*r(),width=l*(fern?.16+r()*.07:seed?.21:.43)
   g.texture('fernPrint',(fern?0:seed?7:4)+Math.floor(r()*(fern?4:seed?2:3))).color(r()<.45?'#cdc6a8':'#ffffff')
   function edge(t,b){
    let d=lean*l*t*(fern?.44+.56*t:1),w=b*width,k=t*twist*1.7
    let y=l*t*(fern?1.52-(.43+lean*.95)*t:1)-.031
    return [x+dx*d-dz*w*cos(k),y+w*sin(k)*.63,z+dz*d+dx*w*cos(k),.5+b*.5,1-t]
   }
   const steps=fern?5:1
   for(let j=0;j<steps;j++){
    let t=j/steps,u=(j+1)/steps
    g.quad(edge(t,-1),edge(t,1),edge(u,1),edge(u,-1))
   }
  }
 }
 
 function drift(x,z,w,d,count,h){
  for(let j=0;j<count*6;j++){
   let a=r()*PI*2,s=Math.sqrt(r()),u=x+cos(a)*w*s,v=z+sin(a)*d*s
   const k=j<count?0:j<count*5?1:2,H=h*(.66+r()*.45)*(k===1?.58:k===2?1.03:1)
   if(Math.abs(u)<2.27||Math.hypot(Math.abs(u)-2.35,v-26.25)<.73+H*1.24)continue
   if(v>30.32-.4*Math.abs(u)&&v<33.39-.4*Math.abs(u))continue
   if(v>16.6&&v<19.35+(u>0?.43:.125)*Math.abs(u))continue
   if(Math.hypot(u+5.6,v-25)<.86||Math.hypot(u-5.1,v-23)<.87)continue
   plant(u,v,H,k)
  }
 }
 for(const patch of [
 [-3.91,33.04,1.36,.53,11,.68],[-5.98,32.5,1.71,1,7,.53],[3.65,33.18,1.25,.46,9,.59],[5.54,32.5,1.48,.67,7,.71],
 [-3.35,28.12,1.21,.79,13,.76],[3.46,28.04,1.13,.91,8,.63],[-4.65,26.83,.71,1.02,8,.9],[5,26.96,.86,.86,7,.81],
 [-3.71,24.15,1.4,1.44,13,.77],[-5.1,23.31,1.08,.96,8,.68],[4.29,24.48,1.71,1.08,14,.74],[3.39,22.05,1.02,1.41,10,.73],
 [-3.15,21.17,.97,1.32,10,.51],[-3.47,15.41,1.24,1.23,10,.65],[3.47,15.9,1.16,.77,10,.72]
 ,[-3.46,28.79,1.31,.38,8,.52],[-3.28,32.73,.8,.54,7,.83],[3.08,28.9,.83,.49,6,.61],[3.41,32.65,.84,.5,6,.69]
 ])drift(...patch)
})}

;$run.rule=2;$module("funeralfern.js",$m,{"game":true});
