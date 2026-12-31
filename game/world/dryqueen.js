import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./dryqueen.js";$run.rule=3;import {material as scenePaint} from "./mesh/mesh.js"
import {build,material} from "./stoneBudget.js"
export {attributes} from "./mesh/mesh.js"
export const schema='bool'
export const surfaces={queen:'cdn/texture-iron.png.pbr.json',teak:'cdn/texture-oak.png.pbr.json'}
const name=new OffscreenCanvas(1024,128),ctx=name.getContext('2d')
ctx.fillStyle='#182320';ctx.fillRect(0,0,1024,128);ctx.fillStyle='#f7ce83';ctx.font='bold 98px serif';ctx.textAlign='center';ctx.fillText('DRYWATER  QUEEN',512,98,994)
export const textures={queenName:{source:name}}
export const shader=scenePaint(surfaces,textures,0,{recolor:Object.keys(surfaces),fragment:`
let q=vec2f(c.at.x+c.at.z,c.at.y);let rust=smoothstep(.64,.81,bellNoise(q*vec2f(14.,1.4))*.6+bellNoise(q*53.)*.4);
s.color=mix(s.color,vec3f(.096,.031,.013),rust*.75)*(.48+.52*smoothstep(.2,2.,q.y));`})
export function mesh(m){build(m,g=>{
const K='#202328',G='#244340',A='#ce974b',R='#7d3027',E='#c4b394',fine=m.lod<=2
function p(c,l=0){g.surface(c===E?'teak':'queen',1.8).color(c).roughness(.46).metalness(c===A?.64:.18).emissive('#ff922f',l)}
function b(c,x,y,z,w,h,d,l=0){p(c,l);g.box([x-w/2,y-h/2,z-d/2],[x+w/2,y+h/2,z+d/2],fine&&h>.23&&d>.2&&w>.2?.035:0)}
function rod(c,a,d,r,t=r,n=7,l=0){p(c,l);g.cylinder(a,d,r,t,n)}
const S=[-26.5,-25,-23,-20,-16,-11,-5,1,7,13,18,22,24,25.5,26.5],W=[.08,1.36,2.73,4.22,5.41,6,6,6,6,6,5.87,5.33,4.53,3.2,.1]
for(let s of [-1,1]){
function H(i,y,r=0){return [s*(W[i]*(.77+.046*Math.min(5,y))+r),y+Math.max(0,-S[i]-13)**2*.005,S[i]]}
for(let i=1;i<S.length;i++){
let a=-1
for(let [y,c] of [[1.54,R],[1.75,K],[1.83,A],[3.92,G],[4.14,K],[4.21,A],[4.87,G],[5,E]]){p(c);g.quad(H(i-1,a),H(i,a),H(i,y),H(i-1,y));a=y}
p(K);g.quad(H(i,5),H(i-1,5),[0,H(i-1,5)[1],S[i-1]],[0,H(i,5)[1],S[i]])
for(let y of [1.56,4,5,5.54,6])rod(y===6?A:K,H(i-1,y),H(i,y),y<5?.09:.052)
for(let j=0;j<3;j++){
let at=(y,r=0,u=j/3)=>H(i-1,y,r).map((v,k)=>v+(H(i,y,r)[k]-v)*u)
rod(K,at(5),at(6),.038)
if(fine)for(let y=1.98;y<4;y+=.25){p(A);g.sphere(at(y,.016,0),.046,5)}
if(j===0||S[i]-S[i-1]<2.9&&j===1)continue
let v=at(2.89);g.save();g.translate(...v);g.rotate(0,-Math.atan2(s*.9*(W[i]-W[i-1]),S[i]-S[i-1]),0)
rod(K,[-.14,0,0],[.14,0,0],.39,.39,16);rod(A,[0,0,0],[s*.19,0,0],.35,.32,16);rod(K,[0,0,0],[s*.2,0,0],.253,.253,16,i%4===j?.015:.75);g.restore()
}}

for(let x of [6.55,10])for(let r of [1,3.63,4.18]){p(r===4.18?R:A);g.torus([x*s,4,2],[1,0,0],r,.12,38)}
rod(K,[5*s,4,2],[10.36*s,4,2],.65,.44,16)
for(let j=0;j<18;j++){
g.save();g.translate(8.3*s,4,2);g.rotate(j*Math.PI/9,0,0)
for(let x of [-1.72,1.72])b(R,x,2.18,0,.17,4,.18)
if(j!==12)b(E,0,4,0,3.1,.75,.16);g.restore()}

let x=s*3
for(let [y,t,r,d,c] of [[8,10,1.47,1.15,K],[10,17,1.12,1,R],[15,15.85,1.11,1.11,E],[16,18,1.06,1.27,K]])rod(c,[x,y,0],[x,t,0],r,d,24)
for(let y of [10,11,13,15,15.86,16.5,17.8])rod(A,[x,y,0],[x,y+.12,0],y>16?1.32:1.18,undefined,24)
for(let z of [-13,14])rod(K,[x,16,0],[5*s,8,z],.041)
for(let z of [-17,19])rod(K,[0,15,z],[s*5,5,z*.76],.045)
}
for(let z of [-17,19]){
rod(E,[0,5,z],[0,16,z],.21,.08);rod(K,[-3,13,z],[3,13,z],.09);rod(A,[0,16,z],[0,16.38,z],.16,.16,8,4)
rod(K,[0,15,z],[0,6,Math.sign(z)*26],.054);rod(K,[0,15,z],[0,12,0],.036)}
for(let [y,z,w,d] of [[5,1,8,32],[8,-10,6,7]]){
b(G,0,y+1.5,z,w,3,d);b(K,0,y+3,z,w+2,.31,d+1);b(A,0,y+3.15,z,w+2.1,.081,d+1.1)
for(let s of [-1,1]){
for(let i=-d/2+1;i<d/2;i+=2){let Z=z+i
b(E,s*(w/2),y+1.56,Z,.22,2,1.52);b(K,s*(w/2+.12),y+1.56,Z,.04,1.68,1.21,i%6===0?.04:.46);b(G,s*(w/2+.16),y+1.56,Z,.08,1.76,.08)
rod(E,[s*(w/2+.86),y,Z],[s*(w/2+.86),y+3,Z],.086);for(let k of [-1,1])rod(A,[s*(w/2+.86),y+2,Z],[s*(w/2+.86),y+3,Z+k*.87],.058)}
for(let i=-w/2+.75;i<w/2;i+=1.5){b(E,i,y+1.6,z+s*d/2,1.42,1.94,.24);b(K,i,y+1.6,z+s*(d/2+.14),1.16,1.67,.08,.65);b(G,i,y+1.96,z+s*(d/2+.2),1.25,.1,.08)}
}}

g.save();g.translate(0,3.66,0)
b(G,0,6.15,-21,7.78,1.19,.32)
for(let y of [5.58,6.72])b(A,0,y,-21,7.88,.095,.39)
g.surface(null).color('#fff').texture('queenName').emissive('#ffba54',.28);g.quad([3.8,6.62,-21.175,0,0],[-3.8,6.62,-21.175,1,0],[-3.8,5.68,-21.175,1,1],[3.8,5.68,-21.175,0,1]);g.texture(null)
for(let x of [-3.55,3.55]){rod(K,[x,1.2,-21],[x,7.66,-21],.11);rod(A,[x,6.96,-21],[x,7.55,-21],.27,.3,8,6);rod(K,[x,7.55,-21],[x,7.95,-21],.43,.05)}
g.restore()
})}

;$run.rule=2;$module("dryqueen.js",$m,{"game":true});
