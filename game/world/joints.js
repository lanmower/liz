import{adds as $adds,run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./joints.js";$run.rule=3;const $z=(v)=>{$run.add=0;return v};import {apply186} from "./keys186.js"
export function candidates(list,p){let excluded=new Set([p.id]);for(let change=true;change;){change=false;for(let q of list)if(excluded.has(q.parent)&&!excluded.has(q.id)){excluded.add(q.id);change=true}}return list.filter(q=>!excluded.has(q.id)&&q.k!==6)}
export function pose(list,objects,t,dt){
 let index=new Map(list.map((p,i)=>[p.id,i])),done=new Set()
 function apply(i){let p=list[i],o=objects[i];if(!o||done.has(i))return;done.add(i);if(p.keys186)apply186(o,p.keys186,t+dt)
 let j=index.get(p.parent),b=objects[j],q=list[j];if(b){apply(j);let a=b.rotation.y-q.r*Math.PI/180,c=Math.cos(a),s=Math.sin(a),x=p.x-q.x,z=p.z-q.z
 let prev=o.jointOffset||[0,0,0,0],next=[b.at.x+c*x+s*z-p.x,b.at.y-q.y-q.h/2,b.at.z+c*z-s*x-p.z,a];$z(o.at.x+=$adds(next[0]-prev[0]));$z(o.at.y+=$adds(next[1]-prev[1]));$z(o.at.z+=$adds(next[2]-prev[2]));$z(o.rotation.y+=$adds(next[3]-prev[3]));o.jointOffset=next}
 if(p.pose&&p.skin81&&p.points&&o.polygon){let [dx,dy,dz,turn,period]=p.pose,f=.5-.5*Math.cos((t+dt)*Math.PI*2/period),a=turn*f*Math.PI/180,c=Math.cos(a),s=Math.sin(a),u=p.r*Math.PI/180,tx=(dx*Math.cos(u)-dz*Math.sin(u))*f,tz=(dx*Math.sin(u)+dz*Math.cos(u))*f,v=p.points,out=v.slice()
 for(let j=0;j<v.length;j+=3){let weights=p.w312?.length===v.length/3?p.w312[j/3]:null,w=weights?weights[1]/100:Math.max(0,Math.min(1,(v[j+1]+.5)*p.skin81)),x=v[j]*p.w,z=v[j+2]*p.d;out[j]+=w*((c-1)*x+s*z+tx)/p.w;out[j+1]+=w*f*dy/p.h;out[j+2]+=w*((c-1)*z-s*x+tz)/p.d
 if(weights&&weights[2]){let h=weights[2]/100,r=f*Math.PI/3,y=v[j+1]*p.h;out[j+1]+=h*((Math.cos(r)-1)*y-Math.sin(r)*z+.35*f*p.h)/p.h;out[j+2]+=h*(Math.sin(r)*y+(Math.cos(r)-1)*z)/p.d}}o.polygon.points=out;return}
 if(p.pose){let [x,y,z,r,d]=p.pose,k=Math.PI*2/d,f=.5*(Math.cos(t*k)-Math.cos((t+dt)*k));$z(o.at.x+=$adds(x*f));$z(o.at.y+=$adds(y*f));$z(o.at.z+=$adds(z*f));$z(o.rotation.y+=$adds(r*f*Math.PI/180))}}
 for(let i=0;i<list.length;i++)apply(i)
}

;$run.rule=2;$module("joints.js",$m,{"game":true});
