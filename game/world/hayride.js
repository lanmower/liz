import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./hayride.js";$run.rule=3;
import {build,material} from "./mesh/mesh.js"
import {beam,rnd} from "./stuff.js"
export {attributes} from "./mesh/mesh.js"
export const schema='u8', pointerEvents='none'
export const surfaces={crook:'cdn/texture-oak.png.pbr.json',hob:'cdn/texture-iron.png.pbr.json',sack:'cdn/texture-canvas.png.pbr.json'}
const {sin,cos,PI}=Math
function bill(){const e=new OffscreenCanvas(768,256),p=e.getContext('2d');p.fillStyle='#652622';p.fillRect(0,0,768,256);p.strokeStyle='#d99b51';for(let j of [8,15]){p.lineWidth=j==8?6:2;p.strokeRect(j,j,768-2*j,256-2*j)}p.textAlign='center';p.fillStyle='#ffe3ab';p.font='bold 38px Georgia';p.fillText('✧    CRAKE’S   TRAVELLING    ✧',384,70);p.font='bold 104px Georgia';p.fillText('FLEA CIRCUS',384,169,709);p.font='bold 29px Georgia';p.fillText('MISSING   •   ALL   7,000   ARTISTES',384,221);for(let i=0;i<4800;i++){p.fillStyle='#18080268';p.fillRect(rnd(i)*768,rnd(i+8)*256,3,i%17?3:55*rnd(i+20))}return e}
export const textures={crake:{source:bill(),surface:'crook',meters:1}}
export const shader=material(surfaces,textures,0,{recolor:Object.keys(surfaces),wear:.45,vertex:`if(hayride(k)==2.){
 let a=camera.time*.13439035+.08*sin(camera.time*.87);
 let r=mat2x2f(cos(a),sin(a),-sin(a),cos(a));
 c.at=toWorld(vec3f(r*c.local.xy,c.local.z),k);c.normal=vec3f(r*c.normal.xy,c.normal.z);
}`,fragment:`let u=c.local.xy+c.local.z*vec2f(.87,.36);let p=bellNoise(u*vec2f(6.,1.8))*.63+bellNoise(u*32.)*.37;
 s.color=mix(s.color,vec3f(.071,.027,.011),smoothstep(.5,.72,p)*.9)*(.53+.77*p)*(.4+.6*smoothstep(.08,1.15,c.at.y));
 s.emissive*=.92+.08*sin(camera.time*19.+c.at.x);`})
const oak='#896043',tar='#423635',milk='#edd7a9',ox='#903935',sea='#2c6566',iron='#513d35',hay='#c49755'
export function mesh(m,lod,t){build(m,g=>{
 const k=t.hayride,S=[-1,1];let i=50*k,R=()=>rnd(++i)
 function mat(c,s='crook'){g.texture(null);g.surface(s,1.3);g.color(c);g.metalness(s==='hob'?.53:0);g.roughness(s==='hob'?.38:.77);g.emissive(null)}
 function box(x,y,z,w,h,d){g.box([x-w/2,y-h/2,z-d/2],[x+w/2,y+h/2,z+d/2],0)}
 const b=(p,q,w,h=w)=>beam(g,p,q,w,h,0)
 function ember(x,y,z,r){mat(milk,null);g.emissive('#ff953d',9);g.sphere([x,y,z],r,7)}
 if(k===1){
 mat(tar);g.lathe([[4,0],[3.96,2],[2.23,13],[2.69,13],[2.48,14.1],[1,15.75],[0,16]],8)
 for(let j=0;j<8;j++){
 g.save();g.rotate(0,(j+.5)*PI/4,0)
 for(let n=0;n<40;n++){
 let y=n*.32,r=3.92-y*.142;mat(n<6?oak:R()<.15?ox:sea);if(R()>.07)b([-r*.409,y,r],[r*.409,y+.06*R(),r],.14,.326)
 }
 mat(oak);b([1.61,0,3.96],[.9,12.98,2.14],.23)
 for(let y of [4,8]){let z=4.04-y*.142;mat(tar);box(0,y,z,1.19,1.62,.41);if((j+y)%3){mat(hay,null);g.emissive('#ff8a33',2);box(0,y,z+.21,.95,1.34,.03)}mat(milk);for(let a of [-1,0,1]){box(a*.48,y,z+.25,.06,1.4,.07);box(0,y+.68*a,z+.25,1,.06,.07)}mat(oak);b([-.66,y-.45,z+.32],[.7,y+.01,z+.32],.11,.2)}
 mat(tar);box(0,13,2.48,2.12,.36,.38);mat(ox);b([1,13.23,2.43],[.1,16,.17],.13)
 g.restore()}
 mat(iron,'hob');g.cylinder([0,12.2,0],[0,12.2,3.86],.42,.38,12)
 mat(oak);box(0,1.48,3.97,2.2,3,.47);mat(ox);for(let j=-4;j<=4;j++)box(j*.224,1.42,4.23,.215,2.8,.12);mat(tar);b([-1,.17,4.34],[1,2.76,4.34],.1,.18);ember(0,3.36,4.26,.15)
 return}
 if(k===2){for(let a=0;a<4;a++){
 g.save();g.rotate(0,0,a*PI/2);mat(oak);box(0,5.25,0,.32,10.5,.31);mat(ox);box(2.14,6,0,.105,8.3,.11)
 for(let n=0;n<=14;n++){let y=2+n*.57;mat(tar);if(R()>.08)box(.93,y,0,2.62,.084,.1);if(n==14||R()<.14)continue;mat(R()<.17?ox:milk,'sack');let h=R()<.22?.35+R():2.15;g.quad([.1,y,.06],[h,y,.08],[h,y+.56,.14],[.1,y+.56,.06]);if(h<2)g.tri([h,y,.08],[2.3,y-.5,-.8],[h,y+.4,.12])}
 ember(.01,10.44,.18,.108);g.restore()}
 mat(iron,'hob');g.cylinder([0,0,-.6],[0,0,.58],.65,.47,12);return}
 if(k===3){for(let s of S){mat(tar);box(3.44*s,2,0,.14,4,8);for(let j=-13;j<=13;j++){let z=j*.29;mat(R()<.29?oak:ox);let h=3+R();box(3.59*s,h*.5,z,.15,h,.27);let x=j*.26,y=6.5-Math.abs(x)*.71;if(Math.abs(j)<5&&s===1)continue;box(x,y/2,4*s,.245,y,.14)}
 for(let j=-4;j<=4;j+=2){mat(oak);box(3.64*s,2,j,.24,4.13,.24);b([0,6.65,j],[3.95*s,3.84,j],.22);b([0,4,j],[3.64*s,4,j],.19)}
 for(let j=-13;j<=13;j++){if(R()<.25)continue;let z=.32*j;mat(R()<.21?iron:tar,'hob');let f=R()<.23?R():1;b([0,6.78,z],[4*s*f,6.78-f*2.81-.27*R(),z],.312,.12)}
 mat(milk);b([s*3.86,3.91,4.34],[0,6.79,4.34],.2);mat(oak);b([1.28*s,.05,4.16],[3.52*s,3.83,4.16],.2)}
 mat(tar);box(0,2.05,3.8,2.9,4.1,.12);mat(oak);for(let j=-5;j<6;j++)box(j*.23,2,4,.21,4,.19);mat(ox);for(let j of [1,2,3])b([-1.45,j-.25,4.19],[1.34,j+.13,4.2],.12,.24);ember(0,4.55,4.18,.16);return}
 if(k===4||k===5){let van=k===4;mat(tar);box(0,.88,0,4.4,.28,1.96)
 for(let s of S){mat(iron,'hob');g.cylinder([1.43*s,.66,-1.33],[1.43*s,.66,1.33],.11,.1,8)
 for(let a of S){let z=a*1.18,x=1.43*s;mat(iron,'hob');g.torus([x,.66,z],[0,0,1],.61,.063,16);mat(ox);for(let j=0;j<10;j++){let f=j*PI/5;b([x,.66,z],[x+.6*cos(f),.66+.6*sin(f),z],.061)}mat(hay,'hob');g.cylinder([x,.66,z-.14],[x,.66,z+.14],.148,.148,8)}
 mat(ox);for(let j of [-2,-1,0,1,2])box(j,1.38,s,.12,.96,.12);mat(sea);for(let h of [1.15,1.42,1.69])box(0,h,s,4.6,.2,.09)
 if(van){mat(sea);box(0,2.36,0,4.23,1.82,1.95);for(let j=-9;j<=9;j++)box(j*.22,2.38,s,.205,1.77,.11);mat(milk);for(let h of [1.86,3.09])box(0,h,s*1.07,4.45,.085,.09);for(let j of [-1,1])box(2*j,2.47,s*1.07,.12,1.3,.12);mat('#ffffff',null);g.texture('crake');let P=(u,v)=>[(u-.5)*3.62*s,3.05-v*1.16,1.075*s,u,v];g.quad(P(0,0),P(1,0),P(1,1),P(0,1));for(let j=-6;j<=6;j++)if(R()>.29)ember(j*.3,3.19,1.15*s,.05)}}
 if(van){mat(tar,'hob');for(let j=-5;j<=5;j++)box(0,3.57-.014*j*j,.235*j,4.69,.2,.25);mat(ox);for(let a of S){box(a*2.15,2.27,0,.14,2.4,1.62);mat(tar);box(a*2.25,2.23,0,.14,1.94,.96);mat(hay,null);g.emissive('#ff8f42',1.5);box(a*2.33,2.58,0,.045,.58,.59)}}
 else {mat(hay,'sack');for(let j=-2;j<=2;j++)g.sphere([j*.7,1.65,0],[.94,.7+R(),1.07],8);for(let n=0;n<400;n++){let x=R()*4-2,z=R()*2-1;g.tri([x,1.8,z],[x+.08,1.82,z],[x+R()-.5,2.25+R(),z*1.3])}}return}
 if(k===6){mat(oak);b([0,-.2,0],[.18,2.91,0],.13);b([-1.44,2.48,0],[1.45,2.06,0],.09);mat(sea,'sack');g.lathe([[.51,.98],[.27,1.61],[.48,2.27],[.15,2.44]],10);for(let j=0;j<24;j++){let a=j*PI/12;g.tri([.5*sin(a),1,.5*cos(a)],[.5*sin(a+.26),1,.5*cos(a+.26)],[.57*sin(a),R()*.8+.14,.57*cos(a)])}
 for(let a of S){mat(sea,'sack');g.cylinder([0,2.25,0],[a*1.14,2.26-a*.18,0],.226,.159,7);mat(hay);for(let n=0;n<21;n++)g.tri([a,2.22-a*.18,.09],[a,2.26-a*.18,-.1],[a*(1.33+R()*.28),2-a*.18+R()*.43,R()*.36-.18])}
 mat(ox);g.torus([0,2.42,0],[0,1,0],.24,.093,12);g.save();g.translate(.08,2.76,.03);g.rotate(.18,.16,-.26);mat(milk,'sack');g.sphere([0,0,0],[.31,.37,.3],12);mat(tar);g.lathe([[.6,.2],[.32,.26],[.28,.56],[0,.63]],12);for(let s of S){g.sphere([s*.13,.05,.241],[.084,.09,.055],7)}g.sphere([0,-.148,.261],[.117,.123,.05],8);for(let s of S)ember(s*.13,.05,.296,.022);g.restore();return}
 for(let n=0;n<195;n++){let x=R()*4.6-2.3,z=R()*3.5-1.75,h=.27+R()*.88,u=x+.38*R(),v=z+.32*R();g.color(R()<.44?hay:'#847347');g.tri([x-.033,0,z],[x+.036,0,z+.042],[u,h,v]);g.tri([u-.04,h*.85,v],[u+.024,h*.84,v+.036],[u+.075,h+.113,v]);g.tri([x,0,z],[x,0,z+.067],[x-.21,h*.59,z+.12])}
})}

;$run.rule=2;$module("hayride.js",$m,{"game":true});
