import{me}from"../../spawn/net/players.mjs";import{gpu}from"../../spawn/draw/gpu.mjs";import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./underlight.js";$run.rule=3;

const stove=new Float32Array(4)

const filaments=new Float32Array(4)
export const buffers={bankedCoals:stove,westFilaments:filaments}
const ease=x=>x<0?0:x>1?1:x*x*(3-2*x)
export function dimWest(t){
 let dirty=false
 for(let i=0;i<4;i++){
  const span=7.4+i*.71, shifted=t+2.2+i*3.65
  const beat=Math.floor(shifted/span), phase=shifted-beat*span
  const drift=Math.sin(beat*2.23+i*4.1)
  const wake=1.28+.18*drift,hold=.94+.41*drift
  
  const late=phase-(wake+hold+1.62)
  const after=drift<-.27&&!me.reduceFlashing?.48*ease(late/1.07)*ease((2.34-late)/1.21):0
  const voltage=ease(phase/wake)*ease((wake+hold+1.46-phase)/1.46)+after
  const strength=Math.fround(.004+(.29+.064*Math.cos(beat*4.23+i))*voltage)
  if(strength!==filaments[i]){filaments[i]=strength;dirty=true}
 }
 if(dirty)gpu.writeBuffer(filaments)
}
export function reportHeat(value){if(stove[0]!==value){stove[0]=value;gpu.writeBuffer(stove)}}
export function reportBolt(value){if(stove[1]!==value){stove[1]=value;gpu.writeBuffer(stove)}}
export function reportKiln(value){if(stove[2]!==value){stove[2]=value;gpu.writeBuffer(stove)}}
export const underlight=`
var<uniform> bankedCoals:vec4f;
var<uniform> westFilaments:vec4f;
fn westCurrent(p:vec3f)->f32{
 let pair=select(westFilaments.zw,westFilaments.xy,p.z>59.65);
 return select(pair.x,pair.y,p.x< -11.6);
}
fn cellarRoom(p:vec3f)->bool{
 return p.y< -.10 && p.y> -4.24 && ((p.x> -18.84 && p.x< -9.13 && p.z>45.7 && p.z<55.6) || (p.z>=39.8 && p.z<55.24 && abs(p.x)<9.66) || (p.z>=54.87 && p.z<64.76 && p.x> -18.82 && p.x<4.73));
}
fn cellarGlow(s:Lit)->vec3f{
 let p=s.at;let v=camera.at-p;let d=max(length(v),.001);let viewB=v/d;
 let n=s.normal;let face=clamp(dot(n,viewB),0.,1.);
 // Old narrow reflector: ivory central spot, worn ring, faint amber spill.
 let cut=smoothstep(2.33,bellLens[1].w*.87,d);
 let dotB=dot(-viewB,bellLens[1].xyz);
 let spotB=smoothstep(.975,.9985,dotB);
 let spillB=smoothstep(.868,.987,dotB);
 let edgeB=1.-smoothstep(.001,.005,abs(dotB-.973));
 let shaft=bellLens[0].w*(1.-cut)*(.138*spillB+.022*edgeB+.84*spotB);
 let r=max(s.roughness,.23+.27*smoothstep(3.,12.,d));
 let floorH=p.y+3.96;let flank=abs(p.x);
 let west=smoothstep(4.44,5.24,-p.x)*smoothstep(55.,55.62,p.z);
 let outsideWall=select(min(9.28-flank, p.z-40.16),min(4.37-flank,63.48-p.z),p.z>55.);
 let wallDist=mix(outsideWall,min(min(18.42+p.x,64.39-p.z),min(abs(p.x+11.6),abs(p.z-59.65))),west);
 let kilnRoom=p.x< -9.23 && p.z>45.7 && p.z<55.43;
 let jamb=abs(abs(p.x)-1.74);let rib=abs(fract((p.z-55.)/3.25+.5)-.5)*3.25;
 let footD=select(length(vec2f(jamb,rib))-.22,length(vec2f(abs(flank-3.),abs(fract((p.z-43.)/4.5+.5)-.5)*4.5))-.42,p.z<55.);
 var seamD=min(wallDist,footD);
 if(kilnRoom){seamD=min(min(p.x+18.44,p.z-46.16),min(max(-9.53-p.x,1.-abs(p.z-49.65)),max(55.26-p.z,1.-abs(p.x+15.25))));}
 // Major furniture footprints; keep the slate under the closed doors in shade.
 if(west>.01){seamD=min(seamD,max(abs(p.x+15.)-1.26,63.46-p.z));seamD=min(seamD,max(abs(p.x+8.)-1.61,63.59-p.z));}
 let wallAO=1.-.53*exp(-8.*max(floorH,0.))*(1.-abs(n.y));
 let ground=1.-.67*(1.-smoothstep(.0,.34,seamD))*(1.-smoothstep(.0,.19,floorH))*max(0.,n.y);
 let occ=ground*wallAO;
 let volts=westCurrent(p);
 let dark=vec3f(.007,.012,.022)*(.50+.29*n.y)*occ*(1.-west*(.55-1.35*volts));
 let bulb=vec3f(select(-8.,-15.,p.x< -11.6),-1.56,select(57.6,62.1,p.z>59.65));
 let hue=select(vec3f(.39,.64,.77),vec3f(1.,.50,.23),p.x< -11.6)*volts;
 let driftB=bulb-p;let rr=dot(driftB,driftB);
 let cover=west*smoothstep(-.12,.34,driftB.y)*(1.-smoothstep(4.6,12.,rr));
 let pendant=hue*cover*(.11+.89*max(dot(n,driftB)*inverseSqrt(.04+rr),0.))*1.38/(.79+rr);
 let bayPos=vec3f(select(-1.46,1.45,p.z<58.07),-2.15,select(59.7,56.44,p.z<58.07));
 let bayD=bayPos-p;let wash=vec3f(.19,.49,.84)*.19*(.25+.75*max(0.,dot(n,normalize(bayD+vec3f(.001)))))/(1.+dot(bayD,bayD)*2.2);
 let firePos=vec3f(0.,-2.57,42.87);let heat=bankedCoals.x;
 let rays=firePos-p;let radiusB=dot(rays,rays);
 let flame=vec3f(1.,.267,.052)*(.067+heat*1.38)*(1.-smoothstep(6.,18.,radiusB))/(.8+radiusB);
 let boltD=p-vec3f(-3.02,-1.39,62.32);
 let bolt=vec3f(.53,.72,1.)*bankedCoals.y*(1.-smoothstep(2.,19.,dot(boltD,boltD)))/(1.+dot(boltD,boltD));
 var ironLight=vec3f(0.);
 if(p.x< -6. && p.z>45. && p.z<56.){
  let h=bankedCoals.z;
  let q=vec3f(-15.25,-2.81,48.42)-p;let radiusK=dot(q,q);
  let fireK=(.52+2.6*h)*(.96+.046*sin(9.*camera.time)+.032*sin(17.3*camera.time));
  let fK=(.21+.79*max(0.,dot(n,q)*inverseSqrt(.05+radiusK)))*fireK/(.52+radiusK);
  let routeK=vec3f(select(-15.25,-9.47,p.z<52.),-1.96,select(54.8,49.65,p.z<52.))-p;
  let keeper=(.038+.85*h)*(.18+.82*max(0.,dot(n,routeK)*inverseSqrt(.03+dot(routeK,routeK))))/(.39+dot(routeK,routeK));
  ironLight=vec3f(1.,.24,.039)*fK*smoothstep(9.35,10.,-p.x)+vec3f(1.,.45,.13)*keeper;
  if(kilnRoom&&floorH<.04){let spec=reflect(-viewB,n);let trailK=q.xz-spec.xz*q.y/max(.17,spec.y);let barsK=abs(fract((p.x+15.25)*8.06/(1.+.36*abs(q.z))+.5)-.5);
   let penumbraK=mix(.53+.47*smoothstep(.02,.29,barsK),.84,smoothstep(.26,2.68,-q.z));
   ironLight*=penumbraK;
   ironLight+=vec3f(1.,.21,.033)*(1.-r)*fireK*penumbraK/(.54+dot(trailK,trailK));}
 }
 var practical=ironLight+pendant+wash+flame*(.34+.66*max(0.,dot(n,normalize(rays+vec3f(.001)))))+bolt;
 let skinB=abs(s.metalness-.000137)<.0000005;
 let f=1.-r;let shineB=f*f;
 let tight=pow(face,5.+65.*shineB);
 let metal=s.metalness;
 let masonry=(1.-smoothstep(.27,.74,abs(n.y)))*(1.-smoothstep(.01,.16,metal))*(1.-smoothstep(.03,.24,(s.color.r-s.color.b)/max(.024,s.color.r)))*select(1.,0.,skinB);
 let a=s.color*mix(vec3f(1.),vec3f(.61,.55,.49),masonry);
 let beamFall=shaft*5.17/(5.35+.42*d*d);
 let lampB=honeyBeam(spotB)*vec3f(.76,.85,.92)*beamFall;
 let wrapB=select(.12, .035,skinB);
 let diffuse=(a+select(.0025,.0001,skinB))*(wrapB+(1.-wrapB)*face)*(1.-metal*.44);
 let polishB=mix(vec3f(.054),a*.65,metal)*shineB*(tight+.17*face);
 let shoulderB=pow(max(0.,dot(n,normalize(viewB+normalize(rays+vec3f(.01))))),8.+shineB*40.);
 let sootB=smoothstep(-3.97,-3.43,p.y);
 practical+=vec3f(.41,.132,.039)*(.06+.8*heat)*shoulderB*(.3+.7*sootB)*(.12+.88*metal)/(1.+radiusB);
 var litB=(diffuse+polishB)*lampB*mix(.67,1.,ground)+a*(dark+practical*occ);
 // Reflected pools broaden along damp, broken cleavage; no sky under stone.
 if(abs(floorH)<.052 && n.y>.46){
  let refl=reflect(-viewB,n);let ray=vec3f(refl.x,max(.11,refl.y),refl.z);
  let deltaB=ray.xz/ray.y;
  let streak=driftB.xz-deltaB*driftB.y;
  let glow=rays.xz-deltaB*rays.y;
  let wick=select(vec2f(1.708,56.89),vec2f(-1.708,60.18),p.z>58.52);
  let footprint=(wick-p.xz-deltaB*.77)*vec2f(3.4,1.44);
  let amber=vec3f(.49,.163,.036)*(1.-smoothstep(1.25,2.,abs(p.x)))*smoothstep(54.8,55.5,p.z)*(1.-smoothstep(61.5,62.5,p.z))/(1.+dot(footprint,footprint));
  let reflected=amber+hue*west*.33/(.4+dot(streak,streak))+vec3f(1.,.27,.05)*(.07+heat*1.2)/(1.+dot(glow,glow))*step(p.z,49.);
  let dampB=ground*(.3+.7*smoothstep(.25,.78,bellNoise(p.xz*1.63)))*(1.-smoothstep(5.,9.,d));
  litB+=vec3f(.006,.012,.021)*dampB*(1.-face)*(1.-r*.55);
  litB+=reflected*mix(shineB,max(shineB,.19),dampB)*ground*(.09+pow(1.-face,3.));
 }
 if(phonePath.x<.5){
  // Native dynamic indirect + restrained material lobe. Do not reuse exterior grade.
  let real=pbr(a,p,n,r,metal,vec3f(0.));
  litB+=min(real,vec3f(.46)+a)*mix(.009,.078,shaft)*mix(.65,1.,occ);
 }
 return litB+s.emissive+vec3f(.00025,.00038,.00058)*smoothstep(1.2,8.,d);
}`

;$run.rule=2;$module("underlight.js",$m,{"game":true});
