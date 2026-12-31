import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./folio.js";$run.rule=3;import {material as scenePaint} from "./relief.js"

import {build,material} from "./mesh/mesh.js"
import {surfaces,textures,kitOf,wood,edge,trim,gold,lead,claret,ash,cream} from "./bellart.js"
import {damp} from "./ageing.js"
export {attributes} from "./mesh/mesh.js"
export {surfaces,textures}
import {runoff} from "./rainFinish.js"


const bayFinish=`
 if(folio(c.thing)==0. && c.local.z<0.){
   let row=c.local.xy;
   if(s.metalness>.36 && c.local.z< -.19){
    // Crown glass: each of the four lights tilts slightly in its lead bed.
    let paneUV=row-vec2f(0.,1.841);
    let eyeRay=normalize(c.at-camera.at);
    let across=rotate(vec3f(1.,0.,0.),c.thing);
    let outward=rotate(vec3f(0.,0.,-1.),c.thing);
    let flow=vec2f(row.x*36.,row.y*3.1)+floor(c.at.xz*.25);
    let phase=bellHash(vec2f(floor(flow.x),4.7));
    let wav=bellNoise(flow*vec2f(.48,.62));
    let bead=fract(flow.y+phase*11.+camera.time*(.09+.24*phase))-.5;
    let line=fract(flow.x)-.5+.082*sin(row.y*16.+phase*9.);
    let water=smoothstep(.51,.92,phase)*((1.-smoothstep(.03,.16,length(vec2f(line,bead*5.))))+.27*(1.-smoothstep(.02,.09,abs(line)))*smoothstep(-.13,.09,bead));
    let tilt=bellHash(floor(paneUV*vec2f(1.19,.94))+floor(c.at.xz)*.71)-.5;
    let n=normalize(outward+across*(.027*tilt+.03*(wav-.5)) + vec3f(0.,.035*tilt+.034*(wav-.5)+.09*water,0.));
    let ray=reflect(eyeRay,n);
    let dist=length(ray-normalize(lunarAxis));
    let high=smoothstep(.25,.68,ray.y+.12*(wav-.5));
    let lip=min(.84-abs(paneUV.x),1.06-abs(paneUV.y));
    let fade=.46+.54*smoothstep(.016,.18,lip+.026*wav);
    let glint=.25*exp(-dist*dist*27.);
    let grove=bellVista(vec2f(fract(.5+atan2(ray.x,ray.z)*.15915),.55-.41*ray.y)).rgb;
    let sheen=vec3f(.47,.68,.95)*(.008+.032*high+.041*water+glint+.057*bellFlash.w);
    let driveSky=smoothstep(.2,.88,-outward.z);
    let returnLight=mix(.22,.72,driveSky)*(.46+.54*smoothstep(.14,.52,ray.y));
    s.emissive+=(sheen+.055*grove)*returnLight*fade*(.84+.26*tilt+.26*wav);
    s.normal=n;s.roughness=.21+.13*wav;s.metalness=.17;
    s.color=vec3f(.011,.021,.033);
   }else{
    // The wall shares the limestone tint and the very same world-space runoff
    // as the weather face below. Limewashed reveals, not varnished room oak.
    if(c.local.z> -.124){s.color*=vec3f(1.67,1.78,1.72);}
    if(c.local.z< -.264 || (abs(row.x)<.74 && row.y>1. && row.y<2.83)){
      let chalk=bellNoise(row*vec2f(7.,3.));
      s.color=mix(s.color,vec3f(.25,.218,.176),.42+.26*chalk);
    }
    s.roughness=max(.68,s.roughness);
    ${runoff}
    let dampEdge=smoothstep(.11,.46,abs(c.normal.y));
    let skyCut=max(0.,dot(s.normal,normalize(lunarAxis)));
    s.emissive+=s.color*vec3f(.025,.046,.079)*(.22+.84*skyCut+.31*dampEdge)*(.51+.71*wash);
   }
 }else{
   ${damp}
 }
`
export const shader=scenePaint(surfaces,textures,0,{recolor:Object.keys(surfaces),wear:.052,fragment:bayFinish})
export const bounds=[25,8,6]
export const schema='u8'
export function mesh(m,l,t){build(m,g=>{
 const {S,B,L,R,pic,frame,line,r}=kitOf(g),k=t.folio,{cos,sin,PI}=Math,sides=[-1,1],teal='#23403e',oak=()=>S('bw',1.56,.46),cloth=()=>S('bv',1.1,.78),brass=()=>S('bi',.48,.32,.68),book=()=>[teal,claret,'#572b21','#a88b56','#302428'][Math.floor(r()*5)]
 function vase(x,y,z,w){L(x,y,z,0,()=>{g.scale(w,w,w);S('bs',.48,.32);g.color('#ddd3af').lathe([[0,0],[.126,0],[.129,.036],[.08,.075],[.126,.184],[.134,.249],[.07,.323],[.078,.39],[.056,.39],[.052,.329]],15);for(let Y of [.075,.334,.386]){brass();g.color(gold).torus([0,Y,0],[0,1,0],.077,.007,14)}for(let i=0;i<8;i++){let a=i*PI/4;g.color(teal).sphere([sin(a)*.132,.221,cos(a)*.132],[.013,.038,.013],6)}})}
 if(k===0){ 
 S('bs',2);B(0,1.82,0,4,3.641,.239,'#4a413a');S('bs');B(0,.12,-.13,4,.19,.254,ash);B(0,3.493,-.131,4,.217,.236,ash);for(let s of sides){B(1.869*s,1.78,-.12,.196,3.54,.264,ash,.014);for(let j=0;j<7;j++)B(.946*s,.86+.306*j,-.144,.211,.298,.235,ash,.008)}
 S('bp');B(0,1.779,.15,4,3.54,.099,teal);for(let s of sides){g.save().texture('damaskPaper').color('#81735c');let a=s*.88,b=s*1.97;g.quad([a,.87,.206,0,1],[b,.87,.206,.5,1],[b,3.26,.206,.5,0],[a,3.26,.206,0,0]);g.restore()}
 for(let s of sides){oak();g.save().surface(null).roughness(.16).metalness(.42);B(0,1.841,.236*s,1.683,2.121,.08,'#121a20');g.restore();frame(0,1.837,.282*s,1.83,2.245,.091,.142,trim,.009);for(let i=0;i<1;i++){B(.418*i,1.821,.296*s,.057,2.08,.077,edge);B(0,1.822+i*.524,.296*s,1.73,.072,.061,wood)}B(0,.754,.279*s,2.04,.098,.32,ash,.012);B(0,3.028,.253*s,2.032,.145,.16,trim,.007)}
 oak();B(0,.365,.24,4,.729,.129,wood);for(let i=0;i<6;i++)frame((i-2.5)*.65,.391,.318,.572,.467,.044,.054,trim);B(0,.091,.294,4,.14,.13,edge);B(0,3.303,.289,4,.164,.198,wood);B(0,3.192,.348,4,.065,.073,trim);B(-1.948,1.68,.278,.162,3.36,.162,wood,.02)
 for(let s of sides){cloth();g.color(s<0?'#4c2528':'#552428').parametric((u,v)=>[(.673+.487*u+.113*sin(4.6*v))*s,3.079-v*(2.86+.087*sin(14*u)),.483+.069*sin(u*32+v*2.36)],19,9)}return}
 if(k===1){ 
 oak();B(0,1.78,0,3.11,3.56,.16,teal);for(let j=-2;j<=2;j++){frame(j*.601,1.97,0,.554,2.18,.048,.208,wood);frame(j*.601,.448,0,.554,.58,.041,.204,wood)}for(let y of [.11,.825,3.25])B(0,y,0,3.112,.102,.266,trim,.009);for(let s of sides)B(1.507*s,1.69,0,.135,3.4,.257,edge,.01);return}
 if(k===2||k===3){oak();B(0,1.39,-.253,2.121,2.74,.086,edge);for(let s of sides)B(1.025*s,1.383,0,.096,2.764,.58,wood,.01)
 for(let j=0;j<6;j++){oak();let y=.155+j*.51;B(0,y,0,2.179,.079,.627,trim,.011);if(j===5)continue
 if(k===3&&j%2){for(let i=-2;i<=2;i++)vase(.373*i,y+.04,.061,.72+r()*.41);continue}
 if(j%2||!j){for(let i=-1;i<=1;i++){let x=i*.623;cloth();let c=book();B(x,y+.222,.046,.587,.352,.46,c,.015);B(x,y+.407,.046,.606,.074,.485,wood,.009);brass();frame(x,y+.263,.286,.23,.093,.014,.02,gold);B(x,y+.266,.28,.214,.081,.008,cream);for(let b of sides)B(x+b*.217,y+.243,.285,.018,.38,.026,lead)}}
 else{for(let i=0;i<19;i++){let h=.226+r()*.191,x=(i-9)*.101;cloth();B(x,y+.04+h*.5,.083,.094,h,.318,book(),.007);brass();for(let H of [.059,h-.039])B(x,y+.04+H,.249,.084,.012,.014,gold)}}}
 if(k===3){cloth();g.color('#bba98c').parametric((u,v)=>[-1.09+u*1.14,2.76-v*(.89+1.64*(1-u))+.093*cos(6*u),.371+.055*sin(u*28+v*4)],28,11)}return}
 if(k===4){oak();for(let s of sides)for(let b of sides)L(s*1.062,0,b*.465,0,()=>g.color(wood).lathe([[.075,0],[.081,.067],[.041,.266],[.069,.58],[.086,.693],[.08,.925]],9));B(0,.94,0,2.49,.132,1.21,trim,.018);B(0,.811,0,2.3,.219,1.079,wood,.014)
 for(let j=0;j<9;j++)L(j<5?-.62:.52,1.008+(j<5?j:j-5)*.116,-.186,.4*r(),()=>{cloth();let c=book();B(0,.057,0,.499,.087,.307,cream);for(let y of [.008,.103])B(0,y,0,.54,.014,.33,c);B(0,.052,.167,.544,.106,.017,c,.005);brass();for(let s of sides)B(s*.173,.054,.178,.028,.101,.013,gold)})
 for(let i=0;i<17;i++)L(1.77*r()-.885,1.013+.002*i,.214+r()*.203,r()*.46,()=>{cloth();B(0,0,0,.277,.002,.216,'#ceb88f');for(let j=0;j<4;j++)B(-.013,.0013,j*.022-.064,.152+.083*r(),.001,.004,'#55382a')});vase(1.016,1.006,-.197,1.13);return}
 if(k===5){ 
 for(let j=0;j<46;j++){let a=6.28*r(),d=1.48*r(),x=d*cos(a),z=.64*d*sin(a);L(x,.009+j*.0004,z,a*3,()=>{if(j<13){cloth();B(0,0,0,.204,.003,.146,'#b7a27f');for(let i=0;i<5;i++)B(-.029,.0021,.015*i-.034,.115*r(),.001,.003,'#362b26');brass();g.color(claret).sphere([.043,.002,.037],[.021,.004,.02],7)}else{S('bp');g.color(j%2?'#a49372':'#675344').sphere([0,.005,0],[.018+r()*.091,.289*r()**12+.006,.024+r()*.052],5)}})}return}
 if(k===6){pic(0,1.92,0,1.36,1.921,2);return}
 if(k===10){oak();B(0,1.69,0,4.03,3.61,.19,edge);for(let i=-6;i<=6;i++)B(i*.295,1.646,-.104,.287,3.29,.037,i%3?wood:trim);L(0,0,-.144,PI,()=>pic(0,1.54,0,1.34,1.86,3));return}
 
 function galleryLamp(x){L(x,0,0,0,()=>{
  brass();R([0,-.106,0],[0,-.421,0],lead,.015);for(let y of [-.127,-.35,-.41])R([0,y,0],[0,y-.038,0],gold,.061,.039,12)
  g.save().surface(null).color('#ffce89').metalness(0).roughness(.31).emissive('#ff9d42',1.8).lathe([[0,-.91],[.081,-.887],[.146,-.771],[.13,-.495],[.085,-.461],[0,-.461]],10);g.restore()
  g.color(lead).lathe([[0,-.398],[.046,-.398],[.184,-.481],[.177,-.507],[0,-.507]],10)
  for(let i=0;i<10;i++)L(0,0,0,i*PI/5,()=>g.color(trim).tube([[.155,-.49,0],[.159,-.776,0],[.081,-.9,0],[0,-.919,0]],.009,5))
  for(let [y,w] of [[-.497,.172],[-.77,.156],[-.889,.094]])g.color(gold).torus([0,y,0],[0,1,0],w,.012,16)
  g.color(gold).sphere([0,-.93,0],[.04,.071,.04],9)
 })}
 if(k===11){
  function stairHeader(a,b){oak();B((a+b)/2,0,0,b-a,.23,.181,edge,.01)}
  stairHeader(-11.865,.083);stairHeader(1.83,11.865)
  for(let s of sides){let x=.956+s*1.643;galleryLamp(x);oak()
   B(x,-.123,0,1.341,.067,.237,wood,.014);B(x,-.16,0,1.197,.031,.251,trim,.009)
   for(let j of sides){brass();B(x+j*.485,-.053,0,.071,.268,.254,lead,.006);for(let v of sides)g.color(gold).sphere([x+j*.485,-.063,.131*v],.021,7)}
  }
  for(let x of [-8.12,-4.06,.077,1.84,4.06,8.12]){brass();B(x,-.02,0,.195,.244,.197,lead);g.color(gold).sphere([x,-.137,0],.042,8)}return
 }
 if(k===7){oak();B(0,0,0,23.73,.23,.181,edge,.01);for(let s of [-2,-1,0,1,2]){brass();B(4.06*s,-.02,0,.262,.244,.197,lead);g.color(gold).sphere([4.06*s,-.137,0],.049,8)}return}
 if(k===8){ 
 g.save().texture('sarouk').color('#ad8a77').quad([-1.56,0,-2.21,0,0],[1.56,0,-2.21,1,0],[1.56,0,2.21,1,1],[-1.56,0,2.21,0,1]);g.restore();for(let s of sides)for(let j=0;j<68;j++){let x=r()*3.08-1.54;cloth();R([x,0,s*2.21],[x+.035*r(),0,s*(2.22+.16*r())],cream,.004,.002,4)}return}
 if(k===9){oak();for(let b of sides)B(b*.459,.471,0,.1,.945,.704,edge,.013);B(0,.99,0,1.162,.114,.81,wood,.019);B(0,1.361,-.28,1.173,.83,.116,trim,.013);brass();for(let i=0;i<9;i++){let n=(i-4)*.115;R([n,1.14,-.16],[n,1.857-r()*.32,-.16],gold,.044,.048,9);B(n,1.065,.188,.115,.096,.278,cream,.005);if(i%3!==0)B(n+.04,1.133,.105,.05,.052,.171,lead)}return}
})}

;$run.rule=2;$module("folio.js",$m,{"game":true});
