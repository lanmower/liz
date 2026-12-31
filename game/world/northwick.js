import{destroy,module as $module}from"../../spawn/core/world.mjs";import{run as $run}from"../../spawn/core/run.mjs";import*as $m from"./northwick.js";$run.rule=3;
export const schema={power:'f32',reach:'f32'}
let lamps=[],active=false,lastX=0,lastZ=0
export function reveal(b){if(lamps.length){for(let l of lamps)if(l?.at)destroy(l);lamps=[]}
}

;$run.rule=2;$module("northwick.js",$m,{"game":true});
