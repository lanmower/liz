import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./nestbox.js";$run.rule=3;import {build} from "./mesh/mesh.js"
import {kitOf} from "./bellart.js"
export {attributes} from "./mesh/mesh.js"
export {surfaces,textures,coat as shader} from "./bellart.js"
export const schema='bool'
export function mesh(m){build(m,g=>{
 const {B,S,L,R}=kitOf(g);S('bo',.64,.72)
 B(0,0,-.1,.22,.79,.29,'#593627',.01);B(0,-.205,.198,.51,.042,.46,'#8a5636',.006)
 let blue='#54888a',ivory='#e5c588'
 B(0,.002,.2,.413,.396,.34,blue,.006)
 g.save().translate(0,0,.024).color(blue).extrude([[-.207,.2],[.207,.2],[0,.385]],.345,.003);g.restore()
 for(let s of [-1,1]){
 L(.143*s,.271,.2,0,()=>{B(0,0,0,.388,.041,.486,'#8d3927',.006);B(0,-.012,.244,.39,.049,.026,ivory,.004)},-.71*s)
 for(let j=0;j<3;j++)B(s*(.076+j*.049),0,.371,.003,.373,.003,'#355856')
 for(let j=0;j<7;j++){let a=j*.897;g.color('#f4e2b7').sphere([s*.13+.032*Math.sin(a),-.093+.032*Math.cos(a),.374],[.015,.016,.003],8)}
 g.color('#eca430').sphere([s*.13,-.093,.376],[.022,.022,.003],9)
 }
 R([0,.094,.37],[0,.094,.379],'#090807',.075,.075,28);g.color(ivory).torus([0,.094,.38],[0,0,1],.077,.009,26);R([0,-.043,.371],[0,-.043,.514],ivory,.014,.012,10)
})}

;$run.rule=2;$module("nestbox.js",$m,{"game":true});
