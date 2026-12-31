import{adds as $adds,run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./keys186.js";$run.rule=3;const $z=(v)=>{$run.add=0;return v};export function sample186(keys,t){
 if(!keys?.length)return 0
 let a=keys[0];if(t<=a[0])return a[1]
 for(let b of keys.slice(1)){
 if(t<=b[0]){let d=b[0]-a[0],u=(t-a[0])/d,v=1-u;return a[1]*v*v*(1+2*u)+b[1]*u*u*(1+2*v)+d*u*v*(a[3]*v-b[2]*u)}a=b}
 return a[1]
}
export function parts186(bank,i,t){let w=(bank.mix||0)/100;return [sample186(bank[0]?.[i],t)*(1-w),sample186(bank[1]?.[i],t)*w]}
export function apply186(o,bank,t){let last=o.prev186||[0,0,0,0],values=[];for(let i=0;i<4;i++){let [a,b]=parts186(bank,i,t),v=a+b;values.push(v);if(i===3)$z(o.rotation.y+=$adds((v-last[i])*Math.PI/180));else $z(o.at['xyz'[i]]+=$adds(v-last[i]))}o.prev186=values}

;$run.rule=2;$module("keys186.js",$m,{"game":true});
