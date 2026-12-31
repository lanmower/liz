import{pointer}from"../../spawn/device/device.mjs";import{gpu}from"../../spawn/draw/gpu.mjs";import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./belldust.js";$run.rule=3;import {shader as lighting} from "./look.js"
export const schema='bool', vertexCount=6, bounds=[51,18,32], pointerEvents='none'
export const pipeline={blend:true,depthWriteEnabled:false}

export const instances=d=>d<=.25?0:Math.floor((pointer.touch||gpu.benchmark>3?480:9200)*d*d)
export const shader=`
struct VertexOutput {at:vec3f,uv:vec2f,glint:vec2f}
fn vertex(v:VertexInput,k:Thing,i:u32)->VertexOutput{
 ${lighting.includes('bellLens')?'':'let bellLens=array<vec4f,2>(vec4f(camera.at,0.),vec4f(camera.forward,0.));'}
 let dark=VertexOutput(camera.at-camera.forward,vec2f(0.),vec2f(0.));
 // Keep chapel air independent. Thin complete interleaved groups in the manor.
 if(camera.at.x> -16. && (i/80u)%5u>=2u){return dark;}
 let crypt=abs(camera.at.x+20.)<5. && camera.at.z>24. && camera.at.z<44.;
 // Stable sparse subset: keep the same drifting grains through the arch.
 if(crypt && i%45u!=0u){return dark;}
 let id=i%80u;
 let a=hash(i,781u); let b=hash(i,397u);
 let phase=camera.time*(.24+.31*b.y)+b.z*6.283;
 // A slow overturn in the draught, with a smaller curl for each grain.
 let curl=vec3f(.13*cos(phase),.11*sin(phase*.84),.12*sin(phase*.71));
 var pos:vec3f;var moon=0.;var fade=1.;
 let nearDoor=cryptNear(camera.at);
 if(crypt){
  fade=max(nearDoor,smoothstep(33.,36.,camera.at.z))*(1.-smoothstep(42.6,44.,camera.at.z))*(1.-smoothstep(2.7,4.9,abs(camera.at.x+20.)));
  // Integer falls per hour keep the settling cycle continuous at clock wrap.
  let height=fract(a.y-camera.time*(21.+floor(29.*b.x))/3600.);
  fade*=smoothstep(0.,.09,height)*(1.-smoothstep(.91,1.,height));
  pos=vec3f(-22.5+5.*a.x,.2+3.3*height,35.32+7.28*a.z)+curl*vec3f(.19,0.,.19);
  let wall=pos.x+22.83;
  let offset=abs(fract((pos.z-39.-3.125*(wall-.14))/2.58+.5)-.5)*2.58;
  moon=.08+1.25*(1.-smoothstep(.48,.87,offset))*(1.-smoothstep(.3,2.2,wall))*(1.-smoothstep(.85,1.2,abs(pos.y-2.12+1.5625*(wall-.14))));
 }else if(id>=56u){
  // Fixed world lattice wrapped beyond focus; never glued to the eye.
  let cell=a.xyz*8.+curl;
  pos=cell+8.*floor((camera.at-cell)/8.+.5);
  let edge=min(12.-abs(pos.x),8.-abs(pos.z-47.));
  fade=smoothstep(0.,.48,edge)*smoothstep(-3.25,-2.8,pos.y)*(1.-smoothstep(9.,11.,pos.y))*(1.-smoothstep(2.3,4.,distance(pos,camera.at)));
  moon=mix(.052,.18,smoothstep(-.3,1.,pos.y));
 }else if(id>=46u){
  pos=vec3f((a.x-.5)*9.2,.48+a.y*7.38,39.4+a.z*15.2)+curl;
  moon=.12;
 }else{
  let twins=id>=32u;
  let side=(id%16u)>=8u && !twins;
  let s=select(-1.,1.,id%2u==1u);
  let bay=id%8u/2u;
  let floorY=select(.12,4.22,id>=16u);
  let moonward=twins || select(bay<2u,s<0.,side);
  let reach=select(select(5.,1.55,side),12.9,twins);
  let wall=.29+a.x*(reach-.45)+curl.z;
  let eddy=.39*wall-camera.time*.41;
  let pane=(a.zy-.5)*vec2f(1.47,2.31)+curl.xy+vec2f(.19*cos(eddy),.16*sin(eddy));
  let u=pane.x*(1.+.163*wall)+select(0.,select(.32*s,3.125,side),moonward)*(wall-.14);
  let h=2.07+pane.y*(1.+.086*wall)-(wall-.14)*select(.50,1.5625,side);
  let x=select(select(6.5,10.,bay%2u==1u),1.565,twins);
  let front=vec3f(s*(x+u),floorY+h,select(39.+wall,55.-wall,bay>=2u&&!twins));
  let flank=vec3f(s*(12.-wall),floorY+h,41.+4.*f32(bay)+u);
  pos=select(front,flank,side);
  let q=abs(pane);
  let lead=min(q.x,q.y);
  let light=(1.-smoothstep(-.05,.16,max(q.x-.661,q.y-1.115)))*(.32+.68*smoothstep(.006,.065,lead));
  moon=.15+select(0.,1.36,moonward)*light*(1.-smoothstep(.48,1.,wall/reach));
  fade=select(smoothstep(.04,.41,h),1.,twins)*smoothstep(0.,.38,min(12.-abs(pos.x),8.-abs(pos.z-47.)));
 }
 if(!crypt){pos+=airCurrent(pos)*.108;}
 if(crypt){
   let ray=cryptBands(pos);
   moon+=nearDoor*(.33+ray*4.6);
   fade*=smoothstep(35.15,35.44,pos.z)*(1.-smoothstep(42.47,42.66,pos.z));
 }
 let d=distance(camera.at,pos);
 if(fade<=0. || d>14. || dot(pos-camera.at,camera.forward)<0.){return dark;}
 let delta=pos-bellLens[0].xyz;
 let along=dot(delta,bellLens[1].xyz);
 let radial=length(delta-along*bellLens[1].xyz)/max(.01,along);
 let beam=bellLens[0].w*(1.-smoothstep(.16,.50,radial))*smoothstep(.12,.7,along)*(1.-smoothstep(2.,8.,along));
 let focus=smoothstep(.45,1.95,d);
 let sparkle=.35+.65*pow(.5+.5*sin(phase*1.83),3.);
 let shine=fade*sparkle*(.32+.68*b.w)*mix(.12,1.,focus)*smoothstep(.23,.7,d)*(1.-smoothstep(7.,14.,d));
 let glint=shine*select(1.,.62,crypt)*vec2f(moon,beam*.94);
 if(max(glint.x,glint.y)<.001){return dark;}
 let r=(max(.0027+.0038*a.w*a.w,(.00174+.00117*a.w)*d)+.007*(1.-focus))*(1.+nearDoor*.52*a.w);
 let uv=v.at.xy*2.;
 return VertexOutput(pos+(camera.right*uv.x+camera.up*uv.y*(.76+.42*b.x))*r,uv,glint);
}
fn fragment(c:VertexOutput)->vec4f{
 let q=max(0.,1.-dot(c.uv,c.uv));
 let total=c.glint.x+c.glint.y;
 let amberDust=vec3f(.55,.71,.93);
 let sourceHue=select(vec3f(.46,.694,1.),amberDust,c.at.x< -16.);
 let tintAir=mix(sourceHue,vec3f(1.,.89,.72),c.glint.y/max(.001,total));
 let density=select(.235,.99,c.at.x< -16.);
 return vec4f(tintAir,min(.88,total)*density*q*q*q);
}`

;$run.rule=2;$module("belldust.js",$m,{"game":true});
