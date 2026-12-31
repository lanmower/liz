import{drop as $drop,module as $module}from"../../spawn/core/world.mjs";import{run as $run}from"../../spawn/core/run.mjs";import*as $m from"./folioDelta.js";$run.rule=3;
const json=JSON.stringify, equal=(a,b)=>a===b||json(a)===json(b)
const keys=(a,b)=>new Set([...Object.keys(a),...Object.keys(b)])
export function parse(s){try{return JSON.parse(s)}catch{return null}}
export function valid(d,k){
 if(!Array.isArray(d?.list)||d.list.length>2500||new Set(d.list.map(p=>p?.id)).size!==d.list.length)return false
 if(!d.list.every(p=>Number.isSafeInteger(p?.id)&&p.id>0&&[p.x,p.y,p.w,p.h,p.r,p.c].every(Number.isFinite)&&p.w>0&&p.h>0&&Number.isInteger(p.k)&&p.k>=0&&p.k<10&&(k!==0||Number.isFinite(p.z)&&p.d>0)))return false
 if(k===0){if(!Array.isArray(d.rules)||d.list.filter(p=>p.k===6).length>1)return false
 let by=new Map(d.list.map(p=>[p.id,p]));for(let p of d.list){if(p.points&&(!Array.isArray(p.points)||p.points.length%3||!p.points.every(Number.isFinite)))return false
 if(p.faces&&(!Array.isArray(p.faces)||p.faces.length%4||p.faces.some(i=>!Number.isInteger(i)||i<0||i*3>=(p.points?.length||24))))return false
 let q=p,n=0;while(q.parent){if(++n>d.list.length||!(q=by.get(q.parent)))return false}}
 }return true
}

export function diff(a,b){let out=[]
 function compare(x,y,id){for(let key of keys(x,y)){
 if(!id&&(key==='list'||key==='next'))continue
 if(!equal(x[key],y[key]))out.push([id,key,x[key]===undefined?[]:[x[key]],y[key]===undefined?[]:[y[key]]])}}
 compare(a,b,0);let m=new Map(a.list.map(p=>[p.id,p])),n=new Map(b.list.map(p=>[p.id,p]))
 for(let [id,p] of m){if(n.has(id))compare(p,n.get(id),id);else out.push([id,'',[p],[],a.list.indexOf(p)])}
 for(let [id,p] of n)if(!m.has(id))out.push([id,'',[],[p],b.list.indexOf(p)])
 let x=a.list.filter(p=>n.has(p.id)).map(p=>p.id),y=b.list.filter(p=>m.has(p.id)).map(p=>p.id)
 if(!equal(x,y))out.push([0,'list',[x],[y]])
 return out
}
export function invert(ops){return ops.map(([i,k,a,b,j])=>[i,k,b,a,j])}
export function combine(base,ops,force=false){let d=parse(json(base)),m=new Map(d.list.map(p=>[p.id,p])),bad=[]
 for(let op of ops){let [id,k,old,want,index]=op,obj=id?m.get(id):d
 if(['__proto__','prototype','constructor','id','next'].includes(k))throw Error('reserved')
 let order=k==='list'&&!id,val=order?d.list.map(p=>p.id).filter(i=>old[0].includes(i)):k?obj?.[k]:obj
 let now=val===undefined?[]:[val];if(equal(now,want))continue
 if((id&&k&&!obj)||!force&&!equal(now,old)){bad.push([id,k,now,want,index]);continue}
 if(order){let sorted=want[0].map(i=>m.get(i)).filter(Boolean);let set=new Set(sorted);d.list=d.list.map(p=>set.has(p)?sorted.shift():p)}
 else if(!k){if(obj){d.list.splice(d.list.indexOf(obj),1);m.delete(id)}if(want.length){d.list.splice(Math.min(index??d.list.length,d.list.length),0,want[0]);m.set(id,want[0])}}
 else if(want.length)obj[k]=want[0];else $drop(obj, k)
 }return {d,bad}
}

export function link300(d){
 let by=new Map(d.list.map(p=>[p.id,p]))
 for(let r of d.rules||[])if(!by.has(r.from)||!by.has(r.to))return 5
 for(let p of d.list){
 if(p.family&&by.get(p.family)?.family!==p.family||p.parent&&!by.has(p.parent))return 6
 for(let k of ['image','imageB']){let g=p.graph101,id=g?.[k+'Ref264'];if(!id)continue
 let src=d.pool264?.[id];if(!Array.isArray(src)||!equal(src,g[k]))return 7}
 }return 0
}
export function short(v){if(!v.length)return 'absent';let a=v[0];return Array.isArray(a)?a.length+' entries':typeof a==='object'&&a?'#'+(a.id||'data'):String(a).slice(0,28)}

;$run.rule=2;$module("folioDelta.js",$m,{"game":true});
