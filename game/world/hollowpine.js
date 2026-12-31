import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./hollowpine.js";$run.rule=3;
import {route} from "./mileage.js"
export const schema={batch:"u16",start:'u16',end:'u16'}
export const pointerEvents='none'
export const attributes={spray:'float32x4'}
const {sin,cos,PI}=Math
function dice(s){return ()=> (s=s*16807%2147483647)/2147483647}

function print(i){
 let c=new OffscreenCanvas(256,512),p=c.getContext('2d'),r=dice(2345+i*301)
 function stroke(x,y,a,b,w,l){p.beginPath();p.moveTo(x,y);p.lineTo(a,b);p.lineWidth=w;p.strokeStyle=`rgb(${l},${l},${l})`;p.stroke()}
 p.lineCap='round'
 if(i<2){
  let lean=i?10:-5,axis=y=>128+lean*(1-y/512)+2*sin(y*.023)
  for(let y=10;y<511;y+=5)stroke(axis(y),y,axis(y+5),y+5,1+y*.017,147)
  for(let y=(i?344:472);y>11;y-=1.5+r()*6.2){
   let side=r()<.5?1:-1,t=y/490,b=axis(y),w=(11+99*t**.67)*(.33+.67*r()),sag=(r()*.55+.13)*w,l=93+r()*90
   let lastX=b,lastY=y
   for(let j=1;j<=17;j++){
    let u=j/17,x=b+side*w*u,h=y+sag*(u*1.8-u*u)-9*u*u
    stroke(lastX,lastY,x,h,2,l);lastX=x;lastY=h
    for(let a=0;a<4;a++){
     let dx=side*(2+r()*13),dy=(r()-.26)*(8+29*t)*(1.35-u),v=l+55*r()
     stroke(x,h,x+dx,h+dy,2.7,v);stroke(x+dx*.6,h+dy*.6,x+dx+side*r()*7,h+dy+7*r(),1.4,v+11)
    }
   }
  }
 }else{
  for(let j=0;j<48;j++){
   let x=128,y=499,u=(r()-.5)*209,v=23+r()*260+Math.abs(u)*.82,l=65+r()*118
   for(let k=1;k<=14;k++){
    let t=k/14,a=128+u*t+7*sin(j+t*6),b=505+(v-505)*t-52*sin(t*PI)
    stroke(x,y,a,b,4-t*3,l*.8);x=a;y=b
    if(k>3)for(let f=0;f<11;f++){
     let d=(r()-.5)*27,h=(r()-.47)*45
     stroke(x+d,y+h,x+d*1.42,y+h+9,4+r()*5,l+65*r())
    }
   }
  }
 }
 return c
}
export const textures={hollowInk:{source:[0,1,2].map(()=>new OffscreenCanvas(1,1))}}
export const shader=`
struct VertexOutput { at:vec3f, spray:vec4f }
fn vertex(v:VertexInput,k:Thing)->VertexOutput{return VertexOutput(toWorld(v.at,k),v.spray);}
fn keep(c:VertexOutput)->bool{
 if(c.spray.z>2.5){return true;}
 return hollowInk(c.spray.xy,u32(c.spray.z+.1)).a>.36;
}
fn fragment(c:VertexOutput)->Lit{
 let p=c.at;let n=c.normal;let layer=c.spray.z;
 var col=vec3f(.04,.075,.055);
 if(layer<2.5){
 let ink=hollowInk(c.spray.xy,u32(layer+.1)).r;
 col=mix(vec3f(.033,.062,.057),vec3f(.118,.148,.064),step(1.5,layer))*(.25+1.15*ink);
 }else{
 let bark=layer<3.5;let uv=select(p.xz*4.,vec2f((p.x+p.z)*18.,p.y*1.7),bark);
 let grain=bellNoise(uv+bellNoise(uv*.26)*3.);
 col=select(vec3f(.048,.063,.028),vec3f(.129,.096,.071),bark)*(.31+grain*grain*1.7);
 }
 col*=c.spray.w*(.48+.52*smoothstep(.05,1.65,p.y));
 let edge=(.21+.79*smoothstep(.3,11.,p.y))*max(0.,dot(n,normalize(lunarAxis)));
 return Lit(col,p,n,.54,0.,col*vec3f(.021,.041,.065)*edge);
}`
import {assemble,place} from "./cellKit.js"
export function mesh(m,lod,t){assemble(m,lod,t,t.hollowpine.batch,'hollowpine',draw)}
function draw(m,lod,t){const offset=t.transform?.[0]||[0,0,0];
 const {start,end}=t.hollowpine,r=dice(start*771+34),mid=(start+end)/2
 function pos(s,d,y=0){return [mid-s,y,route(s)+d]}
 function tri(a,b,c,l,v){for(let q of [a,b,c])m.vertex(q[0]+offset[0],q[1]+offset[1],q[2]+offset[2],q[3]||0,q[4]||0,l,v)}
 function quad(a,b,c,d,l,v){tri(a,b,c,l,v);tri(a,c,d,l,v)}
 function crown([x,y,z],a,w,h,l,v,dx=0,dz=0){let u=w*cos(a),b=w*sin(a)
  quad([x-u,y,z-b,0,1],[x+u,y,z+b,1,1],[x+u+dx,y+h,z+b+dz,1,0],[x-u+dx,y+h,z-b+dz,0,0],l,v)}
 function trunk(path,n){let last
  for(let [x,y,z,w] of path){let row=[];for(let i=0;i<n;i++){let a=i*PI*2/n;row.push([x+w*cos(a),y,z+w*sin(a)])}
   if(last)for(let i=0;i<n;i++){let j=(i+1)%n;quad(last[i],last[j],row[j],row[i],3,.74+.23*sin(i*15))}last=row}}
 for(let side of [-1,1]){
  
  function section(s){let h=1+.3*sin(s*.53+side)+.35*sin(s*.14);return [pos(s,6.4*side,-.105),pos(s,8*side,.24*h),pos(s,13*side,.5*h),pos(s,20*side,h),pos(s,23*side,-.15)]}
  let prev=section(start)
  for(let s=start;s<end;){s=Math.min(end,s+1);let row=section(s);for(let i=0;i<4;i++)quad(prev[i],row[i],row[i+1],prev[i+1],4,.52+r()*.4);prev=row}
  for(let s=start+r()*2;s<end;s+=1.26+r()*2.2){
   let depth=12+r()*9,at=pos(s,side*depth,-.14),a=r()*PI,h=10+r()*11+3*sin(.14*s+side),w=Math.min(4.7,h*(.115+.123*r())),v=.37+.41*r()
   for(let i=0;i<2;i++)crown(at,a+i*1.57,w,h,r()<.49?0:1,v)
  }
  for(let s=start+1+r()*3;s<end;s+=4+r()*5){
   let [x,y,z]=pos(s,side*(10.9+r()*1.4)),a=PI*r(),h=7+r()*7,dx=r()*1.6-.8,dz=side*(r()-.35),w=.28+r()*.34
   let fork=[x+dx,3.1,z+dz,w*.61]
   trunk([[x,-.19,z,w*1.7],[x+.13,.68,z,w],[x-.12,1.72,z,w*.84],fork,[x+dx*.61,h*.71,z+dz,w*.34],[x+dx,h,z+dz,.035]],6)
   for(let j=0;j<6;j++){
    let b=a+j*2.39,u=cos(b),v=sin(b),Y=4+r()*(h-4),X=x+dx+u*2.04,Z=z+dz+v*2.04
    trunk([fork,[X-u*.62,3.65,Z-v*.62,.115],[X+v*.37,Y*.51+1.87,Z,.074],[X,Y,Z,.018]],4)
    let H=2.2+r()*2.5
    for(let k=0;k<2;k++)crown([X,Y-H*.67,Z],b+k*1.57,1.48,H,2,.47+.62*r(),u*.48,v*.48)
   }
  }
  for(let s=start+r();s<end;s+=.49+r()*.89){
   let h=.69+r()**2*1.66+.32*sin(.33*s+side),a=PI*r(),base=pos(s,side*(7.68+r()*1.13),-.09)
   for(let i=0;i<3;i++)crown(base,a+i*1.04,.52+.66*r(),h,2,.64+r()*.88,.28*cos(a),.28*sin(a))
   let back=pos(s,side*(10.5+r()*3.5),.02);crown(back,r()*2,2.31,h+1.4,2,.51)
  }
 }
}

;$run.rule=2;$module("hollowpine.js",$m,{"game":true});
