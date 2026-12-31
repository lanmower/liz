import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./salvagebay.js";$run.rule=3;import {material as scenePaint} from "./mesh/mesh.js"

import {build,material} from "./stoneBudget.js"
import {surfaces as wood, beam, rnd} from "./stuff.js"
export {attributes} from "./mesh/mesh.js"
export const schema='bool'
export const surfaces={mill:wood.beamwood,galv:'cdn/texture-iron.png.pbr.json'}
function enamel(){
 const c=new OffscreenCanvas(512,384),p=c.getContext('2d');p.textAlign='center'
 for(let [y,h,b,f,t] of [[0,172,'#1e3b39','#ecd397','MOTOR OILS'],[172,128,'#c29854','#382624','BELLGRAVE'],[300,84,'#672316','#ffdc9a','PETROL']]){
 p.fillStyle=b;p.fillRect(0,y,512,h);p.fillStyle=p.strokeStyle=f;p.lineWidth=4;p.strokeRect(10,y+9,492,h-18);p.lineWidth=1;p.strokeRect(16,y+15,480,h-30)
 p.font='bold '+Math.floor(h*.61)+'px Georgia,serif';p.fillText(t,256,y+h*.711,452)
 }
 p.globalAlpha=.74;p.fillStyle='#351a11';for(let i=0;i<4400;i++){let x=rnd(i)*512,y=rnd(i+731)*384;p.fillRect(x,y,rnd(i+1)*(x<22||x>490?14:5),rnd(i+72)*3)}return c
}
export const textures={coachOil:{source:enamel()}}
export const shader=scenePaint(surfaces,textures,0,{recolor:['mill','galv'],fragment:`
 let pt=c.local;let uv=vec2f(pt.x+pt.z,pt.y+pt.z*.24);
 let stain=bellNoise(uv*vec2f(6.,1.7))*.59+bellNoise(uv*31.)*.26+bellNoise(uv*114.)*.15;
 s.color*=mix(vec3f(.19,.23,.16),vec3f(1.),smoothstep(.01,.64,pt.y+.22*(stain-.6)))*(.58+.72*stain);
 let rust=smoothstep(.47,.74,stain)*smoothstep(.2,.52,s.metalness);
 s.color=mix(s.color,vec3f(.19,.049,.014),rust*.82);s.roughness=mix(s.roughness,.81,rust);
`})
export function mesh(m){build(m,g=>{
 g.translate(36,0,-14)
 const box=(x,y,z,w,h,d,r=0)=>g.box([x-w/2,y-h/2,z-d/2],[x+w/2,y+h/2,z+d/2],r),
 oak=(j=0)=>g.surface('mill',1.94).roughness(.68).metalness(0).color(.43+.16*rnd(j),.052,62),
 tin=(c='#51453e',r=.42,v=.61)=>g.surface('galv',.77).color(c).metalness(v).roughness(r),
 rod=(a,b,r,n=7)=>g.cylinder(a,b,r,r,n),
 plaque=(x,y,z,w,h,turn,v,l,slant=0)=>{g.save().translate(x,y,z).rotate(0,turn,slant);tin();box(0,0,0,w+.026,h+.026,.038,.009);g.surface(null).texture('coachOil').color('#ffffff').metalness(.19).quad([-w/2,h/2,.021,0,v/384],[w/2,h/2,.021,1,v/384],[w/2,-h/2,.021,1,(v+l)/384],[-w/2,-h/2,.021,0,(v+l)/384]);g.restore()}
 
 const xs=[-39.57,-36.18,-32.8],mid=14.5
 for(let x of xs){let dip=x===xs[1]?.145:0
 for(let s of [-1,1]){let z=mid+s*3.91
 oak(x+s);box(x,1.52,z,.215,2.99,.218,.011);beam(g,[x,2,z],[x,2.92-dip,z-s*.98],.15,.16,.006)
 beam(g,[x,2.82-dip,mid+4.29*s],[x,4.51-dip,mid],.17,.19,.007)
 beam(g,[x,3-dip,mid],[x,3.64-dip,mid+s*2.02],.125,.132,0)
 tin();box(x,.156,z,.249,.28,.252,.012);for(let y of [.23,2.8-dip])rod([x-.128,y,z],[x+.128,y,z],.033,6)
 }
 oak(x);box(x,2.93-dip,mid,.206,.236,8.14,.012);box(x,3.75-dip,mid,.19,1.57,.19,.006);tin();box(x,3.012-dip,mid,.235,.39,.25,.007)
 for(let y of [2.88,3.1])rod([x-.14,y,mid],[x+.14,y,mid],.039,6)
 }
 for(let s of [-1,1]){
 for(let i=0;i<2;i++)for(let j=0;j<5;j++){
 let z=mid+s*(.16+j*.98),y=4.564-Math.abs(z-mid)*.394;oak(j+7);beam(g,[xs[i]-.1,y-.145*i,z],[xs[i+1]+.1,y-.145*(1-i),z],.139,.127,0)
 }
 
 for(let sheet=0;sheet<9;sheet++){
 tin(['#776254','#575855','#6a4232','#535354'][sheet%4],.31)
 function roof(i,j){let x=-40+(sheet+i/20)*7.6/9,d=j*1.1,drop=.145*Math.max(0,1-Math.abs(x+36.18)/3.38)
 let fault=sheet===5&&s===1;let bend=j===4?.09*rnd(sheet)+.044*rnd(i+sheet):0
 return [x,4.635-d*.394-drop+.021*Math.cos(i*Math.PI/2)-bend-(fault&&j>2?.115:0),mid+s*(d-(j===4?.11*rnd(sheet):0))]}
 for(let i=0;i<20;i++)for(let j=0;j<4;j++)if(!(j===3&&sheet===2&&s<0&&i<15))g.quad(roof(i,j),roof(i+1,j),roof(i+1,j+1),roof(i,j+1))
 }
 for(let j=0;j<14;j++){
 let y=.16+j*.204,z=mid+s*4.045
 for(let k=0;k<(s<0?1:2);k++){
 if(s<0&&j===8)continue
 oak(j+k*37);let end=xs[k+1]+(s<0?.19*rnd(j):0);beam(g,[xs[k]-.061,y,z],[end,y-.035*rnd(j),z+.024*rnd(k+j)],.059,.198,.002)
 }}
 }
 
 plaque(-32.654,2.98,14.5,2.42,.588,Math.PI/2,172,128,-.028)
 tin('#29201a');g.tube([[-32.97,2.95,11.2],[-32.98,2.39,11.46],[-32.98,2.25,11.69],[-32.98,2.38,11.97],[-32.97,2.91,12.2]],.021,6)
 plaque(-37.88,1.91,10.78,2.16,.717,0,0,172,-.087)
 oak(4);for(let z of [10.74,18.28])for(let x of [-38.82,-36.97])box(x,1.46,z,.108,2.78,.12)
 
 for(let i=0;i<7;i++){
 let j=i%4;g.save().translate((i<4?-39.07:-38.19)+.04*rnd(i),.016+j*.208,11.25+.026*rnd(i+60));tin('#252628',.71,.05);g.smooth(.68).lathe([[.209,.01],[.271,0],[.327,.019],[.354,.048],[.355,.155],[.334,.184],[.277,.208],[.208,.193],[.209,.01]],16);g.restore()
 }
 
 for(let x of [-38.84,-35.36])for(let z of [17.5,18.15]){oak(x+z);box(x,.495,z,.126,.958,.119,.006)}
 for(let i=0;i<4;i++){oak(i+5);box(-37.1,1.007,17.492+i*.23,3.83,.106,.226,.007)}
 oak(14);box(-37.1,.878,17.493,3.52,.169,.081,.006);box(-37.1,.248,17.86,3.48,.069,.51,.004)
 
 oak(17);box(-36.6,2.11,18.152,2.42,.15,.087,.008)
 for(let i=0;i<8;i++){
 const x=-37.55+.258*i, h=.508-i*.031;tin('#908b78',.28,.74);rod([x,2.105,18.143],[x,2.105,18.014],.014)
 g.save().translate(x,2.071,18.06).rotate(0,0,.17*(rnd(i)-.54));g.torus([0,0,0],[0,0,1],.052,.014,10);box(0,-h/2-.02,0,.038,h-.04,.024,.004)
 g.extrude([[-.025,-h+.018],[-.074,-h-.027],[-.048,-h-.112],[-.032,-h-.05],[.024,-h-.044],[.053,-h-.093],[.071,-h-.013],[.023,-h+.018]],.029,0);g.restore()
 }
 plaque(-38.31,1.926,18.15,1.17,.388,Math.PI,0,172,.049)
 for(let i=0;i<6;i++){
 let x=-38.8+(i%3)*.243+(i<3?0:2.64),h=.235+rnd(i)*.168;tin(i%2?'#987037':'#416055');rod([x,1.06,17.976],[x,1.06+h,17.976],.096,12);tin('#aa9e7a');rod([x,1.06+h,17.976],[x,1.079+h,17.976],.1,12);rod([x,1.12,17.976],[x,1.18,17.976],.097,12)
 }
 
 g.save().translate(-37,1.06,17.65).rotate(0,.25,0)
 tin('#db2816',.285,.21);box(0,.217,0,.446,.42,.242,.04);box(.008,.402,0,.372,.111,.199,.029)
 for(let y of [.021,.366])box(0,y,0,.456,.023,.25,.008)
 for(let s of [-1,1]){
 g.tube([[.145,.434,s*.052],[.145,.505,s*.052],[.111,.554,s*.052],[-.048,.554,s*.052],[-.098,.439,s*.052]],.021,9)
 for(let k of [-1,1])rod([.156,.192+k*.121,s*.12],[-.156,.192-k*.121,s*.12],.012)
 }
 plaque(0,.192,-.147,.278,.055,Math.PI,300,84)
 tin('#c79a57',.26,.73);rod([-.15,.41,0],[-.196,.49,0],.056,14);g.tube([[-.19,.48,0],[-.286,.601,0],[-.342,.625,0],[-.43,.61,0]],.029,12);rod([-.433,.61,0],[-.404,.614,0],.036,12);tin('#201811');rod([-.434,.61,0],[-.438,.609,0],.025,12);g.restore()
 for(let i=0;i<3;i++){
 g.save().translate(i===1?-33.29:-33.993,i===2?.522:.016,17.886).rotate(0,[0,.089,-.185][i],0)
 for(let k=0;k<4;k++){oak(i*9+k);box(0,.065+k*.126,0,.669,.12,.638,.004)}
 for(let s of [-1,1]){oak(5);box(.246*s,.255,-.329,.073,.505,.035);box(.246*s,.255,.329,.073,.505,.035)}
 beam(g,[-.199,.04,-.333],[.199,.466,-.333],.041,.065,0);g.restore()
 }
})}

;$run.rule=2;$module("salvagebay.js",$m,{"game":true});
