import{gpu}from"../../spawn/draw/gpu.mjs";import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./wreckbody.js";$run.rule=3;
import {build,material} from "./mesh/mesh.js"
export {attributes} from "./mesh/mesh.js"
export const schema='bool'
export const surfaces={motorSteel:'cdn/texture-iron.png.pbr.json',motorHide:'cdn/texture-leather.png.pbr.json',motorBrass:'cdn/texture-brass.png.pbr.json'}
const axle=new Float32Array(4)
const compression=new Float32Array(4)
export const buffers={porterAxle:axle,porterSpring:compression}
export function setWheelPose(spin,steering=0,lift=null){if(lift)compression.set(lift);else compression.fill(0);gpu.writeBuffer(compression);axle[0]=spin;axle[1]=steering;gpu.writeBuffer(axle)}
export const shader=`var<uniform> porterAxle:vec4f;
var<uniform> porterSpring:vec4f;
fn porterTurn(t:f32)->mat2x2f{return mat2x2f(cos(t),sin(t),-sin(t),cos(t));}
`+material(surfaces,{},0,{recolor:Object.keys(surfaces),vertex:`
if(v.color.a<.12 && at_y(k)<.079){
 let hub=vec3f(sign(v.at.x)*.782,.37,sign(v.at.z)*1.43);
 var a=v.at-hub;var b=v.normal.xyz;
 let roll=porterTurn(porterAxle.x);let steer=porterTurn(select(0.,porterAxle.y,v.at.z>0.));
 a=vec3f(a.x,roll*a.yz);b=vec3f(b.x,roll*b.yz);
 let q=steer*a.zx;let r=steer*b.zx;
 let corner=select(2u,0u,v.at.z>0.)+select(0u,1u,v.at.x>0.);
 c.at=toWorld(hub+vec3f(q.y,a.y+porterSpring[corner],q.x),k);c.normal=worldNormal(vec3f(r.y,b.y,r.x),k);
}
`,fragment:`
 let tag=round(c.color.a*16.);s.alpha=1.;let mp=c.local;
 let uv=mp.xy+vec2f(.797,.373)*mp.z;
 let pock=bellNoise(uv*228.);
 let fine=bellNoise(uv*66.);
 let run=bellNoise(vec2f(uv.x*84.,mp.y*4.));
 let blot=bellNoise(uv*4.)*.42+bellNoise(uv*17.)*.24+.14*fine+.12*pock+.08*run;
 let ray=normalize(c.at-camera.at);let refl=reflect(ray,s.normal);
 let wet=vec3f(.092,.16,.24)*smoothstep(-.18,.47,refl.y)*(1.-.6*blot);
 if(tag==5.){
 // Rain-filmed smoked glass is solid even at arm's length. Cold sky over dark backing.
 let film=smoothstep(.53,.78,blot+.14*run);
 let graz=pow(1.-saturate(abs(dot(ray,s.normal))),3.);
 let glass=reflect(ray,normalize(s.normal+vec3f(.014*(fine-.5),.006*run,.01*blot)));
 let canopy=bellNoise(glass.xz*13.+glass.y*3.);
 let skyMask=smoothstep(.017,.66,glass.y+.19*canopy);
 let rim=smoothstep(.74,.92,run+.17*pock);
 s.color=vec3f(.006,.012,.014)+vec3f(.019,.018,.016)*film;
 s.roughness=.111+.094*film;s.metalness=.34;
 s.emissive+=vec3f(.07,.116,.155)*(.067+.88*skyMask*(.36+canopy)+.23*graz+.22*rim);
 }else if(tag==6.){
 let d=vec2f(abs(mp.x)-.674,mp.y-.84)/.152;
 let flute=sin(d.x*44.)*.5+.5;let lens=length(d);
 s.color*=.42+.27*flute+.12*cos(60.*lens)+.43*smoothstep(.6,.86,lens)-.28*smoothstep(.88,1.,lens);
 s.emissive+=wet*(.2+flute*.6);
 }else if(tag<=4.){
 let salt=1.-smoothstep(.25,.87,mp.y);
 let bubble=.86*blot+.16*bellNoise(uv*2.3)+.065*salt+.024*run-.037;
 let stripe=pow(saturate(dot(refl,normalize(vec3f(.34,.61,.71)))),36.);
 s.emissive+=vec3f(.34,.19,.072)*stripe*(1.-salt)*smoothstep(.04,.55,s.metalness);
 let edge=select(.76,.659-.053*salt,tag==2.);
 let rot=smoothstep(edge-.009,edge+.013,bubble);
 let raw=smoothstep(edge-.029,edge-.012,bubble);
 let grit=vec3f(.37,.116,.028)*(.17+.7*fine)*(.26+pock);
 let metal=select(1.,.14,tag==1.);
 s.color=mix(s.color*(1.-.42*run),mix(vec3f(.23,.17,.109),grit,rot),raw*metal);
 s.color=mix(s.color,vec3f(.064,.047,.028),salt*blot*.81);
 s.metalness*=1.-rot;s.roughness=mix(s.roughness,.73,rot*.89);
 s.emissive+=wet*(1.-.88*rot)*select(.28,1.32,tag==3.)*metal;
 if(tag==3.){s.emissive+=vec3f(.066,.077,.092)*(.36+.74*smoothstep(-.23,.21,refl.y));}
 if(tag==2.){let edgeLight=pow(1.-abs(clamp(dot(ray,s.normal),-1.,1.)),3.);let coat=1.-rot;let shift=bellNoise(refl.xz*7.5+refl.y*1.3);
 s.emissive+=vec3f(.044,.007,.005)*coat+vec3f(.086,.102,.117)*smoothstep(.16,.91,refl.y)*(.21+.79*shift)*coat*(.48+edgeLight);
 s.roughness=mix(.23+.12*blot,.76,rot);}
 }
`})
const {PI,cos,sin,sqrt,abs}=Math,T=PI*2

function spline(list,t){let a=Math.min(.999999,t)*(list.length-1),i=Math.floor(a),f=a-i;return list[i].map((b,j)=>{let x=list[Math.max(0,i-1)][j],c=list[i+1][j],d=list[Math.min(list.length-1,i+2)][j];return b+.5*f*(c-x+f*(2*x-5*b+4*c-d+f*(3*b-x-3*c+d)))})}
export function mesh(m){build(m,g=>{
 function finish(c,r=.48,h=0,tag=16,s=null){g.surface(s,.48);g.color(c);g.roughness(r);g.metalness(h);g.opacity(tag/16);g.smooth(.75)}
 const cherry=()=>finish('#551827',.24,.35,2),trim=()=>finish('#c2c5bb',.25,.74,3,'motorSteel'),iron=()=>finish('#403632',.55,.56,4,'motorSteel'),gold=()=>finish('#bd8d50',.31,.56,3,'motorBrass'),black=()=>finish('#171419'),pane=()=>finish('#3f5962',.12,.28,5),hide=()=>finish('#58342a',.53,.02,16,'motorHide')
 const box=(x,y,z,w,h,l,b=.006)=>g.box([x-w/2,y-h/2,z-l/2],[x+w/2,y+h/2,z+l/2],b),line=(p,r=.009,n=5)=>g.tube(p,r,n),bar=(a,b,r=.012,n=8)=>g.cylinder(a,b,r,r,n),loft=(rails,cuts=2)=>g.parametric((u,v)=>spline(rails.map(row=>spline(row,u)),v),(rails[0].length-1)*cuts,(rails.length-1)*cuts)
 const ring=(p,axis,r,b,n=24)=>g.torus(p,axis,r,b,n)
 iron();box(0,.308,0,1.25,.154,4.28,.05)
 black();box(0,.69,.523,1.34,.72,.16,.045)
 
 box(0,.658,-.452,1.407,.656,2.219,.073)
 box(0,1.28,-.535,1.155,.453,1.532,.098)
 box(0,.697,1.32,.71,.57,1.73,.064)
 box(0,.561,-1.675,1.188,.406,.98,.057)
 for(let side of [-1,1])for(let end of [-1,1]){bar([.43*side,.383,1.43*end],[.679*side,.383,1.43*end],.35,24)}
 
 function shell(rows){for(let s of [-1,1])loft(rows.map(([z,w,h,y])=>[[0,h,z],[.66*w*s,h-.021,z],[.935*w*s,h-.083,z],[w*s,h-.17,z],[w*s,y+.08,z],[.93*w*s,y,z],[0,y,z]]))}
 cherry();shell([[.378,.743,1.119,.332],[.57,.684,1.127,.316],[1.2,.527,1.145,.329],[1.94,.417,1.126,.36],[2.183,.373,1.085,.399],[2.201,.328,1.04,.43]])
 shell([[-1.34,.744,1.093,.32],[-1.67,.732,1.11,.318],[-1.99,.678,1.006,.334],[-2.168,.63,.858,.35],[-2.235,.615,.661,.374],[-2.25,.60,.487,.388],[-2.25,.563,.423,.408]])
 
 for(let s of [-1,1]){
 cherry();loft([[.304,.59,1.566],[.211,.65,1.653],[-.16,.682,1.707],[-.82,.694,1.709],[-1.303,.675,1.655],[-1.47,.625,1.56]].map(([z,w,h])=>[[0,h,z],[s*w*.68,h-.013,z],[s*w*.94,h-.045,z],[s*w,h-.097,z]]))
 loft([[.54,.688],[.35,.756],[-.12,.778],[-.74,.78],[-1.36,.756],[-1.54,.72]].map(([z,w])=>[[s*(w-.09),1.084,z],[s*(w-.015),1.051,z],[s*w,.986,z],[s*w,.64,z],[s*(w-.03),.374,z],[s*(w-.09),.314,z]]))
 
 for(let f of [1,-1]){
 const glass=(u,v)=>[s*u*(.705-.095*v),1.052+.515*v-.026*u*u,f>0?.556-.304*v-.056*u:-1.796+.398*v+.066*u]
 pane();g.parametric(glass,9,5)
 const rim=(u,v)=>{let a=glass(u,v);a[2]+=.018*f;return a}
 black();line([rim(0,0),rim(.6,0),rim(1,0),rim(1,1),rim(.6,1),rim(0,1)],.029,8)
 cherry();g.parametric((u,v)=>{let a=glass(u,1);return [a[0]*(1+.05*v),a[1]+.045*v,a[2]-f*v*.119]},9,2)
 trim();line([rim(0,.05),rim(.91,.05),rim(.95,.09),rim(.95,.91),rim(.91,.95),rim(.52,.95),rim(0,.95)],.008,6)
 if(s==1){black();line([glass(0,0),glass(0,1)],.026,8);trim();line([rim(0,0),rim(0,1)],.017,8)}
 cherry();line([glass(1,0),glass(1,1)],f>0?.054:.069,16)
 
 }
 const side=(u,v)=>[s*(.728-.082*v),1.04+.498*v,.483-.265*v-u*(2.015-.473*v)]
 pane();g.parametric(side,12,5)
 for(let [a,b] of [[.006,.14],[.14,.49],[.49,.996]]){
  let outline=(d,p)=>[[a+d,.063],[a+d+.013,.031],[b-d-.013,.031],[b-d,.063],[b-d,.894],[b-d-.021,.937],[a+d+.021,.937],[a+d,.894],[a+d,.063]].map(([u,v])=>{let q=side(u,v);q[0]+=p*s;return q})
  black();line(outline(.009,.003),.018,6);trim();line(outline(.012,.017),.007,6)
 }
 const belt=[[.733,.507],[.767,.33],[.787,-.12],[.789,-.74],[.765,-1.36],[.733,-1.536]]
 for(let [y,r] of [[.976,.018],[.824,.006]]){trim();line(belt.map(([x,z])=>[s*x,y,z]),r,8)}
 for(let [x,z] of [[.763,.337],[.79,-.497],[.769,-1.31]]){
  black();line([[s*x,1.04,z],[s*x,.872,z],[s*x,.63,z],[s*(x-.014),.47,z+.01],[s*(x-.025),.399,z+.029]],.008,6)
  if(z!=-.497)for(let y of [.575,.876]){cherry();box(s*x,y,z,.044,.067,.091,.011);trim();bar([s*(x+.024),y-.036,z],[s*(x+.024),y+.036,z],.011)}
 }
 for(let z of [-.34,-.677]){iron();g.sphere([s*.791,.925,z],[.013,.039,.094],12);trim();line([[s*.79,.93,z-.064],[s*.831,.935,z-.056],[s*.838,.935,z+.051],[s*.8,.93,z+.063]],.011,8);gold();bar([s*.798,.887,z],[s*.814,.887,z],.016)}
 for(let j=0;j<4;j++){iron();bar([s*(.81+j*.032),.335,-.93],[s*(.81+j*.032),.335,.74],.006,5)}
 cherry();line([side(0,1),side(.52,1),side(1,1)],.057,8);line([side(.49,0),side(.49,1)],.046,7)
 loft([[side(1,1),[s*.622,1.56,-1.42],[s*.47,1.51,-1.456]], [side(1,.62),[s*.67,1.36,-1.545],[s*.59,1.36,-1.6]], [side(1,0),[s*.728,1.05,-1.683],[s*.61,1.05,-1.787]]])
 trim();line([side(.14,0),side(.14,1)],.012);line([[s*.702,1.036,.58],[s*.767,1.034,.328],[s*.79,1.035,-.4],[s*.774,1.03,-1.18],[s*.725,1.012,-1.706]],.014)
 line([[s*.628,1.524,.25],[s*.697,1.564,-.14],[s*.703,1.58,-.8],[s*.685,1.528,-1.33],[s*.703,1.18,-1.66]],.01)
 
 iron();line([[s*.29,1.025,.56],[s*.334,1.129,.508],[s*.467,1.215,.442]],.008);black();line([[s*.348,1.083,.526],[s*.55,1.301,.385]],.012)
 trim();line([[s*.695,1.061,.406],[s*.822,1.206,.461],[s*.884,1.206,.461]],.015);g.sphere([s*.884,1.21,.46],[.071,.07,.026],12)
 black();box(.782*s,.297,0,.306,.076,2.12,.033);trim();line([[s*.934,.305,-1.04],[s*.939,.305,.92]],.014)
 
 for(let f of [1,-1]){
 let rail=[[.799,.45,.276,.73],[.618,.733,.325,.876],[.55,.895,.289,.938],[.439,.965,.34,.961],[.387,.999,.551,.966],[.255,1.018,.706,.969],[.07,1.012,.789,.966],[-.122,.965,.78,.961],[-.285,.903,.689,.953],[-.408,.832,.51,.951],[-.456,.781,.356,.949],[-.547,.711,.302,.931],[-.776,.556,.29,.91],[-1.048,.351,.275,.886]]
 if(f<0)rail=[[.672,.71,.361,.839],...rail.slice(1,-1)]
 let arches=rail.map(([d,h,l,w])=>{if(f<0){h=l+(h-l)*.84;h=Math.max(h,.815-.54*d*d);if(d>.43)w=Math.max(w,.834)};let z=f*(1.43+d),a=(x,y)=>[s*x,y,z];return [a(.312,h-.195),a(.523,h-.055),a(.72,h),a(w-.061,h-.047),a(w,l+(h-l)*.41),a(w-.006,l),a(w-.062,l-.008)]})
 cherry();loft(arches);trim();line(arches.map(a=>a[5]),.009,5)
 
 cherry();for(let i of [0,1,2,10,11]){let a=arches[i][5],b=arches[i+1][5];g.quad(a,b,[s*.435,b[1],b[2]],[s*.435,a[1],a[2]])}
 
 let edge=arches[0]
 if(f<0){
  
  g.sphere([s*.666,.599,-2.049],[.215,.302,.202],28)
 }else for(let j=0;j<edge.length;j++)g.tri(edge[j],edge[(j+1)%edge.length],[s*.58,.346,edge[0][2]])
 black();g.parametric((u,v)=>{let a=u*PI;return [s*(.57+.323*v),.35+.486*sin(a),f*(1.43+.472*cos(a))]},24,2)
 
 let hub=[s*.782,.37,f*1.43];g.save();g.translate(...hub);g.rotate(0,0,-s*PI/2)
 finish('#222126',.69,0,1,'motorHide');g.lathe([[.201,-.07],[.298,-.095],[.349,-.07],[.36,-.041],[.36,.049],[.345,.077],[.287,.096],[.206,.083],[.201,-.07]],32)
 finish('#b5a681',.5,.1,1);g.lathe([[.255,.096],[.272,.098],[.28,.097]],32)
 finish('#665451',.43,.58,1,'motorSteel');g.lathe([[0,-.07],[.21,-.07],[.22,.084],[.206,.095],[.172,.065],[.136,.088],[0,.095]],28)
 finish('#c2bfaf',.25,.74,1,'motorSteel');g.lathe([[.128,.078],[.139,.104],[.124,.134],[.083,.147],[0,.151]],24)
 finish('#be9a54',.24,.59,1);g.lathe([[0,.151],[.041,.153],[.038,.158],[0,.161]],16)
 finish('#dbd5bd',.24,.67,1);g.lathe([[.2,.094],[.206,.104],[.217,.101],[.222,.089]],32)
 finish('#241d18',.58,.12,1);for(let i=0;i<10;i++){let a=i*T/10;bar([.165*cos(a),.065,.165*sin(a)],[.165*cos(a),.079,.165*sin(a)],.015,6)}
 g.restore()
 }
 
 cherry();g.sphere([s*.674,.84,2.026],[.192,.198,.208],20)
 trim();bar([s*.674,.84,2.155],[s*.674,.84,2.237],.181,32);ring([s*.674,.84,2.233],[0,0,1],.162,.02,32)
 finish('#d1d7ca',.175,.48,6);g.sphere([s*.674,.84,2.258],[.152,.152,.036],24)
 
 for(let i=0;i<11;i++){let x=.562-i*.009;iron();line([[s*x,.965,1.047+i*.046],[s*(x+.015),1.031,1.055+i*.046],[s*(x-.008),1.06,1.056+i*.046]],.008,4)}
 trim();bar([s*.68,.69,-2.108],[s*.68,.69,-2.258],.081,24);finish('#942127',.31,.3);g.sphere([s*.68,.69,-2.26],[.068,.068,.034],20)
 }
 cherry();box(0,.565,-2.174,1.14,.292,.094,.041)
 trim();line([[-.52,.695,-2.24],[0,.695,-2.259],[.52,.695,-2.24]],.011)
 
 for(let s of [-1,1]){
  trim();line([[0,1.094,-1.766],[.405*s,1.072,-1.766],[.49*s,1.025,-1.841],[.496*s,.929,-2.091],[.469*s,.768,-2.22],[.377*s,.739,-2.242],[0,.746,-2.249]],.011)
  iron();box(.316*s,1.078,-1.766,.069,.044,.111,.009);trim();bar([s*.27,1.097,-1.775],[s*.36,1.097,-1.775],.019);box(.314*s,.529,-2.258,.067,.097,.02,.008)
 }
 gold();ring([0,.837,-2.193],[0,0,1],.045,.01,18);bar([-.078,.792,-2.228],[.078,.792,-2.228],.013);iron();bar([0,.79,-2.137],[0,.79,-2.227],.021)
 iron();bar([.44,.228,-1.76],[.44,.21,-2.366],.056,12);black();bar([.44,.21,-2.365],[.44,.21,-2.369],.04,12)
 
 black();box(0,.774,2.194,.728,.703,.068,.032)
 for(let s of [-1,1]){
 trim();line([[0,.406,2.277],[s*.315,.422,2.249],[s*.363,.472,2.243],[s*.375,1.038,2.24],[s*.352,1.093,2.243],[s*.285,1.123,2.253],[0,1.15,2.27]],.034,9)
 for(let i=1;i<=14;i++){let x=s*i*.023,z=2.27-i*.002;line([[x,.441,z],[x+(s<0&&i==9?.026:0),.646,z],[x,1.119-i*.002,z]],.007,5)}
 }
 trim();line([[0,.397,2.281],[0,1.152,2.281],[0,1.162,1.28],[0,1.133,.545]],.016,7)
 gold();bar([0,1.145,2.137],[0,1.22,2.137],.027);ring([0,1.255,2.137],[0,0,1],.05,.009,16)
 for(let f of [1,-1]){
 let pts=[[-.911,.367,1.986],[-.943,.371,2.121],[-.871,.394,2.235],[-.534,.409,2.293],[.257,.41,2.305],[.55,.412,2.296],[.87,.399,2.228],[.928,.391,2.123],[.911,.387,1.994]].map(([x,y,z],i)=>[x,y-(f>0&&i<3?.21-i*.047:0),z*f]);
 trim();line(pts,.058,14)
 for(let s of [-1,1]){iron();bar([s*.51,.369,f*2.02],[s*.51,.39,f*2.293],.037);trim();box(s*.521,.392,f*2.313,.083,.264,.082,.032)}
 black();box(0,.546,2.314*f,.504,.146,.026)
 
 finish('#dfd5b3');for(let [x,y,w,h] of [[-17,0,1,9],[-11,0,1,9],[-14,0,6,1],[-3,4,6,1],[0,0,1,9],[6,0,1,9],[12,2,1,5],[15,0,6,1],[18,0,1,9]])box(f*x*.011,.546+y*.011,f*2.332,w*.011,h*.011,.008,0)
 }
 
 for(let z of [-.45,-1.259]){hide();box(0,.563,z+.214,1.34,.235,.506,.1);box(0,.814,z,1.38,.657,.193,.092);for(let i=-5;i<=5;i++)box(i*.11,.879,z+.079,.108,.49,.086,.04)}
 hide();box(0,.949,.399,1.378,.232,.246,.065)
 for(let i=-2;i<=2;i++){trim();bar([.116*i-.193,.962,.254],[.116*i-.193,.962,.286],.054,14);black();bar([.116*i-.193,.962,.26],[.116*i-.193,.962,.29],.047,12);gold();line([[.116*i-.193,.962,.29],[.116*i-.21,.991,.29]],.003)}
 let hub=[-.365,1.016,.079];iron();bar([-.365,.773,.372],hub,.03);black();ring(hub,[0,.52,-.86],.198,.015,28);trim();for(let i=0;i<3;i++){let a=i*T/3-.5;bar(hub,[-.365+.197*cos(a),1.016+.169*sin(a),.079+.102*sin(a)],.008)}gold();g.sphere(hub,.041,10)
 })}

;$run.rule=2;$module("wreckbody.js",$m,{"game":true});
