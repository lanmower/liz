import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./flyaways.js";$run.rule=3;
export function flyaways(m){
 let seed=831;const rand=()=>((seed=seed*16807%2147483647)/2147483647)
 
 for(let side of [-1,1])for(let k=0;k<9;k++){
  const phase=rand()*6.28, edge=.067+.055*k/8, fall=.26+rand()*.31, reach=.155-.061*k/8
  for(let strand=0;strand<3;strand++){
   let prev,shift=(rand()-.5)*.016,len=fall*(.81+.22*rand()),wid=strand===0?.005:.00052+.00087*rand()
   for(let i=0;i<=12;i++){
    let t=i/12,d=t*len,q=Math.min(1,d/.115),a=q*1.57,sw=Math.sin(a),bend=phase+d*26+strand*.15
    let x=-.009*(1-sw)+side*(edge*sw+shift*(.35+t)+.009*Math.sin(bend)*sw+.018*t*t*Math.sin(phase*3)+.011*t)
    let y=1.688-d-.014*(k/8)**2,z=-.065-(reach-.065)*sw-.013*Math.sin(3.14*q)+.006*Math.sin(bend*1.33)+.009*t-.026*t*t
    let w=wid*(1-t*t)*(.81+.18*Math.cos(bend)),rot=.57*Math.sin(bend)+side*.32
    let pair=[-1,1].map(h=>[x+h*w*Math.cos(rot),y,z+h*w*Math.sin(rot),-5.5-.5*h,t,39,0,0,0,1,0,0,0,Math.sin(rot),.03,-Math.cos(rot)])
    if(prev)for(let pt of [prev[0],pair[0],pair[1],prev[0],pair[1],prev[1]])m.vertex(...pt)
    prev=pair
   }
  }
 }
 for(let side of [-1,1])for(let k=0;k<10;k++){
 const front=k<5,root=.006+.006*k+rand()*.008,fall=.165+rand()*.106,phase=rand()*6,edge=front?.035+.007*k+(side<0?.013:0):.075+.007*(k-5), depth=front?.151-.003*k:.112-.014*(k-5)
 for(let lock=0;lock<2;lock++){
 let prev;const offset=(rand()-.5)*.009, len=fall*(.75+.25*rand()), breadth=lock===0?.0037:.0007+rand()*.001,angle=rand()*1.7-.85
 for(let i=0;i<=10;i++){
 const u=i/10,t=u*len,spread=Math.sin(Math.min(1,t*10)*1.57),wave=Math.sin(t*45+phase)*spread
 const x=side*(root+(edge-root)*spread+offset+.004*wave+.007*u*Math.sin(phase+u*8+lock*.35)+.015*u*u)
 const y=1.667-t,z=-depth+.043*(1-spread)**2+.014*u*u+.003*wave+offset*.45
 const w=breadth*(1-u**3)*.5,a=angle+.5*wave
 const pair=[-1,1].map(h=>[x+h*w*Math.cos(a),y,z+h*w*Math.sin(a),-4,u,39,0,0,0,1,0,0,0,Math.sin(a),.03,-Math.cos(a)])
 if(prev)for(let pt of [prev[0],pair[0],pair[1],prev[0],pair[1],prev[1]])m.vertex(...pt)
 prev=pair
 }
 }
 }
}

;$run.rule=2;$module("flyaways.js",$m,{"game":true});
