import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./sideshowRow.js";$run.rule=3;import {build,material} from "./mesh/mesh.js"
import {wear} from "./sideshow.js"
export {attributes} from "./mesh/mesh.js"
export const schema='u8'
const paints=['#b22420','#167172','#cf5924','#65344a','#18575e'],cream='#ffe1ac',gold='#d59445',black='#281b1b'
function prints(){let a=new OffscreenCanvas(1024,1024),p=a.getContext('2d');p.textAlign='center';for(let [i,s] of ['RING  THE  DEAD','LUCKY  DUCK','KISS  THE  PIG','LAST  BREATH','THE  EVIL  EYE','3  THROWS   •   1 PENNY','NO  REFUNDS','PLEASE   DO   NOT   BITE','WIN  A  SOUL','I  SEE  YOU'].entries()){
 p.save();p.translate(512,100*i+50);p.fillStyle=paints[i%5];p.fillRect(-512,-50,1024,100);p.strokeStyle=gold;p.lineWidth=4;p.strokeRect(-505,-45,1010,90);p.font='bold 88px serif';p.scale(810/p.measureText(s).width,1);p.fillStyle=black;p.fillText(s,3,33);p.fillStyle=cream;p.fillText(s,0,29);p.restore()}
 for(let i=0;i<8900;i++){p.fillStyle=i%3?'#20100455':'#ffd58966';p.fillRect(i*719%1023,i*527%1019,2,1+(i%13===0?14:0))}return a}
export const textures={grinPress:{source:prints()}}
export const shader=material({},textures,0,{fragment:wear})
export function mesh(m,lod,t){build(m,g=>{
 let k=t.sideshowRow,c=paints[k],seed=k+718,r=()=> (seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296
 let M=(a,e=0)=>g.color(a).emissive('#ffcf84',e).metalness(a===gold?.62:.03)
 let B=(a,x,y,z,w,h,d,b=0)=>M(a).box([x-w/2,y-h/2,z-d/2],[x+w/2,y+h/2,z+d/2],b)
 let O=(a,x,y,z,w,h=w,d=w,e=.13)=>M(a,e).sphere([x,y,z],[w,h,d],9)
 let C=(a,p,q,w)=>M(a).cylinder(p,q,w,w,7)
 function sign(i,y,w,h){let z=2.24;B(black,0,y,z,w+.09,h+.09,.09,.021);let p=(u,v)=>[w*(u-.5),y+h*(.5-v),z+.05,u,(i*100+1+v*98)/1024];g.save();M('#ffffff',.89).texture('grinPress').quad(p(0,1),p(1,1),p(1,0),p(0,0));g.restore();for(let s of [-1,1])O(gold,s*w*.46,y,z+.05,.049)}
 B(black,0,1.57,-2.15,7.62,3.42,.12);B(black,0,.44,1.64,7.7,1,.88)
 for(let i=-15;i<=15;i++){let x=i*.245;B(i%3?c:'#754231',x,1.53,-2.04,.241,3.28,.114);if(i!==k-8)B(i%3?c:cream,x,.42,2.12,.235,1+r()*.1,.1)}
 for(let s of [-1,1]){for(let z of [-2,2]){let x=s*3.68;C(c,[x,0,z],[x,3.17,z],.124);for(let y of [.17,1.16,2.63,3])C(gold,[x,y,z],[x,y+.106,z],.139)}
 B(c,s*3.71,.46,0,.1,1.05,4);C('#824625',[s*3.71,.7,-2],[s*3.71,2.94,1.91],.079);B(c,s*2.61,3.53,2,.11,1.32,.13)}
 B('#825035',0,1,1.76,7.86,.14,1.26,.023);B(gold,0,.976,2.397,7.79,.028,.028)
 for(let i=-9;i<=9;i++){let x=i*.41,a=i%2?cream:c,h=(i===k-5?.81:.33)+r()*.083
 M(a,.16).parametric((u,v)=>[x+.41*(u-.5),3.09+(1-Math.abs(v*2-1))**1.8*(1.05+k*.13)+.04*Math.sin(u*6.28),v*4.76-2.38],4,10)
 M(a).parametric((u,v)=>[x+.41*(u-.5),3.11-v*h*(.61+.39*Math.sin(u*3.14)),2.38+v*.06*Math.cos(u*6.28)],6,2)
 let Y=2.89-.39*Math.cos(i*.4)**2;C(black,[x,3,2.21],[x,Y,2.21],.018);O(gold,x,Y,2.21,.045,.061,.045);O(cream,x,Y-.099,2.21,.062,.091,.062,i===k||i===-4?0:6)
 }
 sign(k,3.66,6.34,.73);sign(k+5,.55,3.49,.41)
 for(let j=0;j<2;j++){
 let y=1+j*.83;B('#92572e',0,y-.066,-.94,7.2,.114,.7,.019);B(gold,0,y-.09,-.58,7.22,.04,.045)
 for(let i=-4;i<=4;i++){if(r()<.14)continue;let x=i*.771,a=[cream,gold,'#bb3131','#77bfb9'][Math.floor(4*r())];g.save().translate(x,y,-.9).rotate(0,r()-.5,i===k-j?.31:0)
 if(k===0){M(a,.25).lathe([[.13,0],[.143,.034],[.13,.38],[.057,.49],[.054,.59],[.073,.61],[.072,.66],[0,.668]],9);B(cream,0,.26,.12,.16,.167,.024)}
 if(k===1){O('#ffc438',0,.19,0,.29,.186,.18);O('#ffc438',.084,.412,.057,.168);O('#ff571d',.176,.39,.205,.136,.043,.102);O(black,.064,.453,.225,.033)}
 if(k===2){let pink=i===1?'#754532':'#ee927d';O(pink,0,.274,0,.327,.284,.25);O('#d45a62',0,.236,.219,.15,.113,.078);for(let s of [-1,1]){O(pink,s*.21,.506,0,.094,.14,.065);O(black,s*.056,.24,.292,.027);O(black,s*.149,.363,.204,.039)}}
 if(k===3){O(a,0,.39,0,.24,.318,.24);C(gold,[0,0,0],[0,.108,0],.02)}
 if(k===4){for(let j=0;j<5;j++)C([c,cream,c,cream,black][j],[0,.36,j*.03],[0,.36,j*.03+.03],.34-.064*j);O(cream,.034,.382,.159,.019)}g.restore()
 }}
 for(let i=0;i<6;i++){let x=-3.19+i*.37; if(k===0)M(gold).torus([x,1.09,1.9],[0,1,0],.15,.021,12);else O(i%2?c:cream,x,1.176,2,.107)}
 for(let i=0;i<4;i++){g.save().translate(2.66,1.07+i*.053,1.83).rotate(0,r()-.5,0);B('#92653c',0,0,0,1.09,.05,.274);g.restore()}
})}

;$run.rule=2;$module("sideshowRow.js",$m,{"game":true});
