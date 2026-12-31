import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./outershow.js";$run.rule=3;
import {material,build} from "./mesh/mesh.js"
export {attributes} from "./mesh/mesh.js"
export const schema='u8'
export const surfaces={vanOak:'cdn/texture-oak.png.pbr.json',vanIron:'cdn/texture-iron.png.pbr.json',vanCotton:'cdn/texture-canvas.png.pbr.json'}
function ticket(n){let c=new OffscreenCanvas(512,128),p=c.getContext('2d');p.fillStyle=['#5c2623','#164647','#54223b','#762f25'][n];p.fillRect(0,0,512,128);p.fillStyle=p.strokeStyle='#fadd9b';p.strokeRect(5,5,502,118);p.textAlign='center';p.font='bold 52px Georgia';p.fillText(['LAST ORDERS','THE UNDERTOW','LOST HEADS','MOTHER’S MILK'][n],256,67,480);p.font='italic 27px Georgia';p.fillText(['Come hungry. Leave missing.','Hold your breath forever','Claim yours today','Fresh from the sky'][n],256,104);for(let j=0;j<3000;j++){p.fillStyle='#23121755';p.fillRect(j*1787%512,j*j*613%128,4,j%13)}return c}
export const textures={deadvan:{source:[0,1,2,3].map(ticket),surface:'vanOak',meters:.67}}
export const shader=material(surfaces,textures,0,{wear:.38,recolor:Object.keys(surfaces),fragment:`
 let p=c.at;let streak=bellNoise(vec2f((p.x+p.z)*6.,p.y*.86));let chip=bellNoise(p.xz*11.+p.y*9.);
 let eroded=smoothstep(.53,.79,streak*.7+.38*chip);s.color=mix(s.color,vec3f(.073,.038,.017),eroded*.88);
 s.color*=.55+.66*chip;s.roughness+=eroded*.15;
 let t=sin(camera.time*3.3+floor(p.z*.24))+sin(camera.time*7.11+p.x*.11);
 s.emissive*=select(.88+.085*t,.036,t>1.78);`})
export function mesh(m,l,t){build(m,g=>{
 let k=t.outershow,s=32+k,r=()=>(s=s*16807%2147483647)/2147483647,red='#862d29',gold='#bf8941',linen='#e9cea4',black='#1a1116',teal='#245051',iron='#503329',wood='#634836',C=[red,teal,'#4b2639',red][k],PI=Math.PI
 function b(c,x,y,z,w,h,d,bev=0){g.color(c).box([x-w/2,y-h/2,z-d/2],[x+w/2,y+h/2,z+d/2],bev)}
 function line(c,a,b,w=.04){g.color(c).cylinder(a,b,w,w,6)}
 function glow(c,x,y,z,w=.087,p=3){g.save().surface(null).color(c).emissive(c,p).sphere([x,y,z],w,6);g.restore()}
 function face(x,y,z,w){g.save().surface(null).translate(x,y,z).scale(w,w,w);g.color(linen).sphere([0,0,0],[.83,1,.69],10);for(let d of [-1,1]){g.color(black).sphere([d*.33,.17,.62],[.25,.31,.1],8);glow('#ff4e18',d*.33,.15,.719,.058,2);g.color(red).sphere([d*.48,-.141,.57],.12,7)}g.color(black).sphere([0,-.47,.56],[.24,.34,.112],8);g.restore()}
 g.surface('vanOak',1.4)
 if(k<4){b(wood,0,.81,0,5.27,.18,3.85,.045);b(C,0,2.24,0,4.91,2.84,3.51,.075);b(black,0,2.27,1.777,4.02,1.53,.12);b(gold,0,1.45,1.93,4.35,.139,.45,.026)
 for(let a of [-1,1]){b(gold,0,1.5+a*.35,-1.78,4.87,.109,.11);b(wood,a*2.19,2.4,1.79,.18,3.2,.16);for(let j=0;j<3;j++){b(black,a*2.47,2.39,j-1,.074,1.31,.82);g.save().emissive('#fe942e',.62);b(linen,a*2.513,2.4,j-1,.032,1.12,.65);g.restore();b(C,a*2.545,2.4,j-1,.08,1.16,.049)}
 for(let d of [-1,1]){g.save().surface('vanIron',.7).color(iron).torus([a*1.72,.65,d*1.78],[0,0,1],.568,.086,14);for(let i=0;i<5;i++){let v=Math.cos(i*.628)*.56,u=Math.sin(i*.628)*.56;line(wood,[a*1.72+v,.65+u,d*1.78],[a*1.72-v,.65-u,d*1.78])}g.restore()}}
 for(let j=0;j<6;j++){let x=-1.61+j*.64;if(j===k||k===2)face(x,2.08+r()*.44,1.99,.28);else{let h=.26+r()*.37;g.color(j%2?gold:teal).cylinder([x,1.48,1.99],[x,1.51+h,1.99],.133,.105,8);line(linen,[x,1.51+h,1.99],[x,1.65+h,1.99],.055)}}
 g.surface('vanCotton',.79);for(let j=0;j<13;j++){let x=(j-6)*.443;g.save().translate(x,3.68,.29).rotate(.06,0,0);b(j%2?C:linen,0,0,0,.447,.108,4.75);b(j%2?C:linen,0,-.17,2.34,.446,.34+r()*.25,.045);g.restore();glow(j%3?'#ffad4a':'#ef4427',x,3.41,2.69,.061,r()<.2?0:3)}
 g.surface('vanOak',2);b(C,0,4.12,1.9,5.16,1.25,.18,.018);g.save().surface(null).texture('deadvan',k).color('#ffffff').emissive('#ffbb68',.083).quad([-2.49,3.57,2.01,0,1],[2.49,3.57,2.01,1,1],[2.49,4.68,2.01,1,0],[-2.49,4.68,2.01,0,0]);g.restore()
 }else if(k===4||k===5){let w=k===4?8.7:10,H=k===4?6.7:9;for(let d of [-1,1]){b(red,d*w,H*.5,0,.23,H,.27);for(let j=1;j<H;j++){b(linen,d*w,j,0,.25,.34,.29);glow(k===5?'#ff146a':'#ff9d35',d*w,j+.15,.17,.091)}}
 let arc=[];for(let j=-16;j<=16;j++){let x=w*j/16,y=H-(k===5?.26:1.31)*(1-(j/16)**2);arc.push([x,y,0]);glow(j%3?'#ffb240':'#f93550',x,y-.17,0,.09);if(j%2&&k===4){g.color(j%3?linen:red).tri([x-.39,y,0],[x+.39,y,0],[x-.18,y-.73-r(),.21])}}g.color(black).tube(arc,.046,5)
 if(k===5){b(black,0,H-.35,0,20,.55,.27);face(0,H-.66,0,1.51);for(let j of [-1,1]){g.color(gold).torus([0,H-.5,0],[0,0,1],2.06,.092,24);for(let i=0;i<16;i++){glow('#ff2761',2.1*Math.cos(i*PI/8),H-.5+2.1*Math.sin(i*PI/8),.12*j,.108)}}}
 }else if(k===6){g.surface('vanCotton',1.28);for(let j=0;j<16;j++){let a=j*PI/8,c=j%2?teal:linen;function pt(t,y,w){return [Math.sin(t)*w,y,Math.cos(t)*w]}let A=pt(a,4.65,5),B=pt(a+PI/8,4.65,5);g.color(c).tri(A,B,[.37,10,0]);g.quad(A,B,pt(a+PI/8,0,4.84),pt(a,0,4.84));glow('#ff9834',A[0],4.33,A[2],.139)}line(black,[.36,9,0],[.36,12,0],.066);g.color(red).tri([.36,12,0],[.36,10.28,0],[4.7,10.09,.37])
 }else if(k===7){for(let j=0;j<4;j++){let x=r()*2-1,z=r()*2-1,Y=2.18+r()*1.54;line(iron,[x,.02,z],[x,Y,z]);g.save().translate(x,Y,z).rotate(0,r()*4,0);face(0,0,0,.38+r()*.16);g.restore();g.color(red).tri([x,Y-.28,z],[x+.46,Y-.84,z+.21],[x,Y-1.34,z])}
 }else if(k===8){for(let j=0;j<42;j++){let x=r()*8-4,z=r()*2-.9,H=r()*1.41+.43;g.color(j%3?'#686033':'#a47844').tri([x-.051,.02,z],[x+.064,.02,z-.12],[x+.45*r(),H,z+.33]);if(j%4===0)line('#b69b5f',[x,0,z],[x+.38,H+.25,z],.02)}for(let i=0;i<4;i++){let x=i*1.3-2;g.save().translate(x,.35,.6).rotate(0,r(),.3-r()*.45);b(wood,0,0,0,.76,.71,.75,.03);for(let u of [-.29,.29])b(gold,u,0,0,.046,.77,.78);g.restore()}
 }else{for(let j=0;j<11;j++){let x=r()*19-9,z=r()*16-8,h=r()*9+7;g.color(wood).cylinder([x,-.25,z],[x+.52,h,z],.54,.043,6);for(let i=0;i<6;i++){let a=r()*6,y=h*(.33+r()*.36),R=r()*3+1;line('#443929',[x,y,z],[x+R*Math.cos(a),y+3,z+R*Math.sin(a)],.139);g.color(j%2?'#243439':'#293835').cylinder([x,y,z],[x+.46,y+4.4,z+.3],R,.06,7)}}}
})}

;$run.rule=2;$module("outershow.js",$m,{"game":true});
