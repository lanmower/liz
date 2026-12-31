import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./lostScore.js";$run.rule=3;import {build,material} from "./mesh/mesh.js"
export {attributes} from "./mesh/mesh.js"
export const schema='u8'
export const local=true
export const textures={eScore:{source:'cdn/value.d120cbc1e17339b9952c4e3f04c16f4ae05561f91f16156eb9da93c9e97c60e2.png',bumpScale:.00033}}
export const shader=material({},textures,0,{fragment:`s.emissive+=s.color*vec3f(.22,.143,.071)*(.83+.17*sin(camera.time*3.));`})
export function mesh(m,l,t){build(m,g=>{
 const onWall=t.lostScore===1
 if(onWall){g.color('#453126').box([-.026,-1.33,-.068],[.026,-.192,-.012],.006);g.color('#624023').box([-.19,-1.323,-.21],[.19,-1.25,.19],.021);g.color('#453126').box([-.177,-.243,-.033],[.177,.243,0],.008);g.color('#987242').metalness(.7).cylinder([0,.186,0],[0,.186,.022],.014,.009,14)}
 g.texture('eScore').color('#fff').roughness(.85).metalness(0).parametric((u,v)=>[(u-.5)*.31,(.5-v)*.416,.006+.003*Math.sin(u*14+v)*Math.sin(v*4)**2+.034*u**8*v**6+.009*(1-u)**9*v],12,8)
})}

;$run.rule=2;$module("lostScore.js",$m,{"game":true});
