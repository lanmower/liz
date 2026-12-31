import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./wakeBough.js";$run.rule=3;import {build,material} from "./mesh/mesh.js"

export {attributes} from "./mesh/mesh.js"
export const schema='bool'
export const bounds=[1.4,12.4,1.3]
export const surfaces={wool:'cdn/texture-fabric.png.pbr.json'}
const textures={}
export const shader=material(surfaces,textures,.43,{recolor:['wool'],vertex:`
 let t=camera.time;
 let l=max(0.,5.8-c.at.y)*(1.-smoothstep(.57,.86,abs(c.at.x)));
 let a=.046*sin(t*1.73)+.014*sin(t*2.14);
 let b=.14*sin(t*.82)*smoothstep(.12,1.35,l);
 let q=c.at.xz-vec2f(0.,25.6);
 c.at+=vec3f(a*l-b*q.y,l*a*a*.5,.019*l*cos(t*1.74)+b*q.x);
`,fragment:`
 let mottled=bellNoise(c.local.xz*9.+c.local.y*3.);
 s.color*=(.31+.64*mottled)*mix(.54,1.,smoothstep(3.06,3.26,c.at.y)+1.-smoothstep(2.9,3.04,c.at.y));
 // Stains in rest space follow the fabric through the wind.
 let p=c.local;
 if(p.y>2.93 && p.y<4.06){
  let uv=vec2f(p.x-.034*(p.y-2.4)-.13*p.z,p.y-3.86);
  let grain=bellNoise(uv*87.+p.z*12.);
  let wick=bellNoise(uv*25.+p.z*6.);
  let riv=bellNoise(uv*vec2f(135.,7.)+wick*.98);
  let rag=.32*(grain-.5)+.68*(wick-.5);
  let bib=length((uv+vec2f(.048,.059))*vec2f(6.5,4.9));
  let streak=abs(uv.x+.067+.028*uv.y)*10.+abs(uv.y+.18)*1.44+(.56-riv)*1.65;
  let stain=min(bib,streak+.18)*1.0-rag;
  let front=(1.-smoothstep(-.079,.01,p.z))*smoothstep(-.81,-.42,uv.y)*(1.-smoothstep(.084,.18,uv.y));
  let sleeve=length((uv-vec2f(.271,-.596))*vec2f(14.,7.))-rag;
  let blood=max((1.-smoothstep(.64,1.18,stain))*front,1.-smoothstep(.58,1.03,sleeve));
  let wet=smoothstep(.46,.9,blood)*(.4+.6*riv);
  let soak=blood*(1.-smoothstep(.035,.126,uv.y))*(.72+.28*wick);
  s.color=mix(s.color,vec3f(.045,.0007,.0013)*(.26+.74*grain)*(.62+.68*wick),smoothstep(.18,.83,soak));
  s.roughness=mix(s.roughness,.32,wet);
 }
`})
export function mesh(m){build(m,g=>{
 g.surface('wool',.16).color('#a1845e').cylinder([0,5.86,0],[0,4.02,0],.022,.021,9)
 for(let j=-2;j<=2;j++)g.torus([j*.029,5.8,0],[1,0,-.27],.169,.017,14)
 g.save().translate(0,2.4,0).rotate(0,.13,-.034)
 const wool='#30342f', trim='#1b201e',skin='#887065'
 
 const rows=[[.64,.253,.153,.035],[.8,.222,.144,.025],[.94,.197,.133,.018],[1.1,.167,.12,.012],[1.27,.193,.142,-.007],[1.39,.216,.137,-.016],[1.455,.18,.104,-.014],[1.526,.074,.075,0]]
 function panel(u,v){
  let t=v*7,i=Math.min(6,Math.floor(t)),[y,w,d,z]=rows[i].map((a,j)=>a+(rows[i+1][j]-a)*(t-i)),split=Math.max(0,1-v*2.75)**2,a=(2*u-1)*(Math.PI-.62*split),x=Math.sin(a),k=Math.cos(a)
  let fold=(.004+.013*(1-v)**3)*Math.sin(a*13+v*4)+.005*Math.sin(7*a-4*v)+.008*Math.cos(y*58+x*6)*Math.exp(-90*(y-1.13)**2)
  return [x*(w+fold),y+(.072*k*-1+.018*Math.sin(6*a))*(1-v)**4+.044*x*v*v,z+(d+fold)*k]
 }
 g.surface('wool',.32).color(wool).parametric(panel,52,42)
 for(let u of [0,.5,1])g.color(trim).tube(Array.from({length:30},(_,j)=>panel(u,j/29)),.004,5)
 g.color('#342825').tube([[0,1.17,-.115],[0,1.38,-.154],[0,1.49,-.096]],[.018,.056,.066],10)
 g.color('#b5a17c').cylinder([0,1.477,-.029],[0,1.575,-.046],.09,.072,16)
 g.color(trim).tube([[-.018,1.243,-.158],[0,1.36,-.191],[0,1.451,-.158]],[.009,.031,.016],9)
 g.color(trim).sphere([0,1.451,-.126],[.046,.05,.031],10)
 for(let s of [-1,1]){
  let pos=(x,y,z)=>[s*x,y+s*x*.16,z]
  g.color(trim).quad(pos(.064,1.524,-.071),pos(.156,1.432,-.119),pos(.094,1.383,-.159),pos(.006,1.213,-.153))
  g.color('#505048').tri(pos(.064,1.532,-.074),pos(.139,1.455,-.13),pos(.034,1.414,-.169))
  g.color('#242622').quad([s*.074,.996,-.126],[s*.182,.968,-.066],[s*.18,.922,-.074],[s*.072,.948,-.13])
  let dy=s*.039,fx=.268*s,fz=s>0?-.125:-.047
  g.color(wool).tube([[s*.134,1.393+dy,-.009],[s*.204,1.371+dy,-.019],[s*.242,1.3+dy,-.023],[s*.268,1.158+dy,.01],[fx,1.133+dy,.012],[fx,1.105+dy,0],[fx,1.076+dy,fz*.26],[fx,1.043+dy,fz*.48],[fx,.86+dy,fz]],[.091,.09,.077,.063,.074,.065,.072,.064,.048],16)
  g.color(trim).cylinder([fx,.894+dy,fz*.91],[fx,.851+dy,fz],.053,.051,16)
  g.color('#b8a582').cylinder([fx,.852+dy,fz],[fx,.836+dy,fz],.04,.038,12)
  g.save().translate(fx,.837+dy,fz).rotate(.22,-.37*s,.08*s).surface(null).color(skin).roughness(.81)
  g.sphere([0,-.041,0],[.024,.061,.042],12)
  for(let j=0;j<4;j++){let z=(j-1.5)*.019,h=[.15,.158,.149,.132][j];g.tube([[0,-.069,z],[0,-.11,z],[-.016*s,-h+.012,z],[-.033*s,-h,z-.007]],[.012,.01,.009,.006],7)}
  g.tube([[0,-.029,-.026],[-.019*s,-.062,-.05],[-.029*s,-.093,-.046]],[.018,.015,.009],8).restore()
  let x=.103*s,z=s>0?.104:.022,y=.114+.033*s
  g.color('#27232a').tube([[x,.969,0],[x,.787,0],[x,.581,-.046],[x,.526,-.055],[x,.492,-.052],[x,.47,-.045],[x,.437,-.027],[x,.364,.002],[x,.224,z*.84],[x,y+.064,z],[x,y+.046,z]],[.099,.091,.072,.074,.066,.074,.068,.07,.051,.062,.056],15)
  g.save().translate(x,y,z).rotate(-.93+s*.21,-s*.28,s*.1).surface(null).color('#261b16').roughness(.49)
  g.cylinder([0,.01,0],[0,.084,.075],.064,.054,12).sphere([0,0,-.058],[.061,.062,.143],16)
  g.color('#141110').sphere([0,-.043,-.066],[.066,.027,.149],16).box([-.051,-.087,-.012],[.051,-.051,.066],.008)
  g.color('#49372a').torus([0,-.046,-.066],[0,1,0],.061,.004,16).restore()
 }
 g.surface(null).color('#8a6c39').metalness(.76)
 for(let i=0;i<4;i++){let p=panel(0,.315+i*.089);g.sphere([.012,p[1],p[2]-.004],[.012,.012,.006],10)}
 g.metalness(0).color(skin).sphere([-.026,1.548,-.059],[.07,.09,.067],12)
 g.save().translate(-.076,1.59,-.139).rotate(-1.02,.23,.64)
 g.sphere([0,.019,0],[.094,.117,.11],20).sphere([0,-.05,-.039],[.081,.082,.079],18)
 g.tube([[0,.013,-.099],[0,-.04,-.129],[0,-.051,-.119]],[.011,.016,.014],10)
 g.color('#382727').sphere([0,-.077,-.111],[.032,.005,.006],10)
 for(let s of [-1,1]){
 g.color('#775950').sphere([.09*s,-.02,0],[.016,.035,.021],10)
 g.color('#453333').sphere([s*.036,-.009,-.099],[.026,.013,.008],10)
 g.color('#211b18').tube([[s*.012,.012,-.111],[s*.042,.022,-.104],[s*.069,.014,-.08]],[.005,.009,.003],6)
 }
 g.color('#171413').roughness(.52).sphere([0,.052,.018],[.104,.102,.117],20)
 for(let j=0;j<49;j++){let a=j*2.4,x=Math.sin(a),z=Math.cos(a),end=-.066-.042*Math.sin(j*7)+.055*Math.max(0,-z);g.color(j%4?'#191615':'#30261f').tube([[.02,.142,.014],[x*.072,.123,z*.09],[x*.102,.062,z*.116],[x*.1,.016,z*.13-.016],[x*.087,end,z*.113-.066]],[.016,.019,.015,.009,.001],6)}
 g.restore().restore()
})}

;$run.rule=2;$module("wakeBough.js",$m,{"game":true});
