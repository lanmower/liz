import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./windscreen.js";$run.rule=3;export const schema='bool',local=true,vertexCount=6,bounds=5,pointerEvents='none'
export const pipeline={blend:true,depthWriteEnabled:false}
export const shader=`struct VertexOutput{at:vec3f,uv:vec2f}
fn vertex(v:VertexInput,k:Thing)->VertexOutput{let p=v.at.xy;return VertexOutput(toWorld(vec3f(p.x*1.75,.50+.42*p.y,-.75+.52*p.y),k),p);}
fn fragment(c:VertexOutput)->vec4f{
 let t=select(34.,roadFilm[0].y,roadFilm[0].x>.5);let p=c.uv*vec2f(2.6,1.);let a=.15+1.13*(1.-cos(3.49*min(29.1,t)));let b=vec2f(-cos(a),sin(a));let r=p+vec2f(.14,.49);let w=abs(dot(r,vec2f(b.y,-b.x)));
 if(w<.014 && dot(r,b)>0. && length(r)<.91){return vec4f(.007,.008,.011,.99);}
 // Rain beads travel at different speeds. The rubber edge leaves an arc of clear glass.
 let swept=length(r)<.91 && r.y>.0 && atan2(r.y,-r.x)<2.41 && atan2(r.y,-r.x)>.15;
 let theta=atan2(r.y,-r.x);
 let age=acos(clamp(1.-(theta-.15)/1.13,-1.,1.));let phase=fract(t*3.49/6.283185)*6.283185;
 let wet=select(1.,.06+.94*smoothstep(0.,3.7,min((phase-age+6.283185)%6.283185,(phase+age)%6.283185)),swept&&t<29.);
 let q=p*34.+vec2f(0.,t*1.7);let n=fract(sin(dot(floor(q),vec2f(71.3,39.7)))*1836.2);var d=fract(q)-.5;
 d+=.56*(fract(n*vec2f(7.2,81.8))-.5);
 let dist=length(d*vec2f(1.21,.96));
 var v=wet*(1.-smoothstep(.03,.134,dist))*smoothstep(.35,.91,n);
 // The water shears away from the strike and the next sweep drags it down again.
 if(t>26.88 && t<28.6){
 let radial=p-vec2f(-.78,.04);let radius=length(radial);
 let ageHit=t-26.88-radius*.36;
 let burst=smoothstep(-.045,.035,ageHit)*(1.-smoothstep(.08,.42,ageHit));
 let spray=abs(dot(d,vec2f(-radial.y,radial.x)/max(.01,radius)));
 v=mix(v,(1.-smoothstep(.01,.06,spray))*smoothstep(.35,.88,n),burst);
 }
 let pulse=falseCall(t);
 if(pulse>0.){
  let ray=normalize(c.at-camera.at);let aim=normalize(falseSource(t)-camera.at);
  let sep=length(ray-aim);let fog=.32*exp(-sep*7.5);let hot=1.-smoothstep(.003,.023,sep);
  let streak=exp(-abs(ray.y-aim.y)*370.-sep*9.);
  let halo=exp(-abs(sep-.061)*65.)*.043;
  let through=pulse*min(1.,hot+fog+halo+streak*.47+v*exp(-sep*2.)*.72);
  return vec4f(mix(vec3f(.46,.77,1.),vec3f(2.,2.1,2.15),hot),min(1.,.02+through+.56*v));
 }
 if(t>=29.){
  let x=(p-vec2f(-.32,.048))*vec2f(.95,1.16);let l=length(x);let u=atan2(x.y,x.x);
  let ridge=.214+.046*sin(3.*u)+.03*sin(8.*u)+.024*abs(fract(4.77*u)-.5)+.036*abs(fract(2.228*u)-.5)+.007*sin(u*61.);
  let gap=l-ridge;
  if(gap<0. && t>29.09){discard;}
  let shardRim=1.-smoothstep(.001,.022,abs(gap));
  let split=abs(sin(12.*u+1.32*sin(7.*u)+.51*sin(19.*u)+.24*sin(l*33.+u*4.)+.067*sin(l*138.)))*l;
  let ring=abs(sin(gap*29.+.32*sin(u*4.)+.4*sin(l*17.+u*11.)));
  let chip=bellNoise(x*129.);let frost=exp(-max(0.,gap)*11.);
  let web=(1.-smoothstep(.001,.014,split))+.8*frost*(1.-smoothstep(.02,.21,ring));
  let dash=relayGlow()*(.53+.47*smoothstep(-.35,.35,-p.y));
  let opacity=.056+.46*v+.7*web+shardRim+.84*frost*chip;
  let glint=vec3f(.36,.55,.69)*(.53+.64*chip)+vec3f(.53,.73,.88)*shardRim;
  return vec4f(mix(glint,vec3f(1.95,.061,.022)*(.68+chip),dash),min(.94,opacity+.12*dash));
 }
 let dash=0.;
 return vec4f(mix(vec3f(.42,.61,.82),vec3f(1.,.37,.08),dash),min(.85,.017+v*.48+.047*dash));}`

;$run.rule=2;$module("windscreen.js",$m,{"game":true});
