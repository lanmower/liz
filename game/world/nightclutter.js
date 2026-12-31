import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./nightclutter.js";$run.rule=3;
import {build} from "./mesh/mesh.js"
import {kitOf,cream,edge,trim,gold,claret,lead} from "./bellart.js"
export {attributes} from "./mesh/mesh.js"
export {surfaces,textures,coat as shader} from "./bellart.js"
export const schema='u8'
export const pointerEvents='none'
export function mesh(m,lod,t){build(m,g=>{
 const {S,L,B,r}=kitOf(g), brass=()=>S('bi',.24,.3,.64),cloth=()=>S('bv',.44,.77),pi=Math.PI
 const fine=lod<=1, n=fine?16:10, ink='#211e22',chalk='#d7c7a5',teal='#395358'
 
 
 function turn(c,profile,count=n,stretch=1){
  g.color(c)
  const a=2*pi/count,k=3/(2+Math.cos(a))
  const cage=profile.map(([radius,y,z=0,fold=0])=>Array.from({length:count},(_,i)=>{
   const d=k*radius*(1+fold*(i%2?1:-1));return [Math.sin(i*a)*d,y,z+stretch*Math.cos(i*a)*d]
  }))
  const rings=cage.map(row=>row.map((p,i)=>p.map((v,j)=>(4*v+row[(i+count-1)%count][j]+row[(i+1)%count][j])/6)))
  for(let j=1;j<rings.length;j++)for(let i=0;i<count;i++){
   let h=(i+1)%count,b=rings[j-1],d=rings[j]
   if(!profile[j-1][0])g.tri(b[i],d[h],d[i]);else if(!profile[j][0])g.tri(b[i],b[h],d[h]);else g.quad(b[i],b[h],d[h],d[i])
  }
 }
 function band(y,h,w,c=gold){turn(c,[[w-.005,y],[w,y],[w,y+h],[w-.005,y+h]])}
 function bottle(x,y,z,h,c){L(x,y,z,0,()=>{
  g.scale(h,h,h);S('bs',.26,.19,.21)
  turn(c,[[.165,0],[.18,.04],[.18,.62],[.16,.68],[.082,.74],[.075,.78],[.075,.88],[.095,.89],[.095,.963],[.056,.968],[.052,.82],[0,.82]],fine?12:8)
  S('bp',.21,.8);turn(cream,[[.181,.18],[.181,.52]],fine?12:8)
  S('bo',.13,.83);turn(trim,[[.056,.92],[.068,1.035],[0,1.035]],8)
  if(fine)for(let j=0;j<4;j++)B(0,.42-.049*j,.182,j===0?.16:.107,.019,.007,j?edge:claret)
 })}
 function boot(x,z,a){L(x,0,z,a,()=>{
  S('bw',.41,.3);turn(ink,[[.065,0,.062],[.073,.014,.062],[.073,.033,.062]],n,2.13)
  turn('#58382a',[[.072,.032,.063],[.067,.071,.064],[.046,.092,.06],[0,.097,.06]],n,2.13)
  turn('#412e26',[[.074,.041],[.065,.105],[.061,.144],[.071,.173],[.066,.185],[.074,.22],[.081,.328],[.074,.332],[.068,.268]],n,1.16)
  turn(ink,[[.069,.268],[0,.268]],n,1.16);brass()
  for(let i=0;i<4;i++)B(.034,.202+i*.029,.08,.015,.012,.009,gold)
 })}
 if(t.nightclutter===1){
  
  L(-.19,0,0,.21,()=>{
   S('bs',.6,.29);turn(teal,[[.167,0],[.173,.026],[.153,.06],[.14,.38],[.161,.468],[.17,.51],[.146,.51],[.132,.42],[0,.415]])
   brass();band(.025,.014,.174);band(.486,.025,.174);band(.438,.009,.16)
   for(let s of [-1,1])L(s*.056,.415,0,s*1.1,()=>{
    g.rotate(.043*s,0,-s*.13);cloth();turn(s<0?claret:ink,[[.038,0],[.064,.224,0,.37],[.05,.274,0,.26],[.091,.463,0,.5],[0,.46]],16)
    brass();band(.265,.029,.056);turn(gold,[[.013,.456],[.013,.526]],8)
    S('bw',.31,.31);g.color(trim).tube(Array.from({length:11},(_,i)=>[.054*(Math.cos(i*pi*.112)-1),.523+.056*Math.sin(i*pi*.112),0]),.016,7)
   })
  });boot(.088,.03,-.16);boot(.301,-.042,.32)
  S('bs',.37,.12);for(let i=0;i<9;i++)L(.07+r()*.33,.002,.272+r()*.14,r(),()=>turn('#463734',[[.009+r()*.015,0],[0,.002]],7,1.35))
 }else if(t.nightclutter===2){
  
  for(let i=0;i<4;i++)L(0,i*.069,0,[.03,-.124,.06,-.06][i],()=>{
   S('bp',.23,.83);B(0,.034,0,.414,.055,.301,cream)
   cloth();let c=[teal,claret,edge,'#615039'][i];for(let y of [.005,.064])B(0,y,0,.445,.01,.318,c)
   B(0,.034,.151,.445,.066,.025,c,.008);brass();for(let x of [-.19,-.17,.17,.19])B(x,.034,.164,.008,.059,.005,gold)
   if(i===3){g.save().texture('ivyBell').color('#ccb68a').quad([-.21,.07,-.148,0,0],[.21,.07,-.148,1,0],[.21,.07,.148,1,1],[-.21,.07,.148,0,1]);g.restore()}
  })
  L(-.046,.277,0,.25,()=>{cloth();turn('#30282a',[[.091,0],[.145,.007],[.159,.023],[.151,.025],[.101,.012],[.094,.022],[.092,.094],[.107,.208],[.103,.218],[0,.218]],n,1.13)
  turn('#743235',[[.096,.026],[.095,.079]],n,1.13);B(.044,.052,.094,.061,.036,.027,claret,.008)})
 }else if(t.nightclutter===3){
  
  S('bo',.52,.67);B(0,.022,0,.586,.044,.345,trim,.006)
  for(let s of [-1,1]){B(s*.279,.146,0,.028,.248,.34,trim,.005)
   for(let y of [.08,.174])B(0,y,s*.171,.586,.078,.015,'#82573c',.004)
   for(let a of [-1,1])for(let y of [.08,.174])B(.279*a,y,.181,.012,.012,.006,lead)
  }
  for(let j=0;j<2;j++)for(let i=0;i<4;i++)if(i!==2||!j)bottle((i-1.5)*.13,.044,(j-.5)*.144,.243+.115*r(),[teal,'#354737','#733418'][(i+j)%3]);bottle(.366,0,.042,.251,teal)
 }else{
  
  S('bi',.51,.44,.45);turn('#80786c',[[.158,0],[.17,.026],[.218,.293],[.219,.324],[.208,.324],[.2,.249],[.175,.149]])
  brass();band(.302,.019,.225);band(.04,.012,.177)
  S('bs',.28,.13,.28);turn('#46372b',[[.199,.224],[0,.224]])
  cloth();const rails=[[.09,.227],[.15,.279],[.206,.338],[.224,.335],[.244,.19],[.215,.066]]
  g.color('#b69f86').parametric((u,v)=>{let [z,y]=rails[Math.round(v*5)],w=Math.sin(21*u+v)*.015;return [(u-.55)*.242+.04*v,y+w*(1-v)+.015*Math.sin(7*u)*v,z+w*v-.035*(2*u-1)**2]},16,5)
  bottle(-.29,0,0,.322,'#355247');S('bp',.1,.71);B(.229,.027,.177,.109,.054,.077,cream,.018)
 }
})}

;$run.rule=2;$module("nightclutter.js",$m,{"game":true});
