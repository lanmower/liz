import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./kit.js";$run.rule=3;import {cook352} from "./recipe352.js"
import {finishPass} from "./finish.js"
import {build,material} from "./mesh/mesh.js"
export {attributes} from "./mesh/mesh.js"
export const schema='u8'
import {capture} from "./octSource.js"
export const shader=capture(material({}, {},0,{...finishPass,vertex:`if(kit(k)==4.){let gust=vec2f(sky30_wx281(camera.thing),sky30_wz281(camera.thing));let h=v.at.y+.5;let push=gust*h*h*size_y(k)*(.018+.007*sin(camera.time*3.+at_x(k)));c.at+=vec3f(push.x,0.,push.y);}` }))
export function mesh(m,l,t){build(m,g=>{
let k=t.kit%16,low=t.kit>=16
if(k===10)g.color("#429bff").emissive("#429bff",.75).torus([0,0,0],[0,1,0],.54,.018,48)
else cook352(g,k,8,low,false)
})}

;$run.rule=2;$module("kit.js",$m,{"game":true});
