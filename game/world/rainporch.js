import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./rainporch.js";$run.rule=3;import {kitOf} from "./bellart.js"


export function rainporch(g){
 const {B,L,R,S,line,r}=kitOf(g),pi=Math.PI,both=[-1,1]
 const dark='#514937',smoke='#655a4e',lime='#af9e7f',light='#c9bb9e',grey='#98896e',joint='#312e26',moss='#51532e'
 const rock=()=>[lime,'#918371','#a59983','#8c8475','#b0a28c','#9d8c73'][Math.floor(r()*6)]
 S('bs',1.19,.78)
 function bead(x,y,z,w,h,d,c){B(x,y,z,w,h,d,c,Math.min(.024,h*.21))}
 function face(points,z,back,c){g.color(c);let a=points.map(([x,y])=>[x,y,z]),b=points.map(([x,y])=>[x,y,back]);for(let i=1;i<a.length-1;i++)g.tri(a[0],a[i],a[i+1]).tri(b[0],b[i],b[i+1]);for(let i=0;i<a.length;i++){let j=(i+1)%a.length;g.quad(a[i],a[j],b[j],b[i])}}
 function wound(x,y,z,h,d){let p=[[x,y,z]];for(let i=1;i<=7;i++){x+=d/7+r()*.09-.045;p.push([x,y-i*h/7,z+.001*r()])}g.color('#302a21').tube(p,[.016,.013,.012,.009,.008,.006,.004,.001],4)}
 
 
 function profile(s,t,d){let a=t*1.422;return [s*(2.66+d)*Math.sin(a)/Math.sin(1.422),2.26+(1.995+d)*(Math.cos(a)-.14823)/.85177]}
 for(let s of both){
  for(let z of [2.68,.742])L(s*3.25,0,z,0,()=>{
   for(let i=0;i<11;i++){
    let w=i<2?1.16:i<5?.968:.932, c=i<2?smoke:rock(),dz=i===3&&s>0?-.045:r()*.018
    bead(0,.21+i*.416,dz,w,.411,w,c)
    if(i%3!==0)wound(.23*s,.406+i*.416,dz+w/2+.002,.29,.079*s)
   }
   for(let [y,w,h,c] of [[.13,1.39,.225,dark],[.36,1.235,.112,grey],[.827,1.24,.137,grey],[.922,1.123,.093,lime],[1.021,1.04,.12,grey],[2.102,1.055,.098,grey],[2.22,1.155,.147,lime],[2.32,1.216,.069,light],[4.43,1.123,.108,lime]])bead(0,y,0,w,h,w,c)
   for(let a of both){
    let x=a*.345
    R([x,.91,.458],[x,2.11,.458],rock(),.128,.112,9)
    for(let y of [1.05,1.15,1.992,2.069])R([x,y-.037,.458],[x,y+.034,.458],lime,.157,.149,9)
    for(let j=0;j<5;j++)bead(x,2.557+j*.41,.48,.152,.398,.16,rock())
   }
   for(let n=0;n<4;n++){let q=n*.25;bead(-s*(.473+.073*q),.26+n*.508,.003,.19+.147*q,.492,.862,rock())}
  })
  for(let [y,w,h,d] of [[.179,1.31,.338,3.24],[.363,1.328,.103,3.32],[.568,1.042,.345,2.631],[.768,1.137,.073,2.784]])bead(s*3.19,y,1.743,w,h,d,rock())
  
  L(s*3.25,0,1.565,s*pi*.5,()=>{
   for(let i=-5;i<=5;i++){let a=(i+5)*pi/11,b=(i+6)*pi/11-.009;let p=t=>[.654*Math.cos(t),2.313+1.44*Math.sin(t)];face([p(a),p(b),[p(b)[0],4.58],[p(a)[0],4.58]],.365,-.365,rock())}
   for(let q of [.66,.761])g.color(lime).tube(Array.from({length:19},(_,i)=>[q*Math.cos(i*pi/18),2.32+(q+.775)*Math.sin(i*pi/18),.392]),.042,7)
  })
  
  for(let n=0;n<15;n++){
   let a=n/15,b=(n+1)/15,A=d=>profile(s,a,d),D=d=>profile(s,b,d)
   face([A(0),D(0),D(.486),A(.486)],3.078,.187,n%2===1?'#8d7d69':'#948673')
   
   if(n>0){
    let [x,y]=profile(s,(n+.5)/15,.255)
    g.color(dark).cylinder([x,y,3.195],[x,y,3.235],.094,.096,10)
    for(let k=0;k<4;k++){
     if(s>0&&n===11&&k===2)continue
     let angle=k*pi*.5+n*s*.15,dx=Math.cos(angle),dy=Math.sin(angle)
     g.color((n+k)%3?lime:grey).tube([[x,y,3.24],[x+.046*dx,y+.046*dy,3.26],[x+.089*dx,y+.089*dy,3.238]],[.019,.036,.011],6)
    }
    g.color(light).sphere([x,y,3.269],.028,6)
   }
   face([A(.26),D(.26),[D(.26)[0],4.77],[A(.26)[0],4.77]],3.141,.101,smoke)
   for(let [inset,w,z] of [[0,.103,3.269],[.148,.209,3.232],[.372,.093,3.29]]){
    let t=(n+1-.017)/15
    face([A(inset),profile(s,t,inset),profile(s,t,inset+w),A(inset+w)],z-.026*r(),3.07,rock())
   }
  }
  for(let [d,z,q] of [[.121,3.239,.045],[.361,3.231,.036],[.479,3.237,.075],[-.04,2.751,.084],[-.02,1.512,.056],[-.05,.742,.092]]){
   let path=Array.from({length:25},(_,i)=>[...profile(s,i/24,d),z]);g.color(d<0?grey:lime).tube(path,q,8)
   if(z>1.5&&z<1.6){
    
    bead(s*2.752,2.224,z,.44,.18,1.464,grey)
    bead(s*2.782,2.096,z,.32,.132,1.28,rock())
    for(let k of both)bead(s*2.794,1.987,z+k*.489,.297,.159,.36,grey)
    continue
   }
   bead(path[24][0],.222,z,q*2+.219,.41,q*2+.24,smoke)
   bead(path[24][0],.412,z,q*2+.27,.094,q*2+.27,grey)
   R([path[24][0],.917,z],[path[24][0],2.26,z],grey,q*1.23,q,9)
   R([path[24][0],.33,z],[path[24][0],1.02,z],rock(),q+.065,q+.058,9)
  }
  
  L(s*2.635,4.12,3.142,0,()=>{
   R([0,0,0],[0,0,.025],dark,.367,.343,21)
   g.color(lime).torus([0,0,.032],[0,0,1],.339,.044,22)
   for(let i=0;i<4;i++){let a=pi*i/2;g.color(grey).torus([.163*Math.cos(a),.163*Math.sin(a),.052],[0,0,1],.126,.029,12)}
   g.color(lime).sphere([0,0,.044],.109,8)
  })
 }
 
 bead(0,4.668,1.697,7.54,.281,3.286,grey)
 for(let [y,w,h,d] of [[4.564,7.71,.088,3.38],[4.784,7.856,.112,3.52],[4.887,7.687,.108,3.43]])bead(0,y,1.72,w,h,d,y===4.784?lime:grey)
 for(let i=-5;i<=5;i++)bead(i*.67,4.953,3.132,.66,.151,.474,rock())
 function baluster(x,z,broken){L(x,5.007,z,0,()=>{
   bead(0,.05,0,.256,.104,.25,rock()); g.color(rock()).lathe([[.118,.087],[.108,.166],[.067,.203],[.092,.24],...(broken?[[.081,.281],[0,.293]]:[[.103,.32],[.061,.428],[.057,.543],[.104,.59],[.09,.621],[.107,.666],[.109,.711]])],9)
   if(!broken)bead(0,.707,0,.225,.108,.219,rock())
  })}
 for(let s of both){
  for(let j=0;j<7;j++)if(s<0||j!==4)baluster(s*(.82+j*.351),3.142,s>0&&j>=3&&j<6)
  for(let j=0;j<7;j++)baluster(3.293*s,.38+j*.39,false)
  for(let k=0;k<2;k++){
   let y=5.754+.085*k,c=k?lime:grey
   bead(s*3.294,y,1.59,.39+k*.104,.093,2.94,c)
   if(s<0)bead(s*1.842,y,3.139,2.664,.089,.368+.095*k,c)
   else{line(.495,y,1.77,y-.05,3.139,.092,.368+.095*k,c,.016);line(2.423,y-.247,3.248,y,3.132,.091,.368+.095*k,c,.017)}
  }
  for(let [x,z] of [[3.279,3.14],[3.279,.59]])L(s*x,4.82,z,0,()=>{
   bead(0,.491,0,.599,1.038,.581,rock());for(let y of [.139,.235,1.016,1.125])bead(0,y,0,.712,.103,.698,rock())
   bead(0,.614,.301,.384,.646,.063,grey)
   if(s>0&&z>2){bead(0,1.209,0,.418,.112,.44,smoke);return}
   g.color(lime).lathe([[.255,1.169],[.198,1.264],[.152,1.356],[.246,1.422],[.298,1.576],[.241,1.7],[.133,1.821],[.151,1.923],[.062,2.09],[0,2.172]],9)
  })
 }
 
 
 L(2.208,5.0285,3.347,-.128,()=>{
   
   S('bs',.63,.83)
   g.color('#776a57').hull([[-.158,-.006,-.266],[.109,-.005,-.278],[.141,-.004,-.109],[-.102,-.004,-.039],[-.128,.117,-.113],[.076,.122,-.117],[.052,.148,-.185],[-.106,.14,-.187]])
   g.save().rotate(-.765,0,0)
   S('bi',.81,.46,.36)
   
   for(let y of [.027,.183])B(0,y,.006,.235,.018,.012,'#71603c',.002)
   for(let i of [-1,0,1]){
     let x=i*.105
     S('bi',.39,.52,.48)
     B(x,.105,.025,.033,.21,.031,'#a47941',.004)
     for(let y of [.007,.203]){
       B(x,y,.026,.071,.014,.032,'#be9454',.003)
       R([x,y,.041],[x,y,.044],i===1&&y>.1?'#403522':'#ac8d50',.0048,.004,8)
     }
     
     S('bi',.42,.45,.51)
     B(x-.002,.105,.040,.025,.193,.002,'#d8ac68',.0008)
   }
   g.restore()
 })
 
 bead(0,5.42,3.148,1.24,1.32,.612,grey)
 for(let s of both){face([[0,6.56],[s*.701,5.962],[0,5.962]],3.46,2.889,rock());line(s*.013,6.593+(s>0?.035:0),s*.81,5.907,3.24,.148,.63,lime,.019)}
 face([[-.516,5.897],[.516,5.897],[.445,5.195],[0,4.86],[-.445,5.195]],3.534,3.41,dark)
 g.color(lime).tube([[-.516,5.897,3.546],[.516,5.897,3.546],[.445,5.195,3.546],[0,4.86,3.546],[-.445,5.195,3.546]],.048,7,true)
 wound(-.089,6.383,3.464,.428,.15)
 S('bi',.431,.5,.36);L(0,5.202,3.542,0,()=>{g.scale(1,1,.43);g.color('#958258').lathe([[.333,0],[.327,.067],[.258,.126],[.213,.29],[.196,.39],[.133,.465],[0,.502]],18);g.color('#947043').sphere([0,-.028,0],.087,10);g.color('#c7a768').torus([0,.511,0],[0,0,1],.074,.026,13)})
 
 S('bs',.693,.81)
 for(let s of both)for(let i=0;i<31;i++){
  let x=s*(2.6+r()*1.61),z=3.19+r()*.87,w=r()**2*.155+.022
  g.color(r()<.27?moss:rock()).hull([[x-w,.04,z],[x,.048,z-w],[x+w,.03,z],[x,.02,z+w],[x-.2*w,.08+w*.94,z+.19*w],[x+.5*w,.096+w*.56,z]])
 }
}

;$run.rule=2;$module("rainporch.js",$m,{"game":true});
