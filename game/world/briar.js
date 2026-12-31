import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./briar.js";$run.rule=3;
export const schema='bool'
export const roots=[[5.1,23],[-5.6,25],[-9.6,33],[11,31],[16,20],[-15,15],[22,36],[-18,46],[19,52],[12,62],[-8,62],[-24,28]]
export const banks=[[-23,21],[25,20],[-20,49],[20,44],[-24.45,28],[-15.55,28],[4,28],[13.3,28]]
const {sin,cos}=Math
function dice(seed){return ()=> (seed=seed*16807%2147483647)/2147483647}
function paint(){
 const c=new OffscreenCanvas(2048,1024),p=c.getContext('2d'),r=dice(718)
 function line(x,y,X,Y,w){p.lineWidth=w;p.beginPath();p.moveTo(x,y);p.lineTo(X,Y);p.stroke()}
 
 for(let k=0;k<2;k++){
  p.save();p.beginPath();p.rect(k*1024+8,3,1008,762);p.clip();p.lineCap='round'
  function spray(x,y,a,len,depth){
   let side=1
   for(let i=0;i<12;i++){
    let X=x+sin(a)*len/12,Y=y-cos(a)*len/12
    p.strokeStyle=depth?'#696969':(i>7?'#bcbcbc':'#919191')
    line(x,y,X,Y,depth?len*(1-i*.059)*.038:4.2)
    if(depth&&i>0){spray(X,Y,a+side*(.89+r()*.59),len*(.24+.30*r())*(1-.045*i),depth-1);side=-side}
    if(!depth)for(let j=0;j<6;j++){
     let b=a+(j%2?1:-1)*(.48+r()*.88),h=6+11*r()
     line(X,Y,X+h*sin(b),Y-h*cos(b),2.8)
    }
    x=X;y=Y;a+=(r()-.5)*.14
   }
  }
  for(let i=-1;i<=1;i++)spray(512+k*1024,766,i*.39+(r()-.5)*.13,693-119*Math.abs(i),2)
  p.restore()
 }
 
 const rand=dice(29461)
 function blade(x,y,a,l,w,fern){
  p.save();p.translate(x,y);p.rotate(a);p.scale(w,l)
  let turn=rand()*.54-.27,v=76+rand()*121
  const color=k=>`rgb(${v*k},${v*k},${v*k})`
  for(let s of [-1,1]){
   p.beginPath();p.moveTo(0,0)
   for(let j=1;j<=23;j++){let f=j/23; p.lineTo(turn*f*f+s*Math.pow(sin(f*3.14159),.71)*(1.23-.57*f)*(j%2?.82:1),-f)}
   p.quadraticCurveTo(0,-.5,0,0);let g=p.createLinearGradient(0,0,0,-1);g.addColorStop(0,color(.37));g.addColorStop(.55,color(.86+s*.17));g.addColorStop(1,color(1.16));p.fillStyle=g;p.fill()
   p.strokeStyle=color(1.17);if(!fern)for(let i=1;i<5;i++){let t=i*.155;line(turn*t*t,-t,s*.64+turn*t*t,-t-.17,.033)}
  }
  p.beginPath();p.moveTo(0,0);p.quadraticCurveTo(0,-.48,turn,-1);p.lineWidth=.109;p.strokeStyle=color(1.32);p.stroke();p.restore()
 }
 for(let i=0;i<4;i++){
 p.save();p.beginPath();p.rect(i*512+4,772,504,250);p.clip()
 for(let j=0;j<(i<2?14:24);j++){
 let a=(rand()-.5)*1.94,x=i*512+256+(rand()-.5)*82,y=1024,d=(.46+.54*rand())*218/16
 for(let s=0;s<16;s++){
 let X=x+sin(a)*d,Y=y-cos(a)*d;p.strokeStyle='#786454';line(x,y,X,Y,3.5-s*.16);x=X;y=Y;a+=(a>0?.068:-.068)+.25*(rand()-.5)
 if(i<2){if(s>2&&s%2){let b=a+(s%4===1?1:-1)*(.64+.48*rand()),l=18+rand()*19;let u=x+sin(b)*8,v=y-cos(b)*8;line(x,y,u,v,1.8);for(let k of [-1,1,0])blade(u,v,b+k*1.03,l*(k?.72:1),l*(k?.22:.315),false)}}else for(let t of [-1,1])blade(x,y,a+t*1.16,(18-s)*1.95,3.7,true)
 }
 }
 p.restore()
 }
 return c
}
export const textures={briarInk:{source:paint()}}
export const attributes={brush:'float32x3'}
export function mesh(m){
 const r=dice(299)
 function panel(x,z,X,Z,h,u,U,v,V,k){
 let a=[x,-.035,z,u,V,k],b=[X,-.035,Z,U,V,k],c=[X,h,Z,U,v,k],d=[x,h,z,u,v,k];for(let q of [a,b,c,a,c,d])m.vertex(...q)}
 const fernSites=[]
 
 
 const rng=dice(6147), pi=Math.PI
 function timber(a,b,w,h,col){
  let dx=b[0]-a[0],dy=b[1]-a[1],dz=b[2]-a[2],len=Math.hypot(dx,dy,dz),yaw=Math.atan2(dz,dx)
  let ring=(p,R,i)=>{let t=i*2.0943951,A=cos(t)*R,B=sin(t)*R;return [p[0]-sin(yaw)*A+cos(yaw)*B*dy/len,p[1]-B*Math.hypot(dx,dz)/len,p[2]+cos(yaw)*A+sin(yaw)*B*dy/len,col+.06*i,0,0]}
  let u=ring(a,w,0),v=ring(b,h,0)
  for(let i=1;i<=3;i++){let U=ring(a,w,i),V=ring(b,h,i);for(let t of [u,v,U,U,v,V])m.vertex(...t);u=U;v=V}
 }
 const shift=(p,a,d,y)=>[p[0]+cos(a)*d,p[1]+y,p[2]+sin(a)*d]
 function clearLane(x,z){if(x<5||z>3||z< -38)return z;let b=x-7.018,mid=-1.5-.785*b+.019*b*b-.0004*b*b*b,margin=4.45+Math.max(0,b-24)*.27;return Math.abs(z-mid)<margin?mid+Math.sign(z-mid)*margin:z}
 function grow(x,z,H,pine){z=clearLane(x,z);
  let lean=(rng()-.5)*H*.16,face=rng()*6.28,shade=.14+rng()*.54
  let foot=[x,-.14,z],stem=t=>shift(foot,face,lean*t*t,H*t)
  if(z<70)fernSites.push([x,z,H])
  const grove=.5+.29*sin(x*.36+z*.19)+.21*cos(z*.46-x*.11),bud=Math.min(1,grove*.82+shade*.41)
  let w=H*(pine?.017:.026)
  timber(foot,stem(.43),w*1.36,w*.81,shade);timber(stem(.43),stem(.77),w*.81,w*.42,shade);timber(stem(.77),stem(1),w*.42,.009,shade)
  if(pine){
   let dense=.83+rng()*.58+grove*.14
   for(let i=0;i<32;i++){
    let t=.19+.8*(i+rng())/32,a=face+i*2.399+rng()*.7,base=stem(t)
    let L=H*dense*(.026+.158*(1-t))*(.64+.61*rng()),sag=L*(.12+rng()*.69),k=rng()<.5?0:.5
    let mid=shift(base,a,L*.61,-sag*.92),end=shift(base,a,L,-sag*.82+.09*L)
    if(i<16)timber(base,mid,w*.24,.014,shade)
    let wide=L*(.48+rng()*.36)
    
    const pigment=Math.min(.98,Math.max(0,bud+.144*cos(a+.42)+.22*(t-.5)))
    for(let j=0;j<2;j++){
     let dy=j?wide*.54:wide*.19,d=j?wide*.29:wide*.77
     function tip(o,f,side){let t=shift(o,a+pi*.5,d*side*(f>.1?.56:1),dy*side-(f>.1?0:.12*L));return [...t,k+(side>0?.497:.003),f,1+.4*pigment]}
     let u=tip(base,.744,-1),v=tip(base,.744,1),U=tip(end,.005,-1),V=tip(end,.005,1)
     for(let t of [u,v,U,U,v,V])m.vertex(...t)
    }
   }
  }else{
   function fork(p,a,d,rise,R,n){
    let mid=shift(p,a,d*.54,rise*.4),end=shift(mid,a+.84*rng()-.42,d*.46,rise*.6)
    timber(p,mid,R,R*.67,shade);timber(mid,end,R*.67,n?R*.38:.005,shade)
    if(n){fork(mid,a+1+rng(),d*.65,rise*.53+d*.22,R*.47,n-1);fork(end,a-rng()*1.06,d*.62,rise*.79,R*.46,n-1)}
   }
   for(let i=0;i<7;i++){let t=.3+i*.091;fork(stem(t),face+i*2.4,H*(.07+.18*rng())*(1.4-t),H*(.05+.21*rng()),w*(.53-.33*t),2)}
  }
 }
 function stand(x,z,X,Z,n,spread){
  let a=Math.atan2(Z-z,X-x)
  for(let i=0;i<n;i++){
   let t=(i+rng())/n,u=spread*(rng()-.5),h=5.4+11*rng()+2.3*sin(17*t)
   grow(x+(X-x)*t-sin(a)*u,z+(Z-z)*t+cos(a)*u,h,rng()<.66)
  }
 }
 stand(-45,30,-54,67,11,10);stand(-60,25,-67,62,15,12);stand(-80,40,-76,66,9,11)
 stand(-44,0,-70,-5,9,9);stand(-39,-16,42,-18,24,7);stand(-55,-29,49,-28,32,11)
 stand(45,-17,46,9,9,8);stand(-46,378,32,379,22,8);stand(-58,391,39,394,27,9)
 
 stand(-44,5,-43,-19,14,6);stand(-54,4,-59,-28,18,9)
 stand(-36,-11,-19,-15,8,4);stand(-11,7,-7,-7,6,5)
 stand(16,6,30,4,7,6);stand(39,5,43,22,8,7)
 stand(44,37,46,65,11,9);stand(54,29,57,74,17,10)
 stand(-52,-39,58,-44,27,10)
 function clump(x,z,h,fern){z=clearLane(x,z);if(x< -37&&x> -44&&z>18&&z<27)h=Math.min(h,.78);let t=r()*6;for(let j=0;j<3;j++){let a=t+j*1.047,w=h*(.83+r()*.45),dx=cos(a)*w,dz=sin(a)*w,u=(Math.floor(r()*2)+(fern?2:0))*.25;panel(x-dx,z-dz,x+dx,z+dz,h*(.74+r()*.31),u,u+.25,.753,.998,fern?3:2)}}
 function bank(x,z,w,d,h,a){
  const point=(i,j)=>{
   let b=i*2*Math.PI/22,f=j/6,rough=.9+.12*sin(3*b+a)+.08*cos(5*b-x)+.06*sin(7*b)
   let u=w*f*cos(b)*rough,v=d*f*sin(b)*rough,y=h*(1-f*f)**2*(.72+.098*sin(u*.91+v*.8)+.046*sin(2*u-v*2))-.048
   return [x+cos(a)*u-sin(a)*v,y,z+sin(a)*u+cos(a)*v,.5+.33*cos(b),f,4]
  }
  for(let j=0;j<6;j++)for(let i=0;i<22;i++){
   let p=point(i,j),q=point(i,j+1),r=point(i+1,j+1),s=point(i+1,j)
   for(let t of [p,q,r,p,r,s])m.vertex(...t)
   if(j>=3&&rng()<.61){let t=point(i+rng(),j+rng()),H=.27+rng()**2*1.41
    let A=rng()*6.283;for(let k=0;k<3;k++){
     let b=A+k*1.047,X=cos(b)*H*.87,Z=sin(b)*H*.87,u=Math.floor(rng()*4)*.25
     let base=t[1]-.14,stem=(S,v)=>[t[0]+S*X,base+H*v,t[2]+S*Z,u+(S+1)*.124,.998-v*.244,u<.5?2:3]
     for(let [l,h] of [[-1,0],[1,0],[1,1],[-1,0],[1,1],[-1,1]])m.vertex(...stem(l,h))
    }
   }
  }
 }
 for(let b of [[-39,-2,8,3.9,1.35,1.37],[-45,-9,12,6,2.69,1.89],[-33,-12.5,9,4,1.38,-.54],[-21,-14,9,5.3,2.27,.21],[-9.4,-1,7,3.1,1.18,1.47],[-6,-11,11,5.4,1.65,.14],[10,-16,9,4,1.4,-.37],[22,1.15,10,4.15,1.24,.17],[32,7,7,4.7,1.45,.57],[40,15,8,4.6,2.21,1.26],[42,47,12,5,2.1,1.6],[43,62,9,5,1.85,1.12],[-51,37,12,5,1.53,1.27],[-57,56,13,5.4,2.3,1.49]])bank(...b)
 for(let [x,z] of [[-33.9, -3.9], [-32, 2.6], [-36.2, 1.4], [-39, -5], [-40.7, 5.6], [-43.8, -10], [-35.5, 6], [-24, -9.6], [-20, -12.5], [-13, 1], [-11.6, 6.4], [-9, -3], [-6, 4.2], [12, 4], [18.5, 1.8], [23, 6], [27.7, 1.41], [32.6, 5.7], [35.3, 11], [40, 20], [35, 46.1], [41, 55], [36, 59]]){
  for(let i=0;i<17;i++){
   let a=rng()*6.28,d=.43+2*rng();clump(x+cos(a)*d,z+sin(a)*d,.19+rng()**2*1.15,i%3!==1)
  }
 }
 for(const [x,z,h] of fernSites){
  for(let i=0;i<8;i++){
   const a=rng()*6.28,d=.48+rng()*2.4
   clump(x+cos(a)*d,z+sin(a)*d,(.57+rng()**2*1.51)*(.54+h*.042),i%3===0)
  }
 }
 for(let s of [-1,1])for(let i=0;i<41;i++){
 if((s>0&&Math.abs(12+i*1.48-30)>6)||(s<0&&i>=5))clump(s*(31+r()*2),12+i*1.48,1+r()*2,false)
 if(i<22)clump(s*i*1.53,361+r()*2,.87+r()*2,false)
 }
 for(let i=0;i<110;i++){let x=4+rng()*34,b=x-7.018,z=-1.5-.785*b+.019*b*b-.0004*b*b*b;clump(x,z+(i%2?1:-1)*(3.6+rng()*3.1),.42+rng()*.78,true)}
 
 for(let s of [-1,1])for(let i=0;i<22;i++){
 let z=14+r()*53
 if(s<0&&z<17||s>0&&Math.abs(z-30)<6)continue
 for(let j=0;j<3;j++)clump(s*(29.45-r()*.55),z+r()*1.5,.25+r()*.42,true)
 }
 for(let r0=0;r0<24;r0++)for(let d of [-1,1]){let x=-40.6-r0*.83;clump(x,14+d*(6.35+r()*2.06),1+r()*2.23,false);clump(x,14+d*(5.8+r()*.6),.67+r()*.5,true)}
 
 for(let [x,z] of [[-31,-8],[-17,-11],[-14.7,-7.3],[-11,-9.4],[-4.1,-6.7],[2.2,-9.3],[6,-11],[12,-7.1],[18,-9],[22,-7],[26,-9.7],[36,-6],[-38,33],[-35,43],[-36,61],[37,24],[36,39],[33,51]]){
  for(let j=0;j<14;j++){
   let a=r()*6.28,d=.52+2.12*r(),u=x+d*cos(a),v=z+d*sin(a);
   clump(u,v,.19+r()**2*.84,j%4!==1)
  }
 }
 for(let [x,z] of [[-44.6,28.2],[-47.1,34.6],[-52,30],[-55.7,38],[-43,41],[-50,47],[-60,26.6],[-57,45.1],[-62,34],[-46,54],[-59,57]]){
  for(let j=0;j<17;j++){
   let a=r()*6.28,d=.5+2.6*r();clump(x+cos(a)*d,z+sin(a)*d,.24+r()**2*1.24,j%3!==0)
  }
 }
 
 stand(2,-9,14,-13,10,3);stand(14,-14,30,-24,15,5);stand(31,-25,47,-36,14,4)
 stand(15,2,27,-4,9,3);stand(29,-5,46,-13,11,3)
 for(let i=0;i<89;i++){let x=9+rng()*37,b=x-7.018,z=-1.5-.785*b+.019*b*b-.0004*b*b*b;clump(x,z+(i%2?1:-1)*(3.9+rng()*2.5),.31+rng()**2*1.25,i%3===0)}
 
 stand(52,-25,53,15,13,7);stand(62,-29,64,19,17,12)
 stand(53,12,65,22,6,5)
 for(let b of [[42,-4,9,5,2.14,-.7],[51,6,14,7,3.6,1.21],[55,-13,13,6,4.25,-1.1],[59,17,10,5,2.3,.38]])bank(...b)
 for(let i=0;i<85;i++){
  let x=31+r()*8,z=4+r()*6
  clump(x,z,.14+r()**2*.83,i%4>0)
 }
 for(let [x,z] of roots)for(let j=0;j<9;j++){let a=r()*6.28,w=1+r()*.86;clump(x+cos(a)*w,z+sin(a)*w,.28+r()*.5,j>1)}
 
 for(let [x,z,w] of [[-1.72,-2.65,1.13],[.34,-2.77,.78],[2.55,-3.64,.91],[3.55,-5.02,1.22],[-.4,-12,1.7],[-2.4,-6,1.85],[-2.35,.4,.88]]){
  for(let i=0;i<21;i++){let a=i*2.4,d=w*Math.sqrt((i+.3)/21);clump(x+cos(a)*d,z+sin(a)*d*.72,(.29+.81*r())*(1.13-.52*d/w),i%5!==0)}
 }
 for(let [x,z] of banks)for(let j=0;j<7;j++)clump(x+r()*4-2,z+(j%2?-.39:.39),.3+r()*.66,j%3!==1)
}
export const shader=`
struct VertexOutput {at:vec3f,brush:vec3f}
fn vertex(v:VertexInput,k:Thing)->VertexOutput{return VertexOutput(toWorld(v.at,k),v.brush);}
fn woodUV(q:vec3f)->vec2f{return q.xy;}
fn keep(c:VertexOutput)->bool{return mainCamera.at.y<35. && (c.brush.z<.5 || c.brush.z>3.5 || briarInk(woodUV(c.brush)).a>.22);}
// Shallow pockets of moonlit vapour collect between roots, not on treetops.
fn fellMist(rgb:vec3f,p:vec3f,d:f32)->vec3f{
 if(p.y>3.7 || d<4. || d>50.){return rgb;}
 let q=p.xz*vec2f(.127,.197)+vec2f(camera.time*.034,0.);
 let w=bellNoise(q);let eddy=bellNoise(q*2.6+vec2f(w,camera.time*.054));
 let h=.26+2.03*w+.71*eddy;
 let low=1.-smoothstep(.04,h+.68,p.y);
 let depth=smoothstep(4.,19.,d)*(1.-smoothstep(32.,50.,d));
 let cover=low*depth*smoothstep(.22,.81,w*.72+eddy*.28);
 return mix(rgb,vec3f(.066,.095,.124)*(1.+bellFlash.w*1.4),cover*.52);
}
fn fragment(c:VertexOutput)->vec4f{
 let b=briarInk(woodUV(c.brush)).r;let d=distance(camera.at,c.at);let k=c.brush.z;
 let haze=vec3f(.091,.154,.21);
 if(k>3.5){
  let p=c.at.xz+c.at.y*.3;let lo=bellNoise(p*1.86);let grain=bellNoise(p*14.+lo);
  let bed=mix(vec3f(.056,.042,.032),vec3f(.077,.087,.035),smoothstep(.26,.75,lo+grain*.22));
  let key=.14+.43*max(0.,dot(c.normal,normalize(lunarAxis)))+.87*bellFlash.w;
  let mulch=bellNoise(p*38.+grain);let patch=bellNoise(p*.49);
  let shaft=bellLens[0].w*smoothstep(.80,.996,dot(normalize(camera.at-c.at),-bellLens[1].xyz))/(1.+d*d*.034);
  let leaf=smoothstep(.56,.74,mulch*.57+grain*.43);
  let humus=mix(bed,vec3f(.15,.082,.029),leaf*.69);
  let wet=humus*(vec3f(.66,.81,.94)*(.32+.69*key)+vec3f(1.,.79,.52)*shaft*1.64)*(.31+.54*grain+.55*mulch)*(.71+.56*patch);
  return vec4f(fellMist(mix(wet,distantAir(c.at),smoothstep(9.,54.,d)*.94),c.at,d),1.);
 }
 if(k<1.5){
  let p=c.at;let key=normalize(lunarAxis);let view=normalize(camera.at-p);
  let lift=smoothstep(.1,9.,p.y);
  let rim=1.-abs(dot(view,c.normal));let moon=dot(c.normal,key);
  var wet:vec3f;
  if(k>.5){
   let health=saturate(2.5*(k-1.));let tip=1.-smoothstep(.09,.74,c.brush.y);
   let lit=.17+.4*abs(moon)+.27*lift+bellFlash.w*1.7;
   let green=mix(vec3f(.042,.121,.062),vec3f(.109,.169,.064),health);
   let rusty=vec3f(.226,.091,.037);
   let leaves=mix(rusty,green,smoothstep(.087,.31,health+tip*.084));
   let needles=leaves*(.30+1.19*b)*(.26+.74*tip)*(.56+.62*bellNoise(p.xz*1.4+p.y*.77));
   wet=needles*lit*vec3f(.54,.72,.94)+vec3f(.011,.023,.028)*rim*rim*tip;
  }else{
   let bark=vec2f((p.x*.83+p.z)*17.+p.y*.49,p.y*1.49);
   let grain=bellNoise(bark*.24);let seam=bellNoise(bark+grain*2.);
   let cut=mix(.53+.79*smoothstep(.21,.75,seam),1.,smoothstep(22.,52.,d));
   let wood=mix(vec3f(.129,.058,.026),vec3f(.151,.123,.091),smoothstep(.36,.9,c.brush.x));
   let moss=(1.-lift)*smoothstep(.4,.72,grain+seam*.17);
   let trunk=mix(wood,vec3f(.063,.083,.035),moss)*(.47+.54*grain)*cut;
   let lit=.098+.34*max(0.,moon)+.09*lift+bellFlash.w*(.65+max(0.,moon));
   wet=trunk*lit*vec3f(.92,.83,.88)+vec3f(.012,.019,.028)*rim*rim*cut;
  }
  // Keep individual boughs legible above the shallow moving graveyard fog.
  let veil=smoothstep(18.,71.,d)*(1.-.17*lift);
  return vec4f(fellMist(mix(wet*(.15+.85*smoothstep(-.18,2.23,p.y)),distantAir(p),veil),p,d),1.);
 }
 let green=mix(vec3f(.032,.05,.052),vec3f(.068,.068,.044),k-2.);
 let wet=clamp(dot(normalize(camera.at-c.at),-bellLens[1].xyz),0.,1.)*bellLens[0].w;let v=mix(green,vec3f(.19,.234,.093),smoothstep(.28,.92,b))*(.12+b*b*(1.24+wet*2.4/(1.+.23*d*d)))*(.42+.58*smoothstep(.02,.46,c.at.y));
 let mist=(.078+.16*exp(-max(0.,c.at.y)*.65))*(1.-exp(-.0019*d*d));
 return vec4f(fellMist(mix(v*.76,haze,min(.92,mist*.46+smoothstep(24.,67.,d)*.82)),c.at,d),1.);
}`

;$run.rule=2;$module("briar.js",$m,{"game":true});
