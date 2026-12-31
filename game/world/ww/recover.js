import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./recover.js";$run.rule=3;import { hAt } from "./course3.js";
import { drive } from "./policy.js";



function status(a,k){
 const o=k*36,r=k*108,x=a.p[o+33],z=a.p[o+35];
 return {x,z,chest:a.p[o+1]-hAt(a.course,x,z),upright:a.RM[r+4]};
}
const down=b=>b.chest<.8||b.upright<.4;
export const fallen=(a,k)=>down(status(a,k));
export const lost=(a,k)=>a.p[k*36+34]<-1.2;

export function recover(a,k,nets,cyan,out,mem){
 const b=status(a,k);
 mem.elapsed=(mem.elapsed||0)+1;
 if(lost(a,k)||mem.elapsed>720)return 'stuck';
 if(mem.returning&&down(b)){
   mem.returning=false;mem.last=null;mem.age=0;
 }
 if(!mem.returning){
   mem.age=(mem.age||0)+1;
   if(mem.age>300)return 'stuck';
   if(b.chest>1.2&&b.upright>.9){mem.returning=true;mem.last=null;}
 }
 if(mem.returning){
   const p=cyan(1).p[11];
   if(Math.hypot(b.x-p[0],b.z-p[2])<.20&&b.upright>.75)return 'done';
 }
 drive(a,k,mem.returning?nets.follow:nets.rise,cyan,out,mem);
 return mem.returning?'returning':'rising';
}

;$run.rule=2;$module("ww/recover.js",$m,{"game":true});
