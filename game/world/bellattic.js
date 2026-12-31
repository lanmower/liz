import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./bellattic.js";$run.rule=3;import {shade} from "./bellforge.js"
import {build} from "./stoneBudget.js"
import {kitOf,claret,wood,edge,trim,gold,lead,cream} from "./bellart.js"
export {attributes} from "./mesh/mesh.js"
import {surfaces,textures as shared,houseCoat} from "./bellart.js"
export {surfaces}


function transfers(){
 const sheet=new OffscreenCanvas(384,128),c=sheet.getContext('2d')
 let n=52;const rand=()=> (n=n*16807%2147483647)/2147483647
 for(let i=0;i<2;i++){
  const ink=i?'#1d4543':'#923526',paper='#dbbe86'
  c.save();c.translate(192*i,0);c.fillStyle=paper;c.fillRect(0,0,192,128)
  c.strokeStyle=ink;c.lineWidth=4;c.strokeRect(6,6,180,116);c.lineWidth=1;c.strokeRect(11,11,170,106)
  c.textAlign='center';c.fillStyle=ink;c.font='bold 14px serif';c.fillText(i?'EASTERN LINE':'SEASIDE EXPRESS',96,29)
  c.fillRect(10,35,172,49);c.fillStyle=paper;c.font='bold 33px serif';c.fillText(i?'WHITBY':'BRIGHTON',96,70,155)
  c.fillStyle='#3b2924';c.font='bold 18px serif';c.fillText(i?'No.  07146':'1st   •   RETURN',96,107)
  c.save();c.translate(159,95);c.rotate(-.24);c.strokeStyle='#412537bf';c.lineWidth=2;c.beginPath();c.arc(0,0,24,0,7);c.stroke();c.fillStyle=c.strokeStyle;c.font='bold 13px serif';c.fillText('17 JUL',0,3);c.restore()
  for(let j=0;j<800;j++){c.fillStyle=j%3?'#f5d19055':'#3e2a1b43';c.fillRect(rand()*192,rand()*128,rand()*4,rand()*2)}
  c.restore()
 }
 return sheet
}
export const textures={...shared,railTransfers:{source:transfers()}}
const coat=houseCoat(textures,'')

export const shader=coat.replace('let p=c.at;let wall=',`if(c.normal.y>.75 && ((c.at.y>8.27 && c.at.y<8.39)||(c.at.y>11.9 && c.at.y<12.02))){
 let a=c.at.xz;let b=fract((a.y+.03)*5.08);let seams=1.-smoothstep(.003,.022,min(b,1.-b));
 let dust=bellNoise(a*vec2f(1.28,3.8));let scrape=bellNoise(a*vec2f(3.4,36.)+dust);
 let left=smoothstep(.49,1.94,abs(a.x)+.62*(dust-.5));
 s.color*=.81+.34*scrape-.51*seams;
 s.color=mix(s.color,vec3f(.27,.218,.163),.27*left*dust*scrape);
 s.roughness=clamp(.41+.17*scrape+.22*left,.4,.9);
 }let p=c.at;let wall=`)
export const schema='bool'
export function mesh(m){build(m,g=>{
 const {B,L,R,S,frame,pic,line,r}=kitOf(g),sides=[1,-1]
 
 
 const rust='#80533a',tar='#231b18',slate='#515452',pine=['#795944','#624836','#70503a','#543b2e']
 const board=()=>pine[Math.floor(r()*4)]
 L(3.25,0,-16.81,Math.PI/2,()=>{
   S('bo',1.8,.73)
   B(-.43,7.91,0,.97,.18,2.47,edge)
   B(-.06,9.53,0,.16,3.55,2.55,edge)
   for(let j=-6;j<=6;j++)B(-.43,7.805,j*.19,.96,.048,.185,board())
   B(-.01,7.73,0,.22,.19,2.4,wood,.012)
   line(-.08,7.99,4.66,11.22,0,.164,2.48,tar)
   for(let i=0;i<24;i++){
     let u=i*.195;line(u,7.875+u*.681,u+.191,8.005+u*.681,0,.058,2.45,board())
   }
   for(let side of sides){
     line(0,7.76,4.92,11.11,side*1.057,.215,.19,edge,.014)
     line(0,7.68,4.92,11.03,side*1.057,.044,.21,trim,.005)
   }
   for(let i=0;i<=4;i++){
     let u=i*1.17,h=7.73+u*.681
     S('bw',1.65);B(u,h,0,.16,.23,2.42,wood,.014)
     for(let side of sides){
       line(u,h-.72,u,h-.045,side*1.141,.128,.112,edge,.009)
       g.save().translate(u,h,0).rotate(0,Math.PI/2,0)
       line(side*.71,-.08,side*1.129,-.659,0,.119,.106,trim,.009)
       S('bi',.56,.57,.52);B(side*.881,0,0,.069,.24,.17,lead,.007)
       R([side*.881,0,-.1],[side*.881,0,.1],rust,.032,.032,6);g.restore()
     }
   }
   
   for(let i=0;i<23;i++){
     let u=.09+i*.25,h=4.22+(i+1)*4.1/23
     S('bo',1.42,.7);B(u-.004,h-.107,0,.015,.121,2.192,board())
     S('bi',.76,.49,.52);B(u-.032,h-.031,0,.012,.019,2.178,'#997548')
     for(let side of sides)R([u-.043,h-.03,side*.914],[u-.036,h-.03,side*.914],lead,.009,.009,6)
   }
 })
 L(0,11.96,0,0,()=>{
 S('bo',1.73,.65)
 
 for(let s of sides){
   B(2.05*s,1.61,-8,.14,3.32,16.1,tar)
   for(let i=0;i<16;i++)B(1.965*s,.094+i*.185,-8,.073,.181,16,board())
   for(let [z,d] of [[-3.53,7.16],[-15.52,1.1]])line(0,3.69,s*2,2.59,z,.13,d,edge)
   for(let i=0;i<12;i++){
     let x=i*.167;for(let [z,d] of [[-3.53,7.16],[-15.52,1.1]])line(x*s,3.592-.55*x,(x+.164)*s,3.502-.55*x,z,.052,d,board())
   }
   B(1.87*s,.13,-8,.143,.22,16,edge,.009);B(1.866*s,.247,-8,.16,.039,16,trim,.008)
   B(1.81*s,2.448,-8,.212,.18,16,edge,.01)
   for(let z=-.6;z> -16;z-=1.36){
     B(1.81*s,1.29,z,.19,2.58,.23,wood,.017)
     if(z< -7&&z> -15)continue
     line(1.85*s,1.84,s*.96,2.77,z,.154,.2,trim,.01)
     line(0,3.461,1.89*s,2.421,z,.189,.194,wood,.012)
     if(s>0){B(0,2.707,z,3.76,.19,.203,edge,.012);B(0,3.061,z,.146,.93,.142,wood,.011)}
     g.save();S('bi',.61,.55,.54)
     for(let y of [.41,2.22]){B(1.81*s,y,z,.206,.103,.241,lead,.008);R([1.735*s,y,z],[1.68*s,y,z],gold,.025,.025,6)}
     for(let j of sides)R([1.14*s,2.68,z],[1.14*s,2.68,z+.118*j],rust,.03,.03,6)
     g.restore()
   }
 }
 B(0,3.476,-3.53,.194,.195,7.1,edge,.011)
 
 B(0,3.267,-16,4,.926,.18,wood);B(0,2.769,-16,4,.163,.21,edge,.01)
 B(0,3.436,0,4,.671,.183,wood)
 B(0,1.64,0,4,3.38,.184,wood);S('bi',1,.42,.7);for(let i=0;i<12;i++)for(let j=0;j<4;j++){let a=i*Math.PI/6,h=.26+j*.16;g.save().emissive(null).color((i+j)%3?'#647885':'#53646b').parametric((u,v)=>[(h+v*.16)*Math.sin(a+u*.524),1.68+(h+v*.16)*Math.cos(a+u*.524),-.144],4,1);g.restore()}
 for(let h of [.42,.58,.735])g.color(lead).torus([0,1.68,-.18],[0,0,1],h,.012,40);R([0,1.68,-.24],[0,1.68,-.11],gold,.234,.241,24);g.color('#89704d').sphere([0,1.68,-.235],[.133,.133,.057],14);
 for(let r of [.26,.88,1.05])g.color(lead).torus([0,1.68,-.2],[0,0,1],r,.067,32);for(let i=0;i<12;i++){let a=i*Math.PI/6;line(0,1.68,.92*Math.sin(a),1.68+.92*Math.cos(a),-.2,.059,.051,edge)}
 for(let [x,z] of [[1.28,-5],[-1.29,-5.16],[1.3,-2.02],[-1.34,-2.15]])L(x,.026,z,x<0?1.57:-1.57,()=>{
 for(let i=0;i<3;i++)L(i===1?.28:-.16,i*.485,0,.11*r(),()=>{S('bo',1.24);B(0,.203,0,1.14,.38,.69,i===0?'#3e271b':wood,.028);B(0,.427,0,1.16,.107,.72,'#735442',.041);S('bi',.57,.46,.45);for(let xx of [-.418,.418])B(xx,.239,0,.056,.482,.734,lead,.009);for(let x of [-.418,.418]){for(let h of [.066,.182,.311,.424])R([x,h,.363],[x,h,.38],gold,.011,.012,6);for(let y of [.037,.441])B(.53*Math.sign(x),y,.34,.094,.074,.056,'#937040',.012)}
 B(0,.351,.363,.126,.163,.031,gold,.012);R([0,.328,.38],[0,.328,.39],lead,.018);for(let x of [-.14,.14]){B(x,.175,.364,.069,.081,.044,gold,.012);R([x,.175,.365],[x,.175,.422],lead,.018)}R([-.154,.175,.42],[.154,.175,.42],'#8a5933',.025)
 if(x<0 && i===2) keepsakes(g,z< -4)
 })
 S('bw');B(.74,.4,0,.46,.8,.67,trim,.012);for(let i of sides)line(.532,.12,.96,.72,.34,.084,.075,edge)
 })
 })
 L(0,8.32,0,0,()=>{
 
 S('bo');for(let i=0;i<6;i++)B(0,2.744,-16.25-i*1.49,4.07,.184,.193,wood,.012)
 B(0,2.741,-23.954,9,.174,.21,edge,.012)
 for(let side of sides){B(side*1.86,.111,-19.33,.112,.221,6.58,wood,.013);B(side*1.829,1.403,-22.471,.206,2.831,.22,edge,.014)}
 for(let i=0;i<10;i++)B(0,.006,-22.741-i*.197,8.91,.023,.194,board())
 
 
 L(-1.747,0,-18.99,Math.PI/2,()=>{
   S('bw');B(0,1.128,-.118,2.17,2.21,.065,edge)
   for(let x of [-1.02,0,1.02])B(x,1.135,.021,.083,2.27,.442,wood,.009)
   for(let h of [.19,.82,1.531,2.217])B(0,h,.027,2.207,.073,.475,trim,.009)
   for(let i=0;i<4;i++)L((i%2-.5)*1.028,.23+Math.floor(i/2)*.63,.063,0,()=>{
     for(let j=0;j<4;j++)B(0,.072+.129*j,0,.873,.126,.362,board(),.005)
     for(let x of [-.337,.337]){B(x,.26,.189,.066,.512,.042,edge,.008);S('bv');B(x+.06,.26,0,.011,.534,.382,'#b09564');S('bo')}
     S('bi',.5,.54,.41);frame(0,.253,.189,.228,.104,.018,.019,rust,.003);B(0,.253,.185,.186,.069,.007,cream)
   })
   for(let i=0;i<9;i++){
     let h=.36+r()*.178,x=-.89+i*.084
     S('bv',.39);B(x,1.57+h/2,.08,.081,h,.334,[slate,claret,wood][i%3],.009)
     S('bi');for(let dy of [.04,h-.057])B(x,1.57+dy,.247,.076,.011,.007,gold)
   }
   for(let i=0;i<3;i++)L(.204+i*.298,1.567,.046,0,()=>{
     let y=.302+.102*i;S('bs',.41,.3)
     g.color(i===1?rust:'#988971').lathe([[.084,0],[.105,.05],[.126,y-.108],[.115,y-.085],[.068,y-.052],[.068,y],[.054,y],[.054,y-.06]],16)
     R([0,y-.029,0],[0,y-.021,0],lead,.054);R([0,y-.019,0],[0,y-.003,0],slate,.074)
   })
 })
 
 L(1.6,0,-18.66,-1.57,()=>{pic(0,1.22,0,1.49,2.17,1);S('bv',1.46);g.color('#b7ac96').parametric((u,v)=>[(u-.5)*1.98,2.45-v*(1.39-.76*u+.072*Math.cos(u*7)),.23+.061*Math.cos(u*39+v*4)],33,13)})
 shade(g,0,5.88,-2.1,3.46);shade(g,-.9,6.09,-11,8.10,true,.142);shade(g,.2,2.45,-17.63,2.86)
 
 for(let s of [1]){g.save().translate(0,3.64,0);let z=-7.14;for(let Z of [z,z+2.44])R([s*1.47,2.48,Z],[s*1.97,2.48,Z],lead,.025);for(let j=0;j<=8;j++){let X=s*(1.47+.136*Math.cos(j*22/8)),Z=z+j*2.37/8;R([X,2.45-.15*Math.sin(j*Math.PI/8),Z],[s*1.47,2.49,Z],gold,.013);B(X,2.47-.15*Math.sin(j*Math.PI/8),Z,.021,.106,.026,trim)}S('bv',1.3);g.color('#aca28b').parametric((u,v)=>[s*(1.47+.136*Math.cos(u*22+v*2)+.027*Math.sin(u*51-v*3)-v*.21),2.5-2.26*v-.15*Math.sin(u*Math.PI),z+2.37*u],63,19);R([s*1.47,2.48,z],[s*1.47,2.48,z+2.44],lead,.025);g.restore()}
 })
})}


function keepsakes(g,nursery){
 const {L,S,B,R}=kitOf(g)
 function label(i,x,y,w,a){L(x,y,.349,0,()=>{
  let l=i*.5+.006,h=w/3
  g.save().texture('railTransfers').color('#fff').metalness(0).roughness(.91)
  const p=(u,v)=>[(u-.5)*w,(.5-v)*2*h,0,l+.488*u,.008+v*.984]
  
  for(let [u,v,U,V] of [[.06,0,1,0],[1,0,1,.91],[1,.91,.93,1],[.93,1,0,1],[0,1,0,.08],[0,.08,.06,0]])g.tri(p(.5,.5),p(U,V),p(u,v))
  g.restore()
 },a)}
 if(!nursery){label(1,-.26,.24,.207,-.21);label(0,.256,.11,.17,.12);return}
 label(0,.254,.22,.214,.18)
 
 S('bv',.32,.93)
 function warp(u,v){
  let x=-.508+.406*u+.013*Math.sin(5*v+u*4),a=Math.max(0,Math.min(1,(v-.58)*14))*1.571
  let fold=.009*Math.cos(27*u+v*4)+.006*Math.sin(50*u-v*3)
  let y=.49+.036*Math.cos(a)+fold*(1-.46*a)-Math.max(0,v-.651)*(.99-.16*u+.042*Math.cos(u*9))
  return [x,y,-.247+Math.min(v,.58)+(.074+fold)*Math.sin(a)+Math.max(0,v-.65)*.054]
 }
 for(let [a,b,c] of [[0,.832,'#b7a586'],[.832,.851,'#704239'],[.851,.88,'#d2bd96'],[.88,.932,'#77423a'],[.932,1,'#c8b594']])g.color(c).parametric((u,v)=>warp(u,a+v*(b-a)),21,a?1:13)
 
 const oldDuckBudget=g.across;g.across=Infinity
 L(.066,.482,.022,-.24,()=>{
  S('bo',.46,.58)
  B(0,.073,0,.329,.031,.15,'#8c3728',.006)
  for(let s of [-1,1])for(let t of [-1,1]){
   R([s*.106,.046,t*.073],[s*.106,.046,t*.1],'#bb854b',.046,.046,12)
   R([s*.106,.046,t*.1],[s*.106,.046,t*.103],'#355653',.038,.038,12)
   R([s*.106,.046,t*.1],[s*.106,.046,t*.109],gold,.011,.011,6)
  }
  g.color('#dbc591').sphere([0,.145,0],[.137,.078,.069],14)
  g.cylinder([.074,.15,0],[.096,.265,0],.06,.044,10)
  g.sphere([.102,.266,0],.066,14)
  g.color('#ae552e').sphere([.173,.254,0],[.055,.017,.043],10)
  for(let s of [-1,1]){
   g.color('#30211d').sphere([.129,.278,s*.057],.011,7)
   g.color('#b58e57').sphere([-.022,.157,s*.057],[.092,.04,.017],10)
  }
  R([-.081,.145,0],[-.169,.225,0],'#d5b981',.05,.007,9)
  S('bv',.24);g.color('#a78459').tube([[.157,.073,0],[.19,.016,.05],[.176,.007,.124],[.105,.006,.144],[.069,.006,.19],[.07,.006,.24]],.004,5)
 })
 g.across=oldDuckBudget
 
 S('bv',.22,.51)
 L(.09,.499,.297,.17,()=>{
  for(let s of [-1,1]){
   g.color(s===1?'#a33032':'#90212d').parametric((u,v)=>{
    let a=u*Math.PI*2,w=v-.5
    return [s*.052*(1-Math.cos(a)),.024+.024*Math.sin(a)-w*.021*Math.sin(a),w*(.034+.025*(1-Math.cos(a)))+.018*Math.sin(a)]
   },14,3)
   g.parametric((u,v)=>{let w=(v-.5)*.036;return [s*(.07*Math.sin(u*3)+.026*u)+w,-.008-.009*Math.min(1,u*3)-Math.max(0,u-.32)*(.268+.046*s+w),Math.min(.095,u*.275)+.014*Math.sin(9*u)+w*Math.sin(u*6)]},15,2)
  }
  g.color('#af3c39').sphere([0,.021,0],[.024,.025,.034],9)
 })
}

;$run.rule=2;$module("bellattic.js",$m,{"game":true});
