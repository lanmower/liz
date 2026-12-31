import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./undercar.js";$run.rule=3;import {build,material} from "./mesh/mesh.js"
export {attributes} from "./mesh/mesh.js"
export const schema='bool',local=true,bounds=6
export const surfaces={axleIron:'cdn/texture-iron.png.pbr.json'}
const registration=new OffscreenCanvas(320,80), ink=registration.getContext('2d')
ink.fillStyle='#221f19';ink.fillRect(0,0,320,80);ink.strokeStyle='#cdc2a3';ink.lineWidth=2;ink.strokeRect(5,5,310,70)
ink.textAlign='center';ink.font='bold 60px sans-serif';ink.fillStyle='#f0e7cd';ink.fillText('BVG 713',160,60,265)
for(let i=1;i<98;i++){ink.fillStyle='rgba(55,40,23,.22)';ink.fillRect(i*139%320,80-(i*47%21),1+i%3,21)}
export const textures={bellTag:{source:registration}}
export const shader=material(surfaces,textures,0,{recolor:['axleIron'],fragment:`
 let on=relayGlow();let p=c.local;
 let shoulder=smoothstep(.18,.38,-p.y);
 let wet=bellNoise(p.xz*21.+p.y*13.);
 let drip=bellNoise(p.xz*vec2f(78.,9.));
 let dir=reflect(normalize(c.at-camera.at),s.normal);
 let chime=pow(max(0.,dot(dir,normalize(vec3f(-.35,.64,.67)))),12.);
 let strut=smoothstep(.52,.69,-p.y)*(1.-smoothstep(.59,.72,abs(p.x)));
 s.roughness=clamp(s.roughness+shoulder*(.13*wet-.11*drip),.16,.88);
 s.color*=1.-shoulder*(.21*wet+.12*drip);
 let enamelTag=smoothstep(2.04,2.048,p.z)*(1.-smoothstep(.262,.297,abs(p.x)));
 s.emissive*=mix(.12+.88*on,1.,enamelTag);
 s.emissive+=enamelTag*s.color*vec3f(.49,.396,.263)*(.41+.59*smoothstep(-.05,.068,p.y));
 s.emissive+=vec3f(.075,.116,.156)*(.15+.85*s.metalness)*(chime+.055*strut+.14*strut*wet+.16*smoothstep(.71,.88,abs(dir.y)))*(1.-s.roughness);
`})
export function mesh(m){build(m,g=>{
 const box=(x,y,z,w,h,d,r=.02)=>g.box([x-w/2,y-h/2,z-d/2],[x+w/2,y+h/2,z+d/2],r)
 const metal=(c='#4c4845',shine=.49)=>g.surface('axleIron',.58).color(c).roughness(shine).metalness(.68).emissive('#000',0),iron=()=>metal('#262527'),rubber=()=>g.surface(null).color('#171719').metalness(0).roughness(.77),tube=(a,b,w,n=10)=>g.cylinder(a,b,w,w,n)
 const {cos,sin,PI}=Math
 
 iron();box(0,-.398,0,1.439,.245,3.73,.07);box(0,-.128,-1.466,1.455,.54,.91,.068);box(0,-.135,1.705,1.45,.56,.612,.049)
 metal('#1d2b30');box(0,-.08,-1.819,1.791,.515,.249,.046);box(0,-.08,1.867,1.8,.56,.307,.049)
 for(let side of [-1,1]){
  metal('#363538');box(.332*side,-.539,.01,.39,.049,1.98,.02)
  for(let j=0;j<4;j++)box(side*(.21+.079*j),-.564,.024,.045,.027,1.76,.009)
  metal('#837464');for(let j=0;j<2;j++)g.tube([[side*(.39+j*.025),-.535,-1.4],[side*(.455+j*.023),-.589,-.638],[side*(.455+j*.023),-.593,.91],[.37*side,-.557,1.39]],.007,6)
 }
 for(let z of [-.84,.67]){iron();box(0,-.578,z,1.38,.049,.095,.012)}
 iron();box(0,-.549,-1.344,1.437,.115,.191,.039);box(0,-.57,-1.38,.423,.192,.438,.056)
 metal('#776556');box(0,-.658,-1.34,.383,.064,.415,.026)
 for(let k=-3;k<=3;k++)box(k*.047,-.693,-1.343,.017,.021,.354,.006)
 metal('#625c55');box(0,-.602,-.857,.294,.187,.52,.061)
 for(let j=0;j<7;j++)box(0,-.695,-1.061+j*.065,.23,.025,.018,.004)
 tube([0,-.635,-.688],[0,-.635,1.258],.042,16)
 for(const z of [-.568,.409,1.092]){iron();tube([0,-.635,z-.045],[0,-.635,z+.045],.062,12);metal('#928573');tube([0,-.635,z-.01],[0,-.635,z+.009],.068,12)}
 iron();tube([-.859,-.518,1.29],[.859,-.518,1.29],.055);g.sphere([0,-.542,1.29],[.185,.17,.174],16)
 metal();tube([0,-.658,1.29],[0,-.704,1.29],.125,16)
 for(let k=0;k<8;k++)tube([.094*cos(k*.785),-.7,1.29+.094*sin(k*.785)],[.094*cos(k*.785),-.715,1.29+.094*sin(k*.785)],.013,6)
 iron();box(0,-.523,1.692,.872,.153,.418,.06);for(let x of [-.286,.286]){metal('#726963');box(x,-.593,1.692,.037,.031,.409,.009)}
 for(let i of [-1,1]){
  iron();box(i*.573,-.55,0,.121,.121,3.58);box(.78*i,-.418,0,.199,.166,1.84,.043)
  for(let k=-5;k<=5;k++){metal('#786253');tube([i*.573,-.61,k*.311],[i*.573,-.623,k*.311],.022,6)}
  metal('#203039',.25);box(.911*i,-.316,0,.075,.213,1.73,.032)
  for(let z of [-1.28,1.29]){
   const x=i*.869,hub=[x,-.43,z],axis=[1,0,0]
   if(z>0){ 
    for(let j=0;j<3;j++){let a=.502-.082*j;metal(j%2?'#564838':'#352f2a');g.tube(Array.from({length:9},(_,k)=>[i*.514,-.59-.014*j+.081*((k-4)/4)**2,z+a*(k-4)/4]),[[-.034,-.007],[.034,-.007],[.034,.007],[-.034,.007]])}
    metal();box(i*.514,-.62,z,.107,.043,.151,.009)
    for(let end of [-1,1]){tube([i*.493,-.51,z+.496*end],[i*.597,-.51,z+.496*end],.034);tube([i*.514,-.517,z+.058*end],[i*.514,-.652,z+.058*end],.009,6)}
   }else{
    metal('#302e2c');for(let s of [-1,1])tube([i*.484,-.578,z+s*.253],[i*.82,-.47,z],.034)
    metal('#655342');tube([i*.38,-.61,z+.172],[i*.846,-.467,z+.099],.019);tube([i*.689,-.487,z],[i*.882,-.445,z],.056)
   }
   
   rubber();g.save().translate(...hub).rotate(0,0,-PI/2).lathe([[.185,-.089],[.268,-.109],[.326,-.101],[.344,-.078],[.344,.078],[.326,.101],[.268,.109],[.185,.089],[.185,-.089]],44);g.restore()
   for(let k=0;k<42;k++)for(let s of [-1,1]){g.save().translate(...hub).rotate((k+s*.17)*PI/21,0,0).translate(s*.046,.344,0).rotate(0,s*.27,0);box(0,0,0,.087,.013,.035,0);g.restore()}
   for(let r of [.222,.235,.294])g.torus([x+i*.107,-.43,z],axis,r,.004,40)
   
   const dishProfile=[[.005,-.085],[.186,-.085],[.196,.093],[.195,.114],[.187,.12],[.18,.115],[.176,.075],[.158,.068],[.127,.09],[.111,.113],[.073,.123],[.02,.12],[.005,.111]]
   metal('#808583',.32);g.save().translate(...hub).rotate(0,0,-i*PI/2).lathe(dishProfile,36);g.restore()
   for(let k=0;k<12;k++){
    let a=k*PI/6;rubber();g.save().translate(x+i*.079,-.43+.147*cos(a),z+.147*sin(a)).rotate(a,0,0).sphere([0,0,0],[.012,.016,.026],8);g.restore()
   }
   metal('#b5b8b4',.21);g.torus([x+.119*i,-.43,z],axis,.187,.006,36);g.torus([x+.117*i,-.43,z],axis,.112,.004,32)
   g.sphere([x+.116*i,-.43,z],[.044,.071,.071],18)
   for(let k=0;k<5;k++){let a=k*PI*.4,y=-.43+.092*cos(a),Z=z+.092*sin(a);iron();tube([x+i*.107,y,Z],[x+i*.122,y,Z],.02,10);metal('#b5ab94',.29);tube([x+i*.121,y,Z],[x+i*.14,y,Z],.014,6)}
  }
  
  const arc=[[-.945,-.211,1.802*i],[-.93,-.211,1.973*i],[-.81,-.211,2.026*i],[0,-.207,2.045*i],[.814,-.209,2.026*i],[.932,-.21,1.961*i],[.935,-.211,1.829*i]]
  metal('#a6a19a',.23);g.tube(arc,[[-.034,-.053],[.034,-.053],[.05,-.035],[.05,.035],[.034,.053],[-.034,.053],[-.05,.035],[-.05,-.035]],8,false,[0,1,0]);rubber();g.tube(arc.map(([x,y,z])=>[x*1.043,y,z+.039*i]),.021,8)
  metal('#9b9483',.23);box(.626*i,.041,2.023,.509,.161,.036,.015);rubber();box(.626*i,.041,2.04,.489,.145,.018,.008)
  
  for(let j=0;j<3;j++){
   const X=i*(.466+.16*j);metal(j===2?'#c65519':j?'#990c08':'#5e0807',.23);g.emissive(j===2?'#ff620c':'#ff0c02',j===2?2.28:.82);box(X,.042,2.059,.153,.124,.035,.011)
   for(let k=-3;k<=3;k++)box(X+k*.02,.042,2.077,.006,.11,.007,.002)
  }
  metal('#151717');box(i*.615,.012,-1.933,.553,.273,.072,.034)
  for(let X of [.491,.74]){
   const x=X*i;metal('#aca592',.24);tube([x,.012,-1.948],[x,.012,-1.982],.117,24);g.torus([x,.012,-1.99],[0,0,1],.106,.009,24);g.color('#878d84').sphere([x,.012,-1.981],[.101,.101,.029],16)
   for(let j=-4;j<=4;j++){let v=j*.02,r=Math.sqrt(.0095-v*v);g.tube([[x+v,.012-r,-1.99],[x+v,.012,-2.012+v*v],[x+v,.012+r,-1.99]],.002,5)}
  }
  metal('#af3b13',.21);g.emissive('#ff4d09',2.2);box(i*.709,-.127,-1.967,.232,.045,.03,.008)
 }
 iron();box(0,.016,-1.944,.712,.289,.062,.016);metal('#827967');for(let j=-9;j<=9;j++)box(j*.035,.012,-1.979,.009,.237,.024,.003)
 for(let y of [-.12,.146])box(0,y,-1.99,.71,.015,.02,.004)
 metal('#b8af96');g.torus([0,.021,-2.004],[0,0,1],.053,.007,18);box(0,.021,-2.009,.157,.013,.015,.004)
 
 rubber();box(0,.007,2.025,.594,.17,.022,.01)
 metal('#838176',.29);box(0,.008,2.041,.546,.135,.013,.005)
 g.surface(null).color('#fff').roughness(.4).metalness(.16).texture('bellTag')
 g.quad([-.263,.071,2.049,0,0],[.263,.071,2.049,1,0],[.263,-.055,2.049,1,1],[-.263,-.055,2.049,0,1]);g.texture(null)
 for(let side of [-1,1]){
  const tagLamp=side*.165;metal('#807662',.34);box(tagLamp,.095,2.043,.087,.027,.055,.007);g.emissive('#ffd493',.65);box(tagLamp,.081,2.057,.061,.008,.021,.003)
  metal('#8a8572');tube([side*.248,.008,2.047],[side*.248,.008,2.056],.006,8)
 }
 metal('#958772');tube([0,.119,2.008],[0,.119,2.04],.023,12);rubber();box(0,.119,2.042,.004,.021,.004,.001)
 
 metal('#736457');g.tube([[-.265,-.568,-1.377],[-.27,-.642,-.53],[-.257,-.638,.22],[.244,-.675,.798],[.348,-.655,1.23],[.473,-.547,1.724],[.48,-.503,2.077]],.039,12)
 box(-.263,-.647,-.179,.185,.139,.608,.058);box(.309,-.649,1.095,.219,.14,.43,.046)
 for(let [X,z] of [[-.263,-.368],[-.263,.011],[.309,.958],[.309,1.23]]){metal('#837669');box(X,-.649,z,X<0?.193:.228,.153,.026,.012)}
 rubber();tube([.48,-.503,2.068],[.48,-.503,2.082],.035);metal('#94897b');g.torus([.48,-.503,2.082],[0,0,1],.037,.005,14)
})}

;$run.rule=2;$module("undercar.js",$m,{"game":true});
