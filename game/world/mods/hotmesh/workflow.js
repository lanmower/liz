import{me}from"../../../../spawn/net/players.mjs";import{Date,havingAt as $havingAt,module as $module,random as $random,spawnAt as $spawnAt,time}from"../../../../spawn/core/world.mjs";import{files}from"../../../../spawn/device/device.mjs";import{adds as $adds,run as $run,site as $site}from"../../../../spawn/core/run.mjs";import*as $m from"./workflow.js";$run.rule=3;const $z=(v)=>{$run.add=0;return v};const $s0=$site("mods/hotmesh/workflow.js",9,0),$s1=$site("mods/hotmesh/workflow.js",58,1),$s2=$site("mods/hotmesh/workflow.js",77,2),$s3=$site("mods/hotmesh/workflow.js",81,3),$s4=$site("mods/hotmesh/workflow.js",98,4),$s5=$site("mods/hotmesh/workflow.js",121,5),$s6=$site("mods/hotmesh/workflow.js",144,6),$s7=$site("mods/hotmesh/workflow.js",146,7),$s8=$site("mods/hotmesh/workflow.js",151,8),$s9=$site("mods/hotmesh/workflow.js",224,9);import {width,part,batchId,supported,checked,receipts,problem} from "./queue.js"
import {eligible} from "./request.js"
import {looks as presets,ticket,brief} from "./proposal.js"
import {entries,valid,register,refresh} from "./catalog.js"
import {collect,describe,edit,commit} from "./scene.js"
const REQUEST='mods/hotmesh/request',PROPOSAL='mods/hotmesh/proposal'
export const looks=presets
export const tasks={active:null,last:null,recent:[],revision:0}
export function proposals(){const arr=[];if(me.builds)for(const t of $havingAt($s0, PROPOSAL)){const p=t[PROPOSAL];if(!p.state&&p.serial&&p.batch&&p.mode)arr.push(t)}return arr}
export function plan(rows,scene,mode){const $r=$run.rule,$t=$run.thing;try{
 const paths=[...new Set(rows.map(a=>a.path))]
 const models=new Map()
 for(const p of paths){let path=p,a=entries.get(p);const seen=new Set()
   
   while(mode==='remesh'&&a?.raw&&a.kind!=='redraw'&&!seen.has(path)){seen.add(path);path=a.raw;a=entries.get(path)}
   models.set(p,path)
 }
 const sources=[...new Set(models.values())]
 $run.rule=2;const targets=(scene?rows:collect().filter(r=>models.has(r.path))).filter(r=>!r.readonly)
 return {sources,models,targets,mode,paths}
}finally{$run.rule=$r;$run.thing=$t}}

function simplified(e){
 const seen=new Set()
 while(e?.raw){
  if(e.kind==='redraw')return false
  if(e.kind!=='clean'||seen.has(e.path))return true
  seen.add(e.path);e=entries.get(e.raw)
 }
 return false
}
export function optimize(rows,scene){const $r=$run.rule,$t=$run.thing;try{
 $run.rule=2;const live=scene?rows:collect(),pool=new Set(rows.map(r=>r.path))
 let skipped=0,unsupported=0
 const models=new Map()
 for(const p of pool){
  if(!supported(p)){unsupported++;continue}
  if(simplified(entries.get(p))){skipped++;continue}
  models.set(p,p)
 }
 const sources=[...models.keys()],targets=live.filter(a=>!a.readonly&&models.has(a.path))
 return {mode:'optimize',sources,models,paths:sources,targets,skipped,unsupported,sceneOnly:scene}
}finally{$run.rule=$r;$run.thing=$t}}
const QUEUE='mods/hotmesh/queue',BAKE='mods/hotmesh/bake'
const action={redraw:'Redraw',remesh:'Remesh',clean:'Clean',optimize:'Optimize'}
export function nameJob(j){
 const src=j.sources[0],name=(entries.get(src)?.name||src.replace(/^cdn\/(model-)?/,'').replace(/\.glb$/,'').replace(/^value\.(......).*/,'Model $1').replace(/[-_]+/g,' ')).replace(/\s+/g,' ').trim()
 return (j.retry?'Retry ':'')+(action[j.mode]||'Model')+' · '+(name.length>29?name.slice(0,28)+'…':name)+(j.sources.length>1?' +'+(j.sources.length-1):'')
}
function unchanged(a){
 const now=describe(a.t)
 return now&&!now.readonly&&now.path===a.path&&now.key===a.key&&now.privateView===a.privateView
}
function dispatch(job){const $r=$run.rule,$t=$run.thing;try{
 if(!me.builds)return 'Builder approval required'
 const hex=brief(job.mode,job.tuning,job.words)
 if(hex.length>960)return 'Shorten the edit to 480 bytes'
 $run.rule=2;for(const t of $havingAt($s1, REQUEST)){$run.thing=t;
  const r=t[REQUEST];if(r.asked!==r.sent)return 'Another request is sending · try again shortly'
  r.serial=job.serial;r.ticket=job.mode==='optimize'?'optimize':job.id;r.mode=job.mode;r.batch=job.sources.join(',');r.hmBudget=job.budget;r.edit=hex;$z(r.asked += $adds(1));return ''
 };$run.thing=$t;
 return 'Request queue unavailable · check installation'
}finally{$run.rule=$r;$run.thing=$t}}
export function approve(t,ok){const $r=$run.rule,$t=$run.thing;try{
 const p=t?.[PROPOSAL];if(!me.builds||!p||p.state||p.forwarded||p.dispatch)return false
 $run.rule=2;if(!ok){p.state=2;return true}
 if(!p.serial||!eligible(p.mode,p.batch.split(','),p.hmBudget))return false
 p.state=1;p.dispatch=true;return true
}finally{$run.rule=$r;$run.thing=$t}}
export function startJob(plan,budget,words,style,tuning=0){const $r=$run.rule,$t=$run.thing;try{
 if(tasks.active)return tasks.active.ask?.[PROPOSAL]?.state===0?'Already awaiting builder approval · withdraw first':'A batch is still running · wait or stop swaps first'
 if(!plan.sources.length)return 'Select a model first'
 if(plan.sources.some(p=>!supported(p)))return 'Unsupported model path'
 if(!eligible(plan.mode,plan.sources,budget))return 'Review the selection and triangle preset'
 if(plan.targets.some(a=>!unchanged(a)))return 'Scene changed · select and review the targets again'
 const taken=new Set((tasks.recent||[]).map(o=>o.job.serial))
 for(const t of $havingAt($s2, PROPOSAL)){
  const p=t[PROPOSAL];taken.add(p.serial)
  if(!me.builds&&p.owner===me&&!p.state)return 'A request is already waiting for a builder in this room'
 }
 for(const t of $havingAt($s3, QUEUE))taken.add(t[QUEUE].serial)
 
 const retained=receipts()
 for(const key of retained.keys()){
  if(/^batch[a-f0-9]{8}p[0-9]+$/.test(key))taken.add(parseInt(key.slice(5,13),16))
  if(/^guest[0-9]{10}$/.test(key))taken.add(Number(key.slice(5)))
 }
 let serial=1+Math.floor($random()*4294967293)
 while(taken.has(serial))serial=serial%4294967293+1
 const {mode,models}=plan,sources=plan.sources.slice(),targets=plan.targets.slice()
 const prefix='hm'+Date.now().toString(36)
 if(me.builds&&mode!=='optimize')while(retained.has(prefix+serial.toString(36))||taken.has(serial))serial=serial%4294967293+1
 const id=mode==='optimize'?batchId(serial):!me.builds?ticket(mode,serial):prefix+serial.toString(36)
 const paths=plan.retry?plan.paths.filter(p=>sources.includes(models.get(p))):plan.paths.slice()
 const job={sources,models,targets,mode,paths,parts:[],serial,id,tuning,budget,words,style,start:time.now,stage:me.builds?'Queued':'Awaiting builder approval',retry:!!plan.retry,retryOf:plan.retry?plan.id:'',builder:!!me.builds}
 job.title=nameJob(job);job.tag=job.id.slice(-5)
 $run.rule=2;if(me.builds){const error=dispatch(job);if(error)return error}
 else job.ask=$spawnAt($s4, {[PROPOSAL]:{owner:me,serial,mode:job.mode,batch:sources.join(','),hmBudget:budget,hmStyle:style,tuning,copies:targets.length,indexed:sources.every(p=>!!entries.get(p)?.root)}})
 tasks.active=job;tasks.last=null;tasks.revision++;return ''
}finally{$run.rule=$r;$run.thing=$t}}
function stage(j,msg){if(j.stage!==msg){j.stage=msg;tasks.revision++}}
function finish(job,msg,failed=[]){
 job.stage=msg;job.finished=time.now;job.failed=failed
 tasks.active=null;tasks.last={job,msg,failed};tasks.recent=[tasks.last,...(tasks.recent||[])].slice(0,12);tasks.revision++
}
function stop(j,state){
 j.cancelled=true
 if(state===4){finish(j,'Invalid request · review again',j.sources);return}
 finish(j,state===2?'Request declined · originals kept':'Request withdrawn · nothing submitted')
}
export function detach(){const $r=$run.rule,$t=$run.thing;try{
 const j=tasks.active;if(!j)return
 const p=j.ask?.[PROPOSAL]
 $run.rule=2;if(p?.state===0)p.state=3
 if(p&&p.state>=2){stop(j,p.state);return}
 j.detached=true;j.watching=true
 finish(j,'Swaps stopped · processing continues');$run.rule=$r;
}finally{$run.rule=$r;$run.thing=$t}}

export function approvalJob(id){
 for(const t of $havingAt($s5, PROPOSAL)){
  const p=t[PROPOSAL];if(!p.batch||ticket(p.mode,p.serial)!==id)continue
  const j={id,serial:p.serial,mode:p.mode,sources:p.batch.split(','),parts:[],start:time.now,ask:t,targets:[],observer:true}
  j.title=nameJob(j)+' · '+(p.owner?.name||'Player');return j
 }
}


function harvest(j,rows){
 const auto=j.mode==='optimize',n=auto?Math.ceil(j.sources.length/width):1
 let added=false,count=0
 for(let i=0;i<n;i++){
  if(!j.parts[i]){
   const raw=rows.get(auto?part(j.id,i):j.id);if(!raw)continue
   const page=checked(raw,j.sources.slice(i*width,(i+1)*width))
   if(!page){j.issue='invalid receipt';continue}
   j.parts[i]=page;added=true;j.updated=time.now
  }
  count+=j.parts[i].length
 }
 j.count=count;j.complete=count===j.sources.length
 if(j.complete){j.issue='';return added}
 if(!j.issue){
  for(const t of $havingAt($s6, REQUEST))if(t[REQUEST].rejected===j.id)j.issue='invalid request'
  if(auto){
   for(const t of $havingAt($s7, QUEUE)){
    const q=t[QUEUE];if(q.serial!==j.serial)continue
    if(q.error&&q.error!=='waits')j.issue=problem(q.error)
    if(q.done&&!q.error){j.doneAt??=time.now;if(time.now-j.doneAt>30)j.issue='missing receipt'}
   }
  }else for(const t of $havingAt($s8, BAKE)){
   const b=t[BAKE];if(b.ticket===j.id&&b.error&&b.error!=='waits')j.issue=problem(b.error)
  }
  if(time.now-(j.updated??j.approved??j.start)>7200)j.issue='timeout'
 }
 return added
}
function readResults(j){
 j.results=new Map();j.failed=[];j.kept=0;j.ready=0
 for(const row of j.parts.flat())if(row){
  
  j.results.set(row.src,j.unreadable?.has(row.path)?{src:row.src,state:'failed'}:row)
 }
 for(const src of j.sources){
  const r=j.results.get(src)
  if(r?.state==='kept')j.kept++
  else if(r?.state==='ok'){register(r.path);j.ready++}
  else j.failed.push(src)
 }
}
function summary(j,noSwaps=false){
 const parts=[]
 if(j.late)parts.push('Late result')
 if(j.issue)parts.push('Failed · '+j.issue)
 if(j.ready)parts.push(j.ready+' ready')
 if(!j.observer&&(j.swapped||j.targets.length))parts.push((j.swapped||0)+' swapped')
 if(j.kept)parts.push(j.kept+' kept')
 if(j.skipped)parts.push(j.skipped+' changed · review again')
 if(j.failed.length)parts.push(j.failed.length+' failed')
 if(noSwaps&&!j.observer)parts.push('swaps off')
 return parts.join(' · ')
}
export function observe(j,rows){
 const state=j.ask?.[PROPOSAL]?.state
 if(state>=2){j.watching=false;j.failed=[];return state===2?'Declined':state===3?'Withdrawn':'Failed · invalid request'}
 const added=harvest(j,rows)
 if(!j.complete&&!j.issue)return ''
 if(!added&&j.report)return j.report
 if(j.report)j.late=true
 readResults(j);j.watching=!j.complete
 j.report=summary(j,true);return j.report
}
function recover(){
 if(time.now<tasks.watchAt)return
 tasks.watchAt=time.now+.8
 let rows
 for(const o of tasks.recent||[]){
  const j=o.job;if(!j.watching)continue
  rows??=receipts()
  const msg=observe(j,rows)
  if(!msg||msg===o.msg)continue
  o.msg=msg;o.failed=j.failed;j.stage=msg;j.finished=time.now;tasks.revision++
 }
}
function prepare(j){
 refresh();readResults(j);j.loaded=new Set();j.wait=new Set();j.reading=new Set()
 for(const a of j.targets){
  const r=j.results.get(j.models.get(a.path))
  if(r?.state==='ok'&&valid(r.path)&&r.path!==a.path&&unchanged(a))j.wait.add(r.path)
 }
 j.totalChecks=j.wait.size
}
function validFile(buf){
 const bytes=buf instanceof Uint8Array?buf:new Uint8Array(buf)
 if(bytes.length<=20)return false
 const view=new DataView(bytes.buffer,bytes.byteOffset,bytes.byteLength)
 return view.getUint32(0,true)===0x46546c67&&view.getUint32(4,true)===2&&view.getUint32(8,true)===bytes.length
}


function restorePending(){
 if(me.builds||tasks.active||time.now<tasks.pendingAt)return
 tasks.pendingAt=time.now+3
 for(const t of $havingAt($s9, PROPOSAL)){
  const p=t[PROPOSAL];if(p.owner!==me||p.state||!p.serial||!p.batch||!p.mode)continue
  const sources=p.batch.split(','),id=ticket(p.mode,p.serial)
  if(!eligible(p.mode,sources,p.hmBudget))continue
  const job={ask:t,id,mode:p.mode,serial:p.serial,targets:[],sources,paths:sources,parts:[],start:time.now,models:new Map(sources.map(x=>[x,x])),stage:'Awaiting builder approval',budget:p.hmBudget,tuning:p.tuning,style:p.hmStyle,words:looks[p.hmStyle],resumed:true}
  job.title=nameJob(job);job.tag=id.slice(-5);tasks.active=job;tasks.revision++;return
 }
}
export function tick(hold){const $r=$run.rule,$t=$run.thing;try{
 recover();restorePending()
 const j=tasks.active;if(!j)return
 const p=j.ask?.[PROPOSAL]
 if(p?.state>=2){stop(j,p.state);return}
 if(j.ask&&p?.state===0){stage(j,j.resumed?'Awaiting builder · rejoined with swaps off':'Awaiting builder approval');return}
 if(j.ask&&p?.state===1&&j.approved===undefined){j.approved=time.now;stage(j,'Approved · queued')}
 $run.rule=2;if(!j.results){
  if(j.next>time.now)return;j.next=time.now+.4
  harvest(j,receipts())
  if(!j.complete&&!j.issue){
   const progress=j.count?j.count+'/'+j.sources.length+' received':'Queued · '+j.sources.length+' selected'
   stage(j,(j.ask?'Approved · ':'')+progress);return
  }
  prepare(j)
 }
 if(hold){j.readyAt=undefined;stage(j,'Results held · finish reviewing the preview');return}
 j.readyAt??=time.now
 if(j.wait.size&&time.now-j.readyAt<120){
  stage(j,'Checking outputs · '+(j.totalChecks-j.wait.size)+'/'+j.totalChecks)
  if(!j.checking||time.now>j.checking){j.checking=time.now+4
   for(const path of j.wait){
    if(j.reading.has(path))continue
    j.reading.add(path)
    files.bytes(path).then(buf=>{const $r=$run.rule,$t=$run.thing;try{if(validFile(buf)){j.loaded.add(path);$run.rule=2;j.wait.delete(path);$run.rule=$r;}}finally{$run.rule=$r;$run.thing=$t}}).catch(()=>{}).finally(()=>{const $r=$run.rule,$t=$run.thing;try{$run.rule=2;return j.reading.delete(path);}finally{$run.rule=$r;$run.thing=$t}})
   }
  }
  return
 }
 const op=[],failed=new Set(j.failed);j.skipped=0
 for(const a of j.targets){
  const src=j.models.get(a.path),r=j.results.get(src)
  if(r?.state!=='ok'||r.path===a.path)continue
  if(!unchanged(a)||j.builder!==undefined&&j.builder!==!!me.builds){j.skipped++;continue}
  if(!j.loaded.has(r.path)){failed.add(src);continue}
  const change=edit([a],r.path);if(change)op.push(...change);else j.skipped++
 }
 if(op.length)commit(op)
 j.swapped=op.length;j.ready-=failed.size-j.failed.length;j.failed=[...failed]
 
 for(const src of failed)if(j.results.get(src)?.state==='ok'){
  j.unreadable??=new Set();j.unreadable.add(j.results.get(src).path)
  j.results.set(src,{src,state:'failed'})
 }
 j.watching=!j.complete;j.report=summary(j)
 finish(j,j.report,j.failed);$run.rule=$r;
}finally{$run.rule=$r;$run.thing=$t}}

;$run.rule=2;$module("mods/hotmesh/workflow.js",$m,{"game":true});
