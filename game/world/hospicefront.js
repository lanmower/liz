import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./hospicefront.js";$run.rule=3;import {material as scenePaint} from "./mesh/mesh.js"

import {build,material} from "./stoneBudget.js"
export {attributes} from "./mesh/mesh.js"
export const schema='bool'
export const surfaces={hcRock:'cdn/texture-stone.png.pbr.json',hcRed:'cdn/texture-brick.png.pbr.json',hcIron:'cdn/texture-iron.png.pbr.json',hcBell:'cdn/texture-brass.png.pbr.json',hcWood:'cdn/texture-oak.png.pbr.json'}
function slab(){let c=new OffscreenCanvas(1024,160),p=c.getContext('2d');p.fillStyle='#373633';p.fillRect(0,0,1024,160);p.strokeStyle='#bc9961';p.lineWidth=4;p.strokeRect(13,13,998,134);p.strokeRect(21,21,982,118);p.font='bold 85px serif';p.textAlign='center';p.fillStyle='#ffe2a3';p.fillText('INFIRMARY  •  1874',512,110,916);let k=177;for(let j=0;j<4700;j++){k=k*16807%2147483647;p.fillStyle='#16131344';p.fillRect(k%1024,(k>>11)%160,2,k%7+1)}return c}
export const textures={hcDate:{source:slab()}}
export const shader=scenePaint(surfaces,textures,0,{recolor:Object.keys(surfaces),fragment:`
 let hp=c.local;let hx=abs(hp.x);let streak=sin(hx*54.+hp.y*.35+sin(hx*75.));
 s.color*=mix(.46,1.,smoothstep(.04,.78,hp.y))*(.89+.11*streak)*mix(.65,1.,smoothstep(12.32,12.65,hp.z));
`})
export function mesh(m){build(m,g=>{
const {sin,cos,PI}=Math,S='#baaa91',T='#8d806e',D='#544e46',K='#2d3030',R='#874838',V='#446158',A='#be874e',sides=[-1,1]
const stone=()=>g.surface('hcRock',1.18).roughness(.69).metalness(0),brick=()=>g.surface('hcRed',1.72).roughness(.8).metalness(0),iron=()=>g.surface('hcIron',.64).roughness(.34).metalness(.61),brass=()=>g.surface('hcBell',.5).roughness(.31).metalness(.68)
const b=(x,y,z,w,h,d,c,e=0)=>g.color(c).box([x-w/2,y-h/2,z-d/2],[x+w/2,y+h/2,z+d/2],e)
function cone(x,y,z,r,h,r2,c,n=4){g.save().translate(x,y,z).rotate(0,PI/4,0).color(c).cylinder([0,0,0],[0,h,0],r,r2,n);g.restore()}
function pin(x,y,z,a){g.save().translate(x,y,z).scale(a,a,a);stone();b(0,.06,0,.54,.15,.54,D,.02);b(0,.18,0,.59,.1,.59,S,.017);cone(0,.22,0,.37,.84,.065,T);for(let s of sides)for(let q of sides){g.color(S).tube([[.24*s,.24,.24*q],[.041*s,1.05,.041*q]],.029,5);for(let i=0;i<3;i++){let d=.205-.057*i,h=.4+.23*i;cone(s*d,h,q*d,.077,.143,.01,T)}}cone(0,1.02,0,.105,.076,.115,S,8);cone(0,1.09,0,.115,.27,.003,T,8);g.restore()}
for(let s of sides){
 let x=s*2.34;stone()
 
 b(x,1.71,12.48,.426,3.46,.63,D)
 for(let j=0;j<10;j++)b(x,.173+j*.343,12.58,.437,.337,.494,j<2?D:j%3?T:'#776c5a',.011)
 for(let [y,w,h,d] of [[.146,.52,.299,.63],[.36,.5,.1,.61],[1.24,.478,.087,.57],[2.66,.49,.127,.56],[3.31,.63,.111,.73],[3.48,.709,.22,.76],[3.635,.79,.12,.85]])b(x,y,12.49,w,h,d,y<.35?D:S,.014)
 
 for(let u of [1.287,2.006]){let a=s*u;cone(a,.43,12.556,.082,1.87,.082,D,10);for(let y of [.464,.555,1.243,2.213,2.285])cone(a,y,12.556,y>2?.09:.119,.075,y>2?.122:.09,T,10)}
 b(s*1.66,2.573,12.536,1.05,.09,.36,T,.014)
 b(s*1.66,2.651,12.51,.94,.068,.335,S,.012)
 
 brick();b(x,4.12,12.2,.49,.966,.86,R)
 stone();for(let t of sides)b(x+t*.19,4.13,12.63,.094,.96,.145,T,.009)
 b(x,4.107,12.645,.173,.62,.046,K);cone(x,4.4,12.639,.125,.16,.001,K)
 pin(x,4.55,12.28,1.12)
 
 for(let j=0;j<5;j++){let u=1.985-.287*j,y=4.45+.30*j;brick();b(u*s,(3.84+y)/2,12.235,.29,y-3.84,.425,R);stone();b(u*s,y,12.246,.353,.134,.572,T,.01)}
 g.save().translate(s*1.58,4.31,12.53).rotate(0,0,-s*.596);b(0,0,0,1.92,.188,.18,D,.009);b(0,.089,.026,1.94,.091,.219,S,.011);g.restore()
 
 brick();b(.808*s,5.83,12.129,.427,1.948,1.128,R)
 stone();for(let j=0;j<6;j++)b(.794*s,5.021+.313*j,12.68,.458,.305,.166,j%3?T:D,.009)
 for(let y of [5.52,6.71])b(.814*s,y,12.16,.61,.142,1.382,S,.016)
 cone(.648*s,5.58,12.774,.069,1.067,.069,D,10)
 
 for(let j=0;j<7;j++){let a=.151*(j+.5);g.save().translate(s*(1.54*cos(a)-.745),6.77+1.54*sin(a),12.14).rotate(0,0,s*a);b(0,0,0,.397,.235,1.16,j%2?T:S,.007);b(.172*s,0,.58,.116,.257,.122,D,.006);g.restore()}
 pin(.883*s,6.77,12.24,.635)
}
stone();for(let j=-9;j<=9;j++){let a=j*.107;g.save().translate(1.758*sin(a),1.75+1.758*cos(a),12.559).rotate(0,0,-a);b(0,0,0,.19,.136,.201,D,.006);b(0,.05,.05,.193,.072,.153,S,.009);g.restore()}

b(0,5.153,12.14,1.52,.628,1.13,T,.022);b(0,5.18,12.747,1.884,.398,.129,D,.017);b(0,5.414,12.701,2.032,.094,.332,T,.014)
g.save().surface(null).texture('hcDate').color('#fff').quad([-.895,5.039,12.815,0,1],[.895,5.039,12.815,1,1],[.895,5.319,12.815,1,0],[-.895,5.319,12.815,0,0]);g.restore()
b(0,7.967,12.14,.401,.404,1.16,T,.014);pin(0,8.12,12.18,.93)
iron();b(0,9.671,12.18,.044,.814,.046,K);b(0,9.91,12.18,.475,.046,.049,K)

let z=12.295
g.surface('hcWood',1.1).metalness(0).roughness(.66);b(0,6.984,z,1.426,.213,.27,'#493326',.021)
brass();g.save().translate(0,5.928,z).color('#97704b').lathe([[.413,.071],[.446,.01],[.453,.049],[.384,.128],[.317,.248],[.255,.632],[.239,.715],[.15,.756],[.104,.759],[.107,.835],[.056,.843],[0,.844]],24);g.restore()
for(let [h,r] of [[.076,.426],[.137,.38],[.614,.259],[.672,.25]])g.color(h>.6?V:A).torus([0,5.928+h,z],[0,1,0],r,.015,24)
g.color(K).cylinder([0,5.89,z],[0,6.743,z],.031,.045,8);g.color(D).sphere([0,5.88,z],.089,10)
iron();for(let s of sides){b(.128*s,6.887,z,.058,.441,.321,K,.006);b(.455*s,6.989,z,.094,.247,.294,V);g.color(A).cylinder([.455*s,6.986,z+.14],[.455*s,6.986,z+.175],.039,.039,8)}

stone();for(let j=0;j<20;j++){let a=PI*j/10;g.save().translate(.598*sin(a),4.21+.598*cos(a),12.467).rotate(0,0,-a);b(0,0,0,.177,.127,.294,j%2?T:S,.008);g.restore()}
for(let s of sides){let x=s*2.34;iron();b(x,2.034,12.84,.224,.596,.056,K,.013);brass();for(let y of [1.801,2.267])g.color(A).cylinder([x,y,12.853],[x,y,12.898],.022,.021,8)}

iron();b(2.34,2.14,12.905,.067,.093,.168,V,.007);g.color(K).cylinder([2.34,1.492,12.931],[2.34,2.181,12.931],.018,.018,8);brass();g.color(A).torus([2.34,1.397,12.931],[0,0,1],.106,.019,18)
})}

;$run.rule=2;$module("hospicefront.js",$m,{"game":true});
