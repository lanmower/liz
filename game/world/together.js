import{me,room}from"../../spawn/net/players.mjs";import{havingAt as $havingAt,module as $module,time}from"../../spawn/core/world.mjs";import{run as $run,site as $site}from"../../spawn/core/run.mjs";import*as $m from"./together.js";$run.rule=3;const $s0=$site("together.js",9,0),$s1=$site("together.js",10,1),$s2=$site("together.js",12,2),$s3=$site("together.js",49,3);import "./binder.js"
import {combine,diff,invert,valid,parse,short} from "./folioDelta.js"

const json=JSON.stringify,clone=d=>parse(json(d))
let wire284=null,meDesk,seat,roomDoc,base,mine,pending,seen=-1,err='',conflict,kind=0,from=[],to=[],start=0,privateDoc,deliver,attempt=0,boot=false
export const titles=['3D','2D','Page']
export function active(){return !!kind}
export function label(){return err?'Review':conflict?'Conflict':pending?'Syncing…':kind?'Live · '+(people().length+1):'Together'}
export function people(){let a=[];if(kind)for(let p of $havingAt($s0, 'edition','player'))if(p!==meDesk&&p.player&&p.edition.team===kind&&p.edition.channel===room.name)a.push(p);return a}
export function roomBook(k){for(let p of $havingAt($s1, 'binder'))if(p.binder.kind===k+1)return p.binder}
export function busy(){return kind&&(!mine||conflict||err)}
export function revision(){return (kind?0:[...$havingAt($s2, 'binder')].reduce((n,t)=>n+(t.binder.kind&&t.binder.document?1:0),0)*10000)+seen+(conflict?.bad.length||0)*1000000}
export function cursor(){return start}
function send(fields){let s=meDesk.edition;if(!s)return;let n=((s.serial+1)>>>0)||1
 let q={n,room:room.name,kind,...fields};s.channel=room.name;s.team=kind;s.serial=n;s.letter=json(q);pending=q;attempt=time.now;err=''
}
function size300(d){return json(d).length}
function usage300(d){let n=size300(d);return n>220000?'Over by '+(n-220000)+' characters':(220000-n).toLocaleString()+' chars free'}
export function enter(k,personal){let b=roomBook(k);if(!b||kind||(!b.version&&size300(personal)>220000))return
 kind=k+1;privateDoc=clone(personal);seen=-1;base=mine=null;conflict=null;deliver=null;from=[];to=[];err='';start=0
 send(b.version?{open:true}:{open:true,seed:personal})}
function persist(){const $r=$run.rule,$t=$run.thing;try{let e=meDesk.edition;if(!e)return;$run.rule=2;e.resume=json({room:room.name,kind,start,seen,local:conflict?.ops??(mine&&base?diff(base,mine):[]),sent:pending?.n||0,after:pending&&mine&&pending.sentDoc?diff(pending.sentDoc,mine):null});$run.rule=$r;}finally{$run.rule=$r;$run.thing=$t}}
function transmit(){const $r=$run.rule,$t=$run.thing;try{if(!base||!mine||pending||conflict||err)return
 $run.rule=2;let ops=diff(base,mine);if(ops.length&&size300(mine)>220000){err='Too large · '+usage300(mine);return}if(ops.length){send({ops});pending.sentDoc=clone(mine)}persist();$run.rule=$r;}finally{$run.rule=$r;$run.thing=$t}}
export function write(d,record=true){const $r=$run.rule,$t=$run.thing;try{if(!kind||!mine)return;let ops=diff(mine,d);if(!ops.length)return
 if(record){from.push(ops);if(from.length>50)from.shift();to=[]}
 mine=clone(d);start=Math.max(start,mine.next||0);persist();$run.rule=2;transmit();$run.rule=$r;}finally{$run.rule=$r;$run.thing=$t}}
export function undo(forward=false){const $r=$run.rule,$t=$run.thing;try{let a=forward?to:from,b=forward?from:to;if(!mine||!a.length||conflict||err)return
 $run.rule=2;let ops=a[a.length-1],v=combine(mine,forward?ops:invert(ops));if(v.bad.length){conflict={ops:forward?ops:invert(ops),bad:v.bad,history:true};return}
 b.push(a.pop());write(v.d,false);deliver=clone(v.d);$run.rule=$r;}finally{$run.rule=$r;$run.thing=$t}}
function finish(d){const $r=$run.rule,$t=$run.thing;try{mine=d;$run.rule=2;mine.next=start;deliver=clone(mine);transmit();$run.rule=$r;}finally{$run.rule=$r;$run.thing=$t}}
function apply(roomValue,ops){base=roomValue;let v=combine(base,ops)
 if(v.bad.length){conflict={ops,bad:v.bad};if(!mine)mine=clone(base);persist();return}finish(v.d)}
function choose(useMine){let c=conflict;if(!c)return
 let op=c.bad.shift(),i=c.ops.findIndex(a=>a[0]===op[0]&&a[1]===op[1]);if(i>=0){if(useMine)c.ops[i]=op;else c.ops.splice(i,1)}
 if(c.bad.length){persist();return}conflict=null
 let v=combine(c.history?mine:base,c.ops)
 if(c.history){if(c.ops.length){write(v.d);deliver=clone(v.d)}return}
 if(!valid(v.d,kind-1)){err='Invalid links · leave to restore';return}finish(v.d)}
function leave(){seat=null;wire284=null;let e=meDesk.edition;if(!e)return;e.team=0;e.focus=0;e.resume='';e.letter='';e.channel='';kind=0;pending=conflict=null;deliver=privateDoc;base=mine=null;from=[];to=[];err='';seen=-1;privateDoc=null}
export function tick(t,k,personal,id,ready){const $r=$run.rule,$t=$run.thing;try{meDesk=t;let e=t.edition;if(!e)return null
 if(!boot){boot=true;if(e.team){let s=parse(e.resume);if(s&&s.kind===k+1&&s.room===room.name){kind=s.kind;privateDoc=clone(personal);start=s.start;seen=-1;let old=parse(e.letter);if(old&&old.n===s.sent)pending=old;attempt=time.now;seat=s}else{e.team=0;$run.rule=2;e.letter='';e.focus=0;$run.rule=$r;}}}
 if(!kind){if(deliver){let r=deliver;deliver=null;return r}return null}
 $run.rule=2;if(e.focus!==id)e.focus=id
 if(!seat&&!pending&&!conflict&&ready&&deliver){let d=deliver;deliver=null;return d}
 if(!ready)return null
 if(start===0&&!pending&&!seat&&!mine){err='Rejoin live';return null}
 let b=roomBook(k);if(!b)return null
 let receipt=[...$havingAt($s3, 'binder','player')].find(v=>v.player===me)?.binder
 if(seat&&!pending&&!b.version&&!b.document){err='Room draft unavailable';return null}
 if(pending){if(!receipt||receipt.ack!==pending.n){if(time.now-attempt>32)err='No reply · retry';return null}
 if(receipt.status===3||receipt.status>=5){err=({5:'Missing rule source or target',6:'Missing family or parent',7:'Image source changed',8:'Over live limit · 220k characters'})[receipt.status]||'Check size or broken links';return null}
 if(b.version<receipt.revision)return null}
 if((b.version!==seen||pending||seat||wire284!==b.document)&&!conflict&&b.document){let envelope=parse(b.document);if(envelope?.rev!==b.version)return null;let data=envelope.d
 if(!valid(data,k))return null
 let ops=seat?.local??(mine&&base?diff(base,mine):[])
 if(pending){let r=receipt.status;if(r===1){if(pending.open){start=receipt.block;ops=[]}else ops=seat?.after??(pending.sentDoc?diff(pending.sentDoc,mine):[])}else if(r===4){pending=null;send({open:true});return null}
 pending=null;err='';e.letter=''}
 wire284=b.document;seat=null;seen=b.version;apply(data,ops);persist()}
 if(deliver){let r=deliver;deliver=null;return r}return null}finally{$run.rule=$r;$run.thing=$t}}
export function members(){return people().map(p=>(p.player.name||'Editor')+(p.edition.focus?' · #'+p.edition.focus:'')).join('  /  ')}
export function menu(k,personal,back,done){const $r=$run.rule,$t=$run.thing;try{let b=roomBook(k),a=people(),v=conflict?.bad?.[0],rows=[]
 if(!kind){let other=parse(b?.document)?.d,source=b?.version?other:personal,can=b&&(b.version?!!other:size300(personal)<=220000);$run.rule=2;rows.push([['Private · '+personal.list.length,null],[b?.version?'Room · '+(other?.list?.length??'…'):'Room · empty',null]],[[source?usage300(source):'Reading room…',null]],[[b?.version?'Your personal draft stays separate.':'Start shares a copy with this room.',null]],[[b?.version?'Join live':'Start live',can?()=>{enter(k,personal);persist()}:null,true],['Back',back]]);$run.rule=$r;}
 else {rows.push([['Live '+titles[k]+'   /   '+(a.length+1)+' editing   ·   rev '+Math.max(0,seen),null]],[[members()||'Invite a builder from People',null]])
 $run.rule=2;if(!v&&!err&&mine&&base){let delta=diff(base,mine).length;rows.push([['Private · '+privateDoc.list.length,null],['Room · '+base.list.length,null]],[[delta?delta+' pending changes':pending?'Waiting for room':'In sync',null],[usage300(pending||delta?mine:base),null]])}
 if(v){rows.push([[(conflict.bad.length>1?conflict.bad.length+' left · ':'')+(v[0]?'#'+v[0]+' · ':'')+(v[1]||'object')+' changed twice',null]],[[`Room: ${short(v[2])}`,null],[`Mine: ${short(v[3])}`,null]],[['Keep room',()=>choose(false)],['Use mine',v[1]&&v[0]&&!base.list.some(p=>p.id===v[0])?null:()=>choose(true)]])}
 if(err&&err.startsWith('Too large')&&!pending){rows.push([[err,null]],[['Discard unsent edits',()=>{err='';from=[];to=[];finish(clone(base));persist()}]])}
 else if(err)rows.push([[err,null],['Retry',()=>{err='';attempt=time.now;if(pending){let {ops,open,seed}=pending;let doc=pending.sentDoc;send({ops,open,seed});pending.sentDoc=doc;if(seat)seat.sent=pending.n;if(!seat)persist();else meDesk.edition.resume=json(seat)}}]])
 rows.push([[pending&&!err?'Syncing…':'Leave live',!pending||err?()=>{leave();done()}:null],['Back',!mine&&!err?null:back,true]]);$run.rule=$r;}
 return rows}finally{$run.rule=$r;$run.thing=$t}}

;$run.rule=2;$module("together.js",$m,{"game":true});
