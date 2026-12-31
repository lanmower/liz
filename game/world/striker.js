import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./striker.js";$run.rule=3;
import {build,material} from "./mesh/mesh.js"
import {surfaces as stock,beam,rnd} from "./stuff.js"
export {attributes} from "./mesh/mesh.js"
export const schema='u8',bounds=18,pointerEvents='none'
export const buffers={strikerPose:new Float32Array([1,0,0,0])}
export const surfaces={strikeOak:stock.beamwood,strikeRust:'cdn/texture-iron.png.pbr.json'}
const red='#ad2820',blue='#176068',gold='#deb05a',bone='#ffdfa3',iron='#403632'
function litho(){let d=new OffscreenCanvas(1024,1024),c=d.getContext('2d');c.textAlign='center';c.textBaseline='middle';['THE WIDOW MAKER','✦   TRY YOUR MIGHT   ✦','FLEA','VICAR','COOK','OX','MOTHER','DEATH'].forEach((t,i)=>{let y=i*128;c.fillStyle=i%2?'#12444a':'#801e15';c.fillRect(0,y,1024,128);c.fillStyle=c.strokeStyle=gold;c.lineWidth=5;c.strokeRect(10,y+7,1004,114);c.strokeRect(20,y+14,984,100);c.font=`bold ${i<2?86:104}px Georgia,serif`;c.fillStyle='#220609';c.fillText(t,515,y+75,910);c.fillStyle=bone;c.fillText(t,512,y+69,910);for(let x of [48,976]){c.beginPath();c.arc(x,y+64,11,0,7);c.fill()}});for(let i=0;i<13000;i++){c.fillStyle=i%4?'#190f0b77':'#b3815177';c.fillRect(1024*rnd(i),1024*rnd(i+900),1+11*rnd(i+78),1+4*rnd(i+88))}return d}
export const textures={strikerInk:{source:litho()}}
export const shader='var<uniform> strikerPose:vec4f;\n'+material(surfaces,textures,0,{recolor:['strikeOak','strikeRust'],vertex:`
let id=striker(k);let a=select(select(0.,-strikerPose.x,id==1.),strikerPose.z,id==3.);
let base=select(vec2f(1.18,1.),vec2f(0.,6.93),id==3.);let r=mat2x2f(cos(a),sin(a),-sin(a),cos(a));
c.at=toWorld(vec3f(r*(c.local.xy-base)+base+vec2f(0.,select(0.,strikerPose.y,id==2.)),c.local.z),k);
c.normal=vec3f(r*c.normal.xy,c.normal.z);`,fragment:`
let p=c.local.xy+c.local.z*vec2f(.76,.14);let grain=bellNoise(p*vec2f(42.,3.));let scale=bellNoise(p*69.);let peel=smoothstep(.55,.69,.45*grain+.28*scale+.27*bellNoise(p*5.));
if(s.emissive.r<1.){s.color=mix(s.color,vec3f(.135,.039,.011)*grain,peel)*(.55+.55*scale)*(.4+.6*smoothstep(0.,.92,p.y));s.roughness+=peel*.4;s.emissive+=s.color*.24;}
else{s.emissive*=1.+strikerPose.w*1.8-.85*step(.88,sin(camera.time*13.))*step(.66,grain);}`})
export function mesh(m,lod,o){build(m,g=>{
 const M=(c,w=false)=>g.color(c).surface(w?'strikeOak':'strikeRust',1.2).roughness(w?.52:.29).metalness(w?.01:.48).emissive(null)
 function B(c,x,y,z,w,h,d,b=.012){M(c,true).box([x-w/2,y-h/2,z-d/2],[x+w/2,y+h/2,z+d/2],b)}
 function rod(c,a,b,r){M(c).cylinder(a,b,r,r,10)}
 function lamp(x,y,z,i){rod(iron,[x,y,z-.055],[x,y,z],.053);let on=rnd(i+50)>.28;g.surface(null).color(on?bone:'#342c22').emissive(on?i%4?'#ffaf50':'#ff4822':null,on?10:0).sphere([x,y,z+.034],.051,7)}
 function panel(i,x,y,z,w,h){B(iron,x,y,z,w+.05,h+.05,.075);let P=(u,v)=>[x+w*(u-.5),y+h*(.5-v),z+.039,u,(i+.01+.98*v)/8];g.save();g.surface(null).color('#ffffff').emissive(null).texture('strikerInk').quad(P(0,1),P(1,1),P(1,0),P(0,0));g.restore()}
 if(o.striker===1){M('#c58545',true).cylinder([-.15,1,1.47],[1.48,1,1.47],.052,.043,12);for(let j=0;j<8;j++)rod(iron,[.29+j*.037,1,1.47],[.32+j*.037,1,1.47],.057);g.translate(0,1,1.47);M(red,true).lathe([[0,-.29],[.158,-.29],[.177,-.26],[.2,0],[.177,.26],[.158,.29],[0,.29]],24);for(let s of [-1,1])M(gold).lathe([[.177,.16*s],[.191,.166*s],[.189,.23*s],[.177,.237*s]],24);return}
 if(o.striker===2){g.translate(0,.68,.38);M(gold).lathe([[.04,-.16],[.13,-.16],[.16,-.12],[.16,.12],[.13,.16],[.04,.16]],20);g.surface(null).color(red).emissive('#ff4517',8).lathe([[.163,-.06],[.163,.06]],20);return}
 if(o.striker===3){g.translate(0,6.93,.38);M(gold).lathe([[.09,0],[.16,-.13],[.42,-.18],[.53,-.28],[.59,-.65],[.69,-.88],[.84,-1],[.84,-1.065],[.73,-1.065],[.52,-.72],[.39,-.31],[0,-.24]],36);for(let [r,h] of [[.54,-.32],[.58,-.59],[.69,-.88],[.835,-1.03]])M('#ffc771').torus([0,h,0],[0,1,0],r,.023,28);rod(iron,[0,0,0],[0,-1.13,0],.046);M(iron).sphere([0,-1.13,0],.141,16);return}
 for(let s of [-1,1]){B(iron,s*1.15,.11,0,.24,.22,3.56);B(blue,s*.58,3.55,-.26,.23,7.1,.34);M(red,true);beam(g,[s*1.18,.2,-1.58],[s*.57,4.72,-.29],.17,.19,.015);beam(g,[s*1.16,.24,1.01],[s*.65,2.78,-.22],.13,.13,.01)}
 for(let j=0;j<12;j++)B(j%3?blue:'#825139',0,.233,-1.58+j*.3,2.85,.108,.29)
 B(red,0,2.96,-.04,1.26,5.4,.17);B(iron,0,2.95,.067,.4,5.21,.07);rod(gold,[0,.31,.38],[0,5.69,.38],.034)
 for(let s of [-1,1]){B(gold,s*.6,2.97,.065,.054,5.32,.062);for(let j=0;j<21;j++){B(bone,s*.34,.82+.208*j,.064,j%4?.17:.31,.034,.044,.003);lamp(s*.6,.72+.227*j,.15,j+41*s)}for(let j=0;j<6;j++)panel(2+j,s*1.01,1.01+.78*j,.165,.91,.213)}
 B(blue,0,5.46,.06,3.15,.58,.64);panel(0,0,5.47,.408,3.04,.43);B(red,0,7,.03,2.3,.21,1);for(let j=-6;j<=6;j++)lamp(.166*j,7,.59,j);for(let s of [-1,1]){let a=[s*.63,5.62,-.22];for(let j=1;j<=14;j++){let t=j/14,b=[s*(.63+.77*Math.sin(t*3.14)),5.62+t*1.39,-.22];rod(gold,a,b,.064);lamp(...[b[0],b[1],-.12],j+18*s);a=b}M(gold).sphere([s*.94,7.2,.09],.136,12)}
 B(blue,0,.44,1.07,.49,.28,1.74);rod(iron,[0,.55,1.47],[0,.68,1.47],.26);rod(red,[0,.68,1.47],[0,.71,1.47],.22);B(red,1.18,.63,1.47,.35,.74,.46);rod(gold,[1.18,1,1.17],[1.18,1,1.76],.114);panel(1,0,.39,1.935,2.65,.32)
})}

;$run.rule=2;$module("striker.js",$m,{"game":true});
