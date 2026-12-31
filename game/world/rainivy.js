import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./rainivy.js";$run.rule=3;import {kitOf} from "./bellart.js"



export function rainivy(g){
 const {S,r}=kitOf(g), jitter=d=>(2*r()-1)*d
 const mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t)
 const bark=['#493c29','#635135','#58442e','#716044']
 const green=['#243b29','#314d31','#415c34','#536934','#68803e','#929645','#b6ab57']
 const copper=['#472c23','#602f24','#823a26','#a04b2c','#af622f','#c88639','#d5a655']
 const stems=[], leaves=[]
 function leaf(p,a,l,red,light){
  l*=.65+.14*Math.sin(49*p[0]+23*p[1])
  let c=Math.cos(a)*l,s=Math.sin(a)*l,w=.39+jitter(.135),tw=jitter(.51),curl=.16+jitter(.125)
  let P=(u,v)=>[p[0]+(u-.08)*s+v*c,p[1]-(u-.08)*c+v*s,p[2]+l*(curl*Math.sin(u*3.14)+v*tw-.14*Math.abs(v)+.15*u),.5+.5*v/w,u]
  let col=(red?copper:green)[Math.max(0,Math.min(5,Math.floor(light+jitter(1.55))))]
  leaves.push({P,w,col})
 }
 function stem(path,w){stems.push({path,w,col:bark[Math.floor(r()*4)]})}
 function fall(p,h,d){
  let path=[p],n=Math.ceil(h/.096),red=r()<.32
  for(let i=1;i<=n;i++){
   let t=i/n,q=[p[0]+d*t+.052*Math.sin(t*8)+jitter(.027),p[1]-h*t,p[2]+.11*Math.sin(3*t)+t*.054]
   path.push(q)
   if(r()>.12+.38*t)leaf(q,(i%2?1:-1)*(.78+jitter(.56)),.169-.075*t+jitter(.03),red,3+t)
  }
  stem(path,.012)
 }
 function climb(path,heat,rate=7.6){
  stem(path.map(p=>p.slice(0,3)),.041)
  let side=1
  for(let k=1;k<path.length;k++){
   let a=path[k-1],b=path[k],dx=b[0]-a[0],dy=b[1]-a[1],span=Math.hypot(dx,dy),n=Math.ceil(span*rate)
   for(let j=0;j<n;j++){
    let [x,y,z,w]=mix(a,b,(j+r())/n),p=[x,y,z],reach=w*(.45+r()*.76)
    side=-side
    let q=[x+side*dy/span*reach+jitter(.085),y-side*dx/span*reach+jitter(.21),z+.07+r()*.19]
    let mid=mix(p,q,.56);mid[1]+=.065;mid[2]+=.043
    stem([p,mid,q],.014)
    let red=r()<heat+.19*Math.sin(y*2+x),count=3+Math.round(5*reach)
    for(let i=0;i<count;i++){
     let u=(i+r())/count,t=u<.56?mix(p,mid,u/.56):mix(mid,q,(u-.56)/.44)
     leaf(t,(i%2?1:-1)*(.92+jitter(.95)),.198+jitter(.067),red,1.9+u*2.4)
    }
    if(y>2 && r()<.049)fall(q,.47+r()*1.32,jitter(.25))
   }
  }
 }
 
 for(let x of [-11.49,-4.84,4.84,11.49]){
  let dir=x>0?(x>8?-1:1):(x< -8?1:-1)
  for(let i=0;i<3;i++){
   let y=[.62,2.88,3.98][i]+.14*Math.sin(x*i+x),L=(i===2?1.76:i?.84:1.13)*(.9+jitter(.19))
   let track=[[x,y,.54,.18],[x+dir*.37,y+.19,.57,.31],[x+dir*L*.82,y+.16+jitter(.13),.59,.24],[x+dir*L,y+.33,.62,.11]]
   climb(track,.08,5);fall(track[2].slice(0,3),.34+r()*.73,dir*.18)
  }
 }
 
 function pipe(x,h,w,heat,rate){
  let path=[[x+.21,-.14,.65,w*.55]]
  for(let i=1;i<=Math.ceil(h*3);i++){
   let y=Math.min(i/3,h),a=i*1.47+x
   path.push([x+.166*Math.cos(a),y,.437+.119*Math.sin(a)+(y>7.45?.29:0),w*(.91+.31*Math.sin(2.7*y+x)+jitter(.2))])
  }
  climb(path,heat,rate)
 }
 pipe(11.49,8,.99,.49,9)
 pipe(4.84,8,.62,.11,7)
 pipe(-11.49,5.91,.66,.21,6)
 pipe(-4.84,4.44,.33,.07,4)
 climb([[11.5,7.9,.7,.78],[11.41,8.32,1,.98],[10.58,9.63,1.035,1.09],[9.73,10.64,.98,.89],[9.51,11.28,.99,.65],[8.42,12.47,1,.21]],.43,10)
 climb([[4.82,7.87,.65,.49],[5.16,8.67,.96,.72],[5.99,9.72,1,.86],[6.31,10.47,1,.68],[7.56,11.81,1,.31],[8.21,12.6,1,.09]],.14,8)
 climb([[11.48,4.62,.48,.55],[10.54,4.27,.55,.39],[9.42,4.32,.53,.21],[8.36,4.02,.55,.45],[8.11,2.96,.46,.18]],.34)
 climb([[4.81,7.79,.6,.58],[6.34,8.23,.78,.26],[7.38,8.08,.7,.14]],.08)
 fall([10.54,4.27,.55],2.27,.24);fall([6.34,8.23,.78],1.41,-.43)
 
 climb([[3.88,-.15,3.23,.32],[3.63,1.1,3.21,.39],[3.71,2.34,3.18,.24],[3.44,3.43,3.19,.55],[3.53,4.73,3.32,.67],[3.4,5.78,3.17,.55],[3.09,5.92,3.09,.23],[2.16,5.79,3.04,.17]],.21,7)
 fall([3.09,5.92,3.09],2.23,-.21);fall([2.16,5.79,3.04],1.15,.16)
 
 for(let x of [-11.49,-4.84,4.84,11.49,3.92])for(let i=0;i<9;i++){
  let z=x===3.92?3.14:.56,d=jitter(1.27),h=.23+r()**2*1.13
  let p=[x+jitter(.24),-.08,z+r()*.39],q=[x+d*.43,h*.68,z+.33],b=[x+d,h,z+.52+r()*.72]
  stem([p,q,b],.022)
  for(let j=0;j<9;j++)leaf(mix(q,b,r()),(j%2?1:-1)*(2+jitter(1.27)),.16+jitter(.056),r()<.16,3.55)
 }
 
 
 
 function limit(path,i){
  let p=path[i];return !i||i===path.length-1?p:p.map((v,k)=>(path[i-1][k]+4*v+path[i+1][k])/6)
 }
 g.save().flat();S('bo',.38,.82)
 for(let {path,w,col} of stems){
  g.color(col)
  let prev
  for(let i=0;i<path.length;i++){
   let [x,y,z]=limit(path,i),a=path[Math.max(0,i-1)],b=path[Math.min(path.length-1,i+1)]
   let angle=Math.atan2(b[1]-a[1],b[0]-a[0]),d=w*(1-.76*i/(path.length-1)),dx=Math.sin(angle)*d,dy=-Math.cos(angle)*d
   let ring=[[x+dx,y+dy,z],[x-dx,y-dy,z]]
   if(w>.03)ring.push([x,y,z+d],ring[0])
   if(prev)for(let k=1;k<ring.length;k++)g.quad(prev[k-1],prev[k],ring[k],ring[k-1])
   prev=ring
  }
 }
 S(null,1,.46)
 g.texture('hedera').roughness(.79).metalness(0).smooth()
 for(let {P,w,col} of leaves){
  g.color(col)
  for(let s of [-1,1])for(let u of [0,.5])g.quad(P(u,0),P(u,s*w),P(u+.5,s*w),P(u+.5,0))
 }
 g.restore()
}

;$run.rule=2;$module("rainivy.js",$m,{"game":true});
