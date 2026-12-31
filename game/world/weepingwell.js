import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./weepingwell.js";$run.rule=3;import {material as scenePaint} from "./mesh/mesh.js"

import {build,material} from "./mesh/mesh.js"
export {attributes} from "./mesh/mesh.js"
export const schema='bool'
export const surfaces={wellLime:'cdn/texture-stone.png.pbr.json'}
export const shader=scenePaint(surfaces,{},0,{recolor:['wellLime'],fragment:`
 let p=c.local; let r=length(p.xz);
 if(abs(p.y-.594)<.001 && c.normal.y>.95){
   let t=camera.time;
   let q=p.xz*2.47;
   let k=floor(q);
   let seed=fract(52.982*fract(dot(k,vec2f(.06711,.005837))));
   let f=fract(q)-vec2f(.43+seed*.14,.43+fract(seed*17.)*.14);
   let d=length(f);
   let age=fract(t*1.19+seed*8.);
   let u=d-.42*age;
   let ring=sin(u*101.)*(1.-smoothstep(.02,.103,abs(u)))*(1.-smoothstep(.13,.4,d))*smoothstep(.0,.11,age)*(1.-age);
   let wind=vec2f(sin(p.z*53.+t*3.+sin(p.x*23.)),cos(p.x*44.-t*1.6+sin(p.z*19.)));
   s.normal=normalize(vec3f(0.,1.,0.)+vec3f(.245*ring*f/max(.012,d)+.022*wind,0.).xzy);
   let fres=1.-abs(dot(normalize(camera.at-c.at),s.normal));
   let F=.105+.68*fres*fres*fres*fres;
   s.roughness=.12;s.color=vec3f(.006,.013,.012);
   s.emissive+=reflection(c.at,s.normal,.11)*F*smoothstep(.64,.81,r)*(1.-smoothstep(1.56,1.7,r));
 }else{
   let scale=bellNoise(p.xz*3.69+vec2f(p.y*1.3,p.y*2.61));
   s.color*=mix(vec3f(.41,.445,.43),vec3f(.77,.77,.73),smoothstep(.28,.77,scale));
   let run=bellNoise(p.xz*19.+p.y*.58);
   let rot=bellNoise(p.xz*4.+vec2f(p.y*.9,p.y*.4));
   let patina=smoothstep(.46,.72,rot*.72+.28*run+.23*(1.-smoothstep(.6,1.1,p.y)));
   s.color*=mix(vec3f(.73+.26*run),vec3f(.24,.32,.23),patina);
   s.roughness=.49-.19*max(0.,c.normal.y)-.14*run;
 }
`})
export function mesh(m){build(m,g=>{
 const {sin,cos,PI}=Math
 const lime=(c='#a19b88')=>g.surface('wellLime',1.38).roughness(.5).color(c)
 const ring=(y,r,h,n=32)=>g.lathe([[r-h,y-h],[r,y-h*.42],[r,y+h*.4],[r-h,y+h]],n)
 const repeat=(n,fn,phase=0)=>{for(let i=0;i<n;i++){g.save();g.rotate(0,i*2*PI/n+phase,0);fn(i);g.restore()}}
 
 repeat(24,i=>{
   lime(['#857f6d','#767263','#8c8979','#938e7e','#737367'][i%5]);
   const profile=[[1.645,.66],[1.61,.7],[1.636,.746],[1.685,.757],[1.94,.757],[1.992,.728],[1.992,.682],[1.97,.65],[1.925,.65]]
   function section(a){return profile.map(([r,y])=>[sin(a)*r,y+(i%3)*.002,cos(a)*r])}
   let l=section(-.1301),b=section(0),h=section(.1301)
   for(let j=1;j<profile.length;j++){
     g.quad(l[j-1],l[j],b[j],b[j-1]);g.quad(b[j-1],b[j],h[j],h[j-1]);
     if(j>1){g.tri(l[0],l[j],l[j-1]);g.tri(h[0],h[j-1],h[j])}
   }
 })
 lime('#57594d');ring(.53,1.898,.039);ring(.234,1.894,.045)
 g.save();g.surface(null).color('#091610');for(let i=0;i<48;i++){
   let pt=j=>[1.684*sin(j*PI/24),.594,1.684*cos(j*PI/24)]
   g.tri([0,.594,0],pt(i),pt(i+1))
 }g.restore()
 
 for(let [y,w] of [[1.74,1],[2.57,.57]]){
   g.save();g.translate(0,y,0);g.scale(w,w,w);lime('#84826e');
   g.lathe([[.82,-.19],[.92,-.15],[.94,-.1],[.99,-.08],[1,-.034],[.978,.034],[.917,.048],[.88,.036],[.864,-.004]],32)
   repeat(16,i=>{lime(i%3?'#9e9681':'#8c876f');g.tube([[0,-.405,.233],[0,-.351,.445],[0,-.265,.71],[0,-.163,.854],[0,-.112,.87]],[.035,.074,.117,.097,.075],7)})
   g.restore()
 }
 lime();ring(.7,.702,.052);ring(.86,.41,.056);ring(1.28,.31,.056);ring(1.82,.265,.044);ring(2.25,.2,.04)
 const span=.797
 repeat(4,i=>{
   
   g.save();g.translate(span,0,span);lime('#777363')
   g.lathe([[.254,.28],[.254,.736],[.227,.78],[.203,.79],[.188,.99],[.17,1.065],[.13,1.1],[.124,2.35],[.174,2.378],[.19,2.52],[.238,2.55],[.24,2.626],[0,2.626]],8)
   lime();ring(.8,.244,.04,8);ring(1.08,.196,.048,8);ring(2.34,.179,.035,8)
   repeat(4,()=>{g.cylinder([0,1.053,.127],[0,2.38,.127],.043,.049,7);g.sphere([0,2.49,.185],[.07,.096,.065],7)})
   lime('#96917e');g.lathe([[.16,2.6],[.149,2.96],[.187,3.014],[.181,3.08],[.146,3.102],[.045,i===2?3.35:3.685],[0,i===2?3.35:3.71]],8)
   if(i!==2){ring(3.625,.088,.039,8);g.sphere([0,3.74,0],[.061,.14,.061],8)}
   g.restore()
   for(let sign of [-1,1]){
     const rib=(z,R)=>g.tube([[span*sign,2.6,z],[.765*sign,2.79,z],[.68*sign,3.03,z],[.533*sign,3.278,z],[.33*sign,3.501,z],[0,3.767,z]],R,8)
     lime('#777266');rib(span,.136);lime();rib(span+.115,.047);rib(span+.088,.076)
     if(sign===1)lime('#726f60').tube([[sign*span,2.58,span],[sign*.655,3.144,.655],[sign*.422,3.697,.422],[sign*.174,4.015,.174],[0,4.148,0]],.096,8)
   }
   
   lime();g.torus([0,4.035,span],[0,0,1],.156,.049,16)
   g.tube([[-.604,3.408,span],[0,4.43,span],[.604,3.408,span]],.073,8)
   g.tube([[0,4.43,span],[0,4.555,.51],[0,4.64,.16]],.095,8)
   g.sphere([0,3.762,span],[.127,.161,.119],8)
   g.tube([[0,3.76,span],[0,3.882,.47],[0,4.185,0]],.093,8)
   g.tube([[0,4.198,span],[0,4.399,span],[0,4.655,span]],[.057,.085,.003],7)
 },.22)
 lime('#918e7d');g.lathe([[0,3.85],[.1,4.016],[.196,4.12],[.21,4.564],[.264,4.603],[.241,4.737],[.165,4.779],[.087,5.09],[.106,5.161],[0,5.245]],12)
 g.rotate(0,-1.35,0);g.box([-.051,5.14,-.051],[.051,5.74,.051],.011);g.box([-.218,5.469,-.046],[.218,5.567,.046],.011)
})}

;$run.rule=2;$module("weepingwell.js",$m,{"game":true});
