import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./glassmere.js";$run.rule=3;
import {build,material} from "./stoneBudget.js"
import {surfaces as kit} from "./bellart.js"
export {attributes} from "./mesh/mesh.js"
export const schema='u8'
export const surfaces={bs:kit.bs,bi:kit.bi,bb:kit.bb}
import {material as scenePaint} from "./mesh/mesh.js"
export const shader=scenePaint(surfaces,{},0,{recolor:Object.keys(surfaces),fragment:`
 let q=vec2f(c.at.x+c.at.z,c.at.y+c.at.z*.14);
 let rust=bellNoise(q*vec2f(12.,1.8));
 let speck=bellNoise(q*72.);
 if(s.roughness<.15){
  let rim=1.-abs(dot(normalize(camera.at-c.at),c.normal));
  s.emissive+=vec3f(.046,.108,.115)*(.19+rim*rim*.81)*(.39+.61*rust);
  s.roughness+=speck*.15;
 }else{
  s.color=mix(s.color,vec3f(.115,.049,.02),smoothstep(.78,1.2,rust+.37*speck)*.72)*(.54+.46*smoothstep(.02,.78,c.at.y));
 }`})
export function mesh(m,lod,t){build(m,g=>{
 let seed=742+t.glassmere,rand=()=>((seed=Math.imul(seed,1664525)+1013904223|0)>>>0)/4294967296
 const I='#39544e',B='#bf9158',S='#988974',both=[-1,1],pi=Math.PI,near=lod<=2
 function p(c,s='bi',r=.43){g.surface(s,1.8);g.color(c);g.roughness(r);g.metalness(s==='bi'?.46:0);g.emissive(null)}
 function box(x,y,z,w,h,d){g.box([x-w/2,y-h/2,z-d/2],[x+w/2,y+h/2,z+d/2])}
 function post(x,y,z,h,r,u=r){g.cylinder([x,y,z],[x,y+h,z],r,u,near?10:6)}
 function pane(a,b,c,d){p(rand()<.5?'#47646b':'#30434c',null,.08);if(rand()<.61)g.quad(a,b,c,d);else if(rand()<.6)g.tri(a,b,d.map((v,i)=>v*.6+c[i]*.4))}
 if(t.glassmere<=1){
 
 const arc=(x,i,r=8)=>[x,5+r*Math.sin(i*pi/16),r*Math.cos(i*pi/16)]
 for(let j=0;j<=8;j++){
 let x=j*1.25-5
 p(I);g.tube(Array.from({length:17},(_,i)=>arc(x,i)),j%4?.042:.128,5)
 for(let i=0;i<16;i++){
 if(!j){p(I);box(0,arc(0,i)[1],arc(0,i)[2],10,.07,.07)}
 if(j<8)pane(arc(x,i),arc(x+1.25,i),arc(x+1.25,i+1),arc(x,i+1))
 }
 if(j===4){p(I);g.tube(Array.from({length:17},(_,i)=>arc(x,i,7.33)),.08,5)
 for(let i=0;i<16;i++)g.cylinder(arc(x,i,7.33),arc(x,i+1),.044,.044,4)}
 }
 p(I);box(0,13,0,10,.36,.51);post(0,13,0,1.85,.18,.01);p(B);post(0,13.4,0,.16,.24)
 for(let s of both){let z=s*8
 p(I);box(0,5,z,10,.33,.44);post(0,0,z,5,.19,.13);p(S,'bs');box(0,.56,z,.82,1.16,.82)
 for(let y of [1.15,1.37,4.52,4.78]){p(B);post(0,y,z,.12,y>4?.29:.25)}
 p(I);for(let h of both){g.tube([[0,3,z],[h*.51,3.89,z],[h*1.4,4.55,z],[h*2.56,4.96,z]],.09,5);g.torus([h*.63,4.46,z],[0,0,1],.39,.054,12)}
 if(!t.glassmere){p('#884d3d','bb');box(0,.51,z,10,1.09,.44);p(S,'bs');box(0,1.07,z,10,.15,.58)
 for(let j=0;j<8;j++){let x=j*1.25-5;p(I);box(x,3,z,.08,4,.1)
 for(let y of [1,2,3,4]){if(!j){p(I);box(0,y,z,10,.066,.09)}pane([x,y,z],[x+1.25,y,z],[x+1.25,y+1,z],[x,y+1,z])}}
 }
 for(let j=0;j<13;j++){let x=rand()*8-4,w=rand()*4+2.8,a=5+Math.sqrt(64-w*w),d=rand()*4+1.2
 p(j%2?'#61452a':'#52602d',null);if(near||j<5)g.tube([[x,a+.42,s*w],[x+.23,a-.9,s*w],[x-.18,a-d*.74,s*w+.14],[x,a-d,s*w]],[.085,.056,.037,.008],4)}
 }
 }else{
 
 p('#7f4736','bb');box(0,.25,0,7,.54,3);p(S,'bs');for(let s of both){box(0,.59,s*1.43,7.21,.23,.32);box(3.42*s,.59,0,.34,.23,2.54)}
 p('#192e27',null,.06);box(0,.55,0,6.6,.08,2.6)
 for(let j=0;j<14;j++){p(j%2?'#67773d':'#455831',null);post(rand()*6-3,.59,rand()*2-1,.022,rand()*.15+.11)}
 for(let k of [-1,1]){g.save();g.translate(k*1.88,.55,0);g.rotate(0,k,0);let H=k===1?3:1.9
 p('#96a051',null);post(0,0,0,H,.131,.063)
 for(let i=0;i<15;i++){g.rotate(0,2.4,0);let a=.82+rand()*.95,h=.62+rand()*H*.76
 p(['#335838','#658443','#71842e'][i%3],null,.33)
 if(near||i<8)g.parametric((u,v)=>[a*u,h*Math.sin(u*2.35)-.26*u-(v===.5?0:.19)*Math.sin(pi*u),Math.sin(pi*u)*.84*(v-.5)],near?8:4,2)}
 p('#d99c48',null);g.emissive('#ffa341',.38);post(0,H-.55,0,1.31,.16,.01)
 p('#94283a',null,.32);g.parametric((u,v)=>{let r=.105+.54*v*v+.04*Math.sin(u*pi*26)*v;return [Math.cos(u*2*pi)*r,H-1+v*1.19+.27*v*Math.sin(u*6.28),Math.sin(u*pi*2)*r]},near?32:14,5);g.restore()}
 p(I);post(0,.54,0,1.31,.089);post(0,1.75,0,.17,.12,.29);p(B);g.emissive('#ff9d49',5);post(0,1.92,0,.46,.212);p(I);post(0,2.38,0,.31,.31,.042)
 for(let s of both)for(let h of both)post(.154*s,1.9,.154*h,.49,.018)
 }
})}

;$run.rule=2;$module("glassmere.js",$m,{"game":true});
