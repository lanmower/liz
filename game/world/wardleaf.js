import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./wardleaf.js";$run.rule=3;import {build,material} from "./mesh/mesh.js"
export {attributes} from "./mesh/mesh.js"
export const schema={open:'bool',swing:'f32'}
export const surfaces={iron:'cdn/texture-iron.png.pbr.json'}
export const shader=material(surfaces,{},0,{recolor:['iron']})
export function mesh(m){build(m,g=>{
const dark='#202928',teal='#385952',white='#c3c3a8',iron='#554337';g.surface('iron',1).roughness(.41).translate(.71,0,0).scale(.86,.91,1)
function B(x,y,z,w,h,d,c){g.color(c).box([x-w/2,y-h/2,z-d/2],[x+w/2,y+h/2,z+d/2],.009)}
B(0,1.37,0,1.65,2.72,.12,dark);B(0,1.29,.07,1.45,2.54,.08,teal);B(0,1.81,.13,.63,.57,.06,'#090e11');for(let i=-2;i<=2;i++)B(i*.108,1.8,.17,.025,.63,.03,iron);B(.48,1,.2,.34,.06,.1,white);for(let i of [-1,1]){g.save().translate(0,1,.25).rotate(0,0,.38*i);B(0,0,0,1.94,.15,.06,iron);g.restore()}
})}

;$run.rule=2;$module("wardleaf.js",$m,{"game":true});
