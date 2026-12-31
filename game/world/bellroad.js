import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./bellroad.js";$run.rule=3;import {loam,litter} from "./loam.js"
import {build} from "./mesh/mesh.js"
import {material} from "./relief.js"
export {attributes} from "./mesh/mesh.js"
export const schema='bool'
export const surfaces={bellGravel:'cdn/texture-stone.png.pbr.json',bellEarth:'cdn/texture-dark-damp-forest-soil-dead-leaves-moss.png.pbr.json'}
export const shader=material(surfaces,{},0,{recolor:['bellGravel','bellEarth'],fragment:`
 let a=c.at;let z=a.z;
 if(raw_==2){
  let q=a.xz;let eye=normalize(camera.at-a);let far=1.-smoothstep(6.,21.,distance(camera.at,a));
  let field=bellNoise(q*.48);let soil=bellNoise(q*2.73);let grain=clamp(s.color.g*10.,0.,1.);
  let noise=.55*field+.31*soil+.14*grain;
  // The coach turned right at the gate. Rims of churned clay retain the rain.
  let bend=max(0.,9.5-z);let axis=.058*bend*bend+.113*sin(z*.68);
  let sweep=abs(q.x-axis)*inverseSqrt(1.+.01345*bend*bend);
  let waver=(soil-.5)*.171+(grain-.4)*.11;
  let path=(1.-smoothstep(1.14,2.03,sweep+waver+field*.34))*smoothstep(-6.,.1,z)*(1.-smoothstep(20.,22.,z));
  let axle=abs(sweep-.78+waver*.66);
  let track=.36*smoothstep(.23,.68,soil)*path*(1.-smoothstep(.054,.24,axle));
  let ridge=.42*path*(1.-smoothstep(.01,.114,abs(axle-.217)));
  let moss=smoothstep(.29,.73,noise+.085)*(1.-path*.91);
  let clods=bellNoise(q*vec2f(8.7,6.4)+field*.32);
  let lowSpot=bellNoise(q*vec2f(1.52,1.21)+soil*.27);
  let runoff=soil*.34+field*.26+.13*grain+.27*clods+(.02+.31*lowSpot)*track-.16*ridge-.13*moss;
  let pool=smoothstep(.688,.79,runoff)*far;
  let damp=smoothstep(.28,.74,runoff);
  let tone=mix(vec3f(.78,.67,.64),vec3f(.42,.6,.32),moss);
  let clay=s.color/(1.+s.color*mix(4.8,10.,track));
  s.color=clay*tone*(.48+.48*soil+.35*field+.27*ridge+.22*path)*(1.-.54*damp-.54*track+.21*track*damp);
  s.color*=1.-.54*pool;
  let exposed=far*(1.-pool*.77)*(1.-smoothstep(22.,36.,z));
  let chips=bellNoise(q*29.+clods);
  s.color*=.59+1.12*clods;
  s.color+=vec3f(.108,.081,.046)*smoothstep(.51,.81,.43*chips+.57*clods)*exposed;
  s.color+=exposed*mix(vec3f(.121,.068,.033),vec3f(.144,.106,.051),moss)*(.22+grain+clods*chips*2.)*(1.-.68*track);
  s.emissive+=exposed*vec3f(.035,.021,.011)*(.19+1.7*chips*clods+grain)*(.5+.5*field);
  s.roughness=mix(.86-.46*damp,.145,pool);
  let baseN=normalize(mix(s.normal,vec3f(0.,1.,0.),.24+.39*track));
  var reflN=vec3f(0.,1.,0.);
  if(pool>.0){
   let cell=q*2.45;let seed=bellHash(floor(cell));let phase=fract(camera.time*.81+seed*7.);
   let u=fract(cell)-.5+.24*vec2f(seed-.5,fract(9.*seed)-.5);
   let ring=(1.-smoothstep(.0,.046,abs(length(u)-phase*.37)))*(1.-phase);
   reflN=normalize(vec3f(u.x*ring*.67,1.,u.y*ring*.67)+baseN*.062);
   let ray=reflect(-eye,reflN);
   let canopy=bellNoise((q+ray.xz*(3.6/max(.14,ray.y)))*.74);
   let light=smoothstep(.32,.79,canopy)*.84+.16;
   let sky=vec3f(.074,.124,.18)*(.23+1.43*pow(1.-saturate(eye.y),3.));
   s.emissive+=pool*(sky*light*.55+vec3f(.09,.11,.14)*ring)*(1.+bellFlash.w*2.);
  }
  s.normal=normalize(mix(baseN,reflN,pool));
  let wild=(1.-smoothstep(6.,11.,z));
  if(wild>.001){
   let dampBed=bellNoise(q*.29+.22*soil);
   let peat=smoothstep(.27,.74,dampBed+.24*(clods-.5));
   let cover=mix(vec3f(.36,.34,.34),vec3f(.13,.226,.152),peat)*(.62+.64*clods);
   s.color*=mix(vec3f(1.),cover,wild);
   s.emissive=mix(s.emissive,s.emissive*vec3f(.21,.32,.41)+vec3f(.022,.036,.052)*pool,wild);
   s.roughness=mix(s.roughness,.84-.26*damp-.38*pool,wild);
  }
 }else if(raw_==0){
  let tip=smoothstep(.0,.108,a.y);
  s.color*=.48+.52*tip;
  s.normal=normalize(mix(s.normal,vec3f(0.,1.,0.),.58*tip));
  s.emissive+=s.color*vec3f(.09,.13,.16)*tip;
  s.roughness=.89;
 }else{
 if(c.normal.y>.72 && a.y<.063){
  ${loam}
  let water=pool;
  if(abs(q.x)<4. && abs(q.y-25.)<13. && eye.y>.008){
   // Reproject both real lamps onto the thin water film. The broken ballast
   // stretches each reflection along the viewer's ray, the rain distorts it.
   let ray=reflect(-eye,normalize(mix(vec3f(0.,1.,0.),s.normal,.21)));
   let projected=q+ray.xz*(2.37/max(.048,ray.y));
   let along=normalize(eye.xz+vec2f(.0001));let across=vec2f(-along.y,along.x);
   let delta=projected-vec2f(sign(projected.x)*2.35,26.25);
   let spread=.95+1.8*(1.-water);
   let stripe=vec2f(dot(across,delta),dot(along,delta)*.24)/spread;
   let hot=.54/(1.+dot(stripe,stripe)*13.);
   let scatter=smoothstep(.45,.84,bed)*(.08+.92*water)*(.38+chip);
   let moonSheen=pow(saturate(dot(ray,normalize(vec3f(-.32,.5,-1.)))),92.);
   s.emissive+=scatter*(vec3f(1.93,.68,.147)*hot*(.33+glint*.94)+vec3f(.22,.33,.51)*moonSheen);
  }
 }
 }`})
export function mesh(m){build(m,g=>{let seed=1987;const r=()=> (seed=seed*16807%2147483647)/2147483647
 g.surface('bellEarth',1.84).color('#454032').roughness(.7)
 
 const garden=(l,t,r,b)=>g.box([l,-.08,t],[r,.006,b])
 const rear=49.8489337-63.72,front=49.8489337-55,axis=-4.6962237
 garden(-60,-55,60,rear);garden(-60,rear,axis-4.56,front);garden(axis+4.56,rear,60,front);garden(-60,front,axis-11.96,49.8489337-39.06);garden(axis+11.96,front,60,49.8489337-39.06);garden(-60,49.8489337-39.06,60,65)
 g.surface('bellGravel',.86).color('#333637').roughness(.29);for(let s of [-1,1]){g.color('#333637').parametric((u,v)=>[s*u*(2+.19*Math.sin(33*v)+.19*r()+2*Math.exp(-v*14)),.012+.005*Math.cos(u*9),3+v*24.7],7,82);for(let j=0;j<65;j++){let z=3.41+j*.37,w=.137+r()*.044;if(z<13||Math.abs(z-19)<1.55||Math.abs(z-7)<1.8)continue;g.save().translate(s*(2.19+.16*Math.sin((z-3)*33/24.7)),0,z).rotate(r()*.28,r()*.32-.16,r()*.24).color(r()>.5?'#615644':'#392d22').box([-w,-.08,-.177],[w,.05+r()*.07,.177],.035).restore()}}
 
 
 g.save().rotate(0,Math.PI,0).translate(4.6962237,0,-49.8489337).surface(null).roughness(.74)
 const {sin,cos,abs,max}=Math, tau=6.2831853
 
 g.save().surface('bellGravel',.86).color('#685847').roughness(.63)
 g.parametric((u,v)=>{let z=10.7+10.4*v,x=(u-.5)*(4.7+1.4*v+.32*sin(23*v)+.19*cos(47*v)),w=abs(abs(x-.14*sin(z*.56))-.81);return [x,.003+(.046+.004*sin(x*5+z*2)+.004*cos(z*7+x*13))*Math.min(1,v*6,u*15,(1-u)*15),z]},44,72)
 g.save().translate(0,0,12.4);litter(g,876,4.91,8.5,(x,z)=>.051+.004*sin(x*5+(z+12.4)*2)+.004*cos((z+12.4)*7+x*13));g.restore()
 g.surface(null)
 let state=74014;const rnd=()=> (state=state*16807%2147483647)/2147483647
 for(let i=0;i<540;i++){
  let z=11.8+rnd()*9.1,x=(rnd()-.5)*6.95,w=abs(abs(x-.14*sin(z*.56))-.81),d=.009+.042*rnd()**3
  if(w<.16||abs(x)<1.6&&rnd()<.62)continue
  let h=abs(x)<2.56?.054:.009
  g.save().translate(x,h,z).rotate(.13,rnd()*6,.19).color(['#88725a','#514439','#a4977a','#595655','#655749'][i%5]).sphere([0,0,0],[d,.49*d,.7*d],6).restore()
 }
 g.restore()
 function gap(x,z){let b=max(0,9.5-z);return abs(x-.058*b*b-.113*sin(z*.68))/Math.hypot(1,.116*b)}
 function blades(x,z,h,n){
  const shade=r(),lean=r()*.06
  for(let k=0;k<n;k++){
   const a=k*2.4+r()*.8,t=cos(a),v=sin(a),size=h*(.41+.71*r()),d=r()*.11,w=.004+.006*r(),reach=size*(.28+r()*.69),y=size*(.56+r()*.38)
   const X=x+t*d,Z=z+v*d,A=X+t*reach*.29+lean*.36,B=Z+v*reach*.29
   const l=[A-v*w*.55,y*.68,B+t*w*.55],u=[A+v*w*.55,y*.68,B-t*w*.55]
   g.color(shade+r()*.33>.99?'#655433':r()<.5?'#414027':'#323724').quad([X-v*w,.001,Z+t*w],[X+v*w,.001,Z-t*w],u,l)
   g.color(shade>.74?'#8e784e':r()<.4?'#666037':'#505330').tri(l,u,[X+t*reach+lean,y,Z+v*reach])
  }
 }
 for(let i=0;i<355;i++){
  let z=-8+r()*17.9,x=(r()-.5)*51
  if(i<96){z=1+r()*8.66;x=.058*(9.5-z)**2+(i%2?1:-1)*(1.64+r()*1.45)}
  let h=.12+.27*r();if(z>-.7&&gap(x,z)<1.62)continue
  for(let j=0;j<5;j++){
   let a=r()*tau,b=r()*.74,X=x+cos(a)*b,Z=z+sin(a)*b
   if(Z>9.92||Z>0&&gap(X,Z)<1.46)continue
   blades(X,Z,h*(1.-b*.84),7+Math.floor(r()*5))
  }
 }
 
 for(let i=0;i<122;i++){
  let z=1.1+r()*8.74,x=.058*(9.5-z)**2+(i%2?1:-1)*(1.06+r()*2.35)
  for(let j=0;j<5;j++){
   let X=x+r()*.58-.29,Z=z+r()*.45-.22,a=r()*tau,l=.027+.053*r(),t=cos(a)*l,v=sin(a)*l,w=.26+r()*.29
   if(j===0||r()>.82){
    let u=[X-t,.002,Z-v],b=[X-v*.76,.004,Z+t*.76],c=[X+t,.002,Z+v],d=[X+v*.69,.003,Z-t*.69],e=[X-v*.18,.013+.33*l,Z+t*.18],f=[X+t*.63,.012+.18*l,Z+v*.63]
    g.color(r()>.5?'#4b4945':'#302e2a').tri(u,b,e).tri(d,u,e).quad(b,c,f,e).tri(c,d,f).tri(e,f,d)
   }else{
    let u=[X-t,.01,Z-v],b=[X-v*w,.012+r()*.019,Z+t*w],c=[X+t,.014+r()*.031,Z+v],d=[X+v*w,.009+r()*.014,Z-t*w],e=[X,.007,Z]
    g.color(['#65381f','#79522a','#55331e','#89612f','#402619'][Math.floor(r()*5)]).tri(u,b,e).tri(b,c,e).tri(e,c,d).tri(u,e,d)
   }
  }
 }
 g.restore()
})}

;$run.rule=2;$module("bellroad.js",$m,{"game":true});
