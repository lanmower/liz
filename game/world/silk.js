import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./silk.js";$run.rule=3;import {build,material} from "./mesh/mesh.js"
export {attributes} from "./mesh/mesh.js"
export const schema='bool'
export const shader=material({}, {},0)
export function mesh(m){build(m,g=>silkLines(g,null))}
export function silkLines(g,line){
 let seed=474;const rand=()=>(seed=seed*16807%2147483647)/2147483647
 const {sin,cos,PI}=Math,T=2*PI,mid=(a,b,t)=>a.map((x,i)=>x+(b[i]-x)*t)
 
 const kerbs=[[0,-3.6,-8,-2.6,1.1],[-8,-2.6,-15,1.4,1.1],[-15,1.4,-20,7.4,1.1],[-5,8.4,-7.7,3.4,1.325],[-7.7,3.4,-6,-1.6,1.325],[-6,-1.6,0,-3.6,1.325]]
 function bed(x,z){let y=.089;for(let [a,b,c,e,w] of kerbs){let dx=c-a,dz=e-b,u=((x-a)*dx+(z-b)*dz)/(dx*dx+dz*dz);if(u<0||u>1)continue;let d=Math.abs(Math.hypot(x-a-u*dx,z-b-u*dz)-w);y=Math.max(y,.089+.076*Math.exp(-d*d*6))}return y}
 function sag(a,b,t,d){let p=mid(a,b,t);p[1]-=4*t*(1-t)*d;return p}
 function strand(a,b,d,r=.0021,n=4){if(Math.min(a[1],b[1])<.19)n=Math.max(n,Math.ceil(Math.hypot(a[0]-b[0],a[2]-b[2])/.14));let pts=Array.from({length:n+1},(_,i)=>{let p=sag(a,b,i/n,d);if(p[1]<.17)p[1]=Math.max(p[1],bed(p[0],p[2]));return p});let glow=rand()<.3?.47:.69;if(line)for(let k=1;k<pts.length;k++)line(pts[k-1],pts[k],r,glow)
 if(rand()<.19){let p=mid(pts[Math.floor(n/4)],pts[Math.ceil(n/4)],n/4%1);p[1]-=.006;if(g)g.color('#dce7e5').roughness(.12).emissive('#b4d5ef',.21).sphere(p,[.007,.011,.007],5)}}
 
 let lamp=[-4,2.88,-1.6],wall=[-5.55,1,6.4],heel=[-4.65,.03,2.84],hub=[-4.74,1.27,1.85]
 let ends=[]
 for(let [a,b,count,s] of [[lamp,wall,14,.49],[wall,heel,7,.16],[heel,lamp,10,.28]]){
 strand(a,b,s,.005,24);strand(a,b,s+.061,.002,24)
 for(let j=0;j<count;j++){let p=sag(a,b,(j+(j?rand()*.76:0))/count,s);ends.push(p);strand(hub,p,.052,.0029,10)} }
 let N=ends.length
 function spoke(i,r){return sag(hub,ends[i%N],r,.052)}
 for(let j=0;j<20;j++)for(let i=0;i<N;i++){
 let radius=k=>.044+.046*(j+k/N)+.011*sin(k*2*T/N+j*.4)+.006*cos(k*5*T/N+j)
 let p=spoke(i,radius(i)),q=spoke(i+1,radius(i+1));if((i>=10&&i<=13&&j>12)||(i>20&&i<25&&j>8&&j<15)||rand()<.039){if(rand()<.24){let end=mid(p,q,.5);end[1]-=.15*rand();strand(p,end,.023,.0016)}continue}
 let dip=.002+j*.0023*rand();strand(p,q,dip,.001+rand()*.001)
 if(rand()<.075)for(let l=-2;l<=2;l++){let v=sag(p,q,.5+l*.108,dip),r=.008-.0026*Math.abs(l);v[1]-=r*.76;if(g)g.color('#a7bac3').roughness(.07).emissive('#adcfee',.16).sphere(v,[r,r*1.28,r],6)}}
 
 const spokes=Array.from({length:43},(_,i)=>{let u=T*(i+rand()*.62)/43;return [(4.55+.13*sin(7*u))*sin(u),.058+rand()*.045,(4.55+.16*cos(5*u))*cos(u)]}),o=[.19,.1,-.25]
 for(let i=0;i<43;i++){let a=spokes[i],b=spokes[(i+1)%43];strand(o,a,.024,.0037);strand(a,b,.016,.005)
 for(let j=0;j<10;j++){if(rand()<.23)continue;let u=.18+j*.079;strand(sag(o,a,u+.07*rand(),.024),sag(o,b,u+.07*rand(),.024),rand()*.03,.0023,2)}}
 
 for(let [x,z,r] of [[-4.51,-.47,.32],[-3.9,-.69,.23],[-4.31,.22,.38],[-4.93,.11,.24],[-4.7,.78,.26],[-4,.92,.18],[-4.46,1.29,.15],[-4.98,-.41,.12],[-3.75,-.11,.19]]){
 let h=r*(2.32+.72*rand()),lean=r*(rand()-.5)
 function shell(u,v,extra=0){let a=u*T,b=PI*v,y=(1-cos(b))*.5,R=r*sin(b)*(1.25-.66*y+.027*sin(5*a+b*3)+.02*cos(7*a-b))+extra;return [x+lean*y+R*cos(a),.014+h*y,z+R*sin(a)*.95]}
 if(g)g.emissive(null).roughness(.95).color('#877d69').parametric(shell,28,20)
 for(let k=0;k<36;k++){let t=rand(),w=(rand()-.5)*2.4;let line=Array.from({length:29},(_,j)=>shell(t+w*j/28+.03*sin(j*.6+t*T),j/28,.004));let fiber=.002+rand()*.002;if(g)g.color(['#bfb59e','#766956','#dad1bc','#a49982'][k%4]).tube(line,fiber,3)}
 let tip=shell(0,1);for(let i=0;i<4;i++)strand(tip,[-4,1.87+rand()*.6,-1.6],.11+rand()*.18,.002)
 }
}

;$run.rule=2;$module("silk.js",$m,{"game":true});
