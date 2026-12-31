import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./deathyard.js";$run.rule=3;import {material as scenePaint} from "./relief.js"

import {build,material} from "./stoneBudget.js"
export {attributes} from "./mesh/mesh.js"
export const schema='bool'
export const surfaces={slab:'cdn/texture-stone.png.pbr.json',wrought:'cdn/texture-iron.png.pbr.json',patinated:'cdn/texture-brass.png.pbr.json',coffin:'cdn/texture-walnut.png.pbr.json'}
function plaque(){const c=new OffscreenCanvas(512,224),p=c.getContext('2d');p.fillStyle='#292622';p.fillRect(0,0,512,224);p.fillStyle=p.strokeStyle='#c1aa72';p.lineWidth=3;for(let i of [9,16])p.strokeRect(i,i,512-2*i,224-2*i);p.textAlign='center';p.font='bold 42px Georgia,serif';p.fillText('SYBIL BELLGRAVE',256,78);p.font='32px Georgia,serif';p.fillText('1842     ✝     1891',256,127);p.font='italic 29px Georgia,serif';p.fillText('If I ring, do not leave me.',256,180);return c}
export const textures={epitaph:{source:plaque()}}
export const shader=scenePaint(surfaces,textures,0,{recolor:Object.keys(surfaces),fragment:`
 let l=c.local; let run=bellNoise(l.xz*7.+l.y*.55);
 let fleck=bellNoise(l.xz*54.+l.y*32.);
 let crust=smoothstep(.6,.91,.38*fleck+.55*run+.23*max(c.normal.y,0.));
 s.color*=mix(vec3f(.34,.39,.35),vec3f(1.),smoothstep(.02,.39,l.y))*(.76+.37*run);
 s.color*=mix(vec3f(1.),vec3f(.27,.43,.22),crust);
`})
export function mesh(m){build(m,g=>{
const box=(x,y,z,w,h,d,b=.012)=>g.box([x-w/2,y,z-d/2],[x+w/2,y+h,z+d/2],b),stone=()=>g.surface('slab',1.24).color('#7a776a').metalness(0).roughness(.65),brass=()=>g.surface('patinated',.26).color('#ac8351').metalness(.71).roughness(.33),iron=()=>g.surface('wrought',.63).color('#393836').metalness(.58).roughness(.45)
stone();box(0,.003,0,1.68,.15,2.98,.033);box(0,.16,0,1.46,.093,2.77,.021);box(0,.235,0,1.34,.32,2.62,.023);box(0,.53,0,1.54,.115,2.82,.03)
for(let i of [-1,1]){
 for(let j of [-1,0,1]){stone();box(i*.685,.228,j*1.17,.104,.32,.19);brass();g.torus([i*.751,.36,j*1.17],[1,0,0],.067,.013,12)}
 stone();box(i*.608,.62,-1.129,.187,1.5,.289,.025);box(i*.608,2.09,-1.129,.246,.129,.332,.014);g.cylinder([i*.608,2.2,-1.13],[i*.608,2.73,-1.13],.157,.012,6)
}
stone();box(0,.625,-1.16,1.19,1.42,.247,.035);g.save().translate(0,2.,-1.16);g.extrude([[-.69,-.03],[-.69,.13],[-.48,.17],[-.38,.35],[0,.6],[.38,.35],[.48,.17],[.69,.13],[.69,-.03]],.295,.022);g.restore();
box(0,2.41,-1.16,.118,.77,.155);box(0,2.874,-1.16,.461,.119,.155)
brass();box(0,1.86,-.999,1.04,.49,.091);g.save().surface(null).texture('epitaph').metalness(0).color('#ffffff').quad([-.50,1.88,-.947,0,1],[.5,1.88,-.947,1,1],[.50,2.329,-.947,1,0],[-.50,2.329,-.947,0,0]);g.restore()

for(let i=-2;i<=2;i++){g.surface('coffin',.63).color('#492d20').roughness(.39).metalness(0);box(.221*i,.631,.156,.217,.088,2.113,.009)}
brass();box(0,.72,.16,.052,.017,.846,.003);box(0,.72,-.055,.406,.017,.053,.003)
for(let z of [-.76,.48,1.085]){iron();box(0,.717,z,1.136,.024,.064,.006);brass();for(let s of [-1,1])g.sphere([s*.49,.742,z],.026,7)}

iron();for(let s of [-1,1]){box(.365*s,.63,1.09,.089,1.38,.089);g.tube([[.365*s,1.56,1.09],[.33*s,1.71,1.09],[.22*s,1.81,1.09],[.09*s,1.86,1.09]],.025,7);brass();g.sphere([.365*s,2.048,1.09],.073,9);iron()}
box(0,1.88,1.09,.927,.094,.112);brass();g.cylinder([0,.735,1.09],[0,1.398,1.09],.012,.013,7);g.torus([0,1.12,1.09],[0,0,1],.108,.016,16);g.cylinder([0,.724,1.09],[0,.8,1.09],.098,.08,12)
for(let s of [-1,1])for(let i=0;i<4;i++){let x=s*(.59+i%2*.081),z=.9-i*.19,h=.113+.16*Math.abs(Math.sin(12*i+s));g.save().surface(null).color('#dfc797').metalness(0);g.cylinder([x,.645,z],[x,.645+h,z],.046,.041,9);g.color('#fbad41').emissive('#ff801e',4).sphere([x,.676+h,z],[.015,.047,.016],8);g.restore()}
})}

;$run.rule=2;$module("deathyard.js",$m,{"game":true});
