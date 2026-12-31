import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./silver.js";$run.rule=3;

export const silverMist=`
fn airCurrent(p:vec3f)->vec3f{
 let t=camera.time;
 let cell=p*vec3f(1.7,2.2,1.42)+t*vec3f(.34,-.52,.22);
 return sin(cell.yzx+cos(cell.zxy*1.43)+sin(cell*.74));
}
fn sashMist(rayWorld:vec3f,e:vec3f,p:vec3f,slope:vec2f,reach:f32,eyeDist:f32,seed:f32,rose:bool)->f32{
 let a=vec3f(e.xy-slope*(e.z-.14),e.z);
 let v=vec3f(p.xy-e.xy-slope*(p.z-e.z),p.z-e.z);
 let inv=select(vec3f(-1.),vec3f(1.),v>=vec3f(0.))/max(abs(v),vec3f(.00001));
 // Enclose even the feathered outer penumbra at the tail of the cone.
 let fanRate=select(vec2f(.46,.205),vec2f(.32,.24),rose);
 let radius=select(vec2f(.89,1.37),vec2f(1.08),rose)*(1.+reach*fanRate);
 let nearT=(vec3f(-radius,.104)-a)*inv;
 let farT=(vec3f(radius,reach)-a)*inv;
 let lo=min(nearT,farT);let hi=max(nearT,farT);
 let start=max(0.,max(lo.x,max(lo.y,lo.z)));let end=min(1.,min(hi.x,min(hi.y,hi.z)));
 if(start>=end){return 0.;}
 let walk=(end-start)*v;
 let path=(end-start)*eyeDist;
 let dir=(e-p)/max(.01,eyeDist);
 let cosTheta=max(0.,dot(dir,normalize(vec3f(-slope,-1.))));
 let phase=.67+.94*pow(cosTheta,5.);
 let cost=camera.detail*camera.detail;
 let count=i32(6.+cost*min(11.,5.+length(walk.xy)*4.));
 let step=walk/f32(count);
 let filterWidth=min(.085,.19*length(step.xy));
 var sum=0.;
 for(var j=0;j<count;j++){
  let q=a+start*v+(f32(j)+.5)*step;
  let blur=.018+filterWidth+min(.21,.036*q.z);
  let fanScale=vec2f(1.)+q.z*fanRate;
  let source=q.xy/fanScale;let u=abs(source);
  let bar=min(min(u.x*.57,abs(u.x-.39)),min(u.y*.55,abs(u.y-.615)));
  let lead=smoothstep(.024-blur,.036+blur,bar);
  let aperture=1.-smoothstep(-.057-blur,.014+blur,max(u.x-.661,u.y-1.115));
  // Finer bands where moonlight comes through imperfect, streaked panes.
  let vein=cos(37.*q.x+seed+q.y*2.3);
  let glass=.69+.12*vein+.17*sin(9.*q.x-5.*q.y+seed)+.18*cos(17.*q.x+seed);
  var through=aperture*(.103+.897*lead)*glass;
  if(rose){
   let r=length(q.xy/fanScale);
   let spoke=abs(sin(6.*atan2(q.y,q.x)))*r;
   through=smoothstep(.18,.32,r)*(1.-smoothstep(.77,.9,r))*smoothstep(.005,.11,spoke);
  }
  let depthFade=(1.-smoothstep(reach*.69,reach,q.z))/(1.+.19*q.z);
  // Clip projected rays against the gallery slab at the crossing, not the eye.
  var occlusion=1.;
  if(seed==3.6||abs(seed-6.3)<.001){
   // Follow the diverging ray back to its point of origin on the sash.
   let falling=max(.01,-slope.y-source.y*fanRate.y);
   let crossing=(2.07+source.y-.14*slope.y)/falling;
   let deckScale=1.+crossing*fanRate.x;
   let atDeck=source.x*deckScale+select(-1.565,1.565,seed<5.)+slope.x*(crossing-.14);
   let slab=smoothstep(2.06,2.24,abs(atDeck));
   occlusion=1.-slab*smoothstep(crossing-.08,crossing+.14,q.z);
  }
  // Only the aperture uses pane coordinates. Advection lives in estate metres.
  let place=camera.at+rayWorld*mix(start,end,(f32(j)+.5)/f32(count));
  let curl=airCurrent(place);
  let advected=place+curl*.29+vec3f(.084,-.21,.061)*camera.time;
  let eddy=sin(advected*vec3f(3.1,3.7,2.6)+curl.zxy*1.36);
  let wisp=1.+dot(eddy,vec3f(.22,.21,.18))+.21*sin(dot(advected,vec3f(5.1,-3.6,4.2))+curl.x);
  sum+=through*depthFade*occlusion*wisp;
 }
 let amount=phase*sum*path/f32(count);
 return amount/(1.+.38*amount);
}
fn panesMist(rayWorld:vec3f,e:vec3f,p:vec3f,slope:vec2f,reach:f32,d:f32,spacing:f32,seed:f32)->f32{
 let shift=vec3f(spacing,0.,0.);
 return sashMist(rayWorld,e-shift,p-shift,slope,reach,d,seed,false)+.97*sashMist(rayWorld,e+shift,p+shift,slope,reach,d,seed+2.7,false);
}
// Project the three west lancets along the single sky direction.
fn cryptNear(e:vec3f)->f32{
 let d=distance(e,vec3f(-20.,1.6,35.15));
 return (1.-smoothstep(5.6,11.,d))*(.31+.69*(1.-smoothstep(.45,6.8,d)));
}
fn cryptBands(q:vec3f)->f32{
 let x=q.x+22.83;
 let src=q.zy+vec2f(-.36,.54)*x;
 let z=src.x-39.-2.58*clamp(round((src.x-39.)/2.58),-1.,1.);
 let h=src.y-2.15;
 let pen=.032+.054*x;
 let rim=length(vec2f(z,max(0.,h-.51)));
 let aperture=(1.-smoothstep(.53-pen,.58+pen,rim))*smoothstep(-1.13-pen,-1.+pen,h);
 let lead=.36+.32*smoothstep(.01,.23,abs(z))+.32*smoothstep(.02,.12,abs(abs(z)-.29));
 let streak=.58+.23*cos(8.*h+3.*z)+.17*cos(17.*h-4.*z);
 return aperture*lead*streak*smoothstep(.14,.28,x)*(1.-smoothstep(1.74,4.45,x));
}
fn cryptRay(p:vec3f)->f32{
 let r=p-camera.at;
 let inv=select(vec3f(-1.),vec3f(1.),r>=vec3f(0.))/max(abs(r),vec3f(.00001));
 let first=(vec3f(-22.67,.09,35.36)-camera.at)*inv;
 let last=(vec3f(-17.90,3.22,42.59)-camera.at)*inv;
 let lo=min(first,last);let hi=max(first,last);
 let a=max(0.,max(lo.x,max(lo.y,lo.z)));let b=min(1.,min(hi.x,min(hi.y,hi.z)));
 if(a>=b){return 0.;}
 let path=r*(b-a);let l=length(path);
 let n=i32(7.+min(16.,l*4.)*camera.detail);
 var sum=0.;
 for(var i=0;i<n;i++){
  let q=camera.at+a*r+path*(f32(i)+.5)/f32(n);
  sum+=cryptBands(q)*(.9+.15*sin(dot(q,vec3f(3.,5.,1.))+camera.time*.44));
 }
 let depth=sum*l/f32(n);
 return depth/(1.+.39*depth);
}
fn lunarAir(p:vec3f)->vec3f{

 let eye=camera.at;let side=abs(eye.x);
 if(abs(eye.x+20.)<5. && eye.z>24. && eye.z<43. && eye.y>0. && eye.y<5.){
  let nave=1.-smoothstep(2.68,3.1,abs(eye.x+20.));
  let strength=nave*max(cryptNear(eye),.87*smoothstep(33.,36.,eye.z))*(1.-smoothstep(42.4,43.,eye.z));
  if(strength<.001 || max(eye.z,p.z)<35.36){return vec3f(0.);}
  let sideView=smoothstep(.24,.89,normalize(eye-p).x);
  let nearPane=1.-smoothstep(.1,1.8,eye.x+22.83);
  let floating=nearPane*exp(-.46*(p.y-1.72)*(p.y-1.72))*.29*smoothstep(.15,1.8,distance(eye,p));
  let rayGold=vec3f(.69,.315,.081)*strength*(cryptRay(p)*(1.+sideView*.72)+floating);
  let v=p-eye;
  let t=clamp(dot(vec3f(-20.,2.15,41.54)-eye,v)/max(.001,dot(v,v)),0.,1.);
  let off=(eye+v*t-vec3f(-20.,2.15,41.54))*vec3f(.87,.68,1.);
  let halo=exp(-dot(off,off)*.85)*smoothstep(35.35,40.7,p.z);
  let floorPool=exp(-.46*(p.x+20.)*(p.x+20.)-.21*(p.z-40.3)*(p.z-40.3))*(1.-smoothstep(.09,.3,p.y));
  return rayGold+vec3f(1.,.47,.114)*strength*(halo*.21+floorPool*.035);
 }
 if(camera.detail<.24){return vec3f(0.);}
 if(eye.y<.08||eye.y>11.5||eye.z<25.||eye.z>55.||side>12.){return vec3f(0.);}
 // From the drive, allow only sightlines that pass through the actual entry.
 // A shut door or porch post terminates the sightline before any scattering.
 if(eye.z<39. && (p.z<=39.14 || side>5.5 || eye.y>3.45)){return vec3f(0.);}
 let d=distance(eye,p);
 let flash=bellFlash.w;
 let power=.081*(.085+.005*sin(camera.time*.47)+1.45*flash);
 var fog=0.;
 if(eye.y>8.21){
  let o=vec3f(0.,10.,39.);
  fog=sashMist(p-eye,eye-o,p-o,-lunarAxis.xy,6.3,d,0.,true);
 }else{
  let o=vec3f(0.,6.29,39.);
  fog=panesMist(p-eye,eye-o,p-o,-lunarAxis.xy,6.8,d,1.565,3.6);
  fog*=1.-smoothstep(4.3,5.65,side);
 if(side>3.85){
  var wing=0.;
  let signX=sign(eye.x);let signZ=sign(eye.z-47.);let mid=47.+4.*signZ;
  let h=select(2.19,6.29,eye.y>4.2);
  let a=vec3f(eye.z-mid,eye.y-h,12.-side);
  let b=vec3f(p.z-mid,p.y-h,12.-p.x*signX);
  if(eye.x<0.){wing=panesMist(p-eye,a,b,lunarAxis.zy/lunarAxis.x,2.47,d,2.,mid)*.65;}
  let c=vec3f(side-8.25,eye.y-h,8.-abs(eye.z-47.));
  let f=vec3f(p.x*signX-8.25,p.y-h,8.-(p.z-47.)*signZ);
  if(signZ<0.){wing+=panesMist(p-eye,c,f,-lunarAxis.xy*vec2f(signX,1.),6.3,d,1.75,mid+7.)*.91;}
  fog+=wing*smoothstep(3.85,4.94,side)*smoothstep(0.,.3,abs(eye.z-47.))*mix(.18,1.,smoothstep(4.1,4.32,eye.y));
  }
 }
 let entry=(1.-smoothstep(40.,44.,eye.z))*(1.-smoothstep(2.3,4.1,eye.y))*(1.-smoothstep(1.7,4.,side));
 let visible=mix(smoothstep(39.,39.6,eye.z),smoothstep(25.,32.,eye.z),entry);
 // Keep the sash pattern without washing out silhouettes at overlapping beams.
 let column=max(0.,fog)*visible*(1.-.14*entry);
 return vec3f(.46,.694,1.)*power*(.54*column/(1.+.38*column));
}`

;$run.rule=2;$module("silver.js",$m,{"game":true});
