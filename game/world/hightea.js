import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./hightea.js";$run.rule=3;
import {build,material} from "./mesh/mesh.js"
export {attributes} from "./mesh/mesh.js"
export const schema='bool'
export const bounds=48
export const pointerEvents='none'
const board=new OffscreenCanvas(512,128),p=board.getContext('2d')
p.fillStyle='#62171c';p.fillRect(0,0,512,128)
for(let i=0;i<3;i++) {p.strokeStyle=i===1?'#201016':'#f5c06e';p.lineWidth=i===1?5:2;p.strokeRect(4+i*4,4+i*4,504-i*8,120-i*8)}
p.textAlign='center';p.fillStyle='#ffdb91';p.font='bold 24px serif';p.fillText('✦   THE   •   MAD   ✦',256,42);p.font='bold 72px serif';p.shadowColor='#160807';p.shadowOffsetY=4;p.fillText('TEA PARTY',256,102,454)
for(let i=1;i<3000;i++){p.fillStyle=i%4?'#2512075a':'#ffbc7a33';p.fillRect(i*77.3%512,64+64*Math.sin(i*81),2,i%5)}
export const textures={teaBill:{source:board}}
export const surfaces={teaOak:'cdn/texture-oak.png.pbr.json',teaIron:'cdn/texture-iron.png.pbr.json'}
export const shader=material(surfaces,textures,0,{recolor:['teaOak','teaIron'],vertex:`
 let q=c.local;
 if(q.y>20.){
 let a=round(atan2(q.x,q.z)*1.27323954)*.785398163;
 let t=camera.time;
 let b=a+t*.62831853;
 let spin=t*select(-2.0943951,3.14159265,sin(a*4.+.7)>0.)+a;
 let lean=.264*sin(t*3.14159265+a*3.);
 let R=mat2x2f(cos(spin),-sin(spin),sin(spin),cos(spin));
 let L=mat2x2f(cos(lean),sin(lean),-sin(lean),cos(lean));
 let d=q-vec3f(10.6*sin(a),21.72,10.6*cos(a));
 let h=L*d.xy;
 let w=R*vec2f(h.x,d.z)+10.6*vec2f(sin(b),cos(b));
 c.at=toWorld(vec3f(w.x,h.y+1.72,w.y),k);
 let n=L*c.normal.xy;let j=R*vec2f(n.x,c.normal.z);c.normal=vec3f(j.x,n.y,j.y);
 }
`,fragment:`
 let grain=c.local.xz+vec2f(.32,.81)*c.local.y+sin(c.local.zy*3.)*.043;
 let chip=smoothstep(.51,.79,bellNoise(grain*1.9)*.6+bellNoise(grain*22.)*.4);
 s.color*=1.-chip*.52;s.roughness+=chip*.36;
 s.emissive+=s.color*.155;
 if(s.emissive.r>2.){s.emissive*=.76+.24*sin(camera.time*7.+grain.x);}
`})
const red='#ab2829',jade='#25717a',ivory='#ffe2b2',gold='#e4ab55',black='#22171c',blood='#671022',tau=2*Math.PI
export function mesh(m,lod){build(m,g=>{
 const fine=lod<=2,N=fine?32:16
 function coat(c,s=null){g.surface(s,2);g.color(c);g.emissive(null);g.metalness(s==='teaIron'||c===gold?.54:.04);g.roughness(s?.41:.21)}
 function box(x,y,z,w,h,d){g.box([x-w/2,y-h/2,z-d/2],[x+w/2,y+h/2,z+d/2])}
 function light(x,y,z,r=.115){coat(ivory);g.emissive('#ffb75a',13);let a=[[x-r,y,z],[x,y,z+r],[x+r,y,z],[x,y,z-r]];for(let i=0;i<4;i++)for(let s of [-1,1])g.tri(a[i],a[(i+1)%4],[x,y+s*r,z])}
 function ring(y,r,n){for(let i=0;i<n;i++){let a=tau*i/n;if(i!==6&&i!==13)light(r*Math.cos(a),y,r*Math.sin(a),.15)}}
 
 coat(red,'teaOak');g.lathe([[14,-.13],[14,1.27],[0,1.27]],N)
 for(let i=0;i<N;i++){let a=tau*i/N,b=a+tau/N;let pt=(u,r,h)=>[Math.cos(u)*r,h,Math.sin(u)*r];coat(i%2?jade:ivory,'teaOak');g.tri(pt(a,14.04,1.14),pt(b,14.04,1.14),pt((a+b)/2,14.05,.12));if(i%2)g.quad(pt(a,13.86,1.28),pt(b,13.86,1.28),pt(b,4,1.28),pt(a,4,1.28))}
 coat(gold);for(let y of [.1,1.16])g.lathe([[14.08,y],[14.08,y+.11]],N);ring(.72,14.11,fine?64:24)
 for(let i=0;i<5;i++){coat(i%2?jade:red,'teaOak');box(-14.22-i*.47,.54-i*.11,0,.5,1.12-i*.44/2,6.5);coat(gold);box(-14.46-i*.47,1.08-i*.22,0,.055,.062,6.5)}
 
 function eye(x,y,z,r){g.save();g.translate(x,y,z);g.scale(r,r,r);coat(ivory);g.emissive('#ffccb3',.26);g.sphere([0,0,0],1,fine?12:7);coat(jade);g.cylinder([-.85,0,0],[-1.018,0,0],.54,.39,12);coat(black);g.cylinder([-1,0,0],[-1.05,0,0],.29,.25,10);light(-1.061,.16,-.14,.085);g.restore()}
 for(let s of [-1,1]){g.save();g.translate(-16,0,s*5);g.rotate(.105*s,0,0);coat('#a49477','teaIron');g.lathe([[.56,0],[.51,.74],[.23,4.9],[.45,5.32]],8);box(0,5.49,0,.26,.5,1.77);for(let i=-1.5;i<2;i++){g.cylinder([0,5.65,.51*i],[0,9.6,.6*i],.153,.013,5)}eye(0,7.54,0,1.46);coat(blood);for(let i=-1;i<=1;i++)g.cylinder([-.64,6.44,.39*i],[-.64,4.85+i*.79,.39*i],.106,.025,5);for(let j=0;j<8;j++)light(-.362,j*.55+.48,0);g.restore()}
 
 coat(jade);g.lathe([[3.85,1.29],[3.65,1.83],[3.17,2.22]],N)
 g.save();g.translate(0,2,0);g.rotate(.139,0,-.056)
 coat(ivory);g.lathe([[2.94,-.3],[4.12,.67],[5.18,2.14],[5.55,4.15],[5.23,5.57],[4.25,7.36],[3.64,8.1],[3.74,8.49]],N)
 coat(jade);g.lathe([[3.7,.22],[4.22,.69],[4.43,1.01]],N);g.lathe([[4.36,7.27],[3.81,8.04],[3.95,8.49]],N)
 coat(gold);g.lathe([[4.42,.99],[4.58,1.22]],N);g.lathe([[3.95,8.2],[4.03,8.55]],N)
 coat(ivory);g.tube([[0,5,-4],[0,7,-6.7],[0,7.8,-8.6],[0,7.46,-10],[0,6,-10.6],[0,4,-10],[0,2.4,-8.3],[0,1.53,-5.98],[0,1.76,-4]],[.84,.62,.57,.52,.49,.48,.45,.44,.7],8)
 g.tube([[0,3.38,4.05],[0,3.1,6],[0,3.99,7.77],[0,6.71,8.71],[0,8,9.26],[0,8.52,10.77]],[2,1.74,1.26,.86,.81,1.15],12)
 coat(gold);g.cylinder([0,8.34,10.4],[0,8.55,10.85],1.12,1.2,12);coat(black);g.cylinder([0,8.55,10.85],[0,8.58,10.91],.96,.96,12)
 
 coat(black);g.lathe([[3.52,8.24],[3.39,10.33],[0,10.33]],N)
 for(let i=0;i<16;i++){let a=tau*i/16;g.save();g.rotate(0,a,0);coat(red);box(0,9.2,3.5,.22,1.76,.21);if(i%4!==0){coat(gold);g.emissive('#ff8831',1.7);box(.61,9.14,3.443,.91,1.18,.037);coat(black);box(.58,9.14,3.49,.057,1.18,.05)}g.restore()}
 for(let j of [-1,1])light(-3.54,9.1,j*.29,.123)
 g.save();g.translate(0,9.88,0);g.rotate(-.117,0,0);coat(red);g.lathe([[0,0],[4.18,0],[4.13,.35],[3.62,.48],[2.98,1.4],[1.31,2],[0,2.14]],N);ring(.17,4.19,24);coat(gold);g.lathe([[1.39,1.97],[.49,2.43],[.97,2.93],[.73,3.62],[0,3.83]],16);g.restore()
 for(let j of [-1,1])eye(-5,4.87,j*1.62,1.22)
 for(let i=-6;i<=6;i++){let a=i*.091;g.save();g.rotate(0,a,0);let y=2.17+.024*i*i;coat(black);box(-5.17,y,0,.43,1.42,.55);coat(ivory);for(let j of [-1,1])box(-5.381,y+j*.42,0,.12,.44+.18*Math.cos(i*3+j),.44);g.restore()}
 g.save();g.translate(-4.81,7.59,0);coat(gold,'teaIron');box(0,0,0,.27,2.32,8.52);g.surface(null).texture('teaBill').color('#ffffff').emissive('#ffd687',.17);g.quad([-.15,-1,-4,0,1],[-.15,-1,4,1,1],[-.15,1,4,1,0],[-.15,1,-4,0,0]);g.restore()
 for(let i=-6;i<=6;i++)light(-4.97,8.7,i*.65,.114);g.restore()
 
 for(let i=0;i<8;i++){g.save();g.rotate(0,i*tau/8,0);g.translate(0,21.72,10.6);let c=i%2?jade:red,n=fine?12:8
 coat(c);g.lathe([[0,-.13],[1.06,-.13],[2.37,.18],[2.43,.32],[1.08,.1],[1.39,.57],[1.78,1.23],[1.92,2.13],[1.77,2.13],[1.69,1.73]],n)
 coat(gold);g.lathe([[1.93,1.99],[1.94,2.15],[1.76,2.15]],n);coat(blood);g.lathe([[1.77,1.79],[0,1.79]],n)
 coat(ivory);g.tube([[1.76,1.77,0],[2.36,2.1,0],[2.84,1.88,0],[2.91,1.31,0],[2.55,.81,0],[1.42,.62,0]],.164,6)
 for(let j=0;j<n;j++){let pt=(a,y,r)=>[Math.sin(tau*a/n)*r,y,Math.cos(tau*a/n)*r];g.tri(pt(j,1.9,1.93),pt(j+1,1.9,1.93),pt(j+.5,.98,1.93))}
 for(let j=0;j<8;j+=fine?1:2)light(2.39*Math.sin(j*tau/8),.33,2.39*Math.cos(j*tau/8),.11);g.restore()}
})}

;$run.rule=2;$module("hightea.js",$m,{"game":true});
