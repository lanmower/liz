import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./recovery174.js";$run.rule=3;export function recovery174(p,d){
 let bad=d.nodes.findIndex(n=>!Number.isInteger(n[0])||n[0]<0||n[0]>7)
 if(bad>=0)return {bad,op:d.nodes[bad][0]}
 if(!d.source105&&Object.keys(d.links).length){let source={};for(let k of Object.keys(d.links))source[k]=p[k]??null
 if(['rings','twist','taper'].some(k=>k in source)){source.points=p.points??null;source.faces=p.faces??null}
 return {source}}
 return null
}
export function replace174(d,r,op){d.nodes[r.bad][0]=op;d.nodes[r.bad][4]=0}

;$run.rule=2;$module("recovery174.js",$m,{"game":true});
