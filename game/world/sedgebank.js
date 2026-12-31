import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./sedgebank.js";$run.rule=3;import {material as scenePaint} from "./mesh/mesh.js"
import {build,material} from "./stoneBudget.js"
export {attributes} from "./mesh/mesh.js"
export const schema={batch:"u16"}
export const shader=scenePaint({}, {},0,{fragment:`let root=smoothstep(.012,.119,c.at.y);s.color*=.37+.74*root;s.roughness=.63-.22*root;`})
import {assemble,place} from "./cellKit.js"
export function mesh(m,lod,t){assemble(m,lod,t,t.sedgebank.batch,'sedgebank',draw)}
function draw(m,lod,t){build(m,g=>{place(g,t);
 let seed=5431+t.sedgebank*127;const r=()=> (seed=seed*16807%2147483647)/2147483647,{sin,cos}=Math
 for(let i=0;i<390;i++){
 let x=(r()-.5)*7,z=(r()-.5)*7,X=x+t.at.x,Z=z+t.at.z,a=Math.abs(X)
 let verge=a-2.16-.15*sin(1.34*(Z-3)),fork=Math.abs(Z-18-.32*a)-1.19
 let toll=Math.min(verge,fork,Math.abs(Z-35)-1.32,Math.abs(Math.hypot(a,Z-25)-7.72)-1.36)
 if(Z<12.81||Z>37.5||toll<-.21||a<2.04)continue
 let growth=.53+.29*sin(X*2.4+sin(Z*4))+.18*cos(Z*2.2-X);if(r()>.32+growth)continue
 let n=lod>2?3:7,h=(.064+.224*growth)*(.6+r()*.76)*Math.min(1,.51+toll)
 for(let j=0;j<n;j++){
 let b=r()*6.28,u=cos(b),v=sin(b),w=.006+.011*r(),l=h*(.6+.67*r()),d=l*(.3+r()),p=x+.056*u,q=z+.056*v
 g.color(.28+r()*.27,.045+r()*.049,r()<.19?75:104+r()*39)
 let A=[p-w*v,.002,q+w*u],B=[p+w*v,.002,q-w*u],C=[p+d*u*.31+w*v*.59,l*.66,q+d*v*.31-w*u*.59],D=[p+d*u*.31-w*v*.59,l*.66,q+d*v*.31+w*u*.59];g.quad(A,B,C,D);g.tri(D,C,[p+d*u,l,q+d*v]);
 if(j===0&&r()<.052){g.color('#8e7650').cylinder(A,[p+.045,l*1.64,q],.003,.002,3).cylinder([p+.045,l*1.64,q],[p+.058,l*1.64+.062,q],.008,.003,4)}
 }
 }
 for(let j=0;j<165;j++){
 let x=(r()-.5)*7,z=(r()-.5)*7,X=x+t.at.x,Z=z+t.at.z;if(Z<12.93||Z>27||Math.abs(X)>2.34||r()>.18+.38*Math.abs(X))continue
 let y=Math.abs(Z-18-.32*Math.abs(X))<1.05?.029:.013;let w=.009+.021*r();g.color(.26+r()*.29,.025,65+r()*32).sphere([x,y,z],[w,w*.59,w*1.21],5)
 if(r()<.11){g.save().translate(x,y+.013,z).rotate(0,r()*6.28,0).color(.37+.2*r(),.087,43+40*r());for(let k of [-1,1]){let A=[0,.005,-.076],B=[0,.017,0],C=[0,.009,.091],D=[.035*k,.0,-.02],E=[.039*k,.006,.034];g.tri(A,B,D).tri(B,D,E).tri(B,E,C)}g.restore()}
 }
})}

;$run.rule=2;$module("sedgebank.js",$m,{"game":true});
