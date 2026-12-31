import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./polygon.js";$run.rule=3;import {build,material} from "./mesh/mesh.js"
import {finishPass} from "./finish.js"
export {attributes} from "./mesh/mesh.js"
import {capture} from "./octSource.js"
export const shader=capture(material({}, {},0,{fragment:finishPass.fragment.replace('let p173=coord104*vec2f(1.,-1.);','let p173=select(coord104*vec2f(1.,-1.),c.uv-vec2f(.5),polygon_atlas291(c.thing)>0.);')+`
if(polygon_atlas291(c.thing)==2.){let q291=vec2u(floor(c.uv*32.));s.color=select(vec3f(.035,.07,.12),vec3f(.75,.94,.96),((q291.x+q291.y)%2u)==0u);s.metalness=0.;s.roughness=.85;s.emissive=vec3f(0.);}`}))
export const schema={points:"f32[]",faces:"u16[]",side288:"u8[]",uv288:"f32[]",atlas291:"u8"}
export function cube(){return Array.from({length:24},(_,i)=>(Math.floor(i/3)&(1<<(i%3)))?.5:-.5)}
export const base=[2,6,7,3,0,1,5,4,4,5,7,6,0,2,3,1,0,4,6,2,1,3,7,5]
export function mesh(m,l,t){let a=t.polygon.points,f=t.polygon.faces;build(m,g=>{g.color(null).flat();for(let j=0;j<f.length;j+=4){let c=t.polygon.side288[j/4];g.color([null,"#e9a84c","#29bcac","#27334b"][c]??null).metalness(c===1?.75:0).roughness(c===1?.29:.7);g.quad(...[0,1,2,3].map(k=>{let i=f[j+k]*3;let uv=t.polygon.uv288,b=2*(j+k);return uv.length>=b+2?[a[i],a[i+1],a[i+2],uv[b],uv[b+1]]:[a[i],a[i+1],a[i+2]]}))}})}



export function atlas291(p,a,centre,lid,gap,cut){
 if(a.faces.length!==6||a.fault.size||a.flip.size)return
 let pts=p.points||cube(),f=a.faces,uv=[],len=(v,w)=>Math.hypot(...[p.w,p.h,p.d].map((s,i)=>s*(pts[v*3+i]-pts[w*3+i]))),sizes=f.map(h=>h.ids.map((v,i)=>len(v,h.ids[(i+1)%4])))
 for(let j=0;j<6;j++){let [w,h,u,v]=sizes[j],q=f[j].ids;if(!(w*h>1e-9)||Math.abs(w-u)+Math.abs(h-v)+Math.abs(Math.hypot(w,h)-len(q[0],q[2]))+Math.abs(Math.hypot(w,h)-len(q[1],q[3]))>1e-6)return}
 let [w,h]=sizes[centre];uv[centre]=[[0,0],[w,0],[w,h],[0,h]]
 function attach(j,i){let b=f[j].ids[i],c=f[j].ids[(i+1)%4],k=f.findIndex((v,t)=>t!==j&&v.ids.includes(b)&&v.ids.includes(c));if(k<0||uv[k])return -1
 let m=f[k].ids.indexOf(c);if(f[k].ids[(m+1)%4]!==b)return -1
 let A=uv[j][i],B=uv[j][(i+1)%4],r=sizes[k][(m+1)%4]/sizes[j][i],shift=([x,y])=>[x+(B[1]-A[1])*r,y-(B[0]-A[0])*r];uv[k]=[];[B,A,shift(A),shift(B)].forEach((v,i)=>uv[k][(i+m)%4]=v);return k}
 let top;for(let i=0;i<4;i++){let k=attach(centre,i);if(k<0)return;if(i===lid)top=k}
 let edge=f[top].ids.indexOf(f[centre].ids[(lid+1)%4]);if(attach(top,(edge+2)%4)<0)return
 let scale,out=[];if(cut){let W=Math.max(...sizes.map(v=>v[0])),H=Math.max(...sizes.map(v=>v[1]));scale=Math.min((1024-gap*4)/(3*W),(1024-gap*3)/(2*H));sizes.forEach(([w,h],i)=>{let x=gap+(i%3)*(W*scale+gap),y=gap+Math.floor(i/3)*(H*scale+gap);out.push(x,y,x+w*scale,y,x+w*scale,y+h*scale,x,y+h*scale)})}
 else{let lo=[0,1].map(i=>Math.min(...uv.flat().map(v=>v[i]))),span=lo.map((x,i)=>Math.max(...uv.flat().map(v=>v[i]))-x);scale=(1024-gap*2)/Math.max(...span);out=uv.flat(2).map((x,i)=>gap+(x-lo[i%2])*scale)}
 return {uv288:out.map(x=>x/1024),atlas291:1,density291:scale}
}
export function mask289(p,a,pick){
 let faces=a.faces.map((h,j)=>+pick.has(j)),points=Array((p.points||cube()).length/3).fill(0),corners=[]
 a.faces.forEach((h,j)=>h.ids.forEach(v=>{corners.push(faces[j]);if(faces[j])points[v]=1}))
 return {faces,points,corners}
}
export function slide289(p,a,j,ratio){
 let ring=p.rings289?.[j],h=a.faces[j];if(!ring||!h||!p.uv288||ratio<.1||ratio>.9)return
 let {rim,inner,walls}=ring,ids=inner.concat(rim),pt=v=>[p.w,p.h,p.d].map((s,k)=>s*p.points[v*3+k]),xyz=ids.map(pt)
 if(!h.ids.every((v,k)=>v===inner[k])||!walls.every((w,i)=>{let b=(i+1)%4;return a.faces[w]?.ids.join()===[rim[i],rim[b],inner[b],inner[i]].join()}))return
 if(xyz.some(v=>Math.abs(v.reduce((s,x,k)=>s+(x-h.pos[k])*h.normal[k],0))>1e-6))return
 if(a.faces.some((f,i)=>i!==j&&!walls.includes(i)&&f.ids.some(v=>inner.includes(v))))return
 let points=p.points.slice(),uv288=p.uv288.slice(),outer=walls.map(w=>uv288.slice(w*8,w*8+2))
 for(let i=0;i<4;i++){
 for(let k=0;k<3;k++){let get=v=>p.points[v*3+k];points[3*inner[i]+k]=ratio*get(rim[i])+(1-ratio)*rim.reduce((s,v)=>s+get(v)/4,0)}
 for(let k=0;k<2;k++){let c=ratio*outer[i][k]+(1-ratio)*outer.reduce((s,t)=>s+t[k]/4,0);uv288[j*8+i*2+k]=uv288[walls[i]*8+6+k]=uv288[walls[(i+3)%4]*8+4+k]=c}}
 return {points,uv288}
}
export function region288(p,a,pick,mode,depth,paint){
 let rings289={...p.rings289}
 let points=(p.points||cube()).slice(),faces=(p.faces||base).slice(),ink=faces.map((_,i)=>p.side288?.[i>>2]||0).filter((_,i)=>!(i%4)),uv=Array.from({length:faces.length*2},(_,i)=>p.uv288?.[i]??[0,1,1,1,1,0,0,0][i%8]),size=[p.w,p.h,p.d]
 if(!pick.size||a.fault.size||a.flip.size||size.some(s=>s<=0)||points.length/3+4*pick.size>65535||faces.length+16*pick.size>65532)return
 let edge=new Map(),dirs=new Map(),copies=new Map(),key=(i,j)=>Math.min(i,j)+':'+Math.max(i,j)
 for(let j of pick){let h=a.faces[j];if(!h||new Set(h.ids).size!==4)return
 h.ids.forEach((v,i)=>{let k=key(v,h.ids[(i+1)%4]);edge.set(k,(edge.get(k)||0)+1);let d=dirs.get(v)||[0,0,0];dirs.set(v,d.map((x,i)=>x+h.normal[i]))})}
 for(let j of pick){let h=a.faces[j],ids=h.ids,old=uv.slice(j*8,j*8+8),q=[]
 for(let v of ids){let k=mode===1||mode===2?j+':'+v:v
 if(!copies.has(k)){let dir=mode===1?h.normal:dirs.get(v),len=Math.hypot(...dir);if(!len&&mode===0)return
 copies.set(k,points.length/3);for(let i=0;i<3;i++){let x=points[v*3+i];points.push(mode===2?x*.55+.45*h.pos[i]/size[i]:mode===3?x:x+depth*dir[i]/len/size[i])}}
 q.push(copies.get(k))}
 let inner=mode===2?old.map((x,i)=>.55*x+.45*(old[i%2]+old[i%2+2]+old[i%2+4]+old[i%2+6])/4):old
 faces.splice(j*4,4,...q);uv.splice(j*8,8,...inner)
 delete rings289[j];if(mode===2)rings289[j]={rim:ids,inner:q,walls:[0,1,2,3].map(k=>faces.length/4+k)};if(mode===3)continue
 for(let i=0;i<4;i++){let b=(i+1)%4;if(!mode&&edge.get(key(ids[i],ids[b]))===2)continue
 faces.push(ids[i],ids[b],q[b],q[i]);ink.push(mode===2?ink[j]:paint)
 if(mode===2){for(let [src,k] of [[old,i],[old,b],[inner,b],[inner,i]])uv.push(src[2*k],src[2*k+1])}else uv.push(0,1,1,1,1,0,0,0)}
 }
 return {points,faces,side288:ink,uv288:uv,rings289}
}

export function quad(p,j){let a=p.points||cube();return (p.faces||base).slice(j*4,j*4+4).map(i=>a.slice(i*3,i*3+3))}
export function center(p,j){let q=quad(p,j);return [0,1,2].map(k=>q.reduce((s,v)=>s+v[k]/4,0))}


function kernel278(q){
 let best=0,P,cross
 for(let k=0;k<3;k++){
 let A=q.map(v=>[v[k],v[(k+1)%3]]),area=A.reduce((s,[x,y],i)=>s+x*A[(i+1)%4][1]-y*A[(i+1)%4][0],0)
 if(Math.abs(area)>best){best=Math.abs(area);P=A;cross=(a,b,c)=>Math.sign(area)*((b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]))}}
 if(best<1e-10)return null
 let edges=P.map((a,i)=>v=>cross(a,P[(i+1)%4],v)),eps=best*1e-7
 let reflex=edges.map((f,i)=>f(P[(i+2)%4])).filter(x=>x<0)
 if(!reflex.length)return q[0].map((_,k)=>q.reduce((a,v)=>a+v[k]/4,0))
 if(reflex.length!==1)return null
 let R=q.slice(),proj=v=>{let i=q.indexOf(v);return i>=0?P[i]:v.slice(3)}
 for(let f of edges){let next=[];R.forEach((a,i)=>{let b=R[(i+1)%R.length],u=f(proj(a)),v=f(proj(b));if(u>=0)next.push(a);if((u<0)!==(v<0)){let A=[...a.slice(0,3),...proj(a)],B=[...b.slice(0,3),...proj(b)];next.push(A.map((x,k)=>x+(B[k]-x)*u/(u-v)))}});R=next}
 if(R.length<3)return null
 let avg=k=>R.reduce((s,v)=>s+v[k]/R.length,0),m=[0,1].map(k=>R.reduce((s,v)=>s+proj(v)[k]/R.length,0));return edges.every(f=>f(m)>eps)?[0,1,2].map(avg):null
}
export function extend(p,j,d,scale){let q=quad(p,j),c=scale<1?kernel278(q):center(p,j),s=[p.w,p.h,p.d],a=q[1].map((v,i)=>(v-q[0][i])*s[i]),b=q[3].map((v,i)=>(v-q[0][i])*s[i]),n=a.map((_,i)=>a[(i+1)%3]*b[(i+2)%3]-a[(i+2)%3]*b[(i+1)%3]),len=Math.hypot(...n);if(!c||len<1e-6)return
 let v=p.points=p.points||cube(),f=p.faces=p.faces||base.slice(),start=v.length/3,old=f.slice(j*4,j*4+4)
 for(let i=0;i<4;i++){let next=(i+1)%4;v.push(...q[i].map((x,k)=>c[k]+(x-c[k])*scale+d*n[k]/len/s[k]));f.push(old[i],old[next],start+next,start+i);f[j*4+i]=start+i}
}
export function mirrorMesh(p,k){let pts=p.points=p.points||cube(),f=p.faces=p.faces||base.slice();for(let i=k;i<pts.length;i+=3)pts[i]=-pts[i];for(let i=0;i<f.length;i+=4){let j=f[i+1];f[i+1]=f[i+3];f[i+3]=j}}
export function flattenFace(p,j,k){let c=center(p,j),a=p.points=p.points||cube();for(let v of (p.faces||base).slice(j*4,j*4+4))a[3*v+k]=c[k]}


export function hitSurface(p,o,d,probe){
 const f=p.faces||base,v=p.points
 let best=Infinity
 for(let j=0;j<f.length;j+=4)for(let t=1;t<=2;t++){
  let a=3*f[j],b=3*f[j+t],c=3*f[j+t+1]
  let x=v[b]-v[a],y=v[b+1]-v[a+1],z=v[b+2]-v[a+2],u=v[c]-v[a],w=v[c+1]-v[a+1],r=v[c+2]-v[a+2]
  let px=d[1]*r-d[2]*w,py=d[2]*u-d[0]*r,pz=d[0]*w-d[1]*u,det=x*px+y*py+z*pz
  if(Math.abs(det)<1e-10)continue
  let i=o[0]-v[a],k=o[1]-v[a+1],l=o[2]-v[a+2],s=(i*px+k*py+l*pz)/det
  if(s<0||s>1)continue
  let h=k*z-l*y,m=l*x-i*z,n=i*y-k*x,q=(d[0]*h+d[1]*m+d[2]*n)/det
  if(q<0||q+s>1)continue
  let dist=(u*h+w*m+r*n)/det
  if(dist>=0&&dist<best){best=dist;if(probe)probe.index=j/4}
 }
 return best
}

;$run.rule=2;$module("polygon.js",$m,{"game":true});
