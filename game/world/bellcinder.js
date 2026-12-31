import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./bellcinder.js";$run.rule=3;import {build,material} from "./mesh/mesh.js"
export {attributes} from "./mesh/mesh.js"
export const schema='bool'


export const shader=material({}, {}, 0,{fragment:`
 let q=c.local;
 let uv=vec2f(q.z+.29*q.x,q.y-.91*q.x);
 let grain=bellNoise(uv*259.);
 let grit=bellNoise(uv*88.);
 let fleck=grain*.56+grit*.44;
 let p=uv+vec2f(.014*grit+.005*grain,.017*bellNoise(uv*52.));
 let hot=bellNoise(p*vec2f(6.,11.));
 let seam=abs(bellNoise(p*vec2f(22.,32.))-.48);
 let vein=abs(bellNoise(p*vec2f(61.,42.)+17.)-.5);
 let ash=smoothstep(.56,.83,fleck+.14*max(c.normal.y,0.));
 let fissure=(1.-smoothstep(.009,.068,seam))+.4*(1.-smoothstep(.0,.035,vein));
 let breath=1.+.089*sin(camera.time*1.78+hot*3.)+.058*sin(camera.time*3.6+q.z*13.);
 let fuel=s.color.r*breath*(.11+1.4*hot*hot)*(1.-ash*.87);
 let fire=fuel*(.021+.135*(1.-smoothstep(.0,.19,seam))+fissure*fissure*2.7);
 s.emissive=vec3f(2.8,.102+.49*min(fire,1.7),.014*fire)*fire;
 s.color=vec3f(.006+.016*fleck+.087*ash)*vec3f(1.,.88,.8);
 s.roughness=.96;
`})
export function mesh(m){build(m,g=>{
 let seed=270,r=()=> (seed=seed*16807%2147483647)/2147483647
 function chunk(x,y,z,w,h,d,coal){
  let pts=[]
  for(let i=0;i<13;i++){
   let a=i*2.4,t=(i-6)/6,b=Math.sqrt(1-t*t)*(.76+.51*r())
   pts.push([x+w*b*Math.cos(a),y+h*t,z+d*b*Math.sin(a)])
  }
  g.flat().color(coal).hull(pts)
 }
 for(let i=0;i<3;i++)for(let j=-6;j<=6;j++){
  let z=.076*j+.022*r(),y=.32-.043*Math.abs(z)+.075*r()
  chunk(.302+i*.092+.019*r(),y,z,.11,.068+r()*.057,.072+.032*r(),r()<.24?'#524941':'#f4bbb1')
  if(i<2)chunk(.512,.164+i*.073,z,.053,.091,.083,'#ffc1b0')
 }
 for(let i=0;i<88;i++){
  let d=.003+.022*r()**2
  chunk(.58+.17*r(),.079,.984*(r()-.5),d,.72*d,d*1.23,r()<.13?'#eebdae':'#252220')
 }
})}

;$run.rule=2;$module("bellcinder.js",$m,{"game":true});
