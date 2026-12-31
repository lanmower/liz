import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./bellhull.js";$run.rule=3;import {surfaces,textures as baseArt,houseCoat} from "./bellart.js"
import {briar,hangPaper} from "./bellprint.js"
import {build as bakeShared} from "./stoneBudget.js"
import {kitOf,wood,edge,trim,gold,claret,ash,lead,cream} from "./bellart.js"
export {attributes} from "./mesh/mesh.js"
export {surfaces}
export const textures={...baseArt,briarPaper:{source:briar(),surface:'bp',meters:.68,bumpScale:.0006}}
export const shader=houseCoat(textures,`
 if(storey>1.27&&storey<3.69&&wall<0.&&s.roughness>.65&&abs(c.normal.y)<.15){
  let along=select(p.x,p.z,abs(c.normal.x)>.66);
  let drip=bellNoise(vec2f(53.*along,2.3*p.y));
  let low=1.-smoothstep(1.34,1.93,storey+.48*(deposit-.5)+.16*(drip-.5));
  let bleach=smoothstep(.3,.56,deposit*.62+.38*drip);
  s.color*=vec3f(1.,.98,.93)*(.86+.28*bleach-.43*low-.17*smoothstep(3.32,3.65,storey));
 }
`)

export const schema={bay:'u8'}
const sashes=[0,1].map(storey=>part=>build(part,g=>{
 const {B,L,R,S,frame,r}=kitOf(g),sides=[-1,1],pi=Math.PI
 function window(x,y,hot){L(x,y+2.07,0,0,()=>{
 
 S();frame(0,0,0,1.63,2.5,.09,.32,edge)
 B(0,0,0,.057,2.34,.086,edge,.007);B(0,0,0,1.46,.072,.098,wood,.008)
 for(let s of sides)L(0,0,.118*s,s>0?0:pi,()=>{S('bs');B(0,-1.28,.08,1.98,.14,.35,ash,.018);B(0,1.32,.05,1.99,.16,.26,cream,.022)
 if(s===1){for(let j of sides){B(j*.87,0,.035,.13,2.56,.17,ash,.012);for(let n=-2;n<=2;n++)B(j*.87,n*.485,.072,.17,.035,.17,cream)}B(0,1.42,.04,2.13,.06,.29,ash);B(0,1.33,.15,.21,.35,.18,ash,.02)}
 else {
 S('bi',.51,.26,.64);for(let j of sides){R([j*.91,1.48,.03],[j*.91,1.48,.27],gold,.046,.031);g.color(gold).sphere([j*1.074,1.5,.25],.061,12)}
 S('bv',2.52,.94)
 for(let j of sides){
  const drop=3.18+r()*.21, y=-.49+.025*j, tau=2*pi, cloth=storey?'#254044':'#561f25'
  const fold=(u,v)=>{
   const dy=1.48-drop*v-y, a=Math.min(1,Math.abs(dy)/(dy>0?1.96:1.29)), loose=a**1.37
   const phase=30*u+1.3*v+.32*Math.sin(12*u+4*v+j)
   return [j*(.85+.108*loose-u*(.221+.44*loose)),1.48-drop*v+.031*Math.cos(phase)*v,.255+(.034+.039*loose)*Math.sin(phase)+.015*Math.sin(phase*.49)*a+.021*Math.sin(v*9)*a]
  }
  g.color(cloth).parametric(fold,42,23)
  g.save();S('bi',.41,.38,.53)
  R([j*.976,y+.13,.006],[j*.976,y+.13,.066],'#866036',.064,.039,14)
  R([j*.976,y+.13,.064],[j*.976,y+.13,.165],gold,.014,.021,10)
  g.color(gold).sphere([j*.976,y+.13,.17],.026,10)
  S('bv',.24,.73)
  
  const wrap=t=>[j*(.976-.386*t+.034*Math.sin(pi*t)), y+.13*(1-t)-.091*Math.sin(pi*t),.142+.17*Math.sin(1.7*t**.73)]
  for(let n=0;n<3;n++){
   let rope=[]
   for(let i=0;i<=48;i++){
    let p=wrap(i/48), a=tau*(n/3+i/6)
    p[1]+=.009*Math.cos(a);p[2]+=.009*Math.sin(a);rope.push(p)
   }
   g.color(['#c59956','#916535','#e0b574'][n]).tube(rope,.010,5)
  }
  g.color('#a37a41').tube([[j*.59,y,.31],[j*.59,y+.01,.256],[j*.636,y,.195],[j*.83,y,.189],[j*.976,y+.13,.14]],.014,7)
  g.color('#cb984b').sphere([j*.59,y,.31],.033,10)
  const X=.569*j,Z=.363,Y=y-.19+.024*j
  g.color('#b48649').tube([[j*.59,y,.31],[j*.578,y-.022,.339],[X,y-.063,.36],[X,Y,Z]],.012,7)
  g.translate(X,Y,Z);S('bi',.3,.34,.52)
  g.color('#9e6932').lathe([[.02,-.047],[.031,-.034],[.037,-.013],[.034,.004],[.019,.024],[.019,.038],[.011,.042]],14)
  for(let h of [-.043,-.013,.028])g.color(gold).torus([0,h,0],[0,1,0],h===-.013?.036:.021,.005,14)
  S('bv',.21,.78)
  const silkFringe=(u,v)=>{let a=tau*u+.31*v,r=.021+.036*v**.67+.004*Math.sin(13*a);return [r*Math.cos(a),-.04-.153*v+.009*v*Math.cos(7*a),r*Math.sin(a)]}
  g.color('#976532').parametric(silkFringe,32,5)
  for(let i=0;i<16;i++)g.color(i%3?'#bd904c':'#e3b872').tube([0,.26,.65,1.04+.09*Math.sin(i*43)].map(v=>silkFringe(i/16,v)),.0045,4)
  g.restore()
 }
for(let k of sides){let sw=(u,v)=>[k*(u*1.01-.064),1.52-v*(.12+.23*Math.sin(Math.PI*u))+.012*Math.sin(41*u),.34+.044*Math.sin(37*u)+.04*Math.sin(v*3.14)];g.color(storey?'#254044':'#561f25').parametric(sw,34,6);g.color(gold).tube(Array.from({length:26},(_,i)=>sw(i/25,1)),.013,6)}S('bi',.65,.32,.66);R([-1.06,1.5,.24],[1.06,1.5,.24],gold,.035)}})
 })}
 window(0,-2.07)
}))
export function mesh(m,lod,t){const bay=t.bellhull.bay;build(m,g=>{
 const {B,L,R,S,frame,pic,line,r}=kitOf(g)
 const sides=[-1,1],pi=Math.PI
 let storey=0,wing=0;
 
 function window(x,y){
  const side=bay<=2?0:bay<=4?2:bay<=6?-1:1,turn=side*pi/2
  m.instance(sashes[storey],(Math.abs(side)===1?12*side:0)+x*Math.cos(turn),2.19+4.1*storey,side===0?0:side===2?-16:-8-x*Math.sin(turn),turn,1)
 }
 function paper(x,w,h=3.91,from=0){if(w<=.01)return;L(x,from,0,0,()=>{S('bw',2.3,.41);let n=Math.ceil(w/.74);B(0,Math.min(1.22,h)*.5,.115,w,Math.min(1.22,h),.048,wood);for(let i=0;i<n;i++){let xx=(i+.5)*w/n-w/2;B(xx,.58,.141,w/n-.065,.96,.025,edge);B(xx,.58,.157,w/n-.13,.87,.018,wood);if(w/n>.3)frame(xx,.58,.168,w/n-.17,.84,.026,.022,trim)}
 for(let [y,t,c,d] of [[.094,.18,edge,.22],[1.13,.135,edge,.17],[1.22,.065,trim,.22],[1.27,.024,gold,.206]])B(0,y,.1,w,t,d,c,.006)
 if(h>1.5){g.save();S('bo',1.97,.66);let rows=12,pitch=(h-1.22)/rows
 for(let j=0;j<rows;j++){let col=['#946644','#855639','#905e3c','#795035','#986843'][(j*3+storey+Math.round(w*7))%5];B(0,1.22+(j+.5)*pitch,.115,w,pitch-.004,.027,col,.004)}
 hangPaper(g,0,w,h,storey)
 for(let j=1;j<w/2.35;j++)B(-w/2+j*2.35,2.46,.143,.068,2.4,.043,wood,.006)
 g.restore();B(0,h-.265,.124,w,.042,.108,wood,.008);B(0,h-.291,.13,w,.013,.077,gold);B(0,1.18,.175,w,.05,.064,wood,.008);B(0,.202,.182,w,.034,.061,trim,.006);for(let i=0;i<3;i++)B(0,h-.18+i*.063,.118,w,.075,.14+i*.068,i===1?trim:edge,.01)}
 })}
 function shell(w,wins,front=false,back=false){for(let f=(bay-1)%2;f<2;f+=2)L(0,.12+4.1*f,0,0,()=>{
 storey=f;function pieces(a,b){if(b-a<.02)return;let x=(a+b)/2;S('bs',2);B(x,1.97,0,b-a,4.18,.2,ash);L(x,0,0,pi,()=>paper(0,b-a))}
 let cuts=wins.map(x=>[x-.765,x+.765,x]);if(front)cuts.push(...(f?[[-2.33,-.8,-1.565],[.8,2.33,1.565]]:[[-1.25,1.25,0]]));
 let hatch=f?-3.25:3.25;if(back)cuts.push([hatch-.79,hatch+.79,100]);
 let start=-w/2;for(let [a,b,x] of cuts.sort((a,b)=>a[0]-b[0])){pieces(start,a);start=b;S('bo');if(x===100){B(hatch,3.35,0,1.58,1.55,.21,wood);for(let j of sides){B(hatch+j*.79,1.33,-.1,.145,2.66,.18,wood,.016);B(hatch+j*.87,1.33,-.16,.052,2.66,.093,trim,.01)}B(hatch,2.69,-.09,1.97,.2,.28,wood,.023);B(hatch,2.84,-.12,2.1,.12,.26,trim,.016);continue}let door=front&&!f&&x===0;let top=door?3:3.27;B(x,(top+4.07)*.5,0,b-a,4.07-top,.2,wood);if(!door){B(x,.385,0,b-a,.97,.2,wood);window(x,0,(x>5&&f===0)||(x< -8&&f===1)||Math.abs(x)<3)}}pieces(start,w/2)
 S('bs');for(let y of [.14,3.93]){if(back&&y<1)continue;else if(front&&!f&&y<1){for(let s of sides)B(s*6.625,y,.15,10.75,.28,.22,ash)}else B(0,y,.15,w+.15,.27,.23,ash)}
 S('bo');for(let i=0;i<=w/2;i++){let x=i*2-w/2;if(wins.some(center=>Math.abs(x-center)<.85))continue;if(back&&Math.abs(x-hatch)<1.13)continue;if(w===24&&Math.abs(x)<=2)continue;if(w===16&&i%2===1)continue;B(x,2,.14,.15,3.92,.17,edge)}
 for(let y of [.43,3.61])if((!back||y>1)&&(!front||f||y>1))B(0,y,.15,w,.105,.16,edge)
 })}
 if(bay===1||bay===2)shell(24,[-10,-6.5,6.5,10],true);if(bay===3||bay===4)L(0,0,-16,pi,()=>shell(24,[-10,-6.5,6.5,10],false,true));for(let s of sides)if(bay===(s<0?5:7)||bay===(s<0?6:8))L(12*s,0,-8,pi/2*s,()=>shell(16,[-6,-2,2,6]))
 
 function wall(w,doors){let at=-w*.5;for(let x of [...doors,w/2+.79]){let end=x-.79;let q=end-at;S();B((end+at)*.5,2,0,q,4,.21,edge);for(let j of sides)L((end+at)*.5,0,0,j>0?0:pi,()=>paper(0,q));at=x+.79;if(at>w/2)break;B(x,3.325,0,1.6,1.35,.21,edge);for(let j of sides)L(x,0,0,j>0?0:pi,()=>{S();for(let k of sides){B(k*.79,1.32,.122,.143,2.64,.16,wood,.016);B(k*.88,1.32,.132,.043,2.64,.11,trim,.01)}B(0,2.72,.115,1.86,.25,.22,wood,.012);B(0,2.88,.13,2.03,.089,.26,trim,.012);B(0,2.612,.119,1.81,.031,.19,gold);B(0,3.39,.067,1.62,.97,.11,wood);frame(0,3.33,.134,1.35,.59,.039,.04,trim)})}}
 for(let f of [0,1])for(let s of sides){if(bay!==9+2*f+(s>0?1:0))continue;storey=f;wing=s;L(4.6*s,.12+4.1*f,-8,-s*pi/2,()=>wall(16,[-4,4]));L(8.3*s,.12+4.1*f,-8,0,()=>wall(7.4,[0]))}
 if(bay)return
 
 L(0,.12,-.151,Math.PI,()=>{
 S('bw',1.86,.43);B(0,3.427,0,2.55,.866,.107,wood,.014)
 for(let j of [-1,0,1]){let x=.775*j;B(x,3.414,.058,.714,.622,.035,edge,.007);frame(x,3.414,.102,.678,.568,.044,.053,trim,.009);B(x,3.414,.08,.517,.398,.041,wood,.016);S('bi',.62,.36,.59);g.color(gold).torus([x,3.414,.109],[0,0,1],.108,.009,20);for(let i=0;i<6;i++){let a=i*Math.PI/3;R([x,3.414,.112],[x+.096*Math.cos(a),3.414+.096*Math.sin(a),.112],gold,.024,.006,7)}S('bw',1.86,.43)}
 for(let y of [3.033,3.789]){B(0,y,.098,2.79,.092,.109,edge,.012);B(0,y+.037,.126,2.86,.026,.14,trim,.005)}
 })
 for(let side of sides){S('bw',2.12,.44);for(let z of [-1,-3,-5,-7,-9,-11,-13,-15])L(side*4.287,7.87,z,-side*Math.PI/2,()=>{
 B(0,0,0,.281,.161,.324,wood,.012);B(0,-.085,-.032,.214,.051,.213,trim,.009);B(0,-.183,-.08,.132,.22,.119,edge,.011);g.color(wood).tube([[0,-.27,-.074],[0,-.195,.021],[0,-.127,.046],[0,-.041,.15]],.046,9)})}
 
 S('bo',2.1);B(0,8.22,-8,24.08,.2,16.08,'#876f58');S();for(let i=1;i<16;i+=2)B(0,8.04,-i,24,.18,.16,wood,.016)
 
})}

function build(m,draw){bakeShared(m,draw,surfaces,textures)}

;$run.rule=2;$module("bellhull.js",$m,{"game":true});
