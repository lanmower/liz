import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./coachway.js";$run.rule=3;
import {build,material} from "./mesh/mesh.js"
export {attributes} from "./mesh/mesh.js"
export const schema='bool', bounds=[114,7,87]
export const surfaces={coachChip:'cdn/texture-weathered-dark-asphalt-fine-exposed-aggregate-hairline-cracks.png.pbr.json'}
export const shader=material(surfaces,{},0,{recolor:['coachChip'],fragment:`
 if(raw_!=0){
 let uv=c.at.xz;
 let d=9.5-uv.y;
 var t=clamp(d,0.,11.);
 for(var i=0;i<3;i++){t=clamp(t-(.116*t*(.058*t*t-uv.x)+t-d)/(1.+.013456*t*t),0.,11.);}
 let X=uv.x-7.018;
 var b=max(0.,X);
 for(var i=0;i<3;i++){let m=.785-.038*b+.0012*b*b;b=max(0.,b-(b-X+m*(uv.y+1.5+.785*b-.019*b*b+.0004*b*b*b))/(1.+m*m));}
 let lateral=select(length(vec2f(.058*t*t-uv.x,t-d)),length(vec2f(X-b,uv.y+1.5+.785*b-.019*b*b+.0004*b*b*b)),1.276*X>uv.y+1.5);
 let wide=bellNoise(uv*.86);let fine=bellNoise(uv*6.7);let grit=bellNoise(uv*61.);
 let lip=lateral+.23*(wide-.5)+.103*(fine-.5)+.071*(grit-.5);
 let shoulder=smoothstep(1.81,1.88,lip);
 // Scattered loose chips, then the full apron well before the gate at z=5.2.
 let apron=uv.y+.28*(4.-uv.x)+.81*(wide-.5)+.45*(fine-.5);
 let chips=smoothstep(-2.6,.62,apron)*smoothstep(.62,.83,grit);
 let beach=max(chips,smoothstep(-1.12,.96,apron+.67*(grit-.5)));
 let rut=1.-smoothstep(.04,.38,abs(lateral-.81+.12*(wide-.5)));
 let pool=smoothstep(.57,.682,.55*wide+.24*fine+.044+.14*rut+.065*bellNoise(uv*.35));
 let wet=(.18+.25*wide+.12*rut+.45*pool)*(1.-.77*shoulder);
 let crack=abs(bellNoise(uv*1.9+wide+.122*fine+.034*grit)-.51);
 let seam=(1.-smoothstep(.003,.021,crack))*smoothstep(.36,.68,wide+.12*lateral);
 let tar=(vec3f(.011,.014,.017)+min(s.color,vec3f(.35))*.087)*(.37+.93*grit+.26*fine)*(1.-.56*seam-.2*rut-.29*pool);
 s.color=mix(tar,vec3f(.103,.069,.039)*(.42+grit*.83+fine*.36),max(beach,shoulder));
 s.color*=1.-beach*(.26*rut+.23*pool);
 let shoulderMud=smoothstep(1.25,2.28,lip+.37*wide);
 s.color*=mix(vec3f(.71,.78,.88),vec3f(.37,.28,.23),shoulderMud);
 s.color*=1.-.46*rut*(1.-pool);
 s.emissive+=vec3f(.033,.062,.094)*pool*(.2+.8*rut)*(.5+fine);
 s.roughness=mix(.74,.119,wet*(1.-.42*beach*(1.-pool)));s.normal=normalize(mix(s.normal,vec3f(0.,1.,0.),.33+.54*wet));
 let eyeRoad=normalize(camera.at-c.at);let glancing=pow(1.-abs(eyeRoad.y),3.);
 let ray=reflect(-eyeRoad,s.normal);let canopy=smoothstep(.31,.76,bellNoise((uv+ray.xz*3./max(.23,ray.y))*.75));
 s.emissive+=vec3f(.074,.122,.184)*wet*(.14+glancing)*(.15+canopy)*(.42+pool);
 }
`})
export function lane(t){if(t<=11)return [.058*t*t,9.5-t,1.276*t/11];let x=t-11;return [7.018+x,-1.5-.785*x+.019*x*x-.0004*x*x*x,1/(.785-.038*x+.0012*x*x)]}
export function mesh(m){build(m,g=>{
 let seed=931,r=()=> (seed=seed*16807%2147483647)/2147483647
 const point=(t,d)=>{let [x,z,k]=lane(t),b=1/Math.hypot(1,k);let y=.077-.009*d*d-.009*Math.exp(-((Math.abs(d)-.79)**2)*23)+.005*Math.sin(3*t+4*d)+.003*Math.sin(24*t-d);if(Math.abs(d)>1.85)y-=.089*(Math.abs(d)-1.85);return [x+d*b,y,z+d*k*b]}
 g.surface('coachChip',1.34).color('#827464').roughness(.63)
 g.parametric((u,v)=>point(v*50,(u-.5)*(5.94+.2*Math.sin(v*98)+.19*Math.sin(v*31))),16,182)
 for(let i=0;i<660;i++){
 let t=r()*48,d=(i%2?-1:1)*(r()<.97?1.79+.69*r():1.55*r()),[x,y,z]=point(t,d),a=r()*6.28,w=.016+r()**2*.069
 g.surface(null).color(['#746957','#3b322a','#585448','#413121','#844e2b'][i%5]);let p=[x,y+w*.43,z],q=[];for(let j=0;j<5;j++){a+=1.257;q.push([x+w*Math.cos(a),y-.006,z+w*.71*Math.sin(a)])}for(let j=0;j<5;j++)g.tri(p,q[j],q[(j+1)%5])
 }

 
 for(let i=0;i<370;i++){
  let t=4.5+r()*8.4,d=(r()-.5)*3.74;if(Math.abs(Math.abs(d)-.81)<.25&&r()<.84)continue
  let [x,y,z]=point(t,d),w=.006+.034*r()**2
  g.surface(null).color(['#594d44','#796f5c','#423e36','#62564c'][i%4]);let c=[x+.12*w,y+.49*w,z],a=[x-w,y-.004,z],b=[x,y-.004,z-.74*w],e=[x+w,y-.004,z],f=[x,y-.004,z+.67*w];g.tri(a,b,c).tri(b,e,c).tri(e,f,c).tri(f,a,c)
 }
 
 let state=7113,rand=()=> (state=state*16807%2147483647)/2147483647
 for(let i=0;i<164;i++){
 let dir=i%2?-1:1,t=6+43*rand(),off=dir*(1.91+rand()*.79),h=.23+rand()**2*.62
 for(let j=0;j<17;j++){
 let [x,y,z]=point(t+rand()*.85,off+rand()*.27*dir),a=rand()*6.28,H=h*(.28+rand()*.74),l=H*(.53+rand()),w=.008+rand()*.015;y=Math.max(.002,y)
 const blade=(u,v)=>[x+Math.cos(a)*l*u*u+Math.sin(a)*v*w,y+H*u*(1.51-u),z+Math.sin(a)*l*u*u-Math.cos(a)*v*w]
 g.color(['#4b5125','#686535','#514325','#804e27','#29331a'][Math.floor(rand()*5)]).quad(blade(0,-1),blade(0,1),blade(.52,.8),blade(.52,-.8)).tri(blade(.52,-.8),blade(.52,.8),blade(1,0))
 }}
 
 for(let i=0;i<161;i++){
 let t=2+r()*45, side=i%2?1:-1;
 for(let j=0;j<9;j++){
 let [x,y,z]=point(t+r()*.86,side*(1.61+r()*.81)),a=r()*6.28,u=.075*Math.cos(a),v=.075*Math.sin(a);y=Math.max(.011,y+.008);
 let A=[x-u,y,z-v],B=[x+u,y+.014,z+v],C=[x,y+.004,z];g.color(['#7a4420','#4d331e','#935c29','#524329'][j%4]);for(let k of [-.48,.48]){let D=[x+k*v,y+.027,z-k*u];g.tri(A,C,D).tri(C,B,D)}
 }
 let [x,y,z]=point(t,side*(2.46+r()*1.56));for(let j=0;j<14;j++){let f=r()*6.28,h=.09+r()**2*.43,u=Math.cos(f),v=Math.sin(f);g.color(j%2?'#43452a':'#282d14').tri([x+u*.1,0,z+v*.1],[x+u*.1+v*.035,0,z+v*.1-u*.035],[x+u*h,h,z+v*h])}
 }
 for(let [t,d] of [[6,-2.54],[11,2.57],[16,-2.66],[24,2.68],[31,-2.6],[40,2.61]]){
 let [x,y,z]=point(t,d);g.save().translate(x,0,z).rotate(.035,-Math.atan(lane(t)[2]),r()*.17-.085).color('#696257').box([-.124,-.07,-.11],[.124,.695,.11],.043).color('#37312b').box([-.125,.455,-.112],[.125,.59,.112],.012);
 for(let k of [-1,1]){g.color('#171619').cylinder([0,.53,k*.108],[0,.53,k*.125],.057,.05,12).color('#d89949').emissive('#e9923b',.16).cylinder([0,.53,k*.125],[0,.53,k*.131],.036,.032,12).emissive('#000',0)}g.restore()
 }
})}

;$run.rule=2;$module("coachway.js",$m,{"game":true});
