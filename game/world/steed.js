import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./steed.js";$run.rule=3;import {build,material} from "./mesh/mesh.js"
export {attributes} from "./mesh/mesh.js"
export const schema={coat:'u8',speed:'f32',phase:'f32'}
export const bounds=[2,5,5]
export const shader=material({}, {},0,{vertex:`
let id=round(v.color.a*16.); c.color.a=1.;
var p=v.at; var n=v.normal.xyz;
let run=smoothstep(0.,9.,steed_speed(k));
let beat=camera.time*13.8+steed_phase(k);
let breath=sin(camera.time*2.3+steed_phase(k));
let side=sign(p.x);
let bob=.043*run*(.64+cos(beat*2.));
if(id==2. || id==3. || id==6. || id==7.){
 let fore=id==2. || id==6.;let f=select(-1.,1.,fore);
 let a=beat+side*.45+select(3.12,0.,fore);
 let bend=run*max(0.,cos(a));
 let upper=.53*run*sin(a)+f*.49*bend;
 let lower=-f*1.22*bend;
 let knee=select(vec2f(.52,.73),vec2f(.49,-.53),fore);
 let hip=select(vec2f(1.15,.51),vec2f(1.15,-.48),fore);
 let l=lower*(1.-smoothstep(.44,.59,p.y));
 let u=upper*(1.-smoothstep(.9,1.34,p.y));
 let r=mat2x2f(cos(l),sin(l),-sin(l),cos(l));let b=mat2x2f(cos(u),sin(u),-sin(u),cos(u));
 p=vec3f(p.x,b*(r*(p.yz-knee)+knee-hip)+hip);n=vec3f(n.x,b*r*n.yz);
}else if(id==4.){
 let w=1.-smoothstep(.18,1.39,p.y);
 p.x+=w*.13*sin(camera.time*3.+steed_phase(k)+p.y*2.);
 p.z+=w*run*.6;p.y+=w*run*(.37+.08*sin(beat));
}else{
 let head=1.-smoothstep(-1.13,-.55,p.z);
 p.y+=head*(.024*breath+.065*run*sin(beat));p.x+=head*.025*breath;
 p.x*=1.+.012*breath*(1.-head);
}
p.y+=bob;
c.at=toWorld(p,k);c.normal=worldNormal(n,k);
if(id<=3.){
 let coat=steed_coat(k); var shade=vec3f(.32,.083,.036);
 if(coat==1.){shade=vec3f(.064,.043,.041);}
 if(coat==2.){shade=vec3f(.64,.54,.45);}
 if(coat==3.){shade=vec3f(.56,.28,.095);}
 if(coat==4.){shade=vec3f(.118,.044,.021);}
 let q=v.at;let d=sin(8.*q.z+sin(q.y*9.))+cos(q.y*8.+q.x*6.)+.18*sin(24.*q.z+q.y*27.);
 var white=select(0.,smoothstep(-.16,.08,d),coat==1.||coat==4.);
 if(q.z< -1.23){white=1.-smoothstep(.02,.055,abs(q.x)+.013*d);}
 if(q.y<.38+.12*d && coat!=4.){white=1.;}
 shade*=.33+.67*smoothstep(.43,1.11,q.y);
 shade=mix(shade,vec3f(.8,.735,.62),white);
 c.color=vec4f(shade*(.53+.47*smoothstep(.02,.61,q.y)),1.);
}
`,fragment:`
let grain=fract(52.982*fract(dot(c.local.xyz,vec3f(55.32,34.83,15.82))));
let horseUV=c.local.zy+c.local.x*vec2f(.35,.43);
let tear=sin(dot(horseUV,vec2f(73.,43.))+sin(horseUV.y*56.))+sin(horseUV.x*129.-horseUV.y*14.)*.63+grain;
let mud=(1.-smoothstep(.095,.59,c.local.y+.13*tear))*.86;
let corrosion=smoothstep(.35,1.64,tear)*s.metalness;
let blanket=(1.-smoothstep(.27,.34,abs(c.local.z)))*smoothstep(.72,.92,c.local.y);
let rot=blanket*smoothstep(.21,1.67,tear+.51*sin(horseUV.y*27.));
s.color*=.82+.24*grain-.53*rot;
s.color=mix(s.color,vec3f(.076,.031,.013),max(mud,corrosion));
s.metalness*=1.-corrosion;s.roughness+=.064*grain+.22*max(corrosion,rot);
s.emissive+=s.color*.022;
`})
export function mesh(m){const lod=m.lod||1;build(m,g=>{
const close=lod<=2,mid=lod<=5,N=close?20:mid?16:10
const paint=(c,id=8,r=.43,metal=0)=>g.color(c).opacity(id/16).metalness(metal).roughness(r)
const hide=(id=1)=>paint('#fff',id,.36),brass=()=>paint('#e9ac50',8,.24,.82),strap=()=>paint('#371c17',8,.34)

function form(x,rows,vertical=false,n=N){
 const rings=rows.map(([a,b,r,h])=>Array.from({length:n},(_,i)=>{const u=i*Math.PI*2/n,X=x+r*Math.sin(u),Y=b+h*Math.cos(u);return vertical?[X,a,Y]:[X,Y,a]}))
 for(let j=1;j<rings.length;j++)for(let i=0;i<n;i++){const k=(i+1)%n;g.quad(rings[j-1][i],rings[j][i],rings[j][k],rings[j-1][k])}
 for(const r of [rings[0],rings[rings.length-1]])for(let i=2;i<n;i++)g.tri(r[0],r[i-1],r[i])
}
g.smooth(.52);hide()
form(0,[[-.84,1.25,.09,.1],[-.78,1.2,.215,.235],[-.65,1.18,.29,.32],[-.49,1.19,.327,.37],[-.34,1.16,.333,.36],[-.14,1.118,.349,.342],[.09,1.115,.355,.334],[.31,1.15,.318,.338],[.52,1.19,.334,.355],[.67,1.2,.319,.326],[.8,1.21,.263,.248],[.9,1.22,.16,.15],[.928,1.22,.05,.08]])
form(0,[[1.06,-.58,.15,.15],[1.26,-.62,.26,.238],[1.46,-.646,.239,.295],[1.6,-.764,.19,.246],[1.77,-.888,.147,.193],[1.93,-1.016,.117,.168],[2.02,-1.095,.103,.125],[2.064,-1.146,.06,.059]],true)

form(0,[[1.45,-1.48,.071,.069],[1.49,-1.494,.098,.102],[1.56,-1.47,.108,.128],[1.68,-1.383,.103,.132],[1.77,-1.273,.13,.18],[1.865,-1.217,.156,.194],[1.96,-1.196,.14,.151],[2.045,-1.165,.113,.111],[2.08,-1.157,.052,.067]],true)
paint('#241718');g.sphere([0,1.489,-1.518],[.104,.06,.101],N)
paint('#221716',4);form(0,[[1.414,.79,.058,.069],[1.32,.924,.095,.122],[1.08,1.02,.1,.106],[.77,1.077,.116,.095],[.48,1.096,.087,.073],[.23,1.12,.042,.047]],true,10)
for(let i=0;i<(close?25:mid?10:3);i++){
 const u=i*2.4,x=Math.sin(u)*.084,z=Math.cos(u)*.087
 paint(i%3?'#1d1011':'#402721',4);g.tube([[x*.44,1.394,.82],[x,1.26,.976+z],[x,.92,1.05+z],[x*1.21,.683,1.09+z],[x,.38,1.11+z],[x*1.21,.15+.11*Math.sin(u),1.15+z]],[.012,.027,.028,.023,.018,.002],5)
}
for(let i=0;i<(close?34:14);i++){
 const a=i/(close?34:14),y=2.069-.57*a,z=-1.11+.84*a,x=(i%5-2)*.015
 paint(i%4?'#231615':'#4c2b20');g.tube([[x,y-.055,z-.065],[x,y+.037,z-.02],[x+.067,y+.017,z+.023],[x+.113,y-.083,z+.044],[x+.16,y-.19+.071*Math.sin(i*12.14),z+.014]],[.026,.043,.04,.032,.001],6)
}
for(const s of [-1,1]){
 const x=.177*s
 hide(2);form(x,[[1.396,-.535,.06,.065],[1.235,-.522,.136,.212],[1.066,-.518,.144,.222],[.93,-.48,.128,.183],[.825,-.478,.091,.132],[.7,-.512,.076,.094],[.563,-.53,.051,.057],[.493,-.532,.06,.068],[.424,-.534,.045,.05],[.25,-.523,.038,.046],[.188,-.515,.057,.057],[.109,-.558,.048,.054],[.074,-.569,.065,.06]],true,N-2)
 hide(3);form(x,[[1.462,.525,.07,.121],[1.317,.547,.144,.259],[1.149,.565,.166,.302],[.95,.537,.147,.28],[.81,.532,.127,.205],[.686,.592,.086,.152],[.523,.726,.062,.076],[.457,.702,.051,.06],[.224,.638,.039,.045],[.174,.627,.054,.06],[.081,.57,.052,.059]],true,N-2)
 for(const z of [-.58,.56]){paint('#322a25',z<0?6:7);form(x,[[.002,z-.014,.081,.106],[.025,z-.014,.083,.108],[.096,z+.01,.072,.075],[.124,z+.013,.046,.053]],true,10)}
 hide();g.save();g.translate(.082*s,2.02,-1.153);g.rotate(.21,0,-s*.29);form(0,[[0,0,.041,.038],[.096,0,.049,.043],[.172,0,.031,.03],[.209,0,.004,.006]],true,9);paint('#472522');g.sphere([0,.122,-.026],[.029,.078,.019],8);g.restore()
 if(true){hide();g.sphere([.135*s,1.898,-1.287],[.038,.052,.063],12);paint('#110909',8,.08);g.sphere([.153*s,1.894,-1.309],[.028,.028,.039],12);g.emissive('#fff6de',.95);g.sphere([s*.177,1.903,-1.326],.005,6);g.emissive(null);paint('#211417');g.sphere([s*.083,1.566,-1.551],[.029,.044,.035],10);paint('#090505');g.sphere([s*.093,1.574,-1.566],[.02,.03,.023],10)}
 strap();g.tube([[.097*s,2.035,-1.171],[.165*s,1.878,-1.208],[.135*s,1.772,-1.322],[.111*s,1.598,-1.447]],.017,6)
 brass();g.torus([.117*s,1.599,-1.445],[1,0,0],.043,.008,12);g.sphere([.169*s,1.877,-1.208],.023,8)
 strap();g.tube([[.12*s,1.58,-1.44],[.227*s,1.23,-1.02],[.279*s,1.245,-.69],[.213*s,1.527,-.295]],.011,5)
}
strap();g.torus([0,1.652,-1.404],[0,1,.66],.117,.012,16);g.torus([0,1.984,-1.19],[0,1,.36],.135,.013,16)

function blanket(z,w,r,a){g.parametric((u,v)=>{const angle=(u-.5)*a;return [r*Math.sin(angle),1.135+r*Math.cos(angle),z+w*(v-.5)]},N,4)}
paint('#581c20');blanket(.019,.665,.378,4.09);paint('#ac803d');blanket(.322,.019,.382,4.09);blanket(-.284,.019,.382,4.09)
if(mid)for(let i=0;i<21;i++)for(let side of [-1,1]){
 const z=i*.031-.289,f=Math.sin(i*37+side);paint(i%3?'#4b1715':'#946637');g.tube([[side*.344,1.011,z],[side*.338,.957,z+.005],[side*(.327+f*.014),.902+.048*f,z-.017]],[.015,.011,.002],4)
}
strap();blanket(-.173,.083,.385,6.28);blanket(-.024,.427,.39,3.1)
paint('#4b231a');form(0,[[-.258,1.482,.116,.081],[-.16,1.486,.164,.065],[.01,1.485,.202,.055],[.155,1.492,.197,.075],[.244,1.518,.161,.095],[.269,1.53,.107,.056]])
for(let s of [-1,1]){strap();g.tube([[.257*s,1.392,-.12],[.391*s,1.192,-.121],[.37*s,.887,-.117]],.022,6);brass();g.torus([.37*s,.83,-.117],[1,0,0],.072,.011,12);g.sphere([.392*s,1.192,-.121],.026,6)}
})}

;$run.rule=2;$module("steed.js",$m,{"game":true});
