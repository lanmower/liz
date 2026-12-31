import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./ablution.js";$run.rule=3;import {build,material} from "./mesh/mesh.js"
export {attributes} from "./mesh/mesh.js"
export const schema='bool'
export const shader=material({},{},0,{fragment:`let q=c.at.xz+c.at.y*vec2f(.57,1.32);s.color*=.84+.19*bellNoise(q*6.)+.09*bellNoise(q*91.);s.roughness+=.073*bellNoise(q*43.);`})
export function mesh(m){build(m,g=>{
const porcelain='#ede7cf',patina='#927042',ink='#18282a',jade='#285551',iron='#39352b',tau=Math.PI*2
function coat(c){return g.color(c).metalness(c===patina?.72:0).roughness(c===porcelain?.17:.31)}
function b(x,y,z,w,h,d,c,r=.01){coat(c).box([x-w/2,y-h/2,z-d/2],[x+w/2,y+h/2,z+d/2],r)}
function pipe(path,r=.024,c=patina){coat(c).tube(path,r,10)}
function oval(x,y,z,w,d,profile,c){g.save().translate(x,y,z).scale(w,1,d);coat(c).lathe(profile,44);g.restore()}
function cross(x,y,z){for(let i of [-1,1]){pipe([[x-.067,y,z+i*.067],[x+.067,y,z-i*.067]],.012);for(let j of [-1,1])coat(porcelain).sphere([x+.067*j,y,z-i*j*.067],.019,8)}coat(patina).sphere([x,y,z],.026,10)}

b(0,.009,0,7.04,.018,7.64,iron,0)
for(let i=-11;i<=11;i++)for(let j=-12;j<=12;j++){
 let edge=Math.max(Math.abs(i)-10,Math.abs(j)-11);let c=edge>0?ink:edge===0?jade:(i+j)%2?'#c2bca8':'#787a6c';
 let x=i*.305,z=j*.305;coat(c).quad([x-.15,.021,z-.15],[x+.15,.021,z-.15],[x+.15,.021,z+.15],[x-.15,.021,z+.15])}
for(let s of [-1,1]){
 for(const [l,r] of s<0?[[-3.48,-.78],[.78,3.48]]:[[-3.48,3.48]]){
 const x=(l+r)/2,w=r-l
 b(x,.49,3.76*s,w,.94,.06,iron);b(x,.974,3.7*s,w,.07,.09,ink);b(x,.93,3.68*s,w,.015,.06,patina)
 if(s<0)b(Math.sign(x)*.794,.495,-3.735,.028,.95,.11,patina,.004)
 }
 for(let i=0;i<6;i++)for(let j=0;j<23;j++){
 let x=(j-11)*.30;if(s<0&&Math.abs(x)<.75)continue
 b(x,.1+i*.155,3.72*s,.296,.152,.039,(i+j)%5?jade:'#376360',.006)}
}

g.save().translate(0,0,.96)
const X=-2.81
for(let i of [-1,1])for(let j of [-1,1]){let x=X+i*.298,z=j*.63;coat(patina).sphere([x,.105,z],[.088,.083,.102],12);pipe([[x,.084,z],[x,.188,z],[x-i*.067,.304,z]],.055);for(let k=-1;k<2;k++)coat(patina).sphere([x+i*.062,.063,z+.045*k],[.053,.042,.032],8)}
oval(X,0,0,.526,1.075,[[0,.19],[.65,.19],[.74,.245],[.8,.32],[.94,.72],[.985,.75],[1,.783],[.99,.805],[.95,.817],[.884,.796],[.85,.713],[.72,.374],[.6,.302],[0,.302]],porcelain)
oval(X,0,.55,1,1,[[0,.303],[.07,.304],[.067,.311],[0,.312]],patina)
for(let i of [-1,1]){let x=X+i*.118;pipe([[x,.02,-1.105],[x,1,-1.105]]);cross(x,1,-1.105);for(let y of [.054,.736,.93])coat(patina).sphere([x,y,-1.105],.042,12)}
pipe([[X-.12,.897,-1.105],[X+.12,.897,-1.105]]);pipe([[X,.897,-1.105],[X,1.09,-1.105],[X,1.119,-1.04],[X,1.119,-.805],[X,1.03,-.745]],.031)
g.restore()

oval(0,0,3.32,1,1,[[0,.02],[.235,.02],[.23,.09],[.146,.18],[.118,.616],[.243,.802]],porcelain)
oval(0,0,3.32,.536,.347,[[0,.68],[.63,.7],[1,.864],[1,.927],[.72,.938],[.62,.813],[0,.778]],porcelain)
for(let i of [-1,1]){pipe([[i*.177,.91,3.55],[i*.177,1.06,3.55]]);cross(i*.177,1.06,3.55)}pipe([[0,.9,3.594],[0,1.137,3.594],[0,1.15,3.36],[0,1.085,3.34]])
g.save().translate(0,1.927,3.728).scale(.544,.671,1);g.color('#566570').metalness(.88).roughness(.147).sphere([0,0,0],[1,1,.03],36);for(let i of [.95,1.078])coat(patina).torus([0,0,-.023],[0,0,1],i,.046,40);g.restore()

b(-2.6,2.13,-3.48,.64,.45,.34,porcelain,.058);b(-2.6,2.383,-3.48,.686,.066,.388,ink);pipe([[-2.6,2,-3.49],[-2.6,.33,-3.49],[-2.6,.33,-3.16]],.047);pipe([[-2.37,2.23,-3.31],[-2.16,2.23,-3.31],[-2.16,1.27,-3.31]],.008);coat(porcelain).sphere([-2.16,1.25,-3.31],[.034,.083,.034],10)
oval(-2.6,0,-3.17,.253,.348,[[0,.02],[.67,.02],[.52,.18],[.94,.323],[1,.424],[.74,.424],[0,.216]],porcelain);oval(-2.6,0,-3.17,.267,.36,[[.71,.42],[1,.42],[1,.463],[.7,.463],[.71,.42]],'#4c2d1c')
})}

;$run.rule=2;$module("ablution.js",$m,{"game":true});
