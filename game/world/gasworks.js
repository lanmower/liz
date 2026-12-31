import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./gasworks.js";$run.rule=3;import {material as scenePaint} from "./relief.js"


import {build,material} from "./stoneBudget.js"
import {surfaces as stock} from "./stuff.js"
export {attributes} from "./mesh/mesh.js"
export const schema={batch:"u16",form:'u8'}
export const surfaces={burialStone:stock.stone,ironLace:'cdn/texture-iron.png.pbr.json'}
export const shader=scenePaint(surfaces,{},0,{recolor:Object.keys(surfaces),fragment:`
 let patina=bellNoise(c.at.xy*73.+c.at.z*43.);
 let green=smoothstep(.005,.038,s.color.g-s.color.b);
 s.color*=mix(.77,.34+.29*patina,green);
 s.roughness=max(s.roughness,.41+.14*patina);`})
const {sin,cos,PI}=Math
import {assemble,place} from "./cellKit.js"
export function mesh(m,lod,t){assemble(m,lod,t,t.gasworks.batch,'gasworks',draw)}
function forge(path){
 const out=[path[0]]
 for(let i=1;i<path.length-1;i++)for(const u of [.23,.77])out.push(path[i].map((v,k)=>v*.77+path[i+(u<.5?-1:1)][k]*.23))
 out.push(path[path.length-1]);return out
}
function draw(m,lod,t){
 const form=t.gasworks.form
 let seed=29121+form
 const r=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 build(m,g=>{place(g,t);
 function metal(h='#384241',rough=.39){g.surface('ironLace',.57).color(h).metalness(.69).roughness(rough)}
 function brass(){metal('#b18950',.34)}
 function rock(c='#817968'){g.surface('burialStone',.89).roughness(.64).metalness(0).color(c)}
 function box(x,y,z,w,h,d,b=0){g.box([x-w/2,y,z-d/2],[x+w/2,y+h,z+d/2],b)}
 function point(x,y,z,w,h){g.save();g.translate(x,y,z);g.lathe([[w*.33,0],[w,.24*h],[0,h]],4);g.restore()}
 
 function ivy(path,n){
  let stem=forge(path)
  g.surface(null).color('#483a20').roughness(.76).metalness(0).tube(stem,.004,6)
  let count=(path.length-1)*n
  for(let k=0;k<count;k++){
   let f=(k+r()*.64)*(stem.length-1)/count,i=Math.floor(f)
   let [x,y,z]=stem[i].map((v,j)=>v+(stem[i+1][j]-v)*(f-i))
   let length=.047+.049*r(),twist=.46*r()-.23,arch=.08+.17*r(),bend=r()*.28-.14
   let tone=['#34492a','#40552c','#435727','#62642e','#4c5724','#704726'][Math.floor(r()*6)]
   g.save().translate(x,y,z).rotate(-.31-r()*.51,(z<0?PI:0)+r()-.5,(k%2?-1:1)*(.38+r()*1.06)).scale(length,length,length)
   let P=(u,w)=>[w+bend*u*u,-u,.31+arch*sin(u*PI)+w*twist-.23*Math.abs(w)+.042*sin(14*u+6*w)*Math.abs(w)-u**4*.23]
   g.color('#596032').tube([[0,0,0],[0,.052,.16],P(0,0)],.019,4)
   let widths=[0,.204,.323,.301,.253,.36,.24,.155,.118,.061,0]
   for(let sign of [-1,1]){
    let prev=P(0,0),inner=prev
    for(let j=1;j<=10;j++){
     let u=j/10,w=sign*widths[j]*(.85+.21*r()),edge=P(u-(j==2?.15:j==5?.072:0),w),fold=P(u,w*.58);fold[2]+=.038*sin(u*PI)
     g.color(tone).roughness(.49).quad(P(u-.1,0),inner,fold,P(u,0));g.quad(inner,prev,edge,fold);inner=fold
     if(j==2||j==5||j==7)g.color('#677533').tri(P(u-.19,0),P(u-.15,0),edge)
     prev=edge
    }
   }
   let mid=Array.from({length:9},(_,i)=>P(i/10,0));g.color('#657235').tube(mid,.009,3)
   g.restore()
  }
 }
 if(form<2){
  rock('#635f54');g.lathe([[.298,.14],[.298,.221],[.251,.26],[.232,.321],[.22,.652],[.257,.697],[.26,.765],[.208,.79],[.151,.84],[.087,.841]],8)
  metal();g.lathe([[.277,.689],[.277,.723],[.262,.73],[.262,.758],[.276,.768],[.27,.791],[.148,.858]],8)
  brass();g.lathe([[.24,.29],[.25,.302],[.25,.326],[.226,.333]],8)
  for(let i=0;i<8;i++){
   g.save();g.rotate(0,PI*i/4,0)
   metal();g.cylinder([0,.319,.225],[0,.704,.223],.023,.018,5)
   g.rotate(0,PI/8,0);brass();g.tube([[-.07,.321,.217],[-.07,.527,.209],[-.049,.584,.207],[0,.647,.204],[.049,.584,.207],[.07,.527,.209],[.07,.321,.217]],.011,4)
   box(0,.402,.214,.019,.156,.022);box(0,.5,.214,.093,.018,.022)
   g.restore()
  }
  
  for(let i=0;i<4;i++){
   g.save();g.rotate(0,PI/2*i,0)
   metal('#394240');g.tube(forge([[.063,1.19,0],[.123,1.24,0],[.149,1.39,0],[.227,1.54,0],[.365,1.65,0],[.428,1.764,0],[.406,1.83,0],[.353,1.855,0],[.286,1.813,0],[.286,1.757,0],[.323,1.726,0],[.357,1.759,0]]),.024,8)
   g.tube(forge([[.068,1.69,0],[.17,1.805,0],[.223,1.928,0],[.331,1.97,0],[.451,1.921,0],[.514,1.81,0],[.482,1.699,0],[.36,1.648,0]]),.018,8)
   g.tube(forge([[.208,1.928,0],[.154,1.99,0],[.1,2.03,0]]),.023,5)
   g.tube(forge([[.082,1.39,0],[.151,1.459,0],[.173,1.589,0],[.117,1.668,0],[.075,1.667,0]]),.016,5)
   brass();g.cylinder([.358,1.653,-.036],[.358,1.653,.036],.033,.033,16);for(let k of [-1,1])g.sphere([.358,1.653,.037*k],[.024,.024,.012],10)
   g.cylinder([.5,1.794,0],[.5,1.707,0],.008,.006,10)
   for(let j=0;j<3;j++)g.torus([.5,1.695-.031*j,0],j===1?[1,0,0]:[0,0,1],.019,.004,12)
   g.sphere([.5,1.62,0],.015,10)
   g.save();g.translate(.5,1.62,0);g.lathe([[.014,0],[.023,-.016],[.02,-.035],[.027,-.046],[.036,-.056],[.041,-.066],[.042,-.079],[.039,-.091],[.033,-.104],[.014,-.119],[.016,-.132],[0,-.155]],24);g.torus([0,-.073,0],[0,1,0],.042,.005,16);g.restore()
   g.cylinder([.513,1.807,-.034],[.513,1.807,.034],.025,.025,6)
   g.restore()
  }
  for(let y of [.94,1.22,1.685]){
   metal();g.lathe([[.078,y-.071],[.117,y-.026],[.122,y+.023],[.08,y+.072]],12)
   brass();g.lathe([[.114,y-.018],[.132,y-.011],[.132,y+.009],[.114,y+.021]],12)
  }
  let sign=form?1:-1
  ivy([[sign*.14,.1,.307],[sign*.233,.36,.114],[sign*.165,.589,.16],[0,.735,.275],[-sign*.151,.841,.114],[-sign*.09,1.03,.05],[0,1.23,.13],[sign*.145,1.406,.024],[sign*.229,1.545,.024],[sign*.357,1.66,.028]],5)
  ivy([[-.12,.17,-.241],[-.136,.52,-.182],[.14,.747,-.207],[.091,.96,-.071],[0,1.21,-.138],[0,1.47,-.169]],4)
  return
 }
 
 
 for(let side of [-1,1]){
  g.save();g.rotate(0,side<0?PI:0,0)
  for(let row=0;row<3;row++){
   let x=-2.19
   while(x<2.18){
    let w=.33+r()*.45;if(x+w>1.94)w=2.19-x
    let z=.231+r()*.032,y=row*.18
    rock(['#5b5647','#706b5c','#777466','#585955','#87806c'][Math.floor(r()*5)])
    let a=[x+.011,y+.009,.208],b=[x+w-.007,y+.006,.208],c=[b[0],y+.184,.208],d=[x+.01,y+.184,.208]
    let A=[x+.02+r()*.04,y+.014,z],B=[b[0]-.022,y+.017,z+.007],C=[b[0]-.012-r()*.03,c[1]-.017-r()*.032,z],D=[x+.024,d[1]-.02,z-.009]
    g.quad(A,B,C,D);g.quad(a,b,B,A);g.quad(b,c,C,B);g.quad(c,d,D,C);g.quad(d,a,A,D);x+=w
   }
  }
  for(let x of [-2.5,2.5]){
   metal();box(x,.8,.313,.568,.061,.036,.008)
   brass();for(let s of [-1,1])g.cylinder([x+s*.22,.832,.327],[x+s*.22,.832,.35],.026,.02,6)
   rock('#695f50');box(x,.052,.316,.607,.104,.042,.013)
  }
  g.restore()
 }
 metal();box(0,.714,0,4.45,.037,.055);box(0,.883,0,4.45,.021,.041)
 for(let j=0;j<=20;j++){
  let x=(j-10)*.215, broken=(j+form*3)%13===0
  metal(j%5?'#384442':'#684c3b');box(x,.661,0,.022,broken?.146:.294,.026)
  if(!broken){if(j%4===0)brass();point(x,.938,0,.039,j%4===0?.151:.111)}
  if(j<20 && !broken){metal();g.tube(forge([[x,.751,0],[x+.043,.828,0],[x+.107,.883,0],[x+.172,.828,0],[x+.215,.751,0]]),.011,4)}
 }
 for(let s of [-1,1]){
  let x=s*2.5
  metal('#594539');g.cylinder([x,.651,.29],[x,.651,.393],.055,.043,8)
  for(let j=0;j<(s<0?7:4);j++){
   g.save();g.translate(x,.61-j*.076,.38);g.rotate(0,j%2?1.45:.09,0);g.scale(.79,1.44,1);g.tube(Array.from({length:8},(_,i)=>[.038*sin(i*PI/4),.038*cos(i*PI/4),0]),.01,4,true);g.restore()
  }
  ivy([[x+s*.07,1.024,.362],[x,1.025,.402],[x-s*.183,.835,.383],[x-s*.326,.677,.331],[x-s*.461,.604,.285],[x-s*.412,.437,.284],[x-s*.56,.252,.272],[x-s*.502,.12,.203]],6)
 }
 })
}

;$run.rule=2;$module("gasworks.js",$m,{"game":true});
