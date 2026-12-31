import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./bellart.js";$run.rule=3;import {runoff} from "./rainFinish.js"
import {material as scenePaint} from "./relief.js"
import {material} from "./mesh/mesh.js"
import {surfaces as kit} from "./stuff.js"
export const surfaces={bw:kit.walnut,bo:kit.oak,bp:kit.plaster,bs:kit.stone,bv:kit.velvet,bb:'cdn/texture-brick.png.pbr.json',bi:'cdn/texture-iron.png.pbr.json'}
export const textures={
 oldHart:{source:'cdn/value.8f191f600de006dcd2c6ad5ad27fbd31d47972a1b5a5efdc6bd5b97a3852088f.png',surface:'bv',meters:1.32},
 ivyBell:{source:'cdn/value.7290ddd3bf38eb601e76c0e8d51f76fddec2eca6d8cdd95a24b003fda65dda15.png',surface:'bw',meters:.6,bumpScale:.004},
 rubbedPanel:{source:'cdn/value.6f24de3ea093d30a7e50b03b1bf950460605da3a133d9b570a121964497828b5.png'},
 bellVista:{source:'cdn/value.d243bd9171e946759e61d4d88c965af06e03d4adb101dfdb47b96f32ae117d6f.png'},
 acanthus:{source:'cdn/value.785ea1edf9f1d806d03e9c69d3d49db1f24d786f12c26a4f369ba929a7a02786.png',surface:'bp',meters:1.35},
 sarouk:{source:'cdn/value.c3fca2424b3772de64ef3a957ac44bea4ce346c9fa9bb75d813100f1613d4ec3.png',surface:'bv',meters:3.8},
 damaskPaper:{source:'cdn/value.58b522995e2bc0f030f6337646f68bcaadc726c3fcb11a1e1e407f5c4b93b19a.png',surface:'bp',meters:1.2},bellArt:{source:'cdn/value.7519271992722e4a63778b41c4860237a7378865a41d1f79dea900a2b97b6c1d.png',surface:'bp',meters:1.2}}
export const coat=houseCoat(textures,'')
export function houseCoat(maps,finish){return scenePaint(surfaces,maps,0,{recolor:Object.keys(surfaces),wear:.045,fragment:`
 let p=c.at;let wall=max(abs(p.x)-12.,abs(p.z-47.)-8.);
 let axis=abs(p.x)>11.84;let q=vec2f(select(p.x,p.z,axis),p.y);
 let storey=fract((p.y-.12)/4.1)*4.1;
 let deposit=bellNoise(q*vec2f(3.,.75))*.44+bellNoise(q*vec2f(11.,2.1))*.28+bellNoise(q*vec2f(41.,4.))*.16+bellNoise(q*95.)*.12;
 let dirt=smoothstep(.41,.78,deposit);
 // Cellar flight: abraded centre, wax on the rail, dust in the angle
 // behind each tread. Work from tread coordinates, never the camera.
 if(p.x>2.09 && p.x<4.42 && p.z>55.9 && p.z<63.55 && p.y<2.18){
  let run=(p.z-55.9)*4.;let n=floor(run);let tread=fract(run);
  let across=abs(p.x-3.25);let above=p.y-.12+run*(4.1/23.);
  if(run<23. && above<.235 && above>-.14 && across<1.12){
   let boardSeed=bellHash(vec2f(n,7.));
   let grainNoise=bellNoise(vec2f(p.x*3.5,run*16.));
   let track=1.-smoothstep(.15,.68,abs(p.x-3.25+.21*(boardSeed-.5))+.21*(grainNoise-.5));
   let burnish=smoothstep(.48,.97,tread+.18*(grainNoise-.5));
   let crevice=(.48+.52*smoothstep(.01,.22,tread))*(1.-.48*smoothstep(.8,1.09,across));
   s.color*=vec3f(.87,.91,.98)*crevice*(.71+.29*boardSeed+.24*track+.26*burnish+.11*(grainNoise-.5));
   s.color=mix(s.color,vec3f(.32,.22,.134),track*burnish*(.08+.14*grainNoise));
   s.roughness=clamp(.72-.28*track-.13*burnish+.08*grainNoise,.31,.82);
  }else if(run<24.2 && abs(above-1.)<.078 && across>.87 && across<1.){
   s.roughness=.26+.09*deposit;s.color*=vec3f(1.19,1.12,1.05);
  }else if(across>1.085 && abs(c.normal.x)>.89){
   let water=bellNoise(vec2f(p.z*6.,p.y*.92));
   let foot=1.-smoothstep(.14,1.38,above+.28*(water-.5));
   let stain=smoothstep(.39,.82,water*.48+.52*deposit);
   s.color*=vec3f(1.)-vec3f(.49,.42,.39)*stain-vec3f(.3,.26,.28)*foot;
  }
 }
 let lookOut=normalize(p-camera.at);let face=select(vec3f(0.,0.,sign(p.z-47.)),vec3f(sign(p.x),0.,0.),axis);
 if(p.y<8.25 && p.y>.6 && abs(wall)<.12 && length(s.emissive)>.01 && abs(dot(c.normal,face))>.7){
  let front=dot(c.normal,face)>0.;let j=abs(p.x);let mid=select(select(6.5,10.,j>8.),1.565,j<3.);
  let u=select(j-mid,fract((p.z-39.)/4.)*4.-2.,axis);let h=storey-2.07;
  let streak=bellNoise(q*vec2f(239.,18.));let fleck=bellNoise(q*vec2f(42.,5.));
  let haze=clamp(.35*dirt+.21*streak+.25*fleck,0.,1.);
  let pane=vec2f(u,h);let bars=abs(fract(pane/vec2f(.39,.615))-.5);
  let fade=1.-.76*smoothstep(.39,.8,abs(u))-.21*smoothstep(.73,1.24,abs(h));
  let transmission=max(.08,fade)*(1.-.64*haze)*(1.-.37*smoothstep(.34,.51,max(bars.x,bars.y)));
  let flash=bellFlash.w;
  // Blown panes, slightly wedged. Bend twice through crown glass, with a thicker rolled lip at the lead.
  let margin=(.5-bars)*vec2f(.39,.615);
  let bevels=1.-smoothstep(vec2f(.02),vec2f(.088),margin);
  let bead=max(bevels.x,bevels.y);
  let tangent=select(vec3f(1.,0.,0.),vec3f(0.,0.,1.),axis);
  let driftX=sin(u*22.+h*3.)*.011+cos(q.y*7.+u*4.)*.018+(fleck-.5)*.012;
  let driftY=sin(q.x*9.-h*13.)*.019+(streak-.5)*.005;
  let wedge=vec2f(driftX,driftY)+bevels*sign(fract(pane/vec2f(.39,.615))-.5)*.13;
  let entryNormal=select(-face,face,front);
  let warped=normalize(entryNormal+tangent*wedge.x+vec3f(0.,wedge.y,0.));
  let firstRay=refract(lookOut,warped,1./1.517);
  let secondRay=refract(firstRay,entryNormal,1.517);
  let bent=select(lookOut,secondRay,dot(secondRay,secondRay)>.1);
  let source=normalize(lunarAxis);
  let facet=abs(dot(warped,lookOut));
  let rimBlue=vec3f(.33,.64,1.)*(.032+.075*bead)*pow(1.-facet,2.);
  if(front){
  let drift=vec2f(atan2(lookOut.x,lookOut.z)*.15915+.5,.46-.46*lookOut.y+(p.y-2.)*.017)+vec2f(.006*(fleck-.5),.008*(streak-.5));
  let grove=bellVista(drift).xyz;
  let night=grove*vec3f(.86,1.1,1.26)+vec3f(.033,.067,.114)*(.47+.65*dirt+.59*max(0.,h));
  // From outdoors the back surface returns a second, shifted lunar glint.
  let reflected=reflect(bent,warped);
  let lobe=distance(reflected,source);
  let spill=vec3f(.59,.78,1.)*(.16+.43*bead)*max(0.,dot(face,source));
  s.emissive=night*.59*transmission+rimBlue+spill*(.55+bead+.27*sin(11.*u+9.*h)+1.4*exp(-lobe*5.))*(.61+.4*fade);
  }else{
   // Each sheet throws the distant tree line a little differently. Match the moon in bellSky.
   let cell=pane/vec2f(.39,.615);
   let seed=bellHash(floor(cell)+floor(q-pane+.25)*7.13);
   let skyUV=vec2f(fract(atan2(bent.x,bent.z)*.15915+.279),.511-.66*bent.y+.009*(p.y-2.));
   let ripple=vec2f(fleck-.5,deposit-.5)*.005+vec2f(seed-.5,streak-.5)*.002;
   let grove=bellVista(skyUV+ripple).xyz;
   let moon=normalize(lunarAxis);
   let scatter=.14/(.16+dot(lookOut-moon,lookOut-moon));
   let sky=smoothstep(-.27,.35,lookOut.y+.12*h);
   let silver=vec3f(.68,.86,1.);
   let vista=grove*vec3f(1.69,1.78,1.82)*(.83+.45*sky+.78*scatter);
   let fog=silver*(.016+.038*sky+.063*scatter)*(.54+haze+.36*fleck);
   let inset=(.5-bars)*vec2f(.39,.615);
   let lip=mix(vec2f(.016,.02),vec2f(.034,.038),1.-smoothstep(vec2f(.0),vec2f(.12),abs(pane)));
   let gap=inset-lip;
   let stain=1.-smoothstep(vec2f(.0),vec2f(.064+.047*dirt),gap);
   let tarnish=clamp(.39*(stain.x+stain.y)+.27*dirt+.13*streak,0.,.93);
   let rim=1.-smoothstep(.002,.012,abs(min(gap.x,gap.y)-.006));
   let glint=silver*rim*(.01+.095*fleck*fleck)*(.42+sky+scatter);
   let glass=(vista+fog)*(.88+.28*seed)*(1.-tarnish)+glint;
   let disk=distance(bent,moon);
   let lunarGlow=silver*(1.-smoothstep(.065,.069,disk))*(2.35-.47*fleck-.31*dirt)+silver*.29*exp(-disk*7.);
   let edgeSpark=silver*(.07+.49*scatter)*bead*(.28+.72*fleck);
   s.emissive=rimBlue+edgeSpark+(glass+lunarGlow*(1.-.61*tarnish))*(.34+.66*fade)*(.96+flash*3.6);
  }
  // Hearth reflection on the exterior of the occupied kitchen and music room only.
  if(camera.at.z<38.8 && p.z<39.14 && p.x< -5.4 && p.y<3.7){
   let paneW=abs(abs(p.x)-select(6.5,10.,p.x< -8.25));
   let insideGlow=(1.-smoothstep(.25,.79,paneW))*(1.-smoothstep(.32,1.24,abs(p.y-2.09)));
   s.emissive+=vec3f(.064,.028,.008)*insideGlow;
  }
  s.color=mix(vec3f(.004,.011,.019),vec3f(.071,.085,.09),haze*.6);s.metalness=.17;s.roughness=.12+haze*.36;
 }else if(wall<.18 && p.y>.05 && p.y<8.25){
  let ax=abs(p.x);let az=abs(p.z-47.);let room=min(11.82-ax,7.82-az);
  let join=min(abs(ax-4.6),select(10.,az,ax>4.6));
  let corner=clamp(min(room,join),0.,.8);
  let shade=(.63+.37*smoothstep(0.,.49,corner))*(.72+.28*smoothstep(.0,.28,min(storey,abs(storey-3.91))));
  let edges=exp(-abs(storey-1.24)*12.)*.27+exp(-abs(storey-3.67)*7.)*.32;
  let ash=bellNoise(p.xz*4.+p.y*.19)*.29;
  s.color*=shade*(1.-dirt*(.05+.035*abs(c.normal.y-1.))-.12*ash)*(1.-edges);
  if(s.metalness>.38){s.roughness=clamp(.18+dirt*.27+ash*.24,.17,.53);s.color*=vec3f(1.4,1.44,1.53);}
  else if(s.roughness<.66){
    let strip=fract((select(p.xz,q,abs(c.normal.y)<.58)+.034*deposit)*vec2f(.69,.38));
    let grain=rubbedPanel(strip).rgb;
    s.color*=clamp(.72+3.25*grain,vec3f(.7),vec3f(1.44));
    let woodUV=select(p.xz,q,abs(c.normal.y)<.58);
    let curl=bellNoise(woodUV*vec2f(5.,1.2));
    let pore=bellNoise(woodUV*vec2f(146.,11.)+curl*4.);
    let close=1.-smoothstep(1.8,6.1,distance(camera.at,p));
    let grainLine=bellNoise(woodUV*vec2f(2.4,137.)+1.9*curl);
    let worn=close*(1.-smoothstep(.02,.19,abs(fract((p.y-.12)/4.1)-.26)));
    s.color*=1.+close*(.32*(pore-.5)+.2*(curl-.5)+.33*(grainLine-.5))+.08*worn;
    s.roughness=clamp(.12*close*(pore-.5)+s.roughness*.41+ash*.09+dirt*.034,.17,.32);}
 }
 if(p.y>0. && p.y<11.4 && abs(p.x)<5.08 && p.z>55.1 && (p.z>=63.82 || abs(p.x)>4.63)){
 ${runoff}
 }
 // Leaded glass: shifted internal cuts and reflections of the high lancets.
 if(s.roughness<.115 && length(s.emissive)>.001 && abs(p.x)<2.7 && p.y>3.1 && p.y<7.6){
  let cutRay=refract(lookOut,c.normal,.635);
  let flare=reflect(lookOut,c.normal);
  let split=fract(dot(cutRay,vec3f(2.2,1.6,3.3)));
  let edgeCut=pow(1.-abs(dot(c.normal,lookOut)),3.);
  let windowIce=pow(max(0.,dot(flare,normalize(vec3f(.31,.48,-1.)))),18.);
  let stripe=pow(1.-abs(2.*split-1.),9.);
  s.color*=.17+.62*split;s.roughness=.076;
  s.emissive=vec3f(.26,.57,.91)*(.041+.38*edgeCut+stripe*.42)+vec3f(.86,.96,1.)*windowIce*2.4;
 }
${finish}`})}
export const wood='#584033',edge='#32221d',trim='#856040',gold='#bc995e',cream='#c1ad90',lead='#2a2928',claret='#72262b',ash='#70665a'
export function kitOf(g){
 let seed=457
 const r=()=> (seed=seed*16807%2147483647)/2147483647
 function B(x,y,z,w,h,d,c,b=0){g.color(c).box([x-w/2,y-h/2,z-d/2],[x+w/2,y+h/2,z+d/2],b)}
 function L(x,y,z,a,f,t=0){g.save().translate(x,y,z).rotate(0,a,t);f();g.restore()}
 function R(a,b,c,d,e=d,n=10){g.color(c).cylinder(a,b,d,e,n)}
 function S(s='bw',scale=1.65,rough=.58,metal=0){g.surface(s,scale).roughness(rough).metalness(metal)}
 function frame(x,y,z,w,h,k,d,c,b=.008){for(let s of [-1,1]){B(x+s*(w-k)*.5,y,z,k,h,d,c,b);B(x,y+s*(h-k)*.5,z,w-k*2,k,d,c,b)}}
 function pic(x,y,z,w,h,i){L(x,y,z,0,()=>{S();B(0,0,0,w+.21,h+.21,.08,edge,.02);S('bi',.5,.36,.44);frame(0,0,.052,w+.17,h+.17,.07,.08,gold,.025);frame(0,0,.086,w+.045,h+.045,.017,.023,cream,.004);frame(0,0,.088,w+.11,h+.11,.016,.017,edge,.003);frame(0,0,.093,w+.155,h+.155,.011,.025,'#ddb879',.003);for(let sign of [-1,1])for(let v of [-1,1]){L(sign*(w*.5+.058),v*(h*.5+.058),.101,0,()=>{g.color(gold).sphere([0,0,0],[.05,.05,.022],10);for(let n=1;n<5;n++){g.sphere([-sign*n*.044,0,0],[.025,.031/n,.014],6);g.sphere([0,-v*n*.044,0],[.031/n,.025,.014],6)}})}let u=i%2*.5,v=Math.floor(i/2)*.5;g.save().texture('bellArt').color('#fff').metalness(0).roughness(.76).quad([-w/2,-h/2,.046,u+.01,v+.49],[w/2,-h/2,.046,u+.49,v+.49],[w/2,h/2,.046,u+.49,v+.01],[-w/2,h/2,.046,u+.01,v+.01]);g.restore()})}
 function line(x,y,X,Y,z,w,d,c,b=0){L((x+X)/2,(y+Y)/2,z,0,()=>B(0,0,0,Math.hypot(X-x,Y-y),w,d,c,b),Math.atan2(Y-y,X-x))}
 return {B,L,R,S,frame,pic,line,r}
}

;$run.rule=2;$module("bellart.js",$m,{"game":true});
