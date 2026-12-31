import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./finish.js";$run.rule=3;export const schema='u8'
export const finishPass={fragment:`let f=finish(c.thing);let freq=grain30(c.thing);if(freq>0.){let q=c.local*freq;let t=.5+.5*sin(q.x*13.+q.y*8.+q.z*7.+2.*sin(q.z*17.+q.y*9.));s.roughness=.18+.75*t;s.color*=.72+.28*t;}if(f==1.){s.roughness=.31;}if(f==2.){s.metalness=.88;s.roughness=.22;}if(f==3.){s.emissive=s.color*1.4;}let r62=rough62(c.thing);if(r62>0.){s.roughness=max(.02,(r62-1.)*.01);}let metal103=coat103_metal(c.thing);if(metal103>0.){s.metalness=(metal103-1.)*.01;}if(coat103_ink(c.thing)>0.){let local173=vec3f(dot(c.normal,rotate(vec3f(1.,0.,0.),c.thing)),dot(c.normal,rotate(vec3f(0.,1.,0.),c.thing)),dot(c.normal,rotate(vec3f(0.,0.,1.),c.thing)));
let side173=ink104_side(c.thing);let axis173=abs(local173);let index173=select(select(2u,0u,axis173.x>axis173.z),1u,axis173.y>max(axis173.x,axis173.z));
if(side173==0.||side173==f32(index173*2u)+select(2.,1.,local173[index173]>=0.)){
let face104=select(abs(c.normal),axis173,side173>0.);let coord104=select(select(c.local.xy,c.local.zy,face104.x>face104.z),c.local.xz,face104.y>max(face104.x,face104.z));let p173=coord104*vec2f(1.,-1.);let turn173=ink104_turn(c.thing);let r173=select(p173,vec2f(-p173.y,p173.x),turn173==1.||turn173==3.);let raw265=r173*select(1.,-1.,turn173>=2.)*max(1.,ink104_tiles(c.thing))+.5+vec2f(ink104_dx(c.thing),ink104_dy(c.thing));let mode265=ink104_addr(c.thing);let uv104=min(vec2f(.99999),select(select(fract(raw265),1.-abs(fract(raw265*.5)*2.-1.),mode265==1.),clamp(raw265,vec2f(0.),vec2f(1.)),mode265==2.));
let n169=u32(ink104_a(c.thing));let b169=u32(ink104_b(c.thing));
let size265=f32(n169);let smooth265=ink104_linear(c.thing)>0.;let point265=uv104*size265-select(0.,.5,smooth265);let weight265=fract(point265);var out265=vec3f(0.);
for(var j265=0u;j265<select(1u,4u,smooth265);j265++){
let off265=vec2f(f32(j265%2u),f32(j265/2u));let pos265=floor(point265)+off265;let idx265=vec2u(select(clamp(pos265,vec2f(0.),vec2f(size265-1.)),fract(pos265/size265)*size265,mode265==0.));let rgb104=u32(ink104_pixels(c.thing,idx265.x+n169*idx265.y));let w265=1.-abs(off265-weight265);out265+=vec3f(f32(rgb104&255u),f32((rgb104>>8u)&255u),f32(rgb104>>16u))/255.*select(1.,w265.x*w265.y,smooth265);}
s.color=pow(out265,vec3f(2.2));
if(b169>0u){let j169=n169*n169;let rgb169=u32(ink104_pixels(c.thing,j169+u32(uv104.x*f32(b169))+b169*u32(uv104.y*f32(b169))));let tex169=vec3f(f32(rgb169&255u),f32((rgb169>>8u)&255u),f32(rgb169>>16u))/255.;var mask169=ink104_pixels(c.thing,j169+b169*b169+u32(uv104.x*5.)+5u*u32(uv104.y*5.))*.01;
let channel173=u32(ink104_channel(c.thing));if(channel173>0u){mask169*=tex169[min(2u,channel173-1u)];}
if(ink104_strength(c.thing)>0.){let n=s.normal;let raw=select(vec3f(1.,0.,0.),vec3f(0.,0.,1.),face104.x>max(face104.y,face104.z));let tangent=normalize(raw-n*dot(n,raw));let bitangent=cross(n,tangent);let delta=tex169.xy*2.-1.;s.normal=normalize(n+(tangent*delta.x+bitangent*delta.y)*ink104_strength(c.thing)*mask169);}
else{s.color=mix(s.color,pow(tex169,vec3f(2.2)),mask169);let ma=ink104_ma(c.thing);let mb=ink104_mb(c.thing);s.metalness=mix(select(s.metalness,ma,ma>=0.),select(s.metalness,mb,mb>=0.),mask169);}}
}
}let tiles103=coat103_tiles(c.thing);if(tiles103>0.){let cell103=floor(c.local*tiles103+.0001);s.color*=select(1.,.18,fract(dot(cell103,vec3f(.5)))>.1);}s.emissive+=s.color*coat103_glow(c.thing);
let dest110=wave110_out(c.thing);
if(dest110>0.){
 let p110=c.local;let ax110=wave110_axis(c.thing);let coord110=select(vec4f(p110,length(p110))[min(3u,u32(ax110))],abs(c.normal.y),ax110==4.);
 let u110=fract(coord110*wave110_rate(c.thing)+wave110_bias(c.thing)/360.+wave110_sec(c.thing)+wave110_speed(c.thing)*camera.time);
 let v110=vec4f(.5+.5*sin(u110*6.2831853),u110,step(.5,u110),1.-abs(2.*u110-1.))[min(3u,u32(wave110_op(c.thing)))];
 if(dest110==1.){s.color*=.1+.9*v110;}else if(dest110==2.){s.roughness=1.-.97*v110;}else if(dest110==3.){s.metalness=v110;}else{s.emissive+=s.color*v110*2.;}
}
{let dest110=wave110_outB(c.thing);
if(dest110>0.){
 let p110=c.local;let ax110=wave110_axisB(c.thing);let coord110=select(vec4f(p110,length(p110))[min(3u,u32(ax110))],abs(c.normal.y),ax110==4.);
 let u110=fract(coord110*wave110_rateB(c.thing)+wave110_biasB(c.thing)/360.+wave110_sec(c.thing)+wave110_speed(c.thing)*camera.time);
 let v110=vec4f(.5+.5*sin(u110*6.2831853),u110,step(.5,u110),1.-abs(2.*u110-1.))[min(3u,u32(wave110_opB(c.thing)))];
 if(dest110==1.){s.color*=.1+.9*v110;}else if(dest110==2.){s.roughness=1.-.97*v110;}else if(dest110==3.){s.metalness=v110;}else{s.emissive+=s.color*v110*2.;}
}}
let mix325=coat103_mirror(c.thing);
if(mix325>0.){
 let axis325=coat103_plane(c.thing);let n325=select(select(vec3f(0.,0.,1.),vec3f(0.,1.,0.),axis325==2.),vec3f(1.,0.,0.),axis325==1.);
 if(axis325==0.||abs(dot(c.normal,rotate(n325,c.thing)))>.92){
 s.roughness=mix(s.roughness,max(.025,coat103_frost(c.thing)),mix325);s.metalness=mix(s.metalness,1.,mix325);s.color=mix(s.color,vec3f(.98),mix325);s.emissive*=1.-mix325;}}
if(coat103_scale(c.thing)>0.){
 let loc326=c.local/vec3f(size_x(c.thing),size_y(c.thing),size_z(c.thing));let ax326=coat103_axis(c.thing);
 let dir326=select(select(loc326.xyz,loc326.xzy,ax326==1.),loc326.zyx,ax326==0.);
 let uv326=(dir326.xy*vec2f(1.,-1.)-vec2f(coat103_u(c.thing),coat103_v(c.thing)))/coat103_scale(c.thing)+.5;
 if(all(uv326>=vec2f(0.))&&all(uv326<vec2f(1.))){let idx326=vec2u(uv326*5.);let bit326=1u<<(idx326.x+5u*idx326.y);
 if((u32(coat103_bits(c.thing))&bit326)!=0u){let f326=1.-smoothstep(0.,coat103_depth(c.thing),abs(.5-dir326.z));s.color=mix(s.color,vec3f(1.,.49,.045),f326);s.emissive+=vec3f(.15,.06,.01)*f326;}}}
let scope162=wave110_scope(c.thing);
if(scope162>0.){
 var mono162=vec3f(1.-s.roughness);
 if(scope162==2.){mono162=vec3f(s.metalness);}
 if(scope162==3.){mono162=vec3f(dot(s.emissive,vec3f(.2126,.7152,.0722)));}
 if(scope162==4.){mono162=s.color;}
 if(scope162==5.){mono162=pow(max(s.color,vec3f(0.)),vec3f(1./2.2));}
 s.color=vec3f(0.);s.roughness=1.;s.metalness=0.;s.emissive=mono162;
}` }

;$run.rule=2;$module("finish.js",$m,{"game":true});
