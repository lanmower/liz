import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./belfry.js";$run.rule=3;
import {build} from "./stoneBudget.js"
import {kitOf,wood,edge,trim,gold} from "./bellart.js"
export {attributes} from "./mesh/mesh.js"
export {surfaces,textures,coat as shader} from "./bellart.js"
export const schema='u8'
export function mesh(m,l,t){build(m,g=>{
 const {B,L,R,S,r,line}=kitOf(g),k=t.belfry
 function boards(x,X,z,Z){let w=X-x,d=Z-z;S('bo',2,.63);B(x+w*.5,-.17,z+d*.5,w,.248,d,edge);let N=Math.ceil(w/.23);for(let j=0;j<N;j++){S('bw',1.81,.43);B(x+w*(j+.5)/N,-.023,z+.5*d,w/N-.002,.046,d-.002,['#714d38','#5e4231','#684431','#503827'][Math.floor(r()*4)])}}
 if(k===0){boards(-1.719,1.719,63.754,75.0);return}
 if(k===1){boards(-7,7,-8,8);return}
 if(k===2){boards(-7,7,-8,-3.28);boards(-7,7,3.28,8);boards(-7,-2.48,-3.28,3.28);boards(-.4,7,-3.28,3.28);return}
 for(let j=0;j<21;j++){let y=(j+1)*3.8/21,z=-3.28+(j+.5)*6.56/21
 S('bo');B(-1.44,y-.119,z,2.021,.2,.31,wood);B(-1.44,y-.033,z-.014,2.05,.066,.348,trim,.01);S('bv');B(-1.44,y+.004,z,1.272,.012,.313,'#5a2226');B(-1.44,y-.11,z-.164,1.27,.17,.016,'#511820');S('bi',.51,.38,.56);R([-2.171,y+.021,z+.117],[-.71,y+.021,z+.117],gold,.016,.016,7)}
 for(let x of [-2.411,-.469]){S();L(x,0,0,-Math.PI/2,()=>{line(-3.26,.151,3.27,3.88,0,.184,.092,edge);line(-3.26,1.117,3.28,4.91,0,.09,.126,trim,.019)})
 for(let j=0;j<22;j++){let y=.103+j*3.8/21,z=-3.26+j*6.51/21;L(x,y,z,0,()=>{let w=j%7?.045:.087;g.color(wood).lathe([[w,0],[w,.299],[w*1.23,.37],[w*.51,.49],[w,.789],[w,1.03]],7);if(j%7===0)g.color(gold).sphere([0,1.084,0],.087,11)})}}
})}

;$run.rule=2;$module("belfry.js",$m,{"game":true});
