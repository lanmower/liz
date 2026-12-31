import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./clavier.js";$run.rule=3;import {kitOf,wood,edge,gold,trim} from "./bellart.js"

export function recital(g){
 const {B,R,S,L,frame}=kitOf(g),both=[-1,1],pi=Math.PI,{sin,cos}=Math
 const dark='#261819',rose='#643329',ruby='#781e25',bronze='#997042',coal='#181418'
 const timber=()=>S('oldLibrary',1.25,.28),cloth=()=>S('oldCloth',.32,.83),brass=()=>S('vaultMetal',.6,.36,.63)
 function bead(path,r,c=gold){g.color(c).tube(path,r,6)}
 function turn(x,z,profile,c){L(x,0,z,0,()=>g.color(c).lathe(profile,12))}
 function flower(x,y,z,r,n){
  for(let i=0;i<n;i++)L(x,y,z,0,()=>{
    let a=[];for(let j=0;j<=16;j++){let t=j*pi/8;a.push([.18*r*sin(t)*(1-.43*cos(t)),(.54-.46*cos(t))*r,.011*sin(t/2)])}
    bead(a,r*.041,bronze)
  },2*pi*i/n)
  g.color(gold).sphere([x,y,z+.012],[r*.17,r*.17,.016],8)
 }
 timber()
 B(0,.714,-.13,1.82,1.397,.37,dark,.022)
 B(0,.112,-.085,1.894,.154,.427,edge,.019)
 B(0,.708,.218,1.86,.096,.53,dark,.011)
 
 B(0,2.005,-.279,1.66,1.22,.051,edge,.01)
 B(0,2.01,-.248,1.56,1.13,.023,coal)
 B(0,2.631,-.105,1.79,.081,.372,rose,.012)
 for(let [y,w,d,h,c] of [[.19,1.81,.423,.025,rose],[1.426,1.908,.489,.063,wood],[1.38,1.86,.412,.028,rose],[1.506,1.69,.33,.11,dark],[2.692,1.88,.405,.046,edge]])B(0,y,-.089,w,h,d,c,.008)
 for(let s of both){
  let x=s*.832;timber()
  B(x,1.125,.07,.113,.518,.092,rose,.016)
  B(x,2.071,-.105,.086,1.114,.332,rose,.009)
  B(x,.084,.106,.157,.12,.699,edge,.014)
  B(x,.802,.191,.139,.135,.576,rose,.021)
  turn(x,.359,[[.064,.13],[.064,.176],[.043,.193],[.061,.237],[.045,.292],[.037,.476],[.067,.563],[.048,.602],[.078,.628],[.074,.688]],rose)
  turn(x,.077,[[.046,1.49],[.058,1.62],[.033,1.689],[.041,2.43],[.057,2.51],[.055,2.625]],edge)
  turn(x,-.1,[[.05,2.705],[.034,2.76],[.06,2.8],[.009,2.958]],rose)
  frame(.527*s,1.134,.074,.448,.404,.035,.065,rose,.01)
  frame(.527*s,.423,.073,.439,.409,.032,.061,rose,.009)
  brass()
  for(let y of [.19,.606])R([x,y,.359],[x,y+.026,.359],bronze,.059)
  for(let y of [1.62,2.501])R([x,y,.077],[x,y+.038,.077],gold,.059)
  frame(.527*s,1.134,.103,.381,.337,.007,.012,bronze,.003)
  flower(s*.527,1.134,.06,.145,10)
  flower(s*.527,.423,.06,.134,8)
  for(let i=-1;i<=1;i++)R([x+i*.019,.943,.119],[x+i*.019,1.323,.119],bronze,.005)
 }
 
 for(let i=-7;i<=7;i++){
  let k=Math.abs(i),x=i*.104,z=-.095-.045*sin(k*.74),r=.047-.005*sin(k*.74),h=2.47-.127*Math.min(k,7-k)+.035*cos(k*.7),y=1.762+.014*k
  brass();turn(x,z,[[.018,1.553],[r,y-.044],[r+.004,y-.033],[r,y-.028],[r,h-.019],[r+.004,h-.01],[r+.004,h],[r-.004,h],[r-.004,h-.054]],i%3?'#b8aaa0':'#cea774')
  R([x,h-.056,z],[x,h-.05,z],coal,r-.004)
  B(x,y,z+r*.93,.055,.04,.009,coal)
  B(x,y+.019,z+r,.057,.011,.014,gold,.003)
  B(x,y-.021,z+r,.057,.008,.011,bronze)
 }
 brass()
 for(let y of [.696,.749,1.39,1.46,1.537,2.661])B(0,y,y<1?.485:y<1.5?(y<1.4?.119:.15):.078,y<1.5?1.849:1.664,.011,.014,bronze,.003)
 for(let s of both){
  let arc=[];for(let i=0;i<=16;i++){let t=i*pi/32;arc.push([s*.8*cos(t),2.01+.562*sin(t),.055])}
  bead(arc,.027,bronze)
  
  cloth();let fold=(u,v)=>[s*u*.805,2.62-v*(.091+.386*u*u+.023*sin(u*36)+.056*Math.pow(Math.abs(sin(25*u+s)),18)*u),.082+.03*sin(31*u+.9*v)*(.46+.54*v)+.03*v]
  g.color(ruby).parametric(fold,54,6)
  brass();bead(Array.from({length:55},(_,i)=>fold(i/54,.81)),.008,bronze)
 }
 flower(0,2.585,.136,.134,12)
 timber();frame(0,.423,.075,.566,.41,.037,.052,rose,.006)
 B(0,.862,.136,1.564,.073,.196,edge,.011)
 cloth();B(0,.758,.305,1.573,.016,.317,ruby)
 
 g.save().surface(null).roughness(.34).metalness(0)
 for(let i=0;i<52;i++){
  let x=(i-25.5)*.0298
  B(x,.787,.331,.02845,.044,.261,['#d6bf9d','#dcc9a8','#d8c4a1','#cdba97','#dccbac'][i%5],.0016)
  if([0,2,3,5,6].includes(i%7)&&i<50)B(x+.0149,.825,.277,.018,.045,.147,coal,.003)
 }
 g.restore();brass()
 B(0,.145,.136,.32,.068,.067,bronze,.01)
 for(let j of [-1,0,1]){R([j*.09,.162,.127],[j*.09,.081,.36],gold,.011,.021);g.color(gold).sphere([j*.09,.081,.36],[.028,.014,.053],9)}
 timber();B(0,.922,.155,.665,.026,.2,rose,.007)
 B(0,1.123,.069,.628,.422,.045,dark,.009)
 g.save().texture('sheet').metalness(0).roughness(.82).color('#fff').parametric((u,v)=>[(u-.5)*.582,1.331-.396*v+.009*sin(6.28*u)*(1-v),.106+.078*v+.038*Math.abs(sin(u*6.28))],24,3);g.restore()
 L(.17,0,.898,.17,()=>{
  timber();for(let x of [-.32,.32])for(let z of [-.152,.152])turn(x,z,[[.031,-.015],[.032,.033],[.022,.077],[.031,.28],[.047,.338],[.031,.37],[.042,.417]],rose)
  B(0,.44,0,.801,.09,.419,wood,.012)
  cloth();B(0,.496,0,.786,.071,.435,ruby,.03)
  g.color(ruby).parametric((u,v)=>[(u-.5)*.767,.504+Math.pow(sin(pi*u)*sin(pi*v),.22)*(.054-.026*Math.pow(Math.abs(cos(6*pi*u)*sin(2*pi*v)),8)),.419*(v-.5)],48,18)
  brass();for(let i=-2;i<=2;i++)for(let s of both)g.color(bronze).sphere([i*.1278,.534,.105*s],.01,7)
 })
}

;$run.rule=2;$module("clavier.js",$m,{"game":true});
