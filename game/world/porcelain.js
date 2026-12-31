import{pointer}from"../../spawn/device/device.mjs";import{gpu}from"../../spawn/draw/gpu.mjs";import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./porcelain.js";$run.rule=3;import {flyaways} from "./flyaways.js"
import {pivots} from "./veilData.js"
export function porcelain(m,u,f,N){const $r=$run.rule,$t=$run.thing;try{
 flyaways(m)
 const v=[],idx=[],norm=[]
 for(let i=0;i<N;i++){let j=N*20+i*4,w=j+4*N;v.push([f[i*3+2],f[i*3+1],-f[i*3],f[N*3+2*i],f[N*3+2*i+1],u[j],u[j+1],u[j+2],u[j+3],u[w]/255,u[w+1]/255,u[w+2]/255,u[w+3]/255]);norm.push([0,0,0])}
 function tri(a,b,c){const A=v[a],B=v[b],C=v[c];idx.push(a,b,c);for(let i=0;i<3;i++){let j=(i+1)%3,k=(i+2)%3,q=(B[j]-A[j])*(C[k]-A[k])-(C[j]-A[j])*(B[k]-A[k]);norm[a][i]+=q;norm[b][i]+=q;norm[c][i]+=q}}
 
 const joint=i=>[pivots[i][2],pivots[i][1],-pivots[i][0]]
 for(const a of v){let [x,y,z]=a,X=Math.abs(x),r=Math.hypot(x,z)
 if(X<.306&&y<1.108&&y>.16&&r>.105){
 let theta=Math.atan2(x,-z),phase=theta*17+1.45*Math.sin(5*theta+2*y)+.44*Math.sin(21*y+theta*4)
 let w=Math.min(1,(1.108-y)*14,(y-.16)*12,(r-.105)*17,(.306-X)*14)
 let d=w*(.007*Math.sin(phase)+.003*Math.sin(phase*2+1)+.003*Math.sin(9*theta-4*y))-.006*Math.exp(-(((y-1.054)/.027)**2))
 a[0]+=x*d/r;a[2]+=z*d/r
 }
 }
 const old=new Uint16Array(u.buffer,N*28);for(let i=0;i<old.length;i+=3)tri(old[i],old[i+1],old[i+2]);
 
 for(const side of [-1,1])for(let finger=0;finger<5;finger++){
 const j=(side<0?18:45)+4*finger,t=joint(j+3),b=joint(j+2),k=joint(j+1)
 const unit=a=>{let l=Math.hypot(...a)||1;return a.map(x=>x/l)},dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0),sub=(a,b)=>b.map((x,i)=>a[i]-x),cross=([x,y,z],[a,b,c])=>[y*c-z*b,z*a-x*b,x*b-y*a]
 const along=unit(sub(t,b)),width=unit(cross(along,finger===4?[.52*side,0,-1]:[side,0,0])),out=cross(width,along)
 const target=t.map((x,h)=>x-along[h]*.008)
 let anchor,score=-1
 for(let i=0;i<N;i++){
 const a=v[i];if(a[0]*side<.39||a[1]>.937)continue
 const dist=Math.hypot(...sub(a,k));if(dist<.014)a[0]+=side*.0017*(1-dist/.014)
 let d=sub(a,target),q=dot(d,out)-76*(dot(d,width)**2+dot(d,along)**2)
 if(Math.hypot(...d)<.015&&q>score){anchor=a;score=q}
 }
 if(!anchor)continue
 const radius=finger===2?.004:finger===4?.006:.005
 for(let row=0;row<=8;row++)for(let col=0;col<=10;col++){
 const u=col/5-1,w=row/4-1,i=v.length
 const xyz=out.map((n,h)=>anchor[h]+width[h]*radius*u*(1-.17*w*w)+along[h]*.006*w*(1-.22*u*u)+n*(.0008-.0022*u*u-.0014*w*w))
 v.push([...xyz,-2,w,j+2,0,0,0,1,0,0,0]);norm.push([0,0,0]);if(row&&col){tri(i,i-1,i-11);tri(i-1,i-12,i-11)}
 }
 }
 
 const rows=[[1450,1,62,0],[1454,21,105,0],[1460,31,124,0],[1470,43,136,0],[1480,50,138,0],[1491,57,136,0],[1499,61,135,0],[1508,65,141,0],[1513,67,139,0],[1518,69,143,0],[1526,72,141,0],[1530,73,140,4],[1534,74,140,13],[1539,75,140,18],[1545,76,140,16],[1556,78,140,10],[1568,80,139,4],[1576,81,140,1],[1589,83,145,0],[1604,84,144,0],[1625,80,139,0],[1650,67,122,0],[1671,40,93,0],[1678,1,54,0]]
 const W=62,H=(rows.length-1)*3
 for(let r=0;r<=H;r++)for(let c=0;c<=W;c++){
 const k=Math.min(rows.length-2,Math.floor(r/3)),t=r/3-k
 const [y,w,d,nose]=rows[k].map((b,i)=>{let a=rows[Math.max(0,k-1)][i],e=rows[k+1][i],f=rows[Math.min(rows.length-1,k+2)][i];return .001*(b+.5*t*(e-a+t*(2*a-5*b+4*e-f+t*(3*(b-e)+f-a))))})
 const a=(c/W-.5)*Math.PI,x=w*Math.sin(a),X=Math.abs(x),G=(x0,y0,b,h)=>Math.exp(-(((X-x0)/b)**2+((y-y0)/h)**2))
 const plane=.054+(d-.054)*Math.cos(a),mid=Math.exp(-((X/.029)**2))
 const muzzle=(y<1.53&&y>1.49)?(d-.139)*(mid-1)*Math.cos(a)*Math.min(1,(y-1.49)*100,(1.53-y)*200):0
 const brow=.005*G(.03,1.59,.023,.01)-.009*G(.033,1.572,.023,.014)+.005*G(.033,1.572,.013,.006)
 const z=-plane-muzzle-brow-nose*Math.exp(-((X/.011)**2))-.006*G(.012,1.535,.006,.006)+.003*G(.009,1.531,.004,.002)-.01*G(.044,1.549,.024,.016)+.004*G(.043,1.515,.019,.018)-.002*G(.005,1.518,.005,.004)
 const ex=(X-.0342)/.0115,ey=(y-1.572-.001*ex)/.0045
 const rim=Math.abs(ey)+ex*ex
 const relief=.0022*Math.exp(-((rim-1.07)**2)*6)+.0028*Math.exp(-ex*ex-ey*ey*.42)-.0014*Math.exp(-((ey+1.92)**2)*5-ex*ex)
 
 const jaw=Math.min(1,Math.max(0,(1.519-y)/.048))**1.4*Math.cos(a)
 const Y=y-.036*jaw,Xm=x+.003*jaw
 const U=(Xm+.001)/.035,V=(Y-1.479-.008*U*U)/.042,R=Math.hypot(U,V)
 const pocket=.052*Math.min(1,Math.max(0,(1-R)*2.9))-.004*Math.exp(-(((R-1.04)*13)**2))
 const groove=.0021*G(.018,1.534,.003,.008)+.0018*G(.009,1.531,.004,.0027)
 const cheekFold=.0022*G(.023+(1.528-y)*.58,1.516,.0038,.016)-.0014*G(.026+(1.528-y)*.58,1.516,.005,.016)
 const lidFold=.00165*G(.034,1.58-.003*ex*ex,.012,.002)-.0012*G(.034,1.566+.002*ex*ex,.013,.003)
 let i=v.length;v.push([Xm,Y,z-relief+pocket+.009*jaw+groove+cheekFold+lidFold,3,0,39,0,0,0,1,0,0,0]);norm.push([0,0,0]);if(c&&r){tri(i,i-W-1,i-1);tri(i-1,i-W-1,i-W-2)}
 }
 
 for(let sign of [-1,1])for(let j=-4;j<4;j++){
  let x=(j+.5)*.0071-.001,u=(x+.001)/.035, y=1.479+.008*u*u+sign*.042*Math.sqrt(1-u*u)
  let len=(sign>0?.010:.007)+.0017*Math.sin(j*32+sign)+(Math.abs(j+.5)==2.5?.003:0)
  for(let r=0;r<=6;r++)for(let h=0;h<=10;h++){
   let a=h*Math.PI/5,t=r/6,b=[.46,.96,1,1,.96,.86,.01][r],z=-.128+.012*u*u+(sign<0?.008:0)+.0015*Math.sin(j*17)
   let i=v.length;v.push([x+.00343*b*Math.cos(a)+.0006*t*Math.sin(j),y-sign*(.002+t*len),z+.0038*b*Math.sin(a),4,t,39,0,0,0,1,0,0,0]);norm.push([0,0,0]);if(h&&r){tri(i,i-1,i-11);tri(i-1,i-12,i-11)}
  }
 }
 
 for(const [root,eye,end,width,length] of [[-6,12,41,6,269],[2,24,40,8,305],[9,34,47,10,338],[-15,-18,-46,4,246],[-32,-54,-65,12,371],[-4,19,45,2,209],[3,47,55,6,262],[14,56,63,8,285],[26,51,60,11,221],[38,64,70,10,265],[-10,-43,-57,3,194],[-21,-52,-58,11,282],[-29,-65,-74,10,230]]){
  for(let l=0;l<4;l++){
   const seed=eye*3.87+l*7.53, fine=l>=2, offset=width*(fine?(l%2?1:-1)*(1+.32*Math.cos(seed)):l?.47:-.47)
   const span=length+27*Math.sin(seed),w=fine?.42+.52*Math.abs(Math.sin(seed)):width*.61,cols=fine?1:4
   for(let i=0;i<=13;i++)for(let j=0;j<=cols;j++){
    const t=i/13,d=span*t,h=j*2/cols-1,q=Math.min(1,d/103),s=q*q*(3-2*q),tail=Math.max(0,(d-103)/(span-103))
    const x=root+(eye-root)*s+(end-eye)*tail+offset+2.4*Math.sin(seed+d*.034)+h*w*(1-t**4)+tail*4*Math.cos(d*.046+seed)
    const y=1675-d,depth=90+75*Math.sin(Math.min(1,d/80)*1.571)-.0072*x*x-12*tail+2*Math.sin(seed+d*.032)+3*(1-h*h)+5*Math.exp(-(((y-1539)/21)**2))
    let k=v.length;v.push([x*.001,y*.001,-depth*.001,-5-j/cols,t,39,0,0,0,1,0,0,0]);norm.push([0,0,0]);if(i&&j){tri(k,k-1,k-cols-1);tri(k-1,k-cols-2,k-cols-1)}
   }
  }
 }
 
 
 for(const side of [-1,1])for(let j=0;j<67;j+=(pointer.touch||gpu.benchmark>3?2:1)){
  const seed=j*8.735+side*1.35, az=-1.23+2.82*(j+.36*Math.sin(seed))/66
  const fall=.32+.092*Math.cos(seed)+.05*Math.sin(az),width=j%4===1?.0012:.0058+.002*Math.cos(seed*3)
  for(let r=0;r<=25;r++)for(let c=0;c<3;c++){
   const t=r/25,q=Math.min(1,t*2.5),a=q*1.56,u=Math.max(0,(t-.4)/.6),h=c-1
   const angle=az+.043*Math.sin(seed+t*7)*u+.075*Math.sin(q*3.14+az),b=.0025*Math.cos(seed)+.0016*(1-h*h)
   const rad=(.123+b)*Math.sin(a)+.026*u+.009*u*Math.sin(seed+t*11),off=h*width*(1-t**5)*(.41+.59*Math.sin(a))
   const x=side*(rad*Math.cos(angle)-off*Math.sin(angle))-.011*(1-q)+.002*Math.sin(az*3)*(1-q)
   const z=-.035+rad*Math.sin(angle)+off*Math.cos(angle)+.014*u+.046*Math.sin(az)*(1-q)**2
   const y=1.562+(.148+b-.008*Math.sin(az)**2*(1-q))*Math.cos(a)-u*fall
   let k=v.length;v.push([x,y,z,-5-.5*c,t,39,0,0,0,1,0,0,0]);norm.push([0,0,0]);if(r&&c){tri(k,k-1,k-3);tri(k-1,k-4,k-3)}
  }
 }
 
 for(let sign of [-1,1])for(let l=0;l<11;l++){
 const seed=l*12.99+sign,reach=.132+.04*Math.sin(seed),offset=.005*Math.sin(seed*4.12)
 for(let r=0;r<=24;r++)for(let j=0;j<2;j++){
 let t=r/24, x=.027+.042*Math.sin(1.9*t+.16)+.0013*l+offset+.004*Math.sin(seed+6*t),y=1.645-reach*t,z=-.126+.051*t*t+.006*Math.sin(seed+t*5)
 let i=v.length;v.push([sign*(x+(j-.5)*(.001+l%4*.0009)*(1-t*t)),y,z,-4,t,39,0,0,0,1,0,0,0]);norm.push([0,0,0]);if(r&&j){tri(i,i-1,i-2);tri(i-1,i-3,i-2)}
 }
 }
 for(const i of idx){$run.rule=$r;let n=norm[i],l=Math.hypot(...n)||1;$run.rule=2;m.vertex(...v[i],n[0]/l,n[1]/l,n[2]/l);$run.rule=$r;};$run.rule=$r;
}finally{$run.rule=$r;$run.thing=$t}}

;$run.rule=2;$module("porcelain.js",$m,{"game":true});
