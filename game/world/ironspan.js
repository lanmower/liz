import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./ironspan.js";$run.rule=3;import {material as scenePaint} from "./mesh/mesh.js"

import {build,material} from "./stoneBudget.js"
import {beam,surfaces as existing,rnd} from "./stuff.js"
import {route} from "./mileage.js"
export {attributes} from "./mesh/mesh.js"
export const schema='bool'
export const pointerEvents='none'
export const surfaces={girder:'cdn/texture-iron.png.pbr.json',abutment:existing.stone}
export const shader=scenePaint(surfaces,{},0,{recolor:['girder','abutment'],fragment:`
 let pos=c.local;
 if(pos.y< -.379 && pos.y> -.381 && s.metalness<.1){
  let drift=camera.time*.54;
  let uv=pos.xz*vec2f(1.8,8.);
  let chop=bellNoise(uv+drift)+.35*bellNoise(uv*3.1-drift);
  let rain=bellNoise(pos.xz*53.+floor(camera.time*14.));
  let chopY=chop-.65+.26*(rain-.5);
  s.normal=normalize(vec3f((rain-.5)*.27,1.,chopY*.82));
  let f=1.-abs(dot(normalize(camera.at-c.at),s.normal));
  let streak=fract((pos.x+chopY*4.)/36.+.5)-.5;
  let lamp=exp(-350.*streak*streak)*smoothstep(.63,.95,chop)*exp(-.09*abs(pos.z));
  s.emissive=vec3f(.039,.079,.133)*(.08+f*f)*smoothstep(-11.,-6.,pos.z)+vec3f(1.,.31,.04)*lamp+.2*smoothstep(.86,.98,rain);
 }else if(s.metalness>.24){
  let uv=vec2f(pos.x+pos.z,pos.y+.16*pos.z);
  let scale=bellNoise(uv*vec2f(6.,1.6))*.55+bellNoise(uv*29.)*.32+bellNoise(uv*99.)*.13;
  let rust=smoothstep(.43,.65,scale+.064*(1.-abs(s.normal.y)));
  s.color=mix(s.color,vec3f(.245,.061,.022)*scale,rust);
  s.roughness=mix(.26,.7,rust);s.metalness*=1.-.79*rust;
  let r=length(vec3f(fract(pos.x/36.+.5)*36.-18.,pos.y-3.6,abs(pos.z)-3.56));
  s.emissive+=s.color*vec3f(2.,.48,.084)/(1.+r*r);
 }`})
export function mesh(m){build(m,g=>{
 const z0=route(300),box=(x,y,z,w,h,d)=>g.box([x-w/2,y-h/2,z-d/2],[x+w/2,y+h/2,z+d/2]),
 steel=(t='#555b59')=>g.surface('girder',1.54).color(t).roughness(.38).metalness(.73),
 bar=(a,b,w,h=w)=>beam(g,a,b,w,h,0),
 crown=x=>6.49+3.28*(1-((Math.abs(x)-18)/18)**2)

 g.surface(null).color('#14202b').roughness(.22).metalness(0)
 g.quad([-38,-.38,13-z0],[-38,-.38,57],[38,-.38,57],[38,-.38,13-z0])
 for(const x of [-36,0,36]){
  g.surface('abutment',1.6).color('#666669').metalness(0).roughness(.72)
  box(x,-3.82,0,1.82,7.4,10.4)
  box(x,-.28,0,2.12,.38,10.74)
 }
 steel();box(0,-.24,0,72,.48,9.36)
 for(let i=0;i<=12;i++){
  const x=i*6-36,h=crown(x)
  
  steel('#414846');box(x,h,0,.35,.31,9.36)
  if(i<12)for(let d of [-1,1])bar([x,h+.07,d*4.46],[x+6,crown(x+6)+.07,-d*4.46],.137,.105)
  for(const d of [-1,1]){
   let z=d*4.52,strong=i%6===0
   steel();box(x,h/2,z,strong?.55:.265,h,.32)
   for(const e of [-1,1])box(x+e*(strong?.27:.13),h/2,z,.048,h,.446)
   let prev=[x,h-2.3,z]
   for(let j=1;j<=5;j++){
    let a=j*Math.PI/10,p=[x,h-2.3+2.16*Math.sin(a),d*(2.22+2.3*Math.cos(a))]
    bar(prev,p,.274,.246);prev=p
   }
   bar([x,h-2.29,z],[x,h,d*1.43],.093)
   steel('#67574d');box(x,.51,z,.85,.93,.51);box(x,h,z,.88,.74,.48)
   for(let y of [.24,.77,h-.22,h+.22])for(let u of [-.3,.3]){
    let p=[x+u,y,z-d*(y>1?.24:.255)]
    g.cylinder(p,[p[0],y,p[2]-d*.044],.057,.04,5)
   }
   if(strong){
    
    steel();let b=z-d*.96
    box(x,5.04,b,.055,2.28,.055);bar([x,4.38,b],[x,3.89,z],.065)
    g.save().translate(x,3.58,b)
    g.lathe([[0,-.41],[.18,-.37],[.24,-.25],[.17,-.21],[.17,.21],[.33,.23],[.14,.38],[0,.43]],10)
    for(let a of [-1,1])for(let c of [-1,1])box(.147*a,0,c*.147,.03,.52,.03)
    g.surface(null).color('#ffb144').metalness(.05).emissive('#ffa42b',5.5)
    g.lathe([[.18,-.237],[.216,-.17],[.216,.17],[.18,.226]],12)
    g.restore()
   }
   if(i===12)continue
   let end=crown(x+6)
   steel('#525a58');bar([x,h,z],[x+6,end,z],.39,.52)
   for(let u of [-.27,.27])bar([x,h+u,z],[x+6,end+u,z],.56,.065)
   bar([x,.48,z],[x+6,end,z],.15,.17);bar([x,h,z],[x+6,.48,z],.14,.17)
   steel('#343c3e');box(x+3,.115,z,6,.27,.47)
   let broken=(i===3&&d===1)||(i===9&&d===-1)
   for(let j=0;j<4;j++){
    let xx=x+1.5*j
    if(broken&&j===2)continue
    let bend=broken&&j===1?.74:0
    if(j)box(xx,.78,z,.117,1.19,.159)
    for(let y of [.64,1.31])bar([xx,y,z],[xx+1.5,y-bend,z+d*bend*.5],.139,.087)
   }
  }
 }
 
 g.surface('abutment',2.23).color('#413e39').metalness(0)
 for(let i=0;i<45;i++){
  let x=i*1.7-37,h=.25+rnd(i+5)*1.04
  g.cylinder([x,-.53,-10.91],[x+.33,h,-11.63],1.78,.69,6)
 }
 
 for(let j=0;j<31;j++){
  let x=rnd(j+34)*68-34,z=j%3===1?-9.7+rnd(j)*2:11+rnd(j)*30,y=.76+rnd(j+80)*6,lean=rnd(j+10)*1.83-.92
  g.surface(null).metalness(0).color('#232326').roughness(.81)
  g.cylinder([x,-.53,z],[x+lean,y,z],.22,.045,6)
  for(let a of [-1,1]){
   let r=rnd(133+j*3+a),p=[x+a*(.37+r),y*(.43+.44*r),z+a*.52]
   g.cylinder([x+lean*.36,y*.36,z],p,.1,.047,5)
   g.cylinder(p,[p[0]+a*r*.37,p[1]+r*1.77,z+a*.83],.051,.009,4)
  }
 }
})}

;$run.rule=2;$module("ironspan.js",$m,{"game":true});
