import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./assembly352.js";$run.rule=3;import {cook352,recipe352} from "./recipe352.js"
import {build,material} from "./mesh/mesh.js"
import {capture} from "./octSource.js"
import {finishPass} from "./finish.js"
export {attributes} from "./mesh/mesh.js"
export const schema={kind:'u8',steps:'u8',solid:'bool',solo:'u8',explode:'bool',tweaks:'i16[]'}
export const shader=capture(material({}, {},0,{...finishPass,vertex:`if(assembly352_kind(k)==4.){let gust=vec2f(sky30_wx281(camera.thing),sky30_wz281(camera.thing));let h=v.at.y+.5;let push=gust*h*h*size_y(k)*(.018+.007*sin(camera.time*3.+at_x(k)));c.at+=vec3f(push.x,0.,push.y);}`}))
export function mesh(m,l,t){let s=t.assembly352;build(m,g=>cook352(g,s.kind,s.steps,false,s.solid,s.tweaks,s.solo,s.explode))}

;$run.rule=2;$module("assembly352.js",$m,{"game":true});
