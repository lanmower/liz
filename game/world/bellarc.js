import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./bellarc.js";$run.rule=3;import {rebate} from "./peep.js"
import {coldPrint,trail as landingPrint,wreck as lampDebris} from "./coldTrail.js"
import {makeStain,stains} from "./landingStain.js"
import {slate,slateFinish} from "./cellarSlate.js"
import {material as scenePaint} from "./relief.js"
import {build,material} from "./stoneBudget.js"
import {kitOf,ash,lead,wood,cream,gold,edge,surfaces,textures as sharedArt} from "./bellart.js"
export {attributes} from "./mesh/mesh.js"
export {surfaces}
const brassPlate=new OffscreenCanvas(768,150),pen=brassPlate.getContext('2d')
const tint=pen.createLinearGradient(0,0,16,150)
for(const [v,c] of [[0,'#83603c'],[.19,'#d2ad71'],[.64,'#b59055'],[1,'#735033']])tint.addColorStop(v,c)
pen.fillStyle=tint;pen.fillRect(0,0,768,150)
pen.strokeStyle='#503e28';pen.lineWidth=2;for(let d of [7,12])pen.strokeRect(d,d,768-2*d,150-2*d)
pen.textAlign='center';pen.fillStyle='#38261d';pen.font='44px Georgia,serif';pen.fillText('E L I Z A B E T H',384,67)
pen.font='italic 31px Georgia,serif';pen.fillText('Our little light',384,114)
for(let j=0;j<3800;j++){pen.fillStyle=j%3?'#321e1620':'#fff1be26';pen.fillRect(j*193.3%768,75+75*Math.sin(j*6.93),1+j%8,1)}
const names=new OffscreenCanvas(1024,312),cut=names.getContext('2d')
cut.fillStyle='#ae8959';cut.fillRect(0,0,1024,312);cut.textAlign='center'
;['A G N E S','A R T H U R','E V E L Y N','H E N R Y'].forEach((name,i)=>{
 let x=i%2*512+256,y=(i>>1)*156
 cut.strokeStyle='#46301c';cut.strokeRect(x-245,y+9,490,138)
 cut.fillStyle='#33261b';cut.font='49px Georgia,serif';cut.fillText(name,x,y+70);cut.font='34px Georgia,serif';cut.fillText(['1792 — 1845','1804 — 1867','1830 — 1891','1856 — 1902'][i],x,y+119)
})
for(let i=1;i<2100;i++){cut.fillStyle=i%2?'#3b240e32':'#fae5bc33';cut.fillRect(i*219.71%1024,156+155*Math.sin(i*53),i%12+1,1)}
export const textures={epitaph:{source:names,surface:'bi',meters:.6},...sharedArt,coldBlood:{source:coldPrint},bloodCast:{source:makeStain()},remembrance:{source:brassPlate,surface:'bi',meters:.58}}
export const schema='bool'
export const shader=scenePaint(surfaces,textures,0,{recolor:Object.keys(surfaces),wear:.32,fragment:`
 let p=c.at;
 if(c.at.y> -3.981 && c.at.y< -3.960){${slateFinish}}else{
 let q=vec2f(p.x+p.z,p.y);let stain=bellNoise(q*vec2f(6.,1.2))*.6+bellNoise(q*vec2f(39.,4.5))*.24+bellNoise(q*84.)*.16;
 let damp=smoothstep(.47,.76,stain)*.44+.44*(1.-smoothstep(-3.99,-3.31,p.y));s.color*=vec3f(1.)-damp*vec3f(.85,.73,.68);if(p.z>61.6 && p.y< -3.935 && abs(p.x)>1.94){
 let edgeDist=min(4.37-abs(p.x),63.45-p.z);
 let darkEdge=1.-smoothstep(.02,.38,edgeDist);
 let wetZone=length((p.xz-vec2f(3.97,62.99))*vec2f(1.18,.83));
 let water=(1.-smoothstep(.24,1.14,wetZone+.55*(stain-.5)))*smoothstep(.18,.71,stain);
 s.color*=vec3f(.92,.99,1.03)*(1.-.41*darkEdge-.36*water);
 s.roughness=mix(s.roughness,.19,water);
 }
 if(p.z>63.16){
 let h=p.y+3.98;let u=abs(p.x);
 let grime=smoothstep(.34,.82,stain);
 let contact=exp(-17.*abs(h-.799))*smoothstep(63.23,63.47,p.z);
 let rim=exp(-24.*abs(u-.745))*smoothstep(63.43,63.56,p.z);
 s.color*=1.-.36*contact-.23*rim-.23*grime-.33*exp(-6.*max(0.,h));
 s.roughness+=.13*grime;
 }
 let wallAge=smoothstep(.52,.9,s.roughness)*(1.-abs(c.normal.y));
 let seep=bellNoise(vec2f((p.x+p.z)*2.4,p.y*.6));
 s.color*=1.-.34*wallAge*smoothstep(.44,.76,.42*stain+.58*seep);
 s.roughness=max(.21,s.roughness-.26*damp+.13*(stain-.5));
 // Translucent wax along the exposed rolled edges. Never light a dead wick.
 if(p.z>63.19 && p.z<63.42 && p.y> -3.15 && p.y< -2.73 && abs(p.x)>.62 && abs(p.x)<1.16 && s.color.g>.22){
  let incident=normalize(camera.at-p);
  let grazing=1.-abs(dot(incident,s.normal));
  let lightWax=smoothstep(.9,.995,dot(-incident,bellLens[1].xyz))*bellLens[0].w;
  s.emissive+=vec3f(.09,.043,.018)*grazing*lightWax;
  s.roughness=.46+.18*stain;
 }
 }
 ${stains}
 ${landingPrint}
 if(p.z>55. && p.z<62. && abs(p.x)<2.1){
 let lampAt=select(vec3f(1.708,-3.21,56.89),vec3f(-1.708,-3.21,60.18),p.z>58.52);
 let off=p-lampAt;let q2=dot(off,off);
 let burn=.93+.042*sin(5.*camera.time+p.z)+.028*sin(11.*camera.time-p.z);
 if(s.emissive.r>.8 && q2<.021){
 let glass=1.-smoothstep(.012,.101,abs(off.y+.015));
 let flame=pow(max(0.,dot(normalize(camera.at-p),s.normal)),5.)*glass;
 s.emissive=burn*(vec3f(.48,.053,.006)+glass*vec3f(1.4,.32,.024)+flame*vec3f(4.,2.1,.54));
 }else{
 let pool=max(0.,dot(s.normal,-off*inverseSqrt(q2+.001)));
 let spill=(1.-smoothstep(.25,3.2,q2))*(.22+.78*pool)/(.15+q2);
 s.emissive+=burn*vec3f(1.,.39,.09)*spill*(s.color+.016)*.49;
 }
 }`})
export function mesh(m){build(m,g=>{
 const {B,L,R,S,frame,pic,line,r}=kitOf(g),sides=[-1,1]
 
 const chalk='#8c8171',sand=['#786d5d','#877862','#887869','#776b60','#968b75'],stone=()=>sand[Math.floor(5*r())]
 
 const vous=[[1.57, 2.01, 1.865, 2.01], [1.5461, 2.1935, 1.8367, 2.2447], [1.4753, 2.3772, 1.7525, 2.4781], [1.3597, 2.5555, 1.6151, 2.703], [1.2027, 2.723, 1.4287, 2.9126], [1.0092, 2.8746, 1.1988, 3.1005], [0.785, 3.0057, 0.9325, 3.2611], [0.537, 3.1123, 0.6379, 3.3895], [0.2726, 3.1912, 0.3239, 3.4817], [0.0, 3.24, 0.0, 3.535]]
 const bronze='#bb9052',black='#232725',red='#693932',pale='#b19d81'
 
 function arch(x,z,w,rise,spring,depth,base=true){L(x,0,z,0,()=>{
 S('bs',1.33,.74)
 let n=17
 for(let i=0;i<n;i++){
   let start=Math.PI*(i+.009)/n,end=Math.PI*(i+.991)/n,k=i===8?.34:.24
   let ring=(a,d)=>[(w+d)*Math.cos(a),spring+(rise+d)*Math.sin(a)]
   g.save().translate(0,0,-depth/2).color(stone()).extrude([ring(start,0),ring(start,k),ring(end,k),ring(end,0)],depth+(i===8?.09:0),.009);g.restore()
 }
 if(base)for(let s of sides){for(let i=0;i<6;i++)B(s*(w+.125),(i+.5)*spring/6,0,.265,spring/6-.009,depth,stone(),.012)
 for(let h of [.135,spring-.16,spring-.045])B(s*(w+.125),h,0,.4,h<.2?.25:.091,depth+.125,stone(),.012)}
 })}
 const bays=[0,3.08,6.48]
 for(let s of sides){
 for(let j of [-5.25,-9.75])L(3.02*s,0,j,Math.PI/2,()=>arch(0,0,1.878,.812,1.97,.38,false))
 
 S('bb',1.43,.81)
 for(let i=0;i<9;i++){
 let [x,y,X,Y]=vous[i],[u,v,U,V]=vous[i+1]
 const a=[s*(x+X)*.5,(y+Y)*.5],b=[s*(u+U)*.5,(v+V)*.5]
 g.color('#737e88').quad([...a,0],[...b,0],[...b,6.5],[...a,6.5])
 }
 for(let i=0;i<2;i++){
 let z=bays[i],end=bays[i+1],mid=(z+end)/2
 S('bs',1.25,.64)
 for(let k of [-1,1]){
 let path=vous.map(([x,y,X,Y])=>[s*(.8*x+.2*X),.8*y+.2*Y,mid+k*x*(end-z)/3.14])
 g.color(chalk).tube(path,.108,7)
 g.color('#524b43').tube(path.map(([x,y,z])=>[x*.94,y-.065,z]),.041,6)
 }
 if(s==1){R([0,3.08,mid],[0,3.38,mid],stone(),.15,.243,12);S('bi',.62,.45,.43);R([0,3.06,mid],[0,3.1,mid],bronze,.12,.13,10)}
 }
 for(let z of bays){
 S('bs',1.38,.72)
 for(let i=0;i<9;i++){
 let [x,y,X,Y]=vous[i],[u,v,U,V]=vous[i+1]
 L(0,0,z-.22,0,()=>g.color(stone()).extrude([[x*s,y],[X*s,Y],[U*s,V],[u*s,v]],.44,.009))
 
 g.color('#504437').quad([s*(x+X)*.5,(y+Y)*.5,z],[s*(u+U)*.5,(v+V)*.5,z],[s*(u+U)*.5,3.76,z],[s*(x+X)*.5,3.76,z])
 }
 B(s*1.85,1.85,z,.29,3.78,.26,'#574d44')
 for(let k of sides){
 let ring=vous.map(([x,y])=>[s*x,y,z+k*.212]);g.color(pale).tube(ring,.045,7)
 }
 
 B(s*1.77,1,z,.29,2,.43,'#63584c')
 for(let k of [-1,0,1]){
 let x=s*(1.625+Math.abs(k)*.09),dz=z+k*.188
 R([x,.28,dz],[x,1.82,dz],k?stone():'#4d493f',.103,.105,10)
 for(let h of [.33,1.74])R([x,h,dz],[x,h+.054,dz],pale,.119,.122,10)
 R([x,1.79,dz],[x,1.91,dz],chalk,.103,.15,8)
 }
 for(let [h,w,d,t] of [[.12,.46,.75,.24],[.26,.404,.68,.081],[1.93,.43,.735,.125],[2.01,.46,.76,.051]])B(s*1.73,h,z,w,t,d,stone(),.013)
 }
 
 for(let z of [1.5,4.74])votiveBay(s,z)
 function votiveBay(side,z){L(side*1.911,0,z,-side*Math.PI/2,()=>{
 const far=z<3,lit=far?side>0:side<0,ox='#4c6259',rim='#ad8250'
 S('bs',1.31,.79);B(0,1.12,0,1.88,2.22,.09,'#27251f')
 for(let [y,h,w,d] of [[.097,.19,2.08,.36],[.308,.227,1.94,.27],[.454,.062,2,.32],[.53,.094,2.11,.385]])B(0,y,.091,w,h,d,stone(),.012)
 for(let k of sides){
 for(let j=0;j<4;j++)B(k*.846,.69+j*.223,.097,.222,.217,.241,stone(),.008)
 B(k*.85,1.466,.102,.292,.096,.296,pale,.009)
 R([k*.764,.576,.218],[k*.764,1.416,.218],chalk,.052,.052,8)
 }
 const curve=(a,d)=>[(.733+d)*Math.cos(a),1.512+(.554+d)*Math.sin(a)]
 for(let j=0;j<13;j++){
 let a=(j+.01)*Math.PI/13,b=(j+.99)*Math.PI/13,d=j===6?.265:.206
 L(0,0,-.043,0,()=>g.color(stone()).extrude([curve(a,0),curve(a,d),curve(b,d),curve(b,0)],j===6?.337:.27,.009))
 }
 S('bi',.56,.47,.5)
 g.color(rim).tube(Array.from({length:21},(_,i)=>[...curve(i*Math.PI/20,.025),.23]),.018,6)
 B(0,1.02,.076,1.406,.89,.054,far?'#464542':'#374543',.014)
 frame(0,1.023,.111,1.32,.794,.032,.046,ox,.006)
 for(let k of sides){for(let y of [.72,1.31])R([k*.568,y,.108],[k*.568,y,.15],rim,.024,.016,8)
 R([k*.482,1.071,.1],[k*.482,1.071,.17],rim,.043,.028,9)
 g.color('#84633e').torus([k*.482,.99,.169],[0,0,1],.083,.014,14)}
 B(0,1.045,.115,.658,.222,.028,'#795d38',.009)
 const idx=(far?0:2)+(side>0?1:0),u=idx%2*.5,v=Math.floor(idx/2)*.5
 g.save().texture('epitaph').color('#fff').quad([-.31,.95,.131,u,v+.5],[.31,.95,.131,u+.5,v+.5],[.31,1.14,.131,u+.5,v],[ -.31,1.14,.131,u,v]);g.restore()
 for(let j=-4;j<=4;j++){
 const x=j*.146,h=1.509+.55*Math.sqrt(1-x*x/.537)
 R([x,1.461,.119],[x,h,.119],ox,.015,.015,6)}
 for(let k of sides)g.color(rim).tube([[0,1.49,.163],[.126*k,1.52,.163],[.194*k,1.63,.163],[.17*k,1.72,.163],[.117*k,1.843,.163],[.151*k,1.91,.163],[.23*k,1.894,.163],[.212*k,1.84,.163]],.019,7)
 for(let j=-2;j<=2;j++)R([j*.04,1.53,.16],[j*.04,1.845,.16],bronze,.005,.005,5)
 B(0,1.84,.165,.274,.022,.025,bronze)
 if(lit){
 const x=far?-.39:.44
 L(x,.576,.203,0,()=>{
 g.color('#815938').lathe([[0,0],[.08,0],[.083,.016],[.046,.035],[.034,.067],[.079,.085],[.078,.107],[0,.107]],14)
 g.save().surface(null).color('#ab481b').emissive('#ff6b17',1.8).cylinder([0,.106,0],[0,.288,0],.064,.076,12).restore()
 R([0,.288,0],[0,.302,0],rim,.084,.084,12);R([0,.302,0],[0,.361,0],lead,.088,.027,12)
 g.color(rim).torus([0,.39,0],[0,0,1],.034,.007,12)
 for(let k of sides)for(let j of sides)R([k*.05,.101,j*.05],[k*.056,.292,j*.056],lead,.006,.006,5)
 })}
 for(let j=0;j<3;j++){
 let x=(far?1:-1)*(.03+j*.132),h=.045+.161*r(),z=.207+r()*.026
 S(null,1,.59);R([x,.575,z],[x,.575+h,z],'#cdbb90',.045,.041,10);R([x,.575+h,z],[x+.005,.595+h,z],lead,.004,.003,5)
 }
 })}
 S('bs',1.41);B(s*1.836,2.055,3.25,.26,.174,6.49,'#665a4d');for(let h of [.13,.51,1.98])B(s*1.88,h,3.25,.115,.105,6.49,stone(),.012)
 }
 
 S('bo',1.54);B(0,3.79,7.59,9.15,.25,2.24,'#665247');B(0,3.74,6.48,4.05,.37,1.4,'#644239')
 B(3.25,.013,6.554,2.38,.231,.141,'#544637');S('bb',1.45,.88);B(2.038,1.81,6.53,.225,3.735,.192,'#707c87')
 rebate(B,S,R)
 
 for(let side of sides){
 S('bb',1.43,.83)
 
 for(let i=2;i<9;i++){
  let [x,y,X,Y]=vous[i],[u,v,U,V]=vous[i+1]
  const a=[side*(x+X)*.5,(y+Y)*.5],b=[side*(u+U)*.5,(v+V)*.5]
  g.color('#737e88').quad([...a,6.49],[...b,6.49],[...b,8.61],[...a,8.61])
 }
 B(side*1.89,3.04,7.6,.32,1.22,2.1,'#737e88')
 S('bb',1.45,.88);B(side*2.895,1.84,8.534,3.47,3.68,.112,'#707c87')
 S('bs',1.26,.7)
 for(let i=0;i<3;i++)for(let j=0;j<5;j++)B(side*(1.51+j*.676),.135+i*.253,side>0&&j>=3?8.477:8.464,.669,.246,side>0&&j>=3?.021:.094,['#605f56','#65655f','#625f58'][(i+j)%3],.008)
 B(side*(side>0?2.36:2.86),.79,8.428,side>0?2.39:3.39,.089,.145,'#847b68',.009)
 for(let x of [1.78,4.33]){
  if(side>0&&x>4)continue 
  B(side*x,.245,8.38,.31,.48,.284,'#635f58',.013);B(side*x,.5,8.38,.35,.095,.312,'#918470',.009)
  S('bw',1.72,.57);B(side*x,2.014,8.378,.216,2.94,.213,'#594336',.012)
  for(let y of [.62,2.01,3.29]){S('bi',.61,.53,.43);B(side*x,y,8.378,.226,.07,.229,'#433e37',.004);R([side*x,y,8.27],[side*x,y,8.25],lead,.016)}
  S('bs')
 }
 S('bw',1.56,.54);B(side*3.1,3.49,8.37,2.92,.21,.227,'#514035',.01)
 B(side*1.806,2.382,7.524,.303,.19,2.03,'#594638',.01)
 
 B(side*1.806,2.161,6.716,.232,.26,.25,'#594638',.009)
 S('bs');B(side*1.78,2.504,7.53,.394,.077,2.018,'#756e60',.009)
 }
 S('bb',1.43,.83);B(0,1.81,8.635,2.36,3.62,.078,'#737e88')
 
 L(0,0,8.588,Math.PI,()=>{
 S('bw',1.6,.54);B(0,1.43,0,2.35,2.83,.075,edge,.015)
 for(let t of sides){
 B(t*.997,1.43,.061,.297,2.71,.087,wood,.02);frame(t*.997,1.47,.115,.232,2.31,.031,.042,edge,.007)
 for(let i=-1;i<=1;i++)B(t*.997+i*.053,1.48,.122,.026,2.14,.038,'#785134',.009)
 for(let y of [.23,.34,2.62,2.71])B(t*.997,y,.1,.398,.071,.18,y<.3?edge:wood,.01)
 }
 for(let [y,w,h] of [[.135,2.42,.22],[.68,2.45,.095],[.76,2.54,.076],[2.82,2.5,.13],[2.93,2.62,.092]])B(0,y,.073,w,h,.244,wood,.019)
 for(let k=-2;k<=2;k++)frame(.414*k,.445,.062,.384,.29,.041,.058,'#885e3d',.006)
 pic(0,1.822,.081,1.25,1.566,1)
 S('bi',.55,.37,.61);for(let t of sides)for(let j=0;j<3;j++)line(0,3.39-.058*j,t*1.31,2.94-.058*j,.08,.064,.142,j===1?bronze:edge,.007)
 g.color(bronze).torus([0,3.085,.084],[0,0,1],.119,.017,22)
 for(let i=0;i<8;i++)R([0,3.085,.088],[Math.sin(i*.785)*.109,3.085+Math.cos(i*.785)*.109,.088],bronze,.013)
 
 S('bw',1.14,.43);B(0,.757,.196,2.58,.085,.337,'#684635',.014)
 B(0,.712,.181,2.51,.031,.303,'#39251f',.007);B(0,.785,.36,2.56,.013,.014,'#966949',.004)
 for(let t of sides){
  let u=t*1.064
  line(u,.326,u,.705,.19,.107,.106,wood,.009)
  g.color(edge).tube([[u,.37,.114],[u,.464,.142],[u,.56,.159],[u,.636,.226],[u,.67,.294]],.052,8)

 }
 S('bi',.49,.43,.55);B(0,.899,.102,.86,.181,.121,'#614831',.008)
 g.save().texture('remembrance').color('#fff').metalness(.32).quad([-.42,.817,.164,0,1],[.42,.817,.164,1,1],[.42,.981,.164,1,0],[-.42,.981,.164,0,0]);g.restore()
 for(let t of sides){
  R([t*.39,.90,.163],[t*.39,.90,.17],lead,.011)
  for(let j=0;j<3;j++){
   let x=t*(.693+j*.198),h=(t>0?[.213,.426,.127]:[.332,.103,.255])[j],z=[.254,.238,.267][j]
   L(x,.799,z,0,()=>{
    S('bi',.37,.36,.62);g.color('#907047').lathe([[0,0],[.062,0],[.067,.009],[.05,.016],[.083,.024],[.088,.039],[.083,.041],[.077,.033],[0,.03]],16)
    S('bp',.43,.66);let wax=['#dfcfa7','#e5dabc','#c9ad83'][(j+(t<0?1:0))%3]
    g.color(wax).lathe([[0,.031],[.062,.031],[.053,.057],[.049,h-.023],[.05,h],[.042,h+.004],[.026,h-.011],[0,h-.014]],18)
    for(let k=0;k<8;k++){
     let a=k*1.87+j,dx=Math.sin(a),dz=Math.cos(a),y=h-(.022+(h-.069)*r()),w=.004+.006*r()
     g.color(wax).tube([[.044*dx,h,.044*dz],[.051*dx,h-.009,.051*dz],[.051*dx,y,.051*dz]],[w,w*.65,w],6)
     g.sphere([.051*dx,y,.051*dz],[w,w*1.58,w],6)
    }
    g.color('#2a2421').tube([[0,h-.016,0],[.002,h+.004,0],[-.005,h+.012,.003]],.0035,6)
    if(j===2||j===0&&t<0){g.color(wax).sphere([.018,.003,.063],[.051,.006,.042],9);g.tube([[.014,.039,.071],[.017,.008,.091],[.025,.001,.101],[.025,-.045-j*.022,.104]],[.012,.015,.009,.005],7)}
   })
  }
 }
 
 L(-.014,.808,.268,-.075,()=>{
  S('bv',.35,.82)
  for(let i=0;i<5;i++){
   let x=-.21-.064*i,y=.038+.031*Math.sin(i*2),z=.058*Math.cos(i*2)
   g.color('#6b6440').tube([[.31+.031*i,0,.015*Math.sin(i)],[.105,.004,0],[-.145,.011,z*.41],[x,y,z]],.003,5)
   for(let k=0;k<9;k++)L(x,y,z,k*.698,()=>g.color(i%2?'#ba9966':'#e3cfad').sphere([.027,0,0],[.023,.008,.011],6),.3)
   g.color('#966329').sphere([x,y+.005,z],.017,7)
  }
  R([.066,.01,0],[.113,.01,0],'#722f2c',.018)
  g.color('#742a29').tube([[.09,.02,0],[.128,.011,.047],[.135,-.002,.101],[.104,-.113,.12]],[[-.018,0],[.018,0],[.018,.002],[-.018,.002]],4)
 })

 })
 
 slate(g,-.936,.936,.008,8.61,15,.81,356)
 for(let side of sides){
  const low=side<0?-1.91:1.168
  slate(g,low,low+.742,.008,8.61,15,.73,54+(side+1)*7)
  S(null,1,.67)
  for(let i=0;i<15;i++)B(side*1.052,.008,.293+i*.574,.216,.021,.563,'#644742',.004)
  for(let x of [.975,1.122])B(side*x,.019,4.291,.013,.004,8.54,'#a48f6e')
 }
 slate(g,1.912,4.41,6.655,8.52,4,.75,5678)
 slate(g,-4.54,-1.912,6.655,8.52,4,.75,7501)
 
 L(3.94,.014,7.846,0,()=>{
   S('bi',.74,.57,.63)
   R([0,-.008,0],[0,.003,0],'#171716',.203,.203,28)
   g.color('#574538').torus([0,.004,0],[0,1,0],.181,.015,28)
   for(let i=-4;i<=4;i++){
    const dx=i*.036,l=Math.sqrt(.172*.172-dx*dx)
    B(dx,.009,0,.018,.011,2*l,i%2?'#594e40':'#49403a',.003)
   }
   B(0,.009,0,.33,.012,.019,'#5d4c3b',.003)
   for(let k of sides)for(let j of sides)R([k*.128,.014,j*.128],[k*.128,.021,j*.128],'#8b7859',.011,.009,6)
 })
 lampDebris(g,{L,B,R,S})
 
 S('bs',.53,.85)
 for(let side of sides)for(let i=0;i<26;i++){
  const x=side*(2.22+r()*1.91),z=8.31-.245*r()**2,a=.006+.017*r()**2
  g.color(stone()).sphere([x,.015,z],[a*1.4,a*.55,a],5)
 }

})}

;$run.rule=2;$module("bellarc.js",$m,{"game":true});
