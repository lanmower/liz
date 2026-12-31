// Linear-light terms, normalized vectors. Compose only the applicable terms in a game shader.
fn builderEtch(signedDistance:f32) -> f32 {
 let w=max(0.00001,fwidth(signedDistance)); return 1.-smoothstep(-w,w,signedDistance);
}
fn builderFuzz(n:vec3f,v:vec3f) -> f32 {return pow(1.-clamp(dot(n,v),0.,1.),4.);}
fn builderStrand(tangent:vec3f,halfVector:vec3f,gloss:f32) -> f32 {
 let h=dot(tangent,halfVector);return pow(max(0.,1.-h*h),max(1.,gloss));
}
fn builderGlass(n:vec3f,v:vec3f,through:vec3f,reflection:vec3f) -> vec3f {
 let fresnel=0.04+0.96*pow(1.-clamp(dot(n,v),0.,1.),5.);return mix(through,reflection,fresnel);
}
fn builderSkinWrap(n:vec3f,l:vec3f,scatter:vec3f) -> vec3f {
 let d=dot(n,l);return scatter*max(0.,(d+0.35)/1.35-max(d,0.));
}
fn builderClearcoat(base:vec3f,n:vec3f,v:vec3f,reflected:vec3f,coverage:f32) -> vec3f {
 return mix(base,builderGlass(n,v,base,reflected),clamp(coverage,0.,1.));
}
fn builderFarDetail(detailColor:vec3f,meanColor:vec3f,cyclesPerPixel:f32) -> vec3f {
 return mix(detailColor,meanColor,smoothstep(0.22,0.5,cyclesPerPixel));
}
// Diagnostic overrides: pass the production UV BEFORE clipping and production receiver mask.
fn builderGrid(uv:vec2f,aspect:f32,receiver:f32)->vec3f {
 let p=uv*vec2f(aspect,1.)*8.; let d=abs(fract(p)-.5);
 let line=smoothstep(vec2f(.45)-fwidth(p),vec2f(.48),d);
 return mix(vec3f(.025),mix(vec3f(.02,.38,.63),vec3f(1.,.72,.18),max(line.x,line.y)),receiver);
}
fn builderChannels(base:vec3f,n:vec3f,r:f32,m:f32,alpha:f32,ao:f32,e:vec3f,index:u32)->vec3f {
 switch index {case 1u:{return .5*n+vec3f(.5);} case 2u:{return vec3f(r);} case 3u:{return vec3f(m);} case 4u:{return vec3f(alpha);} case 5u:{return vec3f(ao);} case 6u:{return e;} default:{return base;}}
}
