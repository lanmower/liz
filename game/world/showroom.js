import{me}from"../../spawn/net/players.mjs";import{destroy,havingAt as $havingAt,module as $module,spawnAt as $spawnAt,time}from"../../spawn/core/world.mjs";import{pointer}from"../../spawn/device/device.mjs";import{run as $run,site as $site}from"../../spawn/core/run.mjs";import*as $m from"./showroom.js";$run.rule=3;const $s0=$site("showroom.js",37,0),$s1=$site("showroom.js",37,1),$s2=$site("showroom.js",40,2),$s3=$site("showroom.js",43,3);
import {build} from "./mesh/mesh.js"
import {material} from "./oddweather.js"
export {attributes} from "./mesh/mesh.js"
import {sound} from "./sound/sound.js"
export const schema='u8'
const cards=[['MATTRESS PLANET','OPEN   24 / 7      •      SLEEP   FOREVER','#142685','#75ffff'],['$199','ONE OWNER','#ff2861','#ffffbc'],['ROOM   404','PLEASE   DISTURB','#490f25','#ffcf77'],['DRIVE THRU','↙   OPEN  SINCE  1956','#ba241f','#fff091'],['LAST MEAL','BURGER  99¢    •    AIR  $6','#274442','#ffa872'],['00    NOWHERE','NEXT   BUS     9999   MIN','#101927','#ffd121'],['LIVE   CARGO','THIS   SIDE   UP   ↑','#14264f','#fff661']]
function label([a,b,c,d],i){let o=new OffscreenCanvas(768,256),p=o.getContext('2d');p.fillStyle=c;p.fillRect(0,0,768,256);p.strokeStyle=d;p.lineWidth=6;p.strokeRect(9,9,750,238);p.textAlign='center';p.fillStyle='#fffff2';p.font='900 italic 120px sans-serif';p.fillText(a,384,142,717);p.fillStyle=d;p.font='bold 52px monospace';p.fillText(b,384,214,698);if(i===3||i===4)for(let j=0;j<750;j++){p.fillStyle='#360c0650';p.fillRect((j*93.7)%768,(j*323)%256,2+j%7,2+j*j%27)}return o}
export const textures={showroomSign:{source:cards.map(label)}}
export const surfaces={showroomIron:'cdn/texture-iron.png.pbr.json',showroomSheet:'cdn/texture-canvas.png.pbr.json'}
export const shader=material(surfaces,textures,0,{recolor:Object.keys(surfaces),fragment:`
 let fade=.32+.15*s.normal.y; s.emissive+=s.color*fade;
 if(c.at.z>165. && c.at.x<0.){let drip=bellNoise(vec2f(c.at.x+c.at.z,.14*c.at.y)*11.)*.65+bellNoise(c.at.xy*44.)*.35; s.color=mix(s.color,vec3f(.15,.037,.01),smoothstep(.53,.69,drip));s.emissive*=1.-.83*smoothstep(.46,.72,drip);}
 `})
export function mesh(m,l,t){build(m,g=>{
 const k=t.showroom,W='#fffef8',B='#161f38',G='#e9ab45',R='#ee2842',C='#59fffa',A='#ffdb89',sides=[-1,1]
 function paint(c,e=0,f=''){g.surface(f||null,.8).color(c).roughness(f==='showroomSheet'?.78:.31).metalness(c===G?.68:.05).emissive(c,e)}
 function box(c,x,y,z,w,h,d,e=0,b=0,f=''){paint(c,e,f);g.box([x-w/2,y-h/2,z-d/2],[x+w/2,y+h/2,z+d/2],b)}
 function pin(c,x,y,z,h,r,r2=r,e=0,n=10){paint(c,e);g.cylinder([x,y,z],[x,y+h,z],r,r2,n)}
 function sign(i,x,y,z,w,h){box(B,x,y,z+.081,w+.08,h+.08,.16,0,.024);g.save().texture('showroomSign',i).color(W).emissive('#000000',0);g.quad([x+w/2,y+h/2,z,0,0],[x-w/2,y+h/2,z,1,0],[x-w/2,y-h/2,z,1,1],[x+w/2,y-h/2,z,0,1]);g.restore()}
 function bed(x,z,hotel){let c=hotel?'#a00b38':'#273494';box(B,x,.14,z,1.91,.28,2.52);box(c,x,.36,z,2.06,.27,2.65,0,0,'showroomSheet');box(W,x,.72,z,2.1,.46,2.7,0,.086,'showroomSheet');box(hotel?G:C,x,.62,z,2.107,.03,2.707,.27);box(c,x,.968,z-.8,2.1,.04,.68,0,0,'showroomSheet');for(let d of sides){box(W,x+d*.49,1.048,z+.87,.93,.23,.52,0,.104,'showroomSheet');box(hotel?G:C,x,.993,z-.8+d*.29,2,.01,.017,.2)}if(!hotel)sign(1,x,.68,z-1.45,.85,.37)}
 if(k===1){box(W,0,4.6,0,16,.32,12);box('#2137b2',0,2.25,5.87,16,4.5,.23);box('#2246d2',0,4.44,-6,16,2.04,.55);sign(0,0,4.5,-6.34,11,2.1);sign(0,0,2.58,5.55,9,2);box(C,0,3.39,-6,16,.08,.6,4)
 for(let d of sides){box(W,d*7.86,2.2,0,.26,4.4,12);box(W,d*7.1,1.7,-5.9,1.6,3.4,.32);box(B,d*3.9,.17,-5.88,5.6,.34,.18);for(let i=0;i<4;i++)box(i===3?C:B,d*(6.45-i*1.74),1.71,-5.9,.09,3.4,.13,i===3?2:0);for(let z of [-2.45,2.24]){bed(d*3.9,z,false);box(W,d*3.9,4.39,z,4.6,.08,.43,4)}box(C,d*7.67,2.5,0,.16,.13,11.7,2);sign(1,d*7.1,2,-6.16,1.5,.77)}for(let i=-3;i<=3;i++)box('#bcd1ee',i*2,4.414,0,.04,.07,11.8);return}
 if(k===2){let velvet='#9a1037';box(velvet,0,2.32,3.8,8,4.64,.24,0,0,'showroomSheet');for(let y of [.2,3,4.53])box(G,0,y,3.58,8.1,.105,.22,.12,.025);for(let d of sides){for(let i=0;i<4;i++)pin(i===3?G:'#cd2349',d*(3.01+i*.28),0,3.48,4.58,.18);box(G,d*2.65,2.27,3.58,.08,4.54,.14);box('#4c1a28',d*1.92,.4,2.56,.82,.8,.84,0,.03);box(G,d*1.92,.74,2.56,.87,.06,.87);pin(G,d*1.92,.8,2.56,.57,.075);pin(A,d*1.92,1.24,2.56,.43,.35,.2,2)}
 box(G,0,1.19,3.35,2.69,2.35,.19,0,.07);for(let i=-3;i<=3;i++)box('#6b092a',i*.35,1.2,3.21,.35,2.13,.23,0,.078,'showroomSheet');bed(0,1.62,true);sign(2,0,3.74,3.43,3.2,1.05)
 for(let d of sides){pin(G,d*3.8,0,-2.8,4.68,.086);box(G,d*3.8,4.6,.4,.16,.16,6.55)}box(G,0,4.6,-.67,7.65,.18,.2);pin(G,0,2.86,-.67,1.73,.052);pin(G,0,2.81,-.67,.35,.09,.34)
 for(let i=0;i<8;i++){g.save().translate(0,3,-.67).rotate(0,i*Math.PI/4,0);paint(G);g.tube([[0,0,0],[.65,-.1,0],[.96,.1,0],[.96,.26,0]],.032,5);pin(A,.96,.23,0,.28,.102,.024,6,6);pin(W,.65,-.37,0,.27,.01,.071,1,4);g.restore()}
 pin(G,-2,0,-1,.86,.31,.08);pin(W,-2,.85,-1,.07,.62);pin('#154325',-2,.92,-1,.42,.12);pin(G,-2,1.34,-1,.24,.1,.049);pin(A,-2,1,-1,.18,.123);for(let d of sides){pin(G,-2+d*.29,.92,-1,.16,.018);pin(A,-2+d*.29,1.08,-1,.16,.025,.075,.5)}return}
 if(k===3){let iron='showroomIron';box('#e85823',0,.15,0,9,.3,1.72,0,.07,iron);for(let i of [-4,-1,4]){pin(B,i,.26,0,1,.105);pin(A,i,.87,0,.19,.11)}box(R,2,2.1,0,3.2,3.61,.51,0,.04,iron);sign(4,2,2.97,-.37,3,1.43);box(B,2,1.39,-.31,2.94,1.54,.12);for(let i=0;i<7;i++)box(i===4?R:A,2,1.94-i*.18,-.39,2.43-i%3*.34,.043,.023,.9)
 box(R,0,1.26,0,.71,1.94,.67,0,.053,iron);for(let i=0;i<9;i++)box(B,0,1.45+i*.067,-.34,.52,.036,.042);box('#8eff42',0,1.24,-.36,.14,.06,.052,3);pin(R,-2.5,.29,0,5.2,.19);g.save().translate(-2.5,5.13,0).rotate(0,0,.14);sign(3,0,0,-.23,5.73,1.88);for(let d of sides)box('#ff522b',0,d*.99,-.1,6,.068,.3,3);g.restore();return}
 if(k===4){for(let d of sides){pin('#ffc224',d*1.32,0,.41,2.72,.077);box(B,d*.89,.25,.05,.08,.5,.56);box(R,d*1.39,1.77,.41,.12,.14,.13)}for(let i=-2;i<=2;i++){box('#ee7537',0,.52,i*.128,2.36,.079,.111,0,0);box('#ee7537',0,.98+i*.128,.34,2.36,.101,.07,0,0)}box(B,0,2.73,0,3.11,.22,1.71,0,.05);box(W,0,2.59,-.48,2.8,.071,.23,3);sign(5,0,2.16,.23,2.46,.71);return}
 if(k===5){let c='#156bf0';for(let d of sides){box(c,0,1.82+d*1.73,1.8,4,.18,7.1);box(c,d*1.91,1.8,1.8,.16,3.53,7.1);for(let i=0;i<22;i++)box('#2757ab',d*2,1.8,-1.51+i*.312,.1,3.42,.15);g.save().translate(d*1.95,1.83,-1.74).rotate(0,-d*.94,0);box(c,d*.95,0,0,1.9,3.6,.18);for(let i of [.33,1.55])pin('#aac5dc',d*i,-1.8,-.15,3.6,.041);sign(6,d*.96,.46,-.24,1.68,.73);g.restore()}box(c,0,1.8,5.31,4,3.6,.16);box(W,0,3.43,-1.79,3.86,.092,.14,4);return}
 paint('#ffce00',.23);g.sphere([0,.4,.09],[.54,.42,.67],8);g.sphere([0,.86,-.29],.398,8);paint('#ff6814',.18);g.sphere([0,.783,-.665],[.299,.104,.225],6);for(let d of sides){paint('#100a0a');g.sphere([d*.215,.94,-.606],.061,5);paint('#ffb300',.25);g.sphere([d*.447,.42,.15],[.16,.263,.412],6)}
})}
let action,until=0,active=false
export function step(t,dt=$run.dt){const $r=$run.rule,$t=$run.thing;try{if(t.showroom!==5)return
 let body,hand;for(let b of $havingAt($s0, 'avatar','player'))if(b.player===me)body=b;for(let h of $havingAt($s1, 'hand','player'))if(h.player===me)hand=h.hand
 $run.rule=2;if(!body||Math.hypot(body.at.x+52,body.at.z-81)>4.7){if(action){destroy(action);action=null}if(!active)return}
 else {
 if(!action)action=$spawnAt($s2, {text:pointer.touch?'SQUEEZE':'E   •   SQUEEZE',style:'position:absolute;bottom:23%;right:18%;background:#ffd631;color:#301720;font:bold 14px sans-serif;padding:18px;border-radius:30px',press:{}})
 if((action.press.pressed||hand?.use.pressed)&&time.now>until){until=time.now+2.7;active=true;sound('cdn/sfx-loud-rubber-duck-squeak.mp3',body)}
 }
 if(!active)return;active=time.now<until;for(let d of $havingAt($s3, 'showroom')){$run.thing=d;if(d.showroom===6){let u=Math.max(0,until-time.now);d.rotation.z=.33*Math.sin(u*15+d.at.z)*Math.min(1,u*4);d.at.y=(d.baseDuck??(d.baseDuck=d.at.y))+Math.abs(Math.sin(u*Math.PI*4/2.7))*u*(d.baseDuck>.17?.064:.83)};};$run.thing=$t;;$run.rule=$r;
}finally{$run.rule=$r;$run.thing=$t}}

;$run.rule=2;$module("showroom.js",$m,{"step":"each","game":true});
