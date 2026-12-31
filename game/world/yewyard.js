import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./yewyard.js";$run.rule=3;import {material as scenePaint} from "./relief.js"

import {build,material} from "./mesh/mesh.js"
export {attributes} from "./mesh/mesh.js"
export const schema='u8'
export const surfaces={gardenElm:'cdn/texture-oak.png.pbr.json',gardenClay:'cdn/texture-brick.png.pbr.json',gardenTin:'cdn/texture-iron.png.pbr.json',gardenSlab:'cdn/texture-stone.png.pbr.json'}
function lettering(){
 const c=new OffscreenCanvas(1024,224),p=c.getContext('2d');let seed=343,r=()=>(seed=seed*16807%2147483647)/2147483647
 p.fillStyle='#192925';p.fillRect(0,0,1024,224);p.fillStyle=p.strokeStyle='#eed49d';p.textAlign='center'
 for(let i of [10,19]){p.lineWidth=i===10?6:2;p.strokeRect(i,i,1024-i*2,224-i*2)}
 p.font='bold 39px Georgia,serif';p.fillText('B E L L G R A V E     •     1 8 9 1',512,76)
 p.font='bold 89px Georgia,serif';p.fillText('BURIAL  GARDENS',512,175)
 for(let s of [-1,1]){p.fillRect(512+s*336-83,61,166,2);for(let j of [-1,1])for(let i=0;i<6;i++){p.beginPath();p.ellipse(512+s*(279+i*22),62+j*8,13,4,s*j*.55,0,6.3);p.fill()}}
 for(let i=0;i<7700;i++){p.fillStyle=i%4?'#26170e54':'#a27c4e52';p.fillRect(r()*1024,r()*224,r()**5*13+1,r()**6*33+1)}return c
}
export const textures={yewInk:{source:lettering()}}
export const shader=scenePaint(surfaces,textures,0,{recolor:Object.keys(surfaces),fragment:`
 let here=c.at;let st=vec2f(here.x+here.z*.78,here.y*.39+here.z*.28);let pat=bellNoise(st*10.);let dry=bellNoise(st*45.);
 let damp=(1.-smoothstep(.05,.48,here.y))*(.45+.55*pat);s.color*=mix(vec3f(.74+.31*pat+.15*dry),vec3f(.34,.38,.21),damp*.8);s.roughness=mix(s.roughness,.28,damp*.57);
`})
export function mesh(m,l,t){build(m,g=>{
 const k=t.yewyard,{sin,cos,PI}=Math,near=g.lod<=1;let seed=481+k*157,r=()=>(seed=seed*16807%2147483647)/2147483647
 const B=(x,y,z,w,h,d,e=.006)=>g.box([x-w/2,y-h/2,z-d/2],[x+w/2,y+h/2,z+d/2],e),rod=(a,b,w)=>g.cylinder(a,b,w,w,near?8:5)
 const wood=(c='#674933')=>g.surface('gardenElm',.75).color(c).metalness(0).roughness(.59),iron=(c='#473e35')=>g.surface('gardenTin',.41).color(c).metalness(.59).roughness(.43),rock=()=>g.surface('gardenSlab',.98).color('#756e5e').roughness(.71).metalness(0),plain=c=>g.surface(null).roughness(.59).metalness(0).color(c)
 function leaf(x,y,z,a,L,w,slope){
  let u=cos(a)*L,v=sin(a)*L,A=[x,y,z],D=[x+u,y+slope,z+v],C=[x+.49*u,y+.36*slope+.043,z+.49*v];
  for(let s of [-1,1]){let P=[x+.38*u+s*w*sin(a),y+.42*slope,z+.38*v-s*w*cos(a)];g.tri(A,C,P).tri(C,D,P)}
 }
 function roses(x,y,z,many,H){
  g.save();for(let i=0;i<many;i++){
   let a=r()*6.28,h=H*(.48+r()*.65),u=x+h*.43*cos(a),v=z+h*.43*sin(a),Y=y+h
   plain('#54462b');g.tube([[x,y,z],[(x+u)*.5,y+h*.54,(z+v)*.5],[u,Y,v]],[.007,.005,.003],4)
   for(let j=1;j<6;j++){let f=j*.15;g.color(.26+.17*r(),.05,90+36*r());leaf(x+(u-x)*f,y+f*h,z+(v-z)*f,a+2.4*j,.11+r()*.067,.041,.09*r()-.047)}
   if(i%4===1)continue
   let light=i%5!==0;g.color(light?'#bcaa7e':'#6e2424');g.sphere([u,Y,v],[.036,.033,.036],6)
   if(near)for(let j=0;j<7;j++){let angle=j*2.4,R=j<4?.05:.029;g.color(light?(j%2?'#eadbc2':'#d5c3a6'):'#822f29');leaf(u,Y,v,angle,R,.03,.02+.05*r())}
  }g.restore()
 }
 function pot(x,y,z,s,n=0){
  g.save().translate(x,y,z).scale(s,s,s);g.surface('gardenSlab',.34).color(r()>.55?'#a65237':'#82432f').metalness(0).roughness(.68)
  g.lathe([[0,0],[.102,0],[.11,.012],[.155,.219],[.169,.22],[.171,.232],[.171,.27],[.164,.276],[.145,.276],[.141,.24],[.091,.031],[0,.031]],near?20:10)
  if(n){plain('#291e15').cylinder([0,.202,0],[0,.232,0],.133,.135,12);roses(0,.225,0,n,.43)}g.restore()
 }
 function taper(x,y,z,h){g.save().translate(x,y,z);plain('#e7c595').lathe([[0,0],[.043,0],[.039,h],[.02,h-.011],[0,h-.01]],10);plain('#4d3526');rod([0,h-.013,0],[0,h+.022,0],.003);plain('#ffce81').emissive('#ff9329',4).sphere([0,h+.042,0],[.012,.036,.013],7);g.restore()}
 if(k===1){ 
  iron('#896a3c');g.torus([0,-.058,0],[0,0,1],.054,.008,18);g.lathe([[0,-.104],[.039,-.114],[.049,-.15],[.099,-.17],[0,-.19]],16)
  iron();g.lathe([[0,-.875],[.302,-.875],[.334,-.844],[.338,-.791],[.311,-.777],[.304,-.826],[0,-.826]],26)
  for(let j=0;j<24;j++){
   g.save().rotate(0,j*PI/12,0);iron(j%3?'#64513c':'#433834');g.tube([[0,-.159,.045],[0,-.192,.15],[0,-.253,.238],[0,-.328,.289],[0,-.41,.312],[0,-.8,.312]],j%6?.006:.011,5);g.restore()
  }
  iron('#a67b43');for(let y of [-.409,-.46,-.74,-.809])g.torus([0,y,0],[0,1,0],y<-.8?.34:.314,.009,24)
  wood();rod([-.31,-.61,0],[.31,-.61,0],.017);return
 }
 if(k>=2){
  if(k===4){ 
   for(let j=0;j<13;j++){let x=r()*1.65-.8,z=r()*.86-.43;for(let i=0;i<10;i++){plain('#48512b').color(.24+.18*r(),.055,87+r()*45);leaf(x,0,z,2.4*i+r(),.12+.33*r(),.025+.039*r(),.07+r()*.36)}}
   roses(-.27,0,.07,7,.66);roses(.38,.01,-.1,4,.41);return
  }
  
  for(let s of [-1,1]){
   rock();for(let j=-1;j<=1;j++)if(k===2||s===1||j!==0)B(s*.61,.084,j*.768,.155,.194,.749,.023)
   rock();B(0,.08,s*1.093,1.07,.173,.14,.023)
   for(let b of [-1,1]){let x=s*.61,z=b*1.09;rock();B(x,.128,z,.22,.282,.22,.023);iron();rod([x,.25,z],[x,.674,z],.024);iron('#907343');g.sphere([x,.687,z],[.053,.082,.053],9);g.torus([x,.57,z],[1,0,0],.053,.011,9)}
   if(k===3&&s===-1)continue
   for(let j=0;j<33;j++){
    let f=j/32;g.save().translate(s*.61,.565-1.074*f*(1-f),2.18*f-1.09).rotate(.46*(1-2*f),0,j%2?1.57:0);iron(j%5?'#50463d':'#704f32');g.scale(1,1,1.81).torus([0,0,0],[1,0,0],.025,.0065,near?8:5);g.restore()
   }
  }
  plain('#342c1f');g.sphere([0,.022,0],[.563,.115,1.06],12);roses(.18,.087,-.54,8,.48);roses(-.245,.087,.1,5,.31)
  for(let i=0;i<4;i++)taper(-.32+i*.116,.17,-1.09,.089+r()*.18)
  return
 }
 
 wood('#473626');B(0,3.246,-2.709,3.41,.791,.135,.028)
 g.save().surface(null).texture('yewInk').color('#fff').emissive('#ffa153',.038);g.quad([1.653,2.887,-2.78,0,1],[-1.653,2.887,-2.78,1,1],[-1.653,3.602,-2.78,1,0],[1.653,3.602,-2.78,0,0]);g.restore()
 for(let s of [-1,1]){
  iron();for(let y of [3.05,3.441])rod([s*1.55,y,-2.81],[s*1.55,y,-2.43],.026)
  wood();B(s*1.705,1.965,2.053,1.93,.059,.525)
  for(let b of [-1,1]){let x=s*1.705+b*.664;iron();rod([x,1.51,2.345],[x,1.931,1.854],.02);B(x,1.724,2.314,.071,.471,.034)}
  for(let j=0;j<5;j++){let x=s*(1.101+j*.317);pot(x,1.995,2.07,.67+r()*.24,j%3===0?6:0);if(j===1)for(let e=1;e<=3;e++)pot(x,1.995+.072*e,2.07,.74)}
  for(let j=0;j<4;j++)pot(s*(1.19+.369*j),1.055,1.25+.38*r(),.88+.22*r(),j%2?0:8)
  
  for(let j=0;j<10;j++){
   let x=s*(1.64+j*.152),H=.18+r()**2*1.77,prev=[x,3.49,-2.659];plain('#4c3e22');for(let h=0;h<12;h++){
    let a=h*2.4+j,p=[x+.07*sin(a*.39),3.48-H*(h+1)/12,-2.728+.037*cos(a)];plain('#463727');rod(prev,p,.006);g.color(.24+.15*r(),.058,102+r()*32);leaf(...p,a,.12+.09*r(),.071,-.091);prev=p
   }
  }
 }
 iron();g.tube([[-1.79,3.45,-2.549],[-1.79,3.11,-2.549],[-1.79,3.041,-2.577],[-1.79,3.019,-2.641],[-1.79,3.074,-2.689]],.014,7)
 
 for(let i=0;i<2;i++){
  g.save().translate(2.63-i*.399,.01,-2.71).rotate(.07,0,-.15-i*.092)
  wood('#8e623c');rod([0,.288,0],[0,1.34,0],.023);iron();rod([0,.226,0],[0,.51,0],.031);g.tube([[-.094,1.57,0],[-.097,1.466,0],[0,1.31,0],[.097,1.466,0],[.094,1.57,0]],.015,7);wood();rod([-.11,1.57,0],[.11,1.57,0],.025);iron();if(i){B(0,.292,0,.254,.045,.05);for(let j=-2;j<3;j++)g.tube([[.056*j,.29,0],[.056*j,.128,-.023],[.056*j,0,-.027]],[.015,.011,.005],6)}else g.extrude([[-.14,.31],[-.125,.072],[0,0],[.125,.072],[.14,.31]],.04,.008);g.restore()
 }
 wood();B(2.612,1,-2.695,.708,.069,.042)
 for(let j=0;j<3;j++)pot(-2.57+j*.465,0,-2.776+r()*.37,1.27,j===0?9:4)
 
 g.save().translate(.0,3.46,-2.57);iron();g.tube([[0,0,0],[0,.48,0],[0,.563,-.14],[0,.55,-.57],[0,.34,-.64]],.025,8);g.translate(0,.36,-.64);iron('#35453a');g.lathe([[0,0],[.075,-.06],[.099,-.168],[.287,-.248],[.294,-.267],[.26,-.27],[.067,-.201],[0,-.199]],18);plain('#ffe1b1').emissive('#ffb051',3).sphere([0,-.303,0],[.082,.121,.082],12);g.restore()
})}

;$run.rule=2;$module("yewyard.js",$m,{"game":true});
