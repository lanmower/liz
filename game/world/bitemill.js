import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./bitemill.js";$run.rule=3;
import {build,material} from "./mesh/mesh.js"
export {attributes} from "./mesh/mesh.js"
export const schema='u8'
export const bounds=33
export const pointerEvents='none'
const {sin,cos,PI}=Math
const wine='#ac302c',blue='#226063',bone='#fae4ab',brass='#d59236',rust='#562e20'
function ticket(i){
 let o=new OffscreenCanvas(512,128),p=o.getContext('2d'),seed=17,R=()=>(seed=seed*16807%2147483647)/2147483647
 p.fillStyle=i?'#233e42':'#811b1c';p.fillRect(0,0,512,128);p.strokeStyle='#e3ac51';p.lineWidth=3;p.strokeRect(5,5,502,118);p.lineWidth=1;p.strokeRect(10,10,492,108)
 p.textAlign='center';p.shadowColor='#170c08';p.shadowOffsetY=3;p.fillStyle='#ffcc70';p.font='bold 16px Georgia';p.fillText(i?'✦    PAIN   GUARANTEED    ✦':'✦    W R E N C H   &   S O N    ✦',256,30)
 p.fillStyle='#ffedb0';p.font='bold 53px Georgia';p.fillText(i?'DR. WRENCH':'MILL OF TEETH',256,82,460);p.font='bold 21px Georgia';p.fillText(i?'ALL  TEETH  OUT  •  SIXPENCE':'MIND   THE   GAP',256,111)
 for(let n=0;n<3700;n++){p.fillStyle=n%3?'#1b140c66':'#ffe3a348';p.fillRect(R()*512,R()*128,2*R(),n%93?2:40*R())}return o
}
export const textures={molarAd:{source:[ticket(0),ticket(1)]}}
export const surfaces={molarOak:'cdn/texture-oak.png.pbr.json',molarTin:'cdn/texture-iron.png.pbr.json'}
export const shader=material(surfaces,textures,0,{recolor:Object.keys(surfaces),vertex:`
 let id=bitemill(k);let t=camera.time+at_x(k)*.23;var p=v.at;
 if(id==1.){
 let a=1.04*pow(max(.0,.48+.52*sin(3.*t+.8*sin(4.*t))),.66);
 let R=mat2x2f(cos(a),-sin(a),sin(a),cos(a));
 p=vec3f(p.x,R*(p.yz+vec2f(0.,4.65))-vec2f(0.,4.65));
 c.normal=vec3f(c.normal.x,R*c.normal.yz);
 }else if(id==3.){
 let a=t*2.1+.16*sin(11.*t);let R=mat2x2f(cos(a),sin(a),-sin(a),cos(a));
 p=vec3f(p.x,R*p.yz);c.normal=vec3f(c.normal.x,R*c.normal.yz);
 }else if(id==4.||id>=6.){
 let a=select(.065*sin(t*2.7)+.025*sin(t*6.),.25*sin(t*3.+at_z(k)),id==4.);
 let R=mat2x2f(cos(a),sin(a),-sin(a),cos(a));
 p=vec3f(R*p.xy,p.z);c.normal=vec3f(R*c.normal.xy,c.normal.z);
 }
 c.at=toWorld(p,k);
`,fragment:`
 let q=c.local.xy+c.local.z*vec2f(.63,.42);
 let dust=bellNoise(q*vec2f(6.,1.7))*.67+.33*bellNoise(q*24.);
 let chip=smoothstep(.57,.77,dust);
 s.color=mix(s.color,vec3f(.084,.022,.011),chip*.84)*(.66+.52*dust);
 s.roughness=mix(s.roughness,.83,chip);
 s.emissive+=s.color*.104;
 if(s.emissive.r>1.){s.emissive*=.89+.11*sin(camera.time*19.+q.x)-select(.0,.82,sin(camera.time*5.+floor(q.x*2.))>.87);}
`})
export function mesh(m,l,t){build(m,g=>{
 const far=l>1,id=t.bitemill,box=(x,y,z,a,b,c,r=0)=>g.box([x-a/2,y-b/2,z-c/2],[x+a/2,y+b/2,z+c/2],far?0:r),paint=(c,metal=false)=>g.surface(metal?'molarTin':'molarOak',1.5).color(c).roughness(.5).metalness(metal?.49:0),lamp=(x,y,z,r=.11,c='#ffb343')=>{g.save().surface(null).color(c).emissive(c,9);g.flat();for(let i=0;i<(far?3:4);i++){let a=i*PI*2/(far?3:4),b=a+PI*2/(far?3:4),A=[x+r*cos(a),y+r*sin(a),z],B=[x+r*cos(b),y+r*sin(b),z];for(let s of [-1,1])g.tri(A,B,[x,y,z+s*r])}g.restore()}
 if(id<2){
 
 const d=id===0?-1:1;g.save().scale(1,d,1);g.color('#99142a').roughness(.24).smooth()
 g.save().scale(1,1,.88);g.lathe([[0,1.6],[5.22,1.39],[5.93,1.52],[6.36,1.9],[6.49,2.69],[6.23,3.15],[5.96,3.3],[0,3.3]],far?14:24);g.restore()
 g.color('#400917');g.cylinder([0,1.47,0],[0,1.55,0],4.42,4.44,22)
 for(let i=-9;i<=8;i++){
 let a=(i+.5)*.282,x=5.19*sin(a),z=4.52*cos(a),fang=i===-3||i===2,h=fang?-.56:.035+.14*(1+sin(i*29));if(fang&&id===0)h=.8
 g.save().translate(x,0,z).rotate(0,a,.066*sin(i*7)).scale(.73,1,.8)
 g.color(i==4&&id?brass:i===-5?'#a28058':i%3?bone:'#eccb92').roughness(.19).metalness(i==4&&id?.61:0)
 g.lathe(far?[[0,h],[.91,h+.12],[1,1.77]]:[[0,h],[fang&&id?.15:.75,h+.046],[1,h+.34],[1.05,1.34],[.91,1.76],[.42,2]],far?4:7);g.restore()
 let b=6.46;if(!far||i%2===0)lamp(b*sin(a),2.66,.88*b*cos(a),.137,i%3?'#ffc74e':'#ff4015')
 }
 paint(brass,true);g.cylinder([-5.7,0,-4.65],[5.7,0,-4.65],.43,.43,10)
 for(let s of [-1,1])g.cylinder([s*4.35,0,-4.65],[s*4,2.25,-3.38],.45,.6,8)
 if(!id){g.surface(null).color('#c4394b').metalness(0);g.sphere([0,1.06,.88],[2.58,.62,3.61],10)}g.restore();return
 }
 if(id===2||id===5){let booth=id===5,w=booth?6:12,z=booth?1.66:5.25,h=booth?4.14:2.94
 paint(blue);box(0,h/2,0,w,h,z*2,.07);paint(wine);for(let y of [.18,h-.23])box(0,y,0,w+.43,.36,z*2+.45,.044)
 for(let x=-w/2;x<=w/2;x+=1){paint(brass,true);box(x,h/2,z+.05,.088,h-.31,.1);lamp(x,h-.21,z+.29,.134);for(let y of [.56,h-.58])lamp(x,y,z+.14,.082,'#ff5823')}
 if(booth){
 paint('#211311');box(0,2.28,z+.17,5.46,2.31,.21);paint(wine);box(0,1.15,z+.38,6,.21,1,.035)
 for(let i=-5;i<=5;i++){paint(i%2?bone:wine);g.save().translate(i*.6,3.39,z+.64).rotate(.31,0,0);box(0,0,0,.603,.12,1.64);g.restore();g.tri([i*.6-.3,3.18,z+1.4],[i*.6+.3,3.18,z+1.4],[i*.6+.09,2.77,z+1.38]);lamp(i*.6,3.12,z+1.43,.083)}
 for(let i=-4;i<=4;i++){let h=.21+.23*(1+sin(i*23));paint(i%2?blue:brass,true);g.save().translate(i*.52,1.25,z+.49);g.lathe([[.136,0],[.14,h],[.061,h+.05],[.061,h+.21],[0,h+.21]],7);g.restore()}
 for(let x of [-2.25,2.25]){paint(rust,true);box(x,4.79,z,.15,2,.16);lamp(x,5.81,z,.15)}
 }else{paint(brass,true);g.cylinder([0,h,0],[0,3.36,0],5.28,5.28,20)}return}
 if(id===3){paint(brass,true);g.cylinder([4.97,0,0],[9,0,0],.34,.34,10);g.cylinder([6,0,0],[6.83,0,0],.72,.68,10);g.cylinder([8.66,-2,0],[8.66,2,0],.38,.38,8)
 for(let d of [-1,1]){let row=[];for(let i=0;i<14;i++){let a=i*PI/7;row.push([8.66+1.46*cos(a),2*d+1.57*sin(a),0]);if(i%3===0)lamp(row[i][0],row[i][1],.26,.16)}g.tube(row,.282,5,true)}return}
 if(id===4){paint(blue);box(0,5.1,0,1,10.48,.68,.13);paint(wine);box(0,12,0,1.45,4.34,.95,.19);for(let i=0;i<9;i++){
 paint(i%4?bone:'#9f8346');for(let j=far?0:-1;j<=(far?0:1);j++)g.cylinder([j*.41,10.26+i*.43,.43],[j*.55,10.3+i*.43,1.86+.24*sin(i*33+j)],far?.6:.19,far?.61:.22,4)
 lamp(0,1+i,.41,.142,i%2?'#acfafa':'#ff4621')}
 paint(brass,true);for(let y of [.18,9,9.42])box(0,y,0,1.16,.21,.81);return}
 const w=id===6?8:5,h=w/4
 paint(wine);box(0,-h*.5,0,w+.24,h+.22,.2,.045)
 for(let s of [-1,1]){paint(brass,true);box(0,-h*.5+s*(h*.5+.04),.11,w+.2,.105,.121);box(s*w*.5,-h*.5,.11,.1,h,.12);g.torus([s*(w*.5+.19),-h*.5,0],[0,0,1],h*.38,.089,8);lamp(s*(w*.5+.27),-h*.5,.09,.163,'#ff4923');for(let i=-6;i<=6;i+=far?2:1)lamp(i*w/13,-h*.5+s*(h*.5+.044),.184,.078)}
 g.surface(null).texture('molarAd',id-6).color('#ffffff').metalness(0).emissive('#ffc36a',.13);g.quad([-w/2,-h,.122,0,1],[w/2,-h,.122,1,1],[w/2,0,.122,1,0],[-w/2,0,.122,0,0])
})}

;$run.rule=2;$module("bitemill.js",$m,{"game":true});
