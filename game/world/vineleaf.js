import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./vineleaf.js";$run.rule=3;import {build,material} from "./mesh/mesh.js"
import {rainivy} from "./rainivy.js"
import {surfaces as kit} from "./stuff.js"
export {attributes} from "./mesh/mesh.js"
export const schema='bool'
export const surfaces={bo:kit.oak}
function leaf(){
 let c=new OffscreenCanvas(384,384),g=c.getContext('2d'),seed=7,r=()=>(seed=seed*16807%2147483647)/2147483647
 let blade=new Path2D('M192 32 Q144 -12 102 22 L48 11 Q61 37 77 51 Q98 75 88 102 Q51 122 6 119 Q21 154 64 184 Q104 204 124 233 Q156 264 192 381 Q203 301 252 236 Q277 203 305 193 Q358 166 379 122 Q300 115 295 103 Q284 85 313 53 L338 15 Q300 24 273 11 Q242 4 192 32')
 g.clip(blade);let grad=g.createLinearGradient(0,0,360,110);grad.addColorStop(0,'#eeeece');grad.addColorStop(.48,'#989b87');grad.addColorStop(.54,'#bdbfa8');grad.addColorStop(1,'#fcf6d9');g.fillStyle=grad;g.fillRect(0,0,384,384)
 function vein(x,y,X,Y,w){g.strokeStyle=w>2?'#fffee4b5':'#ffffe250';g.lineWidth=w;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo((x+X)/2+4,(y+Y)/2+7,X,Y);g.stroke();if(w<1.2)return;for(let j=1;j<=7;j++)for(let s of [-1,1]){let u=j*.11,a=x+(X-x)*u,b=y+(Y-y)*u,l=.07+.13*r();vein(a,b,a+l*(X-x+s*(Y-y)),b+l*(Y-y-s*(X-x)),w*.31)}}
 for(let [x,y] of [[192,380],[4,120],[48,13],[338,14],[380,121],[118,222],[273,218]])vein(192,32,x,y,x===192?8:4.5)
 for(let i=0;i<6500;i++){g.fillStyle=i%2?'#ffdf811f':'#150c0031';g.fillRect(384*r(),384*r(),r()*4,r()*4)}
 g.strokeStyle='#c6a866';g.lineWidth=4;g.stroke(blade)
 
 for(let i=0;i<49;i++){
  let x=384*r(),y=384*r(),s=2+r()*9
  g.fillStyle='#61300685';g.beginPath();g.ellipse(x,y,s,s*.78,r()*3,0,6.29);g.fill()
  g.fillStyle='#e5a25299';g.beginPath();g.arc(x,y,s*.72,0,6.29);g.fill()
  if(i%3===0){g.save();g.globalCompositeOperation='destination-out';g.fillStyle='black';g.beginPath();g.arc(x,y,s*.53,0,6.29);g.fill();g.restore()}
 }
 for(let i=0;i<105;i++){let y=43+r()*289,x=191+(i%2?-1:1)*(381-y)*.44;g.strokeStyle='#47351665';g.lineWidth=.9+r();g.beginPath();g.moveTo(x,y);g.lineTo(x+(x-191)*.22,y-3+r()*14);g.stroke()}
 return c
}
export const textures={hedera:{source:leaf()}}
export const shader=material(surfaces,textures,.45,{recolor:['bo']})
export function mesh(m){build(m,g=>rainivy(g))}

;$run.rule=2;$module("vineleaf.js",$m,{"game":true});
