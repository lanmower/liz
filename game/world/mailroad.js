import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./mailroad.js";$run.rule=3;import {material as scenePaint} from "./mesh/mesh.js"

import {build as bakeShared,material} from "./stoneBudget.js"
import {route,slope,obstacles} from "./mileage.js"
export {attributes} from "./mesh/mesh.js"
export const schema={batch:"u16"}
export const surfaces={tarmac:'cdn/texture-gravel.png.pbr.json',turf:'cdn/texture-dark-damp-forest-soil-dead-leaves-moss.png.pbr.json',roadOak:'cdn/texture-oak.png.pbr.json',bar:'cdn/texture-iron.png.pbr.json'}
function enamel(word,small){let p=new OffscreenCanvas(512,224),c=p.getContext('2d');c.fillStyle='#1c3435';c.fillRect(0,0,512,224);c.lineWidth=4;c.fillStyle=c.strokeStyle='#e1daac';c.strokeRect(10,10,492,204);c.textAlign='center';c.font='bold 51px Georgia,serif';c.fillText(word,256,91,460);c.font='34px Georgia,serif';c.fillText(small,256,164,446);return p}
export const textures={turnpike:{source:[enamel('MERCY HALT','Relief train    W'),enamel('SLOW','ROAD WORKS'),enamel('THE WEIR','Single carriageway'),enamel('MERCY HALT','Keep west'),enamel('WINDMERE','Keep to the road')]}}
export const shader=scenePaint(surfaces,textures,0,{recolor:Object.keys(surfaces),fragment:`
 let p=c.at;let v=bellNoise(p.xz*2.45);let bed=bellNoise(p.xz*.613+v*.24);
 if(p.y>.048 && p.y<.089){
  let wet=smoothstep(.49,.8,.64*bed+.36*v);
  let ripple=sin(71.*length(fract(p.xz*2.4)-.5)-camera.time*13.);
  s.color*=mix(.87,.34,wet);s.normal=normalize(mix(s.normal,vec3f(.016*ripple,1.,.008*ripple),.46+wet*.48));s.roughness=mix(.59,.142,wet);
  let d=normalize(camera.at-p);let f=1.-saturate(d.y);
  s.emissive+=vec3f(.041,.067,.108)*wet*f*f*(.47+.16*v);
 }else if(raw_==2){
  let moss=smoothstep(.36,.72,bed*.74+v*.26);
  s.color=s.color/(1.+4.4*s.color)*mix(vec3f(.79,.68,.62),vec3f(.39,.61,.34),moss)*(.54+.72*v);
  s.roughness=.32+.5*moss;
 }else{s.color*=.69+.38*bed;}
`})
import {assemble,place} from "./cellKit.js"
export function mesh(m,lod,t){assemble(m,lod,t,t.mailroad.batch,'mailroad',draw)}
function draw(m,lod,t){build(m,g=>{place(g,t);
let i=t.mailroad,start=4+i*44,end=start+44;
function box(x,y,z,w,h,d,b=0){g.box([x-w/2,y,z-d/2],[x+w/2,y+h,z+d/2],b)}
const wood=()=>g.surface('roadOak',.94).color('#5c493c').roughness(.77),steel=()=>g.surface('bar',.77).color('#495051').metalness(.71).roughness(.34),light=(col,w)=>g.surface(null).color(col).emissive(col,w)
function strip(a,b,y,j){let x=-36-j,z=route(j),x2=x-1,z2=route(j+1);g.quad([x,y,z+a],[x2,y,z2+a],[x2,y,z2+b],[x,y,z+b])}
for(let j=start;j<end;j++){
 let x=-36-j,z=route(j),bridge=j>=264&&j<336;
 if(!bridge){g.surface('turf',1.84).color('#434331').metalness(0);strip(-25,25,.015,j)}
 g.surface('tarmac',1.86).color('#484342').roughness(.37).metalness(0);strip(-4.11,4.11,.062,j)
 if(j%6<2){g.surface(null).color('#a69b75');strip(-.053,.053,.066,j)}
 for(let side of [-1,1]){
  g.surface('tarmac',.52).color('#918978');strip(side*4.11,side*(bridge?4.56:5.29),.044,j);g.surface(null).color('#a59b86');strip(side*3.94,side*3.992,.064,j)
  if(!bridge&&j%9===0&&![22,76,233,540,365].some(m=>Math.abs(m-j)<3)){let u=z+side*4.47;wood();box(x,0,u,.148,.87,.124);g.surface(null).color('#998676');box(x,.59,u,.158,.26,.14);g.save();light(side>0?'#ffbb6d':'#fecaa4',.49);box(x+.081,.69,u,.018,.094,.071);g.restore()}
  if(!bridge&&j>10&&j<568&&j%41===0&&(j%2===0?1:-1)===side){let u=z+side*5.52;wood();g.cylinder([x,0,u],[x,5.1,u],.118,.084,7);steel();box(x,4.37,u-side*.67,.075,.081,1.48);box(x,4.11,u-side*1.3,.47,.26,.38,.035);g.save();light('#ffb25b',2.3);box(x,4.02,u-side*1.3,.38,.1,.3,.02);g.restore()}
 }
 let id=[22,76,233,540,365].indexOf(j);if(id>=0){wood();box(x,0,z-5.17,.124,2.44,.127);box(x,1.39,z-5.17,.09,1.07,2.47);g.save().surface(null).color('#ffffff').texture('turnpike',id);g.quad([x+.052,1.405,z-4,0,1],[x+.052,1.405,z-6.34,1,1],[x+.052,2.45,z-6.34,1,0],[x+.052,2.45,z-4,0,0]);g.restore()}
 for(let [s,d] of obstacles)if(j===s){g.save().translate(x,.063,z+2.12*d).rotate(0,Math.atan(slope(j)),0);
 for(let k of [-1,1]){wood();box(0,0,k*1.29,.19,1.34,.18,.014);box(0,0,k*1.29,.96,.111,.27);steel();box(0,1.29,k*1.29,.163,.08,.166);g.save();light('#ff541f',3);g.sphere([0,1.43,k*1.29],[.084,.126,.084],7);g.restore()}
 for(let y of [.36,.86]){wood();box(0,y,0,.13,.32,3.04);for(let a=0;a<12;a++){g.save().translate(0,y+.16,(a-5.5)*.241).rotate(.35,0,0);light(a%2?'#b53e22':'#f3c287',a%2?.08:.38);box(0,-.158,0,.144,.316,.212);g.restore()}}
 g.restore()}
}
})}

function build(m,draw){bakeShared(m,draw,surfaces,textures)}

;$run.rule=2;$module("mailroad.js",$m,{"game":true});
