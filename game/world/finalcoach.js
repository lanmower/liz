import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./finalcoach.js";$run.rule=3;
import {build,material} from "./mesh/mesh.js"
export {attributes} from "./mesh/mesh.js"
export const schema='bool',local=true
export const surfaces={carOak:'cdn/texture-walnut.png.pbr.json',carPlate:'cdn/texture-iron.png.pbr.json',carDrape:'cdn/texture-canvas.png.pbr.json'}
export const shader=material(surfaces,{},0,{recolor:Object.keys(surfaces),fragment:`let q=c.local;let wet=bellNoise(vec2f(q.x+q.z,q.y*.21)*18.);s.roughness*=.67+.6*wet;s.color*=.56+.51*wet;`})
export function mesh(m){build(m,g=>{
 const {sin,cos,PI}=Math,black='#272529',oak='#392922',gold='#a78251',iron='#51423b'
 let B=(C,x,y,z,w,h,d,e=.01)=>g.color(C).box([x-w/2,y-h/2,z-d/2],[x+w/2,y+h/2,z+d/2],e)
 g.surface('carOak',.84);B(black,0,.974,0,1.97,.23,4.42,.046);B(gold,0,1.085,0,2,.038,4.44);B(black,0,2.582,.54,2.13,.19,3.53,.049);B(black,0,2.728,.54,1.86,.137,3.34,.03);B(gold,0,2.528,.54,2.16,.047,3.61);B(oak,0,1.294,-1.53,1.56,.127,.67);B(oak,0,1.49,-1.27,1.64,.63,.094)
 B('#754936',0,1.378,.562,.74,.384,2.15,.056);B('#4b342a',0,1.614,.562,.818,.102,2.22,.03);B(gold,0,1.673,.568,.054,.024,.57);B(gold,0,1.673,.647,.32,.024,.05)
 for(let s of [-1,1]){g.surface('carOak',.91);g.color(oak).tube([[s*.765,.99,-1.97],[s*.765,.84,-2.57],[s*.647,.079,-4.73]],.062,8)
 for(let j of [-1.03,.51,2.081]){g.save().translate(.864*s,1.089,j);g.color(black).lathe([[.122,0],[.122,.181],[.085,.24],[.064,1.181],[.122,1.26],[.122,1.43]],12);for(let h of [.16,1.27])g.color(gold).torus([0,h,0],[0,1,0],.106,.019,10);g.restore();g.surface('carDrape',.45);g.color('#3c2023').parametric((u,v)=>[s*(.784+.035*cos(u*36)),2.47-1.31*v,j+(u-.5)*(.45-.24*sin(v*3.71))],20,8);g.surface('carOak',.92)}
 g.surface('carPlate',.73).metalness(.53);for(let d of [-1,1]){let r=d===1?.763:.592,x=s*1.073,z=d*1.487;g.color(iron).torus([x,r,z],[1,0,0],r-.02,.061,28);g.color(oak).torus([x,r,z],[1,0,0],r-.069,.055,24);g.color(gold).cylinder([x-.141,r,z],[x+.141,r,z],.104,.104,14);for(let j=0;j<14;j++){let a=j*PI/7;g.color(oak).cylinder([x,r,z],[x,r+(r-.06)*sin(a),z+(r-.06)*cos(a)],.034,.022,6)}g.color(gold).sphere([s*.898,2.844,d*1.51+.54],.115,10)}
 for(let j=0;j<3;j++)B(gold,s*.383,1.418,.668*j-.124,.053,.064,.148)
 B(iron,s*.79,1.63,-1.96,.25,.443,.25);g.save().surface(null).emissive('#f2a448',1.38);B('#ffe9a9',s*.79,1.63,-2.096,.163,.26,.052);g.restore()}
})}

;$run.rule=2;$module("finalcoach.js",$m,{"game":true});
