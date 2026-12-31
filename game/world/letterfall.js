import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./letterfall.js";$run.rule=3;import {material as scenePaint} from "./mesh/mesh.js"
import {build,material} from "./mesh/mesh.js"
export {attributes} from "./mesh/mesh.js"
export const schema='u8'
const pages=new OffscreenCanvas(1024,640),c=pages.getContext('2d');let seed=163;const rnd=()=>((seed=seed*16807%2147483647)/2147483647)
for(let i=0;i<3;i++){
c.save(); c.translate(i*340,0);let grad=c.createRadialGradient(170,300,45,170,300,365);grad.addColorStop(0,'#ede0bc');grad.addColorStop(1,'#a77d57');c.fillStyle=grad;c.fillRect(0,0,340,640);c.fillStyle='#6039161c';for(let k=0;k<9000;k++)c.fillRect(rnd()*340,rnd()*640,rnd()*3,rnd()*4);c.fillStyle='#392c23';c.font='bold 29px serif';c.fillText(['BELLGRAVE','In Memoriam','Admission'][i],59,77);c.strokeStyle='#4b3328';c.strokeRect(16,20,307,596);c.font='italic 22px serif';c.fillText(['My dear Elizabeth,','November 1891','Patient No. 36'][i],39,134);c.lineWidth=2.3;for(let y=172;y<537;y+=23){c.beginPath();c.moveTo(37,y);for(let x=37;x<295-rnd()*30;x+=6){if(rnd()<.2)c.moveTo(x+6,y);else c.bezierCurveTo(x+9,y-rnd()*20,x-1,y+12*rnd(),x+6,y)}c.stroke()}c.fillStyle='#73251e';c.font='italic 26px serif';c.fillText(['Do not wake her.','Mother','Transferred'][i],84,578);c.restore()}
export const textures={fallenInk:{source:pages}}
export const shader=scenePaint({},textures,0)
export function mesh(m,l,t){build(m,g=>{let n=t.letterfall;function page(x,z,a,i,y=0){g.save().translate(x,y+.003,z).rotate(0,a,0).texture('fallenInk').color('#eee6dc').roughness(.93).parametric((u,v)=>[(u-.5)*.244,.002*Math.abs(v-.5)+.029*u**6*(1-v)**4+.009*(1-u)**8*v**5,(v-.5)*.337,(i*340+2+336*u)/1024,.005+.99*v],8,8);g.restore()}
page(0,0,.34*n,n%3);if(n!==2)page(-.24,.1,-.67,n%2,.004);if(n===1||n===4){page(.29,-.21,.74,2);page(.07,.08,-.05,0,.009);page(-.4,-.36,2.1,1)}
if(n!==3){g.save().translate(.306,.004,.145).rotate(0,-.4,0);g.color('#a38157').box([-.102,-.003,-.066],[.102,0,.066]);g.color('#c9ac7c').tri([-.102,.002,-.066],[.102,.002,-.066],[0,.003,.027]);g.color('#81221d').roughness(.34).cylinder([0,.003,.018],[0,.009,.018],.023,.02,14);g.color('#b84f38').torus([0,.009,.018],[0,1,0],.014,.002,14);g.restore()}
if(n%2){g.save().translate(-.18,.006,-.19).rotate(0,.43,0).metalness(.78).roughness(.35).color('#ac8044');g.torus([0,0,0],[0,1,0],.022,.005,16);g.cylinder([.02,0,0],[.12,0,0],.005,.004,8);for(let x of [.093,.11])g.box([x,-.003,0],[x+.009,.003,.022]);g.restore()}
})}

;$run.rule=2;$module("letterfall.js",$m,{"game":true});
