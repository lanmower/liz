import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./funeraltoy.js";$run.rule=3;
import {build,material} from "./mesh/mesh.js"
export {attributes} from "./mesh/mesh.js"
export const schema='bool',local=true
export const shader=material({}, {},0,{fragment:`s.emissive+=s.color*.12;`})
export function mesh(m,l,t){build(m,g=>{
 let lead=t.funeraltoy;g.color('#281e28').lathe([[0,.064],[.125,.062],[.116,.106],[.052,.27],[.073,.315],[0,.343]],12);g.color('#ded0ac').sphere([0,.397,0],[.098,.112,.099],14);g.color('#1a161b').lathe([[0,.46],[.143,.457],[.144,.47],[.091,.48],[.103,.576],[0,.578]],16);g.color('#792620').lathe([[.1,.48],[.105,.51]],14)
 for(let s of [-1,1]){g.color('#161519').sphere([s*.043,.411,-.087],[.022,.028,.018],9);g.sphere([s*.06,.04,0],[.037,.046,.064],9);g.color('#422e39').cylinder([s*.063,.31,0],[s*.127,.212,-.06],.033,.024,8);g.color('#fce2bd').sphere([s*.126,.204,-.06],.022,9)}
 g.color('#160d0f').sphere([0,.354,-.096],[.024,.019,.01],8)
 if(lead){g.color('#563821').cylinder([.122,.173,-.066],[.158,.56,-.158],.009,.009,6);g.color('#ffe7ba').emissive('#ff8f29',3).sphere([.156,.497,-.15],[.066,.102,.066],12)}
})}

;$run.rule=2;$module("funeraltoy.js",$m,{"game":true});
