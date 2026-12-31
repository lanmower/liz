import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./bellprint.js";$run.rule=3;
export function briar(){
 const a=new OffscreenCanvas(768,768),c=a.getContext('2d');let k=576
 const r=()=> (k=k*16807%2147483647)/2147483647
 c.fillStyle='#706c54';c.fillRect(0,0,768,768)
 function pen(path,col,w){const p=new Path2D(path);if(w){c.strokeStyle=col;c.lineWidth=w;c.stroke(p)}else{c.fillStyle=col;c.fill(p)}}
 function bud(x,y,radius,theta){c.save();c.translate(x,y);c.rotate(theta);c.scale(radius,radius);
 for(let i=0;i<9;i++){c.rotate(.69813);pen('M-2 0Q-15 -22 -9 -29Q-3 -36 1 -30Q10 -36 10 -25Q9 -13 2 0Z','#594831');pen('M-2 -3Q-12 -19 -8 -28Q-4 -32 1 -28Q8 -33 8 -24Q5 -11 2 -4Z',i%3?'#dfc991':'#c7a975');pen('M-3 -19L0 -5L2 -23L1 -6','#8e6441',1.5)}
 c.fillStyle='#57372a';c.beginPath();c.arc(0,0,11,0,6.29);c.fill();c.fillStyle='#bd7945';c.beginPath();c.arc(-1,-2,8,0,6.29);c.fill();c.fillStyle='#eed394';for(let j=0;j<10;j++)c.fillRect(r()*10-6,r()*11-8,1.8,2.4);c.restore()}
 for(let u=-1;u<=4;u++)for(let v=-1;v<=2;v++){
  c.save();c.translate(u*192,384*v+192*(u&1));
  for(let side of [-1,1]){c.save();c.scale(side,1)
   let stalk='M0 -192C1 -97 89 -111 87 0C85 113 6 91 0 192';pen(stalk,'#393c31',7);pen(stalk,'#b39b66',2)
   pen('M86 10 C78 51 39 80 17 51 S50 20 46 43 C41 55 31 46 36 39','#413e2c',5)
   for(let [x,y,t,w] of [[4,-145,.6,1],[42,-102,1.15,.85],[75,-50,-.34,1.04],[81,36,3.28,.82],[34,107,.45,.78],[4,145,.32,1.21]]){
    c.save();c.translate(x,y);c.rotate(t);c.scale(w,w);
    pen('M0 0Q-45 -16 -34 -61Q-3 -47 0 0Z','#37392a');pen('M-3 -6Q-40 -21 -32 -58Q-4 -45 -3 -6Z','#4b5340');pen('M-32 -55Q-23 -29 0 0 M-17 -24L-31 -32M-13 -19L-14 -34M-22 -35L-20 -44','#ab985f',2);c.restore()
   }
   c.restore()
  }
  bud(0,0,1.08,.12);bud(0,-96,.57,.4);bud(0,96,.57,.1);bud(96,0,.35,.2);c.restore()
 }
 
 for(let j=0;j<960;j++){c.fillStyle=j%2?'#cbb27309':'#22151109';c.fillRect(r()*768,r()*768,1+r()*10,12+r()*177)}
 for(let j=0;j<150000;j++){c.fillStyle=j%3?'#341d1533':'#f5dc9f30';c.fillRect(r()*768,r()*768,r()*2,.7+r()*2)}
 return a
}
export function hangPaper(g,x,w,h,f){
 
 let y0=1.275,y1=h-.285,z=.133
 if(y1<y0+.05||w<.03)return
 g.save().surface(null).texture('briarPaper').metalness(0).roughness(.85).color(f?'#afd9e4':'#f8e5ce')
 const scale=1.26
 for(let i=0;i<w;i+=scale)for(let j=0;j<y1-y0;j+=scale){
  let u=Math.min(scale,w-i),v=Math.min(scale,y1-y0-j),X=x+i-w*.5,Y=y1-j
  if(u>.001&&v>.001)g.quad([X,Y-v,z,0,v/scale],[X+u,Y-v,z,u/scale,v/scale],[X+u,Y,z,u/scale,0],[X,Y,z,0,0])
 }
 g.restore()
}

;$run.rule=2;$module("bellprint.js",$m,{"game":true});
