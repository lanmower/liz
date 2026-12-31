import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./dustlustre.js";$run.rule=3;import {kitOf} from "./bellart.js"


export function dustlustre(g,moving=false){
 const {L,S,R,r}=kitOf(g), tau=2*Math.PI
 const bronze='#91683c', oxide='#493326', rub='#d7a452', ash='#e2ceaa'
 const cast=()=>S('bi',.61,.32,.54)
 function glass(){S(null,1,.09,.47);g.flat().emissive( .68,.049,218,.031 )}
 
 function drop(x,y,z,w,h){
  let A=[x,y,z],B=[x,y-h,z]
  function corner(i,lower){let a=(i+(lower?.5:0))*tau/6,k=w*(lower?1:.59);return [x+k*Math.cos(a),y-h*(lower?.68:.31),z+k*Math.sin(a)]}
  for(let i=0;i<6;i++){
   let a=corner(i,false),b=corner(i+1,false),c=corner(i,true),d=corner(i+1,true)
   g.color(i%2?'#899396':'#bac0bb').tri(A,b,a)
   g.color(i%3?'#3d596c':'#ebf5ef').tri(a,b,c)
   g.color(i%2?'#c4cac5':'#939fa5').tri(c,b,d)
   g.color(i%3?'#969995':'#666e74').tri(c,d,B)
  }
 }
 
 function swag(a,b,sag,n){
  function point(t){return [a[0]+t*(b[0]-a[0]),a[1]+t*(b[1]-a[1])-4*sag*t*(1-t),a[2]+t*(b[2]-a[2])]}
  cast();g.color('#968569').tube([0,.25,.5,.75,1].map(point),.006,3)
  g.save();glass()
  for(let j=1;j<n;j++){
   let t=j/n,[x,y,z]=point(t),k=(.018+.01*Math.sin(t*Math.PI))*(.85+.25*r())
   let ring=[[x+k,y,z],[x,y,z+k],[x-k,y,z],[x,y,z-k]]
   g.color(r()<.32?'#858b8a':'#b9bcb2')
   for(let i=0;i<4;i++){
    let p=ring[i],q=ring[(i+1)%4]
    g.tri(p,[x,y+k*1.17,z],q);g.tri(q,[x,y-k*1.17,z],p)
   }
  }
  g.restore()
 }
 function light(y,z,w,n){L(0,y,z,.15,()=>{
  let tall=w>1, roof=8.12-y, pitch=tau/n
  cast()
  
  if(!moving)g.color(oxide).lathe([[.038,roof-.171],[.067,roof-.153],[.065,roof-.117],[.168,roof-.065],[.184,roof-.062],[.184,roof-.037],[.226,roof-.027],[.226,roof+.012]],14)
  if(tall&&!moving)return
  
  let count=tall?16:2,dy=(roof-.15-.77)/count
  for(let j=0;j<count;j++){
   let path=[]
   for(let k=0;k<10;k++){
    let a=k*tau/10,u=.05*Math.sin(a),v=.77+(j+.5)*dy+(.5*dy+.015)*Math.cos(a)
    path.push(j%2?[u,v,0]:[0,v,u])
   }
   g.color(j%3?bronze:oxide).tube(path,.016,4,true)
  }
  
  g.color(bronze).lathe([[.158,-.074],[.139,.01],[.068,.095],[.069,.145],[.113,.174],[.119,.213],[.071,.269],[.043,.411],[.079,.493],[.077,.535],[.142,.585],[.173,.604],[.172,.627],[.088,.66],[.046,.728],[.046,.794],[0,.794]],12)
  g.color(rub).lathe([[.163,.597],[.18,.604],[.18,.62],[.169,.627]],12)
  
  let rows=[[.033,-.36],[.109,-.326],[.205,-.266],[.233,-.205],[.231,-.179],[.194,-.158],[.186,-.055],[.211,-.041],[.205,-.018],[.131,.032]]
  function flute(i,j){let [k,h]=rows[j],a=i*pitch*.5;k*=i%2||j>4?1:.88;return [k*Math.cos(a),h,k*Math.sin(a)]}
  for(let j=0;j<rows.length-1;j++)for(let i=0;i<2*n;i++){
   g.color(j===3||j===7?rub:j===5?oxide:bronze).quad(flute(i,j),flute(i,j+1),flute(i+1,j+1),flute(i+1,j))
  }
  g.color(rub).lathe([[.017,-.411],[.061,-.388],[.073,-.355],[.046,-.336]],10)
  g.save();glass();drop(0,-.39,0,.061,.15);g.restore()
  if(tall){
   
   
   for(let d of [.564,1.086]){
    cast();g.color(bronze).lathe([[d-.03,.115],[d+.03,.115],[d+.036,.173],[d+.029,.184],[d-.03,.184],[d-.036,.174],[d-.03,.115]],48)
    g.color(rub).torus([0,.172,0],[0,1,0],d+.035,.009,48)
    g.color(oxide).torus([0,.119,0],[0,1,0],d,.034,48)
   }
   for(let i=0;i<n;i++)L(0,0,0,i*pitch,()=>{
    cast();g.color(bronze).box([.533,.126,-.022],[1.21,.165,.022],.009)
    g.color(rub).sphere([.564,.182,0],[.039,.014,.039],8)
   })
  }
  for(let i=0;i<n;i++)L(0,0,0,i*pitch,()=>{
   cast()
   
   
   const shoulderStay=i%(tall?3:2)===0
   if(shoulderStay){
    const seat=tall?1.086:w
    const rib=[[.117,.612],[.204,.591],[.244,.525],[.28,.426],[.38,.343],[.58,.313],[.78,.302],[.928,.256],[1,.167]]
    g.color('#9c733d').tube(rib.map(([d,h])=>[d*seat,h,0]),[.039,.034,.026,.02,.018,.017,.016,.02,.026],7)
    swag([.14,.598,0],[seat,.177,0],.234,13)
   }
   
   
   let curve=[[.17,-.114],[.236,-.11],[.28,-.134],[.359,-.214],[.48,-.298],[.601,-.324],[.694,-.319],[.794,-.28],[.875,-.208],[.922,-.11],[.934,.003],[.96,.066],[1,.109]]
   g.color(i===3?'#746043':bronze).tube(curve.map(([x,h])=>[x*w,h,0]),[.049,.04,.036,.027,.021,.018,.019,.021,.024,.026,.024,.028,.035],7)
   let x=.794*w
   swag([x,-.28,0],[x*Math.cos(pitch),-.28,-x*Math.sin(pitch)],i%2?.115:.157,9)
   cast();g.color(rub).torus([x,-.307,0],[0,0,1],.029,.006,10)
   g.save();glass();drop(x,-.33,0,.042,i%3===0?.293:.193+r()*.05)
   if(i%2===0)drop(.601*w,-.324,0,.032,.137);g.restore()
   L(w,0,0,0,()=>{
    cast()
    g.color(bronze).lathe([[.03,.073],[.056,.098],[.049,.123],[.093,.146],[.107,.166],[.106,.183],[.051,.17],[.048,.228],[.032,.234]],12)
    g.color(rub).lathe([[.103,.162],[.111,.166],[.111,.18],[.105,.185]],12)
    
    
    let h=.31+.149*r()+.124*(i%2),phase=4.6*i
    const waxLip=(j,k)=>{
     let a=j*tau/9,b=.012*Math.sin(2*a+phase)+.007*Math.cos(3*a-phase)
     let [radius,y]=[[.031,.22],[.032,h-.045],[.032,h+b],[.021,h+b-.004],[.013,h-.022],[0,h-.025]][k]
     return [radius*Math.cos(a),y,radius*Math.sin(a)]
    }
    S(null,1,.56);g.color(i%3?ash:'#c4ad85')
    for(let j=0;j<9;j++)for(let k=0;k<5;k++){
     if(k===4)g.tri(waxLip(j,4),waxLip(j+1,4),waxLip(j,5))
     else g.quad(waxLip(j,k),waxLip(j+1,k),waxLip(j+1,k+1),waxLip(j,k+1))
    }
    if(h>.364)for(let a of [phase,phase+2]){
     let u=.03*Math.cos(a),v=.03*Math.sin(a)
     R([u,h-.013,v],[u,h-.052-r()*.077,v],'#ead5ad',.01,.005,5)
    }
    R([0,h-.027,0],[.009,h+.014,.003],'#201913',.005,.003,5)
   })
  })
 })}
 light(4.66,-4.55,1.21,12)
 if(!moving)light(6.88,-11.91,.72,8)
}

;$run.rule=2;$module("dustlustre.js",$m,{"game":true});
