import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./portico.js";$run.rule=3;
import {build,material} from "./stoneBudget.js"
import {kitOf,wood,trim,edge,cream,lead,ash,gold,claret,surfaces,textures} from "./bellart.js"
export {attributes} from "./mesh/mesh.js"
export {surfaces,textures}
export const schema='u8'
export const shader=material(surfaces,textures,0,{recolor:Object.keys(surfaces),wear:.064,fragment:`
 let p=c.at;let q=vec2f(p.x+p.z,p.y);let moss=bellNoise(q*vec2f(2.9,.54));
 let drips=bellNoise(q*vec2f(35.,2.5));let fine=bellNoise(q*63.);
 let row=fract((p.y-.12)/3.8);let damp=smoothstep(.47,.91,moss*.66+drips*.31+fine*.18+abs(row-.5)*.33);
 let outside=step(p.z,29.06)+step(9.9,abs(p.x));
 s.color*=mix(vec3f(1.01,.98,.92),vec3f(.34,.4,.34),damp*.86);
 s.roughness=mix(s.roughness,.336,damp*min(1.,outside));
 if(s.metalness>.75){
  let w=normalize(camera.at-c.at);let rim=pow(max(.0,1.-abs(dot(w,s.normal))),3.);
  let cloud=reflect(-w,s.normal);let grain=bellNoise(q*vec2f(133.,7.));
  let warm=step(.885,bellHash(floor(vec2f((p.x+p.z)/3.3,(p.y-.12)/3.8))));
  s.emissive+=mix(vec3f(.026,.052,.086)*(.44+rim+max(.0,cloud.y)),vec3f(.168,.082,.026),warm)*(.44+.37*grain+.18*drips)*(1.-.67*damp);
 }`})
export function mesh(m,l,t){build(m,g=>{
 const {B,L,R,S,line,pic,frame,r}=kitOf(g),k=t.portico,PI=Math.PI,{sin,cos}=Math,signs=[-1,1],rock=()=>S('bs',1.32,.73),bronze=()=>S('bi',.63,.36,.54),oak=()=>S('bw',1.48,.53),slate='#313640',brick='#884c39',iron='#384344',lime='#b39d80'
 function bow(x,y,z,w,h,b,d,c,N=17){for(let j=0;j<N;j++){let a=PI*j/N,v=PI*(j+1)/N;line(x+w*cos(a),y+h*sin(a),x+w*cos(v),y+h*sin(v),z,b,d,j%4?c:ash,.009)}}
 function lamp(){bronze();R([0,2.21,0],[0,2.49,-.52],lead,.046,.037);R([0,2.48,-.52],[0,2.78,-.52],gold,.052,.04);g.save().emissive('#ffb45b',2.54);B(0,2.93,-.52,.25,.376,.25,cream);g.restore();for(let y of [2.73,3.13])B(0,y,-.52,.391,.056,.39,lead,.01);for(let s of signs)for(let d of signs)B(.138*s,2.935,-.52+.138*d,.026,.421,.026,lead);R([0,3.162,-.52],[0,3.31,-.52],lead,.308,.071,4)}
 if(k===8){ 
  rock();for(let [y,w,h,d] of [[3.706,8.052,.269,2.32],[3.857,8.347,.144,2.551],[4.021,8.32,.191,2.342]])B(0,y,-1.131,w,h,d,ash,.016)
  for(let a of signs){for(let x of [2.98,3.54])L(x*a,0,-1.82,0,()=>{
   rock();g.color(ash).lathe([[.468,.034],[.468,.284],[.395,.304],[.354,.626],[.324,.688],[.274,.779],[.242,2.722],[.309,2.806],[.311,2.91],[.447,3.041],[.455,3.331]],10);for(let y of [.29,.712,2.86,3.265,3.49])B(0,y,0,.839,.139,.896,lime,.017)
   for(let j=0;j<3;j++)B(0,3.17+.136*j,.35,.482,.16,1.05+.369*j,ash,.013)
  });for(let j=0;j<7;j++){let x=a*(.86+j*.39);L(x,4.126,-2.193,0,()=>g.color(ash).lathe([[.152,0],[.143,.131],[.082,.19],[.129,.337],[.107,.415],[.066,.569],[.131,.66],[.152,.719]],8))}
  for(let x of [.615,3.65]){B(x*a,4.479,-2.118,.45,.864,.494,ash,.022);R([a*x,4.928,-2.13],[a*x,5.242,-2.13],lime,.318,.181,8);g.color(ash).sphere([x*a,5.313,-2.13],.157,11)}
  B(3.65*a,4.886,-1.223,.36,.144,2.13,lime,.011);for(let j=0;j<4;j++)B(3.65*a,4.438,-.48-j*.413,.197,.88,.199,ash,.014)
  line(2.852*a,2.744,2.237*a,3.448,-1.81,.327,.41,ash,.014)
  }B(0,4.876,-2.153,7.993,.142,.459,lime,.017);B(0,4.303,-2.217,1.231,1.257,.489,ash,.021);bronze();R([0,4.355,-2.47],[0,4.355,-2.533],iron,.56,.56,8);g.color(gold).torus([0,4.355,-2.538],[0,0,1],.507,.034,24);for(let j=0;j<8;j++){let a=j*PI/4;line(0,4.355,.443*cos(a),4.355+.443*sin(a),-2.568,.055,.066,gold)}
  return}
 if(k===9){ 
  rock();for(let h of [0,.28])B(0,h,0,20.62,.114,.62,h?lime:ash,.012);for(let j=-20;j<=20;j++)B(j*.495,.143,-.154,.236,.231,.522,ash,.016);return}
 if(k===0||k===1){ 
  S('bb',1.87,.61);B(0,1.831,0,3.329,3.757,.255,brick);rock();B(0,3.642,-.116,3.331,.177,.375,ash,.014);B(0,.11,-.117,3.334,.223,.402,ash,.01);B(0,3.514,-.135,3.33,.087,.44,lime)
  for(let s of signs){B(s*1.539,1.867,-.117,.262,3.56,.357,ash);for(let j=0;j<8;j++)B(s*1.535,.434+j*.419,-.272,j%2?.329:.22,.408,.134,j%2?'#967f68':ash,.007)}
  g.save().texture('damaskPaper').color('#a4927e');g.quad([-1.666,.15,.142,0,2],[1.666,.15,.142,2,2],[1.666,3.53,.142,2,0],[-1.666,3.53,.142,0,0]);g.restore();oak();B(0,.388,.173,3.332,.772,.096,wood);for(let j=0;j<5;j++)frame((j-2)*.652,.38,.222,.57,.529,.047,.036,trim);B(0,.779,.22,3.34,.092,.121,trim,.009);B(0,3.379,.19,3.34,.247,.191,edge)
  for(let s of signs){S('bi',.98,.22,.83);B(0,1.925,s*.233,1.927,2.168,.057,'#203740');oak();frame(0,1.93,.285*s,2.04,2.24,.085,.101,edge);for(let j=-1;j<=1;j++){B(j*.482,1.922,.28*s,j?.037:.076,2.199,.066,wood);B(0,1.92+j*.535,.281*s,1.948,j?.036:.065,.073,wood)}rock();B(0,.79,.322*s,2.323,.113,.421,ash,.014)}
  rock();for(let j of signs)B(j*1.057,1.934,-.22,.159,2.334,.34,lime,.012);bow(0,2.977,-.257,1.076,.332,.139,.286,ash,13);B(0,3.26,-.311,.222,.309,.309,lime,.016)
  if(k===1){oak();for(let j=0;j<3;j++)line(-1.183,1.1+.44*j,1.03,1.68+.49*j,-.428,.172,.078,j?wood:trim,.009);line(-.71,1.03,.62,2.846,-.486,.106,.064,edge);for(let j of signs)for(let i=0;i<3;i++)R([j*.94,1.37+.45*i+.238*j,-.484],[j*.94,1.37+.45*i+.238*j,-.49],lead,.018,.015,7)}
  S('bv',2.7,.94);for(let s of signs)g.color(k===1?'#544537':'#51242b').parametric((u,v)=>[s*(1.207-u*(.51+.18*cos(v*5.2))+.056*sin(u*18.)),3.231-v*(2.85-.094*sin(u*39.)-(k===1?.82*u:.02)),.442+.064*cos(u*23.)+.053*sin(v*6.)],17,7);return
 }
 if(k===2){ 
  for(let s of signs){rock();B(2.718*s,1.833,0,1.24,3.777,.654,ash);for(let j=0;j<9;j++){B(2.956*s,.21+j*.404,-.287,j%2?.777:.636,.383,.39,j%2?lime:ash,.014)}
   L(2.375*s,0,-.338,0,()=>{g.color(lime).lathe([[.472,0],[.47,.19],[.389,.251],[.36,.454],[.297,.526],[.255,2.04],[.311,2.124],[.429,2.199],[.408,2.324]],12);lamp()})
   oak();for(let n=0;n<7;n++){let a=n*PI/14,b=(n+1)*PI/14,x=s*2.172*cos(a),X=s*2.172*cos(b),y=2.1+1.238*sin(a),Y=2.1+1.238*sin(b);for(let z of [-.238,.238])g.color(wood).quad([x,y,z],[X,Y,z],[X,3.69,z],[x,3.69,z]);g.color(edge).quad([x,y,-.24],[X,Y,-.24],[X,Y,.24],[x,y,.24])}
   L(2.065*s,0,.29,-s*1.277,()=>{oak();B(0,1.025,0,1.288,2.05,.12,edge);for(let v of [.533,1.516])for(let d of signs)frame(0,v,.08*d,1.138,.78,.078,.065,wood)})}
  rock();bow(0,2.106,-.275,2.218,1.32,.294,.492,ash);bow(0,2.116,.255,2.272,1.336,.196,.367,ash);B(0,3.615,0,6.77,.276,1.04,ash,.017);B(0,3.744,-.133,6.91,.117,1.119,lime);B(0,3.356,-.523,.345,.458,.29,lime,.027);return
 }
 if(k===3){ 
  rock();B(0,-.137,0,20.694,.347,10.424,ash,.021)
  for(let s of signs){L(0,0,0,PI/2,()=>{line(0,3.223,5.416*s,-.016,0,.189,20.791,slate);for(let j=1;j<16;j++)line(.351*j*s,3.288-.21*j,(.351*j+.034)*s,3.27-.21*j,0,.055,20.835,'#474e55')})
   for(let j of signs){L(10.12*s,0,0,PI*.5,()=>{S('bb');g.color(brick).tri([-5.284,0,0],[0,3.151,0],[5.284,0,0]);rock();line(0,3.21,j*5.5,0,0,.244,.54,lime)})}
   L(s*6.49,0,-5.313,0,()=>{S('bb');g.color(brick).tri([-3.59,0,0],[0,4.387,0],[3.59,0,0]);rock();for(let d of signs){line(0,4.46,3.66*d,0,2.615,.194,5.79,slate);line(0,4.51,3.712*d,.017,-.154,.238,.451,lime);B(3.42*d,1.018,0,.422,2.037,.615,ash,.017);g.color(iron).cylinder([3.42*d,2,0],[3.42*d,3.971,0],.386,.01,8)}
    R([0,1.626,0],[0,1.626,-.142],lead,.91,.91,28);g.color(lime).torus([0,1.626,-.146],[0,0,1],.927,.121,28);bronze();for(let i=0;i<8;i++){let a=i*PI/4;g.color(gold).torus([.511*sin(a),1.626+.511*cos(a),-.224],[0,0,1],.215,.034,13)}R([0,3.987,0],[0,5.776,0],iron,.079,.037);g.color(gold).sphere([0,4.86,0],.159,9)})
   L(s*8.74,1.7,1.95,0,()=>{S('bb');B(0,1.13,0,1.35,3.74,1.07,brick);rock();B(0,3,0,1.6,.344,1.37,ash);for(let j of signs)R([.357*j,3.16,0],[.357*j,4.165,0],wood,.239,.172,9)})
  }
  return
 }
 if(k===4){ 
  S('bb');g.color(brick).tri([-3.49,0,0],[3.49,0,0],[0,5.461,0]);rock();for(let s of signs){line(0,5.43,s*3.68,0,2.411,.224,5.05,slate);line(0,5.531,s*3.698,0,-.117,.267,.49,lime);B(s*3.39,.71,0,.459,1.96,.58,ash,.02);R([s*3.39,1.69,0],[s*3.39,3.68,0],iron,.412,.018,8)}R([0,1.887,0],[0,1.887,-.223],lead,1.387,1.387,44);bronze();g.color(gold).torus([0,1.887,-.241],[0,0,1],1.372,.097,45);for(let j=0;j<60;j++){let a=j*PI/30,b=j%5?1.199:1.034;line(1.27*cos(a),1.887+1.27*sin(a),b*cos(a),1.887+b*sin(a),-.26,j%5?.028:.074,.046,cream)}line(0,1.887,.883,2.452,-.302,.073,.059,gold);line(0,1.887,-.72,2.194,-.31,.089,.069,gold);R([0,5.42,0],[0,6.702,0],gold,.09,.027);return
 }
 if(k===5){ 
  bronze();R([0,0,0],[0,3.808,0],iron,.066,.066,9);for(let h of [.12,2.06,3.624])R([0,h,0],[0,h+.083,0],trim,.094,.094,9)
  S('bo');for(let j=0;j<4;j++){let path=[],x=.218*r(),z=-.11-.036*r();for(let i=0;i<=14;i++){let y=3.74-i*.244;x+=.31*(r()-.5);path.push([x,y,z]);if(i<11){for(let a of signs){let w=.056+r()*.106;g.color(r()>.5?'#40452b':'#554126').quad([x,y,z],[x+a*w,y+.03,z-.06],[x+a*1.56*w,y-w,z-.12],[x+.46*a*w,y-w,z-.043])}}}g.color('#513f26').tube(path,.014,5)}return
 }
 if(k===6){ 
  oak();B(0,.71,0,1.192,1.42,.715,wood,.016);B(.24,1.643,0,.517,.48,.537,edge,.014);S('bv',1.89,.86);g.color('#aea083').parametric((u,v)=>{let a=2*PI*u,h=Math.pow(v,.54),rad=.17+.86*Math.min(h*1.87,1)+.069*sin(a*14+h*4)*h;return [.166*(1-h)+.84*cos(a)*rad,2.039-2.014*v+.032*sin(21*a)*v,.598*sin(a)*rad]},45,12);g.color('#aea083').sphere([.157,2.032,0],[.173,.057,.147],12);return
 }
 
 oak();B(0,1.716,0,.233,3.432,.239,wood,.016);B(0,.322,0,.387,.645,.398,edge,.027);for(let y of [.64,.79,2.574,3.273,3.41])B(0,y,0,.419,.127,.417,trim,.011);for(let d of signs)line(0,2.56,d*1.1,3.492,0,.151,.226,wood,.019);B(0,3.493,0,4.864,.178,.319,wood);bronze();for(let j=0;j<3;j++)R([0,.821+.087*j,0],[0,.853+.087*j,0],gold,.217,.217,9)
})}

;$run.rule=2;$module("portico.js",$m,{"game":true});
