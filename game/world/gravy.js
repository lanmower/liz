import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./gravy.js";$run.rule=3;
import {build,material} from "./mesh/mesh.js"
export {attributes} from "./mesh/mesh.js"
export const schema={phase:'f32',run:'f32',jaw:'f32',lunge:'f32',tilt:'f32'},local=true
export const bounds=5
export const surfaces={motley:'cdn/texture-canvas.png.pbr.json',gravyBoot:'cdn/texture-leather.png.pbr.json',cloche:'cdn/texture-iron.png.pbr.json',crackle:'cdn/texture-stone.png.pbr.json'}
export const shader=`
fn dinnerPitch(a:f32)->mat3x3f {let c=cos(a);let s=sin(a);return mat3x3f(vec3f(1.,0.,0.),vec3f(0.,c,s),vec3f(0.,-s,c));}
fn dinnerCant(a:f32)->mat3x3f {let c=cos(a);let s=sin(a);return mat3x3f(vec3f(c,s,0.),vec3f(-s,c,0.),vec3f(0.,0.,1.));}
`+material(surfaces,{},0,{recolor:Object.keys(surfaces),fragment:`
 let fray=bellNoise(c.local.xy*36.+c.local.z*8.);let worn=bellNoise(c.local.xz*9.+c.local.y*11.);s.color*=.46+.21*fray+.15*worn;s.color*=mix(vec3f(.34,.25,.16),vec3f(1.),smoothstep(.06,.48,c.local.y));`,vertex:`
 var p=v.at;var n=v.normal.xyz;let group=i32(round(v.color.a*16.));c.color.a=1.;
 let phase=gravy_phase(k);let speed=gravy_run(k);let jump=gravy_lunge(k);let swing=sin(phase)*speed;
 let gait=abs(cos(phase))*speed;let bob=gait*.089-speed*.053+.013*sin(camera.time*4.4);
 let lean=gravy_tilt(k)+.059*swing;let chest=dinnerCant(lean)*dinnerPitch(-.105*speed-.36*jump);
 if(group>=5){
  let dir=select(-1.,1.,group>=7);let root=vec3f(.196*dir,.995,0.);let knee=vec3f(dir*.206,.568,-.054);
  if(group==6 || group==8){let lower=dinnerPitch(.13+.93*speed*max(0.,-dir*cos(phase)));p=lower*(p-knee)+knee;n=lower*n;}
  let upper=dinnerPitch(.72*dir*swing-.13*speed);p=upper*(p-root)+root;n=upper*n;
 }else{
  if(group==3 || group==4){let dir=select(-1.,1.,group==4);let pin=vec3f(dir*.356,1.647,0.);let arm=dinnerPitch(select(.11*swing,.93*swing,group==4)+jump*.64);p=arm*(p-pin)+pin;n=arm*n;}
  if(group==1 || group==2){if(group==2){let hinge=vec3f(0.,1.977,-.123);let jaw=dinnerPitch(-gravy_jaw(k)*.49);p=jaw*(p-hinge)+hinge;n=jaw*n;}
   let head=dinnerCant(-lean*1.42+.125*cos(camera.time*3.3))*dinnerPitch(.105*speed+.31*jump);let pin=vec3f(0.,1.791,-.075);p=head*(p-pin)+pin;n=head*n;}
  let hip=vec3f(0.,.998,0.);p=chest*(p-hip)+hip;n=chest*n;
 }
 p.y+=bob;c.at=toWorld(p,k);c.normal=worldNormal(n,k);
`})
export function mesh(m){build(m,g=>{
 let seed=721,r=()=>(seed=seed*16807%2147483647)/2147483647;const {sin,cos,PI}=Math,sides=[-1,1],fine=g.lod<=1
 const part=i=>g.opacity(i/16),cloth=c=>g.surface('motley',.32).roughness(.7).metalness(0).color(c),leather=c=>g.surface('gravyBoot',.34).roughness(.32).metalness(0).color(c),metal=(c='#b2854d')=>g.surface('cloche',.24).color(c).roughness(.27).metalness(.76),paint=c=>g.surface('crackle',.36).color(c).metalness(0).roughness(.46),plain=c=>g.surface(null).color(c).metalness(0).roughness(.53)
 const dark='#191521',jade='#185257',aqua='#489387',bone='#f5dfb4',hair='#5a2862',plum='#65203d',bronze='#ce9652'
 function o(x,y,z,a,b=a,c=a,N=14){g.sphere([x,y,z],[a,b,c],N)}
 function collar(x,y,z,rad,h){g.parametric((u,v)=>{let q=u*2*PI,R=rad*(.37+.63*v);return [x+sin(q)*R,y+v*(.04*sin(22*q)-h),z+cos(q)*R*.86]},fine?96:48,3)}
 part(0);cloth(jade);g.save().scale(1,1,.843).lathe([[.03,.784],[.412,.76],[.441,.897],[.432,1.078],[.39,1.24],[.338,1.39],[.396,1.591],[.328,1.71],[.137,1.787]],26);g.restore()
 for(let s of sides){cloth('#143638');g.tube([[s*.23,1.13,.17],[s*.256,.85,.272],[s*.287,.464,.383],[s*.344,.392,.428]],[.156,.128,.086,.015],9);cloth(aqua);g.tube([[s*.301,1.681,-.138],[s*.251,1.552,-.237],[s*.144,1.419,-.27],[s*.062,1.24,-.317]],[.069,.098,.063,.008],8)
  metal();for(let i=0;i<4;i++)o(s*.12,1.361-.15*i,-.272-.027*i,.029,.029,.017,8)
  cloth(plum);o(s*.108,1.665,-.325,.121,.079,.055);metal();o(s*.364,1.651,0,.152,.093,.174)
 }
 metal();o(0,1.664,-.38,.058);cloth('#dec697');collar(0,1.836,-.052,.416,.118);cloth(bone);collar(0,1.84,-.062,.368,.065)
 
 part(1);paint(bone);o(0,2.117,-.127,.269,.329,.236,30);plain('#1c0f1b');o(0,1.978,-.292,.207,.129,.109,19)
 for(let s of sides){paint('#d39784');o(.183*s,2.077,-.248,.097,.086,.059);plain('#0c0912');o(.111*s,2.183,-.353,.096,.105,.052,18);g.tube([[s*.048,2.236,-.349],[s*.133,2.314,-.314],[s*.163,2.373,-.247]],[.013,.03,.003],7)
  g.tube([[s*.127,2.136,-.35],[s*.151,2.078,-.317],[s*.148,2.035,-.304]],[.033,.012,.002],7);plain('#15121c');o(.104*s,2.18,-.392,.062,.057,.031)
  g.save().color('#ffd8a4').emissive('#ffa72b',3.4);o(.092*s,2.18,-.426,.019,.022,.011,10);g.restore();plain('#1e0c12');o(.09*s,2.18,-.436,.009,.016,.004,7)
  paint('#6f1930');g.tube([[0,2.035,-.399],[s*.112,2.041,-.371],[s*.186,2.062,-.324],[s*.237,2.112,-.285]],[.018,.019,.015,.003],8)
  for(let i=0;i<5;i++){if(i===2&&s<0)metal();else paint('#ded0aa');let x=.019+.037*i; o(s*x,2.011+i*.005,-.395+x*x*2.02,.0185,.031+r()*.014,.019,8)}
  cloth(hair);o(s*.27,2.238,-.031,.167,.19,.163);for(let j=0;j<(fine?32:14);j++){let a=j*2.4,d=r()*.166;g.color(.276+r()*.139,.088,302+r()*30);o(s*(.305+cos(a)*d),2.215+sin(a)*d,-.048-.105*r(),.046+.056*r(),.068,.082,7)}
 }
 leather('#de7329');o(0,2.103,-.431,.077,.065,.09);metal();g.torus([0,2.107,-.369],[0,0,1],.073,.009,15)
 part(2);paint('#d2c097');o(0,1.911,-.226,.19,.093,.13);paint(plum);o(0,1.928,-.318,.189,.05,.071);for(let i=-4;i<=4;i++){paint(bone);o(i*.037,1.964,-.38+i*i*.003,.016,.028,.02,7)}
 part(1);g.save().translate(.093,2.39,-.096).rotate(-.06,0,-.29);cloth('#27232d');g.lathe([[0,0],[.207,0],[.212,.031],[.155,.038],[.025,.414]],18);for(let j=0;j<4;j++){metal();g.cylinder([0,.048+j*.082,0],[0,.083+j*.082,0],.155-j*.029,.143-j*.029,18)}cloth('#a94c46');o(0,.421,0,.069);g.restore()
 for(let s of sides){
  part(s<0?5:7);cloth(dark);g.tube([[s*.19,1.012,0],[s*.19,.806,.006],[s*.206,.567,-.054]],[.171,.184,.121],12);cloth(aqua);g.tube([[s*.347,.996,0],[s*.369,.81,.006],[s*.323,.567,-.054]],.017,6)
  part(s<0?6:8);cloth(dark);g.tube([[s*.206,.563,-.054],[s*.202,.419,-.018],[s*.204,.186,.004]],[.129,.115,.092],12);for(let j=0;j<3;j++){metal();g.torus([s*.204,.244+.043*j,.001],[0,1,0],.103,.011,12)}
  leather('#33192a');o(s*.218,.134,-.084,.152,.133,.244);leather('#5d2735');o(s*.249,.136,-.272,.154,.128,.183);leather('#151418');o(s*.23,.061,-.139,.171,.052,.325);metal();o(s*.236,.229,-.161,.073,.023,.039)
  part(s<0?3:4);cloth(jade);let elbow=[s*.504,1.297,.051],hand=s<0?[-.617,1.47,-.437]:[.465,.993,-.167];g.tube([[s*.346,1.643,0],[s*.459,1.506,.029],elbow,hand],[.119,.132,.09,.073],13);cloth('#dfc590');o(...hand,.117,.083,.09);leather('#24202a');let x=hand[0],y=hand[1]-.052,z=hand[2]-.082;o(x,y,z,.097,.077,.093);for(let j=0;j<4;j++){let u=x-.059+j*.04;g.tube([[u,y,z],[u,y-.068,z-.07],[u,y-.052,z-.143]],[.024,.022,.014],6)}
 }
 part(3);g.save().translate(-.616,1.509,-.547);metal('#b9aea4');g.lathe([[0,-.047],[.193,-.05],[.349,-.021],[.386,.019],[.362,.034],[.306,.016],[0,.009]],28);metal();g.torus([0,.028,0],[0,1,0],.37,.012,27);cloth('#cc8035');g.lathe([[.14,.011],[.229,.037],[.24,.096],[.21,.127],[.09,.154],[0,.15]],21);for(let i=0;i<20;i++)o(.224*cos(i*.314),.106,.224*sin(i*.314),.034,.024,.034,7);plain('#67231e');for(let j=-1;j<=1;j++)o(j*.061,.149,0,.012,.006,.056,8);g.restore()
})}

;$run.rule=2;$module("gravy.js",$m,{"game":true});
