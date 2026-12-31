import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./lasttram.js";$run.rule=3;
import {material,build} from "./mesh/mesh.js"
export {attributes} from "./mesh/mesh.js"
export const schema='bool'
const panel=new OffscreenCanvas(512,92),ctx=panel.getContext('2d');ctx.fillStyle='#0c1717';ctx.fillRect(0,0,512,92);ctx.fillStyle='#ffdda5';ctx.font='bold 57px Georgia';ctx.textAlign='center';ctx.fillText('7   BELLGRAVE',256,66)
export const textures={tramBoard:{source:panel}}
export const surfaces={saltIron:'cdn/texture-iron.png.pbr.json',tramOak:'cdn/texture-oak.png.pbr.json'}
export const shader=material(surfaces,textures,0,{recolor:Object.keys(surfaces)})
export function mesh(m){build(m,g=>{
 function box(x,y,z,w,h,d,r=0){g.box([x-w/2,y-h/2,z-d/2],[x+w/2,y+h/2,z+d/2],r)}
 let red='#702028',pearl='#dabb87',coal='#292328'
 g.surface('saltIron',1.05).color(coal).metalness(.52);box(0,.62,0,10.76,.44,2.15,.083)
 for(let x of [-4,-2.6,2.6,4])for(let d of [-1,1])g.cylinder([x,.45,d*.65],[x,.45,d*.82],.37,.37,12)
 g.color(red);box(0,1.28,0,11.46,1.26,2.48,.175);g.color(pearl);box(0,1.85,0,11.53,.13,2.51,.051)
 for(let y of [1.95,4.08]){
  g.color(pearl);box(0,y+1.48,0,11.45,.42,2.48,.131);g.color(coal);box(0,y+1.74,0,11.71,.17,2.71,.075)
  if(y<2){g.color(red);box(0,y+1.97,0,11.48,.37,2.49,.084)}
  for(let d of [-1,1]){
   for(let i=-5;i<=5;i++){
    g.surface('tramOak',.73).color('#8a5738');box(i,y+.59,d*1.19,.133,1.52,.09,.014)
    if(i===5)continue
    g.save().surface(null).color('#403730').emissive('#ffbc62',.18+.39*Math.sin(i*2.34+y)**2);box(i+.5,y+.61,d*1.16,.93,1.37,.056);g.restore()
    box(i+.5,y+.94,d*1.19,1,.047,.096)
    if((i*17+d)%3===0){g.color(coal);g.sphere([i+.47,y+.55,d*1.2],[.14,.18,.025],8);g.sphere([i+.46,y+.17,d*1.2],[.31,.32,.035],9)}
   }
   g.color(pearl);for(let x of [-5.36,5.36])box(x,y+.69,d*1.17,.69,1.48,.13,.033)
   box(d*5.64,y+.67,0,.14,1.45,2.26);g.save().surface(null).color('#211c20').emissive('#ffac49',.18);box(d*5.72,y+.65,0,.06,1.22,2.02);g.restore();box(d*5.76,y+.66,0,.09,1.37,.092)
  }
 }
 g.save().surface(null).color('#fff').texture('tramBoard').emissive('#ffbc71',.21);g.quad([5.81,3.51,1.08,0,1],[5.81,3.51,-1.08,1,1],[5.81,3.91,-1.08,1,0],[5.81,3.91,1.08,0,0]);g.restore()
 g.color(coal);box(5.8,.83,0,.5,.21,2.45,.07);g.cylinder([5.71,1.31,0],[5.86,1.31,0],.32,.27,16);g.save().surface(null).color('#ffe4ae').emissive('#ffd08b',5).sphere([5.85,1.31,0],[.12,.22,.22],12);g.restore();g.cylinder([1,5.88,0],[-3,7.1,0],.046,.046,7);g.cylinder([-26,7.1,0],[18,7.1,0],.025,.025,6)
})}

;$run.rule=2;$module("lasttram.js",$m,{"game":true});
