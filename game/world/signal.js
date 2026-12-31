import{destroy,module as $module,spawnAt as $spawnAt}from"../../spawn/core/world.mjs";import{run as $run,site as $site}from"../../spawn/core/run.mjs";import*as $m from"./signal.js";$run.rule=3;const $s0=$site("signal.js",18,0),$s1=$site("signal.js",19,1),$s2=$site("signal.js",20,2);
const lines = [
 [.29,2.45,'YOU','You played it again?'],
 [2.47,5.3,'MARA   ·   YOUR PARTNER','Yeah. Miles, there’s two of us on it.'],
 [5.32,6.43,'YOU','What?'],
 [6.45,9.55,'MARA','I can hear myself telling Elizabeth to hang up.'],
 [9.55,11.41,'MARA','I never called her.'],
 [11.58,14.94,'YOU','The gate. How do we know it’s him?'],
 [14.96,18.36,'MARA','Uh, he said he’d flash his lights twice.'],
 [20.85,22,'RADIO','Mara, you copy?'],
 [22,23.3,'RADIO','I’m still on the highway.'],
 [23.3,24.8,'RADIO','Don’t go in without me.'],
 [26,27.48,'MARA','Back up!'],
 [27.48,28.83,'MARA','BACK UP!'],
 [36.54,37.73,'YOU','Mara?'],[37.74,39.64,'YOU','Oh my God… no.'],[39.65,41.58,'YOU','No, no, please…']
]
export function captions(){
 const who=$spawnAt($s0, {style:`color:#efc185;font:600 clamp(10px,1.36vh,13px) Georgia;letter-spacing:.19em;margin-bottom:4px`})
 const words=$spawnAt($s1, {style:`color:#fff7ed;font:italic clamp(16px,2.38vh,23px)/1.25 Georgia`})
 let root=$spawnAt($s2, {style:`position:absolute;left:50%;transform:translateX(-50%);bottom:max(12%,52px);padding:10px 8px;background:radial-gradient(ellipse,#050609db,transparent 73%);text-align:center;text-shadow:0 1px 3px black,0 0 6px black,0 0 9px black;width:min(88%,680px);display:flex;flex-direction:column;align-items:center;pointer-events:none`,children:[who,words]})
 let current
 return {show(t){const next=lines.find(row=>t>=row[0]&&t<row[1]);if(next===current)return;current=next;root.style=root.style.split(';opacity:')[0]+';opacity:'+(next?1:0);who.text=next?.[2]||'';words.text=next?.[3]||''},clear(){destroy(root)}}
}

;$run.rule=2;$module("signal.js",$m,{"game":true});
