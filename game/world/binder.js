import{room}from"../../spawn/net/players.mjs";import{havingAt as $havingAt,module as $module,spawnAt as $spawnAt}from"../../spawn/core/world.mjs";import{adds as $adds,run as $run,site as $site}from"../../spawn/core/run.mjs";import{runs as $runs}from"../../spawn/net/authority.mjs";import*as $m from"./binder.js";$run.rule=3;const $z=(v)=>{$run.add=0;return v};const $s0=$site("binder.js",5,0),$s1=$site("binder.js",8,1),$s2=$site("binder.js",10,2),$s3=$site("binder.js",10,3);import {parse,valid,combine,link300} from "./folioDelta.js"
export const server=true

export const schema={kind:'u8',document:'text',editionV:'u32',version:'u32',water:'u32',ack:'u32',status:'u8',revision:'u32',block:'u32'}
for(let kind=1;kind<=3;kind++)$spawnAt($s0, {binder:{kind}})
export function step(t){const $r=$run.rule,$t=$run.thing;try{let b=t.binder;if(!b.kind)return
 if(b.version&&!b.editionV&&b.document){let data=parse(b.document);if(data?.list){b.document=JSON.stringify({rev:b.version,d:data});b.editionV=1}return}
 for(let p of $havingAt($s1, 'edition','player')){let $g0=$run.rule=$runs($run.thing=p);let e=p.edition
 if(!p.player||!e.serial||!e.letter||e.team!==b.kind)continue
 let target=[...$havingAt($s2, 'binder','player')].find(r=>r.player===p.player);if(!target){$spawnAt($s3, {player:p.player,binder:{}});continue}let r=target.binder;if(r.ack===e.serial)continue
 let q=parse(e.letter);if(!q||q.n!==e.serial||q.kind!==b.kind||q.room!==room.name)continue
 let code=1
 try{let raw=parse(b.document)?.d,next
 if(q.open){if(!b.version)next=q.seed;else if(q.seed)code=4
 if(code===1){r.block=Math.max(b.water||8192,...(next||raw).list.map(o=>o.id+1));b.water=r.block+4096}}
 else if(!b.version||!raw)code=3
 else {let c=combine(raw,q.ops);if(c.bad.length)code=2;else next=c.d}
 if(next){let text=JSON.stringify(next);code=text.length>220000?8:!valid(next,b.kind-1)?3:b.kind===1?(link300(next)||1):1;if(code===1&&text!==JSON.stringify(raw)){$z(b.version += $adds(1));b.document=JSON.stringify({rev:b.version,d:next});b.editionV=1}}
 }catch{code=3}
 r.status=code;r.revision=b.version;r.ack=e.serial
 
 break
 };$run.rule=$r;$run.thing=$t;}finally{$run.rule=$r;$run.thing=$t}}

;$run.rule=2;$module("binder.js",$m,{"step":"each","game":true});
