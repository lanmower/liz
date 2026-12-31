import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./dustlustre.js";$run.rule=3;import {kitOf} from "./bellart.js"


export function dustlustre(g,moving=false){
 const {L,S,R,r}=kitOf(g), tau=2*Math.PI
 const bronze='#76604b', oxide='#493e36', rub='#ab8861', ash='#a09581'
 const cast=()=>S('bi',.46,.37,.62)
 function glass(){S(null,1,.09,.47);g.flat().emissive( .64,.07,218,.018 )}
 
 function drop(x,y,z,w,h){
  let A=[x,y,z],B=[x,y-h,z]
  function corner(i,lower){let a=(i+(lower?.5:0))*tau/6,k=w*(lower?1:.59);return [x+k*Math.cos(a),y-h*(lower?.68:.31),z+k*Math.sin(a)]}
  for(let i=0;i<6;i++){
   let a=corner(i,false),b=corner(i+1,false),c=corner(i,true),d=corner(i+1,true)
   g.color(i%2?'#899396':'#bac0bb').tri(A,b,a)
   g.color(i%3?'#70787e':'#ced0c1').tri(a,b,c)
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
    cast();g.color(bronze).box([.555,.128,-.028],[1.146,.18,.028],.009)
    g.color(rub).sphere([.564,.182,0],[.039,.014,.039],8)
   })
  }
  for(let i=0;i<n;i++)L(0,0,0,i*pitch,()=>{
   cast()
   let curve=[[.13,-.098],[.24,-.083],[.29,-.01],[.332,.103],[.401,.163],[.478,.164],[.54,.11],[.6,-.044],[.66,-.146],[.745,-.213],[.84,-.239],[.92,-.221],[.986,-.157],[1.021,-.063],[1.023,.012],[1,.079],[1,.126]]
   g.color(i===3?'#5c5544':bronze).tube(curve.map(([x,h])=>[x*w,h,0]),[.057,.053,.042,.035,.04,.039,.033,.027,.025,.024,.024,.026,.03,.03,.033,.038,.041],6)
   if(i%2===0)swag([.168,.608,0],[.478*w,.164,0],.06,6)
   
   let x=.84*w
   swag([x,-.239,0],[x*Math.cos(pitch),-.239,-x*Math.sin(pitch)],.089+.056*r(),8)
   cast();g.color(rub).torus([x,-.276,0],[0,0,1],.025,.005,8)
   g.save();glass();drop(x,-.285,0,.054,.19+r()*.065)
   if(i%2===0){drop(x-.074,-.24,0,.027,.119);drop(x+.074,-.24,0,.027,.119)}g.restore()
   L(w,0,0,0,()=>{
    cast()
    g.color(bronze).lathe([[.031,.077],[.054,.104],[.045,.12],[.103,.147],[.119,.171],[.118,.183],[.05,.168],[.049,.219],[.032,.222]],8)
    let h=.26+r()*.189
    S('bp',.27,.81);g.color(i%3?ash:'#807766').lathe([[.031,.208],[.034,h-.032],[.032,h],[.018,h-.012]],7)
    if(h>.337)R([.026,h-.022,0],[.032,h-.097,0],'#b7a990',.011,.007,4)
    S(null,1,.94);g.color('#423933').lathe([[.02,h-.01],[0,h-.019]],7)
    R([0,h-.02,0],[.009,h+.018,.003],'#1c1918',.005,.003,4)
   })
  })
 })}
 light(4.66,-4.55,1.21,12)
 if(!moving)light(6.88,-11.91,.72,8)
}

;$run.rule=2;$module("dustlustre.js",$m,{"game":true});
