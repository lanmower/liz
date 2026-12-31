import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./linenbill.js";$run.rule=3;
import {makeStain} from "./landingStain.js"
export function paperArt(){
 const a=new OffscreenCanvas(768,1024),c=a.getContext('2d');let seed=6831
 const r=()=> (seed=seed*16807%2147483647)/2147483647
 c.drawImage(makeStain(),0,0,768,640)
 function oval(x,y,w,h,t,col){c.fillStyle=col;c.beginPath();c.ellipse(x,y,w,h,t,0,6.284);c.fill()}
 function pen(col,w,...pts){c.strokeStyle=col;c.lineWidth=w;c.beginPath();for(let i=0;i<pts.length;i+=2)c.lineTo(pts[i],pts[i+1]);c.stroke()}
 function text(txt,x,y,font,col='#45382b'){c.fillStyle=col;c.font=font;c.fillText(txt,x,y)}
 for(let k=0;k<3;k++){
  c.save();c.translate(k*256,640);c.beginPath();c.rect(0,0,256,384);c.clip()
  const shade=c.createRadialGradient(117,173,61,109,168,250);shade.addColorStop(0,['#dbcaa3','#eee2bf','#c9b689'][k]);shade.addColorStop(1,'#8e6a3f');c.fillStyle=shade;c.fillRect(0,0,256,384)
  if(k===0){
   c.strokeStyle='#605039';c.strokeRect(18,21,220,338);c.strokeRect(21,24,214,332)
   text('BELLGRAVE',41,63,'bold 26px Georgia');text('LINEN   •   RETURN',54,86,'14px Georgia')
   for(let i=0;i<9;i++)pen('#765f49',1,21,108+i*28,235,108+i*28)
   pen('#96514a',1,175,108,175,332)
   ;['Sheets','Pillow cases','Table linen','Aprons','Night dresses','Hand towels','Stockings'].forEach((s,i)=>{text(s,32,128+i*28,'italic 17px Georgia');text(['6','12','2','3','1','8','4'][i],194,129+i*28,'italic 20px Georgia','#27435c')})
   c.save();c.translate(151,289);c.rotate(-.28);c.lineWidth=3;c.strokeStyle='#86362d';c.strokeRect(-50,-17,100,34);text('MISSING',-44,8,'bold 20px Georgia','#86362d');c.restore()
  }else if(k===1){
   for(let j=0;j<5;j++){let x=42+j*44,y=162+r()*74;pen('#4e693990',4,x-7,306,x,y);pen('#507534aa',5,x-6,280,x+14,y+23);for(let i=0;i<7;i++){let t=i*.898;oval(x+Math.cos(t)*15,y+Math.sin(t)*15,13,5,t,j===2?'#a3272bcb':'#48618cad')}oval(x,y,10,10,0,'#ce8d24')}
   for(let j=0;j<36;j++){let x=r()*245;pen('#48723278',3,x,311,x+18*r(),285+13*r())}
   oval(61,69,25,23,0,'#dd9d35');for(let i=0;i<12;i++){let t=i*.524;pen('#c28321',3,61+31*Math.cos(t),69+31*Math.sin(t),61+45*Math.cos(t),69+47*Math.sin(t))}
   for(let x of [54,69])oval(x,64,2,4,0,'#65421d');pen('#704720',2,52,75,62,80,70,74)
   for(let x of [137,184])pen('#46423e',4,x-14,94,x-6,96,x,104,x+10,94,x+19,91)
   text('L i z',155,349,'italic 29px Georgia','#394365')
  }else{
   text('12 October',123,54,'italic 18px Georgia');text('My dearest,',25,90,'italic 19px Georgia','#38495a')
   for(let i=0;i<11;i++){let x=24,y=117+i*18,lim=i===10?121:210+r()*20;while(x<lim){let w=2+5*r();pen('#3c4851c9',1.3,x,y,x+w,y-3-r()**3*9,x+w*.5,y+2,x+w+3,y-r()*4);x+=w+3+(r()<.18?7:0)}}
   text('E.',177,339,'italic 26px Georgia','#38495a')
  }
  for(let j=0;j<4200;j++)c.fillStyle=j%3?'#522d1428':'#fff9c737',c.fillRect(r()*256,r()*384,.4+r()*1.8,r()*1.9)
  pen('#6e451844',2,2,189,245,194);pen('#fffcdc66',1,0,191,255,196)
  if(k!==1)for(let i=0;i<48;i++){let s=.5+8*r()**5;oval(179+r()*94,8+r()*125,s,s*1.3,.7,'#55170de3')}
  c.restore()
 }
 return a
}
export function scatter(g){
 function sheet(x,y,z,angle,type,w,mode=0){
  g.save().translate(x,y,z).rotate(0,angle,0);if(mode)g.rotate(Math.PI/2,0,0)
  g.surface(null).color('#fff').texture('linenPrint').roughness(.89).metalness(0)
  let pt=(i,j)=>{let u=i/6,v=j/6;let fold=.003*(1-Math.abs(2*v-1))+.018*Math.max(0,1-3*u-2*v)**2+.011*Math.max(0,2*u+2*v-3)**2
   let tear=i===6&&j===4?.075:0
   return [(u-.5-tear)*w,fold+(mode?.018*v*v:0),(v-.5)*w*1.42,(type+.012+.976*(u-tear))/3,(645+374*v)/1024]}
  for(let i=0;i<6;i++)for(let j=0;j<6;j++)g.quad(pt(i,j),pt(i,j+1),pt(i+1,j+1),pt(i+1,j))
  g.restore()
 }
 function notice(x,y,z,turn,type,w){
  
  g.save().translate(x,y,z).rotate(0,turn,0).rotate(0,0,.076)
  if(type!==1){g.save().surface(null).color('#472c20').box([-w*.54,-w*.75,-.041],[w*.54,w*.75,-.002],.005);g.restore()}
  sheet(0,0,0,0,type,w,1)
  g.surface(null).color('#a27a3b').metalness(.68).roughness(.38).sphere([0,w*.63,.004],[.013,.013,.008],8);g.restore()
 }
 g.save().surface(null).metalness(0).roughness(.8)
 
 g.save().translate(-9.97,.022,60.37).rotate(0,-.42,0)
 g.color('#53251e').box([-.24,0,-.225],[.075,.012,.225],.004)
 g.color('#71382a').box([.076,0,-.222],[.366,.009,.221],.004)
 g.color('#a8834b').box([.058,.01,-.226],[.075,.013,.226]);g.restore()
 for(let a of [[-10,.037,60.33,-.25,2,.25],[-9.84,.045,60.4,-.62,0,.24],[-9.5,.021,60.84,.34,2,.243],[-8.78,.021,61.76,-1.35,0,.268],[-8.56,.026,61.68,-.42,2,.19],[-7.64,.021,62.02,1.04,1,.314],[-7.29,.021,62.69,-1.86,0,.196],[-8.92,.021,63.28,2.6,2,.23],[-6.79,.021,60.44,.17,2,.21],[-12.71,.021,58.15,-.23,0,.235],[-13.02,.021,57.79,-1.65,2,.18],[-10.49,.021,57.66,2.1,1,.243]])sheet(...a)
 notice(-9.28,1.48,59.819,0,0,.284);notice(-8.68,1.09,63.611,Math.PI,1,.238);notice(-11.769,1.47,57.02,-Math.PI/2,2,.232)
 for(let i=0;i<2;i++){
  g.save().translate(-7.85+i*.143,.028,61.78-i*.063).rotate(0,.6-1.1*i,0)
  const d=i?.064:.118
  g.color('#95211e').cylinder([0,0,0],[d,0,0],.007,.007,6);g.color('#dcb580').cylinder([d,0,0],[d+.016,0,0],.007,.002,6);g.color('#60201c').cylinder([d+.016,0,0],[d+.021,0,0],.002,.0001,6);g.restore()
 }
 g.restore()
}
export const casts=`
 {let v=c.at;let floorL=v.y< -3.959;
 if(v.z>56.2 && v.z<63.25 && v.x< -5.9 && v.x> -14.3 && v.y< -1.82){
  var qL=vec2f(-2.);
  if(floorL){
   if(v.z>59.8){qL=(v.xz-vec2f(-8.79,61.14))*vec2f(.226,-.226)+vec2f(.5,.292);}
   else if(v.x< -11.77){qL=(v.zx-vec2f(58.37,-12.34))*.31+vec2f(.52,.3);}
   if(qL.y>.555){qL.x=-1.;}
  }else if(v.z>59.764 && v.z<59.89 && v.x< -8.95){
   qL=vec2f((v.x+9.98)/4.61+.25,(-v.y-2.93)/4.61+.74);
   if(qL.x>.494 || qL.y<.578){qL.x=-1.;}
  }else if(v.x> -11.82 && v.x< -11.71 && v.z>58.94){
   qL=vec2f((v.z-59.52)/3.58+.75,(-v.y-3.09)/3.58+.74);
   if(qL.x<.504 || qL.y<.578){qL.x=-1.;}
  }
  if(all(qL>vec2f(0.)) && all(qL<vec2f(1.,.985))){
   let coatL=linenPrint(qL*vec2f(1.,.625)).a;
   if(coatL>.016){let tooth=bellNoise(qL*387.);let wetL=smoothstep(.66,1.,coatL)*(.42+.58*tooth);
    let valueL=clamp(dot(s.color,vec3f(2.,3.,1.)),.53,1.17);
    s.color=mix(s.color,mix(vec3f(.087,.007,.003),vec3f(.19,.003,.002),wetL)*valueL*(.72+.46*tooth),min(1.,coatL*1.24));
    s.roughness=mix(s.roughness,.63-.41*wetL,coatL);
   }
  }
 }}
`

;$run.rule=2;$module("linenbill.js",$m,{"game":true});
