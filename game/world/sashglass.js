import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./sashglass.js";$run.rule=3;export const schema='bool',pointerEvents='none',pipeline={blend:true,depthWriteEnabled:true}
export function mesh(m){
 function pane(x,y,z,side,w,h){for(let [i,j] of [[-1,-1],[1,-1],[-1,1],[1,-1],[1,1],[-1,1]])m.vertex(x+(side?0:i*w),y+j*h,z+(side?i*w:0))}
 for(let y of [2.19,6.29])for(let s of [-1,1]){
 for(let x of [6.5,10])for(let z of [39,55])pane(s*x,y,z,false,.766,1.2)
 for(let z of [41,45,49,53])pane(s*12,y,z,true,.766,1.2)
 if(y>4)pane(s*1.565,y,39,false,.766,1.2)
  else for(let z of [36.42,39,41.58])pane(-20+s*2.83,2.15,z,true,.62,1.14)
 }}
export const shader=`
fn castShadow(c:VertexOutput)->bool{return false;}
fn fragment(c:VertexOutput)->vec4f{
 let p=c.at;let chapel=p.x< -15.;let side=abs(c.normal.x)>.5;
 let q=vec2f(select(p.x,p.z,side),p.y);
 let v=normalize(p-camera.at);let fres=pow(1.-abs(dot(v,c.normal)),3.);
 let patina=bellNoise(q*3.2);
 let rivulet=q*vec2f(31.,2.6);
 let slip=bellHash(vec2f(floor(rivulet.x),3.));
 let line=fract(rivulet.x)-.5+.06*sin(q.y*17.+slip*8.);
 let h=fract(rivulet.y+slip*16.+camera.time*(.09+.21*slip))-.5;
 let drop=vec2f(line,h*6.);
 let trail=(1.-smoothstep(.018,.076,abs(line)))*smoothstep(-.06,.04,h)*(1.-smoothstep(.08,.49,h));
 let drip=(1.-smoothstep(.02,.147,length(drop))+.41*trail)*smoothstep(.47,.92,slip);
 var glint=pow(max(0.,dot(v,normalize(lunarAxis+vec3f(.023*(patina-.5),.009*drip,0.)))),96.);
 var caustic=vec3f(0.);
 if(chapel){
  if(p.x< -20. && camera.at.x>p.x && abs(camera.at.x+20.)<3. && camera.at.z>33. && camera.at.z<43.){
   let offset=p.z-39.-2.58*round((p.z-39.)/2.58);
   let hot=exp(-3.*offset*offset-1.6*(p.y-2.45)*(p.y-2.45));
   let glow=vec3f(1.,.49,.124)*(.17+.24*patina+hot*(.79+.48*patina)+.25*drip);
   return vec4f(glow+lunarAir(p),.86);
  }
  glint=0.;
  let west=p.x< -20.;
  let outside=select(camera.at.x>p.x,camera.at.x<p.x,west);
  let N=vec3f(select(-1.,1.,v.x<0.),0.,0.);
  let waves=vec2f(.025*sin(q.y*19.+patina),.048*sin(q.x*31.+q.y*4.)+.09*(patina-.5));
  let face=normalize(N+vec3f(0.,waves));
  let rear=normalize(N-vec3f(0.,waves*.46));
  let into=refract(v,face,1./1.517);
  let bounce=reflect(into,rear);
  let ghost=refract(bounce,-face,1.517);
  let through=refract(into,rear,1.517);
  let moon=normalize(lunarAxis);
  let reflected=outside==west;
  let d=distance(select(through,ghost,reflected),moon);
  let front=distance(reflect(v,face),moon);
  let halo=exp(-14.*d*d);
  let disc=1.-smoothstep(.026,.073,d);
  let spec=select(0.,1.3*exp(-160.*front*front),reflected);
  let weight=select(1.,.13,!west);
  caustic=vec3f(1.,.89,.61)*weight*(.32*halo+1.65*disc+spec+.065*exp(-5.*d*d));
 }
 let tone=select(vec3f(.062,.117,.17),vec3f(.41,.165,.039),chapel);
 let u=select(abs(p.x)-select(select(6.5,10.,abs(p.x)>8.25),1.565,abs(p.x)<3.),abs(p.z-47.)-select(2.,6.,abs(p.z-47.)>4.),side);
 let cell=fract(vec2f(u,p.y-select(2.19,6.29,p.y>4.))/vec2f(.765,1.2));
 let edge=1.-smoothstep(.0,.105,min(min(cell.x,1.-cell.x),min(cell.y,1.-cell.y)));
 let mist=(.31*edge+.28*patina)*select(1.,0.,chapel);
 let shade=tone*(.28+.2*patina+mist*.4)+vec3f(.31,.51,.72)*(.32*glint+fres*.19);
 let eyeIn=abs(camera.at.x)<12.05&&abs(camera.at.z-47.)<8.1;
 let beam=bellLens[0].w*smoothstep(.926,.996,dot(v,bellLens[1].xyz));
 let foggedEdge=smoothstep(.33,.77,edge*.52+patina*.42+.18*bellNoise(q*vec2f(85.,12.)));
 let sheen=vec3f(.55,.72,.91)*(.14+beam+bellFlash.w)*(.018+.087*foggedEdge+.34*drip);
 let alpha=select(.034,.17,eyeIn)+.16*foggedEdge+.19*fres+.27*drip;
 if(eyeIn && !chapel && p.y<4.){
  // Through old smoked glass the garden reads in silhouette. Let droplets
  // catch the torch on the near face without lighting the whole pane.
  let density=clamp(.80+.10*foggedEdge+.055*fres+.06*drip-.17*bellFlash.w,.58,.96);
  return vec4f(shade*.033+sheen*(.088+.39*drip+.14*beam),density);
 }
 if(!eyeIn && !chapel && p.y>4. && select(abs(camera.at.z-47.)>8.,abs(camera.at.x)>12.,side)){
  let tilt=bellHash(floor(q/vec2f(.765,1.2)));
  let bounced=reflect(v,c.normal);
  let ray=normalize(bounced+vec3f(.021*(tilt-.5),.025*(patina-.5)+.035*(tilt-.5)+drip*.05,0.));
  let dist=length(ray-normalize(lunarAxis));
  let high=smoothstep(.105,.39,ray.y+.12*(patina-.5));
  let glimmer=.71*exp(-dist*dist*23.)+1.5*(1.-smoothstep(.026,.052,dist));
  let blue=vec3f(.48,.69,.94)*(.034+.091*high+glimmer)*(.52+.41*tilt+.19*patina);
  return vec4f(blue*(1.-edge*.61)+sheen*.65,clamp(.28+alpha+.12*high,.0,.83));
 }
 return vec4f(shade+caustic+sheen,alpha);}`

;$run.rule=2;$module("sashglass.js",$m,{"game":true});
