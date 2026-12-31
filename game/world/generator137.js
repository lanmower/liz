import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./generator137.js";$run.rule=3;export function generate(g,p){
 let points=[],faces=[],u=g.u,v=g.v
 if(g.kind===2){
 let curve=t=>3*t*(1-t)*((1-t)*g.start160+t*g.end160),lengths=[0],n=g.n;
 for(let i=1;i<=256;i++)lengths.push(lengths[i-1]+Math.hypot(p.h/256,p.w*(curve(i/256)-curve((i-1)/256))))
 let count=Math.max(2,Math.min(48,Math.ceil(lengths[256]/g.space160)))
 for(let j=0;j<=count;j++){let l=lengths[256]*j/count,h=1;while(h<256&&lengths[h]<l)h++;let t=(h-1+(l-lengths[h-1])/(lengths[h]-lengths[h-1]))/256,a=Math.atan2((curve(t+.001)-curve(t-.001))*p.w,p.h*.002);
 for(let i=0;i<n;i++){let rad=i*2*Math.PI/n,r=g.radius*(1+g.lobe160*Math.cos(4*rad)),u=r*Math.cos(rad),k=j*n+i,m=j*n+(i+1)%n;points.push(curve(t)+u*Math.cos(a)/p.w,t-.5-u*Math.sin(a)/p.h,r*Math.sin(rad)/p.d);if(j<count)faces.push(k,k+n,m+n,m)}}
 }else if(g.kind===0){for(let j=0;j<=v;j++)for(let i=0;i<=u;i++){let k=j*(u+1)+i;points.push(i/u-.5,0,j/v-.5);if(i<u&&j<v)faces.push(k,k+u+1,k+u+2,k+1)}}
 else {let n=g.n;for(let j=0;j<=v;j++)for(let i=0;i<n;i++){let a=i*Math.PI*2/n;points.push(Math.cos(a)*.5,j/v-.5,Math.sin(a)*.5);let k=j*n+i,l=j*n+(i+1)%n;if(j<v)faces.push(k,k+n,l+n,l)}
 if(g.cap)for(let j of [0,v]){let c=points.length/3;points.push(0,j/v-.5,0);for(let i=0;i<n;i+=2){let b=j*n,ring=[c,b+i,b+(i+1)%n,b+(i+2)%n];if(j)ring.reverse();faces.push(...ring)}}}
 for(let i=0;i<points.length;i+=3){let x=points[i],y=points[i+1],z=points[i+2];if(g.noise){let b=Math.sin((g.seed+1)*7919+i*131)*43758.5453;y+=((b-Math.floor(b))-.5)*g.noise}
 if(!g.bypass)for(let op of g.order){if(op===0){x*=1+y*g.taper;z*=1+y*g.taper}else if(op===1){let a=y*g.twist*Math.PI/180,c=Math.cos(a),s=Math.sin(a);[x,z]=[x*c-z*s,x*s+z*c]}else x+=g.bend*y*y}
 points[i]=x;points[i+1]=y;points[i+2]=z}
 let q={...p,points,faces};if(g.kind===1)q.w=q.d=g.radius*2
 let bounds=[q.w,q.h,q.d].map((a,i)=>{let b=points.filter((v,j)=>j%3===i);return ((Math.max(...b)-Math.min(...b))*a).toFixed(2)})
 return {q,bounds}
}

;$run.rule=2;$module("generator137.js",$m,{"game":true});
