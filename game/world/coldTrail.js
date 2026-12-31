import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./coldTrail.js";$run.rule=3;

export const coldPrint=new OffscreenCanvas(768,1280)
const ctx=coldPrint.getContext('2d')
let seed=77001
const rand=()=> (seed=seed*16807%2147483647)/2147483647, jitter=()=>rand()+rand()+rand()-1.5
ctx.scale(256,256)
function blot(x,y,w,h,a=0,k=1){ctx.fillStyle=`rgba(255,255,255,${k})`;ctx.beginPath();ctx.ellipse(x,y,w,h,a,0,6.284);ctx.fill()}
function splash(x,y,dx,dy,size,n,fall=false){
 for(let i=0;i<n;i++){
  const t=jitter(),l=jitter()*(.3+Math.abs(t)),u=x+dx*t-dy*l*.33,v=y+dy*t+dx*l*.33,d=.002+size*rand()**5/(1+Math.abs(t)*2)
  blot(u,v,d*(1+rand()),d,Math.atan2(dy,dx)+jitter()*.46,.55+.44*rand())
  if(d>.009){for(let j=0;j<16;j++)blot(u+jitter()*d*1.48,v+jitter()*d,d*.32,d*.38,0,.75)
   if(fall&&rand()<.46){let h=d*(.75+rand()*14);blot(u,v+h*.5,d*.13,h*.53,0,.8);blot(u,v+h,d*.18,d*.25,0,.94)}
  }
 }
}
ctx.save();ctx.beginPath();ctx.rect(.01,.01,2.98,3.04);ctx.clip()

splash(1.36,.95,.24,.68,.034,245);splash(1.52,1.64,.76,.49,.031,369)
splash(1.64,1.88,.28,.21,.08,199);splash(1.33,1.77,-.79,.32,.031,220)
splash(1.84,2.29,.18,.52,.044,185);splash(.68,2.13,.44,-.13,.026,71)
for(let i=0;i<800;i++){
 let t=rand(),x=1.57+.72*t+.066*Math.sin(t*7.1),y=1.9+.45*t+.033*Math.sin(t*18)
 blot(x+jitter()*.056,y+jitter()*(.026+.2*(1-t)**4),.018+.05*rand(),.004+rand()*.018,.35,.77)
}
for(let j=0;j<37;j++){
 const shift=jitter()*.136,dy=rand()*.13+.86
 for(let i=0;i<56;i++){
  let t=i/56,y=dy+t*(.74+shift),x=1.34+shift+.21*t+.017*Math.sin(7*t)+jitter()*.008
  if(rand()>.27)blot(x,y,.003+.011*rand(),.011+rand()*.025,-.3,.27+.6*t)
 }
}
ctx.restore();ctx.save();ctx.translate(0,3.06);ctx.beginPath();ctx.rect(.01,.01,2.98,1.9);ctx.clip()

splash(1.6,.95,-.71,.47,.03,264,true);splash(1.29,1.18,.31,-.12,.042,123,true)
ctx.translate(1.37,.64);ctx.rotate(.26);ctx.scale(1.35,1.35)
for(let j=-2;j<3;j++){
 const x=j*.033,y=[-.084,-.152,-.176,-.16,-.057][j+2],s=[-.052,-.01,.004,.021,.047][j+2]
 for(let i=0;i<95;i++){
  let t=i/94,d=.009*(.79+rand()*.56),u=x+s*(1-t)**2
  if(rand()>.17)blot(u+jitter()*.005,y*(1-t),d,.006,0,.21+rand()*.68)
  if(i<60)blot(x+.043*t+jitter()*.004,.034+t*(.68+Math.abs(y))**4,.004,.008,0,.29*(1-t))
 }
 blot(x+s,y,.011,.016)
}
for(let i=0;i<360;i++){let x=jitter()*.055,y=jitter()*.047;if(x*x+y*y<.0031)blot(x,y,.008,.009,0,.56)}
ctx.restore()
export const trail=`
 if(abs(p.x)>1.65 && abs(p.x)<4.56 && p.z>60.5 && p.z<63.72 && p.y< -2.07 && p.y> -4.012){
  let east=p.x>0.;let xx=abs(p.x)-1.65;
  let endwall=p.z>63.24 && p.y> -3.916;
  let floor=p.y< -3.94 || east && p.z<61.68 && p.y< -2.905 && p.y<(-3.72+.78*(61.57-p.z));
  if(endwall||floor){
   var uv=vec2f(xx,p.z-60.5);
   if(endwall){uv.y=3.06-p.y-2.07;}
   if(!east){uv.x=2.81-uv.x;uv.y+=select(-.29,.14,endwall);}
   let layer=coldBlood(uv/vec2f(3.,5.)).a*select(.83,1.,east);
   if(layer>.02){
    let fleck=bellNoise(uv*178.);
    let film=layer*(.62+.38*fleck);
    let brick=clamp(dot(s.color,vec3f(2.4,3.1,1.75)),.48,1.15);
    let lake=1.-smoothstep(.05,.27,length(uv-vec2f(1.6,1.9)));
    let oxblood=mix(vec3f(.067,.005,.002),vec3f(.194,.006,.003),film)*(1.-.46*lake);
    s.color=mix(s.color,oxblood*brick*(.69+.47*fleck),min(1.,layer*1.27));
    s.roughness=mix(s.roughness,.63-.39*film,layer);
   }
  }
 }`

export function wreck(g,{L,B,R,S}){
 
 const aged='#976236',soot='#312824',bright='#d49a55',verd='#635337'
 g.save();L(2.48,.134,7.97,.49,()=>{
  g.rotate(0,0,-1.61);S('bi',.29,.39,.67)
  g.color(aged).lathe([[0,-.14],[.096,-.14],[.114,-.132],[.116,-.114],[.104,-.103],[.106,-.057],[.091,-.027],[.048,-.012],[.048,.009],[.022,.02],[0,.02]],24)
  for(let y of [-.134,-.105,-.052])g.color(y===-.105?bright:verd).torus([0,y,0],[0,1,0],y<-.1?.113:.102,.006,20)
  R([0,.01,0],[0,.042,0],soot,.035,.025,12);R([0,.04,0],[0,.065,.009],'#241b18',.009)
  R([0,.022,0],[0,.022,-.068],aged,.004);R([0,.022,-.069],[0,.022,-.078],bright,.02,.02,12)
  for(let k of [-1,1]){
   g.color(verd).tube([[0,-.07,.071*k],[0,-.045,.118*k],[0,.181,.127*k],[.003*k,.241,.088*k],[0,.254,.051*k]],.014,10)
   g.color(bright).tube([[-.076,.015,0],[-.075,.119,.052*k],[-.062,.188,.045*k],[-.031,.239,0]],.0035,6)
  }
  g.color(soot).lathe([[0,.225],[.093,.225],[.091,.235],[.055,.247],[.054,.286],[.071,.294],[.037,.313],[.016,.315],[0,.315]],20)
  g.color(aged).torus([0,.233,0],[0,1,0],.09,.005,22)
  for(let i=0;i<12;i++){let a=i*.524;R([.054*Math.cos(a),.268,.054*Math.sin(a)],[.056*Math.cos(a),.268,.056*Math.sin(a)],'#120f0e',.01,.01,6)}
  g.color(aged).tube([[0,.189,.131],[.032,.334,.146],[.052,.397,.074],[.052,.411,-.064],[.038,.322,-.145],[0,.19,-.13]],.005,7)
 });S(null,1,.14,.39)
 for(let i=0;i<21;i++){
  let x=2.76+jitter()*.46,z=7.59+jitter()*.34,l=.012+rand()**2*.073
  L(x,.02,z,rand()*6,()=>{
   let p=[-l,0,-l*.22],q=[l,.006,-l*.37],v=[l*.22,.006+rand()*.013,l*.55]
   g.color(i%3?'#68807e':'#9aafad').tri(p,q,v);g.color('#daece7').tri(p,v,[v[0]-.005,.001,v[2]])
  })
 }
 
 S('bi',.27,.35,.63);R([2.24,.018,7.69],[2.24,.044,7.69],aged,.04,.036,14)
 g.color(bright).torus([2.24,.045,7.69],[0,1,0],.035,.003,16)
 g.color(soot).torus([2.291,.021,7.59],[0,1,0],.028,.004,14);g.restore()
}

;$run.rule=2;$module("coldTrail.js",$m,{"game":true});
