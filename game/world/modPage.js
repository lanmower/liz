import{destroy,havingAt as $havingAt,module as $module,spawnAt as $spawnAt}from"../../spawn/core/world.mjs";import{run as $run,site as $site}from"../../spawn/core/run.mjs";import{runs as $runs}from"../../spawn/net/authority.mjs";import*as $m from"./modPage.js";$run.rule=3;const $s0=$site("modPage.js",5,0),$s1=$site("modPage.js",6,1),$s2=$site("modPage.js",7,2),$s3=$site("modPage.js",8,3);export const schema={send:'bool',check:'bool',state:'u8',latest:'u32',pending:'bool'}
export function step(t){const $r=$run.rule,$t=$run.thing;try{
 if(!t.player?.builds)return
 let p=t.modPage
 if(p.check){p.check=false;if(!p.pending){p.pending=true;$spawnAt($s0, {player:t.player,godVersion:{}})}}
 if(p.send){p.send=false;if(p.state!==1){p.state=1;$spawnAt($s1, {player:t.player,modUpgrade:{to:t.player,wake:true}})}}
 for(let q of $havingAt($s2, 'godVersion')){let $g0=$run.rule=$runs($run.thing=q);if(q.player===t.player&&q.godVersion.done){p.latest=q.godVersion.error?0:q.godVersion.serial;p.pending=false;destroy(q)};};$run.rule=$r;$run.thing=$t;
 for(let q of $havingAt($s3, 'modUpgrade')){let $g1=$run.rule=$runs($run.thing=q);if(q.player===t.player&&q.modUpgrade.done){p.state=q.modUpgrade.error?3:2;destroy(q)};};$run.rule=$r;$run.thing=$t;
}finally{$run.rule=$r;$run.thing=$t}}

;$run.rule=2;$module("modPage.js",$m,{"step":"each","game":true});
