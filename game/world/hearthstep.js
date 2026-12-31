import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./hearthstep.js";$run.rule=3;import {build} from "./stoneBudget.js"
import {kitOf} from "./bellart.js"
export {attributes} from "./mesh/mesh.js"
import {surfaces,textures as inks,houseCoat} from "./bellart.js"
export {surfaces}
function china(){
 const a=new OffscreenCanvas(640,320),c=a.getContext('2d')
 c.fillStyle='#e1d5bb';c.fillRect(0,0,640,320)
 const blue='#223952'
 function oval(x,y,w,h,ink){c.beginPath();c.ellipse(x,y,w,h,0,0,6.29);c.fillStyle=ink;c.fill()}
 for(let [w,h,col] of [[318,158,blue],[305,145,'#f0dec1'],[300,140,blue],[296,136,'#e6d7b8']])oval(320,160,w,h,col)
 c.fillStyle=blue;c.textAlign='center';c.font='bold 68px Georgia,serif';c.fillText('BELLGRAVE',320,182,476);c.font='italic 36px Georgia,serif';c.fillText('Manor',320,232)
 for(let i=-1;i<=1;i++){c.save();c.translate(320+65*i,66+8*Math.abs(i));c.scale(i?.65:1,i?.65:1);for(let j=0;j<8;j++){c.rotate(.7854);oval(0,-19,6,12,blue)}oval(0,0,8,8,'#aa772c');c.restore()}
 let k=34;for(let j=0;j<6200;j++){k=k*16807%2147483647;let x=k/2147483647;k=k*16807%2147483647;c.fillStyle=j%4?'#48352819':'#fffbd83f';c.fillRect(x*640,k/2147483647*320,1+j%4,2)}return a
}
export const textures={...inks,porchSeal:{source:china()}}
export const shader=houseCoat(textures,'')
export const schema='bool'
export function mesh(m){build(m,g=>{
 const {L,B,S,r,R}=kitOf(g),tau=6.2831853
 L(2.074,1.458,.193,0,()=>{
  S('bi',.31,.34,.43);g.save().scale(1,.52,1);R([0,0,-.155],[0,0,.012],'#413424',.211,.214,40);R([0,0,.012],[0,0,.021],'#9c7948',.214,.211,40);g.restore()
  g.save().surface(null).texture('porchSeal').metalness(0).roughness(.23).color('#f5efdf')
  const point=a=>[.209*Math.cos(a),.107*Math.sin(a),.023,.5+.5*Math.cos(a),.5-.5*Math.sin(a)]
  for(let i=0;i<48;i++)g.tri([0,0,.029,.5,.5],point(tau*i/48),point(tau*(i+1)/48));g.restore()
  for(let j of [-1,1]){R([j*.174,0,.022],[j*.174,0,.029],'#ba914b',.009,.007,10);B(j*.174,0,.029,.002,.011,.001,'#493024')}
 })
 for(let side of [-1,1])L(side*2.075,0,side>0?.88:.79,side*.17,()=>{
 S('bs',.66,.62);g.color('#9f5036').lathe([[0,0],[.225,0],[.236,.028],[.229,.064],[.3,.45],[.327,.46],[.334,.55],[.32,.565],[.292,.56],[.28,.48],[0,.47]],32)
 for(let y of [.08,.39,.47,.535])g.color('#d19965').torus([0,y,0],[0,1,0],y<.1?.235:y<.44?.291:.333,.007,32)
 for(let j=0;j<30;j++)L(0,.31,0,j*tau/30,()=>g.color('#ce9864').sphere([0,0,.276],[.018,.023,.009],7))
 g.color('#261a13').sphere([0,.49,0],[.284,.043,.284],18)
 for(let j=0;j<52;j++)L(0,.51,0,j*2.4,()=>{
 let length=.23+r()*.25,high=.09+r()*.27,width=.036+r()*.041
 g.color(['#536331','#3d542d','#728044','#304633'][j%4]).parametric((u,v)=>[(v-.5)*2*width*Math.sin(u*3.14),high*Math.sin(u*2.31)-u*u*(j%4===0?.32:.1)+.026*Math.abs(v-.5),length*u],7,2)
 })
 for(let j=0;j<19;j++)L(0,.51,0,2.4*j,()=>{
 let d=.38*Math.sqrt(j/19),h=.61-d*.86+r()*.16
 g.color('#728138').tube([[0,0,.08],[0,h*.6,d*.64],[0,h,d]],.004,5)
 g.save().translate(0,h,d).rotate(.44+r()*.45,0,0)
 for(let k=0;k<12;k++)L(0,0,0,k*tau/12,()=>g.color(j%5?'#faebca':'#efb542').sphere([0,0,.043],[.012,.006,.028+r()*.012],7))
 g.color('#c78121').sphere([0,.004,0],[.026,.016,.026],9);g.restore()
 })
 })
 S('bv',.41,.96);L(0,0,.96,-.013,()=>{
 B(0,.012,0,2.03,.024,1.17,'#592d22',.009);B(0,.024,0,1.96,.007,1.1,'#b38048');B(0,.028,0,1.89,.004,1.03,'#653628');B(0,.031,0,1.83,.004,.97,'#9d6e42')
 for(let s of [-1,1])for(let j=0;j<75;j++)R([s,.014,j*.015-.55],[s*(1.065+.046*r()),.004,j*.015-.545],j%2?'#a57447':'#c8a46d',.006,.003,4)
 for(let x of [-.65,0,.65])L(x,.035,0,r(),()=>{let a=x?.61:1;for(let i=0;i<16;i++)L(0,0,0,i*tau/16,()=>g.color(i%2?'#dda448':'#eec374').sphere([0,0,.22*a],[.049*a,.004,.155*a],9));g.color('#502a1b').sphere([0,.004,0],[.133*a,.006,.133*a],18)})
 })
})}

;$run.rule=2;$module("hearthstep.js",$m,{"game":true});
