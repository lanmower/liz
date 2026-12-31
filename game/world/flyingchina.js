import{destroy,module as $module}from"../../spawn/core/world.mjs";import{run as $run}from"../../spawn/core/run.mjs";import*as $m from"./flyingchina.js";$run.rule=3;
import {build,material} from "./mesh/mesh.js"
export {attributes} from "./mesh/mesh.js"
export const schema='u8'
export const local=true
export function step(t){destroy(t)}
export const surfaces={fairGold:'cdn/texture-brass.png.pbr.json'}
export const shader=material(surfaces,{},0,{recolor:['fairGold'],fragment:`let spot=bellNoise(c.local.xy*7.1);s.color*=.8+spot*.3; s.emissive+=s.color*vec3f(.18,.114,.09);`})
export function mesh(m,l,t){build(m,g=>{
 let k=t.flyingchina
 if(k===1){g.color('#e8dabe').roughness(.21).lathe([[0,-.49],[.41,-.53],[.47,-.54],[.43,-.45],[.68,-.26],[.87,.08],[.92,.39],[.91,.49],[.87,.49],[.78,.04],[.45,-.39],[0,-.39]],32);g.torus([.92,.05,0],[0,0,1],.38,.071,22);g.color('#602024').lathe([[0,.281],[.852,.28]],32);g.surface('fairGold',.4).color('#dc9f44').metalness(.65);for(let y of [.38,.49])g.torus([0,y,0],[0,1,0],.922,.024,24);for(let i=0;i<20;i++){g.rotate(0,.314159,0);g.color(i%2?'#6a2921':'#2c6058').sphere([0,.2,.879],[.091,.14,.032],8)}
 g.surface(null).color('#ffead1').sphere([0,.42,0],.43,18);g.color('#35130a').sphere([0,.56,.35],.202,12);g.emissive('#ffab23',2).sphere([0,.6,.504],.076,10)
 }else if(k===2){g.color('#290e09').tube([[.04,-2.6,.42],[.08,-1.65,.15],[-.19,-1.1,0],[0,-.62,0]],.008,4);g.color('#aa171b').roughness(.16).lathe([[0,-.74],[.075,-.72],[.035,-.65],[.26,-.42],[.4,-.16],[.45,.15],[.4,.37],[.29,.52],[.11,.6],[0,.61]],16);g.color('#1a0d16');for(let a of [-1,1])g.sphere([a*.158,.091,.414],[.082,.138,.036],9);g.tube([[-.18,-.129,.36],[0,-.22,.386],[.18,-.122,.36]],.025,6)
 }else if(k===3){g.surface('fairGold',.5).metalness(.82).color('#f3c266');g.cylinder([0,-.7,0],[0,3.2,0],.055,.055,10);for(let y of [-.62,2.98])g.sphere([0,y,0],.13,10)
 }else if(k===4){g.surface('fairGold',.27).color('#c97b28').metalness(.78).emissive('#ffbb50',.46).lathe([[0,-.056],[.47,-.055],[.49,.005],[.47,.05],[0,.05]],20);g.torus([0,.062,0],[0,1,0],.395,.03,20);g.surface(null).color('#781212').sphere([0,.036,0],[.227,.091,.216],10)
 }
})}

;$run.rule=2;$module("flyingchina.js",$m,{"step":"each","game":true});
