import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./stormProjection.js";$run.rule=3;

export const projectedRain=`
var<uniform> shadowCast:array<vec4f,2>;
// One glimpse on the leading edge. Let the sky and glass stay lit after
// the silhouette has vanished. No history, secondary flash or camera lock.
fn glimpseWeight()->f32{
 return 1.-smoothstep(.029,.075,bellFlash.x-5.);
}
// The old raised palm sat on the glass. This is one continuous cast,
// with the brow leaning forward and the slumped shoulders further back.
// Measure from the pane along the light, never from the viewer. The
// chosen aperture and bolt determine which part of the rain she stands in.
fn lizUmbra(q:vec2f, halfH:f32, slope:vec2f, footprint:f32, run:f32)->f32{
 let placement=shadowCast[0].w;
 let flip=vec2f(sign(placement),1.);
 let dir=slope*flip;
 let pane=q*flip/halfH;
 let recess=1.-smoothstep(-.40,.53,pane.y);
 let setback=1.20+.23*recess;
 // Select a spot just up-light of the window so that neither bolt
 // angle loses the brow behind the outer jamb. Keep oblique shear.
 // A step back into the rain. Work around the ray to the centre
 // rather than the eye; leave a strip of sky above her on both sides.
 let normal=shadowCast[1].xy;
 let key=boltWorld.xyz-shadowCast[0].xyz;
 let axis=vec2f(dot(key.xz,vec2f(-normal.y,normal.x)),key.y)*flip/max(.1,-dot(key.xz,normal));
 let spot=axis*vec2f(1.04,1.08)+vec2f(0.,.1);
 let lean=pane+(setback*dir-spot)/halfH;
 let inset=abs(placement)-1.;
 let skirt=max(0.,-lean.y-.18);
 let st=vec2f(.474+1.045*(lean.x+inset*.17),(.775-lean.y-.33*skirt)*.643);
 if(st.x< -.02 || st.x>1.02 || st.y< -.03 || st.y>1.03){return 0.;}
 // sRGB-packed linear transmittance loss, prefiltered to three angular
 // widths. One trilinear sample: keep the flyaway locks off the gown,
 // roll the sleeve into cloud scatter, widen further across the rug.
 let width=max(1.,max(footprint*1.05,run*3.6));
 let densities=textureSampleLevel(rainPrint,linearSampler,clamp(st,vec2f(0.),vec2f(1.)),min(5.8,log2(width))).rgb;
 let strands=mix(densities.r,densities.g,.52+.29*recess+.15*smoothstep(1.,5.,footprint));
 let penumbra=clamp(.22+.38*recess+.21*run,0.,1.);
 let occlusion=mix(strands,densities.b,penumbra);
 let seal=smoothstep(0.,.055,st.x)*(1.-smoothstep(.94,1.,st.x))*(1.-smoothstep(.86,1.,st.y));
 return seal*mix(occlusion,smoothstep(.025,1.,occlusion),.29)*(.921-.183*recess-.177*recess*recess);
}
// Intersect the segment to the strike with the first exterior wall. Only
// direct lightning passes the opening. No full-scene darkening or history.
// Local receiver normal only inside the accelerated window mask. One
// neighbouring depth per axis, no shadow pass. Reject silhouettes instead
// of stretching the far wall over a nearby bedpost.
fn strikeFacing(p:vec3f,uv:vec2f,ray:vec3f,toKey:vec3f)->f32{
 let pixel=1./camera.resolution;
 let zdepth=dot(p-camera.at,camera.forward);
 let plane=ray/max(.01,dot(ray,camera.forward));
 let advance=2.*tan(camera.fov*.5)*pixel.y;
 let east=normalize(plane+advance*camera.right)*depth(uv+vec2f(pixel.x,0.));
 let south=normalize(plane-advance*camera.up)*depth(uv+vec2f(0.,pixel.y));
 let dx=east-(p-camera.at);let dy=south-(p-camera.at);
 let n=cross(dy,dx);
 let ndl=dot(n,normalize(toKey))*inverseSqrt(max(1.e-17,dot(n,n)));
 let valid=1.-smoothstep(3.,10.,max(length(dx),length(dy))/max(.0001,zdepth*advance));
 return mix(.23,smoothstep(-.035,.14,ndl)*(.23+.77*max(0.,ndl)),valid);
}
fn stormPool(p:vec3f,base:vec3f,gap:f32,uv:vec2f,ray:vec3f)->vec3f{
 let toKey=boltWorld.xyz-p;
 let face=sign(toKey.xz);
 let walk=(vec2f(12.,8.)-(p.xz-vec2f(0.,47.))*face)/max(vec2f(.001),abs(toKey.xz));
 let side=walk.x<walk.y;
 let t=min(walk.x,walk.y);
 if(t<=.001 || t>=.52){return vec3f(0.);}
 let entry=p+t*toKey;
 let along=select(entry.x,entry.z-47.,side);
 let ax=abs(along);
 let upper=p.y>4.18;
 let door=!side && !upper && face.y<0. && ax<1.3 && gap>.08;
 let y=select(select(2.19,6.29,upper),1.61,door);
 let small=upper && face.y<0. && ax<4.6;
 let end=select(select(6.5,10.,ax>8.25),1.565,small);
 let center=select(select(end,select(2.,6.,ax>4.),side),0.,door);
 let halfW=select(.681,min(1.15,gap),door);let halfH=select(1.135,1.45,door);
 let q=vec2f(ax-center,entry.y-y);
 let run=length(entry-p);
 let edge=.014+.019*run+.07*(1.-smoothstep(.2,.89,run));
 let margin=min(halfW-abs(q.x),halfH-abs(q.y));
 if(margin < -edge || run>7.){return vec3f(0.);}
 // Screen through partitions between hall and wings, and between wing rooms.
 let wing=abs(entry.x)>4.61;
 if(wing!=(abs(p.x)>4.61) || (wing && (entry.z-47.)*(p.z-47.)<0.)){return vec3f(0.);}
 let crossed=smoothstep(.036-edge,.042+edge,min(abs(q.x),abs(q.y)));
 let mask=smoothstep(-edge,edge,margin)*select(.065+.935*crossed,1.,door);
 var trans=1.;let normal=select(vec2f(0.,-face.y),vec2f(-face.x,0.),side);
 let local=entry-shadowCast[0].xyz;
 if(abs(shadowCast[0].w)>.5 && glimpseWeight()>0. && dot(normal,shadowCast[1].xy)>.99 && abs(local.y)<1.65 && dot(local.xz,local.xz)<1.88){
  let tangent=vec2f(-normal.y,normal.x);
  let point=vec2f(dot(local.xz,tangent),local.y);
  let slope=vec2f(dot(toKey.xz,tangent),toKey.y)/max(.1,-dot(normal,toKey.xz));
  trans=1.-glimpseWeight()*lizUmbra(point,select(1.16,1.45,door),slope,1.,run);
 }
 let falloff=smoothstep(.36,.92,run)*(1.-smoothstep(4.5,7.,run))/(1.+.041*run*run);
 let litFace=strikeFacing(p,uv,ray,toKey);
 let ink=sqrt(max(base,vec3f(0.)));
 let opening=clamp(-dot(normal,normalize(toKey.xz)),0.,1.);
 return vec3f(.34,.53,.79)*mask*falloff*trans*litFace*opening*(.106+1.86*ink);
}
`

;$run.rule=2;$module("stormProjection.js",$m,{"game":true});
