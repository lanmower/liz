import{pointer}from"../../spawn/device/device.mjs";import{gpu}from"../../spawn/draw/gpu.mjs";import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./downpour.js";$run.rule=3;export const schema='bool',vertexCount=6,bounds=[4200,60,760],pointerEvents='none'
export const instances=d=>Math.floor((pointer.touch||gpu.benchmark>3?850+2500*d*d:2450+16150*d*d*d))
export const pipeline={blend:true,depthWriteEnabled:false}
export const shader=`
struct VertexOutput {at:vec3f,uv:vec2f,strength:f32}
fn vertex(v:VertexInput,k:Thing,i:u32)->VertexOutput{
 let none=VertexOutput(camera.at-camera.forward,vec2f(0.),0.);
 if(camera.at.y>25.){return none;}
 let h=hash(i,562u);let t=camera.time;
 let speed=.56+.23*h.w;
 let cycle=fract(t*speed-h.y);let impact=cycle>.895;
 let drive=18.*(1.-cycle/.895);
 let y=max(0.,drive)+.086;
 let life=clamp((cycle-.895)/.105,0.,1.);
 let gust=.34*sin((t-life*.105/speed)*1.2+h.z*3.);
 let xz=(h.xz-.5)*34.+vec2f(-.142,.038)*y+vec2f(gust,0.);
 let q=xz+34.*round((camera.at.xz-xz)/34.);
 let x=abs(q.x);let z=q.y;
 if(abs(q.x-17.52)<3.1&&abs(z-99.35)<2.8&&y<3.45){return none;}

 if(q.x< -32.4&&q.x> -40.1&&z>10.2&&z<18.9&&y<3.4){return none;}
 if((x<12.42&&z>38.6&&z<55.4)||(x<5.2&&z>54.&&z<64.7)||(x<4.1&&z>35.&&z<39.)||(abs(q.x+20.)<3.65&&abs(z-39.)<4.8)){return none;}
 let center=vec3f(q.x,y,q.y);let d=distance(camera.at,center);
 if(roadFilm[0].x>.5 && d<1.34){return none;}
 if(d>16.9||dot(center-camera.at,camera.forward)<0.){return none;}
 let uv=v.at.xy*2.;let halfWidth=max(.005,mix(.00245,.00145,smoothstep(.1,.7,camera.detail))*d);
 if(impact){
  if(d>10.){return none;}
  let rad=.026+.072*life;
  let r=uv*rad;
  if(h.w<.43){return VertexOutput(center+vec3f(r.x,.009,r.y),uv, -(1.-life)*.54);}
  let lift=.034+.062*h.x;
  let crown=center+camera.right*uv.x*rad+vec3f(0.,lift*(.5+.5*uv.y)*4.*life*(1.-life),0.);
  return VertexOutput(crown,uv,2.+(1.-life)*.65);
 }
 let line=vec3f(-.142,.995,.038)*(.081+.103*h.w);
 let a=smoothstep(.45,2.,d)*(1.-smoothstep(7.,16.8,d))*(.31+.36*h.w);
 return VertexOutput(center+camera.right*uv.x*halfWidth+line*uv.y,uv,a);
}
fn fragment(c:VertexOutput)->vec4f{
 let v=vec3f(abs(c.at.x)-2.35,c.at.y-2.36,c.at.z-26.25);
 let warm=1.-smoothstep(.23,1.77,length(v));
 let incident=mix(vec3f(.32,.45,.58),vec3f(.94,.5,.15),warm);
 let litRain=incident*(1.+3.*bellFlash.w);
 if(c.strength<0.){return vec4f(litRain,-c.strength*(1.-smoothstep(.04,.19,abs(length(c.uv)-.78))));}
 if(c.strength>1.){let x=abs(c.uv.x);let bead=length(vec2f((x-.64)*1.8,c.uv.y-.46));let split=abs(x-.28-.32*c.uv.y);
 return vec4f(litRain,(c.strength-2.)*(1.-smoothstep(.025,.22,min(bead,split+max(0.,c.uv.y+.1)))));}
 return vec4f(litRain,c.strength*(1.-abs(c.uv.x))*(1.-c.uv.y*c.uv.y));
}`

;$run.rule=2;$module("downpour.js",$m,{"game":true});
