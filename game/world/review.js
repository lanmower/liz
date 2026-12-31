import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./review.js";$run.rule=3;import {dry83} from "./script83.js"
export function findings(doc){let issues=[],a=doc.list,add=(why,target)=>issues.push({why,target});if(!a.some(p=>p.k===6))add('Missing start',-1);for(let [i,p] of a.entries()){
 if(Math.max(Math.abs(p.x),Math.abs(p.z))>23)add('Outside floor',i)
 if(p.hidden)add('Hidden in editor only',i)
 if(![p.x,p.y,p.z,p.r,p.h,p.d,p.w].every(Number.isFinite)||Math.min(p.h,p.d,p.w)<=0)add('Invalid transform',i)
 if(p.check30&&a.some((q,j)=>j<i&&q.check30===p.check30))add('Duplicate checkpoint',i)
 if(p.points){let f=p.faces||[];if(p.points.length%3||f.length%4||f.some(j=>j<0||3*j>=p.points.length))add('Invalid mesh index',i)
 else if(f.some((j,k)=>k%4===0&&new Set(f.slice(k,k+4)).size!==4))add('Collapsed face',i)
 else if(p.points.some(v=>!Number.isFinite(v)))add('Invalid vertex',i)
 else {let v=p.points;for(let j=0;j<f.length;j+=4){let bad=false;for(let k=1;k<3;k++){let d=t=>[0,1,2].map(u=>v[f[j+t]*3+u]-v[f[j]*3+u]),b=d(k),c=d(k+1);if(Math.hypot(...b.map((_,r)=>b[(r+1)%3]*c[(r+2)%3]-b[(r+2)%3]*c[(r+1)%3]))<1e-8)bad=true}if(bad){add('Degenerate triangle',i);break}}}}
 if(p.parent){let seen=new Set([p.id]),q=p;while(q?.parent){if(seen.has(q.parent)){add('Parent cycle',i);break}seen.add(q.parent);q=a.find(v=>v.id===q.parent)}}
 if(p.pose&&p.pose[1]+p.y<0||p.motion?.axis===1&&p.y+p.motion.amount<0)add('Motion below floor',i)
 if(p.parent&&!a.some(q=>q.id===p.parent))add('Parent missing',i)
 if(p.k===6&&a.some(q=>!q.ghost&&q.k!==6&&!(q.role50??(q.k===5||q.k===7))&&Math.abs(q.x-p.x)<q.w*.5&&Math.abs(q.z-p.z)<q.d*.5&&q.y+q.h>p.y+.4&&q.y<p.y+2))add('Start may overlap',i)
}let idx=a.findIndex(p=>p.k===6),sum=a.reduce((n,p)=>(p.role50??(p.k===5?1:0))===1?n+(p.value||1):n,0)
 if(idx>=0){if(doc.game50===2&&!sum)add('Missing pickup',idx);if((!doc.game50||doc.game50===2)&&doc.goal>sum)add('Goal exceeds pickups',idx);if(doc.game50===3&&!a.some(p=>p.role50===3))add('Missing finish',idx);if(doc.clock34&&!sum&&(!doc.game50||doc.game50===2))add('Timer needs pickups',idx)}
 for(let r of doc.rules||[]){let i=a.findIndex(p=>p.id===r.from);if(i>=0&&!a.some(p=>p.id===r.to))issues.unshift({why:'Missing #'+r.to+' · owner #'+r.from,target:i,owner183:r.from})
 if(r.script83){let [err]=dry83(r.script83,a[i]);if(err)add('Script · '+err,i)}
 for(let [j,[op,k,v]] of (r.code||[]).entries()){
 if((op===11||op===12)&&!v)add('Zero divisor · line '+(j+1),i)
 if((op===6||op===23)&&(v<1||v>r.code.length))add('Jump outside program · '+(j+1),i)
 if((op===6||op===23)&&v===j+1)add('Self loop · line '+(j+1),i)
 if(op>=21&&(v<1||v>8))add('Slot must be 1–8 · '+(j+1),i)
 }}return issues}

;$run.rule=2;$module("review.js",$m,{"game":true});
