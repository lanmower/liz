import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./landingStain.js";$run.rule=3;

export function makeStain(){
const cellarTrace=new OffscreenCanvas(768,768)
const c=cellarTrace.getContext('2d')
let seed=4193
const rand=()=> (seed=seed*16807%2147483647)/2147483647
const spread=()=>rand()+rand()+rand()-1.5
function drop(x,y,rx,ry,a,alpha){
 c.fillStyle=`rgba(255,255,255,${alpha})`;c.beginPath();c.ellipse(x,y,rx,ry,a,0,6.284);c.fill()
}
function cast(x,y,w,h,angle,n,radius,gravity){
 for(let i=0;i<n;i++){
  let t=spread(),l=t*w,b=spread()*h*(.58+Math.abs(t)),d=.53+radius*rand()**5/(1+3*Math.abs(t))
  let u=x+l*Math.cos(angle)-b*Math.sin(angle),v=y+l*Math.sin(angle)+b*Math.cos(angle)
  let a=angle+spread()*.36,rx=d*(1.1+rand()*.74)
  drop(u,v,rx,d,a,.58+.4*rand())
  if(d>2.6){
   for(let j=0;j<9;j++)drop(u+spread()*rx*.93,v+spread()*d,d*(.13+.39*rand()),d*(.12+.41*rand()),a,.73)
   if(gravity&&rand()<.46){
    let len=Math.min(750-v,d*(1+11*rand()**2)),drift=spread()*2
    if(len<1)continue
    c.strokeStyle='rgba(255,255,255,.76)';c.lineWidth=.85+d*.133
    c.beginPath();c.moveTo(u,v);c.bezierCurveTo(u-1,v+len*.34,u+drift+1,v+len*.56,u+drift,v+len);c.stroke()
    drop(u+drift,v+len,d*.19,d*.27,0,.9)
   }
  }
 }
}
c.save();c.beginPath();c.rect(3,3,762,428);c.clip()
cast(348,226,204,85,-.41,360,13,false)
cast(310,242,41,31,-.28,64,22,false)
cast(472,176,50,19,-.52,48,9,false)
cast(187,289,122,35,-.32,83,6,false)
cast(557,130,126,46,-.25,86,6,false)
c.restore()
for(let i=0;i<2;i++){
 c.save();c.beginPath();c.rect(i*384+4,443,376,313);c.clip()
 if(!i){cast(200,574,124,66,-.48,263,15,true);cast(167,591,31,18,-.46,47,17,true)}
 else {cast(565,545,124,58,.4,206,13,true);cast(608,562,38,16,.21,37,12,true)}
 c.restore()
}
return cellarTrace
}
export const stains=`
 if(p.z>58.9 && p.z<63.35 && p.y< -1.64 && abs(p.x)<2.16){
  var uv=vec2f(-1.);
  let ground=p.y< -3.938;
  if(ground){
   uv=(p.xz-vec2f(-.12,61.84))/3.56+vec2f(.5,.292);
   if(uv.y>.56){uv.x=-1.;}
  }else if(abs(p.x)>1.32){
   let left=p.x<0.;
   let sideU=(p.z-select(60.17,60.28,left))/2.57+.25;
   let sideV=(-p.y-select(2.84,2.93,left))/2.57+.74;
   if(sideU>.002 && sideU<.495 && sideV>.578){uv=vec2f(sideU+select(.5,0.,left),sideV);}
  }
  if(all(uv>vec2f(0.)) && all(uv<vec2f(1.))){
   let cover=bloodCast(uv).a;
   if(cover>.012){
    let grain=bellNoise(uv*318.);
    let fresh=smoothstep(.76,1.,cover)*(.42+.56*grain);
    let red=mix(vec3f(.077,.009,.005),vec3f(.143,.004,.002),fresh);
    let bed=clamp(dot(s.color,vec3f(2.25,3.,1.25)),.46,1.28);
    s.color=mix(s.color,red*bed*(.74+.38*grain),min(1.,cover*1.23));
    s.roughness=mix(s.roughness,.68-.44*fresh,cover);
   }
  }
 }`

;$run.rule=2;$module("landingStain.js",$m,{"game":true});
