import{me}from"../../spawn/net/players.mjs";import{destroy,havingAt as $havingAt,module as $module}from"../../spawn/core/world.mjs";import{run as $run,site as $site}from"../../spawn/core/run.mjs";import*as $m from"./lane.js";$run.rule=3;const $s0=$site("lane.js",8,0),$s1=$site("lane.js",17,1),$s2=$site("lane.js",20,2),$s3=$site("lane.js",21,3),$s4=$site("lane.js",22,4);
let cleared=false

let fairCleared=false, checkedTickets=false
function retireShow(){const $r=$run.rule,$t=$run.thing;try{
 if(fairCleared||!me)return
 fairCleared=true
 $run.rule=2;for(const t of $havingAt($s0, 'at')){$run.thing=t;
  if(t.at.space!==1||t.player)continue
  if(t.fairveil||t.headtaker||t.oracleDoll||t.firecounter!==undefined||t.lastfair!==undefined||t.flyingchina!==undefined||t.paleghost!==undefined||t.fairdust&&t.at.x>30)destroy(t)
 };$run.thing=$t;;$run.rule=$r;
}finally{$run.rule=$r;$run.thing=$t}}
export function step(){const $r=$run.rule,$t=$run.thing;try{
 $run.rule=2;retireShow()
 if(!checkedTickets&&me){
  checkedTickets=true
  for(const label of $havingAt($s1, 'style','text')){$run.thing=label;if(/^✦\s*\d+\s+TICKETS$/.test(label.text))destroy(label);};$run.thing=$t;
 }
 if(cleared||!me)return
 for(const t of $havingAt($s2, 'text','at')){$run.thing=t;if(t.text==='TOWN SQUARE'&&t.at.space===1)destroy(t);};$run.thing=$t;
 for(const t of $havingAt($s3, 'homeway')){$run.thing=t;destroy(t);};$run.thing=$t;
 for(const t of $havingAt($s4, 'archveil')){$run.thing=t;destroy(t);};$run.thing=$t;
 cleared=true;$run.rule=$r;
}finally{$run.rule=$r;$run.thing=$t}}

;$run.rule=2;$module("lane.js",$m,{"step":"tool","game":true});
