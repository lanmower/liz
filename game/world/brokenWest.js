import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./brokenWest.js";$run.rule=3;

import {build} from "./mesh/mesh.js"
export {attributes} from "./mesh/mesh.js"
export {shader,surfaces,textures} from "./gardenIron.js"
export const schema='bool',bounds=[1.4,5,2.3]
export function mesh(m){build(m,g=>{
 const rust='#653e2b',iron='#303638',bare='#b49a79'
 
 function P(z,y,x=0){let u=z/1.72,v=Math.max(0,y-.35)/1.9,b=Math.sin(u*Math.PI)
 return [x+.118*v*(1-u)-.084*b,y-.107*u-.068*b*(.35+v),z-.86+.037*v]}
 function rail(points,w,c=iron){g.color(c).tube(points,[[-w*.42,-w*.5],[w*.42,-w*.5],[w*.5,-w*.42],[w*.5,w*.42],[w*.42,w*.5],[-w*.42,w*.5],[-w*.5,w*.42],[-w*.5,-w*.42]],false)}
 function fin(p,d){g.save().translate(...p).rotate(d,0,0);g.color(iron).cylinder([0,-.022,0],[0,.015,0],.046,.046,8);g.hull([[0,.167,0],[.022,.06,0],[-.022,.06,0],[0,.057,-.045],[0,.057,.045],[0,0,0]]);g.restore()}
 g.surface('bi',.5).metalness(.68).roughness(.36)
 for(let y of [.21,.42,1.02,1.63,1.76]){
 for(let [lo,hi] of (y<1.6?[[.045,1.675]]:[[.045,.671],[1.046,1.675]])){
 let pts=[]
 for(let j=0;j<=22;j++){let z=lo+(hi-lo)*j/22,b=y>1.6?Math.max(0,1-Math.abs(z-.86)/.555)**2:0;pts.push(P(z,y-b*(z<.86?.7:.43),(z<.86?1:-1)*b*.19))}
 rail(pts,.054);if(y>1.6){let tip=lo<1?pts[22]:pts[0];g.color(rust).sphere(tip,[.031,.034,.03],7)}
 }}
 for(let i=0;i<=10;i++){
 let z=.06+.16*i,h=1.94+.28*Math.sin(i*Math.PI/10),k=i-5
 let [dx,dz,dy]=({3:[.056,-.068,-.095],4:[.13,-.223,-.36],5:[.045,-.083,-.87],6:[-.116,.296,-.43],7:[-.049,.079,-.12]})[i]||[0,0,0]
 let pts=[];for(let y of [.11,.42,.82,1.02])pts.push(P(z,y))
 for(let j=1;j<=8;j++){let f=j/8;pts.push(P(z+dz*f*f,1.02+(h+dy-1.02)*f,dx*f*f))}
 rail(pts,i%10?.029:.083);let end=pts[pts.length-1];if(i!==5)fin(end,Math.atan2(2*dz,h+dy-1.02));else g.color(bare).sphere(end,.019,7)
 if(i<10)for(let y of [.31,1.695])if(y<1||i<3||i>6)g.color(iron).torus(P(z+.08,y),[1,0,0],.06,.009,10)
 if(i%2&&k!==0)g.color(iron).torus(P(z,1.31),[1,0,0],.148,.013,16)
 }
 for(let y of [.35,1.56]){
 g.color(rust).cylinder(P(0,y-.11),P(0,y+.11),.061,.061,10)
 for(let s of [-1,1]){let p=[];for(let j=0;j<=8;j++)p.push(P(.081*j,y,.042*s));rail(p,.052,iron);for(let z of [.067,.223,.386,.546])g.color(iron).sphere(P(z,y,.071*s),.017,8)}
 }
 for(let s of [-1,1]){
 for(let z of [.38,1.34])for(let sign of [-1,1]){
 const pt=(d,h)=>P(z+sign*d,h,s*.031);let path=[pt(0,.428),pt(.03,.56),pt(.17,.62)]
 for(let k=0;k<=16;k++){let a=k*.34,r=.148-.0066*k;path.push(pt(.155+Math.sin(a)*r,.797-Math.cos(a)*r))}
 g.color(iron).tube(path,.012,6);g.color(rust).sphere(path[18],.019,8)
 }
 for(let z=.06;z<1.69;z+=.32)for(let y of [.21,1.02])g.sphere(P(z,y,s*.031),.014,7)
 }
 g.save().translate(...P(1.524,1.04)).rotate(.13,0,-.14).color(iron).box([-.045,-.145,-.135],[.045,.145,.135],.007)
 g.surface(null).metalness(.8).roughness(.36);for(let s of [-1,1]){g.color('#ae813c').cylinder([0,0,0],[s*.056,0,0],.097,.093,16);g.torus([s*.09,.11,-.05],[1,0,0],.073,.013,12);g.color('#171310').sphere([s*.056,0,0],.027,8)}g.restore()
 
 g.color(iron).torus([.083,.197,.034],[.81,.55,0],.148,.013,16)
 rail([[.083,.08,-.47],[.13,.082,-.22],[.18,.086,.16],[.208,.073,.35]],.033);fin([.208,.073,.35],1.59)
})}

;$run.rule=2;$module("brokenWest.js",$m,{"game":true});
