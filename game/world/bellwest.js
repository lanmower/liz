import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./bellwest.js";$run.rule=3;import {material as scenePaint} from "./relief.js"
import {build,material} from "./stoneBudget.js"
export {attributes} from "./mesh/mesh.js"
export const schema='u8'
import {surfaces as kit} from "./stuff.js"
export const surfaces={westHide:'cdn/texture-leather.png.pbr.json',bellwestoak:kit.walnut,bellwestcloth:kit.velvet,bellweststone:kit.stone,bellwestiron:'cdn/texture-iron.png.pbr.json'}

function chart(){
 const a=new OffscreenCanvas(1024,512),c=a.getContext('2d');c.fillStyle='#819388';c.fillRect(0,0,1024,512);let seed=97,r=()=> (seed=seed*16807%2147483647)/2147483647
 function coast(x,y,X,Y,d){if(!d){c.lineTo(X,Y);return}let m=(x+X)/2+(r()-.5)*d*2,n=(y+Y)/2+(r()-.5)*d*2;coast(x,y,m,n,d-1);coast(m,n,X,Y,d-1)}
 for(let land of [ [[52,72],[330,59],[336,113],[306,128],[285,176],[242,197],[280,232],[216,205],[161,132],[105,95]],[[274,233],[344,244],[399,282],[360,347],[320,414],[304,316],[269,270]],[[372,34],[449,47],[397,113]],[[464,163],[533,161],[604,208],[651,226],[624,272],[609,309],[569,354],[541,302],[535,256],[462,241]],[[481,147],[526,97],[587,104],[702,55],[998,78],[926,134],[851,129],[839,183],[797,194],[805,233],[757,204],[744,171],[724,176],[708,232],[679,181],[650,176],[633,213],[615,215],[583,158],[540,135]],[[831,326],[901,286],[948,344],[921,380],[873,356],[832,372]] ]){
 c.beginPath();let p=land[land.length-1];c.moveTo(...p);for(let q of land){coast(...p,...q,4);p=q}c.closePath();c.strokeStyle='#29352f';c.stroke();c.fillStyle='#ceb078';c.fill()}
 c.fillStyle='#483c296b';for(let i=0;i<33000;i++)c.fillRect(r()*1024,r()*512,1+r(),1)
 for(let j=0;j<24;j++){c.fillRect(j*1024/24,0,1,512);c.fillRect(0,j*512/12,1024,1)}
 c.fillStyle='#352817';c.font='italic 17px serif';for(let [x,y,t] of [[190,122,'AMERICA'],[676,134,'A S I A'],[510,231,'AFRICA'],[393,226,'Atlantic'],[141,311,'Mare Pacificum'],[668,301,'Indian Ocean']])c.fillText(t,x,y);return a
}
export const textures={westLetter:{source:"cdn/value.d120cbc1e17339b9952c4e3f04c16f4ae05561f91f16156eb9da93c9e97c60e2.png"},keepsakeWest:{source:'cdn/value.58816f526d0973275c7cc4154e45ee48b21ee6cb1116091713a95ed52e70c539.png'},bellchart:{source:chart()},bellwestrug:{source:'cdn/value.8ac8258e35a321a9bd2e7a163ae904f967f255b9adf83e172f01a6aaf58937e2.png',surface:'bellwestcloth',meters:.54},
 bellbindings:{source:'cdn/value.360c67e2ebbef9cf821974c71a13d93df87294816fa13d728de80c1e5f035567.png',surface:'bellwestcloth',meters:.28},
 bellantique:{source:'cdn/value.deb8de5fb46c1ec3d6a6197d859316ace81571457f64818471eea09d3dd00e29.png'}}
export const shader=scenePaint(surfaces,textures,0,{wear:.23,recolor:Object.keys(surfaces),fragment:`
 let dirt=bellNoise(c.at.xz*8.+c.at.yy*4.)*.6+bellNoise(c.at.xy*63.+c.at.zz*56.)*.4;
 s.color*=.73+.39*dirt;
 s.roughness=clamp(s.roughness+.24*(dirt-.44),.18,1.);
`})
export function mesh(m,l,t){build(m,g=>{
let s=121+t.bellwest*97;const R=()=> (s=s*16807%2147483647)/2147483647,pi=Math.PI,E=pi/2,A=[-1,1],oak='#583524',eb='#281e19',rim='#815334',gold='#b98b45',iron='#221f20',bone='#d0b995',wine='#68212b',sage='#384942',room=t.bellwest
function at(x,y,z,a,f){g.save().translate(x,y,z).rotate(0,a,0);f();g.restore()}
function ink(f,texture='bellantique',c='#efe4d8',r=.6){g.save().surface(null).color(c).texture(texture).metalness(0).roughness(r);f();g.restore()}
function carving(w,h,y,z){ink(()=>g.quad([-w,y-h,z,.507,.99],[w,y-h,z,.994,.99],[w,y+h,z,.994,.49],[-w,y+h,z,.507,.49]),'keepsakeWest','#fff',.49)}
function binding(x,y,z,w,h){let edges=[1,65,116,178,244,302,361,424,483,537,608,677,736,796,876,963,1023],i=Math.floor(R()*16),u=(edges[i]+2)/1024,v=(edges[i+1]-2)/1024
 ink(()=>{for(let j=0;j<3;j++){let P=(k,b)=>[x+w*k/3,y+h*b,z+(k===0||k===3?-.006:.004),u+(v-u)*k/3,.99-.98*b];g.quad(P(j,0),P(j+1,0),P(j+1,1),P(j,1))}},'bellbindings',['#faefee','#deb999','#b6cacc','#eac0b0'][i%4],.41)}
function paint(c){if(c===gold||c===iron)g.surface('bellwestiron',.43).metalness(.57).roughness(.31);else g.surface([bone,wine,sage].includes(c)?'bellwestcloth':c==='#555052'?'bellweststone':'bellwestoak',.85).metalness(0).roughness([bone,wine,sage].includes(c)?.85:.42);g.color(c)}
function B(x,y,z,w,h,d,c=oak,b=.008){paint(c);g.box([x-w/2,y-h/2,z-d/2],[x+w/2,y+h/2,z+d/2],b)}
function ball(x,y,z,r,c,n=10){paint(c);g.sphere([x,y,z],r,n)}
function turn(x,y,z,c,p,n=12){at(x,y,z,0,()=>{paint(c);g.lathe(p,n)})}
function rod(a,b,r,c=gold){paint(c);g.cylinder(a,b,r,r,8)}
function foot(x,z,h){turn(x,0,z,eb,[[.048,0],[.05,.05],[.029,.09],[.053,h*.64],[.071,h*.7],[.034,h*.81],[.06,h]],8)}
function rug(w,h,c){g.save().surface(null).texture('bellwestrug').roughness(.92).color(c).quad([-w,.011,-h,0,0],[w,.011,-h,1,0],[w,.011,h,1,1],[-w,.011,h,0,1]);g.restore()}
function candle(x,y,z,h=.23){turn(x,y,z,gold,[[0,0],[.09,0],[.082,.02],[.032,.04],[.018,.12],[.032,.18],[.065,.2],[0,.21]]);turn(x,y,z,'#e4cca0',[[.026,.21],[.025,.21+h],[.015,.214+h],[0,.204+h]],10);
 for(let i of A){ball(x+i*.023,y+.18+h,z,[.006,.029,.007],bone,6);turn(x,y,z,gold,[[.029,.084+i*.021],[.029,.09+i*.021]],8)}rod([x,y+.21+h,z],[x,y+.23+h,z],.005,iron)}
function light(x,z,n){at(x,0,z,0,()=>{
 turn(0,0,0,gold,[[0,2.37],[.08,2.48],[.14,2.52],[.06,2.61],[.04,2.76],[.09,2.84],[.018,2.9],[.018,3.77],[.19,3.86],[.19,3.9]],16)
 for(let i=0;i<n;i++)at(0,0,0,i*pi*2/n,()=>{paint(gold);g.tube([[0,2.59,0],[.19,2.49,0],[.36,2.44,0],[.45,2.49,0],[.45,2.58,0]],.018,7);turn(.45,2.55,0,gold,[[0,0],[.084,0],[.066,.05],[.04,.08]]);g.save().emissive(null);turn(.45,2.61,0,bone,[[.042,0],[.111,.06],[.117,.13],[.085,.18],[.095,.215]],14);g.restore();turn(.45,2.815,0,gold,[[.094,0],[.098,.014]],14);rod([.35,2.45,0],[.35,2.34,0],.005);ball(.35,2.34,0,[.025,.09,.025],gold);paint(gold);g.tube([[.053,2.75,0],[.14,2.66,0],[.19,2.58,0],[.24,2.54,0],[.32,2.55,0],[.33,2.59,0],[.31,2.61,0],[.29,2.59,0]],.011,6)})})}
function books(x,y,z){for(let i=0;i<4;i++)at(x,y+.046*i,z,R()*.7,()=>{g.save().translate(0,.02,0).rotate(0,-E,E);binding(-.019,-.115,.157,.039,.23);g.restore();B(0,.02,0,.28,.035,.22,bone,0);for(let j of [0,.04])B(0,j,0,.299,.006,.238,i%2?wine:sage,0);B(-.145,.02,0,.014,.041,.233,i%2?wine:sage,0)})}
function shelves(x,z,a,w){at(x,0,z,a,()=>{
 B(0,1.44,-.16,w-.24,2.88,.08,eb);for(let j of A){B(j*(w/2-.07),1.44,0,.14,2.88,.47);B(j*(w/2-.07),1.45,.24,.072,2.65,.047,rim);B(j*(w/2-.07),1.45,.265,.023,2.51,.01,gold,0)}
 for(let j of A){for(let i=-1;i<=1;i++)rod([j*(w/2-.07)+i*.033,.674,.27],[j*(w/2-.07)+i*.033,2.725,.27],.012,rim);for(let y of [.68,2.72])B(j*(w/2-.07),y,.237,.196,.073,.112,oak)}
 B(0,2.996,0,w+.156,.032,.622,rim);B(0,2.96,0,w+.127,.022,.59,gold);B(0,2.91,0,w+.09,.12,.57,eb,.025);B(0,2.81,0,w,.045,.53,rim);B(0,.372,0,w-.286,.505,.42);B(0,.07,0,w+.014,.13,.55,eb)
 for(let j of A){B(j*w*.21,.373,.226,w*.37,.397,.05,eb);B(j*w*.21,.373,.249,w*.34,.342,.04,rim);ball(j*.09,.42,.292,.029,gold)}
 for(let i=0;i<6;i++){let y=.65+i*.36;B(0,y,.038,w-.281,.042,.395,rim);let x=.16-w/2;while(x<w/2-.27){let d=.037+R()*.057,h=.214+R()*.117,p=.189+R()*.04;let c=[eb,sage,wine,'#67452e','#493332','#40312b'][Math.floor(R()*6)];if(R()<.92){let a=y+.021;B(x+d/2,a+h/2,p-.116,d-.003,h,.218,c,0);binding(x+.001,a,p,d-.002,h);if(R()<.33)B(x+d/2,a+h+.001,p-.127,d-.014,.002,.184,bone,0)}x+=d}}
 })}
function chest(x,z,a,w){at(x,0,z,a,()=>{B(0,.515,0,w,.83,.55,eb);for(let y of [.115,.945])B(0,y,0,w+.07,.11,.642,oak,.024);for(let i of A)for(let j of A)ball((w/2-.11)*i,.063,.21*j,[.082,.065,.082],eb);for(let j=0;j<3;j++){let y=.29+j*.24,p=j===2&&w>1.8?.41:.28;B(0,y-.089,p-.164,w-.14,.019,.34,oak);for(let i of A)B(i*(w/2-.084),y,p-.164,.03,.187,.34,oak);B(0,y,p,w-.125,.215,.041,rim);B(0,y,p+.027,w-.22,.158,.025,oak);for(let i of A){let u=i*w*.28;ball(u,y,p+.052,[.042,.041,.022],gold);g.torus([u,y-.032,p+.076],[0,0,1],.045,.008,10)}}})}
function chair(x,z,a,c=wine,arm=false){at(x,0,z,a,()=>{let w=arm?.75:.53;for(let j of A){for(let k of A)foot(j*(w/2-.056),.2*k,.424);B(j*(w/2-.056),.824,-.232,.057,.859,.063,eb);ball(j*(w/2-.056),1.27,-.23,.049,rim,18);if(arm){B(j*.36,.588,0,.105,.32,.52,c,.046);B(j*.36,.76,0,.117,.059,.582,oak,.028)}}B(0,.713,-.237,w-.084,.069,.057,oak);B(0,.422,0,w,.084,.58,oak);B(0,.498,0,w,.114,.55,c,.05);let W=w*.5-.037
 for(let j of A){paint(eb);g.tube([[j*W,.66,-.224],[j*W,1.1,-.224],[j*W,1.19,-.224],[j*W*.7,1.223,-.224],[j*W*.42,1.283,-.224],[0,1.31,-.224]],.036,8)}
 function cushion(u,v){let x=u*2-1;return [W*x,.68+v*(.61-.134*x*x),-.193+.052*Math.sin(v*pi)*(1-x*x)+.009*Math.sin(u*4*pi)*Math.sin(v*4*pi),.51+u*.48,.99-.48*v]}
 ink(()=>g.parametric(cushion,14,12),'bellantique',arm?'#ffffff':'#9bbbb8',.83)
 for(let j of A){paint(gold);g.tube(Array.from({length:9},(_,i)=>cushion(i/8,j<0?.01:.99).slice(0,3)),.006,5)}
 for(let i=-1;i<=1;i++)for(let j of A){let p=cushion(.5+i*.25,.5+j*.21);ball(p[0],p[1],p[2],.012,gold,6)}
 ball(0,1.308,-.224,[.061,.053,.041],rim);ball(0,1.309,-.19,[.036,.034,.014],gold)
})}
function clock(y){B(0,y+.17,0,.47,.324,.19,eb,.03);B(0,y+.046,0,.56,.076,.24,rim);ball(0,y+.315,0,[.2,.159,.091],eb,18);ball(0,y+.261,.099,[.157,.157,.031],gold,20);paint(gold);g.torus([0,y+.261,.135],[0,0,1],.141,.009,32)
 ink(()=>{for(let i=0;i<40;i++){let P=a=>[.139*Math.cos(a),y+.261+.139*Math.sin(a),.134,.25+.24*Math.cos(a),.248-.24*Math.sin(a)];g.tri([0,y+.261,.134,.25,.248],P(i*pi/20),P((i+1)*pi/20))}})
 for(let j of A){turn(j*.193,y,.092,gold,[[.029,.081],[.032,.11],[.019,.13],[.017,.263],[.033,.287],[.021,.318]],10);ball(.193*j,y+.34,.092,.023,gold)}
 ball(0,y+.261,.149,.012,gold);for(let j of [-.081,.103])rod([0,y+.261,.14],[j,y+.29,.14],.007,iron)}
function papers(x,z,y,n){for(let i=0;i<n;i++)at(x+R()*.48,y+.001*i,z+R()*.35,R()*2,()=>{ink(()=>g.quad([-.105,0,-.138,.006,.506],[.105,0,-.138,.494,.506],[.105,0,.138,.494,.994],[-.105,0,.138,.006,.994]))})}
if(room===1){light(-.29,.1,5);shelves(2.99,2.21,-E,2.31);shelves(2.99,-2.21,-E,2.31);shelves(-2.07,-3.39,0,1.91)
 at(-3.16,0,0,E,()=>{let rock='#555052';B(0,.057,.164,2.09,.114,1.04,rock);B(0,.711,-.118,1.65,1.28,.185,iron);
 for(let i=0;i<11;i++)for(let j=0;j<6;j++)B((j-2.5+i%2*.5)*.241,.16+.098*i,-.016,.237,.095,.045,['#201818','#31211b','#281b14'][Math.floor(R()*3)],.004)
 for(let i of A){B(.59*i,.628,.117,.057,1.034,.316,iron);if(i===1)for(let h of [.98,1.06,1.11])B(0,h,.117,1.21,.044,.316,iron)}
 B(0,1.263,.276,1.11,.154,.038,eb);for(let j of A)B(0,1.263+j*.076,.298,1.12,.012,.014,gold)
 for(let i=-6;i<=6;i++){paint(gold);g.torus([i*.079,1.263,.3],[0,0,1],.043,.006,12)}
 for(let i of A){turn(i*.76,.259,.301,rock,[[.104,0],[.102,.067],[.077,.096],[.071,.78],[.096,.826],[.108,.851]]);for(let h of [.322,1.063])turn(i*.76,h,.301,gold,[[.098,0],[.101,.019],[.086,.038]])}
 for(let i of A){B(i*.752,.733,.051,.291,1.359,.43,rock,.027);for(let h of [.208,1.18])B(i*.754,h,.077,.38,.142,.5,rock,.023);B(i*.754,.69,.284,.149,.775,.049,eb);B(i*.754,.69,.31,.038,.695,.014,gold)}B(0,1.276,.06,1.78,.297,.407,rock);B(0,1.438,.081,1.991,.118,.578,eb,.023);B(0,1.368,.069,1.884,.035,.52,rim);clock(1.5);for(let i of A)candle(i*.71,1.5,.132);for(let i=-5;i<=5;i++)rod([i*.107,.131,.44],[i*.107,.45,.44],.014,iron);for(let h of [.2,.42])B(0,h,.44,1.18,.028,.032,iron);for(let i of A){turn(i*.53,.114,.441,iron,[[.045,0],[.032,.04],[.024,.36],[.05,.38],[.02,.423]]);ball(.53*i,.557,.441,.04,gold)}
 for(let i=0;i<58;i++){let x=R()*.85-.425,y=.153+R()*.15,z=.157+R()*.256;g.save().emissive(i%2?'#ff3b08':'#ff910b',R()*.14);ball(x,y,z,[.031+R()*.044,.028,.039],iron,6);g.restore()}
 for(let i=0;i<5;i++){let z=.1+R()*.23;rod([-.41,R()*.22+.18,z],[.42,R()*.22+.18,z],.049,iron);g.save().emissive('#ff4208',.07);ball(R()*.75-.38,.245,z+.12,[.073,.031,.047],wine);g.restore()}})
 chair(-.33,-1.31,-.61,wine,true);chair(-.4,1.42,-2.65,wine,true);turn(-.74,0,.06,oak,[[.34,0],[.32,.071],[.09,.121],[.05,.302],[.092,.438],[.17,.53],[.491,.57],[.491,.624],[0,.624]],22);books(-.79,.626,.197);candle(-.8,.626,-.146,.086);papers(-1,2,.016,6)
}
if(room===2){rug(2.04,2.71,'#efcfad');light(-.45,-.11,6);chest(2.97,-2.396,-E,1.87);chest(-2.09,3.297,pi,1.86);at(2.91,1,-2.4,-E,()=>clock(0));for(let j of A)candle(-2.09+j*.6,1,3.29)
 
 at(-2.71,0,-.16,E,()=>{
   for(const i of A){for(const j of A){turn(i*.608,0,j*.266,oak,[[0,0],[.034,0],[.036,.04],[.028,.057],[.023,.09],[.041,.406],[.055,.436],[.04,.468],[.055,.52],[.055,.688]],18);turn(i*.608,0,j*.266,gold,[[.037,.02],[.037,.045],[.034,.049]],14)}B(i*.609,.608,0,.094,.191,.56,eb);B(i*.61,.198,0,.043,.051,.53,oak)}
   B(0,.608,-.28,1.23,.185,.05,oak);B(0,.698,0,1.388,.041,.677,rim);B(0,.746,0,1.45,.06,.714,oak,.016);g.surface('westHide',.32).color('#2e5041').metalness(0).roughness(.51).box([-.655,.775,-.158],[.655,.783,.308],.003)
   for(const j of A){B(0,.784,.074+j*.213,1.27,.002,.003,gold,.0005);B(j*.631,.784,.074,.003,.002,.427,gold,.0005)}
   for(let i=-1;i<=1;i++){let u=.38*i,z=i===1?.404:.298;B(u,.599,z-.288,.369,.149,.551,eb);B(u,.606,z,.369,.139,.033,oak);B(u,.606,z+.021,.328,.099,.014,rim,.004);B(u,.606,z+.029,.314,.086,.014,oak,.004);for(let j of A){rod([u+.052*j,.62,z+.032],[u+.052*j,.62,z+.058],.012);ball(u+.052*j,.62,z+.058,.014,gold,14)}paint(gold);g.tube([[u-.052,.62,z+.058],[u-.04,.587,z+.072],[u,.582,z+.077],[u+.04,.587,z+.072],[u+.052,.62,z+.058]],.005,8)}
   B(0,.944,-.316,1.32,.336,.031,eb);B(0,1.115,-.225,1.38,.039,.232,oak);B(0,1.093,-.11,1.36,.011,.017,rim,.003)
   for(let i=-3;i<=3;i++)B(i*.214,.933,-.212,.023,.314,.201,oak,.004)
   for(let i=-3;i<3;i++){let u=(i+.5)*.214;if(i===-3||i===2){for(let j=0;j<3;j++){B(u,.834+j*.103,-.212,.184,.097,.21,oak);rod([u,.834+j*.103,-.11],[u,.834+j*.103,-.081],.01);ball(u,.834+j*.103,-.078,.015,gold,14)}}else{let k=-.093;while(k<.04){let w=.03+R()*.029,h=.164+R()*.122;B(u+k+w*.5,.78+h/2,-.191,w,h,.196,eb,.003);binding(u+k+w*.5,.78,-.09,w,h);k+=w+.004}}}
   candle(.539,.785,.152,.121);turn(-.431,.785,.066,iron,[[.043,0],[.047,.064],[.026,.072],[.026,.091],[0,.09]],16);rod([-.431,.85,.07],[-.548,1.163,.189],.004,bone)
   at(.02,.787,.09,.16,()=>ink(()=>g.quad([-.119,0,-.155,0,0],[.119,0,-.155,1,0],[.119,0,.155,1,1],[-.119,0,.155,0,1]),'westLetter','#ead2b3'))
   for(let j of A){paint(gold);g.torus([-.262+j*.036,.791,.205],[0,1,0],.034,.003,20);rod([-.262+j*.069,.79,.199],[-.262+j*.045,.814,.074],.0025)}
 })
 chair(-1.885,.41,-1.91,sage);papers(-1.42,-.49,.019,4)
}
if(room===3){rug(2.25,2.67,'#aaac9f');light(.9,.12,3);chest(2.962,2.36,-E,1.79);at(2.89,1,2.36,-E,()=>clock(0));chest(-.35,3.257,pi,1.095);books(-.53,1,3.27);at(-.071,1,3.24,pi,()=>{turn(0,0,0,bone,[[0,0],[.054,0],[.075,.119],[.072,.12],[.051,.009],[0,.009]],20);paint(gold);g.torus([0,.118,0],[0,1,0],.074,.003,20);g.torus([.08,.067,0],[0,0,1],.038,.009,14);turn(0,.061,0,eb,[[0,0],[.064,0]],18)})
 at(-1.886,0,0,E,()=>{B(0,.423,0,2.14,.295,2.571,eb);B(0,.658,0,2.03,.28,2.397,bone,.086);B(0,1,-1.212,2.063,1.336,.136,oak,.053);for(let i of [-1,0,1])at(.607*i,0,0,0,()=>carving(.297,.134,.423,1.289));B(0,1.279,-1.122,1.822,.668,.117,wine,.057);
 ink(()=>g.parametric((u,v)=>[(u-.5)*1.78,.96+.65*v,-1.043+.022*Math.sin(u*10*pi)*Math.sin(v*4*pi),.51+.48*u,.99-.48*v],40,16));
 for(let j of A){B(0,1.294+j*.335,-1.05,1.87,.031,.029,gold);paint(oak);g.tube([[j*.96,1.62,-1.096],[j*.79,1.73,-1.096],[j*.39,1.74,-1.096],[j*.22,1.85,-1.096],[0,1.876,-1.096]],.044,9)}
 for(let i=-4;i<=4;i++)for(let j=-1;j<=1;j++)ball(.178*i,1.286+.16*j,-1.03,.015,gold,6);
 {paint(gold);g.torus([0,1.746,-1.093],[0,0,1],.121,.016,24);ball(0,1.745,-1.096,[.118,.115,.029],eb);ball(0,1.745,-1.067,[.046,.082,.018],gold)}for(let i of A){at(.455*i,.912,-.806,i*.063,()=>{
 paint(bone);function tuck(u,v){let a=u*2*pi,d=Math.sin(v*pi)**.42,x=Math.cos(a),z=Math.sin(a),p=n=>Math.sign(n)*Math.abs(n)**.48;return [.426*d*p(x),.123*Math.cos(pi*v)+.011*d*Math.sin(19*a+v*5)-.029*d*(1-d),.303*d*p(z)]}
 g.parametric(tuck,40,16);g.tube(Array.from({length:40},(_,k)=>tuck(k/40,.5)),.006,5,true)
 });for(let j of A){let x=1.009*i,z=1.242*j;turn(x,0,z,oak,[[.109,0],[.078,.19],[.11,.59],[.066,.76],[.097,.867],[.055,1.08],[.052,2.627],[.107,2.722],[.091,3.126],[.149,3.192],[.044,3.31]],14);ball(x,3.321,z,.083,gold);for(let h of [.84,1.11,1.18,2.55,2.66])turn(x,h,z,gold,[[.068,0],[.073,.016],[.066,.028]])
 turn(x,1.36,z,gold,[[.154,0],[.156,.059]],14);
 ink(()=>g.parametric((u,v)=>{
 let w=1-Math.sin(v*pi*.87), pleat=Math.sin(u*35+2*v+.5*i*j+.8*Math.sin(10*u))
 return [x+i*(.071+(.023+.037*w)*pleat),3.05-2.93*v+.026*pleat*v,z-j*(u*(.15+.64*w)-.035),.015+.44*u,.485+.51*v]
 },28,12),'keepsakeWest','#f6dddb',.91)}}B(0,3.11,0,2.317,.207,2.786,oak,.028);B(0,3.02,0,2.341,.056,2.801,rim);B(0,2.887,0,2.239,.215,2.688,wine,.037);paint(sage);g.parametric((u,v)=>{let x=u*2-1;return [x*1.16,.87+.02*Math.sin(41*u+6*v)+.021*Math.cos(v*27-u*7)-.38*Math.pow(Math.max(0,(Math.abs(x)-.84)/.16),1.65)-.31*Math.pow(Math.max(0,(v-.906)/.094),1.51),v*1.74-.497+.023*Math.cos(11*u)]},52,36);B(0,.86,-.397,1.97,.109,.24,bone,.05);
 ink(()=>g.parametric((u,v)=>{let x=2*u-1;return [x*1.09,.954+.032*Math.sin(12*u+v*3)+.015*Math.cos(u*37-v*6)-.232*Math.pow(x,12)-.51*Math.max(0,(v-.9)/.1),v*1.46-.146+.204*(1-v)*Math.sin(u*6),.502+.49*u,.503+.49*v]},44,28))
 for(let i=-3;i<=3;i++)ink(()=>g.parametric((u,v)=>[(i+u-.5)*.316,3.01-v*(.319+.091*Math.sin(pi*u)),1.42+.023*Math.sin(u*19+v),.51+u*.148,.52+v*.177],14,5))})
 chair(1.73,-2.73,-.844,wine,true);at(3.294,0,-2.278,-E,()=>{B(0,1.731,0,1.187,2.278,.107,oak,.04);B(0,1.731,.065,1.094,2.175,.054,gold);B(0,1.731,.103,1.01,2.09,.044,iron);for(let i=0;i<5;i++)rod([i*.061-.19,1.837+R()*.112,.129],[i*.073-.091,1.38+R()*.21,.129],.006,rim)})}
if(room===4){rug(1.9,2.317,'#94a59c');light(-.24,-.5,4);shelves(3,2.29,-E,2.322);shelves(-2.144,3.409,pi,1.964);chest(2.963,-2.28,-E,1.973);books(2.955,1,-2.27);candle(2.932,1,-1.61)
 at(-.644,-.169,-.64,E,()=>{for(let i of A){B(.778*i,.6,0,.562,.856,.851,eb);B(.778*i,.231,0,.637,.122,.937,oak);for(let j=0;j<4;j++){B(.778*i,.385+.171*j,-.434,.493,.147,.052,oak);ball(.778*i,.385+.171*j,-.477,.031,gold)}}B(0,.826,.343,2.072,.331,.127,oak);B(0,1.012,0,2.284,.112,1.069,rim,.023);B(0,1.07,0,2.131,.012,.922,eb);
 ink(()=>g.quad([-1.062,1.077,-.46,.003,.003],[1.062,1.077,-.46,.496,.003],[1.062,1.077,.46,.496,.474],[-1.062,1.077,.46,.003,.474]),'keepsakeWest','#c5e5cb',.6);
 for(let i of A){for(let j of A){if(j===1){B(i*1.015,1.078,0,.006,.002,.852,gold,0);B(0,1.078,i*.427,2.034,.002,.006,gold,0);B(i*.778,.6,.433,.438,.61,.04,oak);B(i*.778,.6,.459,.36,.514,.023,rim);B(i*.778,.6,.477,.332,.49,.017,oak);at(i*.778,0,0,0,()=>carving(.168,.246,.6,.487));}B(i*.778+j*.225,.6,.446,.033,.691,.039,rim)} }
 books(.831,1.082,0);books(.802,1.266,.067);papers(-.35,-.257,1.083,5);
 at(.316,1.079,.239,.36,()=>{paint(gold);for(let j of A){g.torus([.037*j,.01,0],[0,1,0],.032,.0024,22);rod([.067*j,.01,0],[.043*j,.006,-.139],.002);rod([.043*j,.006,-.139],[.031*j,.003,-.164],.003,eb)}rod([-.007,.01,0],[.007,.01,0],.003)});candle(-.701,1.082,.277);turn(-.48,1.082,-.117,iron,[[.063,0],[.063,.074],[.031,.092],[.029,.123]]);rod([-.48,1.159,-.117],[-.76,1.733,-.127],.005,bone);paint(bone);g.parametric((u,v)=>[-.575-u*.185+.045*Math.sin(pi*u)*(v-.5),1.354+u*.379,-.127+.096*Math.sin(pi*u)*(v-.5)],14,3)
 for(let k=0;k<3;k++)B(-.724,1.092+.019*k,-.147,.249,.019,.148,'#b29c81');ball(-.724,1.142,-.147,[.032,.009,.033],wine)})
 chair(-1.756,-.664,1.232,sage,true);papers(.113,-1.74,.016,9);at(-2.521,0,1.49,.534,()=>{turn(0,0,0,oak,[[.356,0],[.332,.065],[.097,.172],[.042,.44],[.106,.631],[.061,.747]],18);ink(()=>g.parametric((u,v)=>[.414*Math.sin(2*pi*u)*Math.sin(pi*v),1.213+.414*Math.cos(pi*v),.414*Math.cos(2*pi*u)*Math.sin(pi*v),u,v],42,22),'bellchart','#ebd5ac');rod([0,.69,0],[0,.862,0],.034,gold);rod([0,1.604,0],[0,1.69,0],.019,gold);for(let i of A)paintBrace(i);function paintBrace(i){paint(eb);g.tube([[0,.589,0],[.326*i,.784,0],[.49*i,1.021,0],[.49*i,1.214,0]],.024,8)}paint(gold);g.torus([0,1.213,0],[0,1,0],.492,.027,36);g.torus([0,1.213,0],[0,0,1],.456,.018,36);})}
})}

;$run.rule=2;$module("bellwest.js",$m,{"game":true});
