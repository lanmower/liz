import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./flags.js";$run.rule=3;import {build} from "./mesh/mesh.js"
import {material} from "./relief.js"
export {attributes} from "./mesh/mesh.js"
export const schema='bool'
export const surfaces={flagsRock:'cdn/texture-stone.png.pbr.json'}
export const shader=material(surfaces,{},0,{recolor:['flagsRock'],normalScale:.92,fragment:`
 let p=c.at;let q=p.xz;let eye=normalize(camera.at-p);
 let grit=bellNoise(q*64.);let strata=bellNoise(q*vec2f(4.,12.)+grit*.41);
 let film=smoothstep(.62,.86,bellNoise(q*1.38)+.34*strata+.09*grit);
 let lip=smoothstep(.71,.98,c.normal.y);
 s.color*=mix(.34,1.,lip)*(.76+.19*grit+.26*strata)*(1.-.36*film);
 let flake=bellNoise(q*vec2f(17.,26.)+strata*2.);
 let seam=abs(bellNoise(q*2.86+strata*.14+flake*.036)-.53);
 let vein=(1.-smoothstep(.003,.021,seam))*smoothstep(.42,.61,strata);
 let pits=smoothstep(.71,.91,grit+.21*flake);
 let grain=(.48+.85*flake+.39*strata)*(1.-.54*pits-.71*vein);
 s.color*=grain*mix(vec3f(.86,.94,1.),vec3f(1.31,1.12,.85),smoothstep(.35,.82,strata));
 s.emissive+=lip*grain*(vec3f(.006,.008,.009)+film*vec3f(.009,.015,.025)*(.36+.64*flake));
 s.roughness=mix(.62,.13,film)+.06*grit;
 s.normal=normalize(mix(s.normal,c.normal,.36+.55*film));
 let reflected=reflect(-eye,normalize(mix(c.normal,s.normal,.32)));
 if(reflected.y>.018&&lip>.6){
  let hit=q+reflected.xz*(2.32/reflected.y);
  let lamps=vec2f(abs(hit.x)-2.35,hit.y-26.25);
  let spill=exp(-dot(lamps*vec2f(1.9,.44),lamps*vec2f(1.9,.44)));
  let grazing=pow(1.-max(0.,eye.y),3.);
  s.emissive+=(vec3f(.042,.061,.095)*grazing+vec3f(.29,.127,.028)*spill)*(.06+.74*film)*(.47+grit);
 }
`})
export function mesh(m){build(m,g=>{
 let seed=407,r=()=> (seed=seed*16807%2147483647)/2147483647
 function pave(x,z,X,Z,width,main=false){let l=Math.hypot(X-x,Z-z),count=Math.round(l/.59),row=l/count;g.save().translate(x,0,z).rotate(0,Math.atan2(X-x,Z-z),0)
 for(let j=0;j<count;j++){
 let edge=-width/2,k=0;while(edge<width/2-.01){let w=k++===0&&j%2?.45+r()*.14:.72+r()*.44;if(width/2-edge-w<.44)w=width/2-edge;
 let cx=edge+w/2,cz=(j+.5)*row,wx=x+cx*(Z-z)/l+cz*(X-x)/l,wz=z-cx*(X-x)/l+cz*(Z-z)/l;edge+=w;
 if(!main&&Math.abs(wx)<2.13&&wz<39)continue
 let top=(main?.078:.057)+r()*.009;
 g.save().translate(cx,0,cz).rotate((r()-.5)*.01,(r()-.5)*.013,(r()-.5)*.008).surface('flagsRock',1.12+.66*r()).roughness(.44).color(['#504f50','#525556','#494d51','#555653','#484848','#5c5a57'][Math.floor(6*r())]);
 let bevel=.009+.01*r(),a=w*.5-.005,b=row*.5-.005
 
 let stoneSeed=Math.floor(seed),chip=()=>.005+.074*((stoneSeed=stoneSeed*16807%2147483647)/2147483647)**3
 let ring=[]
 for(let [sx,sz] of [[1,1],[-1,1],[-1,-1],[1,-1]]){
  let d=chip(),e=chip()
  let pt=[sx*a,sz*(b-e)],qt=[sx*(a-d),sz*b]
  if(sx*sz<0)ring.push(qt,pt);else ring.push(pt,qt)
 }
 let edgeP=ring.map(([x,z])=>[x,top-bevel-chip()*.18,z]),cap=ring.map(([x,z])=>[x-Math.sign(x)*(bevel*.42+chip()*.28),top,z-Math.sign(z)*(bevel*.42+chip()*.28)])
 for(let i=0;i<8;i++){let j=(i+1)%8,A=edgeP[i],B=edgeP[j];g.quad([A[0],.002,A[2]],A,B,[B[0],.002,B[2]]);g.quad(A,cap[i],cap[j],B);g.tri([0,top+.001,0],cap[j],cap[i])}
 g.restore()
 }}g.restore()}
 pave(0,12.68,0,38.97,4.16,true)
 for(let pts of [[[0,18],[-8,19],[-15,23],[-20,29],[-20,36]],[[-20,32],[-15,35],[0,35],[14,35],[18,37],[23,33],[22,27],[16,24],[9,20],[0,18]],[[0,32],[-5,30],[-7.7,25],[-6,20],[0,18]],[[0,32],[5,30],[8,25],[7,21],[0,18]],[[-20,31],[-25,35],[-26,47],[-21,58],[-12,60],[-10,66],[8,66],[10,60],[17,58],[23,49],[24,39],[23,33]]])for(let i=1;i<pts.length;i++)pave(...pts[i-1],...pts[i],pts.length===5&&pts[0][1]===32?2.46:pts.length>10?1.56:2.02)
})}

;$run.rule=2;$module("flags.js",$m,{"game":true});
