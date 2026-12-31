import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./topology163.js";$run.rule=3;import {cube,base} from "./polygon.js"
const sub=(a,b)=>a.map((x,i)=>x-b[i]),cross=(a,b)=>a.map((_,i)=>a[(i+1)%3]*b[(i+2)%3]-a[(i+2)%3]*b[(i+1)%3]),dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0)
export function inspect163(p){
 let a=p.points||cube(),f=p.faces||base,pt=i=>[p.w,p.h,p.d].map((s,j)=>s*a[3*i+j]),edges=new Map(),faces=[],fault=new Set(),flip=new Set(),border=[]
 for(let i=0;i<f.length;i+=4){let ids=f.slice(i,i+4),[v,x,y,z]=ids.map(pt),u=cross(sub(x,v),sub(y,v)),w=cross(sub(y,v),sub(z,v)),n=u.map((t,j)=>t+w[j]),l=Math.hypot(...n),j=i/4
 if(l<1e-9)fault.add(j)
 faces.push({ids,pos:v.map((t,k)=>(t+x[k]+y[k]+z[k])/4),normal:n.map(t=>t/(l||1)),area:(Math.hypot(...u)+Math.hypot(...w))/2,vol:dot(v,n),adj:[]})
 ids.forEach((b,i)=>{let c=ids[(i+1)%4],k=Math.min(b,c)+':'+Math.max(b,c);if(!edges.has(k))edges.set(k,[]);edges.get(k).push({b,c,j})})}
 for(let e of edges.values()){let [u,v]=e;if(e.length===1){border.push(u);faces[u.j].open=true}else if(e.length>2)e.forEach(x=>fault.add(x.j));else{faces[u.j].adj.push([v.j,u.b===v.b]);faces[v.j].adj.push([u.j,u.b===v.b])}}
 let signs=[];faces.forEach((_,i)=>{if(signs[i])return;let q=[i],vol=0,open=false;signs[i]=1;for(let k of q){let h=faces[k];vol+=signs[k]*h.vol;open||=h.open;for(let [j,rev] of h.adj){let s=rev?-signs[k]:signs[k];if(!signs[j]){signs[j]=s;q.push(j)}else if(signs[j]!==s)fault.add(j)}}let reverse=open?q.filter(j=>signs[j]<0).length>q.length/2:vol<0;for(let j of q)if((signs[j]<0)!==reverse)flip.add(j)})
 let loops=[],next=new Map(border.map(e=>[e.b,e.c]));if(next.size===border.length&&!fault.size&&!flip.size)while(next.size){let b=next.keys().next().value,path=[],c=b;do{path.push(c);let d=next.get(c);next.delete(c);c=d}while(next.has(c));if(c===b&&path.length>=3)loops.push(path)}
 function bridge(t){if(loops.length!==2)return;let [a,b]=loops,n=a.length;if(b.length!==n||a.some(i=>b.includes(i)))return;let out=f.slice();for(let i=0;i<n;i++){let x=a[i],y=a[(i+1)%n],z=b[(t+n-i)%n],w=b[(t+2*n-i-1)%n];if(edges.has(Math.min(x,z)+':'+Math.max(x,z)))return;out.push(y,x,z,w)}return out}
 return {faces,flip,fault,loops,bridge,openEdges:border.length}
}
export function weld163(p,t){let v=p.points||cube(),f=p.faces||base,a=[],idx=[],bins=new Map(),s=[p.w,p.h,p.d];for(let i=0;i<v.length;i+=3){let b=s.map((u,j)=>Math.floor(v[i+j]*u/t)),k=-1;for(let j=0;j<27&&k<0;j++){let key=b.map((u,m)=>u+Math.floor(j/3**m)%3-1).join();for(let n of bins.get(key)||[])if(Math.hypot(...s.map((u,m)=>(v[i+m]-a[n*3+m])*u))<=t){k=n;break}}if(k<0){k=a.length/3;a.push(...v.slice(i,i+3));if(!bins.has(b.join()))bins.set(b.join(),[]);bins.get(b.join()).push(k)}idx.push(k)}let out=f.map(i=>idx[i]);for(let j=0;j<out.length;j+=4)if(new Set(out.slice(j,j+4)).size<4)return null;return {points:a,faces:out,count:(v.length-a.length)/3}}

;$run.rule=2;$module("topology163.js",$m,{"game":true});
