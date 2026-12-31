import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./gridlimit.js";$run.rule=3;import {city,total} from "./mileage.js"

export function street(s,z,walk=false){
 const r=walk?9.72:5.94
 let x=s-city,y=z
 if(x< -r&&Math.abs(y)<=r)return [s,y]
 x=Math.max(-r,Math.min(total-city+r,x));y=Math.max(-288-r,Math.min(288+r,y))
 let du=x-72*Math.round(x/72),dw=y-72*Math.round(y/72)
 if(Math.abs(du)>r&&Math.abs(dw)>r){if(Math.abs(du)<Math.abs(dw))x+=Math.sign(du)*r-du;else y+=Math.sign(dw)*r-dw}
 return [x+city,y]
}
export function corner(s,z){return Math.min(Math.abs(s-city-72*Math.round((s-city)/72)),Math.abs(z-72*Math.round(z/72)))}

;$run.rule=2;$module("gridlimit.js",$m,{"game":true});
