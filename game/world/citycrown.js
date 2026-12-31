import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./citycrown.js";$run.rule=3;import {build,material} from "./mesh/mesh.js"
import {surfaces as old} from "./stuff.js"
export {attributes} from "./mesh/mesh.js"
export const schema='u8'
export const surfaces={crownStone:old.stone,crownBrick:'cdn/texture-brick.png.pbr.json',crownIron:'cdn/texture-iron.png.pbr.json'}

function sheets(){
 let a=new OffscreenCanvas(1024,1024),c=a.getContext('2d'),seed=807,r=()=> (seed=seed*16807%2147483647)/2147483647
 function fill(k,x,y,w,h){c.fillStyle=k;c.fillRect(x,y,w,h)}
 function ring(k,x,y,d,w){c.beginPath();c.arc(x,y,d,0,7);c.strokeStyle=k;c.lineWidth=w;c.stroke()}
 function txt(k,s,x,y,h,w,font='serif'){c.fillStyle=k;c.font='bold '+h+'px '+font;c.textAlign='center';c.textBaseline='middle';c.fillText(s,x,y,w)}
 fill('#111418',0,0,1024,1024)
 for(let i=0;i<6;i++){
  c.save();c.translate(i*128,0)
  let lit=i>1, door=i===5
  fill('#74624b',3,3,122,250);fill('#302b26',5,5,118,246)
  let g=c.createLinearGradient(0,8,24,245)
  g.addColorStop(0,lit?'#432414':'#131923');g.addColorStop(.33,['#526374','#2f353e','#c07342','#61777b','#ffe0a4','#ffa455'][i]);g.addColorStop(1,lit?'#542a1a':'#13191e');fill(g,10,10,108,236)
  for(let j=0;j<70;j++)fill(r()<.6?'#29140821':'#ffd19e0e',10+r()*101,10,2+r()*5,236)
  for(let j=0;j<17;j++)fill('#0c101588',12+r()*97,244,5,-12-r()*32)
  for(let x of [10,37,62,88,115])fill('#161a1b',x,9,x==62?6:3,238)
  for(let y of [42,78,114,151,188,224]){fill('#211d1c',8,y,112,y==114?8:4);fill('#816345',8,y,112,1)}
  if(door){fill('#19181a',8,157,112,90);for(let x of [13,68]){fill('#875c32',x,165,46,70);fill('#242424',x+2,167,42,66);fill('#e5af6a',x+17,126,14,5)}}
  c.restore()
 }
 c.save();c.translate(896,128);fill('#e9bf7a',-126,-126,252,252);ring('#241918',0,0,120,13);ring('#784731',0,0,83,2)
 for(let j=1;j<=60;j++){c.rotate(Math.PI/30);fill('#392313',-1,-114,2,6);if(j%5===0)txt('#1a1211',''+j/5,0,-97,24,33)}
 c.rotate(-.67);fill('#161515',-6,-69,12,80);c.rotate(3.6);fill('#181718',-4,-101,8,122);c.restore()
 let names=['R I A L T O','G R A N D   H O T E L','GREYHAVEN CENTRAL','H.M.  CUSTOMS','THE BLACK TIDE','THE GRAND','B O N D E D   •   04','NIGHT MAIL']
 names.forEach((s,i)=>{
  let x=i%2*512,y=256+(i>>1)*128,k=i===0?'#ff5643':i===4?'#342720':'#ffda94'
  fill(i===4?'#ffdeac':'#191718',x,y,512,128)
  for(let dy of [10,117])fill(k,x+8,y+dy,496,2)
  c.shadowColor=i===0?'red':'#d96a11';c.shadowBlur=13;txt(k,s,x+256,y+68,74,466,i%2?'serif':'sans-serif');c.shadowBlur=0
  if(i===4)for(let l=0;l<8;l++)fill('#44271566',x,y+l*16,512,1)
 })
 for(let j=0;j<4;j++){
  c.save();c.translate(128+j*256,896)
  fill(['#774438','#19323e','#1d2228','#4b382e'][j],-123,-124,246,248)
  if(j<2){ring('#edb778',0,0,64,48);for(let t=0;t<14;t++)fill('#11151a',-110+t*16,r()*53-9,18,80);txt('#ffd39e',j?'NIGHT MAIL':'BLACK TIDE',0,84,29,220);txt('#ffe0bc','•  BRITISH  PICTURES  •',0,-100,13,200)}
  else for(let t=-119;t<120;t+=9){fill('#100f0e',-120,t,240,3);fill('#857360',-120,t+3,240,1)}
  c.restore()
 }
 for(let i=0;i<26000;i++)fill('#1218222a',r()*1024,r()*1024,1+r()*2,1+r()*10)
 return a
}
export const textures={crownPane:{source:sheets()}}
export const shader=material(surfaces,textures,0,{recolor:Object.keys(surfaces),fragment:`
 let spill=1.-smoothstep(1.,6.,c.at.y);
 let damp=bellNoise(c.at.xz*vec2f(2.2,2.7)+vec2f(.042,.12)*c.at.y);
 s.color*=.91+.18*damp-.23*spill;
 s.emissive*=s.color;
 s.emissive+=s.color*vec3f(.055,.076,.1)*(.7+.4*c.normal.y);
`})
export function mesh(m,lod,t){build(m,g=>{
 let n=t.citycrown,cin=n===0,rail=n===1,grand=n===2,dock=n===3,H=[14,18,24,10][n],stone='#a28f79',sand='#caba9b',dark='#393736',bronze='#84633d',roof='#3a4947',brick='#814734',red='#fc5643',gold='#ffbf73',both=[-1,1],pi=Math.PI
 function mat(k,p=0){g.flat().texture(null).surface(p?null:k===brick?'crownBrick':k===stone||k===sand?'crownStone':'crownIron',k===brick?3:2).color(k).roughness(p?.26:.48).metalness(.09).emissive(p?'#ffffff':null,p)}
 function B(x,y,z,w,h,d,k,p=0){mat(k,p);g.box([x-w/2,y-h/2,z-d/2],[x+w/2,y+h/2,z+d/2])}
 function L(x,y,z,r,f){g.save().translate(x,y,z).rotate(0,r,0);f();g.restore()}
 function panel(x,y,z,w,h,i,p){
 let a=i<6?[128*i,0,128,256]:i===6?[768,0,256,256]:i<15?[(i-7)%2*512,256+((i-7)>>1)*128,512,128]:[(i-15)*256,768,256,256]
 let P=(u,v)=>[x+(u-.5)*w,y+(.5-v)*h,z,(a[0]+5+u*(a[2]-10))/1024,(a[1]+5+v*(a[3]-10))/1024]
 g.save().surface(null).texture('crownPane').color('#ffffff').roughness(.235).emissive('#ffffff',p).quad(P(0,1),P(1,1),P(1,0),P(0,0));g.restore()
 }
 function beam(a,b,d,k=dark){mat(k);g.tube([a,b],d,4)}
 function ring(y,w,h,k,z=0,d=w){B(0,y,z,w,h,d,k)}
 function panes(w,d,y,f,bays,frontOnly=false){
 for(let a=0;a<(frontOnly?1:4);a++)L(0,0,0,a*pi/2,()=>{
  let z=(a%2?w:d)/2,step=(a%2?d:w)/bays
  for(let j=0;j<bays;j++)for(let l=0;l<f;l++){
   let hash=(j*73+l*191+a*43+j*l*7+n*11)%37,i=hash<24?hash%2:2+hash%3
   panel((j+.5-bays/2)*step,y+3.4*l,z+.04,step*.6,2.47,i,i<2?.13:i===4?.62:.42)
  }
 })}
 
 ring(H/2,50,H,rail||dock?brick:stone)
 ring(.42,50.29,.84,dark);ring(4.97,50.59,.44,stone);ring(5.28,50.77,.18,dark);ring(H-.36,50.8,.61,stone);ring(H+.08,51,.25,roof)
 panes(50,50,7.31,[2,3,5,1][n],12)
 for(let a=0;a<4;a++)L(0,0,0,a*pi/2,()=>{
 for(let j=-6;j<=6;j++){
  let x=j*50/12
  if(j%2===0||grand)B(x,H/2,25,.54,H,.56,rail||grand?sand:stone)
  if(j===6)break
  x+=25/12
  if(a||Math.abs(x)>10){
   let cargo=dock||a===2
   panel(x,2.47,25.065,cargo?3.86:3.36,4.53,cargo?17+(j&1):cin?15+(j&1):j%3===0?5:2,.37)
  }else panel(x,2.4,25.08,3.89,4.42,5,.64)
 }
 for(let j=1;j<=[2,3,5,1][n];j++)B(0,5.93+3.4*(j-1),25.07,50,.16,.39,stone)
 if(!a&&grand)for(let s of both)for(let j=0;j<3;j++){
  let x=s*(8.35+.47*j);B(x,15.56,25.35,.41,17-j,1,bronze);B(x,15.56,25.89,.105,16.8-j,.13,gold,1.5)
 }
 if(rail||dock)for(let j=-6;j<6;j++){
  let x=(j+.5)*50/12
  B(x,8.69,25.07,3,.24,.29,sand);B(x,8.72,25.22,.54,.54,.14,stone)
 }
 for(let s of both){let x=s*9.96
 B(x,2.45,25.21,.35,4.8,.6,bronze);B(x,3,25.69,.48,1.41,.42,gold,1.8);B(x,3.81,25.62,.69,.25,.72,dark)}
 if(a!==0){B(0,5.52,25.42,13,2,.18,dark);panel(0,5.52,25.54,12.81,1.85,[7,9,12,13][n],.65)}
 })
 
 let D=cin?3.24:2.53
 B(0,4.83,25+D/2,21,cin?1.55:.66,D,dark)
 for(let s of both){beam([9*s,7.5,25],[9*s,5,25+D],.091);beam([5*s,7.5,25],[5*s,5,25+D],.091)}
 for(let y of [cin?4.04:4.47,cin?5.63:5.14])B(0,y,25+D/2,21.1,.1,D+.12,cin?red:gold,2.3)
 if(cin)panel(0,4.85,25+D+.02,15,1.51,11,1.1)
 for(let j=-5;j<=5;j++)B(j*1.9,cin?4.02:4.43,26.3,.87,.07,.42,gold,1.4)
 if(cin){
  for(let s of both){B(10*s,10,25,3,10,1.1,stone);for(let j=0;j<3;j++)B(10*s+j*.56-.56,10,25.6,.12,9,.12,red,2)}
  for(let j=0;j<3;j++)B(0,12+j*2,21-j,16-j*4,8,10,sand)
  for(let j=0;j<4;j++)B(0,12+j*.5,26.06,15,.12,.16,red,1.4)
  panel(0,9,26.12,16,4.9,7,3)
  B(-6,16,26.86,.54,17,3.2,dark)
  for(let s of both){L(-6+s*.31,16,26.86,s*pi/2,()=>{g.save().rotate(0,0,-pi/2);panel(0,0,0,16.6,3,7,3);g.restore()});B(-6,16+s*8.5,26.86,.67,.22,3.4,gold,2)}
  B(-6,16,28.52,.31,17,.12,red,2);ring(15,33,3,roof,-4,29)
 }else{
 B(0,6.51,25.32,19,2.6,.64,dark);panel(0,6.51,25.69,18.8,2.44,[0,9,8,10][n],1.36)
 }
 if(grand){
 for(let [base,w,f,b] of [[24,37,5,10],[41,25,4,7],[54.6,15,3,4]]){
 ring(base+1.7*f,w,3.4*f,stone);panes(w,w,base+1.7,f,b);ring(base+3.4*f,w+.8,.46,roof)
 for(let a=0;a<4;a++)L(0,0,0,a*pi/2,()=>{for(let s of both){B(s*(w/2-.2),base+1.7*f,w/2,.66,3.4*f+2,.66,sand);B(s*(w/2-.2),base+1.7*f,w/2+.37,.14,3.4*f,.14,gold,.91)}})
 }
 for(let i=0;i<5;i++)ring(66+i*2,12-i*2,2.5,i%2?bronze:roof)
 ring(78,.36,12,bronze);B(0,84,0,.57,.68,.57,red,4)
 for(let a=0;a<4;a++)L(0,0,0,a*pi/2,()=>{B(0,26,24.85,19,3.87,.57,dark);panel(0,26,25.16,18,3,12,2)})
 }
 if(rail){
 L(0,18,19.7,0,()=>{
 ring(10,10,20,brick);for(let y of [.45,8,17,19])ring(y,11.4,.61,stone)
 for(let a=0;a<4;a++)L(0,0,0,a*pi/2,()=>{
 for(let s of both){B(4.51*s,10,5,.88,21,.93,sand);B(4.51*s,21,5,.69,3,.71,roof);B(4.51*s,22.64,5,.4,.31,.45,gold,2)}
 for(let j=-1;j<=1;j++)panel(j*1.92,4.25,5.06,1.38,5.61,0,.23)
 mat(bronze);g.cylinder([0,12.5,4.97],[0,12.5,5.31],3.72,3.56,24)
 let dial=(a,r)=>[r*Math.cos(a),12.5+r*Math.sin(a),5.33,(896+126*r*Math.cos(a)/3.42)/1024,(128-126*r*Math.sin(a)/3.42)/1024]
 g.save().surface(null).texture('crownPane').color('#ffffff').emissive('#ffffff',1.26)
 for(let i=0;i<24;i++)g.tri(dial(0,0),dial(i*pi/12,3.42),dial((i+1)*pi/12,3.42));g.restore()
 })
 mat(roof);g.lathe([[7.74,20],[4,25],[2.9,26],[2.6,30],[3.3,30.4],[2.6,32],[.41,35],[.07,39]],8)
 ring(28,4.99,2.67,gold);ring(39,.25,3,bronze);B(0,40.5,0,.38,.48,.38,gold,2)
 })
 for(let s of both){B(17*s,18,0,12,2,48,roof);B(17*s,20,0,8,2,44,dark);B(17*s,21,0,4,.65,44,roof)}
 }
 if(dock){
 for(let s of both)L(14*s,10,10*s,s*1.05,()=>{
 for(let a of both)for(let b of both)beam([a*4,0,b*4],[a,8,b],.43,brick)
 ring(8,5,1,dark);B(0,10,-1,4,4,7,brick);panel(0,10.61,2.55,3.7,2,3,.85)
 for(let a of both){beam([a*1.8,12,-4],[0,20,-1],.24,brick);beam([a*1.8,12,2],[0,20,-1],.21,brick);beam([0,20,-1],[a,25,19],.091)}
 for(let a of both)beam([a,9,2],[a,25,19],.26,brick)
 for(let i=0;i<10;i++)beam([i%2?1:-1,9+i*1.6,2+i*1.7],[i%2?-1:1,10.6+i*1.6,3.7+i*1.7],.13,brick)
 beam([0,25,19],[0,11,19],.08);B(0,11,19,.63,1,.63,bronze);B(0,25,19,2.5,.56,.67,dark);B(0,25.48,19,.32,.5,.34,red,4)
 })
 }
})}

;$run.rule=2;$module("citycrown.js",$m,{"game":true});
