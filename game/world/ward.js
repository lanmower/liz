import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./ward.js";$run.rule=3;import {material as scenePaint} from "./mesh/mesh.js"
import {build,material} from "./stoneBudget.js"
import {rot,gore} from "./art.js"
export {attributes} from "./mesh/mesh.js"
export const schema='bool'
export const surfaces={stone:'cdn/texture-stone.png.pbr.json',iron:'cdn/texture-iron.png.pbr.json',cloth:'cdn/texture-canvas.png.pbr.json'}
export const textures={rot:{source:rot,surface:'stone',meters:2},gore:{source:gore}}
export const shader=scenePaint(surfaces,textures,.42,{recolor:['stone','iron','cloth'],wear:.36})
export function mesh(m){build(m,g=>{
let seed=303;const r=()=> (seed=seed*16807%2147483647)/2147483647
const iron='#554337',dark='#202928',white='#c3c3a8',teal='#385952'
function B(x,y,z,w,h,d,c,b=.008){g.color(c).box([x-w/2,y-h/2,z-d/2],[x+w/2,y+h/2,z+d/2],b)}
function rod(a,b,d=.024,c=iron){g.save().metalness(.64).roughness(.33).color(c).cylinder(a,b,d,d,12);g.restore()}
function post(x,y,z,h,d=.025,c=iron){rod([x,y,z],[x,y+h,z],d,c)}
function local(x,z,a,f){g.save().translate(x,0,z).rotate(0,a,0);f();g.restore()}
function stain(x,y,z,w,h,floor=false){g.save().translate(x,y,z).rotate(floor?-Math.PI/2:0,0,0).texture('gore').color('#fff').roughness(.19).quad([-w/2,-h/2,0,0,1],[w/2,-h/2,0,1,1],[w/2,h/2,0,1,0],[-w/2,h/2,0,0,0]);g.restore()}
g.surface('stone',1.6).roughness(.42)
for(let i=-8;i<8;i++)for(let j=-11;j<14;j++)B(i*.5+.25,.002,j*.5+.25,.498,.022,.498,(i+j)%2?['#948e7b','#979480','#aaa38e'][i*j%3===0?2:r()<.5?1:0]:dark,.004)
B(0,3.85,.5,8.3,.18,12.4,'#44463d');
function wall(x,z,a,w){local(x,z,a,()=>{
 g.save().texture('rot');for(let i=0;i<w;i+=2){let l=Math.min(2,w-i);g.color('#ccc6b0').quad([i,0,0,0,1],[i+l,0,0,1,1],[i+l,3.8,0,1,0],[i,3.8,0,0,0])}g.restore()
 B(w/2,1.9,-.08,w,3.85,.14,'#545346');g.save().roughness(.32);let n=Math.ceil(w/.35);for(let j=0;j<5;j++)for(let i=0;i<n;i++)B((i+.5)*w/n,.15+j*.3,.022,w/n-.004,.296,.044,r()<.7?teal:'#44655b',.005);g.restore()
 for(let y of [.1,1.53,3.59])B(w/2,y,.06,w,.09,.095,dark)
 for(let i=0;i<w*14;i++){let u=r()*w,h=.02+r()**4*.85;B(u,3.56-h/2,.003,.007+r()*.03,h,.005,'#635945',0)}
})}
wall(-4,-3.6,0,2.75);wall(1.25,-3.6,0,2.75);wall(-4,6.55,Math.PI/2,10.15);wall(4,-3.6,-Math.PI/2,5.84);wall(4,3.76,-Math.PI/2,2.79);wall(4,6.55,Math.PI,2.72);wall(-1.28,6.55,Math.PI,2.72);
B(0,3.36,6.56,2.6,.96,.24,dark);B(0,2.99,9.25,2.85,.21,5.8,dark);B(0,.016,9.25,2.8,.03,5.8,teal);
for(let side of [-1,1]){for(let j=0;j<4;j++){B(side*1.24,1.46,6.6+j*1.8,.14,2.92,.19,dark);B(0,2.81,6.6+j*1.8,2.6,.18,.18,dark)}}
for(let j=0;j<3;j++){g.save().emissive('#ffe095',2);B(0,2.85,7.3+j*1.8,.67,.07,.13,white);g.restore()}
wall(-1.25,-5.45,0,2.5);wall(-1.25,-3.6,Math.PI/2,1.85);wall(1.25,-5.45,-Math.PI/2,1.85)
g.surface('iron',1).roughness(.46);local(0,0,0,()=>{g.save().emissive('#ec2412',2.7);B(-.64,1.8,-5.39,.13,.68,.067,'#ff3019');g.emissive('#e2fff4',2.1);B(.45,2.48,-4.21,.75,.045,.085,white);g.restore()});B(0,3.16,-3.61,2.52,1.25,.24,dark);B(0,.23,-3.58,2.52,.46,.2,teal)
for(let x of [-1.25,1.25])B(x,1.85,-3.53,.15,3.7,.27,iron)
for(let y of [.47,2.53])B(0,y,-3.49,2.54,.115,.32,iron)
for(let x of [-.94,-.65,.65,.94])post(x,.5,-3.56,2,.019,dark)
for(let x of [-3.6,-3.34,3.66]){let d=x==-3.6?.11:.068;rod([x,3.39,-3.6],[x,3.39,6.5],d);post(x,0,-3.31,3.4,d);for(let j=-3;j<7;j+=2)rod([x,3.39,j],[x,3.39,j+.09],d+.03,dark)}
for(let j of [-2.7,1,4.7]){B(0,3.68,j,8,.21,.23,dark);for(let x of [-3.93,3.93])B(x,1.84,j,.17,3.68,.23,iron)}

g.save().surface('iron',.55).roughness(.39).metalness(.52)
for(let side of [-1,1]){
 let x=side*1.164
 B(x,1.5,-3.399,.047,2.03,.054,'#1a2424',.006)
 B(x,1.5,-3.359,.084,2.07,.046,'#787666')
 for(let j=0;j<7;j++){let y=.59+j*.303;rod([x,y,-3.342],[x,y,-3.325],.013,'#bfab89')}
 for(let y of [.542,2.46])B(side*.57,y,-3.378,1.14,.036,.095,'#223432')
}
B(0,.44,-3.287,2.58,.055,.183,'#958e78',.012)
B(0,.215,-3.51,2.5,.43,.16,teal)
for(let j=0;j<8;j++)B((j-3.5)*.307,.233,-3.409,.303,.344,.05,j%3?teal:'#44655b')
B(0,.067,-3.39,2.5,.097,.12,dark)
B(-1.25,1.32,-3.315,.193,.37,.17,dark,.026)
B(-1.25,1.32,-3.221,.169,.337,.026,'#a29b7c')
for(let j=0;j<7;j++)B(-1.25,1.35+j*.016,-3.204,.111,.008,.011,'#151918',.002)
rod([-1.25,1.237,-3.21],[-1.25,1.237,-3.182],.046,dark);rod([-1.25,1.237,-3.183],[-1.25,1.237,-3.171],.032,'#843623')
post(-1.25,1.49,-3.325,1.93,.013,'#766552')
for(let y of [1.66,2.24,2.82,3.34])B(-1.25,y,-3.317,.063,.027,.035,dark)
g.restore()

for(let [x,y,z,c] of [[0,2.88,-3.28,'#ff3212'],[-2.4,2.33,-3.25,'#ffad59'],[0,3.29,6.08,'#6be6bb']]){
 B(x,y,z-.13,.52,.34,.16,dark);g.save().emissive(c,4);B(x,y,z,.42,.21,.14,c,.05);g.restore();for(let i=-2;i<=2;i++)B(x+i*.077,y,z+.08,.013,.28,.03,iron)}

for(let z of [2.22,3.78]){B(3.87,1.35,z,.32,2.7,.12,dark);B(5.55,1.35,z,3.2,2.7,.12,teal)}
B(3.99,3.16,3,.3,1.34,1.62,dark);B(5.47,2.57,3,3.2,.16,1.6,dark);B(5.4,.007,3,3.4,.03,1.6,iron);
for(let x of [4.21,5.48,6.81]){for(let z of [2.32,3.68])B(x,1.21,z,.12,2.5,.12,dark);g.save().emissive('#70ffe1',1.6);B(x,2.41,3,.095,.06,.82,white);g.restore()}
for(let j of [-1.85,2.6]){
 g.save().surface('iron',.48).metalness(.45);B(0,3.179,j,1.98,.1,.34,dark,.025);B(0,3.121,j,2.06,.034,.475,'#939b8c');
 for(let i of [-1,1]){post(i*.692,3.21,j,.55,.014);B(i*.692,3.678,j,.161,.055,.143,iron);B(.962*i,3.047,j,.086,.152,.46,teal,.025);B(0,3.076,j+.222*i,2.06,.088,.031,dark)
 g.save().surface(null).metalness(0).emissive('#b6fff2',2.45).color(white).cylinder([-.93,3.054,j+.096*i],[.93,3.054,j+.096*i],.033,.033,12);g.restore();rod([-.963,2.988,j+.126*i],[.963,2.988,j+.126*i],.006,dark)}
 for(let i=-5;i<=5;i++)g.color('#585f55').tube([[i*.17,3.103,j-.213],[i*.17,2.985,j-.177],[i*.17,2.985,j+.177],[i*.17,3.103,j+.213]],.006,6)
 g.color(iron).tube([[.78,3.226,j],[.81,3.28,j],[.843,3.53,j+.02],[.91,3.62,j],[1.23,3.73,j]],.012,7);g.restore()
}

function cot(x,z,a){local(x,z,a,()=>{
 const {sin,cos,abs,PI}=Math,k=x>0?1:z<0?2:0,enamel=['#a09c81','#c7c2a7','#9faba2'][k],brass='#a4814e'
 function pipe(path,r,c){g.color(c).tube(path,r,9)}
 for(let s of [-1,1]){
 B(.51*s,.526,0,.064,.091,2.18,iron);rod([s*.49,.34,-1.08],[s*.49,.34,1.08],.017,enamel)
 let d=s*1.095,h=s<0?1.26:1.04
 let bend=[[-.53,.17,d]];for(let side of [-1,1])for(let i=0;i<=6;i++){let t=(side<0?i:6-i)*PI/12;bend.push([side*(.4+.13*cos(t)),h-.13+.13*sin(t),d])}bend.push([.53,.17,d]);pipe(bend,.033,enamel)
 rod([-.53,.56,d],[.53,.56,d],.034,enamel);rod([-.53,h-.185,d],[.53,h-.185,d],.018,enamel)
 for(let i=-3;i<=3;i++){post(.122*i,.56,d,h-.56,.012,enamel);post(.122*i,h-.218,d,.054,.017,brass)}
 for(let side of [-1,1]){let u=.53*side;for(let y of [.21,.505,.84])post(u,y,d,.047,.039,y===.505?brass:iron)
 g.color('#24201d').torus([u,.094,d],[1,0,0],.057,.024,18);rod([u-.048,.094,d],[u+.048,.094,d],.039,iron);for(let e of [-1,1])B(u+.036*e,.143,d,.015,.114,.04,enamel);rod([u-.056,.094,d],[u+.056,.094,d],.014,brass)
 }
 }
 for(let i=-6;i<=6;i++)B(0,.546,i*.158,1,.05,.091,iron)
 g.save().surface('cloth',.43).metalness(0).roughness(.94);B(0,.673,0,1.075,.2,2.09,'#b9af91',.065)
 for(let side of [-1,1])pipe([[side*.533,.715,-.96],[side*.533,.715,.96]],.006,'#827660')
 
 let px=.07*(k-1),pz=-.739, pillow=(u,v)=>{let m=u*2-1,n=v*2-1,t=(1-m*m)*(1-n*n);return [px+.43*m+.041*n*(k-1),.793+.168*Math.pow(Math.max(0,t),.44)-.058*Math.exp(-9*(m*m+n*n))+.009*sin(19*m+3*n)*n*n,pz+.255*n+.027*m]}
 g.color('#d6cdae').parametric(pillow,32,18);B(px,.794,pz,.77,.059,.426,white,.028)
 for(let s of [0,1]){pipe(Array.from({length:26},(_,i)=>pillow(i/25,s)),.006,'#aca280');pipe(Array.from({length:18},(_,i)=>pillow(s,i/17)),.006,'#aca280')}
 const wool=['#675345','#5b766c','#5b5f57'][k]
 function cloth(u,v){let m=u*2-1,b=abs(m),over=Math.max(0,(b-.78)/.22),l=v*1.242-.229+.078*sin(u*6+k)*(1-v)+.095*(k-1)*(1-v),fold=sin(23*v+5*u+2*sin(u*6+k))+.46*sin(41*v+6*u+k);return [Math.sign(m)*(.54*Math.min(1,b/.78)+over*(.044+.016*fold)),.816+.019*fold+.062*Math.exp(-((m-.26)**2)*9-((v-.29)**2)*20)-over**1.38*(.32+.046*sin(v*6+k)+.075*m),l]}
 g.color(wool).parametric(cloth,54,50)
 for(let [start,end,c] of [[.004,.087,'#c6b996'],[.107,.125,'#b59c6f'],[.141,.149,'#b59c6f'],[.86,.875,'#a89c7d'],[.89,.9,'#a89c7d']])g.color(c).parametric((u,v)=>{let p=cloth(u,start+v*(end-start));p[1]+=.008;p[0]*=1.009;return p},54,6)
 for(let v of [0,.087,1])pipe(Array.from({length:55},(_,i)=>cloth(i/54,v)),v===0?.014:.007,v===0?'#d4c9a4':wool)
 g.restore()
 if(k!==0)g.save().texture('gore').color('#eee').parametric((u,v)=>{let p=pillow(.15+u*.63,.11+v*.76);return [p[0],p[1]+.004,p[2],u,v]},26,18).restore()
 
 let d=1.154;B(.09,.842,d,.305,.338,.024,'#55432d');B(.09,.836,d+.014,.267,.297,.006,'#dbca97',0);B(.09,.976,d+.026,.14,.043,.017,iron)
 for(let i=0;i<10;i++)B(.09,.92-i*.021,d+.018,.237,.002,.002,'#856d50',0)
 for(let i=0;i<7;i++)B(.09,.925-i*.021,d+.019,.085+.057*sin(4*i+k),.006,.002,'#443b32',0)
 for(let e of [-.017,.197])g.color(brass).torus([e,1.015,1.128],[1,0,0],.064,.007,16)
 
 if(k!==2){let u=(x>0?1:-1)*.517;post(u,.84,-1.09,1.02,.021,iron);post(u,1.8,-1.09,.53,.013,'#cac4ac');post(u,1.79,-1.09,.066,.03,brass)
 pipe([[u,2.32,-1.09],[u,2.38,-1.06],[u,2.38,-.81],[u,2.33,-.78],[u,2.30,-.8],[u,2.33,-.84]],.011,enamel)
 g.color(brass).torus([u,2.273,-.81],[0,0,1],.046,.006,16);B(u,2.08,-.81,.169,.33,.085,'#b6b699',.039);B(u,2.061,-.81,.18,.093,.09,'#d9ccaa');post(u,1.85,-.81,.074,.021,brass);post(u,1.775,-.81,.075,.013,white)
 pipe([[u,1.78,-.81],[u,1.36,-.78],[u*.83,1.08,-.7],[u*.59,1.04,-.91],[u*.53,1.3,-1.09],[u*.5,1.25,-1.16],[u*.5,.75,-1.17]],.006,'#925738')}
})}
cot(-2.21,-1.46,-.18);cot(2.83,4.96,.05);cot(-2.84,3.79,.13)

rod([1.47,2.93,-3.52],[1.47,2.93,.28],.024,white);post(1.47,2.93,.28,.79);g.save().surface('cloth',.74).metalness(0).roughness(.89)
g.color('#829e90').parametric((u,v)=>[1.47+.084*Math.cos(54*u)+.043*Math.sin(8*u+v*3),2.79-v*(2.49+.045*Math.sin(32*u)),-3.45+2.42*u+v*.19],108,14);g.restore();for(let i=0;i<10;i++)g.color(iron).torus([1.5,2.86,-3.45+i*.269],[0,0,1],.09,.009,12)
local(-1.19,-2.1,0,()=>{post(0,.05,0,2.18,.019,white);for(let i of [-1,1])rod([-.22,.04,.2*i],[.22,.04,-.2*i],.021);rod([-.23,2.22,0],[.23,2.22,0],.018,white);B(.16,2.02,0,.145,.35,.085,white,.03);B(.16,1.975,.04,.117,.2,.024,'#690e11');g.color('#4b1a14').tube([[.16,1.85,0],[.2,1,.11],[.09,.68,.13],[-.31,.51,.22],[-.6,.85,.4]],.009,8)})

for(let side of [-1,1])local(side*3.6,-1.28,-side*Math.PI/2,()=>{
 g.save().surface('iron',.64).metalness(.46).roughness(.41)
 const trim='#9b9079',brass='#bc935a',seal='#13191a'
 B(0,1.24,-.302,2.29,2.4,.07,seal);B(0,.053,0,2.22,.106,.654,seal);B(0,2.49,0,2.34,.074,.755,trim,.019)
 for(let k=0;k<4;k++)B((k-1.5)*.75,1.283,.006,.059,2.38,.727,'#434e4b')
 for(let k=0;k<=4;k++)B(0,.094+.59*k,.012,2.31,.043,.72,'#67716b')
 for(let i=-1;i<=1;i++)for(let j=0;j<4;j++){
  let x=.75*i,y=.39+j*.59,ext=j===1&&i===0?(side>0?.499:.327):j===2&&i===side?.074:0,z=.395+ext
  if(ext){B(x,y-.194,.3+ext/2,.65,.035,ext+.18,trim);for(let e of [-1,1]){B(x+e*.309,y-.147,.32+ext/2,.029,.113,ext+.14,trim);B(x+e*.332,y-.213,.31+ext/2,.023,.046,ext+.15,iron)}
   g.save().surface('cloth',.31).metalness(0).roughness(.88).color('#9a937c').parametric((u,v)=>[x+(u-.5)*.56,y-.18+Math.sin(u*3.14159)*(.145+.025*Math.sin(v*19+u*7)),.17+v*(ext+.15)],12,9);g.restore()}
  B(x,y,z-.052,.687,.542,.06,seal,.019);B(x,y,z,.673,.523,.067,(i+j+side)%3?'#62706b':'#75766a',.024);B(x,y,z+.035,.566,.414,.022,'#505d59',.01)
  B(x,y+.123,z+.053,.253,.099,.018,brass);B(x,y+.123,z+.064,.222,.071,.006,white,0);B(x-.013,y+.126,z+.068,.144,.011,.003,iron,0)
  for(let e of [-1,1]){let u=x+e*.14;B(u,y-.045,z+.062,.059,.097,.041,trim);rod([u,y-.045,z+.08],[u,y-.045,z+.133],.016,brass);B(x+e*.293,y-.131,z+.046,.056,.122,.037,iron)}
  rod([x-.16,y-.045,z+.132],[x+.16,y-.045,z+.132],.021,trim);rod([x,y-.134,z+.046],[x,y-.134,z+.071],.026,brass)
 }g.restore()
})
for(let i=0;i<49;i++)local((r()-.5)*4,r()*4-2.9,r()*5,()=>{let y=.017+r()*.004;B(0,y,0,.2,.002,.29,r()<.6?'#bdb49b':'#796650',0);B(-.038,y+.0015,-.102,.085,.001,.014,iron,0);for(let j=0;j<7;j++)B(0,y+.0015,j*.023-.061,.127+.035*Math.sin(i+j),.001,.004,dark,0)})
stain(0,.025,-2.53,2,2,true);stain(-.45,.026,-.94,.8,2,true);stain(-2.32,1.46,-3.46,1.5,2.7);stain(.76,1.47,-3.405,.61,.95);stain(-.45,1.19,-3.41,.49,.82)
})}

;$run.rule=2;$module("ward.js",$m,{"game":true});
