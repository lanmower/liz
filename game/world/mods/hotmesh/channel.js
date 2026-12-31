import{module as $module,spawnAt as $spawnAt,time}from"../../../../spawn/core/world.mjs";import{run as $run,site as $site}from"../../../../spawn/core/run.mjs";import*as $m from"./channel.js";$run.rule=3;const $s0=$site("mods/hotmesh/channel.js",5,0),$s1=$site("mods/hotmesh/channel.js",6,1);export const server=true
export const schema={refresh:'u32',apply:'u32',seen:'u32',sent:'u32',check:'thing',job:'thing'}
export function step(t){
 const c=t['mods/hotmesh/channel']
 if(c.refresh>c.seen){c.seen=c.refresh;c.check=$spawnAt($s0, {'mods/hotmesh/release':{},ends:time.now+180})}
 if(c.apply>c.sent){c.sent=c.apply;c.job=$spawnAt($s1, {'mods/hotmesh/upgrade':{wake:true},ends:time.now+180})}
}

;$run.rule=2;$module("mods/hotmesh/channel.js",$m,{"step":"each","game":true});
