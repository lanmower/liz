import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./brambleStudy.js";$run.rule=3;import {makeRat,act,rig} from "./bramble.js"
export const schema='bool',local=true
export function step(w,dt=$run.dt){
 if(!rig.bones)return
 if(!w.pet?.at){w.pet=makeRat([1,-.58,.084,33.54]);w.sense=1;w.stageRat=0;return}
 const t=w.pet,a=t.ageRat
 if(t.at.y<.08){t.at.y=.084;t.collider.at.y=.139}
 if(w.stageRat===0&&a>2.65){act(t,'run',.37);w.stageRat=1}
 else if(w.stageRat===1&&w.sense*t.at.x>=-.24){act(t,'jump',.48);w.stageRat=2}
 else if(w.stageRat===2&&t.phaseRat==='idle'){act(t,'run',.37);w.stageRat=3}
 else if(w.stageRat===3&&w.sense*t.at.x>=.58){act(t,'idle');w.stageRat=4}
 else if(w.stageRat===4&&a>1.4){let p=Math.min(1,(a-1.4)/.55);t.rotation.y=Math.PI*(w.sense>0?1+p*p*(3-2*p):p*p*(3-2*p));if(p===1){w.sense*=-1;w.stageRat=0;t.ageRat=0}}
}

;$run.rule=2;$module("brambleStudy.js",$m,{"step":"each","game":true});
