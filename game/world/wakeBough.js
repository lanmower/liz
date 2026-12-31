import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./wakeBough.js";$run.rule=3;import {build,material} from "./mesh/mesh.js"

export {attributes} from "./mesh/mesh.js"
export const schema='bool'
export const bounds=[1.4,12.4,1.3]
export const surfaces={hide:'cdn/texture-leather.png.pbr.json',wool:'cdn/texture-fabric.png.pbr.json'}
const textures={}
export const shader=material(surfaces,textures,.43,{recolor:['wool','hide'],vertex:`
 let t=camera.time;
 let l=max(0.,5.8-c.at.y)*(1.-smoothstep(.57,.86,abs(c.at.x)));
 let a=.046*sin(t*1.73)+.014*sin(t*2.14);
 let b=.14*sin(t*.82)*smoothstep(.12,1.35,l);
 let q=c.at.xz-vec2f(0.,25.6);
 c.at+=vec3f(a*l-b*q.y,l*a*a*.5,.019*l*cos(t*1.74)+b*q.x);
`,fragment:`
 // Rain and lantern bounce pick out the edges but keep the wool dark.
 let faceRain=1.-clamp(dot(s.normal,normalize(camera.at-c.at)),0.,1.);
 let wetWool=smoothstep(2.64,3.05,c.local.y)*(1.-smoothstep(3.92,4.,c.local.y));
 let runV=bellNoise(vec2f(c.local.x*89.+c.local.z*72.,c.local.y*8.));
 s.emissive+=vec3f(.013,.019,.029)*faceRain*faceRain*(.34+.66*runV)+s.color*vec3f(.032,.043,.061)*wetWool;
 s.roughness=clamp(s.roughness+.09*wetWool-.16*smoothstep(.63,.9,runV),.38,.91);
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
 const wool='#414844', trim='#292e2c',skin='#998073'
 
 const rows=[[.64,.253,.153,.035],[.8,.222,.144,.025],[.94,.197,.133,.018],[1.1,.167,.12,.012],[1.27,.193,.142,-.007],[1.39,.216,.137,-.016],[1.455,.18,.104,-.014],[1.526,.074,.075,0]]
 function panel(u,v){
  let t=v*7,i=Math.min(6,Math.floor(t)),[y,w,d,z]=rows[i].map((a,j)=>a+(rows[i+1][j]-a)*(t-i)),split=Math.max(0,1-v*2.75)**2,a=(2*u-1)*(Math.PI-.62*split),x=Math.sin(a),k=Math.cos(a)
  let fold=(.004+.013*(1-v)**3)*Math.sin(a*13+v*4)+.005*Math.sin(7*a-4*v)+.008*Math.cos(y*58+x*6)*Math.exp(-90*(y-1.13)**2)
  return [x*(w+fold),y+(.072*k*-1+.018*Math.sin(6*a))*(1-v)**4+.044*x*v*v,z+(d+fold)*k]
 }
 g.surface('wool',.32).color('#262225').sphere([0,.864,.017],[.188,.156,.122],16)
 g.color(wool).parametric(panel,46,34)
 g.color(trim).tube(Array.from({length:47},(_,j)=>panel(j/46,0)),.007,6)
 for(let u of [.135,.865])g.color('#303834').tube(Array.from({length:21},(_,j)=>panel(u,j/20)),.003,5)
 
 for(let s of [-1,1]){
  const tail=(u,v)=>[s*(.012+.169*u+.03*(1-v)),.458+.35*v+.05*u+.018*Math.cos(9*u+s)*(1-v)**3,.181-.065*u*u-.027*v+.013*Math.sin(10*u+2*v)]
  g.color('#363b37').parametric(tail,16,8)
  g.color(trim).tube(Array.from({length:17},(_,j)=>tail(j/16,0)),.006,5)
 }
 g.save().surface(null).color('#a48655').metalness(.58)
 g.tube(Array.from({length:17},(_,j)=>[.006+j*.009,1.137-.067*Math.sin(j*Math.PI/16),-.124-.019*Math.sin(j*Math.PI/16)+.053*(j/16)**2]),.0026,5)
 g.restore()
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
  
  function sleeveCut(u,v){
   const a=u*2*Math.PI,elbow=Math.exp(-((v-.49)**2)*98),wrist=Math.exp(-((v-.91)**2)*240)
   const w=.048+.04*(1-v)+(.012*elbow+.006*wrist)*Math.sin(v*82+2.3*Math.sin(a))+.004*Math.sin(5*a+v*4)
   return [s*(.158+.11*(1-(1-v)**3))+w*Math.sin(a),1.414+dy-.556*v+.012*Math.cos(a+v*3),-.014+.032*Math.sin(v*Math.PI)-(-fz-.014)*v*v+w*Math.cos(a)]
  }
  g.color(wool).parametric(sleeveCut,18,28)
  g.color(trim).tube(Array.from({length:23},(_,i)=>sleeveCut(s>0?.255:.745,i/22)),.0027,5)
  for(let j=0;j<3;j++){
    let p=sleeveCut(s>0?.34:.66,.82+.054*j)
    g.save().surface(null).metalness(.56).color('#8d7147').sphere(p,.007,7).restore()
  }
  g.color(trim).cylinder([fx,.894+dy,fz*.91],[fx,.851+dy,fz],.053,.051,16)
  g.color('#b8a582').cylinder([fx,.852+dy,fz],[fx,.836+dy,fz],.04,.038,12)
  g.save().translate(fx,.837+dy,fz).rotate(.22,-.37*s,.08*s).surface(null).color(skin).roughness(.81)
  g.sphere([0,-.038,0],[.024,.055,.043],12)
  for(let j=0;j<4;j++){
   const z=(j-1.5)*.019, h=[.15,.158,.149,.132][j],flex=.025+.007*j
   const fingerArc=[[0,-.066,z],[.002*s,-.088,z],[-.006*s,-h+.026,z*1.12],[-flex*.66*s,-h+.007,z*1.1],[-flex*s,-h,z]]
   g.tube(fingerArc,[.012,.0105,.009,.008,.006],7)
   g.sphere(fingerArc[4],.006,7)
  }
  g.tube([[0,-.029,-.026],[-.019*s,-.062,-.05],[-.029*s,-.093,-.046]],[.018,.015,.009],8).restore()
  let x=.103*s,z=s>0?.104:.022,y=.114+.033*s
  g.color('#27232a').tube([[x,.969,0],[x,.787,0],[x,.581,-.046],[x,.526,-.055],[x,.492,-.052],[x,.47,-.045],[x,.437,-.027],[x,.364,.002],[x,.224,z*.84],[x,y+.064,z],[x,y+.046,z]],[.099,.091,.072,.074,.066,.074,.068,.07,.051,.062,.056],15)
  
  
  g.save().translate(x,y,z).rotate(-.89+s*.26,-s*.26,s*.105).surface('hide',.24).roughness(.56)
  const lastSection=[[-.215,.003,-.023,.006],[-.209,.029,-.032,.014],[-.191,.048,-.039,.024],[-.16,.058,-.044,.03],[-.126,.063,-.046,.032],[-.1,.061,-.047,.038],[-.071,.053,-.044,.052],[-.046,.045,-.036,.083],[-.017,.044,-.029,.117],[.02,.051,-.026,.13],[.055,.05,-.025,.123],[.075,.041,-.025,.094],[.085,.022,-.024,.066],[.087,.003,-.022,.041]]
  function bootPoint(i,a,band=0){let [z,w,lo,hi]=lastSection[i];let v=Math.sin(a),u=Math.cos(a),off=s*.009*Math.max(0,-z*5);return [off+u*w*(band?1.06:1),band?lo+band*.009:lo+(hi-lo)*(.5+.5*v)**1.47,z]}
  for(let i=1;i<lastSection.length;i++){
   let j=i-1
   g.color(i<5?'#382b25':'#49342b')
   for(let k=0;k<16;k++){
    let a=k*Math.PI/8,b=a+Math.PI/8;g.quad(bootPoint(j,a),bootPoint(i,a),bootPoint(i,b),bootPoint(j,b))
   }
   for(let a of [0,Math.PI]){
    for(const [top,bot,col] of [[.52,-.05,'#7a573c'],[-.05,-1.34,'#241e1a']])g.color(col).quad(bootPoint(i,a,top),bootPoint(j,a,top),bootPoint(j,a,bot),bootPoint(i,a,bot))
   }
   g.color('#322a24').quad(bootPoint(j,0,-1.34),bootPoint(i,0,-1.34),bootPoint(i,Math.PI,-1.34),bootPoint(j,Math.PI,-1.34))
  }
  g.color('#281f1c').box([-.046,-.069,-.002],[.046,-.033,.078],.009)
  g.color('#4b3728').box([-.045,-.059,.001],[.045,-.055,.075],.002)
  for(let j=0;j<6;j++)g.color('#181614').box([-.04,-.061,-.179+j*.016],[.04,-.055,-.176+j*.016],.001)
  for(let j of [4,5])g.color('#241b16').tube(Array.from({length:15},(_,k)=>bootPoint(j,k*Math.PI/14)),.0019,5)
  for(let j=0;j<5;j++){
    let t=j/4,ht=.039+t*.069,zz=-.102+t*.078
    g.color('#211a15').tube([[-.023,ht-.009,zz],[0,ht+.006,zz+.004],[.022,ht-.003,zz+.012]],.0026,5)
  }
  g.restore()
 }
 g.surface(null).color('#8a6c39').metalness(.76)
 for(let i=0;i<4;i++){let p=panel(0,.315+i*.089);g.sphere([.012,p[1],p[2]-.004],[.012,.012,.006],10)}
 g.metalness(0).color(skin).sphere([-.026,1.548,-.059],[.07,.09,.067],12)
 
 g.save().surface('wool',.24).color(trim).tube([[-.077,1.477,-.088],[-.097,1.518,-.008],[-.072,1.549,.026],[0,1.554,.038],[.067,1.562,.01],[.088,1.52,-.071]],.033,10).restore()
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
