import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./belfryShell.js";$run.rule=3;import {build} from "./stoneBudget.js"
import {material} from "./mesh/mesh.js"
import {kitOf,wood,trim,edge,cream,lead,ash,gold,surfaces,textures} from "./bellart.js"
import {damp} from "./ageing.js"
export {attributes} from "./mesh/mesh.js"
export {surfaces,textures}
export const schema='u8'
export const shader=material(surfaces,textures,0,{recolor:Object.keys(surfaces),wear:.055,fragment:damp})
export function mesh(m,l,t){build(m,g=>{
 const {B,L,R,S,line,pic,frame,r}=kitOf(g),k=t.belfryShell,{sin,cos,PI}=Math,sides=[-1,1],brass=()=>S('bi',.44,.3,.59),oak=()=>S('bw',1.57,.53),stone=()=>S('bs',1.76,.71),ink='#243638',copper='#47635b',slate='#303840'
 if(k===0){ 
 for(let s of sides){oak();B(s*1.63,1.36,0,.123,2.84,11.53,wood);B(s*1.545,.486,0,.167,.922,11.53,ink);for(let i=-3;i<=3;i++)L(s*1.597,0,i*1.619,-s*PI/2,()=>{
  oak();for(let d of sides){g.save().emissive('#5c86b1',.147);B(0,1.719,d*.116,1.446,1.5,.046,'#26303b');g.restore();frame(0,1.731,d*.147,1.518,1.574,.059,.047,trim);for(let j=-1;j<=1;j++)B(j*.368,1.731,d*.159,.041,1.49,.057,wood);B(0,1.8,d*.168,1.508,.041,.063,wood);B(0,.913,d*.16,1.665,.1,.128,trim,.017)}frame(0,.47,.173,1.452,.654,.054,.088,wood);B(.792,1.44,.14,.099,2.868,.206,edge);B(.792,1.41,-.139,.151,2.913,.243,edge);line(.796,2.36,.226,2.751,.141,.109,.114,trim)
  });stone();line(0,3.45,2.01*s,2.62,0,.182,11.78,slate);oak();B(1.65*s,2.653,0,.382,.231,11.68,edge);B(1.65*s,-.287,0,.294,.499,11.644,edge)
  for(let z of [-4.1,0,4.1]){stone();B(1.48*s,3.55-8.32,z,.487,7.65,.517,ash,.033);for(let y of [-7.96,-2,-1.26,-.57])B(1.48*s,y,z,.621,.231,.66,trim);oak();R([1.48*s,-2.21,z],[0,-.21,z],wood,.157,.118,6)}}
 oak();for(let j=-3;j<=3;j++)B(0,2.743,j*1.62,3.17,.142,.136,edge);B(0,2.927,0,3.33,.145,11.64,wood);return}
 if(k===1){ 
 stone();for(let s of sides)for(let z of [-7.54,-2.51,2.51,7.54])L(6.51*s,0,z,0,()=>{B(0,3.991,0,.794,8.032,.806,ash,.038);for(let y of [.21,.626,5.85,6.19,7.68])B(0,y,0,1.042,.27,1.051,'#806f61',.031);for(let i=0;i<10;i++)B(0,.84+i*.475,0,.844,.45,.864,i%2?'#584d44':'#756558',.017)})
 for(let s of sides){L(s*6.51,0,0,-PI/2,()=>{for(let z of [-5.02,0,5.02])for(let i=0;i<15;i++){let a=i*PI/15,b=(i+1)*PI/15;line(z+2.15*cos(a),5.69+2.15*sin(a),z+2.15*cos(b),5.69+2.15*sin(b),0,.427,.736,i%2?ash:'#675648',.022)}});B(0,7.66,s*7.54,14.06,.88,.93,ash);for(let b of sides)line(6.41*b,5.41,3.71*b,7.67,7.56*s,.417,.724,ash)}return}
 if(k===2){ 
 oak();for(let x of [-2.474,-.416]){B(x,1.035,0,.104,.092,6.55,trim,.017);for(let j=0;j<25;j++){let z=j*.267-3.21;B(x,.516,z,j%6?.036:.096,1.033,j%6?.036:.096,edge);if(j%6===0)g.color(gold).sphere([x,1.107,z],.071,9)}}B(-1.44,1.028,-3.28,2.049,.096,.09,trim);for(let i=0;i<9;i++)B(-2.362+i*.23,.52,-3.28,.048,1.02,.045,wood);return}
 if(k===3){stone();B(0,-.143,0,14.81,.389,16.57,ash,.021);for(let s of sides){line(0,5.31,7.728*s,-.067,0,.227,17.16,slate);for(let z of [-8.49,8.49]){S('bb');g.color('#6d4838').tri([-7.53,0,z],[7.53,0,z],[0,5.34,z]);stone();line(0,5.409,7.626*s,0,z,.216,.376,ash);brass();g.color(gold).torus([0,2.04,z],[0,0,1],1.406,.076,45);R([0,2.04,z-.03],[0,2.04,z+.03],lead,1.397,1.397,44);let f=Math.sign(z);for(let i=0;i<12;i++){let a=i*PI/6;line(1.124*cos(a),2.04+1.124*sin(a),1.306*cos(a),2.04+1.306*sin(a),z+.078*f,.079,.065,cream)}line(0,2.04,-.747,2.376,z+.1*f,.061,.073,gold);line(0,2.04,.607,2.949,z+.1*f,.041,.072,gold)}
  for(let z of [-8.11,8.11])L(s*6.62,0,z,0,()=>{stone();g.color(ash).lathe([[.721,-.331],[.777,.597],[.61,.761],[.52,1.504],[.691,1.68],[.661,1.91],[.543,1.98]],8);g.color(copper).lathe([[.77,1.916],[.417,2.856],[.246,3.941],[.016,5.843]],8);brass();g.color(gold).sphere([0,5.72,0],.144,10)})}return}
 if(k===4){ 
 for(let s of sides){oak();B(0,3.376,s*7.578,13.82,.137,.194,edge);stone();B(0,3.568,s*8,14.49,.271,.389,ash,.018);B(7*s,3.568,0,.387,.271,16.16,ash,.017);for(let d of sides){for(let j=0;j<8;j++)B(s*6.845,.23+j*.462,d*7.831,j%2?.68:.791,.441,j%2?.781:.637,j%2?ash:'#95806b',.017)}}
 for(let z of [-5.23,-2.67,0,2.67,5.23])for(let s of sides){oak();B(s*6.46,1.706,z,.167,3.49,.162,wood);line(s*6.48,2.381,s*5.581,3.419,z,.136,.16,trim,.008)}return}
 if(k===5){ 
 for(let i=-2;i<=2;i++)L(i*.736,0,0,0,()=>{oak();B(0,.942,-.33,.701,1.708,.114,wood,.015);frame(0,1.202,-.247,.583,.976,.062,.064,edge);B(0,.476,0,.702,.153,.699,trim,.023);for(let s of sides){B(.323*s,.43,.149,.061,.859,.388,wood,.017);B(.323*s,.861,-.019,.092,.078,.655,edge,.019);line(.35*s,1.711,0,2.051,-.287,.072,.091,trim)}S('bv');B(0,.582,0,.591,.104,.577,'#662a32',.045);if(i%2===0)L(0,.678,.063,r()*.5,()=>{B(0,0,0,.317,.071,.221,cream);B(0,.044,0,.335,.017,.238,ink)})});return}
 if(k===6){ 
 oak();B(0,2.919,0,2.37,.313,.593,wood,.028);for(let s of sides){B(s*.994,1.53,0,.24,3.01,.349,edge,.021);B(s*.994,.24,0,.446,.47,.626,trim,.019);line(.93*s,2.11,.38*s,2.88,0,.147,.266,trim)}brass();R([-1.17,2.521,0],[1.17,2.521,0],lead,.089);g.color('#b18651').lathe([[0,2.473],[.342,2.458],[.428,2.351],[.481,1.937],[.557,1.668],[.737,1.464],[.758,1.38],[.678,1.352],[.617,1.399],[.389,2.016],[0,2.244]],31);for(let [h,w] of [[2.33,.438],[1.617,.611],[1.414,.746]])g.color(gold).torus([0,h,0],[0,1,0],w,.018,28);R([0,2.285,0],[0,1.18,0],lead,.033);g.color(lead).sphere([0,1.203,0],.14);return}
 if(k===8){ 
  oak();B(0,.612,0,3.63,1.22,.706,edge,.036);for(let i=-3;i<=3;i++)frame(i*.49,.588,.354,.416,.926,.05,.057,trim);
  for(let d of [-1,1]){oak();B(d*1.741,1.637,0,.227,3.28,.789,wood,.026);B(d*1.744,3.139,.05,.376,.186,.87,trim,.023);brass();g.color(gold).sphere([d*1.741,3.342,0],.127,11)}
  brass();for(let j=-10;j<=10;j++){let x=.15*j,h=2.212+.904*Math.abs(Math.sin(j*.33));R([x,1.205,.138],[x,h,.138],j%3?'#977d54':'#b1aa95',.071,.069,8);B(x,1.513,.209,.081,.064,.013,edge);R([x,h-.035,.138],[x,h,.138],gold,.082,.082,9)}
  oak();B(0,1.261,.429,3.41,.133,.165,trim,.014);for(let j=-8;j<=8;j++){B(j*.107,.083,.721,.085,.046,.714,trim,.009)}return}
 
 for(let j=0;j<3;j++){let x=(j-1)*1.432,y=j===1?1.337:2.158,z=.27+j*.107,w=j===1?1.061:.602;brass();g.color(gold).torus([x,y,z],[0,0,1],w,.067,31);for(let i=0;i<24;i++){let a=i*PI/12;line(x+w*cos(a),y+w*sin(a),x+(w+.105)*cos(a),y+(w+.105)*sin(a),z,.089,.146,trim);if(i%3===0)line(x,y,x+w*cos(a),y+w*sin(a),z,.094,.106,gold)}R([x,y,-.37],[x,y,z+.21],lead,.121)}
})}

;$run.rule=2;$module("belfryShell.js",$m,{"game":true});
