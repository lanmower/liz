import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./saltline.js";$run.rule=3;
import {route} from "./mileage.js"
export const schema='u16',pointerEvents='none'
export const attributes={saltInk:'float32x4',saltUV:'float32x2'}
const {sin,cos,PI}=Math
function dice(n){return ()=> (n=n*16807%2147483647)/2147483647}

function plate(k){let a=new OffscreenCanvas(256,256),p=a.getContext('2d'),r=dice(453+k)
function line(x,y,u,v,w,l){p.strokeStyle=`rgb(${l},${l},${l})`;p.lineWidth=w;p.beginPath();p.moveTo(x,y);p.lineTo(u,v);p.stroke()}
if(!k){p.fillStyle='#888';p.fillRect(0,0,256,256);for(let i=0;i<16000;i++){let x=r()*256,y=r()*256;line(x,y,x+r()*2,y+r()*(i<900?58:4),r()*3,53+r()*150)}}
if(k==1){line(122,4,130,256,5,93);for(let i=0;i<250;i++){let y=r()*219,x=121+y*.035,d=(r()-.5)*216*(y/225)**.7,b=y+r()*25;line(x,y,x+d,b,2,97);for(let j=0;j<30;j++){let t=r();line(x+t*d,y+t*(b-y),x+t*d+Math.sign(d)*r()*10,y+t*(b-y)+r()*17,2,67+r()*116)}}}
if(k==2)for(let i=0;i<850;i++){let x=r()*250,y=r()*167+41;line(x,259,x+22*r()-4,y+31*sin(x*.07),1+r()*3,65+r()*147)}
return a}
export const textures={saltPrint:{source:[0,1,2].map(plate)}}
export const shader=`
struct VertexOutput {at:vec3f, ink:vec4f, uv:vec2f}
fn vertex(v:VertexInput,k:Thing)->VertexOutput{return VertexOutput(toWorld(v.at,k),v.saltInk,v.saltUV);}
fn keep(c:VertexOutput)->bool{if(c.ink.w>=0.){return true;}return saltPrint(c.uv,u32(-c.ink.w)).a>.55;}
fn fragment(c:VertexOutput)->vec4f{
 let a=c.at;let n=c.normal;let d=distance(camera.at,a);let i=c.ink.w;
 let uv=select(a.xz,vec2f(a.x+a.z,a.y*.45),abs(n.y)<.63);
 let w=textureSampleLevel(saltPrint,repeatSampler,uv*.12,0,0.).r;
 var hue=c.ink.rgb*(.76+.92*w);
 if(i<0.){if(saltPrint(c.uv,u32(-i)).a<.55){discard;}hue=c.ink.rgb*(.52+saltPrint(c.uv,u32(-i)).r*2.);}
 var light=hue*(.047+.23*max(0.,dot(n,normalize(vec3f(.39,.73,-.46)))))*vec3f(.57,.76,1.);
 if(i==9.){
 let wave=a.xz*vec2f(.09,.55)+camera.time*vec2f(.18,.44);
 let surf=textureSampleLevel(saltPrint,repeatSampler,wave*.09,0,0.).r;
 light=vec3f(.016,.042,.067)*(.41+surf*1.67+smoothstep(.47,.62,surf+w*.11)*4.);
 }else if(i>0.){light=c.ink.rgb*i*select(1.,.15+2.*pow(.5+.5*sin(camera.time*2.2),8.),i==8.);}
 let air=1.-exp(-d*.013);return vec4f(mix(light,vec3f(.017,.028,.043),air),1.);
}`
const shale=[.155,.16,.165],iron=[.084,.072,.067],moss=[.166,.16,.092],red=[.43,.087,.04],cream=[.8,.72,.6],fire=[1,.48,.125,2],ruby=[1,.035,.01,4]
export function mesh(m,lod,t){let k=t.saltline,r=dice(k+553)
function tri(c,...v){for(let [x,y,z,u=0,b=0] of v)m.vertex(x,y,z,c[0],c[1],c[2],c[3]||0,u,b)}
function q(c,a,b,d,e){tri(c,a,b,d);tri(c,a,d,e)}
function box(c,x,y,z,w,h,l){let a=x-w/2,b=x+w/2,d=z-l/2,e=z+l/2,u=y+h;q(c,[a,u,d],[a,u,e],[b,u,e],[b,u,d]);for(let f of [a,b])q(c,[f,y,d],[f,y,e],[f,u,e],[f,u,d]);for(let f of [d,e])q(c,[a,y,f],[b,y,f],[b,u,f],[a,u,f])}
function pole(c,x,y,z,h,w,v=w,n=10){let p=(j,b)=>[x+cos(j*2*PI/n)*(b?v:w),y+h*b,z+sin(j*2*PI/n)*(b?v:w)];for(let j=0;j<n;j++){q(c,p(j,0),p(j+1,0),p(j+1,1),p(j,1));tri(c,p(j,1),p(j+1,1),[x,y+h,z])}}
function cable(c,x,y,z,X,Y,Z,w){q(c,[x-w,y,z],[x+w,y,z],[X+w,Y,Z],[X-w,Y,Z]);q(c,[x,y-w,z-w],[x,y+w,z+w],[X,Y+w,Z+w],[X,Y-w,Z-w])}
function card(x,y,z,h,w,id){let c=id==1?[.05,.089,.067,-1]:[.31,.239,.119,-2];for(let j=0;j<2;j++){let a=.54+j*1.57,b=w*cos(a),d=w*sin(a);q(c,[x-b,y,z-d,0,1],[x+b,y,z+d,1,1],[x+b,y+h,z+d,1,0],[x-b,y+h,z-d,0,0])}}
if(k>=2000){let end=Math.min(4490,k+100),mx=(end+k)/2,mz=route(mx)
function row(s,f){let x=mx-s,z=route(s)-mz,sea=f>0&&s>=2800&&s<=4380,port=s>=3650&&s<=4380;
let h=port?.04:2.6+2*sin(.034*s+f),b=sea?.31:port?.04:14+10*sin(s*.064+f)+3*sin(s*.287),d=sea?.31:port?.04:24+14*cos(s*.016-f)+10*cos(s*.142);
return [[x,.005,z],[x,.005,z+f*7.8],[x,sea?.34:h*.19,z+f*10],[x,sea?.48:h,z+f*15],[x,b,z+f*29],[x,d,z+f*66],[x,sea?.31:port?.04:42+33*sin(s*.06),z+f*175]]}
for(let f of [-1,1]){let a=row(k,f);for(let s=k;s<end;){s=Math.min(end,s+10);let b=row(s,f);for(let i=0;i<6;i++)q(i>=4&&f>0&&s>2800&&s<=4380?[0,0,0,9]:i<3&&s<3650?moss:shale,a[i],a[i+1],b[i+1],b[i]);a=b}}
}else if(k==1){for(let i=0;i<15;i++){let x=r()*16-8,z=r()*7-3,h=10+r()*17;card(x,-1,z,h,h*.23,1);pole(iron,x,-1,z,h*.69,.26,.08,4)}}
else if(k==2){for(let i=0;i<35;i++)card(10*r()-5,-.1,r()*1.5-.75,.65+r()*1.37,.6+r(),2)}
else if(k==3){for(let i=0;i<11;i++){let x=r()*9-4.5,z=r()*4-2,h=r()*5+.6;let a=[x-2,-1,z-1],b=[x+1,-1,z-2],c=[x+2,-1,z+2],d=[x-1,-1,z+2],e=[x-.4,h,z],u=[x+1,h*.87,z];tri(shale,a,b,e);tri(shale,b,u,e);tri(shale,c,u,b);tri(shale,c,d,u);tri(shale,d,e,u);tri(shale,e,d,a)}}
else if(k==4){for(let j=1;j<8;j++)pole(iron,0,j*2,0,.14,5.09-j*.224,5.09-j*.224,15);for(let j=0;j<7;j++)box(iron,4.99,j*.58,0,.29,.08,2);pole(shale,0,-1,0,17,5,3.1,15);pole(iron,0,16,0,3,3.65,.7);for(let i=0;i<4;i++){let a=.41+1.57*i,p=(d,w)=>[3.8,15+d*cos(a)-w*sin(a),d*sin(a)+w*cos(a)],l=i==2?5:12;cable(iron,...p(0,0),...p(l,0),.18);cable(iron,...p(3,1.84),...p(l,1.84),.085);for(let j=3;j<=l;j++)cable(iron,...p(j,0),...p(j,1.87),.079);if(i==1||i==3)q(moss,p(3,0),p(l,0),p(l-1,1.8),p(3,1.8))}box(iron,4.5,1,0,1.2,4,2);box(fire,3.96,8,0,.3,1.3,.81)}
else if(k==5){pole(shale,1,-.4,1,1.58,11,9.6,19);for(let i=0;i<14;i++){let a=i*.45;pole(shale,9*cos(a),0,9*sin(a),1+r()*2,2,.49,6)}
for(let i=0;i<5;i++)pole(iron,0,i*6+.3,0,.18,5.07-i*.5,5.02-i*.5,18);
for(let j=0;j<3;j++){box(iron,4,2+j*.97,1.85,8,.1,.14);box(iron,9.12,2+j*.97,5,.1,.1,5)}
box(iron,9,1,5,.37,3,1.7);box(fire,9.26,3,5,.17,.4,1.2);box(iron,7,5,6,1,2,1);
for(let i=0;i<5;i++)pole(i%2?red:cream,0,i*6,0,6,5-.5*i,4.5-.5*i,18);pole(iron,0,30,0,1,2.6,4);pole([1,.87,.57,8],0,31,0,3,2);pole(iron,0,34,0,2,2.9,.35);pole(iron,0,36,0,2,.12);for(let i=0;i<18;i++){let a=i*.349;for(let j of [2.1,3.74])pole(iron,j*cos(a),31,j*sin(a),j<3?3:1.22,.069,.06,4);cable(iron,3.74*cos(a),32.22,3.74*sin(a),3.74*cos(a+.349),32.22,3.74*sin(a+.349),.08)}for(let y=2;y<28;y+=5)box(iron,4.91-y*.082,y,0,.28,1.4,.77);box(cream,4,0,5,10,5,6);box(iron,4,5,5,11,.6,7);for(let x of [2,6])box(fire,x,2,1.96,1.1,1.4,.15)}
else if(k==6){box(shale,0,.01,0,12,.72,11);box(iron,0,18,-2,6.4,.49,11.35);for(let x of [-3,3]){for(let z of [-5,-3,-1,1])box(fire,x,16,z,.19,1.03,1.4);cable(iron,x,12,-3,-x,0,-3,.14)}box(iron,0,16,-7.5,6.3,1.55,.39);for(let j=-2;j<=2;j++)box(fire,j,16,-7.82,.8,1.1,.27);
for(let x of [-4,4])for(let z of [-3,3]){cable(iron,x,0,z,x*.65,12,z*.66,.65);cable(red,x,1,z,-x*.65,11,z*.66,.18)}box(iron,0,11,0,11,2,9);box(red,0,13,-2,6,5,11);box(fire,0,16,3.6,5,1,.2);for(let x of [-1.4,1.4]){for(let y of [14,17])cable(red,x,y,1,x,y+14,26,.31);for(let j=0;j<10;j++)cable(iron,x,14+j*1.4+j%2*3,1+j*2.5,x,15.4+j*1.4+(1-j%2)*3,3.5+j*2.5,.14);cable(iron,x,17,-6,x,26,-2,.34);cable(iron,x,26,-2,x,31,26,.08)}box(ruby,0,31,26,3,.34,.5);cable(iron,0,31,26,0,11,26,.087);box(iron,0,10,26,.92,1.25,.84)}
else if(k==7){box(red,0,-1,0,68,4,14);box(iron,0,3,0,68,5,14);for(let z of [-7,7]){q(iron,[34,3,z],[34,8,z],[46,10,0],[40,3,0]);q(red,[34,3,z],[40,3,0],[38,0,0],[34,0,z])}tri(shale,[34,8,-7],[34,8,7],[46,10,0]);box(cream,-21,8,0,13,8,12);box(iron,-21,16,0,16,.6,14);pole(red,-26,16,0,6,1.9);pole(iron,-26,22,0,1,2);for(let z of [-6,6])for(let j=0;j<7;j++)box(j%3?fire:iron,-26+j*1.7,14,z,1,1,.12);for(let x of [-10,8,29]){pole(shale,x,8,0,15,.27);box(fire,x,23,0,.4,.5,.4);box(shale,x,18,0,.35,.38,9);cable(iron,x,23,0,x+6,8,-5,.05);cable(iron,x,23,0,x-5,8,5,.05);box(shale,x+2,8,0,11,1.1,10)}}
else if(k==8){box(shale,0,0,0,28,13,20);for(let x of [-9,0,9]){let h=x?34:45;pole(red,x,13,-3,h-13,2.87,1.75);pole(cream,x,h,-3,2,1.8);pole(iron,x,h+2,-3,2,1.98);pole(ruby,x,h+4,-3,.55,.4)}for(let x=-13;x<14;x+=1.65)for(let y of [4,9]){box(r()<.66?[1,.41,.1,.45]:iron,x,y,10,1.29,2.42,.17);box(iron,x,y+1,10,1.38,.12,.19)}for(let x of [-14,14])for(let z=-9;z<=9;z+=2)box(r()<.6?fire:iron,x,8,z,.3,3,1.3)}
else if(k==9){for(let j=0;j<3;j++)pole(iron,0,2+j*4,0,.16,10.13,10.13,20);for(let x of [-.61,.61])pole(red,x,0,10.36,14,.089,.089,6);for(let j=1;j<=24;j++)box(iron,0,j*.56,10.36,1.28,.08,.09);box(fire,0,14,10.36,1.4,.18,.33);
pole(shale,0,0,0,13,10,10,20);pole(iron,0,13,0,1.6,10.2,.3,20);for(let i=0;i<16;i++){let a=i*.393;pole(iron,10*cos(a),0,10*sin(a),13,.13,.13,4);cable(cream,10*cos(a),12,10*sin(a),10*cos(a+.393),12,10*sin(a+.393),.12)}}
else {for(let x of [-4,0,4]){box(shale,x,0,0,.43,1.16,.55);box(cream,x,.86,0,.46,.22,.58)}box(iron,0,.59,0,12.78,.25,.24)}
}

;$run.rule=2;$module("saltline.js",$m,{"game":true});
