import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./windbreak.js";$run.rule=3;

import {build,material} from "./mesh/mesh.js"
import {splitFork,sapwood} from "./splitFork.js"
import {firBough,firTips} from "./firBough.js"
export {attributes} from "./mesh/mesh.js"
export const schema='u8'
export const surfaces={graveYew:'cdn/texture-bark.png.pbr.json'}
import {rookSprays,crownFork,tallAsh} from "./rookleaf.js"
export const textures={firTips,rookSprays}
export const bounds=[24,39,24]
export const shader=material(surfaces,textures,.42,{recolor:['graveYew'],normalScale:1.35,fragment:`
 let p=c.at;
 if(round(c.material.z*255.)==1.){
  // Keep the recoloured PBR grain. Broad weathering crosses the tile seams;
  // finer rain tracks run down the grain without switching projection at corners.
  let n=s.normal;
  let patchB=bellNoise(p.xz*1.38+p.y*vec2f(.29,-.47));
  let runB=bellNoise(vec2f(dot(p.xz,vec2f(6.7,4.4))+patchB,p.y*1.22));
  let ridgeB=smoothstep(.25,.78,runB*.72+patchB*.28);
  let ashB=smoothstep(.28,.73,patchB+.14*(runB-.5));
  let mossB=smoothstep(.52,.79,.58*patchB+.42*runB+.16*n.y)*(1.-smoothstep(.18,3.25,p.y));
  let tintB=mix(vec3f(1.54,.97,.71),vec3f(1.03,1.23,1.46),ashB);
  let woodB=s.color*tintB*(.76+.53*ridgeB);
  let greenB=dot(s.color,vec3f(.25,.65,.1))*vec3f(.94,1.53,.41);
  s.color=mix(woodB,greenB,mossB*.87)*(.53+.47*smoothstep(.04,.81,p.y));
  let wetB=(.29+.71*ridgeB)*(1.-.89*mossB);
  let crackB=bellNoise(vec2f(dot(p.xz,vec2f(39.,28.))+runB*3.,p.y*5.6));
  let bloomB=smoothstep(.68,.76,patchB*.48+crackB*.23+runB*.29+.06*n.y);
  s.color=mix(s.color*(.57+.6*smoothstep(.18,.58,crackB)),vec3f(.205,.223,.148),.69*bloomB);
  s.color*=mix(vec3f(.54,.65,.68),vec3f(.87,.94,.99),ridgeB)*(.75+.25*smoothstep(.17,.54,crackB));
  s.roughness=.81-.49*wetB+.04*bloomB;
  // Distant lighting omits specular. Return moonlight only from exposed,
  // wet facets facing the reflection, with no constant luminous floor.
  let moonB=normalize(lunarAxis);
  let viewB=normalize(camera.at-p);
  let keyB=max(0.,dot(n,moonB));
  let glintB=max(0.,dot(reflect(-viewB,n),moonB));
  let g4=glintB*glintB*glintB*glintB;
  s.emissive+=wetB*keyB*(s.color*vec3f(.042,.05,.064)+vec3f(.019,.024,.031)*g4*g4*g4);
 }else{
  let grain=bellNoise(vec2f(select(p.x,p.z,abs(c.normal.x)>abs(c.normal.z))*7.8,p.y*1.26));
  s.color*=.65+.59*grain;
  s.roughness=.44+.39*grain;
  let bead=pow(abs(dot(reflect(normalize(p-camera.at),s.normal),normalize(lunarAxis))),12.);
  s.emissive+=vec3f(.015,.026,.036)*bead*grain;
  let exposure=smoothstep(1.2,9.,p.y);
  let edge=abs(dot(c.normal,normalize(lunarAxis)));
  s.emissive+=s.color*vec3f(.057,.081,.074)*(.24+.35*exposure+.62*edge);
 }
`})
const {cos,sin}=Math
export function mesh(m,lod,t){
 const kind=t.windbreak
 let seed=1683+kind*5501; const r=()=> (seed=seed*16807%2147483647)/2147483647
 build(m,g=>{
 if(kind===5){
  
  
  const pt=(x,y=0,z=0)=>[x,.74-x*.095+.044*sin(x*3)+y,.11*sin(x*1.22)+z]
  g.save().surface('graveYew',1.13).color('#645441').roughness(.91)
  splitFork(g,[-.17,.25,1.1,2.2,3.6,4.1,5.16].map(x=>pt(x)),[.51,.404,.373,.318,.24,.203,.14],13,.43)
  for(let i=0;i<14;i++){
   let a=i*2.4,u=sin(a),v=cos(a),h=.82+r()*.5
   const b=(x,d)=>pt(x,d*u,d*v)
   g.tube([pt(.55),b(.064,.37),b(-.27,.7),b(-.42+r()*.41,h),b(-.24,h+.22)],[.146,.169,.12,.055,.008],6)
   if(i%2)g.tube([b(-.27,.7),b(-.64,.79),b(-.72,.91)],[.084,.053,.006],5)
   g.save().surface(null).color(i%2?'#907658':'#bc9f71').tube([b(4.95,.08),b(5.19,.127),b(5.24+.71*r(),.139)],[.08,.056,.004],4).restore()
  }
  for(let i=0;i<6;i++){
   let x=1.2+i*.65,v=i%2?1:-1
   g.tube([pt(x),pt(x+.13,.31,.29*v),pt(x+.51,.41,.45*v),pt(x+.62,.63,.55*v)],[.13,.086,.054,.008],6)
  }
  g.surface(null)
  for(let i=0;i<35;i++){
   let x=.55+4.4*r();g.color(i%3?'#414620':'#636032').sphere(pt(x,.365-.046*x,r()*.27-.12),[.12+.21*r(),.095,.142],7)
  }
  for(let i=0;i<11;i++){
   let x=.95+r()*1.05,y=r()*.32-.08,d=.08+.095*r()
   g.color('#c6ac81').sphere(pt(x,y,.337),[d,.035,d*.96],9).color('#974821').sphere(pt(x,y+.019,.328),[d*.93,.039,d*.86],9)
  }
  g.restore();return
 }
 const snag=kind===1, pine=kind>=3,oak=kind===2
 const shift=(p,a,d,h)=>[p[0]+cos(a)*d,p[1]+h,p[2]+sin(a)*d]
 const bark=['#746960','#514038','#433931','#49372d','#504433'][kind]
 g.surface('graveYew',1.13).color(bark).roughness(.75).smooth(1.07)
 const root=[0,0,0]
 if(oak){elder(g,r,shift);return}
 for(let i=0;i<9;i++){
  let a=i*2.4,radius=.69+r()*.36
  splitFork(g,[[0,.86+r()*.51,0],shift(root,a,.39,.35),shift(root,a+.11,radius,.085),shift(root,a-.22,1.45+r()*.89,-.13)],[.21,.225,.13,.019],7,a)
 }
 
 if(kind===3){
  g.color('#605748').surface('graveYew',1.28)
  crownFork(g,r,[[1.62,4.45],[3.18,5.42],[3.73,7.1],[2.7,8.82],[.52,10.11]],true,false,125);return
 }
 if(kind===0){
  g.color('#796e5c').surface('graveYew',1.28)
  tallAsh(g,r,[[.47,3.45],[1.72,5.28],[1.57,8.83],[.93,10.5],[.18,11.6]],true,101);return
 }
 if(pine){
  g.color('#675544').surface('graveYew',.81)
  firBough(g,r,1.27,.84,true,true);return
 }
 const H=snag?6.74:oak?3.26:4.65,w=oak?.54:snag?.34:.4,a=r()*6.28
 const trunk=[[0,-.21,0],[.04,.33,0],[-.027,1,0],shift(root,a,.24,H*.52),shift(root,a+.51,.47,H*.77),shift(root,a+.17,snag?1.13:.58,H)]
 splitFork(g,trunk,[.86,.59,.47,w*1.02,w*.87,w*.76],13,a)
 sapwood(g,trunk[snag?5:3],a+.66,w*.79,shift,r)
 function reach(start,b,tilt,L,R,n){
  let pts=[start],p=start,rs=[R*1.14],h=tilt
  for(let j=1;j<=4;j++){
   b+=(r()-.49)*.77;h=Math.min(1.55,h+(r()-.49)*.72)
   p=shift(p,b,L*.25*cos(h),L*.25*sin(h));pts.push(p);rs.push(R*[1,.91,.79,.6,n?.42:.038][j])
  }
  if(n>=2){
   splitFork(g,pts,rs,n===3?9:7,b)
   const root=pts[0],joint=pts[1]
   g.save().color('#594c3d').tube([root,root.map((v,i)=>v*.57+joint[i]*.43),joint],[R*1.38,R*1.19,R*.94],8).restore()
  }else if(n)g.tube(pts,rs,5)
  else {
   g.tube([start,pts[2],p],[R,R*.69,.004],4)
   const turn=b+1.34*sin(b*35+L),bud=shift(pts[2],turn,L*.33,L*.24)
   g.tube([pts[2],bud,shift(bud,turn+.5,L*.16,L*.28)],[R*.54,R*.32,.002],3)
  }
  if(n){
   reach(p,b-.21+r()*.39,h*.64+.37,L*(.55+r()*.24),R*.525,n-1)
   for(let k of [2,3]){
    const s=k===2?1:-1
    reach(pts[k],b+s*(.66+r()*1.54),Math.min(1.46,h*.48+.04+r()*.72),L*(.34+r()*.38),R*.44,n-1)
   }
  }
 }
 for(let j=0;j<(snag?4:oak?8:7);j++){
  let p=trunk[j===0?3:j<3?4:5],b=a+j*2.4+r()*.58
  if(snag&&j===1){sapwood(g,p,b,.31,shift,r);continue}
  let h=j<2?.005+r()*.36:oak&&j<6?.1+r()*.48:.51+r()*.72
  reach(p,b,h,(snag?1.65:oak?3.03:3.25)*(.74+r()*.55),w*(.225+r()*.19),snag?2:3)
 }
 if(snag)for(let i=0;i<9;i++){
  let p=shift(trunk[5],i*.698,.187,-.15)
  g.color(i%2?'#8b735c':'#76634a').tube([p,shift(p,a,.1,.25),shift(p,a,.22,.42+r()*.82)],[.098,.068,.002],5)
 }
 },surfaces,textures,2)
}


export function farWood(p,r){
 p.save();p.beginPath();p.rect(0,0,2048,768);p.clip();p.lineCap='round';p.lineJoin='round'
 function pen(v){p.strokeStyle=`rgb(${v},${v},${v})`}
 function seg(x,y,X,Y,w){p.lineWidth=w;p.beginPath();p.moveTo(x,y);p.lineTo(X,Y);p.stroke()}
 function bare(x,y,b,l,w,n){
  let side=r()<.5?1:-1
  for(let j=1;j<=5;j++){
   let X=x+sin(b)*l*.126,Y=y-cos(b)*l*.2
   seg(x,y,X,Y,Math.max(1.3,w*(1-.145*j)));x=X;y=Y;b+=(r()-.49)*.53
   if(n&&j>2){bare(x,y,b+side*(.48+r()*.84),l*(.36+.28*r()),w*.39,n-1);side=-side}
  }
 }
 function fir(x,H,v){
  let lean=(r()-.5)*.11*H;pen(v);seg(x,768,x+lean,768-H,H*.011)
  for(let i=0;i<52;i++){
   let t=(i+r())/65,u=x+lean*(1-t),y=768-H*(1-t),w=(i%2?1:-1)*H*(.012+.098*t**.68)*(.47+r()*.78),sag=Math.abs(w)*(.33+r()*.66)
   pen(v+17*r());let X=u,Y=y
   for(let j=1;j<=7;j++){
    let f=j/7,b=u+f*w,c=y+sag*(2*f-1.2*f*f);seg(X,Y,b,c,H*.009*(1-.65*f))
    seg(b,c,b+w*.1,c+H*(.017+.089*r())*(1-.68*f),1.6+r()*2.6);X=b;Y=c
   }
  }
 }
 for(let k=0;k<2;k++){
  for(let i=0;i<(k?29:47);i++){
   let x=(i+r())*2048/(k?29:47),H=(.38+.6*r())*(425+88*cos(x*.011)+81*sin(x*.022))*(k?.75:1),v=(k?41:125)+r()*38
   if(r()<.44){fir(x,H,v);continue}
   let lean=(r()-.5)*.085*H;pen(v);seg(x,768,x+lean,768-H*.39,H*.023)
   for(let s of [-1,0,1])bare(x+lean,768-H*.39,s*(.4+r()*.72),H*(.25+.17*r()),H*.019,3)
  }
 }
 for(let i=0;i<440;i++){
  let x=i*4.66,y=725+13*sin(.023*x)+11*cos(.049*x)+12*r();pen(24+r()*58);seg(x,772,x,y,6);bare(x,y+6,r()-.5,9+r()*36,2,1)
 }
 p.restore()
}


function elder(g,r,move){
 const at=y=>[.21*sin(y*1.67)-.072*y,y,.083*y+.09*sin(y*2.07)]
 g.surface('graveYew',1.05).color('#776553').smooth(1.36).roughness(.81)
 splitFork(g,[-.26,.08,.39,.76,1.22,1.73,2.14,2.47,2.89,3.2,3.61,4.12,4.62].map(at),[.87,.765,.662,.586,.555,.51,.483,.52,.475,.405,.354,.245,.134],29,1.27)
 for(let i=0;i<10;i++){
  let a=i*.628+r()*.26,l=1.38+r()*.93,w=.17+r()*.14,h=.99+r()*1.24
  const toe=(d,y,b)=>move(at(y),a+b,d,y*0)
  let f=toe(.83,.147,.09),m=toe(l*.78,.058,-.08)
  splitFork(g,[toe(.29,h,-.17),toe(.43,h*.61,-.08),toe(.604,.41,.04),f,m,toe(l,-.031,.06),toe(l*1.26,-.16,.17)],[.082,w*.73,w,w*.81,w*.49,.063,.011],10,a)
  g.tube([f,move(f,a+.62,.32,-.052),move(f,a+.95,.72,-.131),move(f,a+1.06,1,-.253)],[w*.52,.104,.052,.009],6)
 }
 
 function leaf(o,a,L){
  let h=(r()-.48)*L,bank=r()-.5
  const v=(t,s)=>[...move(move(o,a,L*t,h*t+.15*sin(t*3)),a+1.57,s*.46*L,L*(s*bank-.18*Math.abs(s))),.5+s*.5,1-t]
  g.save().surface(null).texture('rookSprays',Math.floor(r()*3)).color(.43+r()*.17,.063,96+r()*35)
  for(let s of [-1,0])g.quad(v(0,s),v(0,s+1),v(1,s+1),v(1,s));g.restore()
 }
 function arm(o,a,h,L,w,n,alive){
  let p=o,P=[o],bend=(r()-.5)*.82,up=h
  for(let i=1;i<=6;i++){
   up=h+.31*(r()-.5)+.27*sin(i*1.18+a)+i*.032
   p=move(p,a+bend*i/6+.22*sin(i*1.62),L*cos(up)/6,L*sin(up)/6);P.push(p)
  }
  let W=[1.28,1.08,.91,.76,.66,.49,n?.36:.048].map(x=>w*x)
  if(n>1)splitFork(g,P,W,n===3?14:8,a);else g.tube(P,W,4)
  if(n){
   arm(p,a+bend,up*.67+.14,L*(.55+.19*r()),w*.442,n-1,alive)
   for(let j of [3,5])arm(P[j],a+(j===3?-1:1)*(.62+r()),.11+r()*.95,L*(.39+r()*.29),w*.39,n-1,alive)
  }else{
   let q=move(P[3],a-.91,L*.42,L*.31)
   g.tube([P[3],q,move(q,a-.63,.11,.16)],[.011,.006,.002],3)
   if(alive&&r()<.84){leaf(P[3],a-.91,.46+r()*.42);leaf(P[5],a+.35,.48+.48*r());leaf(q,a-.22,.55)}
  }
 }
 for(let i=0;i<8;i++){
  let y=[2.21,2.66,3.07,3.4,3.72,4,4.31,4.58][i],a=i*2.4+.27,w=[.201,.222,.244,.17,.181,.154,.142,.128][i]
  let angle=[.14,.36,.74,.39,.63,.87,.72,1.21][i]
  splitFork(g,[at(y-.77),move(at(y-.4),a,.23,.01),move(at(y),a,.36,.12),move(at(y),a,.55*cos(angle),.55*sin(angle))],[.154,w*1.23,w*1.16,w*.67],11,a)
  arm(at(y),a,angle,2.6+r()*1.22,w,3,i!==0&&i!==4)
 }
 sapwood(g,move(at(1.72),4.45,.26,0),4.45,.36,move,r)
}

;$run.rule=2;$module("windbreak.js",$m,{"game":true});
