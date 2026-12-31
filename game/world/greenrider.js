import{module as $module,time}from"../../spawn/core/world.mjs";import{mainCamera}from"../../spawn/draw/gpu.mjs";import{run as $run}from"../../spawn/core/run.mjs";import*as $m from"./greenrider.js";$run.rule=3;import {build,material} from "./mesh/mesh.js"
import {sound} from "./sound/sound.js"
import {tunes} from "./fairmusic.js"
export {attributes} from "./mesh/mesh.js"
export const schema='bool',bounds=[3,6,4]
export const surfaces={hide:'cdn/texture-leather.png.pbr.json',wool:'cdn/texture-fabric.png.pbr.json'}
export const shader=material(surfaces,{},0,{recolor:['hide','wool'],vertex:`
 var p=v.at;let tick=camera.time*13.8;
 p.y+=.023*(.64+cos(tick*2.));
 let wind=smoothstep(.36,1.12,p.z);p.x+=wind*.1*sin(tick*.37+p.z*4.);p.y+=wind*.052*sin(tick*.53+p.x*9.);
 c.at=toWorld(p,k);`})
export function mesh(m){build(m,g=>{
 const coat='#252433',wine='#721929',gold='#c39859',boot='#211c22',face='#ba9880',hair='#30222a'
 const dye=(c,s=null)=>g.surface(s,.39).color(c).roughness(c==gold?.32:.63).metalness(c==gold?.78:0).emissive(null)
 const ball=(p,r,n=12)=>g.sphere(p,r,n),line=(p,r,n=9)=>g.tube(p,r,n)
 g.smooth()
 
 function cape(u,v){let a=(u-.5)*2;return [a*(.31+.23*v),2.27-.76*v-.32*v*v-.17*a*a+.039*Math.sin(33*u)*v+.045*v**5*Math.cos(61*u),.04+1.14*v-.29*a*a+.052*Math.cos(32*u)]}
 dye(wine,'wool');g.parametric(cape,49,14)
 for(let u of [0,1])line(Array.from({length:18},(_,i)=>cape(u,i/17)),.017)
 dye(coat,'wool');ball([0,1.65,0],[.232,.175,.213]);line([[0,1.66,0],[0,1.86,-.03],[0,2.13,-.086],[0,2.24,-.09]],[.213,.18,.246,.161],22)
 ball([0,2.206,-.071],[.344,.121,.198],20)
 dye(boot,'hide');g.cylinder([0,1.796,-.02],[0,1.9,-.03],.209,.212,28)
 dye(gold);g.box([-.066,1.801,-.254],[.066,1.889,-.23],.01);dye(boot);g.box([-.049,1.817,-.259],[.049,1.874,-.24],.005)
 for(let s of [-1,1]){
 dye(coat,'wool');line([[s*.112,1.64,0],[s*.26,1.5,-.143],[s*.342,1.296,-.28]],[.139,.121,.093],14)
 dye(boot,'hide');line([[s*.342,1.31,-.28],[s*.383,1.172,-.22],[s*.35,.881,-.126]],[.106,.089,.067],14);ball([s*.35,.874,-.186],[.08,.072,.164]);g.cylinder([s*.377,1.16,-.228],[s*.358,1.26,-.255],.114,.122,15)
 dye(gold);g.torus([s*.35,.891,-.246],[0,0,1],.105,.012,16);line([[s*.216,1.54,.05],[s*.393,1.26,-.088],[s*.35,.99,-.246]],.012)
 dye(wine,'wool');line([[s*.2,2.243,-.158],[s*.155,2.15,-.258],[s*.067,1.913,-.206]],[.06,.052,.018]);
 dye(gold);for(let i=0;i<4;i++)ball([s*(.065+.012*i),1.955+i*.071,-.252-i*.018],.017,8)
 ball([s*.304,2.23,-.066],[.138,.064,.158]);for(let j=0;j<13;j++){let a=j*.243;line([[s*(.3+.131*Math.sin(a)),2.218,-.07+.144*Math.cos(a)],[s*(.306+.143*Math.sin(a)),2.122+.017*Math.cos(j*4),-.07+.16*Math.cos(a)]],.011,5)}
 const grip=s>0?[.602,2.242,-.36]:[-.115,1.995,-.513], elbow=s>0?[.47,1.974,-.113]:[-.381,1.89,-.18];
 dye(coat,'wool');line([[s*.292,2.216,-.06],elbow,grip],[.118,.096,.066],16);ball(elbow,.097)
 let cuff=f=>grip.map((c,i)=>c+(elbow[i]-c)*f)
 dye(wine,'wool');g.cylinder(cuff(.16),cuff(.48),.078,.1,15);dye(gold);g.cylinder(cuff(.46),cuff(.51),.105,.104,15)
 dye(boot,'hide');ball(grip,[.079,.082,.073]);for(let j=0;j<4;j++)ball([grip[0]+.032*j-.048,grip[1]-.008,grip[2]-.051],[.019,.051,.026],9)
 line([[-.115,1.99,-.51],[s*.218,1.763,-.85],[s*.15,1.604,-1.42]],.013)
 }
 dye(wine,'wool');g.cylinder([0,2.239,-.09],[0,2.43,-.09],.167,.145,24);dye(gold);g.torus([0,2.43,-.09],[0,1,0],.145,.014,24)
 dye('#28b454').emissive('#47ff87',3);ball([0,2.435,-.09],[.135,.042,.135])
 
 g.save();g.translate(.613,1.969,-.366);g.rotate(.09,-.24,.12);g.scale(1.23,1.23,1.23)
 dye(hair,'hide');ball([0,.019,.033],[.138,.167,.131],22);line([[0,.09,.007],[0,.213,.005],[-.012,.309,.029]],[.094,.042,.024]);
 dye(face);ball([0,.005,-.026],[.122,.152,.12],24);ball([0,-.064,-.06],[.096,.093,.086],18);ball([0,-.123,-.102],[.056,.036,.046]);
 line([[0,.04,-.13],[0,-.026,-.179],[0,-.041,-.16]],[.013,.025,.02]);
 for(let s of [-1,1]){
 dye(face);ball([s*.122,-.018,-.008],[.024,.044,.025]);ball([s*.068,-.024,-.112],[.043,.031,.025]);
 dye('#49313a');ball([s*.05,.013,-.136],[.039,.024,.014]);dye('#99ffbc').emissive('#47ff93',2.6);ball([s*.05,.011,-.149],[.021,.008,.006]);
 dye(hair);line([[s*.012,.025,-.149],[s*.057,.048,-.14],[s*.097,.041,-.103]],[.012,.014,.006]);
 line([[s*.005,-.059,-.154],[s*.045,-.069,-.148],[s*.077,-.095,-.108]],[.01,.014,.003]);
 for(let j=0;j<8;j++){let z=j*.021-.08;line([[s*.017,.156,z*.7],[s*.121,.09,z],[s*.137,-.012,z],[s*(.102+.012*Math.sin(j)),-.117-j*.014,z+.037]],[.028,.032,.022,.005])}
 }
 dye('#451f24');ball([0,-.087,-.146],[.043,.014,.009]);dye(hair);line([[0,-.115,-.138],[0,-.163,-.14],[0,-.2,-.121]],[.031,.026,.004]);g.restore()
})}
let hoof,call=-10
export function step(t,dt=$run.dt){const $r=$run.rule,$t=$run.thing;try{
 
 const u=time.now*.72,c=Math.cos(u),s=Math.sin(u)
 t.at=[1,38.6+5.55*c,.06,30+1.38*s];t.rotation.y=Math.atan2(5.55*s,-1.38*c)
 $run.rule=2;if(mainCamera?.at&&Math.hypot(mainCamera.at.x-t.at.x,mainCamera.at.z-t.at.z)<22){
 if(!hoof?.playing)hoof=sound(tunes.gallop,t,{loop:true,gain:.37,rate:.81})
 if(c<-.91&&time.now>call+14){sound(tunes.horse,t,{gain:.32,rate:.71});call=time.now}
 }else if(hoof){hoof.stop(.22);hoof=null};$run.rule=$r;
}finally{$run.rule=$r;$run.thing=$t}}

;$run.rule=2;$module("greenrider.js",$m,{"step":"each","game":true});
