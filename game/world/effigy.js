import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./effigy.js";$run.rule=3;import {textures} from "./castcloth.js"
export {textures}
import {material,build} from "./mesh/mesh.js"
import {surfaces,palette,ink,brass} from "./stillart.js"
export {surfaces}
export {attributes} from "./mesh/mesh.js"
export const schema={phase:'f32',frost:'f32',rise:'f32',arc:'f32',jolt:'f32',crank:'f32',reach:'f32'},local=true


const hinge=`
fn castX(a:f32)->mat3x3f{let s=sin(a);let c=cos(a);return mat3x3f(vec3f(1.,0.,0.),vec3f(0.,c,s),vec3f(0.,-s,c));}
fn castY(a:f32)->mat3x3f{let s=sin(a);let c=cos(a);return mat3x3f(vec3f(c,0.,-s),vec3f(0.,1.,0.),vec3f(s,0.,c));}
fn castZ(a:f32)->mat3x3f{let s=sin(a);let c=cos(a);return mat3x3f(vec3f(c,s,0.),vec3f(-s,c,0.),vec3f(0.,0.,1.));}
`
export const shader=hinge+material(surfaces,textures,0,{...palette,vertex:`
let id=i32(round(v.color.a*16.)); c.color.a=1.;
var p=v.at;var n=v.normal.xyz;
let phase=effigy_phase(k);let r=effigy_rise(k);let strike=effigy_jolt(k);let reach=effigy_reach(k);
let sub=fract(phase);let foot=select(1.,-1.,i32(floor(phase))%2==1);
let stride=foot*(2.*sub-1.);let sway=stride*r;
let swing=sin(3.14159265*sub);let lift=swing*swing*r;
let lurch=(.125+.14*lift+.056*strike)*r+.17*reach;
let f=select(-1.,1.,p.x>0.);
if(id>=3 && id<=5){
 let hip=vec3f(f*.111,1.,0.);let knee=vec3f(f*.148,.574,.065+f*.055);let ankle=vec3f(f*.151,.117,-.065+f*.063);
 let bend=select(0.,.79*lift,foot==f);
 let thigh=-.376*f*sway-.68*bend+.025*reach;
 if(id==5){let shoe=castX(-thigh-.63*bend);p=shoe*(p-ankle)+ankle;n=shoe*n;}
 if(id>=4){let shin=castX(bend);p=shin*(p-knee)+knee;n=shin*n;}
 let leg=castX(thigh);p=leg*(p-hip)+hip;n=leg*n;
}else{
 if(id==2){
 let neck=vec3f(0.,1.692,0.);let snap=select(-1.,1.,phase>=2. && phase<4.);
 let skull=castY(effigy_crank(k)+.17*sway)*castX(-lurch-.11*r-.14*strike)*castZ((.29+.39*snap)*r+.095*sway);
 p=skull*(p-neck)+neck;n=skull*n;
 }
 if(id>=6 && id<=8){
 let shoulder=vec3f(f*.222,1.528,0.);let elbow=vec3f(f*.39,1.33+f*.178,.263);let wrist=vec3f(f*.29,1.28+f*.295,.646);
 if(id==8){let claw=castZ(f*(.58*lift+.29*strike))*castX(.34*sway);p=claw*(p-wrist)+wrist;n=claw*n;}
 if(id>=7){let fore=castX(.37*sway*f-.18*r+.09*strike)*castY(-f*.17*r);p=fore*(p-elbow)+elbow;n=fore*n;}
 let arm=castZ(f*(.24*r+.24*lift))*castX(.57*sway*f-.18*r-.24*reach+.09*strike);
 p=arm*(p-shoulder)+shoulder;n=arm*n;
 }
 let waist=vec3f(0.,1.,0.);let drape=select(1.,smoothstep(1.,1.37,p.y),id==1);let spine=castX(lurch*drape)*castY(-.24*sway*drape)*castZ((-.12*sway+.09*foot*lift)*drape);
 if(id==1){p.z+=max(p.z,0.)*(1.-drape)*.24*abs(sway);}
 p=spine*(p-waist)+waist;n=spine*n;
}
p+=vec3f(.041*sway,-.059*sway*sway-.018*strike,.022*lift);
c.at=toWorld(p,k);c.normal=worldNormal(n,k);
c.emissive+=effigy_frost(k)*vec3f(.016,.036,.039)*smoothstep(.15,.95,c.color.r);`})

export function mesh(m){build(m,g=>{
 const pi=Math.PI, tau=2*pi,{sin,cos}=Math
 const iron='#443229',hide='#5e3524',bone='#d9cab1',dirt='#544237',suture='#261e1a'
 const solid=(c,mt=0)=>g.surface(null).texture(null).metalness(mt).roughness(mt?.43:.79).color(c)
 const tex=(name='castIvory',col='#fff')=>solid(col).texture(name).roughness(name==='castIvory'?.49:.9)
 const mix=(a,b,v)=>a.map((x,i)=>x+(b[i]-x)*v)
 
 function form(rows,n=32,deform=null){
   const last=rows.length-1
   const at=(u,v)=>{let i=Math.min(last-1,Math.floor(v*last)),[y,w,d,z,x]=mix(rows[i],rows[i+1],v*last-i),a=tau*(u-.5)
    let p=[(x||0)+w*sin(a),y,(z||0)+d*cos(a)];if(deform)deform(p,a,v);return [...p,u,1-v]}
   g.parametric(at,n,last)
 }
 function hub(p,size){solid('#362821').sphere(p,size,14);for(let s of [-1,1]){let q=[p[0]+s*size*.87,p[1],p[2]];solid('#806147',.65).cylinder(p,q,.51*size,.47*size,12);solid('#352821',.55).cylinder(q,[q[0]+s*.009,q[1],q[2]],size*.24,size*.23,6)}}
 function shell(a,b,r,R,c='#fff'){tex('castIvory',c);g.tube([.034,.07,.18,.28,.54,.81,.935,.97].map(t=>mix(a,b,t)),[r*.69,r*.91,r,1.01*r,.56*r+.44*R,R*.99,R,R*.7],18)}
 function band(a,b,t,width,r,c,metal=0){solid(c,metal).cylinder(mix(a,b,t),mix(a,b,t+width),r,r*.984,18)}
 
 g.opacity(1/16);solid(dirt).sphere([0,1.04,0],[.211,.144,.15],18)
 let folds=(p,a,v)=>{let hem=1-v,fold=.014*sin(11*a+2*v)+.009*cos(18*a-v)+.009*sin(6*a+6*v);p[0]+=sin(a)*fold;p[2]+=cos(a)*fold+Math.max(0,cos(a))*.086*hem*hem;p[1]+=hem**4*(.049*sin(a+.44)+.012*sin(7*a)+.006*cos(22*a)+.093*Math.max(0,cos(a-1.2))**74)}
 let shirt=[[.843,.296,.238,.014,0],[.855,.298,.24,.014,0],[.904,.288,.239,.013,0],[.989,.279,.23,.008,.002],[1.104,.249,.201,.011,.006],[1.168,.235,.19,.008,.01],[1.208,.24,.192,.009,.01],[1.254,.231,.184,.013,.011],[1.37,.254,.195,.009,.01],[1.461,.285,.196,.003,.005],[1.542,.295,.171,-.014,0],[1.594,.258,.152,-.015,0],[1.635,.173,.122,-.006,0],[1.652,.088,.086,0,0]]
 tex('castSmock','#d2c8b6');form(shirt,80,folds)
 solid('#88715a');form([[.844,.298,.24,.014],[.853,.301,.243,.014]],80,(p,a,v)=>folds(p,a,0))
 for(let i=0;i<31;i++){let a=i*2.399,p=[.295*sin(a),.848,.014+.24*cos(a)+Math.max(0,cos(a))*.086];folds(p,a,0);let [x,y,z]=p;solid(i%3?bone:hide).tube([p,[x-.006,y-.013,z],[x+.001,y-.019-.029*sin(i)**2,z-.008]],.0016,4)}
 
 let seam=shirt.map(([y,w,d,z],i)=>[.018+.025*sin(i*.25),y,z+d+.011]);solid('#a79371').tube(seam,.009,7)
 for(let i of [4,7,9,11]){let [x,y,z]=seam[i];solid('#483322').sphere([x,y,z+.009],[.013,.013,.007],10);solid('#9b8861',.53).sphere([x,y,z+.014],.006,8)}
 g.save().translate(-.128,1.46,.184).rotate(.12,-.38,.14);solid('#493d30').box([-.054,-.046,-.003],[.054,.046,.001],.002);solid('#c5aa78').box([-.05,-.042,.001],[.05,.042,.004],.002);solid('#792d1f').box([-.009,-.029,.004],[.009,.029,.006]).box([-.029,-.009,.004],[.029,.009,.006]);g.restore()
 solid('#413329').cylinder([0,1.613,0],[0,1.766,0],.081,.068,18)
 tex('castGauze');form([[1.618,.144,.136],[1.646,.118,.11],[1.657,.115,.107],[1.683,.096,.092]],36,(p,a,v)=>p[1]+=.017*sin(a+.46))
 
 g.opacity(2/16);g.save().translate(0,1.692,0).rotate(.27,-.07,-.31)
 const mask=[[.008,.041,.056,.029],[.028,.083,.097,.044],[.063,.111,.129,.033],[.119,.139,.153,.014],[.177,.151,.168,.001],[.243,.152,.171,-.008],[.294,.142,.157,-.011],[.337,.118,.132,-.017],[.366,.077,.097,-.019],[.385,.035,.051,-.019],[.389,.001,.001,-.019]]
 solid('#1d1714').sphere([0,.185,.002],[.132,.17,.145],28)
 const edge=(v,s)=>.1+.15*sin(5*v)+.05*sin(37*v)+s*(.035+.145*Math.exp(-((v-.37)**2)/.013))
 function face(u,v){let i=Math.min(9,Math.floor(v*10)),[y,w,d,z]=mix(mask[i],mask[i+1],v*10-i),a=edge(v,1)*(1-u)+(tau+edge(v,-1))*u
 return [w*sin(a),y,z+d*cos(a),u+.5,1-v]}
 tex();g.parametric(face,56,40)
 solid('#211b16');g.parametric((u,v)=>{let a=face(0,v),b=face(1,v);return mix(a,b,u).slice(0,3)},3,40)
 for(let s of [-1,1]){
 let lip=[];for(let i=0;i<32;i++)lip.push(face(s===1?0:1,i/34).slice(0,3));solid('#795841').tube(lip,.0027,5)
 solid('#533d31',.56).cylinder([s*.133,.159,0],[s*.159,.159,0],.031,.024,14)
 solid('#a18458',.67).cylinder([s*.159,.159,0],[s*.166,.159,0],.013,.013,6)
 }
 for(let i of [1,2,3,6,7,8]){let v=i*.065+.05,a=face(.021,v).slice(0,3),b=face(.982,v+.024).slice(0,3),c=mix(a,b,.5);c[2]+=.011;solid(suture).sphere(a,.007,8).sphere(b,.007,8);solid('#775139',.58).tube([a,c,b],.0036,6)}
 
 for(let i=0;i<4;i++){
 let y=.171+i*.039,w=[.159,.162,.157,.145][i],d=w+.017
 tex('castGauze',i===0?'#cfc1ab':'#fff');form([[y,w,d,-.007],[y+.004,w+.002,d+.002,-.007],[y+.023,w+.003,d+.004,-.007],[y+.051,w-(i===3?.028:.002),d-(i===3?.029:.003),-.007]],48,(p,a,v)=>{p[1]+=.029*sin(a+i*.88)+.005*cos(a*4);p[0]+=.003*sin(6*a)*v})
 }
 tex('castGauze','#d0b89a');g.parametric((u,v)=>[-.139-.042*sin(v*pi*.7)+.027*sin(v*7)-.018*u,.256-.29*v+.02*sin(14*u)*v**7,.012+.072*u+.037*sin(v*6),u,v],14,16)
 for(let i=0;i<7;i++){let z=.001+i*.011;solid('#a38361').tube([[-.16,-.017,z],[-.177,-.034,z],[-.159,-.068+.018*sin(4*i),z+.013]],.0014,4)}
 g.restore()
 for(let f of [-1,1]){
 const hip=[f*.111,1,0],knee=[f*.148,.574,.065+f*.055],ankle=[f*.151,.117,-.065+f*.063]
 g.opacity(3/16);hub(hip,.079);shell(hip,knee,.094,.077);band(hip,knee,.73,.11,.091,hide);band(hip,knee,.85,.042,.087,iron,.6)
 g.opacity(4/16);hub(knee,.077)
 if(f<0){shell(knee,ankle,.084,.046);for(let i=0;i<3;i++)band(knee,ankle,.62+i*.066,.06,.064-i*.003,i===1?'#b59d79':'#af9470')}
 else {solid(hide).surface('stOak',.27).cylinder(knee,ankle,.056,.033,14);for(let k of [-1,1]){let a=knee.slice(),b=ankle.slice();a[0]+=.055*k;b[0]+=.038*k;solid('#635244',.7).cylinder(a,b,.011,.009,8)}for(let t of [.18,.7,.82])band(knee,ankle,t,.097,t<.2?.066:.052,iron,.48)}
 g.opacity(5/16);hub(ankle,.051);g.save().translate(...ankle).rotate(0,.14*f,0);tex();g.sphere([0,-.038,.035],[.074,.062,.113],16).sphere([0,-.061,.118],[.084,.04,.089],16)
 for(let i=0;i<5;i++)g.sphere([(i-2)*.031*f,-.074,.194-.01*i],[.021-i*.0014,.021,.047-.003*i],10);g.restore()
 let shoulder=[f*.222,1.528,0],elbow=[f*.39,1.33+f*.178,.263],wrist=[f*.29,1.28+f*.295,.646]
 g.opacity(6/16);hub(shoulder,.092);shell(shoulder,elbow,.088,.062)
 tex('castSmock','#d2c8b6');g.tube([-.26,-.17,.04,.27,.53,.594,.643].map(t=>mix(shoulder,elbow,t)),[.072,.111,.129,.126,.11,.117,.113],24)
 band(shoulder,elbow,.627,.025,.115,'#90816b')
 g.opacity(7/16);hub(elbow,.067);shell(elbow,wrist,.077,.043)
 band(elbow,wrist,.14,.04,.08,'#7a5838',.42);band(elbow,wrist,.77,.133,.058,hide);band(elbow,wrist,.8,.027,.06,iron,.64)
 g.opacity(8/16);hub(wrist,.044);g.save().translate(...wrist).rotate(-.25*f,.09*f,.71*f)
 tex();g.sphere([0,0,.067],[.075,.038,.099],18)
 function digit(a,b,c,d,r){tex();g.tube([a,mix(a,b,.5),b],[r*1.1,r,.87*r],9);solid(dirt).sphere(b,.89*r,8);tex();g.tube([b,mix(b,c,.33),c],[.76*r,.88*r,.74*r],9);solid(hide).sphere(c,.72*r,8);tex();g.tube([c,mix(c,d,.5),d],[.7*r,.72*r,.45*r],9).sphere(d,.47*r,8)}
 for(let j=0;j<4;j++){let x=(j-1.5)*f,z=[.215,.237,.224,.197][j];digit([x*.033,.001,.112],[x*.05,.017,z],[x*.06,-.016,z+.063],[x*.059,-.064-j*.004,z+.086],.019-j*.0012)}
 digit([-.05*f,-.009,.054],[-.093*f,-.044,.084],[-.114*f,-.07,.139],[-.097*f,-.087,.165],.024);g.restore()
 }
})}

;$run.rule=2;$module("effigy.js",$m,{"game":true});
