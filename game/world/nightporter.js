import{module as $module,time}from"../../spawn/core/world.mjs";import{run as $run}from"../../spawn/core/run.mjs";import*as $m from"./nightporter.js";$run.rule=3;
import {build} from "./mesh/mesh.js"
import {material} from "./oddweather.js"
export {attributes} from "./mesh/mesh.js"
export const schema='u8'
export const shader=material({}, {},0,{vertex:`
 if(v.at.y<.31&&abs(v.at.x)<.258&&abs(v.at.z)<.19){c.local.z+=sign(v.at.x)*.14*sin(camera.time*8.)*(1.-v.at.y*2.6);}
 if(v.at.y>.77){c.local.y+=.021*sin(camera.time*16.);}
`,fragment:`s.emissive+=s.color*.22;`})
export function mesh(m,l,t){build(m,g=>{
 let k=t.nightporter,ink='#242337',fur=['#8abf66','#eda768','#b3bdd8'][k],coat=['#e69d33','#a53744','#3b77a9'][k],trim='#d9c176',milk='#F6E9D4';function b(c,x,y,z,w,h,d){g.color(c).box([x-w/2,y-h/2,z-d/2],[x+w/2,y+h/2,z+d/2],.012)}
 function o(c,x,y,z,d){g.color(c).sphere([x,y,z],d,10)}
 function L(c,a,w,r){g.color(c).cylinder(a,w,r,r,7)}
 g.color(coat).lathe([[0,.28],[.222,.29],[.231,.4],[.217,.62],[.16,.72],[0,.76]],12);g.color(ink).lathe([[.226,.45],[.231,.51]],12);o(fur,0,.89,0,[.284,.259,.24]);
 for(let a of [-1,1]){
 L(ink,[a*.119,.34,0],[a*.119,.079,0],.066);o('#513529',a*.119,.066,-.046,[.099,.07,.13]);L(coat,[a*.164,.67,0],[a*.272,.47,-.163],.078);o(fur,a*.272,.462,-.176,.074);o(fur,a*.24,1.041,0,[.115,.17,.083]);o(milk,a*.105,.933,-.211,.098);o(ink,a*.105,.928,-.281,[.051,.063,.041]);o(ink,a*.11,.675,-.186,.039)}
 o(ink,0,.83,-.241,[.067,.043,.039]);o(coat,0,1.11,0,[.286,.12,.274]);b(ink,0,1.072,-.236,.391,.035,.25);o(trim,0,1.124,-.257,.048)
 if(!k){L('#ae7543',[.27,1.17,.02],[.27,.07,-.346],.021);b('#784725',.27,.116,-.346,.37,.07,.147);for(let j=-5;j<=5;j++)L(milk,[.27+.033*j,.09,-.346],[.27+.04*j,.026,-.416],.022)}
 if(k===1){b('#603425',-.316,.28,-.19,.17,.27,.43);b(trim,-.316,.316,-.19,.188,.031,.45);b(milk,.29,.51,-.3,.24,.17,.022);g.color(ink).tube([[.18,.59,-.32],[.29,.49,-.32],[.4,.59,-.32]],.009,5)}
 if(k===2){b(ink,0,.45,-.221,.61,.031,.036);for(let a of [-1,1]){L(ink,[.26*a,.45,-.2],[.26*a,.13,-.65],.015);for(let j of [-.49,-.89])g.color(ink).torus([.27*a,.14,j],[1,0,0],.123,.027,12)}b('#db8247',0,.34,-.71,.55,.28,.66);for(let i=0;i<7;i++)o(i%2?'#83ad59':'#bb2723',.14*Math.sin(i*2),.52,-.71+.19*Math.cos(i),.112)}
})}
export function step(t,dt=$run.dt){if(!t.homeLot||Math.abs(t.homeLot[1]-t.at.z)>8)t.homeLot=[t.at.x,t.at.z,t.at.z*.17];let [x,z,a]=t.homeLot,s=time.now*.42+a,r=1.04+t.nightporter*.38;t.at.x=x+Math.sin(s)*r;t.at.z=z+.78*Math.sin(s*2);t.rotation.y=Math.atan2(-r*Math.cos(s),-1.56*Math.cos(2*s))}

;$run.rule=2;$module("nightporter.js",$m,{"step":"each","game":true});
