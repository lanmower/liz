import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./bellgrounds.js";$run.rule=3;import {build as bakeShared,material} from "./stoneBudget.js"
export {attributes} from "./mesh/mesh.js"
export const schema={batch:"u16",kind:'u8',seed:'u16'}
export const surfaces={graveAsh:'cdn/texture-stone.png.pbr.json',graveYew:'cdn/texture-bark.png.pbr.json',graveIron:'cdn/texture-iron.png.pbr.json'}
function inscription(name,dates){
 const page=new OffscreenCanvas(384,416),p=page.getContext('2d'); p.fillStyle='#88877e';p.fillRect(0,0,384,416); p.textAlign='center';p.fillStyle='#34322c';p.shadowColor='#cbc6b0';p.shadowOffsetY=2
 for(const [word,y,font] of [['✦',56,'48px serif'],['In Loving Memory',107,'italic 32px serif'],[name,181,'bold 48px serif'],['BELLGRAVE',238,'bold 46px serif'],[dates,296,'33px serif'],['Until the dawn',364,'italic 30px serif']]){p.font=font;p.fillText(word,192,y)}return page
}
import {firBough,firTips} from "./firBough.js"
import {crownFork,rookSprays,tallAsh} from "./rookleaf.js"
export const textures={firTips,rookSprays,graveInk:{source:[inscription('SYBIL','1842 – 1891'),inscription('EDGAR','1839 – 1891'),inscription('ADA','1871 – 1891'),inscription('RUTH','1812 – 1870'),inscription('JAMES','1810 – 1889'),inscription('FLORENCE','1851 – 1874'),inscription('HENRY','1879 – 1891'),inscription('MAY','1820 – 1871'),inscription('ALICE','1801 – 1870')],surface:'graveAsh',meters:.76}}
export const shader=material(surfaces,textures,.43,{recolor:Object.keys(surfaces),wear:.28,normalScale:1.35,fragment:`
 let damp=1.-smoothstep(.025,.44,c.at.y);
 s.color*=mix(vec3f(1.),vec3f(.46,.54,.38),damp);
 s.roughness*=1.-.35*damp;
 if(bellgrounds_kind(c.thing)==4. && c.at.y>2.133 && c.at.y<2.63){
  let paneAngle=atan2(c.local.x,c.local.z)*.95492966;
  let rib=abs(fract(paneAngle+.5)-.5);
  // A wavering mantle inside the six panes, not a luminous iron frame.
  let centre=vec3f(at_x(c.thing),2.373,at_z(c.thing));
  let sight=normalize(camera.at-centre);let q=c.at-centre;
  let side=normalize(vec3f(sight.z,0.,-sight.x)+vec3f(.0001,0.,0.));
  let phase=camera.time+centre.x*11.;let flutter=sin(phase*7.9)*.041+sin(phase*17.1)*.025;
  let map=vec2f(q.x+q.z*.62,q.y);let film=bellNoise(map*vec2f(82.,16.));
  let soot=smoothstep(.118,.303,abs(q.y-.025)+film*.04);
  let core=vec2f(dot(side,q)+.013*(film-.5)+.004*sin(phase*5.),dot(q,cross(sight,side)));
  let fire=exp(-dot(core*vec2f(19.,9.),core*vec2f(19.,9.)));
  let live=select(.42,.25,abs(centre.x-2.35)<.05);
  s.color*=.21;
  s.emissive=smoothstep(.086,.119,rib)*live*(1.+flutter)*(.64+.53*film)*(1.-.88*soot)*(vec3f(1.44,.473,.091)+vec3f(6.,4.3,1.8)*fire);
 }
 if(round(c.material.z*255.)==2. && bellgrounds_batch(c.thing)==0. && bellgrounds_kind(c.thing)<1.5){
  let p=c.at;let n=c.normal;let x=select(p.x,p.z,abs(n.x)>abs(n.z));
  let wet=bellNoise(vec2f(x*2.1,p.y*.71));let u=x+.055*wet+.018*bellNoise(vec2f(x*7.,p.y*3.));
  let ridges=bellNoise(vec2f(u*25.,p.y*2.8));let crack=1.-smoothstep(.12,.48,ridges);
  let near=1.-smoothstep(5.,22.,distance(camera.at,p));
  let chip=bellNoise(vec2f(x*89.,p.y*23.));
  let moss=smoothstep(.52,.8,wet*.63+chip*.24+.26*n.y+.19*ridges+.14*damp);
  s.color*=mix(vec3f(.7),vec3f(1.31),wet)*(1.+near*(.61*(chip-.5)-.72*crack));
  s.color=mix(s.color,vec3f(.106,.128,.054)*(.27+.84*chip),moss*.67);
  s.roughness=.43+.4*crack+.13*chip;
  s.normal=normalize(s.normal+vec3f(n.z,.17,-n.x)*near*(ridges-.5)*.56);
 }`})
const {sin,cos,PI}=Math
function iron(g){g.surface('graveIron',.54).color('#383737').metalness(.71).roughness(.53)}
function stone(g,col='#787671'){g.surface('graveAsh',1.25).color(col).roughness(.92).metalness(0)}
function brass(g){g.surface('graveIron',.4).color('#a77a42').metalness(.82).roughness(.42)}
function lamp(g){
 stone(g);g.box([-.32,-.05,-.32],[.32,.16,.32],.035);iron(g)
 g.lathe([[.25,.15],[.25,.21],[.18,.24],[.16,.3],[.135,.69],[.16,.73],[.145,.79],[.09,.86],[.071,1.95],[.14,2.04],[.23,2.08],[.23,2.13]],12)
 brass(g); for(const [y,r] of [[.31,.168],[.725,.17],[.84,.112],[1.9,.095],[2.11,.247]])g.lathe([[r*.89,y-.028],[r,y-.011],[r,y+.012],[r*.9,y+.025]],12)
 g.save();g.color('#6e858e').metalness(.46).roughness(.12).surface(null);g.lathe([[.175,2.12],[.24,2.64]],6);g.restore()
 iron(g);for(let j=0;j<6;j++){
 g.save();g.rotate(0,j*PI/3,0);g.cylinder([0,2.12,.18],[0,2.65,.249],.018,.02,6);g.tube([[0,1.68,.06],[0,1.81,.128],[0,1.93,.22],[0,2.02,.205],[0,2.08,.17]],.013,5);g.restore()}
 
 iron(g);g.lathe([[.245,2.63],[.275,2.645],[.264,2.68],[.309,2.694],[.314,2.71],[.286,2.726],[.217,2.747],[.173,2.777],[.14,2.821],[.113,2.868],[.098,2.885],[.084,2.904],[.084,2.97],[.107,2.981],[.104,2.998],[.052,3.023],[0,3.03]],36)
 brass(g);for(let [y,r] of [[2.641,.271],[2.705,.313],[2.884,.113],[2.993,.105]])g.torus([0,y,0],[0,1,0],r,.007,32)
 for(let j=0;j<12;j++){
 g.save().rotate(0,j*PI/6,0);brass(g);g.cylinder([0,2.887,.092],[0,2.982,.092],.009,.009,6)
 g.tube([[0,2.716,.306],[0,2.752,.218],[0,2.783,.174],[0,2.826,.141],[0,2.884,.112]],.006,6)
 if(!(j%2)){iron(g);g.rotate(0,PI/6,0)
 g.tube([[-.118,2.625,.216],[-.083,2.572,.21],[-.048,2.557,.21],[0,2.515,.206],[.048,2.557,.21],[.083,2.572,.21],[.118,2.625,.216]],.008,6)
 brass(g);g.sphere([0,2.52,.208],[.014,.028,.013],8)}g.restore()}
 brass(g);g.lathe([[.044,3.011],[.036,3.059],[.058,3.076],[.061,3.102],[.044,3.141],[.019,3.164],[0,3.232]],18)
}
function marker(g,i){
 if(i>=0){
 g.save()
 const soil=['#464839','#4d493b','#434539'][i%3]
 stone(g,soil);g.box([-.42,-.065,-.09],[.42,.059,1.21],.048)
 for(let side of [-1,1]){
   for(let k=0;k<2;k++){
    stone(g,k?'#595446':'#646052');g.box([side*.405-.045,-.025,.26+k*.484],[side*.405+.045,.092+.017*Math.sin(i+k),.731+k*.484],.014)
   }
   for(let k=0;k<12;k++){
    let x=side*(.31+.041*Math.cos(k*31)),z=.31+k*.071,h=.092+.087*Math.sin(i*2+k*4)**2
    g.surface(null).color(k%2?'#65613b':'#494d2d');for(let a of [-1,1])g.tri([x-.023,.045,z],[x+.022,.052,z+.023],[x+a*.068,h,z+.069])
   }
 }
 stone(g,'#555044');g.box([-.449,-.02,1.205],[.449,.094,1.296],.018);g.restore()
}

 stone(g,'#524f45');g.box([-.49,-.09,-.3],[.49,.16,.3],.03);stone(g);g.box([-.427,.15,-.225],[.427,.23,.225],.023)
 if(i%4===3){g.box([-.22,.21,-.16],[.22,.58,.16],.03);g.box([-.104,.56,-.1],[.104,1.68,.1],.015);g.box([-.394,1.12,-.09],[.394,1.30,.09],.015);return}
 g.save();g.translate(0,0,-.115);g.extrude([[-.37,.211],[.37,.211],[.37,1.03],[.29,1.07],[.23,1.19],[0,1.32],[-.23,1.19],[-.29,1.07],[-.37,1.03]],.23,.021);g.restore()
 g.box([-.368,1,-.128],[.368,1.043,.128],.012)
 g.color('#ffffff').texture('graveInk',i-(i>>2));g.quad([-.336,.26,.116,0,1],[.336,.26,.116,1,1],[.336,.981,.116,1,0],[-.336,.981,.116,0,0]);g.texture(null)
}

function gate(g){
 stone(g,'#585959');g.box([-.335,0,-.335],[.335,2.94,.335],.025)
 for(const [y,w,h] of [[0,.44,.34],[.41,.38,.1],[2.45,.36,.064],[2.74,.385,.11],[2.92,.437,.165]])g.box([-w,y,-w],[w,y+h,w],.022)
 g.lathe([[.32,3.08],[.18,3.23],[.14,3.26],[.215,3.41],[.185,3.55],[.085,3.63],[.052,3.67],[0,3.84]],10)
 g.translate(0,0,-.4);g.rotate(0,PI/2,0);iron(g)
 for(const y of [.17,.49,1.985])g.box([0,y,-.036],[2.39,y+.06,.036],.008)
 let rail=[]
 for(let i=0;i<=12;i++){
 let x=.035+i*.193,y=2.22+.58*(1+cos(i*PI/12))*.5;rail.push([x,y,0]);g.box([x-.02,.165,-.02],[x+.02,y+.126,.02]); 
 g.cylinder([x,y+.085,0],[x,y+.17,0],.02,.066,4);g.cylinder([x,y+.17,0],[x,y+.35,0],.066,0,4)
 if(i<12){g.torus([x+.096,.356,0],[0,0,1],.085,.012,9);g.tube([[x,.62,0],[x+.08,.74,0],[x+.16,.81,0],[x+.16,.89,0],[x+.105,.93,0],[x+.072,.888,0]],.012,4)}
 }g.tube(rail,.034,6)
}
function fence(g,r){
 stone(g,'#4c4b45');g.box([-5,-.08,-.2],[5,.385,.2],.023);g.box([-5,.37,-.225],[5,.46,.225],.014);iron(g)
 for(const y of [.62,1.75])g.box([-5,y,-.028],[5,y+.046,.028])
 for(let j=0;j<40;j++){
 let x=j*.25-5,h=j%10?2.06:2.28,w=j%10?.02:.042
 if(r()<.05) h=.6+r()*.98
 g.box([x-w,.46,-w],[x+w,h-.17,w]);g.tri([x-w*2,h-.17,0],[x+w*2,h-.17,0],[x,h,0]);g.tri([x,h-.17,-w*2],[x,h-.17,w*2],[x,h,0])}
}

import {splitFork,sapwood} from "./splitFork.js"
function elm(g,r,near,id){
 
 const type=id===839?1:id===1106?2:id===1373?0:id===1640?3:(Math.imul(id,2654435761)>>>0)%6
 if(type>=1&&type<=3){
  let height=.87+.26*r(), spread=.83+.31*r(),spruce=type===2,high=type===3
  let crown=spruce?[[1.65,2.95],[2.68,3.56],[1.95,4.68],[2.21,5.16],[1.6,6.75],[1.83,7.13],[.83,9.7],[.07,11.7]]:high?[[.47,3.45],[1.72,5.28],[1.57,8.83],[.93,10.5],[.18,11.6]]:[[1.73,4.23],[3.61,5.24],[3.88,6.71],[2.82,8.13],[.56,9.1]]
  let hue=spruce?155:high?98:128
  g.surface('graveYew',spruce?.74:1.28).roughness(.75).color(spruce?'#49362d':high?'#796e5c':'#605748')
  if(high)tallAsh(g,r,crown.map(([w,y])=>[w*spread,y*height]),near,hue)
  else if(!spruce)crownFork(g,r,crown.map(([w,y])=>[w*spread,y*height]),near,high,hue)
  else firBough(g,r,height,spread,near)
  for(let j=0;j<7;j++){let a=j*.898+r()*.25,x=cos(a),z=sin(a);g.tube([[0,1.05,0],[x*.42,.23,z*.42],[x*.82,.071,z*.82],[x*1.36,-.09,z*1.36]],[.14,.186,.098,.014],6)}
  return
 }
 
 const form=id%5,t=r()*6.28,H=[2.35,4.7,3.25,3.6,2.75][form]*(.88+.28*r()),lean=[.36,.31,1.45,.64,.54][form],X=lean*cos(t),Z=lean*sin(t),wide=[1.23,.73,1.08,.91,1.02][form]*(.88+.23*r())
 const step=(p,a,d,y)=>[p[0]+cos(a)*d,p[1]+y,p[2]+sin(a)*d]
 const tone=['#503e2e','#776a56','#433732','#483937','#584637'][form]
 g.surface('graveYew',.84+r()*.42).color(tone).roughness(.85).smooth(1.24)
 const base=[[0,-.21,0],[0,.27,0],[.04,1,0],[X*.37,H*.68,Z*.37],[X,H,Z]]
 const neck=[.53,.28,.37,.34,.42][form]
 splitFork(g,base,[.85,.6,.46,neck*1.1,neck],near?23:10,t)
 if(near){
  sapwood(g,base[3],t+1.62,neck,step,r)
  for(let k=0;k<8;k++){
   let a=t+k*.785,l=.35+r()*.5
   g.save().color(k%3?tone:'#41332a').tube([step(base[1],a,.48,0),step(base[2],a+.13,.416,0),step(base[3],a-.08,neck,.02),step(base[4],a+l*.33,neck*.78,-.04)],[.115,.069,.045,.009],5).restore()
  }
 }
 if(near)for(let i=0;i<9;i++){
 let a=i*.698+r()*.33,p=step(base[0],a,.57,.57),q=step(p,a+.23,.43,.14-p[1]);g.tube([base[3],step(base[2],a,.33,-r()*.3),p,q,step(q,a-.4,.46,.01-q[1]),step(q,a,.96,-.24)],[.095,.16,.245,.141,.074,.01],7)
 }
 
 
 const wind=r()*.34-.17
 const point=(p,a,u,d)=>step(p,a,d*cos(u)*wide,d*sin(u))
 function winterSpray(p,a,u,L,w){
   let q=point(p,a,u,L*.49),e=point(q,a+wind+r()*.58-.29,u+.24,L*.51)
   
   function shoot(h,m,e,d,w){
     const a=step(h,d,w,0),b=step(h,d,-w,0),c=step(m,d,w*.53,0),f=step(m,d,-w*.53,0)
     g.quad(a,b,f,c);g.tri(c,f,e)
     if(near){let v=[m[0],m[1]+w*.6,m[2]],z=[m[0],m[1]-w*.6,m[2]];g.tri(h,v,z).tri(v,z,e)}
   }
   shoot(p,q,e,a+1.57,w)
   for(let i=0;i<(near?3:2);i++){
     let h=i===0?p:i===1?q:e,b=a+(i===1?-1:1)*(.43+r()),v=u*.42+r()*.8,l=L*(.29+r()*.34),m=point(h,b,v,l*.54),tip=point(m,b-.29,v+.26,l*.46)
     shoot(h,m,tip,b+1.57,.011)
     if(i===1||near)g.tri(step(m,b,.006,0),step(m,b,-.006,0),point(m,b+.83,v+.33,l*.39))
   }
 }
 
 function sweepOak(g,b,rad,a){
  const line=[],rw=[]
  for(let i=0;i<b.length-1;i++){
   line.push(b[i]);rw.push(rad[i]);if(i>6&&!near)continue
   line.push(b[i].map((x,k)=>(9*(x+b[i+1][k])-(b[i-1]||b[i])[k]-(b[i+2]||b[i+1])[k])/16))
   rw.push((rad[i]+rad[i+1])*.5)
  }
  line.push(b[b.length-1]);rw.push(rad[rad.length-1])
  splitFork(g,line,rw,near?12:7,a)
 }
 function grow(origin,a,u,L,w,order,heel){
   let n=order===2?11:6,curve=(r()-.5)*1.36,b=[origin],rad=[w*1.15],dirs=[[a,u]],sign=r()>.5?1:-1
   for(let j=1;j<=n;j++){
     let f=j/n
     a+=curve/n+(r()-.5)*.24
     u=Math.min(1.48,Math.max(-.47,u+(r()-.5)*.21+(f<.43?-.048:.061)))
     let p=point(b[j-1],a,u,L/n)
     if(p[1]<2.55){p[1]=Math.max(p[1],b[j-1][1]+.04);u=Math.max(u,.11)}
     dirs.push([a,u]);b.push(p);rad.push(w*(1-.94*f)**.84*(1+.054*sin(j*1.8)))
   }
   if(order===2){
    for(let j=2;j<n;j+=3){
      let [d,v]=dirs[j],kink=(r()-.5)*L*.079
      b[j]=step(b[j],d+1.57,kink,(r()-.5)*.21);rad[j]*=1.17
      if(near){let h=b[j],a=d+1.35;g.tube([b[j-1],step(h,a,rad[j]*.8,rad[j]*.41),b[j+1]],[.009,rad[j]*.48,.006],5)}
    }
    if(heel){
     const branch=b
     b=heel.path.concat(b);let radii=heel.width.concat(rad)
     sweepOak(g,b,radii,a)
     b=branch
    }else splitFork(g,b,rad,near?11:6,a)
   }else if(form===4&&near){
    sweepOak(g,b,rad,a)
   }else g.tube(b,rad,4)
   for(let j=order===2?4:2;j<=n;j+=order===2?2:2){
     sign*=-1;let [d,v]=dirs[j],f=j/n
     d+=sign*(.46+r()*.84);v=v*.55+r()*.83-.32
     if(order===2)grow(b[j],d,v,L*(.24+r()*.2)*(1.26-.56*f),rad[j]*(.43+r()*.26),1)
     else winterSpray(b[j],d,v,.43+r()*.62,Math.min(.024,rad[j]*.55))
   }
   winterSpray(b[n],a,u*.78,.49+r()*.56,.014)
 }
 
 function stormHead(){
  let p=base[4],d=t+.52
  let a=step(p,d,.56,.44),b=step(a,d-.61,.29,.73),c=step(b,d+.33,.66,.59),q=step(p,d+3,.51,.76),v=step(q,d+2.61,.47,.83)
  splitFork(g,[base[3],p,a,b,c],[neck*.96,neck*1.04,.376,.31,.223],near?13:9,d)
  splitFork(g,[p,step(p,d+2.88,.33,.28),q,v],[.358,.327,.27,.194],near?11:8,d+1)
  sapwood(g,b,d-1.55,.28,step,r)
  for(let [root,ang,h,L,w] of [[p,-1.77,.34,3.2,.187],[a,1.1,.61,3.7,.217],[q,3.87,.25,3.61,.19],[v,2.26,.96,4.6,.168],[b,-.81,.47,3.4,.168],[c,.13,1.04,4.36,.196]]){
   let A=d+ang+r()*.31,el=step(root,A,.51,.43),kn=step(el,A-.54,.61,.11+r()*.24),tip=step(kn,A+.31,.36,.56)
   let heel=step(root,A,-.07,-.22)
   splitFork(g,[heel,root,el,kn,tip],[w*.52,w*1.09,w,w*1.04,w*.8],near?10:7,A)
   for(let side of [-1,1]){
    let d=A+side*1.37
    g.save().color(side>0?'#45372d':'#594838').tube([heel,step(root,d,w*.85,.07),step(el,d,w*.91,-.025),step(kn,d,w*.86,.041),tip],[.014,w*.39,w*.19,w*.23,.008],5).restore()
   }
   grow(tip,A+.35,h,L,w*.76,2)
   grow(kn,A-1.21,.34+r()*.76,1.41+r(),w*.48,1)
   winterSpray(el,A+.84,1.23,.86,.026)
   winterSpray(kn,A-.57,1.13,1.21,.031)
  }
 }
 if(form===0)return stormHead()
 function oakHeel(p,a,end,w,i){
  let s=i%2?1:-1
  const bow=(f,h,l)=>step(p.map((v,k)=>v+(end[k]-v)*f),a+s*1.57,l,h)
  const path=[step(p,a,-.06,-.48),bow(.14,-.22,.025),bow(.43,-.074,.061),bow(.77,-.036,.041)]
  const width=[w*.88,w*1.51,w*1.55,w*1.29]
  if(near){
   
   for(let side of [-1,1]){
    const vein=path.map((q,j)=>step(step(q,a,width[j]*[.48,.68,.44,.14][j],-.06),a+side*1.53,width[j]*[.18,.59,.79,.89][j],0))
    g.save().color(side>0?'#554134':'#4a392e').tube([...vein,end],[.012,w*.47,w*.38,w*.24,.006],6).restore()
   }
  }
  return {path,width}
 }
 const arms=[8,5,6,3,6][form]
 if(form===3){let tip=step(base[4],t,.47,2.49);g.tube([base[4],step(base[4],t,.14,1.44),tip],[neck,.22,.16],8)
 for(let j=0;j<6;j++){let h=step(tip,j*1.047,.094,-.1);g.cylinder(h,step(h,j,.083,.15+r()*.52),.067,.005,5)}}
 for(let i=0;i<arms;i++){
  let low=i<2,a=t+i*2.4+r()*.64,u=low?.16+r()*.45:.68+r()*.74,L=low?3+r()*1.8:4.6+r()*2.35
  if(form===1){u=.94+r()*.54;L*=1.24}
  if(form===2){a=t+(r()-.5)*3.35;u*=.81}
  if(form===4&&i>=4){a=t+(i-4)*3.14;u=1.18;L=7.7}
  let origin=i===0?base[3]:base[4],w=low?.146:neck*.51
  if(i>0&&i<arms-1){let f=.15+.77*i/arms;origin=base[3].map((v,k)=>v+(base[4][k]-v)*f)}
  let elbow=point(origin,a,u*.65,.48+r()*.33)
  if(form===4)grow(elbow,a+.21,u,L-.58,w,2,oakHeel(origin,a,elbow,w,i))
  else {
   splitFork(g,[step(origin,a,-.06,-.27),origin,point(origin,a,u*.58,.35),elbow],[w*.91,w*1.49,w*1.28,w*.97],near?12:6,a)
   grow(elbow,a+.21,u,L-.58,w,2)
  }
 }
}
function weeds(g,r){
 
 const near=g.lod<=1
 for(let k=0;k<16;k++){
 let x=r()*5-2.5,z=r()*4-2,h=.09+.51*r()*r();
 for(let j=0;j<10;j++){
 let a=r()*6.28,l=h*(.38+r()),dx=sin(a),dz=cos(a),w=.004+r()*.012,d=l*r(),light=r(),hue=r();
 if(j>=(near?7:4))continue
 g.roughness(.62).color(.255+light*.19,.055,78+hue*48)
 let v=(u,y,t)=>[x+d*u*dx+w*t*dz,l*y-.012,z+d*u*dz-w*t*dx]
 let A=v(.04,0,-1),B=v(.04,0,1),C=v(.32,.71,.66),D=v(.32,.71,-.66)
 g.quad(A,B,C,D).tri(D,C,v(1,1-.38*d/l,0))
 }
 if(k%3!==1)continue
 let a=x*4+z*7,H=h+.29+.055*sin(a),bend=.115*cos(a),p=t=>[x+bend*t*t,H*t,z+.098*t*t*sin(a)]
 g.color('#595336').roughness(.74)
 for(let u of [0,1.57]){
 let q=(t,w)=>{let [X,Y,Z]=p(t);return [X+w*cos(u),Y,Z+w*sin(u)]}
 g.quad(q(0,-.006),q(0,.006),q(.55,.004),q(.55,-.004)).quad(q(.55,-.004),q(.55,.004),q(1,.002),q(1,-.002))
 }
 for(let j=0;j<7;j++){
 if(!near&&j%2)continue
 let t=.22+j*.129,[X,Y,Z]=p(t),b=a+j*2.41,L=(.24-.025*j)*(1+.18*sin(b)),rise=.48+.08*j
 const v=(u,w)=>[X+L*(cos(b)*u-sin(b)*w),Y+L*(rise*u-.66*u*u+.27*Math.abs(w)+w*.12*cos(a)),Z+L*(sin(b)*u+cos(b)*w)]
 let A=v(0,0),B=v(.46,0),C=v(1,0)
 for(let s of [-1,1]){
 let D=v(.39,s*.14),E=v(.7,s*.106)
 g.color(.31+.054*sin(b)+.035*s+.012*j,.064,107+17*cos(b)-j*3).tri(A,D,B).tri(B,D,E).tri(B,E,C)
 }
 }
 }
}
function litter(g,r){
 for(let i=0;i<88;i++){
 let a=r()*6.28,x=r()*3-1.5,z=r()*4-2,w=.02+r()*.04,dx=w*cos(a),dz=w*sin(a),h=.006+r()*.011
 g.color(.235+r()*.32,.068,35+r()*53)
 const A=[x-1.8*dx,h,z-1.8*dz],B=[x+dx*2,h+.013,z+dz*2];g.tri(A,[x-dz,h,z+dx],B);g.tri(A,B,[x+dz,h+w*.5,z-dx])
 }
}
import {assemble,place} from "./cellKit.js"
export function mesh(m,lod,t){assemble(m,lod,t,t.bellgrounds.batch,'bellgrounds',draw)}
function draw(m,lod,t){let {seed,kind}=t.bellgrounds;const r=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);bakeShared(m,g=>{place(g,t);switch(kind){case 0:elm(g,r,true,seed);if(t.bellgrounds.seed===839){g.save().rotate(0,-.24790734641,0).scale(1/1.166,1/1.166,1/1.166).translate(-5.1,0,2.6);driveElm(g);g.restore()}break;case 1:elm(g,r,false,seed);break;case 2:gate(g);break;case 3:fence(g,r);break;case 4:lamp(g);break;case 5:marker(g,seed);break;case 6:weeds(g,r);break;case 7:litter(g,r)}},surfaces,textures)}


function driveElm(g){
 g.surface('graveYew',1.28).color('#605748').smooth(1.1)
 const spine=[[5.1,3.52,-2.6],[4.99,3.8,-2.48],[4.8,4.12,-2.29],[4.45,4.44,-2.04],[3.95,4.66,-1.8],[3.48,4.74,-1.58],[3.11,5.07,-1.49],[2.84,5.34,-1.18],[2.42,5.45,-.81],[1.98,5.46,-.59],[1.46,5.62,-.56],[.91,5.82,-.37],[.51,5.86,-.19],[0,5.8,0],[-.57,5.87,.17],[-1.06,5.99,.15],[-1.48,6.4,.33],[-2.03,6.48,.51],[-2.64,6.95,.76]]
 function limb(path,w,phase,n){let pts=[],rad=[];for(let i=0;i<path.length;i++){
 pts.push(path[i]);rad.push(w[i]);if(i+1<path.length){pts.push(path[i].map((x,j)=>(9*(x+path[i+1][j])-(path[i-1]||path[i])[j]-(path[i+2]||path[i+1])[j])/16));rad.push((w[i]+w[i+1])*.5)}}splitFork(g,pts,rad,n,phase)}
 limb(spine,[.11,.225,.245,.216,.192,.179,.17,.167,.153,.138,.147,.133,.137,.143,.099,.081,.049,.029,.004],2.1,19)
 let seed=182,r=()=> (seed=seed*16807%2147483647)/2147483647
 function fork(p,a,h,L,w,n){let path=[p],rs=[w*1.34];for(let i=1;i<=5;i++){
 a+=(r()-.51)*.76;h+=(r()-.42)*.43;let [x,y,z]=path[i-1];path.push([x+Math.cos(a)*L*.2*Math.cos(h),y+L*.2*Math.sin(h),z+Math.sin(a)*L*.2*Math.cos(h)]);rs.push(w*(1-i*.185))}
 limb(path,rs,a,n?8:5)
 if(n)for(let j=2;j<=5;j++)fork(path[j],a+(j%2?1:-1)*(.34+r()),h*.56+r()*.62,L*(.32+r()*.42),w*.36,n-1)
 else if(r()<.72)for(let k=0;k<3;k++){
 let f=a+k*2.4,S=.32+r()*.39,tip=path[3],rise=r()-.28
 function v(u,d){return [tip[0]+S*(u*Math.cos(f)-d*Math.sin(f)),tip[1]+S*(rise*u+.29*d),tip[2]+S*(u*Math.sin(f)+d*Math.cos(f)),.5+d,1-u]}
 g.save().surface(null).texture('rookSprays',0).color(.39+r()*.17,.052,97+29*r()).quad(v(0,-.5),v(0,.5),v(1,.5),v(1,-.5)).restore()
 }}
 for(let [i,a,h,l,w,n] of [[4,1.7,.88,2.2,.137,2],[7,4.1,.93,1.9,.105,2],[10,2.45,.76,1.39,.071,1],[11,4.6,.25,1.1,.049,1],[15,2.2,.53,1.53,.056,2],[17,3.8,.6,1,.026,1]])fork(spine[i],a,h,l,w,n)

}

;$run.rule=2;$module("bellgrounds.js",$m,{"game":true});
