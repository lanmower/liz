import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./dustlitter.js";$run.rule=3;import {kitOf} from "./bellart.js"

export function dustlitter(g){
 const {L,S,r}=kitOf(g),lo=.12,hi=4.22
 const pick=a=>a[Math.floor(r()*a.length)]
 g.save().flat()
 
 
 function shard(d,wood){
  S(wood?'bo':'bp',wood?.49:.24,.94)
  let w=d*(wood?.1+r()*.13:.4+r()*.55),h=Math.min(.018,d*(wood?.14:.33))
  const face=wood?pick(['#946640','#a17c54','#724831']):pick(['#b7ac93','#8d806e','#d1c4af','#a69881','#978e80'])
  const outline=[[-d,0],[-d*r(),w],[d,w*.12],[d*(r()-.5),-w]]
  let top=outline.map(([x,z])=>[x*.88,h*(.56+r()*.54),z*.83])
  g.color(face).quad(...top)
  g.color(wood?'#4a3020':'#766452')
  for(let i=0;i<4;i++){
   let j=(i+1)%4,a=outline[i],b=outline[j]
   g.quad([a[0],0,a[1]],top[i],top[j],[b[0],0,b[1]])
  }
 }
 
 function leaf(){
  S('bp',.18,.93)
  let l=.09+.095*r(),w=l*(.18+.13*r()),t=(r()-.5)*.024
  let spine=[[-.48*l,.005,0],[-.18*l,.001,t*.23],[.19*l,.003,t*.6],[.51*l,.009+r()*.028,t]]
  for(let side of [-1,1]){
   let a=[-.21*l,.008+r()*.012,side*w],b=[l*.18,.006+.02*r(),side*w*(.52+.48*r())+t*.7]
   g.color(pick(['#6e5035','#7e653f','#9f6d3c','#574330','#896342','#705e3e']))
   g.tri(spine[0],spine[1],a);g.quad(a,spine[1],spine[2],b);g.tri(b,spine[2],spine[3])
  }
  g.color('#a38657').tri([-.76*l,.002,.005],[-.46*l,.006,-.002],[-.46*l,.006,.002])
  for(let i=0;i<3;i++){
   let a=spine[i],b=spine[i+1]
   g.tri([a[0],a[1]+.0008,a[2]-.0017],[a[0],a[1]+.0008,a[2]+.0017],[b[0],b[1]+.0008,b[2]])
  }
 }
 
 function drift(x,y,z,a,len,wide,n,leaves){
  L(x,y,z,a,()=>{
   for(let i=0;i<n+leaves;i++){
    let f=.12+.88*r(),u=(2*r()-1)*len*f,v=(2*r()-1)*wide*Math.sqrt(f)
    let wood=r()<.22,d=(wood?.104:.057)*(.18+.82*r())*(1.22-f*.6)
    L(u,0,v,wood?r()*1.6-.8:r()*6.28,()=>{
     if(i>=n)leaf()
     else if(i<Math.floor(n*.62))shard(d,wood)
     else{
      S('bp',.19,.96);let b=.006+.014*r()
      g.color(pick(['#9e8e72','#645441','#b8b09e'])).tri([-b,.001,0],[b,.002,b*.56],[0,.004,-b*.75])
     }
    })
   }
  })
 }
 
 
 function journal(x,y,z,angle,plate){
  L(x,y,z,angle,()=>{
   S('bp',.32,.97)
   let paper=pick(['#c2aa7e','#ac966d','#bba77e']),ink='#534634'
   const band=(x1,z1,x2,z2,c,h=.003)=>g.color(c).quad([x1,h,z1],[x1,h,z2],[x2,h,z2],[x2,h,z1])
   band(-.16,-.11,.16,.11,paper,.0015)
   for(let s of [-1,1]){
    let last=[[-.16,.0015,s*.11],[.16,.0015,s*.11]],lift=.014+r()*.035
    for(let i=1;i<5;i++){
     let u=i/4,q=s*(.11+.046*Math.sin(1.6*u)),h=lift*u*u
     let edge=[[-.16+.01*u*r(),.0015+h,q],[.16-.003*u,.0015+.22*h,q]]
     g.color(i===4?'#987853':paper).quad(last[0],edge[0],edge[1],last[1]);last=edge
    }
   }
   band(-.15,-.1,.15,-.098,ink);band(-.15,-.066,.15,-.064,ink)
   for(let j=0;j<17;j++){
    let a=j*.012-.102
    band(a,-.091+r()*.006,a+.006+r()*.005,-.071,ink)
   }
   for(let c=0;c<4;c++){
    let u=-.147+.074*c
    for(let i=0;i<16;i++){
     if(c===1&&i<8)continue
     let v=-.056+i*.01
     band(u,v,u+.045+.021*r(),v+(i===0?.006:.003),i%3?ink:'#76654e')
    }
   }
   let u=plate%2*.5,v=Math.floor(plate/2)*.5
   g.save().texture('bellArt').color('#b29468').quad([-.073,.003,-.056,u+.04,v+.03],[-.073,.003,.018,u+.04,v+.47],[-.006,.003,.018,u+.46,v+.47],[-.006,.003,-.056,u+.46,v+.03]);g.restore()
   g.color('#91724e').tri([.129,.003,.11],[.16,.003,.088],[.16,.003,.11])
  })
 }
 const turn=Math.PI/2
 for(let s of [-1,1]){
  drift(2.27*s,lo,-.61,0,.92,.32,18,11)
  drift(2.44*s,lo,-2.46,turn,.76,.48,16,7)
  drift(1.79*s,lo,-5.11,0,.51,.3,23,4)
  drift(2.57*s,lo,-9.93,turn,.88,.45,23,1)
  drift(4.03*s,lo,-7.7+s,turn,1.82,.39,31,2)
  drift(3.81*s,lo,-14.82,turn,.66,.44,21,2)
  drift(2.33*s,hi,-11.65,turn,.84,.13,22,2)
  drift(2.38*s,hi,-3.62,turn,1.71,.13,15,5)
  drift(1.69*s,hi,-.53,0,1.06,.28,20,8)
  drift(4.23*s,hi,-7.31+s,turn,1.81,.11,24,1)
  drift(1.33*s,hi,-15.46,0,.96,.18,26,2)
  
  for(let y of [lo,hi]){
   let b=y===hi?1:-1
   drift(s*(7.3+b),y,-.53,0,1.12,.29,23,6)
   drift(11.32*s,y,-2.78-s*b,turn,1.16,.36,16,3)
   drift(10.75*s,y,-7.44,0,.8,.26,21,1)
   drift(11.39*s,y,-11.95+b*.9,turn,1.47,.31,23,5)
   drift(s*(7.48+b),y,-15.39,0,1.2,.3,18,4)
  }
 }
 
 for(let i of [0,1,3,8,13,17,21])drift(i%2?1.48:-1.48,lo+(i+1)*4.1/23,-5.75-i*.3,0,.17,.049,6,i<5?2:0)
 journal(2.54,lo,-4.96,.43,2);journal(-3.65,lo,-7.26,-1.05,1)
 journal(-1.09,hi,-1.39,-.61,3);journal(2.02,hi,-.89,1.98,0)
 journal(-1.74,hi,-15.5,2.85,1);journal(10.65,lo,-6.94,.2,2)
 journal(-7.03,hi,-.79,-.83,0)
 g.restore()
}

;$run.rule=2;$module("dustlitter.js",$m,{"game":true});
