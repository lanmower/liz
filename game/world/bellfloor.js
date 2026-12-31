import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./bellfloor.js";$run.rule=3;import {build,material} from "./stoneBudget.js"
import {kitOf,wood,edge,trim,gold,claret,ash,lead,cream} from "./bellart.js"
export {attributes} from "./mesh/mesh.js"
import {surfaces} from "./bellart.js"
export {surfaces}
function spat(){let a=new OffscreenCanvas(768,768),c=a.getContext('2d'),seed=511;let r=()=> (seed=seed*16807%2147483647)/2147483647;c.fillStyle='white';for(let j=0;j<260;j++){let t=r()*6.28,d=r()**3,s=(3+r()**5*37)*(1-.85*d);c.beginPath();c.ellipse(338+Math.cos(t)*248*d+80*d,378+Math.sin(t)*203*d+64*d,s*(1+d),s*(.51+r()*.45),t,0,6.29);c.fill()}return a}
export const textures={bloodDrops:{source:spat()},manorWalnut:{source:'cdn/value.bbcbe90a28d0420ba6576f8224cf2ffe24a91080d4e249319ea0167f9a048d38.png',surface:'bo',meters:3.25}}
export const shader=material(surfaces,textures,0,{wear:.1,recolor:Object.keys(surfaces),fragment:`
 let p=c.at;let q=p.xz;let a=abs(q.x);let z=abs(q.y-47.);
 let upper=abs(p.y-4.22)<.001;
 if((abs(p.y-.12)<.001||upper)&&z<8.&&a<12.&&c.normal.y>.96&&camera.at.y>p.y&&(!upper||a>2.2||p.z<40.9||p.z>51.5)){
  // Rifts run along Z. Old wax builds up at the lips; traffic scuffs broad patches dull.
  let board=select((q.x+12.)*(103./24.),select((q.x+2.2)*(19./4.4),(a-2.2)*(42./9.8),a>2.2),upper);
  let lip=abs(fract(board)-.5);let seed=bellHash(vec2f(floor(board),floor(p.y)));
  let d=distance(camera.at,p);let eye=(camera.at-p)/d;let fine=1.-smoothstep(2.,6.,d);
  let wear=bellNoise(q*vec2f(1.74,.86));
  let grain=bellNoise(q*vec2f(27.,1.7)+vec2f(seed*7.+wear*.86,seed));
  let fibre=mix(.5,bellNoise(q*vec2f(113.,10.)),fine);
  let scuff=smoothstep(.29,.73,grain*.28+wear*.42+seed*.16+fibre*.14);
  let wing=a>4.6;let edge=min(min(11.84-a,7.84-z),min(abs(a-4.6),select(9.,z,wing)));
  let occlusion=.48+.52*smoothstep(.03,.6,edge);
  s.color*=vec3f(1.04,.94,.86)*occlusion*(1.03-.19*grain+.08*scuff+.14*(fibre-.5)-.39*smoothstep(.448,.5,lip));
  let across=abs(eye.x);s.roughness=.165+.09*scuff+.068*across+.035*fibre;
  let ripple=vec3f(.046*(grain-.5)+.024*(seed-.5)+.034*(fibre-.5),1.,.018*(wear-.5)+.01*(fibre-.5));
  s.normal=normalize(mix(ripple,s.normal,.22+.39*scuff));
  // Drifts break against the skirting, thinning through doorways and up the centre aisle.
  let crossing=min(abs(z-4.),abs(a-8.3));
  let traffic=smoothstep(.46,1.24,min(a,crossing)+.27*(wear-.5));
  let wisp=bellNoise(q*vec2f(5.2,9.7)+vec2f(wear*2.,grain*.53));
  let bank=1.-smoothstep(.11,.51+.57*wear,edge+.21*(wisp-.5));
  let haze=smoothstep(.33,.8,.43*wear+.34*wisp+.23*grain);
  let lint=smoothstep(.78,.97,fibre)*fine;
  let deposit=.22*saturate((.12+.88*traffic)*(.025+.28*haze+bank*(.36+.28*wisp)+(.09+.21*haze+.33*bank)*lint)*(.73+.54*fibre));
  s.color=mix(s.color,vec3f(.37,.318,.244)*occlusion*(.84+.26*grain+.12*lint),deposit*.77);
  let waxLoss=scuff*(1.-traffic)*(.55+.45*wear);
  let wornLine=smoothstep(.58,.97,fibre*.67+grain*.33)*fine;
  s.roughness=mix(s.roughness,.88,deposit)+waxLoss*.13+.11*wornLine;
  s.color*=1.+.18*wornLine-.12*smoothstep(.4,.49,lip);
  s.color*=mix(vec3f(1.),vec3f(.86,.90,.95),wear*.49+waxLoss*.44);
  if(!upper && ((p.x< -4.7 && p.z>47.2)||(p.x>4.7 && p.z<46.8))){
   let uvBlood=select((q-vec2f(-6.87,50.8))*.49,(q-vec2f(7.15,43.4)).yx*vec2f(-.72,.82),p.x>0.);
   let wet=bloodDrops(uvBlood+.5).a;
   s.color=mix(s.color,vec3f(.205,.004,.008)*(.53+.56*grain),wet);s.roughness=mix(s.roughness,.155,wet);
  }
  // Replace dielectric specular (unit roughness, no metal) on nearby wax only.
  // The single reflection sample includes the lamp highlight, not just scene color.
  let live=camera.detail>.72 && d<9. && eye.y<.91;
  if(live){
   let grazing=1.-saturate(dot(s.normal,eye));
   let coat=(1.-.29*scuff)*occlusion*(.83+.34*fibre);
   let fade=max(smoothstep(5.,9.,d),smoothstep(.63,.91,eye.y));
   let gloss=mix(.116+.081*scuff+.033*across+.025*grain,s.roughness,fade);
   let F=.04+mix(.68,.34,scuff)*pow(grazing,5.);
   s.emissive+=reflection(p,s.normal,gloss)*F*mix(coat,1.,fade);
   s.roughness=1.;s.metalness=0.;
  }
  // Mirror ray to the first outside wall in this room. The stair hall has only two upper front lights.
  if(wing||(upper&&p.z<43.)){
   let ray=reflect(-eye,normalize(mix(ripple,s.normal,.14)));
   let vx=ray.x*sign(q.x);let vz=select(-ray.z,ray.z*sign(q.y-47.),wing);
   let tx=select(999.,(11.92-a)/max(.001,vx),wing&&vx>.035);
   let tz=select(999.,(7.92-z)/max(.001,vz),vz>.035);
   let t=min(tx,tz);let side=tx<tz;
   let hit=p+ray*t;let u=abs(hit.x);let along=abs(hit.z-47.);
   let lateral=select(u-select(1.565,select(6.5,10.,u>8.25),wing),along-select(2.,6.,along>4.),side);
   let pane=vec2f(lateral,ray.y*t-2.07);
   let blur=.06+t*(.033+.076*scuff+.021*across);
   let dist=abs(pane)-vec2f(.59-.07*pane.y,1.12);
   let cover=1.-smoothstep(-blur,blur,max(dist.x,dist.y*.63));
   let mullion=abs(fract(pane/vec2f(.765,1.2))-.5);
   let bars=1.-.45*(1.-smoothstep(.1,.55,blur))*smoothstep(.29,.5,max(mullion.x,mullion.y));
   let polish=select(1.,max(smoothstep(5.,9.,d),smoothstep(.63,.91,eye.y)),live)*(1.-.39*scuff)*(.56+.85*fibre)*(.8+.32*seed);
   let fresnel=.047+.68*pow(1.-clamp(eye.y,0.,1.),5.);
   let flash=bellFlash.w;
   s.emissive+=vec3f(.237,.44,.686)*.58*cover*bars*polish*occlusion*fresnel*(1.+2.6*flash)*(1.-smoothstep(6.5,10.,t));
  }
  s.emissive*=clamp(1.-.93*deposit-.48*waxLoss,.08,1.);
 }`})
export const schema='bool'
export function mesh(m){build(m,g=>{
 const {B,L,R,S,frame,pic,line,r}=kitOf(g)
 function deck(x,z,w,d,y){const budget=g.across;g.across=Math.max(2100,budget);S('bp',2);B(x,y-.106,z,w,.204,d,'#352921');S('bw',2.7,.41);let n=Math.ceil(w/.235);for(let i=0;i<n;i++){let Z=0;while(Z<d-.005){let len=Math.min(d-Z,Z===0?1+3*r():3+r()*1.8);if(d-Z-len<.35)len=d-Z;let xx=x+i*w/n-w*.5+.001,zz=z-d*.5+Z+.001,X=xx+w/n-.002,Z2=zz+len-.002;
 
 let u=r()*.17,v=r()*.8,U=u+len*.159,V=v+.124;g.save().texture('manorWalnut').color(['#f7e2d1','#d3c5b9','#ffefde','#e5d0bc','#faeede'][Math.floor(r()*5)]).roughness(.32).quad([xx,y,zz,u,v],[xx,y,Z2,U,v],[X,y,Z2,U,V],[X,y,zz,u,V]);g.restore();Z+=len}}g.across=budget}
 S('bs',3);for(let s of [-1,1]){B(24*s,-.118,-8,24,.22,16,ash);B(20.325*s,-.118,-20.4,31.35,.22,8.8,ash)}B(0,-.118,-30.4,72,.22,11.2,ash);B(0,-.118,19,72,.22,38,ash)
 deck(0,-8,24,16,.12);for(let s of [-1,1])deck(s*7.1,-8,9.8,16,4.22);deck(0,-14.25,4.4,3.5,4.22);deck(0,-.95,4.4,1.9,4.22)
 S('bw',2.5,.38)
 for(let i=0;i<23;i++){
  let y=.12+(i+1)*4.1/23,z=-5.6-(i+.5)*.3
  B(0,y-.119,z,3.72,.196,.302,edge)
  B(0,y-.032,z+.022,3.81,.063,.349,trim,.012)
 }
 S('bs',1.4);B(0,.015,1.59,8.18,.21,3.19,ash,.019)
})}

;$run.rule=2;$module("bellfloor.js",$m,{"game":true});
