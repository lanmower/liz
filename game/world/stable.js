import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./stable.js";$run.rule=3;import {herd} from "./fairmap.js"
export const schema={id:'u8',by:'thing'}
export function step(t,dt=$run.dt){let u=t.stable.by
 if(u?.player&&u.at&&Math.hypot(u.at.x-t.at.x,u.at.z-t.at.z)<16){t.unridden=0;return}
 if(u)t.stable.by=null
 if(t.steed&&t.steed.speed)t.steed.speed=0
 if(t.stock&&t.stock.speed)t.stock.speed=0
 if(t.at.y>.07)t.at.y=.06
 if(Math.abs(t.rotation.z)>.001)t.rotation.z=0
 let [x,z]=herd[t.stable.id]
 if(Math.hypot(x-t.at.x,z-t.at.z)>6){t.unridden=(t.unridden||0)+dt;if(t.unridden>48){t.at=[1,x,.06,z];t.unridden=0}}
 else t.unridden=0
}

;$run.rule=2;$module("stable.js",$m,{"step":"each","game":true});
