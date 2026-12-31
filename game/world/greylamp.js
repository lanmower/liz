import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./greylamp.js";$run.rule=3;import {material as scenePaint} from "./mesh/mesh.js"

import {build,material} from "./mesh/mesh.js"
export {attributes} from "./mesh/mesh.js"
export const schema='u8'
export const surfaces={saltIron:'cdn/texture-iron.png.pbr.json'}
const labels=[['SALT COAST','ROAD ENDS'],['NORTH MOOR','COAST ROAD  •  A7'],['SALT REACH','WATCH FOR SPRAY'],['QUEEN’S DOCK','GREYHAVEN   850 m'],['GRAND HOTEL','TRAMWAY     •     WEST'],['MERCY HALT','GREYHAVEN   2½ km']]
export const textures={havenSign:{source:labels.map(([a,b])=>{let c=new OffscreenCanvas(768,240),p=c.getContext('2d');p.fillStyle='#0a3237';p.fillRect(0,0,768,240);p.lineWidth=6;p.fillStyle=p.strokeStyle='#fff0c9';p.strokeRect(10,10,748,220);p.strokeRect(20,20,728,200);p.textAlign='center';p.font='bold 82px Georgia';p.fillText(a,384,116,656);p.font='bold 42px Georgia';p.fillText(b,384,187,650);return c})}}
export const shader=scenePaint(surfaces,textures,0,{recolor:['saltIron'],fragment:`
if(greylamp(c.thing)==1.){
 let h=c.at.y;
 let lens=length(s.emissive)>.4 && h<4.3;
 if(lens){let rib=.5+.5*cos(h*241.);s.emissive*=.39+.29*rib+.24*abs(c.normal.y);}
 else if(h<5.2){
 let cast=vec3f(.09,.18,.19)*exp(-abs(h-3.14)*6.)+vec3f(.25,.073,.027)*exp(-abs(h-3.98)*7.);
 s.emissive+=s.color*(vec3f(.31,.36,.44)+cast*4.);
 s.roughness=.28+.19*bellNoise(c.at.xy*13.);
 }
}`})
export function mesh(m,lod,t){build(m,g=>{
 let k=t.greylamp,box=(x,y,z,w,h,d,b=0)=>g.box([x-w/2,y-h/2,z-d/2],[x+w/2,y+h/2,z+d/2],b)
 const black=()=>g.surface('saltIron',1.1).color('#283435').metalness(.74).roughness(.34),brass=()=>g.color('#aa8455').metalness(.7).roughness(.27)
 black()
 if(k>=2){
  for(let w of [-5.99,5.99]){g.cylinder([0,0,w],[0,7.91,w],.17,.112,9);box(0,.32,w,.6,.72,.6,.06);g.cylinder([0,4.8,w],[0,6.08,w*.56],.077,.077,8)}
  for(let y of [6.05,7.57])box(0,y,0,.17,.16,12.04)
  for(let w=-5.5;w<5.5;w+=1.1)g.cylinder([0,6.1,w],[0,7.56,w+1.02],.056,.056,5)
  box(.17,6.84,0,.26,2.12,6.55,.05)
  g.save().surface(null).color('#ffffff').metalness(0).emissive('#baebd9',.11).texture('havenSign',k-2)
  g.quad([.307,5.84,3.18,0,1],[.307,5.84,-3.18,1,1],[.307,7.84,-3.18,1,0],[.307,7.84,3.18,0,0]);g.restore()
  for(let d of [-1,1]){box(.38,7.99,d*2,.8,.12,.27);g.save().surface(null).color('#ffeeae').emissive('#ffdf98',2.8);box(.64,7.89,d*2,.22,.07,.57);g.restore()}return
 }
 g.lathe([[.32,0],[.32,.29],[.245,.33],[.207,.83],[.154,1.04],[.151,1.18],[.094,1.26],[.065,5.53],[.104,5.59],[.053,5.82],[0,5.95]],10)
 g.save();brass();for(let y of [.34,1.17,4.22,5.49])g.cylinder([0,y,0],[0,y+.07,0],y<1?.255:y<2?.16:.108,undefined,10);g.restore()
 let v=k?1.62:0;g.tube([[0,4.52,0],[0,5.25,-.44],[v*.48,5.65,-1.13],[v,5.58,-1.64],[v,5.39,-1.64]],.061,7)
 g.cylinder([v,5.23,-1.64],[v,5.47,-1.64],.42,.09,10)
 g.save().surface(null).color('#ffeec7').emissive('#ffcd82',6);g.sphere([v,5.14,-1.64],[.31,.19,.31],10);g.restore()
 if(k){g.save().translate(0,3.56,0);box(0,0,0,.59,1.37,.57,.076)
  for(let n=0;n<4;n++){g.rotate(0,Math.PI/2,0);for(let i=0;i<3;i++){let y=.42-.42*i;g.save().surface(null);let lit=i===(n%2?2:0),c=['#ff3c17','#ffad2f','#48ffbd'][i];g.color(lit?c:'#202323').emissive(c,lit?4:.018).sphere([0,y,.272],[.153,.153,.07],9);g.restore();box(0,y+.17,.35,.36,.034,.23,.011)}}g.restore()}
})}

;$run.rule=2;$module("greylamp.js",$m,{"game":true});
