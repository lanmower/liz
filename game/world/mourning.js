import{gpu,mainCamera}from"../../spawn/draw/gpu.mjs";import{module as $module,time}from"../../spawn/core/world.mjs";import{adds as $adds,run as $run}from"../../spawn/core/run.mjs";import*as $m from"./mourning.js";$run.rule=3;const $z=(v)=>{$run.add=0;return v};import {sound} from "./sound/sound.js"
const shiver=new Float32Array(8)
export const buffers={damaskPull:shiver}
const stands=[[-4,.12,53.73],[-4,4.22,48.034],[4.02,4.22,40.46],[4.004,4.22,46.534],[-4.01,.12,45.581]].map(([x,y,z])=>({x,y,z,rest:0,last:99,age:4}))
export function step(t,dt=$run.dt){const $r=$run.rule,$t=$run.thing;try{
 if(!mainCamera?.at)return
 let p=mainCamera.at,f=mainCamera.forward,dirty=false
 $run.rule=2;for(let i=0;i<stands.length;i++){
  let s=stands[i],x=s.x-p.x,z=s.z-p.z,d=Math.hypot(x,z),off=(x*f.x+z*f.z)<d*.3
  if(d>4||p.y-s.y>2.55||p.y<s.y+.3){s.armed=false;s.start=null}
  else if(d<2.55&&s.rest<time.now){
   if(!s.start)s.start=[p.x,p.z]
   if(Math.hypot(p.x-s.start[0],p.z-s.start[1])>.34)s.armed=true
  }
  if(s.armed&&off&&d>s.last+.002){
   s.age=-.08;s.sign=z<0?-1:1;s.rest=time.now+19;s.armed=false;s.start=null
   sound('cdn/sfx-short-wooden-chair-creak-and-soft-fabric-rustle.mp3',[1,s.x,s.y+1,s.z],{gain:.42,rate:.91+.03*i})
   t.lastStir=time.now
  }
  s.last=d
  if(s.age<2.3){$z(s.age+=$adds(dt));let a=Math.max(0,s.age);shiver[i]=a>=2.3?0:s.sign*Math.sin(a*10.4)*Math.exp(-a*2.17);dirty=true}
 }
 if(dirty)gpu.writeBuffer(shiver);$run.rule=$r;
}finally{$run.rule=$r;$run.thing=$t}}
import {build} from "./mesh/mesh.js"
import {material} from "./relief.js"
import {surfaces,kitOf,textures as panels} from "./bellart.js"
export {attributes} from "./mesh/mesh.js"
export {surfaces}
export const schema='bool'
export const textures={shroud:{source:'cdn/value.f0d3188915e8ecc9e33f023eb9144afb59faa6147c16e1b5d1380452551e2b85.png',surface:'bv',meters:.68},bellArt:panels.bellArt}
export const shader=`var<storage, read> damaskPull: array<f32>;
`+material(surfaces,textures,0,{recolor:Object.keys(surfaces),wear:.21,vertex:`
 let b=c.at;
 let high=b.y>4.;
 let id=select(select(4u,0u,b.z>51.),select(select(3u,2u,b.z<43.),1u,b.x<0.),high);
 let pos=array<vec2f,5>(vec2f(-4.,53.73),vec2f(-4.,48.034),vec2f(4.02,40.46),vec2f(4.004,46.534),vec2f(-4.01,45.581))[id];
 let h=b.y-select(.12,4.22,high);
 let tug=damaskPull[id]*smoothstep(.04,1.65,h)*(1.-smoothstep(.39,.47,distance(b.xz,pos)));
 c.at+=tug*vec3f(-.018*sign(b.x),-.009,.104);
 `,fragment:`
 let cloth=bellNoise(c.at.xz*4.6+c.at.y*1.3);
 let feet=min(abs(c.at.y-.12),abs(c.at.y-4.22));
 let film=smoothstep(.42,.84,cloth*.7+.3*bellNoise(c.at.xy*17.));
 s.color=mix(s.color,vec3f(.248,.219,.17),max(0.,c.normal.y)*(.16+.36*film));
 s.color*=mix(.31+.34*film,1.,smoothstep(.03,.36,feet));
`})
export function mesh(m){build(m,g=>{
 const {L,B,R,S,r,line,pic}=kitOf(g),pi=Math.PI,sides=[-1,1],ink='#32251e',oak='#72523b',wax='#bfac85',bronze='#77613e'
 
 
 function shroud(chair){
  if(!chair){
   g.save();S('bs',1.4,.78)
   const pale='#c4b8a1',lead='#736857',cloak='#978b78',shadow='#463e36'
   const cord=(c,p,w)=>g.color(c).tube(p,w,8)
   g.color(lead).lathe([[0,0],[.318,0],[.32,.052],[.301,.069],[.29,.09],[0,.09]],32)
   const rows=[[.31,.266,.08],[.286,.24,.139],[.245,.19,.46],[.195,.153,.86],[.156,.142,1.07],[.193,.172,1.26],[.221,.142,1.4],[.196,.114,1.451],[.086,.094,1.505],[.073,.064,1.61]]
   g.color(cloak).parametric((u,v)=>{let a=u*2*pi,t=v*9,i=Math.min(8,Math.floor(t)),[x,z,y]=rows[i].map((n,k)=>n+(rows[i+1][k]-n)*(t-i)),f=1+.069*Math.sin(14*a+v*4+Math.sin(6*a+v*7))+.043*Math.sin(21*a-v*4);return [x*Math.sin(a)*f+.022*Math.sin(v*5),y,z*f*Math.cos(a)]},80,37)
   for(let s of sides){
    cord(cloak,[[s*.135,1.405,0],[s*.19,1.354,.015],[s*.219,1.067,.071],[s*.131,1.122,.185],[s*.084,1.184,.214]],[.083,.087,.084,.068,.054])
    cord(lead,[[s*.11,1.149,.207],[s*.086,1.182,.219]],[.071,.068]);cord(pale,[[s*.091,1.173,.215],[s*.084,1.184,.22]],.07)
    cord(pale,[[s*.086,1.18,.219],[s*.036,1.232,.251],[s*.023,1.267,.256]],[.036,.042,.034])
    for(let i=0;i<4;i++){let z=.23+i*.017,h=1.351-.009*Math.abs(i-1)-.014*i;cord(pale,[[s*.032,1.245,z],[s*.017,1.294,z],[s*.009,h,z+.003],[s*.008,h+.006,z]],[.012,.01,.008,.004])}
    cord(pale,[[s*.049,1.23,.28],[s*.033,1.259,.294],[s*.012,1.279,.29]],[.017,.014,.01])
   }
   g.save().translate(-.008,1.638,.065).rotate(.21,-.38,-.096)
   g.color(lead).sphere([0,.001,-.041],[.137,.167,.131],24)
   
   g.color(pale).parametric((u,v)=>{let a=u*2*pi,y=(v-.5)*.286,r=Math.sqrt(Math.max(0,1-(2*v-1)**2)),x=Math.sin(a)*r*(.098+.022*Math.min(0,y*8)),w=Math.abs(x),G=(X,Y,W,H)=>Math.exp(-(((w-X)/W)**2+((y-Y)/H)**2));let f=.016*G(.035,.028,.035,.013)-.013*G(.036,.006,.023,.014)+.011*G(.047,-.024,.025,.021)+.032*G(0,-.018,.012,.042)+.014*G(.009,-.036,.013,.009)+.011*G(0,-.069,.032,.017)+.021*G(0,-.109,.035,.022);return [x,y,r*.109*Math.cos(a)+.032+f*Math.max(0,Math.cos(a))]},72,54)
   for(let s of sides){
    cord(shadow,[[s*.015,.004,.131],[s*.032,-.001,.126],[s*.047,.002,.122],[s*.059,.007,.118]],[.001,.003,.002,.001]);cord(pale,[[s*.015,.008,.131],[s*.033,.005,.13],[s*.048,.006,.124],[s*.059,.01,.117]],[.003,.007,.005,.001]);
    cord(lead,[[0,-.069,.139],[s*.013,-.069,.137],[s*.026,-.071,.128]],[.002,.002,.001]);
    for(let i=0;i<5;i++)cord(lead,[[0,.124,.101],[s*.056,.105,.097-i*.006],[s*(.088+i*.005),.061,.077-i*.012],[s*.091,-.039,.072-i*.011],[s*(.117+i*.004),-.181,.068-i*.011]],[.009,.014,.016,.012,.008])
   }
   function veil(u,v){let a=(u-.5)*pi,b=Math.sin(a),c=Math.cos(a),f=Math.max(0,v-.37);return [b*(.143+.126*f+.009*Math.sin(15*a+v*3)),.134*c-.36*v+.034,.149-.314*v+.032*c+.009*Math.cos(16*a)]}
   g.color(cloak).parametric(veil,48,14);cord(pale,Array.from({length:41},(_,i)=>veil(i/40,0)),.009)
   g.restore();g.restore();return
  }

  S('bo',1.14,.67)
  if(chair){for(let x of sides)for(let z of sides)R([x*.248,.01,z*.245],[x*.212,.513,z*.209],ink,.027,.039,8);B(0,.469,0,.538,.116,.463,oak,.014)}else{R([0,.049,0],[0,1.55,0],ink,.054,.064,9);for(let j=0;j<3;j++)L(0,0,0,j*2*pi/3,()=>R([0,.184,0],[.234,.029,0],ink,.043,.032,7))}
  let steps=chair?[[0,0,1.235,-.234],[.215,.039,1.18,-.227],[.292,.072,1.129,-.219],[.31,.11,.92,-.213],[.33,.183,.687,-.142],[.349,.283,.56,-.013],[.342,.323,.516,0],[.329,.33,.412,0],[.353,.342,.25,0],[.392,.36,.112,0],[.427,.368,.038,0],[.483,.39,.012,0]]:[[0,0,1.831,0],[.089,.094,1.805,0],[.141,.142,1.729,0],[.157,.162,1.568,0],[.252,.186,1.47,0],[.292,.207,1.423,0],[.312,.222,1.347,0],[.313,.229,1.19,0],[.284,.22,.903,0],[.297,.245,.545,0],[.32,.285,.28,0],[.356,.323,.096,0],[.386,.36,.039,0],[.414,.375,.009,0]]
  const end=steps.length-1
  function patch(u,v){let a=pi*2*u,t=v*end,i=Math.min(end-1,Math.floor(t)),[w,d,y,z]=steps[i].map((x,k)=>x+(steps[i+1][k]-x)*(t-i));let bend=.02*Math.sin(a*4.0+v*11);let flute=1+(.09*Math.sin(11*a+.76*Math.cos(6*v+3*a))+.04*Math.cos(a*19+5*v)+.041*Math.sin(a*6-4*v))*Math.min(1,v*4);let hem=Math.max(0,(v-.8)*5)**2
   if(!chair){
    const X=Math.sin(a)*w,front=Math.max(0,Math.cos(a))**4,gauss=(x0,y0,sx,sy)=>Math.exp(-(((X-x0)/sx)**2+((y-y0)/sy)**2))
    let head=Math.min(1,Math.max(0,(y-1.45)*6))*Math.min(1,v*16)
    z+=.082*head; y+=.27*head*X
    flute=1+(flute-1)*(1-.78*head)
    z+=front*(.056*gauss(.012,1.641,.026,.05)+.028*gauss(0,1.71,.113,.024)-.016*(gauss(.054,1.678,.034,.023)+gauss(-.044,1.678,.033,.024))+.024*gauss(.01,1.554,.062,.035)+.066*gauss(-.124,1.217,.088,.123))
    for(let j=0;j<4;j++)z+=front*.031*gauss(-.164+j*.028,1.274-.013*j,.014,.046)
   }
   return [Math.sin(a)*w*flute+.036*Math.sin(v*4),y+hem*(.012+.011*Math.sin(9*a))+.007*Math.sin(5*a)*Math.sin(v*pi),z+Math.cos(a)*d*flute+bend*Math.sin(v*pi),u,v]}
  g.save().surface(null).texture('shroud').color(chair?'#c7b99e':'#b1a694').roughness(.98).metalness(0).parametric(patch,chair?64:108,chair?end*2:end*6);g.restore()
  for(let i=0;i<42;i++){let u=r(),a=patch(u,1).slice(0,3);R(a,[a[0]+.012,.004,a[2]+.021],wax,.003,.001,4)}
 }
 function crate(w,h,d,slant){S('bo',1.39,.84);B(0,h*.5,0,w-.039,h-.029,d-.045,ink)
  for(let j=0;j<5;j++){let c=['#65503b','#816747','#654331','#866444','#644931'][j];B((j-2)*w/5,h/2,d*.5,w/5-.005,h,.027,c,.004);B((j-2)*w/5,h-.008,0,w/5-.004,.022,d,c);for(let s of sides)B(s*w*.5,h/2,(j-2)*d/5,.024,h,d/5-.006,c)}
  for(let s of sides){B(s*(w*.5-.039),h/2,d*.5+.024,.078,h,.032,oak,.005);B(0,h/2+s*(h/2-.037),d*.5+.024,w-.158,.074,.034,oak,.006)}
  line(-.42*w,.089,.41*w,h-.085,d*.5+.049,.079,.024,'#957654',.003)
  S('bi',.56,.59,.52);for(let s of sides)for(let j of sides)R([s*(w*.5-.038),h*.5+j*(h*.5-.044),d*.5+.031],[s*(w*.5-.038),h*.5+j*(h*.5-.044),d*.5+.054],ink,.009,.011,6)
 }
 function folios(n){for(let i=0;i<n;i++)L(0,i*.063,0,(r()-.5)*.69,()=>{let cover=['#4e2720','#483c2c','#35453e'][i%3];S('bp',.46,.96);B(0,.032,0,.342,.045,.241,wax,.004);S('bv',.58,.82);for(let h of [.006,.056])B(0,h,0,.355,.01,.261,cover,.002);B(0,.031,.132,.355,.055,.014,cover,.005);for(let x of [-.139,-.115,.123])B(x,.031,.14,.009,.054,.002,bronze)})}
 function bottles(){for(let j=0;j<3;j++)L((j-1)*.137,0,.04*Math.sin(j*2),0,()=>{let h=.124+r()*.16;S('bi',.27,.27,.33);g.color(j%2?'#39504a':'#573727').lathe([[.044,0],[.049,.015],[.047,h*.68],[.025,h*.78],[.021,h],[.027,h],[.026,h+.02],[0,h+.021]],11);S('bp',.52,.9);R([0,.04,0],[0,h*.58,0],wax,.049,.05,11);R([0,h+.016,0],[0,h+.048,0],oak,.017,.019,7)})}
 function portrait(x,y,z,index){L(x,y,z,0,()=>{g.save().rotate(-.271,0,.025);pic(0,.545,0,.575,.916,index);g.restore()})}
 
 function wall(x,y,z,f){L(x,y,z,-Math.sign(x)*pi/2,f)}
 wall(-4,4.22,47.34,()=>{L(-.694,0,0,.074,()=>shroud(false));L(.196,0,-.048,-.072,()=>{crate(.798,.486,.52);L(0,.492,0,0,()=>folios(4))});portrait(.803,0,.237,1);L(.08,0,.335,0,bottles)})
 wall(4.02,4.22,45.97,()=>{L(.564,0,.016,.072,()=>shroud(true));L(-.427,0,0,.012,()=>{crate(.805,.582,.487);L(-.12,.587,.03,-.13,()=>crate(.452,.253,.342));L(.23,.585,.01,1.52,bottles)});L(-.61,0,.326,0,()=>folios(2))})
 wall(-4.01,.12,46.24,()=>{L(.659,0,0,-.076,()=>shroud(true));portrait(-.655,0,.118,2);L(-.171,0,.093,.167,()=>folios(7));L(-.96,0,.256,.33,bottles)})
 wall(4.02,.12,48.13,()=>{L(-.72,0,.012,.024,()=>{crate(.923,.58,.52);L(-.14,.586,0,.097,()=>folios(5))});L(.211,0,-.113,-.041,()=>{crate(.772,.351,.42);L(.08,.354,0,0,bottles)});portrait(.813,0,.201,3)})
 wall(4.02,4.22,40.46,()=>{shroud(false);L(.435,0,.188,.37,()=>folios(5))})
 wall(-4,.12,53.73,()=>{L(0,0,0,-.091,()=>shroud(false));L(-.417,0,.22,0,bottles)})
})}

;$run.rule=2;$module("mourning.js",$m,{"step":"each","game":true});
