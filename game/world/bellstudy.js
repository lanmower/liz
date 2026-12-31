import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./bellstudy.js";$run.rule=3;import {material as scenePaint} from "./relief.js"
import {recital} from "./clavier.js"
import {build,material} from "./stoneBudget.js"
import {kitOf,wood,lead,edge,cream,ash,trim,gold} from "./bellart.js"
export {attributes} from "./mesh/mesh.js"
export const schema='bool'
export const surfaces={oldLibrary:'cdn/texture-walnut.png.pbr.json',vaultMetal:'cdn/texture-brass.png.pbr.json',oldCloth:'cdn/texture-canvas.png.pbr.json'}
export const textures={binding:{source:'cdn/value.9de5fc376a1caae2b3419d44ccefcee94d2c79136dbd27cb00cef9aa88a54a45.png'},sheet:{source:'cdn/value.5361fd4e3855a323b5f0be5981211e9fdba70772dc222d52c926909fee8e00b7.png'},paperNews:{source:'cdn/value.80d122ee6ba3ce78f10f84e50296d64b7fabf9daa2738b36c05163cc1fb92457.png'},vaultRug:{source:'cdn/value.c3fca2424b3772de64ef3a957ac44bea4ce346c9fa9bb75d813100f1613d4ec3.png',surface:'oldCloth',meters:.65}}
export const shader=scenePaint(surfaces,textures,0,{wear:.12,recolor:Object.keys(surfaces),fragment:`
 let p=c.at;let a=p.xz+vec2f(1.03,.23)*p.y;let coat=bellNoise(a*16.)*.48+bellNoise(53.*a)*.29+bellNoise(a*2.1)*.23;
 s.color*=(1.06-.27*coat)*(.51+.49*smoothstep(-4.,-3.72,p.y));s.roughness=clamp(s.roughness+.29*(coat-.37),.17,.96);
 s.color+=vec3f(.033,.029,.021)*max(0.,c.normal.y)*smoothstep(.35,.75,coat);`})
export function mesh(m){build(m,g=>{
 const {B,L,R,S,frame,pic,line,r}=kitOf(g),ss=[-1,1],pi=Math.PI,black='#211b1b',ivory='#d3bc90',wine='#672a26',green='#224537'
 const W=()=>S('oldLibrary',1.74,.36),M=()=>S('vaultMetal',.51,.32,.64),C=()=>S('oldCloth',.41,.82)
 function page(tex,x,y,z,w,h,a=0){L(x,y,z,a,()=>{g.save().texture(tex).metalness(0).roughness(.88).color('#fff').quad([-w/2,0,-h/2,0,0],[-w/2,0,h/2,0,1],[w/2,0,h/2,1,1],[w/2,0,-h/2,1,0]);g.restore()})}
 function book(x,y,z,w,h,d,i){let c=[wine,green,edge,'#665032','#322426','#293037'][i%6];C();B(x,y+h/2,z,w-.003,h-.012,d-.013,ivory);for(let j of ss)B(x+j*(w/2-.003),y+h/2,z,.005,h,d,c);B(x,y+h/2,z+d/2,w,h,.016,c,.004)
 let u=i/14+.002,v=(i+1)/14-.002,Z=z+d/2+.009;g.save().texture('binding').color('#fff').quad([x-w*.48,y,Z,u,1],[x+w*.48,y,Z,v,1],[x+w*.48,y+h,Z,v,0],[x-w*.48,y+h,Z,u,0]);g.restore()}
 function pile(x,y,z,n){for(let i=0;i<n;i++)L(x,y+.006+i*.058,z,r()*.49-.25,()=>{g.rotate(0,0,-pi/2);book(-.026,-.157,0,.052,.314,.215,Math.floor(14*r()))})}
 function cabinet(){W();B(0,1.17,-.183,1.94,2.34,.046,black);for(let j of ss){B(j*.957,1.16,0,.088,2.32,.43,wood,.011);B(j*.954,1.18,.225,.124,2.09,.067,edge,.011);for(let k=-1;k<=1;k++)R([.95*j+k*.03,.27,.26],[.95*j+k*.03,2.17,.26],trim,.007)}
 for(let [y,w,h] of [[.089,2.03,.165],[.18,2.02,.036],[2.29,2.08,.059],[2.365,2.136,.085]])B(0,y,0,w,h,.51,wood,.012)
 for(let i=0;i<6;i++){let y=.21+i*.345;W();B(0,y,0,1.85,.036,.443,wood,.004);B(0,y,.224,1.832,.017,.019,trim,.004);let a=-.895,voidx=r();while(a<.8){let w=.049+.043*r(),h=.217+r()*.086;if(voidx<.28&&a>-.2&&a<.02){pile(a+.152,y+.018,0,3);a+=.38;continue}if(a+w>.9)break;book(a+w*.5,y+.018,.063+r()*.029,w,h,.222,Math.floor(14*r()));a+=w+.002+r()*.009}}
 }
 function desk(){W();B(0,.785,0,1.96,.082,.892,wood,.014);B(0,.727,0,1.89,.046,.859,trim,.006);C();B(0,.83,.015,1.33,.008,.588,green);W();for(let s of ss){let X=s*.668;B(X,.392,0,.488,.692,.76,edge,.013);B(X,.081,0,.544,.114,.81,wood,.014);for(let j=0;j<3;j++){let h=.232+.185*j;W();B(X,h,.389,.436,.17,.053,wood,.007);frame(X,h,.418,.39,.125,.015,.018,trim,.003);M();for(let q of ss)R([X+q*.067,h,.421],[X+q*.067,h,.458],gold,.016);R([X-.07,h,.461],[X+.07,h,.461],gold,.012)}}
 pile(.62,.83,-.084,4);pile(-.672,.83,-.22,2);page('paperNews',0,.838,.041,.421,.527,.17);M();R([-.45,.833,0],[-.45,.91,0],lead,.045,.061,8);R([-.45,.91,0],[-.45,.936,0],gold,.04,.03);R([-.45,.912,0],[-.34,1.25,-.025],cream,.007,.002);R([-.389,1.1,-.019],[-.33,1.25,-.028],cream,.028,.004)
 W();L(-.168,0,.91,-.21,()=>{for(let j of ss)for(let k of ss)R([j*.216,.01,k*.195],[j*.19,.463,k*.18],wood,.023,.035);B(0,.44,0,.496,.071,.46,wood,.017);for(let j of ss)R([.209*j,.42,.19],[.209*j,1.043,.274],wood,.031);B(0,.978,.262,.492,.152,.057,wood,.023);for(let k=-2;k<=2;k++)R([k*.056,.48,.19],[k*.056,.937,.26],trim,.014);C();B(0,.493,0,.436,.068,.411,wine,.022)})}
 for(let s of ss){for(let i=0;i<3;i++)L(8.81*s,0,s<0?[-8.42,-3.12,-.99][i]:-8.42+i*2.14,-s*pi/2,cabinet);if(s<0)L(s*5.88,0,-.545,pi,cabinet);else L(8.81,0,-2,-pi/2,cabinet);L(s*5.31,0,-5.23,s*.23,desk);page('vaultRug',s*5.5,.014,-5.46,3.23,4.42);pile(s*7.93,0,-4.18,5)}
 
 page('vaultRug',5.96,.015,-1.4,3.16,2.26,0)
 L(5.96,.016,-.55,pi,()=>recital(g))
 for(let i=0;i<27;i++)page(i%4?'sheet':'paperNews',(r()-.5)*3.6,.035+.0006*i,-4.06+r()*4,.227,.163,r()*6.28)
 for(let s of ss)for(let z of [-1.22,-5.03,-9.31])pile(s*(1.64+r()*.48),.033,z,2+Math.floor(r()*5))
})}

;$run.rule=2;$module("bellstudy.js",$m,{"game":true});
