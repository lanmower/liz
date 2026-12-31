import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./lastfair.js";$run.rule=3;
import {build,material} from "./mesh/mesh.js"
export {attributes} from "./mesh/mesh.js"
export const schema='u8'
const {sin,cos,PI}=Math
export const surfaces={fairwood:'cdn/texture-oak.png.pbr.json',fairiron:'cdn/texture-iron.png.pbr.json',fairflax:'cdn/texture-canvas.png.pbr.json'}
function placard(i){let o=new OffscreenCanvas(1024,256),p=o.getContext('2d'),s=13,R=()=>(s=s*16807%2147483647)/2147483647
 p.fillStyle=i?'#193933':'#792126';p.fillRect(0,0,1024,256);p.strokeStyle='#dbac56';p.lineWidth=7;p.strokeRect(12,13,1000,230);p.lineWidth=2;p.strokeRect(20,21,984,214)
 p.textAlign='center';p.fillStyle='#daa650';p.font='bold 30px Georgia';p.fillText(i?'✦   THE  LAST  DERBY   ✦':'✦   PALMER   &   SONS     •     EST.   1876   ✦',512,58)
 p.font='bold 105px Georgia';p.shadowColor='#110c06';p.shadowOffsetY=8;p.fillStyle='#ffe5a6';p.fillText(i?(i===9?'IX  •  HOME':['','I','II','III','IV','V','VI','VII','VIII'][i]):'MIDNIGHT FAIR',512,162,934)
 p.font='bold 33px Georgia';p.shadowOffsetY=3;p.fillText(i?(i===1?'RING  TO  RACE':'OUTRUN  THE  GRIN'):'ALL  RIDES  FREE     •     NO  REFUNDS',512,216)
 for(let j=0;j<14500;j++){let x=R()*1024,y=R()*256;p.fillStyle=R()<.54?'#1c120e62':'#eed9aa37';p.fillRect(x,y,R()*4,.8+R()*3);if(j%70===0){p.fillStyle='#24120839';p.fillRect(x,y,R()*12,R()*116)}}return o}
export const textures={showBill:{source:Array.from({length:10},(_,i)=>placard(i)),surface:'fairwood',meters:1}}
export const shader=material(surfaces,textures,0,{recolor:Object.keys(surfaces),wear:.33,fragment:`
 let xyz=c.at; let q=vec2f(xyz.x+xyz.z,xyz.y);
 let rust=bellNoise(q*vec2f(7.2,1.5))*.63+bellNoise(q*21.)*.27+bellNoise(q*87.)*.15;
 let crust=smoothstep(.56,.72,rust);let dirt=1.-smoothstep(.05,1.25,xyz.y);
 s.color=mix(s.color,vec3f(.067,.029,.015),.82*crust)*(.57+.66*rust)*(1.-.64*dirt);
 s.roughness=mix(s.roughness,.85,crust);
 let circuit=floor((xyz.x+xyz.z)*.71);let loose=sin(camera.time*4.+circuit*3.21)+sin(camera.time*7.2+circuit);
 s.emissive*=.89+.11*sin(camera.time*12.+circuit)-select(0.,.76,loose>1.64);
`})
export function mesh(m,l,t){build(m,g=>{
 const i=t.lastfair,box=(x,y,z,w,h,d,b=0)=>g.box([x-w/2,y-h/2,z-d/2],[x+w/2,y+h/2,z+d/2],b),wood=(c='#634337')=>g.surface('fairwood',1.1).color(c).roughness(.6).metalness(0),iron=(c='#593326')=>g.surface('fairiron',.57).color(c).roughness(.43).metalness(.57),red='#9e392d',ivory='#dbc285',blue='#34655c';let s=382+i,r=()=>(s=s*16807%2147483647)/2147483647
 function bulb(x,y,z,k=0){let c=['#ffb843','#ff4222','#9dfddf'][k];g.save().surface(null).color(c).emissive(c,r()<.15?0:4.5).sphere([x,y,z],.078,6);g.restore()}
 function post(x,h,w=.32){wood(red);box(x,h*.5,0,w,h+.1,w,.014);for(let j=0;j<h-.46;j+=.94){wood(j<1?'#41261d':ivory);g.quad([x-w*.49,j,w*.51],[x+w*.49,j+.28,w*.51],[x+w*.49,j+.69,w*.51],[x-w*.49,j+.42,w*.51])}
 iron();for(let y of [.25,h-.8,h-.12]){box(x,y,0,w+.048,.114,w+.05,.01);g.sphere([x,y,w*.6],.042,6)}
 iron('#c38837');g.sphere([x,h+.105,0],w*.59,8)}
 if(i===10){for(let d of [-1,1]){wood();box(16*d,3,0,.18,6,.17,.018)}
 for(let k=0;k<2;k++){let row=[];for(let n=-32;n<=32;n++){let x=n*.5,y=5.94-(1-(x/16)**2)*(1.5+.79*k),z=k*.67*sin(n*.09);row.push([x,y,z]);if(!k){if(n%2===0){iron();box(x,y-.08,z,.05,.17,.04);bulb(x,y-.19,z,n%10===0?1:n%6===0?2:0)}}else if(r()>.21){let h=.26+.71*r();g.surface('fairflax',.8).color([red,blue,ivory][(n+33)%3]).metalness(0);g.tri([x-.21,y,z],[x+.21,y,z],[x+.15,y-h,z+.27]);if(r()<.45)g.tri([x-.22,y,z],[x-.15,y,z],[x-.14,y-h-.16,z+.28])}}
 iron('#22241c');g.tube(row,.021,4)}return}
 if(i===11){wood();box(0,.82,0,.14,1.67,.14,.012);iron();box(0,1.55,0,.18,.27,.18);bulb(0,1.76,0,1);wood(red);g.tri([0,1.38,0],[1.06,1.12,.28],[0,.96,0]);return}
 if(i===12||i===13){let w=i===12?2:10;let n=w/2;for(let k=0;k<n;k++){
 let x=-w/2+k*2;wood();box(x,.73,0,.144,1.45,.14);iron();for(let y of [.54,1.16]){if(k<n){wood(k%2?blue:'#6e4d3e');g.save().translate(x,y,0).rotate(0,0,(r()-.55)*.049);box(1,0,0,2.02,.19,.071,.006);g.restore()}iron();box(x,y,0,.044,.05,.184)}}return}
 if(i===14){for(let j=0;j<3;j++){g.save().translate(j===2?.14:j===0?-1:1,j===2?1.4:.46,0).rotate(0,r()*.3,0);g.surface('fairflax',.42).color('#ad8044');box(0,0,0,1.95,.89,1.13,.118);for(let k of [-.57,.54]){g.color('#554035');box(k,0,0,.033,.91,1.14,.01)}for(let k=0;k<102;k++){let x=r()*1.94-.97,y=r()*.77-.38;g.color(k%3?'#cca650':'#9e7437');g.tri([x,y,.57],[x+.09,y+.03,.572],[x-.11,y-.07,.62+r()*.07])}g.restore()}return}
 let w=i?7.1:4,h=i?6.95:5.6
 for(let a of [-w,w]){post(a,h);iron();g.cylinder([a,h-2.6,0],[a*.61,h-.4,0],.085,.085,8);wood();for(let d of [-1,1])g.cylinder([a,.03,d*1.24],[a,2.4,0],.075,.075,7);for(let j=0;j<9;j++)bulb(a,1.25+.42*j,.22,j%2)}
 wood(blue);box(0,h-.58,0,2*w+.38,.34,.28,.03);wood(red);box(0,h-.24,0,2*w+.36,.19,.29,.025)
 for(let j=-18;j<=18;j++)bulb(j*w/18,h-.55,.2,j%3===0?1:0)
 let W=i?4.6:7.28,H=W/4,Y=h-.63
 g.save().translate(0,Y,.36).rotate(0,0,i?.029:-.022);wood();box(0,0,0,W+.12,H+.16,.23,.039);iron('#d69739');for(let a of [-1,1]){box(0,a*(H*.5+.05),.1,W+.2,.11,.1,.025);box(a*W/2,0,.11,.08,H,.09,.02)}
 g.surface(null).texture('showBill',i).color('#ffffff').emissive('#ffbb65',.088).metalness(0);for(let a of [-1,1])g.quad([-W*a/2,-H/2,.129*a,0,1],[W*a/2,-H/2,.129*a,1,1],[W*a/2,H/2,.129*a,1,0],[-W*a/2,H/2,.129*a,0,0]);g.restore()
 for(let j=-10;j<=10;j++)bulb(j*W/21,Y+H*.5+.16,.38)
 if(i){iron('#e7ac49');g.save().translate(0,h-2.33,0);g.lathe([[.42,0],[.57,.04],[.57,.1],[.51,.14],[.38,.31],[.34,.71],[.29,.84],[.1,.91],[.1,1.2]],20);g.sphere([0,-.08,0],.14,10);g.torus([0,.17,0],[0,1,0],.474,.024,24);g.restore()}
})}

;$run.rule=2;$module("lastfair.js",$m,{"game":true});
