import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./layout.js";$run.rule=3;export function arrange(group,axis,action){
 if(group.length<2)return
 const bounds=new Map()
 for(let p of group){
  const a=p.r*Math.PI/180,c=Math.cos(a),s=Math.sin(a)
  let lo=Infinity,hi=-Infinity
  if(p.points?.length){for(let j=0;j<p.points.length;j+=3){let x=p.points[j]*p.w,y=p.points[j+1]*p.h,z=p.points[j+2]*p.d,v=axis==='x'?x*c+z*s:axis==='y'?y:z*c-x*s;lo=Math.min(lo,v);hi=Math.max(hi,v)}}
  else{hi=(axis==='y'?p.h:axis==='x'?p.w*Math.abs(c)+p.d*Math.abs(s):p.w*Math.abs(s)+p.d*Math.abs(c))/2;lo=-hi}
  bounds.set(p,[(hi-lo)/2,p[axis]+(axis==='y'?p.h/2:0)+(hi+lo)/2])
 }
 const extent=p=>bounds.get(p)[0],mid=p=>bounds.get(p)[1]
 const list=[...group].sort((a,b)=>mid(a)-mid(b)),lo=Math.min(...list.map(p=>mid(p)-extent(p))),hi=Math.max(...list.map(p=>mid(p)+extent(p))),first=mid(list[0]),last=mid(list[list.length-1]);
 let cursor=lo,gap=(hi-lo-list.reduce((v,p)=>v+extent(p)*2,0))/(list.length-1)
 list.forEach((p,i)=>{let e=extent(p),m=mid(p),goal=[lo+e,(lo+hi)/2,hi-e,first+i*(last-first)/(list.length-1),cursor+e,hi+lo-m][action];cursor+=2*e+gap;if(!p.locked)p[axis]+=goal-m})
}

;$run.rule=2;$module("layout.js",$m,{"game":true});
