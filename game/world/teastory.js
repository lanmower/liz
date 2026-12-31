import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./teastory.js";$run.rule=3;
export function daisyBand(){
 const tile=new OffscreenCanvas(512,128),c=tile.getContext('2d')
 c.fillStyle='#e6d5b4';c.fillRect(0,0,512,128)
 const blue='#294855', gilt='#ad7940'
 for(let y of [16,108]){
  c.fillStyle=blue;c.fillRect(0,y,512,5);c.fillStyle=gilt;c.fillRect(0,y+8,512,2)
 }
 function petal(x,y,a,w,h,t){c.beginPath();c.ellipse(x,y,w,h,a,0,7);c.fillStyle=t;c.fill()}
 for(let i=0;i<6;i++){
  let x=(i+.5)*512/6
  for(let s of [-1,1])for(let j of [-1,1])petal(x+32*s,65+j*11,.9*s*j,4,11,blue)
  for(let k=0;k<8;k++){
   let a=k*Math.PI/4+i*.17
   petal(x+Math.cos(a)*16,65+Math.sin(a)*16,a,12,5.5,blue)
  }
  petal(x,65,0,7,7,'#97412e')
 }
 return tile
}
export function service(g,broken){
 g.save().surface(null).metalness(0).roughness(.25).color('#e6d5b4')
 const n=broken?24:18
 function transfer(path){g.save().texture('eastDaisy').color('#fff').lathe(path,n);g.restore()}
 
 g.lathe([[0,.003],[.035,.003],[.037,0],[.041,0],[.043,.004],[.066,.011],[.089,.022],[.088,.025]],n)
 transfer([[.088,.025,0],[.066,.015,.9],[.06,.013,1]])
 g.lathe([[.06,.013],[.039,.009],[0,.009]],n)
 g.lathe([[0,.009],[.028,.009],[.03,.014],[.028,.018],[.044,.037]],n)
 transfer([[.044,.037,1],[.051,.055,.66],[.055,.081,0]])
 g.lathe([[.055,.081],[.052,.081],[.049,.057]],n)
 g.tube([[.052,.07,0],[.066,.076,0],[.077,.072,0],[.079,.06,0],[.073,.048,0],[.044,.032,0]],[.006,.005,.005,.004,.004,.005],6)
 g.color('#bd9154').metalness(.57).lathe([[.055,.081],[.054,.082],[.052,.081]],n)
 g.color('#60311b').metalness(0).roughness(.16).lathe([[.049,.057],[.046,.055],[0,.055]],n)
 if(broken){
  
  g.translate(.16,0,.012).rotate(0,-.36,0).roughness(.88)
  for(let side of [-1,1]){
   let edge=[]
   for(let i=0;i<=12;i++){
    let a=Math.PI*i/12,r=i%2?.036:.039
    edge.push([side*r*Math.sin(a),r*Math.cos(a)])
   }
   edge.push([.004,-.022],[-.003,-.012],[.002,.002],[-.004,.011],[.005,.023])
   g.save().translate(side*.012,0,side*.008)
   function point([x,z],h){return [x*h,h===1?0:.011,z*h]}
   for(let i=0;i<edge.length;i++){
    let a=edge[i],b=edge[(i+1)%edge.length]
    g.color(i<12?'#a15829':'#d9ac69').quad(point(a,1),point(b,1),point(b,.93),point(a,.93))
    g.color('#d19147').tri(point(a,.93),point(b,.93),[side*.014,.013,0])
   }
   for(let j=-1;j<=1;j++)g.color('#743811').cylinder([side*.019,.011,j*.015],[side*.019,.0134,j*.015],.002,.002,5)
   g.restore()
  }
  for(let i=1;i<=13;i++){
   let x=.006*Math.sin(i*43)+(i>8?.018*Math.cos(i):0),z=.01*i-.04,r=.0016+.0008*(i%4)
   g.color(i%3?'#d29c60':'#a66935').tri([x-r,0,z],[x+r,r,z],[x,0,z+r*1.6]).tri([x-r,0,z],[x+r,r,z],[x+r,0,z-r])
  }
 }
 g.restore()
}

;$run.rule=2;$module("teastory.js",$m,{"game":true});
