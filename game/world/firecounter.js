import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./firecounter.js";$run.rule=3;
import {build,material} from "./mesh/mesh.js"
export {attributes} from "./mesh/mesh.js"
export const schema='u8'
export const local=true
export const surfaces={flBrass:'cdn/texture-brass.png.pbr.json',flIron:'cdn/texture-iron.png.pbr.json',flWood:'cdn/texture-walnut.png.pbr.json'}
let board=new OffscreenCanvas(512,128),p=board.getContext('2d');p.fillStyle='#681c19';p.fillRect(0,0,512,128);p.fillStyle=p.strokeStyle='#ffe6a9';p.lineWidth=4;p.strokeRect(6,6,500,116);p.font='bold 49px Georgia';p.textAlign='center';p.fillText('THE FIRE EATER',256,66);p.font='bold 26px Georgia';p.fillText('✦   MIND YOUR EYEBROWS   ✦',256,104)
export const textures={stoveSign:{source:board}}
export const shader=material(surfaces,textures,0,{recolor:Object.keys(surfaces),fragment:`let rust=bellNoise(c.local.xy*21.+c.local.z*8.);s.color*=.58+.57*rust;s.roughness+=.14*rust;s.emissive+=s.color*.068;`})
export function mesh(m,l,t){build(m,g=>{
 let iron=()=>g.surface('flIron',.32).color('#47403a').metalness(.82).roughness(.38),brass=()=>g.surface('flBrass',.28).color('#ce8f43').metalness(.76).roughness(.28),wood=()=>g.surface('flWood',.57).color('#8e5541').metalness(0).roughness(.57)
 function B(x,y,z,w,h,d,b=.005){g.box([x-w/2,y-h/2,z-d/2],[x+w/2,y+h/2,z+d/2],b)}
 function tube(a,b,r,u=r,y=0){g.cylinder([0,y,a],[0,y,b],r,u,16)}
 if(!t.firecounter){wood();for(let i=-2;i<=2;i++)B(0,.91,i*.178,2.24-i*.016,.089,.171,.013);for(let a of [-1,1]){wood();for(let b of [-1,1]){g.save().translate(a*.85,.43,b*.31).rotate(b*-.15,0,a*.076);B(0,0,0,.13,.92,.11,.012);g.restore()}B(a*.85,.796,0,.19,.16,.88,.016);iron();for(let z of [-.36,-.18,0,.18,.36])g.sphere([a*.86,.954,z],.019,8);B(a*.85,.23,0,.12,.07,.85);wood();B(a*1,.94,-.34,.08,1.87,.09);brass();g.sphere([a*1,1.94,-.34],.081,10)}
 B(0,1.77,-.35,2.26,.53,.12,.019);g.surface(null).color('#fff').metalness(0).texture('stoveSign').emissive('#ffbb63',.18).quad([-1.07,1.52,-.28,0,1],[1.07,1.52,-.28,1,1],[1.07,2.01,-.28,1,0],[-1.07,2.01,-.28,0,0]);g.texture(null);g.emissive('#ff6316',4);for(let j=-6;j<=6;j++)g.sphere([j*.172,2.05,-.326],.028,7);return}
 iron();tube(-.47,.23,.049);brass();tube(-.51,-.34,.093,.064);tube(-.575,-.51,.074,.093);iron();tube(-.585,-.573,.065);wood();B(0,-.084,.12,.075,.238,.117,.022);B(0,-.076,-.16,.066,.19,.075,.021);iron();B(0,0,.082,.167,.158,.314,.029);g.color('#96291b');tube(-.094,.196,.099,.099,.09);brass();for(let i of [-.06,.164])tube(i,i+.018,.106,.106,.09);for(let i=0;i<10;i++)tube(-.32+i*.021,-.311+i*.021,.063);for(let a of [-1,1]){g.tube([[0,.11,.2],[a*.12,.13,.23],[a*.142,0,.07],[a*.134,-.043,-.23],[a*.07,0,-.38]],.014,8);g.sphere([a*.079,.054,-.455],.024,9)}
 g.save().translate(0,.112,.216);g.cylinder([0,0,0],[0,0,.04],.083,.082,20);g.surface(null).color('#fff1bb').metalness(0).emissive('#ffda78',.28);tube(.04,.044,.067);g.color('#251712').tube([[0,0,.046],[.042,.035,.046]],.004,5);g.restore();g.surface(null).color('#ff7924').emissive('#ff641a',6);tube(-.59,-.591,.046);for(let a of [-1,1])g.sphere([a*.078,.06,-.467],.019,8)
})}

;$run.rule=2;$module("firecounter.js",$m,{"game":true});
