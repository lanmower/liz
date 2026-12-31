import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./vintnerKit.js";$run.rule=3;import {kitOf,wood,edge,trim,gold,claret,ash,lead,cream} from "./bellart.js"

export function dress(g){
 const {B,L,R,S,line,r}=kitOf(g)
 g.save()
 S('bo',1.42,.57);B(0,.042,-.33,4.03,.081,.125,edge,.007)
 
 S('bo',1.35,.54)
 for(const x of [-1.98,0,1.98]){
  B(x,1.11,-.449,.1,2.22,.11,wood)
  B(x,.49,.363,.1,.98,.11,wood)
  B(x,1.622,-.023,.087,1.196,.088,wood)
  B(x,.941,-.02,.096,.079,.81,edge)
  B(x,2.17,-.24,.1,.093,.49,trim)
 }
 B(0,.975,0,4.08,.09,.97,wood,.012)
 B(0,.944,.475,4.051,.026,.036,edge)
 B(0,2.23,-.217,4.111,.085,.602,wood,.012)
 B(0,2.171,.042,4.06,.041,.052,edge)
 B(0,2.165,.071,4.04,.014,.011,trim)
 B(0,1.456,-.216,3.951,.041,.476,wood)
 B(0,1.834,-.216,3.951,.038,.476,wood)
 for(let y of [1.066,1.51,1.888]){
  B(0,y,-.441,3.951,.095,.041,edge)
  B(0,y,.008,3.95,.03,.026,trim)
 }
 
 B(.992,.49,.312,1.91,.866,.058,edge)
 for(const side of [-1,1]){
  const x=.99+side*.467
  S('bw',.98,.56)
  B(x,.489,.354,.921,.822,.042,wood)
  for(const s of [-1,1]){
   B(x+.417*s,.489,.391,.085,.822,.051,trim)
   B(x,.489+s*.356,.391,.749,.11,.052,wood)
  }
  S('bi',.42,.48,.61)
  for(const y of [.178,.799])B(x+side*.354,y,.423,.26,.037,.014,lead)
  R([x-side*.401,.65,.407],[x-side*.401,.65,.463],gold,.014,.032,7)
 }
 for(const x of [-1.491,-.514])L(x,.528,0,0,()=>{
  S('bo',.84,.69)
  for(const z of [-.277,.277]){
   B(0,-.461,z,.842,.134,.128,wood)
   for(const side of [-1,1])line(side*.189,-.395,side*.369,-.231,z,.094,.118,trim)
  }
  
  const n=16
  function point(i,z,rad){let a=i*Math.PI*2/n;return [Math.sin(a)*rad,Math.cos(a)*rad,z]}
  function band(i,z,a,Z,b,c){let p=point;g.color(c).quad(p(i,z,a),p(i+1,z,a),p(i+1,Z,b),p(i,Z,b))}
  g.flat()
  for(let i=0;i<n;i++){
   const c=[wood,'#765239',trim,'#724e36','#906945'][Math.floor(r()*5)]
   S('bo',.83,.65)
   for(let s of [-1,1]){
    band(i,0,.389,s*.207,.375,c)
    band(i,s*.207,.375,s*.432,.32,c)
   }
   band(i,.432,.32,.432,.298,trim)
   band(i,.432,.298,.399,.298,edge)
   g.color(wood).tri(point(i,.401,.299),point(i+1,.401,.299),[0,0,.401])
   S('bi',.48,.43,.74)
   for(let s of [-1,1]){
    band(i,s*.361,.346,s*.425,.33,lead)
    band(i,s*.144,.388,s*.191,.386,'#49423b')
   }
  }
  S('bw',.86,.76)
  for(let h=-2;h<=2;h++){
   const y=h*.108+.019
   B(0,y,.402,2*Math.sqrt(.298**2-y*y),.004,.002,edge)
  }
  S('bi',.44,.44,.52)
  R([0,-.179,.395],[0,-.179,.438],lead,.047,.038,9)
  R([0,-.179,.432],[0,-.179,.505],x<-1?gold:ash,.016,.02,7)
  R([0,-.17,.482],[0,-.228,.482],ash,.012,.014,6)
  B(0,-.141,.473,.08,.013,.016,gold)
  B(0,-.159,.473,.014,.043,.012,ash)
 })
 
 S('bo',1.15,.61)
 for(const x of [-1.293,-.659,.659,1.293])B(x,1.834,-.23,.036,.709,.401,wood)
 for(let x of [-1.607,-.337,.341,1.607])line(x-.291,2.162,x+.291,1.859,-.235,.025,.394,trim)
 function bottle(x,y,z,i,laid){
  L(x,y,z,laid?0:r()*.62-.31,()=>{
   if(laid)g.rotate(Math.PI/2,0,0)
   let h=.172+r()*.026,rad=.046
   S(null,1,.18,.09)
   g.color(['#273630','#29311e','#352523'][i%3]).smooth()
   g.lathe([[rad,0],[rad,h]],8)
   S('bp',.32,.54)
   g.color(i%2?'#454639':'#404342').lathe([[rad,h],[.014,h+.055]],8)
   S(null,1,.24,.07)
   g.color('#222b21').lathe([[.014,h+.055],[.014,h+.108]],7)
   g.color(i%3?claret:gold).lathe([[.018,h+.105],[.018,h+.13],[0,h+.13]],7)
   if(!laid){
    S('bp',.27,.83)
    g.color(i%3?cream:ash)
    for(let k=-2;k<2;k++){
     const p=(a,b)=>[.047*Math.sin(a*.61),b,.047*Math.cos(a*.61)]
     g.quad(p(k,.047),p(k+1,.047),p(k+1,.139),p(k,.139))
    }
    B(0,.096,.047,.026,.021,.002,claret)
   }
  })
 }
 let i=0
 for(let x of [-1.71,-1.59,-1.482,-1.18,-.447,.28,.391,1.554,1.673,1.79])bottle(x,1.02,-.107+r()*.23,i++,false)
 for(let x of [-1.825,-1.727,-.589,.124,.222,.32,1.423])bottle(x,1.5225,-.323+r()*.058,i++,true)
 for(let x of [-1.19,-1.089,-.993,.443,1.065,1.163])bottle(x,1.899,-.324+r()*.052,i++,true)
 bottle(.847,1.02,.254,i,false)
 
 L(.603,1.037,.251,-.47,()=>{
  S('bw',.4,.4)
  g.save().rotate(0,0,Math.PI/2).color(trim).lathe([[0,-.079],[.017,-.071],[.012,-.033],[.014,.034],[.017,.072],[0,.078]],8).restore()
  S('bi',.34,.32,.66)
  R([-.011,0,0],[.011,0,0],gold,.017,.017,8)
  R([0,0,0],[0,0,.044],ash,.006,.004,6)
  const coil=[]
  for(let j=0;j<=24;j++)coil.push([.008*Math.sin(j*1.047),-.008*Math.cos(j*1.047),.043+j*.0025])
  g.color(ash).tube(coil,.0023,4)
  S('bo',.22,.94)
  R([.126,-.005,.022],[.148,-.005,.063],cream,.012,.012,7)
 })
 g.restore()
}

;$run.rule=2;$module("vintnerKit.js",$m,{"game":true});
