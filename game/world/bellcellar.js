import{destroy,havingAt as $havingAt,module as $module,spawnAt as $spawnAt,time}from"../../spawn/core/world.mjs";import{me}from"../../spawn/net/players.mjs";import{pointer}from"../../spawn/device/device.mjs";import{run as $run,site as $site}from"../../spawn/core/run.mjs";import*as $m from"./bellcellar.js";$run.rule=3;const $s0=$site("bellcellar.js",137,0),$s1=$site("bellcellar.js",141,1),$s2=$site("bellcellar.js",142,2),$s3=$site("bellcellar.js",143,3);import {reportHeat} from "./underlight.js"
import {slate,slateFinish} from "./cellarSlate.js"
import {material as scenePaint} from "./relief.js"
import {shade} from "./bellforge.js"
import {build} from "./stoneBudget.js"
import {kitOf,wood,edge,trim,gold,claret,ash,lead,cream} from "./bellart.js"
export {attributes} from "./mesh/mesh.js"
import {surfaces,textures} from "./bellart.js"
import {material} from "./mesh/mesh.js"
export {surfaces,textures}
export const cellarFinish=`
 if(s.emissive.r>.01 && abs(c.at.x)<.71 && c.at.z<42.7){
  let q=c.at;let b=bankedCoals.x;let uvCoal=vec2f(q.x*13.,q.y*7.);
  let fireNoise=bellNoise(uvCoal-vec2f(0.,camera.time*2.4))*.51+bellNoise(uvCoal*2.7-vec2f(0.,camera.time*4.))*.23;
  let tongues=smoothstep(.18,.62,fireNoise+.21-(q.y+2.54)*1.2);
  s.emissive=vec3f(1.,.102,.009)*.068+vec3f(1.85,.19+.28*tongues,.022)*(.22+1.9*tongues)*b;
 }
 if(c.at.y> -3.981 && c.at.y< -3.960){${slateFinish}}else{
 let f=c.local;let a=vec2f(f.x+f.z,f.y);let d=bellNoise(a*vec2f(4.,1.6))*.57+bellNoise(a*vec2f(18.,2.7))*.28+bellNoise(a*57.)*.15;
 let world=c.at;
 let vertical=1.-abs(c.normal.y);
 let low=(1.-smoothstep(-3.97,-2.63,world.y))*(.67+.44*bellNoise(world.xz*3.));
 let trail=bellNoise(vec2f((world.x+world.z)*2.2,world.y*.44));
 let w=smoothstep(.39,.83,d*.7+trail*.23+.21*low);
 let bond=vertical*smoothstep(.3,.65,s.roughness)*(1.-smoothstep(.04,.25,s.metalness));
 s.color*=mix(vec3f(1.),vec3f(.24,.27,.22),w*(.43+.56*bond));
 s.roughness=clamp(s.roughness+(.49-d)*.18-.13*low*w,.2,.95);
 if(world.z<43.47 && abs(world.x)<1.44){
  let soot=smoothstep(-2.52,-1.55,world.y)*smoothstep(.21,.74,d)*smoothstep(41.15,42.1,world.z);
  s.color*=1.-.47*soot;
  s.roughness=mix(s.roughness,.87,soot*.74);
 }
 if(f.y< -3.93){let wet=smoothstep(.34,.61,bellNoise(f.xz*1.2)*.8+bellNoise(f.xz*12.)*.2);s.roughness=.58-.43*wet;s.color*=.94-.35*wet;}}
 `
export const shader=scenePaint(surfaces,textures,0,{recolor:Object.keys(surfaces),wear:.29,fragment:cellarFinish})
export const schema='bool'
export function mesh(m){build(m,g=>{
 const {B,L,R,S,frame,pic,line,r}=kitOf(g),sides=[1,-1]
 L(0,-3.98,0,0,()=>{
 S('bb',1.48);let brick='#737e88',mould='#575747';B(0,1.9,-1,19,3.96,.29,brick);B(0,3.8,-8.51,19,.24,15.05,lead)
 for(let s of sides){
  
  if(s===1){
   B(9.43,1.84,-13.85,.27,3.83,4.3,brick);B(9.43,1.84,-5.3,.27,3.83,8.6,brick)
   B(9.43,2.96,-10.65,.27,1.59,2.1,brick)
  }else B(s*9.43,1.84,-8.5,.27,3.83,15,brick)
  B(5.73*s,1.84,-16,7.55,3.83,.27,brick)
 }
 for(let t of sides){for(let i=0;i<15;i++){let y=.119+i*.235,c=['#747e86','#717b83','#67717b'][i%3];if(t===1&&i<10){B(9.287,y,-13.85,.035,.231,4.3,c,.004);B(9.287,y,-5.3,.035,.231,8.6,c,.004)}else B(t*9.287,y,-8.5,.035,.231,15,c,.004);B(t*5.73,y,-15.86,7.55,.231,.035,c,.004);B(t*4.75,y,-1.158,9.5,.231,.035,c,.004)}}
 
 for(let x of [-6.1,0,6.1]){S('bb',1.42);g.color(brick).parametric((u,v)=>[x+3.09*Math.cos(u*Math.PI),2.14+1.46*Math.sin(u*Math.PI),-1-15*v],26,8);S('bs',1.35);for(let z of [-4,-8.5,-13]){for(let i=0;i<17;i++){let a=i*Math.PI/17,b=(i+1)*Math.PI/17;line(x+3.03*Math.cos(a),2.11+1.33*Math.sin(a),x+3.03*Math.cos(b),2.11+1.33*Math.sin(b),z,.192,.53,i===8?ash:mould,.01)}}}
 for(let x of [-3,3])for(let z of [-4,-8.5,-13]){for(let j=0;j<6;j++)B(x,.192+j*.367,z,.71,.366,.71,r()>.5?ash:'#605751',.013);B(x,.42,z,.78,.085,.78,mould,.014);for(let y of [.21,1.87,2.13])B(x,y,z,.92,.24,.92,mould,.018)}
 
 slate(g,-9.5,9.5,-16,-1,22,.96,703)
 for(let i=0;i<285;i++)r() 
 for(let s of sides){S('bi',.62,.44,.6);R([s*2.11,2.57,-1.2],[s*2.11,2.57,-15.89],lead,.081);for(let z=-2;z> -16;z-=2)R([s*2.11,2.57,z],[s*2.11,2.57,z-.14],gold,.107)
 for(let z of [-3,-5])L(8.41*s,0,z,-s*Math.PI/2,()=>{S('bo',1.13);for(let y of [.46,1.24])for(let x of [-.41,.41])L(x,y,0,0,()=>{g.rotate(Math.PI/2,0,0).color(wood).lathe([[0,-.55],[.323,-.55],[.392,-.16],[.392,.16],[.323,.55],[0,.55]],14);R([0,.55,0],[0,.566,0],trim,.265,.265,14);S('bi');R([0,.55,.167],[0,.59,.167],gold,.035);for(let a of [-.49,-.2,.22,.49])R([0,a-.024,0],[0,a+.024,0],lead,Math.abs(a)<.3?.403:.357,.35+(Math.abs(a)<.3?.053:0),16)});for(let x of [-.91,.91])B(x,.93,0,.103,1.86,1,edge);for(let y of [.073,.848,1.66])B(0,y,0,1.95,.064,1.16,trim)})}
 
 for(let f of sides){
  S('bb',1.42,.9)
  for(let j=0;j<20;j++){
   let u=(j+.5)*.3-3,h=2.12+1.46*Math.sqrt(1-(u/3.09)**2),bottom=Math.abs(u)<.91?2.12:0
   B(f*6.1+u,(h+bottom)/2,-8.5,.301,h-bottom,.24,brick)
  }
  S('bw');for(let j of sides)B(f*6.1+j*.93,1.06,-8.5,.14,2.12,.33,edge,.009)
  B(f*6.1,2.15,-8.5,2.21,.19,.38,wood,.013)
  for(let j of sides){B(f*3,1.04,-8.5+j*.82,.39,2.08,1.05,brick);S('bs');B(f*3,2.1,-8.5+j*.82,.47,.12,1.16,ash,.008)}
  
  L(f*6,.02,-12.59,0,()=>{
   const enamel='#abb3aa'
   S('bw');for(let k of sides)for(let j of sides){B(k*1,.43,j*.34,.114,.86,.114,wood,.009);B(k*1,.21,0,.087,.112,.82,wood)}
   B(0,.22,0,2,.1,.1,wood);B(0,.846,0,2.38,.142,.96,edge,.018)
   if(f>0){
    S('bi',.7,.31,.1);B(0,.94,0,2.36,.065,.95,enamel,.028)
    for(let k of sides)B(0,.983,k*.451,2.32,.052,.04,enamel,.013)
    L(.73,.968,0,0,()=>g.color(enamel).lathe([[0,0],[.16,0],[.28,.158],[.28,.177],[.26,.177],[.142,.023],[0,.023]],24))
    for(let i=0;i<4;i++){let a=-.95+i*.18;R([a,.97,-.29],[a,1.21,-.29],'#264236',.066);R([a,1.19,-.29],[a,1.29,-.29],wood,.029);R([a,1,-.29],[a,1.12,-.29],cream,.067)}
    S('bv');for(let i=0;i<3;i++)B(-.63,1+i*.063,.12,.68,.064,.39,cream,.024)
   }else{
    for(let i=0;i<4;i++){B(.74,.97+i*.095,-.09,.51,.088,.49,i%2?claret:wood,.012);B(.74,.97+i*.095,-.089,.52,.059,.475,cream)}
    for(let k of sides)L(-.4,.936,0,k*.08,()=>B(k*.222,0,0,.442,.024,.57,cream,.005))
    S('bi');for(let i=0;i<9;i++)for(let k of sides)B(-.4+k*.223,.95,-.19+i*.042,.27+.055*r(),.002,.005,lead)
    R([.17,.92,.27],[.17,1.06,.27],lead,.068);R([.17,1.05,.27],[.17,1.1,.27],gold,.042)
   }
  })
  
  L(f*6.12,0,-3,0,()=>{
   S('bw');for(let j of sides){B(j*.74,.35,0,.14,.7,.81,edge);B(j*.74,.058,0,.22,.1,.98,wood,.012)}
   if(f<0){for(let i=0;i<5;i++)B(0,.73+i*.14,0,2.21,.136,.99,wood,.007)
    S('bs');for(let i=0;i<54;i++)g.color('#262728').sphere([r()*1.93,1.38+.1*r(),r()*.78-.39],.13,6)
   }else{
    for(let j=0;j<4;j++){let y=.71+j*.131;B(0,y,0,2.28,.133,j==0||j==3?.88:.812,wood,.021)}
    B(0,1.21,0,2.12,.13,.74,edge,.042);S('bi');B(-.45,1.28,0,.59,.012,.057,gold);B(-.55,1.28,0,.053,.013,.35,gold)
    for(let j of sides)for(let k of sides)R([j*.66-.17,.94,k*.441],[j*.66+.17,.94,k*.441],gold,.027)
   }
  })
 }
 
 for(let f of sides)L(2.36*f,0,-1.58,Math.PI,()=>{
  S('bw',1.13);for(let k of sides)B(k*.66,.47,0,.086,.94,.68,wood,.011)
  for(let j=0;j<5;j++)for(let k=0;k<6-j%2;k++){
   let a=(k-2.5+(j%2)*.5)*.192,h=.113+j*.163,d=.31+r()*.09
   S('bw',.54);R([a,h,-.31],[a,h,d],j%2?edge:wood,.098,.093,7)
   S('bo',.32);R([a,h,d],[a,h,d+.009],'#b3895c',.082,.079,7)
  }
 })
 
 L(0,0,-2.12,Math.PI,()=>{
 S('bb',1.44);B(0,.18,0,2.94,.36,1.87,brick,.022)
 S('bi',1.23,.43,.46);let pat='#42524b',rust='#80462c',black='#191917'
 g.color(pat).lathe([[1.04,.27],[1.14,.43],[1.14,2.11],[1.1,2.3],[.93,2.47],[.58,2.56],[.46,2.58],[.46,3.7]],32)
 for(let h of [.46,2.09,2.23,2.7,3.23]){let w=h<2.5?1.145:.46;R([0,h,0],[0,h+.065,0],rust,w+.036,w+.036,32);for(let j=-8;j<=8;j++){let a=j*.184;R([w*Math.sin(a),h+.032,w*Math.cos(a)],[(w+.058)*Math.sin(a),h+.032,(w+.058)*Math.cos(a)],lead,.023,.021,6)}}
 for(let i of sides){let x=i*1.28;g.color('#965737').tube([[x,.12,-.23],[x,2.67,-.23],[x*.97,2.81,-.23],[x*.88,2.86,-.23],[0,2.86,-.23]],.083,12);for(let y of [.3,1.51,2.65])R([x,y,-.23],[x,y+.087,-.23],lead,.115);R([x,1.42,-.23],[x,1.42,.37],gold,.035);g.color(rust).torus([x,1.42,.35],[0,0,1],.22,.026,20);for(let j=0;j<6;j++)R([x,1.42,.35],[x+.21*Math.sin(j*1.047),1.42+.21*Math.cos(j*1.047),.35],lead,.014)}
 
 B(0,1.22,.914,1.73,1.54,.53,lead,.095);frame(0,1.21,1.19,1.58,1.39,.052,.054,rust)
 for(let x of [-.35,.35]){
 R([x,1.41,1.18],[x,1.41,1.25],black,.327,.327,24);g.color('#956345').torus([x,1.41,1.253],[0,0,1],.317,.023,24)
 g.save().emissive('#fa500b',.095);R([x,1.41,1.249],[x,1.41,1.254],rust,.266,.266,24);g.restore()
 for(let i=-3;i<=3;i++){let h=Math.sqrt(.278**2-(i*.074)**2);R([x+i*.074,1.41-h,1.28],[x+i*.074,1.41+h,1.28],black,.024)}
 for(let j=0;j<19;j++)g.color(black).sphere([x+r()*.42-.21,1.24+r()*.078,1.266],[.057,.051,.053],6)
 B(x,.82,1.214,.65,.321,.085,black,.031);for(let i=-4;i<=4;i++)B(x+i*.063,.8,1.26,.027,.163,.028,rust);R([x-.17,.94,1.29],[x+.17,.94,1.29],gold,.023)
 for(let j=0;j<7;j++)R([x*2.21,.64+.192*j,1.19],[x*2.21,.64+.192*j,1.241],gold,.017,.016,6)
 }
 R([0,2.31,.89],[0,2.31,1.25],gold,.19,.19,24);R([0,2.31,1.251],[0,2.31,1.26],cream,.156,.156,24);for(let i=-9;i<=9;i++){let a=i*.26;line(.108*Math.sin(a),2.31+.108*Math.cos(a),.14*Math.sin(a),2.31+.14*Math.cos(a),1.266,.01,.01,lead)}line(-.02,2.29,.088,2.38,1.28,.016,.014,black)
 for(let j=0;j<46;j++)g.color(r()>.47?black:lead).sphere([r()*2.61-1.31,.04,.98+r()*.36],[.094*r()+.023,.064,.081],6)
 })
 shade(g,0,2.59,-14.32,3.61,true);for(let i of sides)shade(g,6.89*i,2.59,-8.32,3.61,i>0)
 })
})}
import {sound} from "./sound/sound.js"
let hint,fire
export function step(t,dt=$run.dt){const $r=$run.rule,$t=$run.thing;try{
 const left=(fire?.ends||0)-time.now
 const warmth=left>0?Math.max(0,Math.min(1,left*.8,(24-left)*4))*(.93+.043*Math.sin(7*time.now)+.027*Math.sin(17*time.now)):0
 reportHeat(warmth)
 $run.rule=2;if(left>0)fire.light.lamp.intensity=warmth*5.4
 let b;for(const p of $havingAt($s0, 'player','motion/move'))if(p.player===me)b=p
 if(!b)return
 let a=b.at,nearby=a.y< -2&&Math.hypot(a.x,a.z-42.7)<2.85
 if(!nearby||fire?.ends>time.now){if(hint){destroy(hint);hint=null}return}
 if(!hint)hint=$spawnAt($s1, {style:'position:absolute;bottom:29%;left:50%;transform:translateX(-50%);padding:10px;background:#171412ee;border:1px solid #ad9168;color:#eddabe;font:15px Georgia;white-space:nowrap',press:{},text:(pointer.touch?'':'E · ')+'Light boiler · wood & matches'})
 for(let h of $havingAt($s2, 'hand')){$run.thing=h;if(h.player===me&&(hint.press.pressed||h.hand.use.pressed)){
  fire=$spawnAt($s3, {at:[1,0,-2.59,42.95],color:[.73,.17,48],"light/lamp":{intensity:14,range:4,castShadow:false},passable:true,ends:time.now+24})
  sound('cdn/sfx-match-strike-then-small-furnace-fire-whoosh.mp3',[1,0,-2.6,43],{gain:.55})
 };};$run.thing=$t;;$run.rule=$r;
}finally{$run.rule=$r;$run.thing=$t}}

;$run.rule=2;$module("bellcellar.js",$m,{"step":"each","game":true});
