import{havingAt as $havingAt,module as $module,on}from"../../spawn/core/world.mjs";import{gpu}from"../../spawn/draw/gpu.mjs";import{pointer}from"../../spawn/device/device.mjs";import{run as $run,site as $site}from"../../spawn/core/run.mjs";import*as $m from"./look.js";$run.rule=3;const $s0=$site("look.js",13,0),$s1=$site("look.js",17,1),$s2=$site("look.js",20,2);import {projectedRain} from "./stormProjection.js"
import {film} from "./driveFilm.js"
import {glassFilm} from "./glassFilm.js"
import {spill} from "./invitation.js"
export const textures={rainPrint:{source:'cdn/value.bbb3a9645ce598d6bf05dc0ac403a3f0a0ebd9d7468a3eb283e254627f09b733.png'},estateFilth:{source:'cdn/value.02dddd97708e2be8c83250fad1b265261f720d45a757f044066d778d926e08f5.png'},estateLime:{source:'cdn/value.032482795603c4f548c4985d266bea0d407edaa62174b044771f61a2cd3e60e6.png'}}
import {axis} from "./optics.js"
import {underlight,buffers as cellarBuffers} from "./underlight.js"
const lanternHem=new Float32Array(4)
const handset=new Float32Array(4)
export const buffers={lanternHem,roadFilm:film,doorGold:spill,...cellarBuffers,bellLens:axis,phonePath:handset}
on('frame',()=>{
 let shade=0
 for(const t of $havingAt($s0, 'gateVision','at'))if(Math.abs(t.at.z-38.16)<.15&&Math.abs(t.at.x)<.3){shade=1;break}
 if(lanternHem[0]!==shade){lanternHem[0]=shade;gpu.writeBuffer(lanternHem)}
 const want=pointer.touch||gpu.benchmark>3?1:0
 let night=.91
 for(const t of $havingAt($s1, 'stormTune')){night=t.stormTune.moonlight.value||.91;break}
 night=Math.fround(night)
 let glow=1,sight=8.3
 for(const t of $havingAt($s2, 'torchTune')){glow=Math.fround(1.09*(t.torchTune.glow.value||1));sight=t.torchTune.sight.value||8.3;break}
 sight=Math.fround(sight)
 if(handset[3]!==glow||handset[0]!==want||handset[1]!==sight||handset[2]!==night){handset[3]=glow;handset[0]=want;handset[1]=sight;handset[2]=night;gpu.writeBuffer(handset)}
})
export const shader=`${glassFilm}

fn honeyBeam(core:f32)->vec3f{
 return mix(vec3f(1.64,.665,.172),vec3f(1.62,.94,.32),core)*max(.4,phonePath.w);
}
var<uniform> lanternHem:vec4f;
var<uniform> bellLens:array<vec4f,2>;
// Filter the hand lamp itself, after its shadow test. Dim the outer reflector,
// retain a slight amber lip and a feathered warm ivory hot spot.
fn lamp(l:Lamp)->vec3f{
 // Outdoors use the moving key; inside its direct term comes through the sashes only.
 if(bellFlash.w>0. && abs(l.range-54.)<.01 && abs(l.at.x)<12. && abs(l.at.z-47.)<8. && l.at.y<8.32 && distance(l.at+l.to*l.distance,boltWorld.xyz)<.12){return vec3f(0.);}
 if(abs(l.at.x)<12.1 && l.at.z>35.5 && l.at.z<64.4 && l.at.y>0. && abs(l.range-13.)<.01 && bellLens[0].w>.1 && distance(l.at,bellLens[0].xyz)<3.){
  let feather=1.-smoothstep(.91,.998,dot(-l.to,bellLens[1].xyz));
  return l.light*mix(vec3f(.048,.032,.017),vec3f(1.),smoothstep(.45,2.8,l.distance))*(1.-.74*feather);
 }
 if(abs(l.range-19.25)>.01 || bellLens[0].w<.5){
  // The ground-floor brickwork screens garden lamps; no unshadowed pools through it.
  if(abs(l.at.x)<11.96 && abs(l.at.z-47.)<7.96 && l.at.y>0. && l.at.y<4.2){
   let fixture=l.at+l.to*l.distance;
   if(abs(fixture.x)>11.74 || abs(fixture.z-47.)>7.74){return l.light*.045;}
  }
  return l.light;
 }
 let r=length(l.local.xy);
 let core=1.-smoothstep(.06,.247,r);
 let skirt=1.-smoothstep(.19,.515,r);
 let bevel=1.-smoothstep(.0,.046,abs(r-.335));
 let throwGain=1.+1.45*smoothstep(2.8,9.5,l.distance);
 let shape=.37+.34*skirt+(.91*core+.14*skirt)*throwGain+.095*bevel;
 let near=mix(.31,1.,smoothstep(.35,2.45,l.distance));
 return l.light*(1.-smoothstep(3.65,bellLens[1].w,l.distance))*near*shape*mix(vec3f(1.,.82,.49),vec3f(.992,.953,.84),core);
}

fn quickSky(d:vec3f)->vec3f{
 let h=max(d.y,0.);let a=smoothstep(.0,.41,h);
 let m=d-normalize(lunarAxis);let r=dot(m,m);
 let p=d.xz/(.43+h);let cloud=bellNoise(p*5.+vec2f(camera.time*.009,0.));
 let st=p*154.;let star=smoothstep(.987,1.,bellHash(floor(st)))*(1.-smoothstep(.04,.24,length(fract(st)-.5)));
 let light=.002/(.015+r)+.46*(1.-smoothstep(.0014,.00185,r))+star*.33;
 let zenith=vec3f(.002,.005,.014)+vec3f(.58,.78,1.)*(light*(1.-cloud*.74)+.014*cloud);
 return mix(vec3f(.017,.028,.043),zenith,a)+bellFlash.w*vec3f(.08,.13,.21)*(.42+cloud)+boltChannel(d,cloud)+stormMist(d);
}
fn sky(d:vec3f)->vec3f{if(gpuBenchmark>3.||phonePath.x>.5){return quickSky(d);}return bellSky(d);} fn wardInterior(d:vec3f)->vec3f{return mix(vec3f(.02,.028,.033),vec3f(.01,.017,.02),smoothstep(0.,.78,d.y));}
struct Lit {color:vec3f, at:vec3f, normal:vec3f, roughness:f32, metalness:f32, emissive:vec3f}
fn exposure(l:f32)->f32{return clamp(.092/max(.001,l),.97,1.43);}
fn eyeSeconds(brighter:bool)->f32{return select(1.32,.39,brighter);}
fn bloom(c:vec3f)->vec3f{return max(c-vec3f(1.),vec3f(0.))*.071;}
fn tonemap(c:vec3f)->vec3f{
 let grounds=smoothstep(8.,12.,camera.at.z)*(1.-smoothstep(35.,43.,camera.at.z))*(1.-smoothstep(16.,26.,camera.at.y));let surge=bellFlash.w;let a=max(c,vec3f(0.))*(1.+surge*(.91+grounds*.35)*smoothstep(-1.5,.18,camera.at.y)-grounds*.10);let v=a/(.91+.982*a);let peak=max(a.x,max(a.y,a.z));return mix(v,vec3f(dot(v,vec3f(.2126,.7152,.0722))),.15*smoothstep(.65,5.,peak));}
fn wardFinish(s:Lit)->vec3f{
 let p=s.at;let d=distance(p,camera.at);let n=s.normal;let r=max(s.roughness,.16+.19*smoothstep(3.,10.,d));let col=s.color;
 // The ward is gone. No tile seams or ceiling-strip reflections on the forest floor.
 return pbr(col,p,n,r,s.metalness,s.emissive)+col*vec3f(.008,.014,.018);
}
// Two opposed strata per axis. A stationary seed avoids temporal crawl.
fn farPair(c:vec3f,uv:vec2f)->vec3f{
 if(phonePath.x>.5 || camera.detail<.66){return c;}
 let d=depth(uv);
 if(d<8. || d>460.){return c;}
 let res=vec2f(camera.resolution.xy);
 let seed=fract(52.9829189*fract(dot(floor(uv*res),vec2f(.06711056,.00583715))));
 let axis=select(vec2f(1.,0.),vec2f(1.,1.),seed>.64);
 var sum=c*2.5;var w=2.5;
 for(var i=0;i<4;i++){
  let dir=select(axis,vec2f(-axis.y,axis.x),i>=2);
  let st=clamp(uv+dir*select(-1.,1.,i%2==0)/res,vec2f(0.),vec2f(1.));
  let delta=abs(depth(st)-d);
  let wt=1.-smoothstep(.012*d,.064*d,delta);
  sum+=scene(st).rgb*wt;w+=wt;
 }
 return mix(c,sum/w,.83*smoothstep(8.,28.,d));
}
// A rainlit silhouette behind a single physical opening, not a screen ghost.
${projectedRain}
fn emptySash(image:vec3f,uv:vec2f)->vec3f{
 let eye=camera.at;
 let xy=(uv-.5)*vec2f(camera.resolution.x/camera.resolution.y,-1.)*(2.*tan(camera.fov*.5));
 let ray=normalize(camera.forward+camera.right*xy.x+camera.up*xy.y);
 let d=depth(uv);
 let p=eye+ray*d;
 let power=bellFlash.w;
 let gap=shadowCast[1].w;
 var result=image;
 // A short, cold bounce on the reveals, frames and the immediate surroundings.
 // Distance to the nearest real pane on each facade; no light below the slab.
 if(abs(p.x)<13.6 && abs(p.z-47.)<9.6 && p.y>.06 && p.y<8.3){
  let ax=abs(p.x);let az=abs(p.z-47.);
  let high=p.y>4.19;
  let off=abs(p.y-select(2.19,6.29,high));
  let rise=max(0.,off-1.13);
  let side=abs(abs(az-4.)-2.);
  var face=min(abs(ax-6.5),abs(ax-10.));
  if(high && p.z<47.){face=min(face,abs(ax-1.565));}
  let wing=vec2f(ax-12.,max(0.,side-.71));
  let endWall=vec2f(az-8.,max(0.,face-.71));
  var rr=min(dot(wing,wing),dot(endWall,endWall))+rise*rise;
  if(gap>.08 && p.z<43. && !high){
   let jamb=vec3f(max(0.,ax-gap),max(0.,abs(p.y-1.61)-1.46),p.z-39.);
   rr=min(rr,dot(jamb,jamb)/max(.1,gap));
  }
  let spill=(1.-smoothstep(2.,9.,rr))/(1.+2.4*rr);
  let toBolt=normalize(boltWorld.xyz-p);
  let incidence=max(0.,select(sign(p.x)*toBolt.x,sign(p.z-47.)*toBolt.z,dot(endWall,endWall)<dot(wing,wing)));
  result+=power*spill*vec3f(.067,.125,.215)*(.28+.87*incidence)*(.43+2.6*sqrt(max(image,vec3f(0.))));
  if(ax<11.97 && az<7.97){result+=power*stormPool(p,image,gap,uv,ray);}
 }
 let o=shadowCast[0].xyz;let n=shadowCast[1].xy;
 let door=shadowCast[1].z>.5;
 let denom=dot(ray.xz,n);
 if(abs(shadowCast[0].w)<.5 || abs(denom)<.08){return result;}
 let dist=dot(o.xz-eye.xz,n)/denom;
 if(dist<.05 || dist>d+.022/abs(denom)){return result;}
 let hit=eye+ray*dist-o;
 let tangent=vec2f(-n.y,n.x);let x=dot(hit.xz,tangent);
 let halfW=select(.72,min(1.15,gap),door);let halfH=select(1.16,1.45,door);
 if(abs(x)>halfW || abs(hit.y)>halfH){return result;}
 let bar=min(abs(x),abs(hit.y));
 let open=smoothstep(0.,.055,min(halfW-abs(x),halfH-abs(hit.y)))*select(smoothstep(.029,.048,bar),1.,door);
 let h=(hit.y+halfH)/(2.*halfH);
 // Rain stays at the surface while the shape is held behind it.
 let paneUV=vec2f(x,hit.y)/halfH;
 let wet=select(1.,0.,door);
 let wav=bellNoise(paneUV*vec2f(27.,5.));
 let filmGrain=bellNoise(paneUV*vec2f(97.,34.));
 // Old panes break the channel into uneven vertical runnels. Anchor
 // these in pane metres and retire fine glints at grazing angles.
 let footprint=dist*2.*tan(.5*camera.fov)*448./(halfH*camera.resolution.y*max(.31,abs(denom)));
 let detailWet=wet*(1.-smoothstep(3.,8.,footprint))*smoothstep(.22,.68,camera.detail);
 let rill=bellNoise(paneUV*vec2f(88.,3.7)+wav*.69);
 let trail=smoothstep(.73,.91,rill)*detailWet;
 let beadGrid=paneUV*vec2f(54.,36.);
 let cell=floor(beadGrid);
 let seed=bellHash(cell);
 let dr=fract(beadGrid)-.25-.5*vec2f(seed,bellHash(cell.yx+.27));
 let bead=detailWet*smoothstep(.53,.91,seed)*(1.-smoothstep(.036,.168,length(dr*vec2f(1.,1.18))));
 let bend=wet*(vec2f(wav,filmGrain)-.5)*vec2f(.013,.005)+dr*bead*.115+vec2f(.009*trail,0.);
 let key=boltWorld.xyz-eye-ray*dist;
 let slope=vec2f(dot(key.xz,tangent),key.y)/max(.1,-dot(n,key.xz));
 let glimpse=glimpseWeight();
 var shade=0.;
 if(glimpse>0.){shade=glimpse*lizUmbra(vec2f(x,hit.y)+bend*halfH,halfH,slope,footprint,0.);}
 let scatter=wet*(.002+.009*filmGrain+.005*wav+.109*bead+.028*trail);
 // Colour burns towards silver in the channel and cools back down as
 // the flash fades. Attenuate the sight beyond, not the front rain film.
 let channel=1./(1.+2.4*dot(ray-normalize(key),ray-normalize(key)));
 let hot=power*channel;
 let bright=clamp(.54+.33*h+.28*slope.x*paneUV.x+.18*bellNoise(paneUV*5.)+.07*wav,.46,1.19);
 let glass=mix(vec3f(.193,.326,.527),vec3f(.65,.8,.96),hot*hot)*bright;
 let pass=power*open;
 let rain=vec3f(.55,.76,.96)*scatter*(.44+.56*channel);
 // Obscure distant branches separately from the intensity of lightning.
 // A weaker bolt should not turn her into transparent blue smoke.
 let cover=shade*(1.61-.61*shade)*open*smoothstep(0.,.39,power);
 let back=result*(1.-pass*.165)*(1.-cover);
 let bloom=vec3f(.006,.012,.019)*shade*wet*(.32+.51*wav+.4*(1.-h));
 let veil=glass*(1.-shade)*mix(1.,1.-.24*shade,wet);
 return back+pass*(veil+rain+bloom);
}
// Rain print: subtract the yellow-brown cast of the overcast verge. Keep
// the filament and torch whites neutral and the reds in their own range.
fn negativeStock(rgb:vec3f,range:f32,woods:f32)->vec3f{
 let Y=dot(rgb,vec3f(.2126,.7152,.0722));
 let flame=smoothstep(.043,.27,rgb.r-rgb.b);
 let mid=smoothstep(.005,.21,Y);
 let silver=mix(vec3f(.57,.82,.99),vec3f(.82,.957,1.06),mid);
 let rain=mix(vec3f(Y),rgb,.63+.21*mid)*silver;
 let ink=mix(.61,1.07,smoothstep(.003,.145,Y));
 let stock=rain*ink/(1.+.23*Y)+vec3f(.00024,.00056,.00092);
 let gold=rgb*vec3f(.97,.893,.81)/(1.+.16*Y);
 let print=mix(stock,gold,flame);
 return mix(rgb,print,woods*(1.-.72*bellFlash.w)*(.93-.12*range));
}
fn post(c:vec3f,uv:vec2f)->vec3f{
 if(roadFilm[0].x>.5 && roadFilm[0].y<31.45){return cabinImage(c,uv);}
 let q=uv-.5;
 let hall=min(12.-abs(camera.at.x),8.-abs(camera.at.z-47.));
 let back=min(4.65-abs(camera.at.x),4.65-abs(camera.at.z-59.4));
 let interior=smoothstep(-4.,4.,max(hall,back))*(1.-smoothstep(10.,12.,camera.at.y));
 // Extinction after exposure and bloom. It limits what the eye can resolve,
 // not the power of the torch. Blend at the front door, not across internal walls.
 let eye=camera.at;
 let vault=min(min(eye.x+18.8,4.7-eye.x),min(eye.z-45.65,64.8-eye.z));
 let down=max(vault,min(9.7-abs(eye.x),7.86-abs(eye.z-47.45)));
 let occupied=max(min(max(hall,back),min(eye.y+.52,14.2-eye.y)),min(down,-eye.y-.12));
 let weight=smoothstep(-.15,.29,occupied)*smoothstep(38.78,40.24,eye.z);
 // For an unobstructed ray through the front doors, only the portion
 // inside the hall sees the deep interior extinction, not the whole drive.
 var driveView=0.;
 if(eye.z>=38.75 && eye.z<48. && abs(eye.x)<10. && eye.y>.05 && eye.y<4.){
  let planeD=vec2f(q.x*camera.resolution.x/camera.resolution.y,-q.y)*(2.*tan(camera.fov*.5));
  let dirD=normalize(camera.forward+camera.right*planeD.x+camera.up*planeD.y);
  let crossing=max(0.,eye.z-39.)/max(.001,-dirD.z);
  let gateD=eye+dirD*crossing;
  let holeD=min(1.32-abs(gateD.x),min(gateD.y,3.24-gateD.y));
  driveView=smoothstep(-.14,.08,holeD)*smoothstep(.05,.4,-dirD.z)*smoothstep(.1,.68,depth(uv)-crossing)*(1.-smoothstep(.15,9.,crossing));
 }
 var through=1.;
 if(weight>.0){
  let unlit=1.-smoothstep(.001,.045,bellLens[0].w);
  let stop=max(5.,phonePath.y)*(1.-.064*unlit);
  let rangeD=depth(uv);
  let opacity=smoothstep(stop*.46,stop,rangeD);
  through=(1.-weight*(1.-driveView)*opacity*(1.34-.34*opacity))*(1.-.24*unlit*weight*(1.-driveView));
  let nearIndoor=weight*(1.-driveView)*(1.-smoothstep(4.2,7.5,rangeD));
  let closeExposure=1.-.39*nearIndoor;
  through*=closeExposure;
  if(through<=.0001){return vec3f(0.);}
 }
 var image=farPair(c,uv);
 // Only the upstairs nursery. Integrate the west window projection up to
 // the first visible surface, so cot rails and the door cut into the light.
 if(camera.space==1u && eye.x> -12. && eye.x< -4.5 && eye.z>39. && eye.z<48.2 && eye.y>4.16 && eye.y<8.26){
  let plane=vec2f(q.x*camera.resolution.x/camera.resolution.y,-q.y)*(2.*tan(camera.fov*.5));
  let ray=normalize(camera.forward+camera.right*plane.x+camera.up*plane.y);
  let n=select(15,7,phonePath.x>.5 || camera.detail<.55);
  let ds=min(depth(uv),10.)/f32(n);
  let jitter=.25+.5*bellHash(floor(uv*camera.resolution));
  var glow=0.;
  for(var i=0;i<n;i++){
   let p=eye+ray*((f32(i)+jitter)*ds);
   let reach=p.x+11.88;
   let u=abs(abs(p.z-.29*reach-43.)-2.);
   let h=abs(p.y+.462*reach-6.29);
   let pen=.075+.065*reach;
   let edge=min(min(46.93-p.z,p.y-4.2),min(reach,6.84-reach));
   let sheet=(1.-smoothstep(.57-pen,.71+pen,u))*(1.-smoothstep(1.04-pen,1.22+pen,h));
   let window=sheet*(.55+.45*smoothstep(.015,.12+pen,min(u,h)));
   let z=p.z-39.14;
   let offset=abs(abs(p.x-.41*z+8.25)-1.75);
   let high=abs(p.y+.62*z-6.29);
   let beam=(1.-smoothstep(.45,.74+.058*z,offset))*(1.-smoothstep(.87,1.24,high));
   let frame=.5+.5*smoothstep(.01,.16,min(offset,high));
   glow+=smoothstep(0.,.35,edge)*(.64*window/(1.+reach*reach*.16)+beam*frame*smoothstep(0.,.22,z)*.84/(1.+z*z*.25));
  }
  let drift=bellNoise((eye+ray*3.).yz*1.48+vec2f(camera.time*.042,0.));
  image+=vec3f(.009,.016,.026)*glow*ds*(.81+.38*drift)*(1.+bellFlash.w*1.7);
 }
 // Mist hangs between the graves, not on the lens. Apply once per visible
 // pixel across both lighting paths, keeping the near field free of haze.
 let chapel=min(3.34-abs(eye.x+20.),4.48-abs(eye.z-39.));
 let park=max(abs(eye.x+2.)-36.,abs(eye.z-26.)-45.);
 let outside=(1.-smoothstep(0.,14.,park))*smoothstep(-.18,.81,eye.y)*(1.-smoothstep(13.,24.,eye.y))*max(driveView*smoothstep(38.75,39.,eye.z),1.-smoothstep(-1.2,.0,max(max(hall,back),chapel)));
 if(camera.space==1u && outside>.001){
  let metres=min(76.,depth(uv));
  let fade=smoothstep(6.,26.,metres);
  let cold=vec3f(.808,.961,1.087);
  // Soft shoulder on the woods, preserving lanterns and flash of lightning
  let woods=(1.-smoothstep(9.,24.,eye.z))*outside*smoothstep(31.5,35.,roadFilm[0].y);
  image=negativeStock(image,fade,woods);
  let warm=smoothstep(.027,.23,image.r-image.b);
  image*=mix(vec3f(1.),max(.6,phonePath.z)*mix(vec3f(.981,1.,1.012),cold,fade),outside*(1.-.68*warm));
  if(fade>.001){
   let plane=vec2f(q.x*camera.resolution.x/camera.resolution.y,-q.y)*(2.*tan(camera.fov*.5));
   let ray=normalize(camera.forward+camera.right*plane.x+camera.up*plane.y);
   let at=eye+ray*min(30.,metres);
   let low=1.-smoothstep(.15,7.4,at.y);
   let hollow=at.xz*vec2f(.107,.127)+vec2f(camera.time*.019,0.);
   let bank=bellNoise(hollow);
   var veil=bank;
   if(camera.detail>.48 && phonePath.x<.5){veil=.69*bank+.31*bellNoise(hollow*3.1+vec2f(at.y*1.43,at.y*.63)+camera.time*.022);}
   let layer=low*(.39+.61*smoothstep(.19,.8,veil));
   let haze=outside*fade*(.112+.57*layer+woods*.29*low)*(1.-.82*warm)*(1.-smoothstep(.16,.42,ray.y));
   let mist=mix(vec3f(.033,.049,.062),vec3f(.014,.031,.047),woods)*(.68+.59*veil+bellFlash.w*1.8);
   image=mix(image,mist,haze);
  }
  let court=(1.-smoothstep(10.,18.,abs(eye.x)))*smoothstep(6.,13.,eye.z)*(1.-smoothstep(35.,39.2,eye.z));
  image*=mix(vec3f(1.),vec3f(.64,.68,.73),court*outside*(1.-.72*warm));
 }
 let wake=select(1.,smoothstep(33.91,36.42,roadFilm[0].y)*(1.-.78*smoothstep(34.74,35.03,roadFilm[0].y)*(1.-smoothstep(35.15,35.75,roadFilm[0].y))),roadFilm[0].x>.5);
 if(bellFlash.w>0. && camera.space==1u && abs(eye.x)<26. && abs(eye.z-47.)<24.){image=emptySash(image,uv);}
 return wake*signalOver(image,uv)*mix(1.04-.89*dot(q,q),1.,interior)*through;
}
// A camera-coaxial reflector contribution on the visible surface. Unlike a hand shadow
// this uses the first visible surface along the player's line of sight, so walls still occlude it.
fn blackHall(s:Lit,base:vec3f)->vec3f{
 // Veil's matte pigment: no constant torch pedestal over the black hair or sockets.
 // Matte black fibre: keep the actual light direction, compress hot spots
 // by pigment so a torch cannot bleach broad roots gold between filaments.
 if(abs(s.metalness-.000138)<.0000003){
  let eye=camera.at-s.at;let d=max(.01,length(eye));let dir=eye/d;
  let aim=smoothstep(.921,.994,dot(-dir,bellLens[1].xyz));
  let beam=bellLens[0].w*aim*(1.-smoothstep(3.65,max(4.,bellLens[1].w),d));
  let facing=abs(dot(dir,s.normal));
  let silk=.36+.65*pow(1.-min(facing,1.),2.)+beam*(.23+.53*facing)/(1.+.17*d*d);
  return s.color*(silk+base/(base+vec3f(.055))*.88);
 }
 let veilPigment=abs(s.metalness-.000137)<.0000004;
 let p=s.at;let hull=min(max(abs(p.x)-11.95,abs(p.z-47.)-7.97),max(abs(p.x)-4.62,abs(p.z-59.36)-4.57));
 if(hull>=.01||p.y>11.3||p.y< -4.1){
 if(p.y< -4.1 || camera.at.y>26.){return base;}
 let ray=p-camera.at;let dist=max(.01,length(ray));let aim=dot(ray/dist,bellLens[1].xyz);
 let spot=(.28*smoothstep(.856,.987,aim)+.72*smoothstep(.951,.995,aim))*bellLens[0].w*(1.-smoothstep(14.,23.,dist));
 let facing=max(.0,dot(-ray/dist,s.normal));
 let facade=step(35.7,p.z)*step(p.z,64.34)*step(abs(p.x),12.54)*step(-.15,p.y);
 let guide=spot*mix(vec3f(1.),vec3f(.41,.32,.23),facade*(1.-smoothstep(.4,2.8,dist)))*(1.-.49*facade*smoothstep(3.,11.,dist))*vec3f(1.,.864,.608)*select((.017+s.color)*(.48+.52*facing),s.color*(.07+.21*facing*facing),veilPigment)*52./(7.2+.173*dist*dist);
 if(distance(p.xz,vec2f(-9.31,22.05))<.49 && p.y<2.85 && p.y>.52){
  let grazing=.11+.89*facing*facing;
  let diffuse=vec3f(1.,.864,.608)*s.color*spot*grazing*6./(5.+.29*dist*dist);
  return base*(1.-.93*spot)+diffuse+vec3f(.001,.0015,.0021);
 }
 let lantern=max(smoothstep(.025,.21,base.r-base.b),smoothstep(.04,.39,length(s.emissive)));
 let yardAir=smoothstep(10.,15.,p.z)*(1.-smoothstep(31.,39.,p.z))*(1.-smoothstep(24.,34.,abs(p.x)));
 let mist=smoothstep(10.,43.,dist);
 // Keep the veil in front of the house thin enough to see the stone mouldings.
 let shell=max(abs(p.x)-12.7,abs(p.z-47.)-8.62);
 let manor=(1.-smoothstep(.25,2.5,shell))*smoothstep(.0,.5,p.y)*(1.-smoothstep(38.,59.,dist));
 // Limit additive mist at range: bellFinish already mixes in the horizon there.
 let heightBand=1.-smoothstep(1.,10.,p.y);
 let air=vec3f(.0027,.0036,.0051)+vec3f(.004,.007,.011)*mist*(.55+.45*heightBand)*(1.-smoothstep(31.,61.,dist));
 // Stable ground illumination under the drive lamps. No moving shadow-map boundary on wet gravel.
 let groundMask=(1.-smoothstep(.05,.18,abs(p.y)))*smoothstep(.35,.8,s.normal.y)*yardAir;
 let gasD=vec3f(abs(p.x)-2.35,p.y-2.39,p.z-26.25);
 let stoneLight=s.emissive+s.color*(vec3f(.047,.061,.091)+vec3f(.54,.65,.89)*bellFlash.w+vec3f(1.,.49,.19)*1.16/(1.+dot(gasD,gasD)));
 var night=mix(base,stoneLight,groundMask)*mix(.64,1.,max(lantern,spot))+air*(1.-.76*manor)*(1.-yardAir*.47*(1.-smoothstep(18.,36.,dist)));
 // Rain sheen confined to upper faces on the drive. Reflected sky and lantern pools.
 if(yardAir>.0 && (p.z<35.||abs(p.x)>4.1) && p.y<.13 && p.y>-.24 && s.normal.y>.68 && dist<26.){
  let damp=smoothstep(.36,.73,bellNoise(p.xz*1.26)+.15*bellNoise(p.xz*5.4))*yardAir*smoothstep(.68,.99,s.normal.y)*(1.-smoothstep(16.,26.,dist));
  let skyRay=reflect(ray/dist,normalize(mix(s.normal,vec3f(0.,1.,0.),.79)));
  let gloss=.04+.44*pow(1.-facing,4.);
  let patch=p.xz+skyRay.xz*(max(.0,2.45-p.y)/max(.13,skyRay.y));
  var delta=(patch-vec2f(-14.,20.))*vec2f(.7,1.45);
  for(var k=0;k<5;k++){
   let lampPos=array<vec2f,5>(vec2f(14.,21.),vec2f(19.75,33.),vec2f(-18.48,30.),vec2f(-2.35,26.25),vec2f(2.35,26.25))[k];
   let test=(patch-lampPos)*vec2f(.91,.91);
   if(dot(test,test)<dot(delta,delta)){delta=test;}
   let poolD=p.xz-lampPos;
   night+=yardAir*vec3f(.025,.012,.0034)*(.34+3.*s.color)*exp(-dot(poolD,poolD)*.153)*smoothstep(.68,.94,s.normal.y);
  }
  let pool=1./(1.+dot(delta,delta));
  night=mix(night,night*.78+gloss*(vec3f(.046,.085,.149)+vec3f(.42,.204,.063)*pool*pool),damp);
 }
 if(manor>0.){
  let key=normalize(vec3f(-.79,.55,-.26));let n=s.normal;
  let moon=max(dot(n,key),0.);
  let lip=abs(fract((p.y-.12)/4.1)-.947);
  let eave=1.-.59*exp(-lip*26.);
  let lampDelta=vec3f(abs(p.x)-2.18,p.y-2.31,p.z-38.33);
  let lampFall=1./(1.+dot(lampDelta,lampDelta)*1.26);
  let porch=lampFall*lampFall*4.9;
  let hue=s.color;
  let wash=hue*(vec3f(.026,.037,.064)+vec3f(.093,.15,.245)*moon)*eave;
  let gas=(hue+.008)*vec3f(1.,.48,.18)*porch;
  let glint=pow(max(0.,dot(reflect(ray/dist,n),key)),18.)*(1.-s.roughness);
  let slate=vec3f(.08,.14,.25)*glint;
  night+=manor*(wash+gas+slate)*(1.-.8*spot);
 }
 let court=1.-smoothstep(0.,4.,max(abs(p.x+34.)-7.,abs(p.z-15.)-6.));
 let beam=guide*mix(vec3f(1.),(s.color+.003)/(s.color+.032)*(.23+.54*facing)*(1.-.54*s.metalness),court);
 // Raking torch on the grounds: wet hollows absorb the diffuse beam, not the sky reflection.
 let mudMask=yardAir*(1.-smoothstep(.058,.083,abs(p.y)))*smoothstep(.48,.8,s.normal.y);
 let bounce=clamp(.24+3.5*s.color.g+.34*s.roughness,.29,1.04);
 return night*(1.-.17*court)+beam*mix(1.,bounce,mudMask)/(1.+.65*beam);
 }
 let v=p-camera.at;let d=max(.01,length(v));let dir=v/d;
 let axial=dot(dir,bellLens[1].xyz);
 let radius=sqrt(max(.0,2.*(1.-axial)));
 let cone=1.-smoothstep(.052,.356,radius);
 let halo=1.-smoothstep(.17,.523,radius);
 let ring=exp(-pow(abs(radius-.22)*56.,2.));
 let mask=bellLens[0].w*smoothstep(.05,.28,d)*(1.-smoothstep(3.65,bellLens[1].w,d));
 let focus=(.71*cone+.28*halo+.009*ring)*mask;
 let cosN=clamp(dot(s.normal,-dir),.0,1.);
 let fall=14.25/(3.5+d*d*.208);
 let light=honeyBeam(cone)*fall*(.19+.81*cosN);
 let rim=clamp(length(s.emissive)*3.7,0.,1.);
 // Preserve high-contrast lunar edge hits while the gallery remains unpowered.
 let silverEdge=smoothstep(.014,.095,base.b)*smoothstep(.001,.029,base.b-base.r);
 let overhead=smoothstep(.8,4.65,p.y)*(1.-smoothstep(8.,9.,p.y));
 let darkness=mix(.165+overhead*.074,.43,max(rim,silverEdge*.78));
 let silhouette=vec3f(.00042,.00068,.0012)*smoothstep(2.,13.,d);
 let strike=bellFlash.w;
 let moon=.117+strike*1.43;
 let source=max(rim,smoothstep(.14,.62,base.r)*smoothstep(.03,.12,base.r-base.b));
 // Screen residual outdoor bounce near wing windows, never the fire or torch.
 let screened=smoothstep(8.65,11.,abs(p.x))*(1.-smoothstep(4.07,4.24,p.y))*(1.-max(rim,focus));
 let outLight=base*(1.-.87*screened)*mix(darkness*mix(moon,1.,source),.57,focus)+silhouette*moon+focus*light*(s.color*(1.-s.metalness*.55)+select(vec3f(.018,.011,.005),vec3f(.0001),veilPigment));
 // Integrate a thin suspension only as far as the first visible surface.
 let interior=smoothstep(-4.,4.,min(11.93-abs(camera.at.x),7.93-abs(camera.at.z-47.)));
 let path=1.-exp(-.193*max(d-.52,0.));
 let drift=camera.at+min(d*.58,3.6)*dir;
 let curl=bellNoise(drift.xy*vec2f(1.19,2.45)+drift.z*vec2f(.44,.72)+camera.time*vec2f(.045,-.031));
 let backscatter=(.71+1.02*curl)*path*interior;
 // Secondary diffuse off the cold gallery wall; keep it out of the cellar.
 let windowFall=1./(1.+.014*(p.z-40.)*(p.z-40.)+.051*p.x*p.x);
 let bounced=overhead*windowFall*(.28+.54*max(0.,s.normal.y)+.21*max(0.,-s.normal.z));
 let skim=1.-cosN;
 let trace=(s.color*vec3f(.099,.165,.261)+vec3f(.007,.013,.021)*skim*skim)*bounced;
 // Low, indirect light with a gentle shoulder so torch highlights stay local.
 let fill=(.66+.34*s.normal.y)*(.95-.38*smoothstep(5.,17.,d))*(1.-smoothstep(.018,.11,length(outLight)));
 // Return from the entry windows: the upper landing and side recesses receive less.
 let gallery=smoothstep(.04,.65,p.y+1.)*(1.-smoothstep(7.8,8.3,p.y))*smoothstep(38.,40.,p.z)*(1.-smoothstep(54.,55.,p.z));
 let sashLight=windowFall*(.29+.71*clamp(.72*s.normal.y-.68*s.normal.z,0.,1.));
 let bounce=(s.color*vec3f(.062,.074,.096)+vec3f(.0016,.0021,.003))*fill*mix(1.,.23+.91*sashLight,gallery);
 var ambient=bounce*moon+outLight*(1.-.031*backscatter)*mix(1.,.62+.38*sashLight,gallery*(1.-max(rim,focus)))+trace*moon*(1.-.43*gallery)+backscatter*(moon+focus)*(1.-.66*gallery)*(vec3f(.0015,.0019,.0025)+vec3f(.012,.010,.009)*focus);
 // Dust lit from the side of the beam, damp corners beneath the skirting.
 let catchAir=backscatter*focus*vec3f(.068,.031,.0078)*phonePath.w*(.29+.71*curl);
 let seam=abs(fract((p.y-.12)/4.1+.5)-.5)*4.1;
 let joint=(1.-smoothstep(.0,.33,seam))*(1.-abs(s.normal.y));
 ambient=ambient*(1.-.37*joint)+catchAir+gallery*trace*.041;
 // A restrained satin lobe rides the beam without lifting the room's blacks.
 let finish=1.-s.roughness;
 let stripe=pow(cosN,6.+finish*56.)*finish*finish;
 ambient+=vec3f(1.,.84,.69)*stripe*focus*fall*(.022+.13*s.metalness);
 // Outdoor sightlines through an open door still travel through the same foreground air.
 let yard=1.-smoothstep(35.,43.,camera.at.z);
 let depth=smoothstep(1.,30.,d);
 let haze=vec3f(.0036,.0055,.0083)*depth;
 let gasDelta=vec3f(abs(p.x)-2.18,p.y-2.31,p.z-38.33);
 let spill=1./(1.+dot(gasDelta,gasDelta));
 ambient+=housePools(s,-dir,d);
 // Nursery: project the two west sashes onto the actual room surfaces.
 if(p.x< -4.61 && p.z<47. && p.y>4.16 && p.y<8.26){
  let reach=max(0.,p.x+11.88);
  let u=abs(abs(p.z-.29*reach-43.)-2.);
  let h=abs(p.y+.462*reach-6.29);
  let pen=.012+.012*reach;
  let sheet=(1.-smoothstep(.60-pen,.65+pen,u))*(1.-smoothstep(1.12-pen,1.19+pen,h));
  let bar=min(min(u-.039,h-.047),min(abs(u-.39)-.024,abs(h-.615)-.028));
  let pattern=sheet*(.09+.91*smoothstep(-pen,pen,bar));
  let strike=bellFlash.w;
  let incidence=max(0.,dot(s.normal,normalize(vec3f(-1.,.462,-.29))));
  let cold=vec3f(.42,.72,1.15);
  let frost=(s.color+.006)*cold*(.07+.93*incidence)*pattern*(.105+.31*strike)/(1.+reach*.17);
  let reflected=cold*(s.color+.013)*strike*.28*(.58+.42*s.normal.y);
  let quiet=ambient*mix(vec3f(.46,.53,.65),vec3f(.96,.92,.9),max(focus,rim));
  return quiet+frost+reflected;
 }
 return ambient*mix(.65,.98,max(focus,rim))+yard*(haze+s.color*vec3f(.94,.48,.21)*spill*spill*2.);
}
// Local weathering before light transport. Keep polished metal, glass and lamps distinct.
fn timeworn(s:Lit)->Lit{
 var m=s;
 let p=s.at;let a=abs(p.x);
 let estate=max(max(a-19.2,abs(p.z-48.)-17.4),abs(p.y-4.5)-9.);
 let d=distance(p,camera.at);
 if(estate>0.||d>29.||length(s.emissive)>.006||s.roughness<.115){return s;}
 let n=abs(s.normal);
 let q=select(select(p.xy,p.zy,n.x>n.z),p.xz,n.y>max(n.x,n.z));
 let lod=clamp(log2(max(1.,d*.68/max(.48,camera.detail))),0.,6.);
 let layer=textureSampleLevel(estateLime,repeatSampler,q*.537,lod).rgb;
 let pits=clamp((layer.g-.245)*3.6,-.67,.83);
 let outside=max(a-11.84,abs(p.z-47.)-7.9);
 let exposureWet=smoothstep(-.18,.33,outside)*smoothstep(-.4,.12,p.y);
 let damp=max(exposureWet,1.-smoothstep(-4.,-2.5,p.y));
 let facing=1.-abs(dot(normalize(camera.at-p),s.normal));
 let fade=1.-smoothstep(9.,29.,d);
 let rough=smoothstep(.33,.76,s.roughness);
 let ferrous=smoothstep(.29,.59,s.metalness);
 var streak=0.;
 if(camera.detail>.36&&d<13.){
   let pull=textureSampleLevel(estateLime,repeatSampler,q*vec2f(1.43,.128)+vec2f(.21,.43),lod+.46).r;
   streak=clamp((.274-pull)*4.8,0.,.8)*(1.-n.y)*(1.-smoothstep(8.,13.,d));
 }
 let v=(pits*(.28+.45*rough+.26*ferrous)-streak*(.14+.52*damp))*fade;
 let ox=ferrous*max(0.,-v);
 m.color=s.color*clamp(vec3f(1.+v)+vec3f(-.32,.18,.31)*ox,vec3f(.47),vec3f(1.44));
 let floorR= .13+.21*smoothstep(4.,18.,d);
 m.roughness=clamp(s.roughness-.155*v+.21*ox-damp*.126*(1.-rough*.6),floorR,1.);
 // Clean indoor surfaces keep their own grain and finish, not the outdoor lime crust.
 let room=min(max(a-11.956,abs(p.z-47.)-7.96),max(a-4.52,abs(p.z-59.36)-4.46));
 if(room<0. && p.y> -4.05 && p.y<11.4){
  let rag=textureSampleLevel(estateFilth,repeatSampler,q*.43,lod).rgb;
  let seam=1.-smoothstep(.03,.42,min(-room,abs(a-4.6)));
  let powder=(.018+.14*seam)*smoothstep(.24,.73,rag.r+.21*rag.b)*max(0.,s.normal.y);
  m.color=mix(s.color*(1.+.18*v-.13*rag.g),vec3f(.24,.184,.132),powder);
  m.roughness=mix(s.roughness,.77,powder);return m;
 }
 return m;
}
// Keep local PBR, shadowed pools and skin. At the low end use a single moon
// and smooth lantern falloff for the exterior beyond the hand lamp's core.
fn estateBudget(s:Lit,d:f32)->vec3f{
 let p=s.at;let v=(camera.at-p)/max(.001,d);let n=s.normal;
 let sky=.45+.55*max(0.,dot(n,normalize(lunarAxis)));
 let aim=smoothstep(.89,.995,dot(-v,bellLens[1].xyz))*bellLens[0].w*(1.-smoothstep(14.,23.,d));
 let face=max(0.,dot(n,v));let torch=aim*(.48+.52*face)*52./(7.2+.173*d*d);
 let q=vec3f(abs(p.x)-2.35,p.y-2.4,min(abs(p.z-26.25),abs(p.z-38.33)));
 let glow=mix(.24,.89,smoothstep(30.,34.,p.z))/(1.+dot(q,q)*.67);
 let c=s.emissive+s.color*(vec3f(.028,.049,.085)*sky+vec3f(.48,.59,.8)*bellFlash.w*sky+vec3f(1.,.48,.18)*glow)+vec3f(.003,.004,.006)+(s.color+.017)*vec3f(1.,.864,.608)*torch;
 return mix(c,distantAir(p),smoothstep(14.,62.,d)*.89);
}
var<uniform> phonePath:vec4f;
// Reflected cool light under each sash, interrupted by muntins. Restrict to the real rooms.
// Locally reflected torch and broad transom. Range limited to the current bay.
fn panelReturn(s:Lit,v:vec3f,d:f32)->vec3f{
 let p=s.at;let n=s.normal;let a=abs(p.x);
 let bay=1.-smoothstep(4.16,4.58,a);
 let above=smoothstep(3.82,4.38,p.y);
 let reach=1.-smoothstep(3.4,7.9,d);
 let beam=bellLens[0].w*smoothstep(.37,.96,dot(-v,bellLens[1].xyz));
 let face=clamp(dot(n,v),0.,1.);
 let wall=select(11.85-a,4.52-a,bay>.5);
 let seam=abs(fract((p.y-.12)/4.1+.5)-.5)*4.1;
 let crevice=.46+.54*smoothstep(.02,.32,min(abs(wall),seam+.3*abs(n.y)));
 let soft=clamp(.52+.31*n.y-.23*n.z,.12,1.);
 let high=1.-smoothstep(7.9,8.8,p.y);
 let cold=vec3f(.054,.105,.177)*mix(.33,1.,bay)*soft*(.72+.28*above)*high;
 let oak=vec3f(.105,.058,.026)*beam*(.37+.63*face);
 let gloss=1.-clamp(s.roughness,0.,1.);
 let r=reflect(-v,n);let pane=vec2f(r.x,r.y-.42)*vec2f(2.8,5.);
 let sky=1./(1.+dot(pane,pane));
 let rim=(.09+.91*(1.-face)*(1.-face))*gloss*gloss;
 let glint=vec3f(.046,.081,.139)*rim*(.17+sky*max(0.,-r.z)*bay)*high;
 return ((s.color+vec3f(.005))* (cold+oak)+glint)*crevice*reach*(1.-smoothstep(.08,.4,length(s.emissive)));
}
fn housePools(s:Lit,v:vec3f,d:f32)->vec3f{
 if(d>=14.){return vec3f(0.);}
 let p=s.at;let n=s.normal;let side=abs(p.x);let att=1.-smoothstep(8.19,8.8,p.y);
 let storey=select(0.,4.1,p.y>4.2);
 let reach=max(.0,11.87-side);
 let sideCut=abs(abs(p.z-.23*reach-47.)-4.);
 let mull=abs(sideCut-2.);
 let row=abs(p.y+.48*reach-2.19-storey);
 let softness=.05+.041*reach;
 let pane=(1.-smoothstep(.6-softness,.76+softness,mull))*(1.-smoothstep(.99,1.26+softness,row));
 let crossB=.24+.76*smoothstep(.014,.046+softness,min(mull,row));
 let lightVec=normalize(vec3f(sign(p.x),.48,-.23));
 let fall=smoothstep(5.1,7.6,side)*att*(1.-smoothstep(4.6,6.8,reach));
 // The lower sashes transmit a trace of blue and a muted storm flash.
 // Do not attenuate the pendant, the stove or the player's torch.
 let moonB=vec3f(.30,.55,.9)*mix(.017+.08*bellFlash.w,.106+.19*bellFlash.w,smoothstep(4.12,4.32,p.y));
 let rim=1.-max(0.,dot(n,v));let grainB=1.-s.roughness;
 let sheenB=grainB*grainB*(.08+.53*rim*rim);
 let cool=moonB*fall*(pane*crossB+.065)*(.21+.79*max(dot(n,lightVec),0.))*(s.color+sheenB*.13);
 let shadeD=vec3f(-8.46,2.43,50.61)-p;let r2=dot(shadeD,shadeD);
 let milk=(1.-smoothstep(46.9,47.12,94.-p.z))*smoothstep(-.06,.55,shadeD.y)*(1.-smoothstep(3.,11.,r2))*(.17+.83*max(0.,dot(shadeD,n)*inverseSqrt(.002+r2)));
 // Small broad reflector over the work table. Matte cloth takes the diffuse part,
 // the copper kettle and knife also return a warm edge facing the shade.
 let hold=normalize(v+shadeD*inverseSqrt(.002+r2)+vec3f(.0001));
 let glintB=pow(max(0.,dot(n,hold)),7.+52.*grainB)*grainB*(.02+.51*s.metalness);
 let warm=vec3f(1.,.56,.28)*milk*(s.color+.06*sheenB+glintB)*.51/(.84+r2);
 let galleryD=vec3f(0.,6.25,39.24)-p;let source=dot(galleryD,galleryD);
 let edge=1.-smoothstep(3.95,4.56,side);
 let landingGlow=(s.color+.006)*vec3f(.055,.095,.149)*edge*(.28+.61*max(.0,n.y)+.3*max(0.,-n.z))/(1.+source*.039)*att;
 let emberD=p-vec3f(-11.004,.49,43.04);
 let cinder=s.color*vec3f(.28,.065,.012)*(1.-smoothstep(.6,6.5,dot(emberD,emberD)))*(.42+.44*n.y);
 let loft=smoothstep(8.24,8.8,p.y)*(1.-smoothstep(10.9,12.,p.y));
 let atticReturn=(s.color+.001)*vec3f(.014,.026,.045)*loft*(.29+.55*max(0.,n.y))*(1.-smoothstep(1.3,6.,abs(p.z-54.9)));
 let film=smoothstep(.0,.95,1.-abs(n.y))*(1.-smoothstep(0.,.29,abs(p.y-.12-storey)));
 // Broader lobe from the side windows and a narrow satin return from hand-polished edges.
 let glaze=reflect(-v,n);let panel=vec2f(glaze.z+.23,glaze.y-.39);
 let paneReturn=max(0.,glaze.x*sign(p.x))/(1.+dot(panel*vec2f(7.,3.),panel*vec2f(7.,3.)));
 let sash=moonB*fall*(.05+pane*.95)*paneReturn*grainB*(.09+.22*s.metalness);
 let railBand=smoothstep(.42,.93,p.y)*(1.-smoothstep(5.23,5.7,p.y))*edge;
 let lipB=grainB*grainB*rim*rim*(.25+.75*max(n.y,.0));
 // Lower flight only: diffuse return off the runner, grazing silver from the transom.
 let lowRail=railBand*(1.-smoothstep(2.6,3.65,p.y))* smoothstep(1.18,1.65,side)*(1.-smoothstep(2.35,3.,side))*smoothstep(42.2,43.,p.z)*(1.-smoothstep(45.5,48.,p.z));
 let returnB=lowRail*(.27+.73*max(0.,-n.x*sign(p.x)))*(.1+.9*bellLens[0].w*max(0.,dot(-v,bellLens[1].xyz)));
 let handPolish=vec3f(.046,.061,.087)*lipB*railBand*(.21+.79*max(0.,-n.z)) + returnB*((s.color+.009)*vec3f(.49,.203,.061)+vec3f(.08,.125,.19)*grainB*rim*rim);
 let slopeB=abs(p.y-.12-4.1*clamp((p.z-44.6)/6.9,0.,1.));
 let stepShade=1.-.36*(1.-smoothstep(.05,.34,slopeB))*smoothstep(1.53,2.03,side)*edge;
 let loftBeam=vec3f(.027,.046,.071)*smoothstep(8.25,8.45,p.y)*(s.color+.005)*(.42+.58*max(n.y,0.))*(1.-smoothstep(.3,2.2,abs(p.x)))*(.68+.32*bellFlash.w);
 return panelReturn(s,v,d)+(warm+cool+sash+handPolish+landingGlow*stepShade+cinder+atticReturn+loftBeam)*(1.-.53*film)*(1.-smoothstep(6.,14.,d));
}
fn phoneLight(s:Lit)->vec3f{
 let p=s.at;let delta=camera.at-p;let d2=max(.001,dot(delta,delta));let v=delta*inverseSqrt(d2);
 let n=s.normal;let face=max(0.,dot(n,v));let side=abs(p.x);
 if(p.y> -.11 && p.y<12.5 && ((side<12.04 && abs(p.z-47.)<8.07)||(side<4.59 && abs(p.z-59.36)<4.52)) && !(camera.at.z<39.65&&p.z<39.54)){
  let d=sqrt(d2);let forwardB=dot(-v,bellLens[1].xyz);
  let focus=(.22*smoothstep(.844,.98,forwardB)+.78*smoothstep(.945,.997,forwardB))*bellLens[0].w*(1.-smoothstep(3.65,bellLens[1].w,d));
  let shine=pow(face,14.)*(1.-s.roughness);
  let key=honeyBeam(smoothstep(.94,.999,forwardB))*focus*14.25/(3.8+.208*d2)*((s.color+vec3f(.015,.009,.004))*(.19+.81*face)*(1.-.47*s.metalness)+shine*(.013+.11*s.metalness));
  let diffuse=s.color*vec3f(.008,.011,.018)*(.48+.29*n.y);
  return s.emissive+key+vec3f(.021,.009,.002)*focus*phonePath.w+diffuse+housePools(s,v,d);
 }
 let outside=max(smoothstep(11.8,13.,side),max(1.-smoothstep(38.7,39.8,p.z),smoothstep(64.,66.,p.z)));
 let moon=(.42+.58*max(0.,dot(n,normalize(lunarAxis))))*mix(.19,1.,outside);
 let beam=smoothstep(.89,.996,dot(-v,bellLens[1].xyz))*bellLens[0].w*(1.-smoothstep(196.,529.,d2));
 let torch=beam*mix(1.,.27,step(35.6,p.z)*step(side,12.1)*(1.-smoothstep(.2,7.,d2)))*(.42+.58*face)*43./(7.2+.21*d2);
 let q=vec3f(side-2.35,p.y-2.4,min(abs(p.z-26.25),abs(p.z-38.33)));
 let hall=vec3f(side-1.71,p.y-2.45,p.z-40.1);
 let gold=mix(.23,.86,smoothstep(30.,34.,p.z))/(1.+dot(q,q)*.76)+.64/(1.+dot(hall,hall)*.86);
 let shine=face*face*face*face*(1.-s.roughness);
 let col=s.emissive+s.color*(moon*(vec3f(.029,.048,.082)+vec3f(.48,.59,.8)*bellFlash.w)+vec3f(1.,.48,.19)*gold+.006)+(s.color+.013+shine*.09)*vec3f(1.,.864,.608)*torch;
 return mix(col,vec3f(.018,.032,.051)+bellFlash.w*.22,smoothstep(13.,55.,sqrt(d2))*.87*outside);
}
${underlight}
var<uniform> doorGold:vec4f;
fn lit(surfaceIn:Lit)->vec4f{
 if(roadFilm[0].x>.5 && roadFilm[0].y<31.45){
 let v=surfaceIn.at-camera.at;let f=-roadFilm[0].zw;let z=dot(v.xz,f);let x=dot(v.xz,vec2f(f.y,-f.x));let d=length(v);
 let ft=roadFilm[0].y;let glint=falseCall(ft);
 if(d<1.22){
  let facing=max(0.,dot(surfaceIn.normal,normalize(falseSource(ft)-surfaceIn.at)));
  let bounce=vec3f(.62,.86,1.)*glint*(.18+1.3*facing)+vec3f(2.23,.032,.014)*relayGlow()*(.19+abs(surfaceIn.normal.y));
  // Broad side glass against the low amber dial light. Car-relative, not eye-relative.
  let nn=surfaceIn.normal;let vn=-v/max(d,.001);
  let nf=vec3f(dot(nn.xz,vec2f(-f.y,f.x)),nn.y,dot(nn.xz,f));
  let key=max(0.,dot(nf,vec3f(.66,.49,.57))+.08);
  let amber=max(0.,dot(nf,vec3f(-.63,-.24,.73))+.15);
  let skyKey=.78+.14*sin(ft*2.2)+.08*sin(ft*5.3);
  let edgeLight=pow(1.-clamp(dot(nn,vn),0.,1.),3.)*key;
  let passing=exp(-pow(abs(ft-3.57)*1.63,2.));
  let window=vec3f(.37,.205,.082)*passing*(.17+key)*smoothstep(-.45,.04,v.y);
  let shadeCab=window+vec3f(.041,.049,.066)+vec3f(.215,.369,.54)*key*skyKey+vec3f(.223,.121,.056)*amber;
  let specKey=pow(max(0.,dot(reflect(-vn,nn),normalize(vec3f(f.x,.58,f.y)))),18.);
  let highlights=vec3f(.102,.176,.259)*(edgeLight*.76+specKey*(.13+.58*surfaceIn.metalness));
  return vec4f(surfaceIn.emissive+surfaceIn.color*(shadeCab+bounce)+highlights,1.);
 }
 let beam=(1.-smoothstep(.17,.52,abs(abs(x)-.68)/max(1.,z)))*(1.-smoothstep(.03,.26,(v.y+.54)/max(1.,z)))*smoothstep(0.,2.,z);
 let strength=select(1.,.23,ft>=29.)*(1.-.985*lostBeams(ft));
 let air=vec3f(.023,.042,.068)*(1.+bellFlash.w)*(1.-.81*lostBeams(ft));
 // Rain-polished edges, broken moonlight above a shallow pool of road mist.
 let loc=surfaceIn.at;let n=surfaceIn.normal;let view=-v/max(.01,d);
 let low=1.-smoothstep(.13,2.75,loc.y);
 let scatter=bellNoise(loc.xz*.27+vec2f(.025*ft,0.));
 let moon=normalize(vec3f(.36,.47,-.74));let mask=.2+.8*smoothstep(.27,.71,scatter);
 let fineMist=low*smoothstep(3.,14.,d)*(.19+.67*scatter);
 let fogDrive=air*(.52+.32*mask+.73*fineMist)+vec3f(.035,.024,.013)*beam*fineMist*strength;
 // Past the fog boundary the direct and specular terms have exactly zero weight.
 let mistWeight=min(1.,smoothstep(6.,34.,d)+.39*fineMist);
 if(mistWeight>=1.){return vec4f(fogDrive,1.);}
 var lamp=vec3f(1.,.79,.51)*strength*beam*5./(1.+.034*d*d)*(.39+.61*abs(dot(surfaceIn.normal,normalize(v))));
 if(glint>0.){
  let r=surfaceIn.at-falseSource(ft);let s=dot(r,r);
  let pool=glint/(1.+.41*s);
  lamp+=vec3f(.48,.74,1.)*pool*(2.+7.*abs(dot(surfaceIn.normal,normalize(r))));
 }
 let rim=pow(1.-clamp(abs(dot(n,view)),0.,1.),3.);
 let rainWet=1.-smoothstep(.21,.86,surfaceIn.roughness);
 let silver=vec3f(.13,.26,.41)*mask*(.11+.89*max(0.,dot(n,moon)))*(1.-.68*low);
 let reflectionWet=pow(max(0.,dot(reflect(-view,n),moon)),16.);
 let sheen=silver*(.21*rim+.82*reflectionWet)*rainWet;
 let spill=smoothstep(1.,4.,z)*(1.-smoothstep(.22,1.04,abs(x)/max(z,1.)))*strength/(1.+.049*d*d);
 let edge=vec3f(.94,.72,.43)*spill*(.6*abs(dot(n,view))+.25);
 let cloth=surfaceIn.color+.001;
 let colorDrive=cloth*(air*1.34+silver+lamp+edge)+sheen+surfaceIn.emissive*(.61+.39*beam);
 return vec4f(mix(colorDrive,fogDrive,mistWeight),1.);}
 let shade=litCourtyard(surfaceIn);
 if(roadFilm[0].x>.1){
  let delta=surfaceIn.at-vec3f(-.9,.53,9.13);
  let falloff=1.-smoothstep(1.5,6.,length(delta));
  if(falloff>0.){
   let rear=delta+vec3f(0.,0.,3.52);
   let reveal=smoothstep(35.4,37.,roadFilm[0].y)*(1.-smoothstep(42.,44.,roadFilm[0].y));
   // Pairs of actual corner lamps. Keep the eye adjustment and the
   // brief view of Mara, but don't flood the whole lane when outside.
   let frontLamp=surfaceIn.at-vec3f(-.981,.912,9.136);
   let rearLamp=surfaceIn.at-vec3f(-.864,.752,5.113);
   let frontD=vec3f(abs(frontLamp.x)-.71,frontLamp.y,frontLamp.z);
   let rearD=vec3f(abs(rearLamp.x)-.705,rearLamp.y,rearLamp.z);
   let flasherPair=1./(.27+dot(frontD,frontD)*1.85)+.8/(.28+dot(rearD,rearD)*2.13);
   let direct=vec3f(2.47,.121,.024)*flasherPair*relayGlow();
   let recovery=vec3f(5.6,.131,.056)*(.18+.15*relayGlow())*(1./(1.+dot(delta,delta))+.65/(1.+dot(rear,rear)));
   let red=mix(direct,recovery,reveal)*falloff;

   let inside=reveal*(1.-smoothstep(1.04,1.44,distance(camera.at,surfaceIn.at)));
   let moonFace=max(0.,dot(surfaceIn.normal,vec3f(.24,-.59,-.77)));
   let tail=max(0.,dot(surfaceIn.normal,vec3f(.57,.18,.8)));
   let wreckLight=red*mix(1.,.14+.78*tail,inside)+inside*(vec3f(.022,.033,.05)+vec3f(.23,.37,.55)*moonFace)+vec3f(.065,.073,.09)*falloff*(1.-smoothstep(.36,.92,roadFilm[1].w));
   return vec4f(shade.rgb*(1.-.32*inside)+surfaceIn.color*wreckLight,shade.a);
  }
 }
 return shade;
}
fn litCourtyard(surfaceIn:Lit)->vec4f{
 var finishIn=surfaceIn;
 let localP=surfaceIn.at;
 if(abs(localP.x)<11.94 && abs(localP.z-47.)<7.95 && localP.y>.08 && localP.y<8.3){
  let satinD=distance(camera.at,localP);
  finishIn.roughness=max(surfaceIn.roughness,.09+.28*smoothstep(1.6,7.,satinD));
  // Runner pile compressed along the centre line, with soft shadows under each oak lip.
  if(abs(localP.x)<1.88 && localP.z>44.54 && localP.z<51.51){
   let course=(localP.z-44.6)/.3;
   let rise=(localP.y-.12)*23./4.1;
   if(abs(rise-course-.5)<.69){
    let across=abs(localP.x);
    let pile=1.-smoothstep(1.12,1.17,across);
    let worn=1.-smoothstep(.21,.96,across);
    let fibre=bellNoise(localP.xy*vec2f(113.,52.)+localP.z*68.)-.5;
    let weave=(1.-smoothstep(1.6,5.,satinD))*fibre;
    finishIn.roughness=mix(finishIn.roughness,.85-.14*worn+.09*weave,pile*(1.-surfaceIn.metalness));
    finishIn.color*=1.+pile*(.19*weave-.12+.12*worn);
   }
  }
 }
 var shaded=houseLighting(finishIn);
 if(abs(localP.x)<1.88 && localP.z>44.54 && localP.z<51.51 && abs((localP.y-.12)*23./4.1-(localP.z-44.6)/.3-.5)<.69){
  let rise=(localP.y-.12)*23./4.1;let course=(localP.z-44.6)/.3;
  let shadow=mix(.39*smoothstep(.63,.99,fract(rise+.01)),.25*smoothstep(.55,.95,fract(course+.12)),abs(surfaceIn.normal.y));
  shaded=vec4f(shaded.rgb*(1.-shadow*(1.-surfaceIn.metalness)),shaded.a);
 }
 let porch=surfaceIn.at;
 if(porch.z>34. && porch.z<39.65 && abs(porch.x)<4.6 && porch.y<5.){
  let shelter=smoothstep(34.,37.4,porch.z)*(1.-smoothstep(39.,39.65,porch.z))*(1.-smoothstep(3.,4.6,abs(porch.x)))*(1.-smoothstep(3.7,5.,porch.y));
  let vigilContact=lanternHem.x*(1.-smoothstep(.16,.32,porch.y))*(1.-smoothstep(.05,1.,length((porch.xz-vec2f(0.,38.17))*vec2f(1.64,2.95))));
  let shadeWall=(.19+.28*surfaceIn.roughness)*(1.-smoothstep(.01,.3,length(surfaceIn.emissive)));
  shaded=vec4f(shaded.rgb*(1.-shelter*shadeWall)*(1.-.83*vigilContact),shaded.a);
 }
 if(surfaceIn.metalness>.26 && porch.z>37. && porch.z<64. && porch.y>.1){
  let toEye=camera.at-porch;let dd=length(toEye);let view=toEye/max(.001,dd);
  let facing=reflect(-view,surfaceIn.normal);
  let band=abs(facing.y-.34);
  let brassFlash=(1.-smoothstep(.024,.08+.36*surfaceIn.roughness,band))*max(0.,facing.z)*smoothstep(.86,.98,dot(-view,bellLens[1].xyz))*bellLens[0].w*(1.-smoothstep(2.,5.,dd));
  shaded=vec4f(shaded.rgb*(1.-.24*surfaceIn.metalness)+vec3f(1.,.73,.32)*brassFlash*surfaceIn.metalness*.62,shaded.a);
 }
 if(doorGold.x>0. && abs(porch.x)<1.7 && porch.z>32. && porch.z<40. && porch.y<3.4 && porch.y>-.1){
  let run=max(0.,39.-porch.z);
  let cross=abs(porch.x+.103*run);
  let beam=(1.-smoothstep(.036+.064*run,.083+.12*run,cross))*(1.-smoothstep(1.,6.8,run));
  let band=select(beam*max(0.,surfaceIn.normal.y),1.-smoothstep(.014,.056,abs(porch.x)),porch.y>.24 && porch.z>38.76 && porch.y<3.02);
  shaded+=vec4f(vec3f(1.,.43,.088)*band*doorGold.x*(.18+surfaceIn.color.r*1.8),0.);
 }
 let eye=camera.at;
 if(eye.z>54. && eye.z<65. && abs(abs(eye.x)-3.25)<1.48){
  let run=select(8.77+.713*(eye.z-59.7),-.89-.713*(eye.z-59.7),eye.x>0.);
  let weight=(1.-smoothstep(1.05,1.8,abs(eye.y-run)))*smoothstep(54.,56.2,eye.z)*(1.-smoothstep(62.2,65.,eye.z));
  let drop=smoothstep(2.45,5.65,distance(eye,surfaceIn.at))*weight;
  return vec4f(shaded.rgb*(1.-.94*drop),shaded.a);
 }
 return shaded;
}
fn houseLighting(original:Lit)->vec4f{
 var s=original;
 if(cellarRoom(s.at)){return vec4f(cellarGlow(s),1.);}
 if(s.at.z>55.16 && s.at.z<64.4 && s.at.x>1.7 && s.at.x<4.68 && s.at.y<3.4 && abs(s.normal.y)<.65 && s.metalness<.03 && s.color.b>.94*s.color.r){s.color*=vec3f(.64,.58,.51);} 
 // Vesper: the original sunlit interior survives both distance and mobile lighting shortcuts.
 if(abs(camera.at.x+20.)<5. && camera.at.z>25. && camera.at.z<43. && abs(s.at.x+20.)<2.91 && s.at.z>35.31 && s.at.z<42.9 && s.at.y<6.8){
  let a=s.at-vec3f(-20.,1.86,40.73);
  let glow=1./(1.+dot(a,a)*.56);
  let face=.42+.58*max(0.,dot(s.normal,normalize(-a)));
  let bounced=s.color*(vec3f(.138,.125,.135)+vec3f(4.,2.12,.65)*glow*face);
  var direct=vec3f(0.);
  if(phonePath.x>.5){direct=phoneLight(s)+s.emissive*.6;}else{direct=pbr(s.color,s.at,s.normal,s.roughness,s.metalness,s.emissive);}
  return vec4f(direct+bounced+lunarAir(s.at),1.);
 }
 if(phonePath.x>.5 && s.at.y<40. && (s.at.z>10. || s.at.x< -14.)){return vec4f(phoneLight(s),1.);}
 // Lighting must not change models with dynamic resolution. Blend only by range.
 let lowCost=gpuBenchmark>3. || (gpuBenchmark<=0. && camera.detail<.32);var farWeight=0.;var distant=vec3f(0.);
 if(s.at.z>10. && (s.at.z<38.8||abs(s.at.x)>13.||s.at.z>65.) && s.at.y<40. && abs(s.metalness-.0001375)>.000001){
  let d=distance(camera.at,s.at);farWeight=select(smoothstep(12.,21.,d),smoothstep(2.,4.,d),lowCost);
  if(farWeight>0.){distant=estateBudget(s,d);if(farWeight>=1.){return vec4f(distant,1.);}}
 }
 if(s.at.y>45. && camera.at.y>39.){
  let n=s.normal; let v=normalize(camera.at-s.at); let r=reflect(-v,n);let sun=normalize(vec3f(.94,.46,.14));
  let k=clamp(dot(sun,n),0.,1.);let d=distance(s.at,camera.at);
  let shine=pow(max(0.,dot(sun,r)),32.);let under=vec3f(.29,.268,.37)+vec3f(.17,.206,.31)*n.y;
  var c=s.color*(under+vec3f(1.,.672,.336)*k*1.36)+s.emissive;
  c+=s.color*(vec3f(.53,.58,.85)+vec3f(1.,.7,.15)*shine*3.)*s.metalness;
  if(s.at.y>56.025&&s.at.y<56.095&&n.y>.8){
    let q=s.at.xz;let f=bellNoise(q*1.31)+.33*bellNoise(q*4.);let h=sin(q.y*3.45+q.x*.77+f*8.7);
    c*=1.-.125*smoothstep(.91,1.,h);let rim=pow(1.-abs(n.y*v.y),3.);
    c=mix(c,sunSea(r)*.79+.23*c, .59*rim);c+=vec3f(1.,.61,.24)*shine*.4;
    let plinth=abs(abs(q.y-3.)-3.9);let along=min(abs(q.x-73.7),abs(fract((q.x-54.7)/5.9+.5)-.5)*5.9);
    c*=1.-.54*exp(-plinth*plinth*2.-along*along*1.8);
  }
  return vec4f(mix(c,vec3f(1.22,.89,.74),smoothstep(6.,49.,d)*.78),1.);
 }
 if(s.at.z>10.||s.at.x< -14.){var w=timeworn(s);w.roughness=max(w.roughness,.12+.29*smoothstep(4.,16.,distance(camera.at,w.at)));return vec4f(mix(blackHall(w,bellFinish(w.at,w.normal,pbr(w.color,w.at,w.normal,w.roughness,w.metalness,w.emissive),w.color))+lunarAir(w.at)*mix(.29,1.,smoothstep(13.,21.,-camera.at.x)),distant,farWeight),1.);}if(camera.space==1u){return vec4f(farScene(s.at,fogged(wardFinish(s),s.at)),1.);}return vec4f(fogged(pbr(s.color,s.at,s.normal,s.roughness,s.metalness,s.emissive)+s.color*vec3f(.012,.018,.022),s.at),1.);}
fn avatarOver(color:vec3f,k:Thing,rest:vec3f,facing:f32,pixel:vec2f)->vec3f{if(isMainCamera && distance(toWorld(vec3f(0.),k),mainCamera.at)<1.05){discard;}return color;}
`

;$run.rule=2;$module("look.js",$m,{"game":true});
