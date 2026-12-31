import{destroy,havingAt as $havingAt,module as $module,spawnAt as $spawnAt,time}from"../../../../spawn/core/world.mjs";import{run as $run,site as $site}from"../../../../spawn/core/run.mjs";import{runs as $runs}from"../../../../spawn/net/authority.mjs";import*as $m from"./terminal.js";$run.rule=3;const $s0=$site("mods/hotmesh/terminal.js",122,0),$s1=$site("mods/hotmesh/terminal.js",123,1),$s2=$site("mods/hotmesh/terminal.js",140,2),$s3=$site("mods/hotmesh/terminal.js",197,3),$s4=$site("mods/hotmesh/terminal.js",200,4);import {tasks,approvalJob,observe} from "./workflow.js"
import {receipts,width,problem} from "./queue.js"
import {entries} from "./catalog.js"
export const term={runs:[],show:false,follow:true,errorsOnly:false,jumpError:false}
const root='mods/hotmesh/',proposal=root+'proposal'
const names={remesh:'Remesh',clean:'Clean',redraw:'Redraw',optimize:'Optimize',Batch:'Batch remix',Remix:'Remix',Tripo:'Tripo',Procedural:'Procedural',hotmesh:'Create'}
const error=/✕|\b(fail(?:ure|ed|ing)?|errors?|timeout|invalid|blocked|refused|lost|missing receipt|timed out)\b/i
const issue=s=>error.test(s.replace(/\b0 (errors?|failed)\b/gi,''))
const stamp=/^\d\d:\d\d:\d\d\s+/
const marker=/^… (\d+) earlier lines trimmed$/
const count=/^\[?(\d+)\/(\d+)\]?\s+(?:asset |cdn\/)/
const header=s=>/^(?:──|▶|Refreshing |Remixing |\d+\/\d+\s+(?:asset |cdn\/))/.test(s.replace(stamp,'').replace(/^\[\d+\/\d+\]\s+/,''))
function clock(sec){sec=Math.max(0,Math.floor(sec));return Math.floor(sec/60)+':'+String(sec%60).padStart(2,'0')}
function begin(id,title,key='',job=null,background=false){
 const run={id,title:job?.title||names[title]||title,key,job,start:job?.start??time.now,stage:'Queued',ended:false,notes:[],summary:'',unseen:0,tag:id.slice(-5),mode:job?.mode||title,folded:new Set()}
 if(background)term.runs.push(run)
 else{term.runs.unshift(run);term.y=0;term.show=true;term.follow=true;term.errorsOnly=false;term.jumpError=false}
 if(term.runs.length>24){const old=term.runs.findLastIndex(r=>r.ended&&r!==term.runs[0]);if(old>0)term.runs.splice(old,1)}
 term.dirty=true;next=0;diagnose(run);return run
}
export function track(id,title,key){
 const old=term.runs.find(r=>r.id===id);if(old)return old
 return begin(id,title,root+key,key==='approval'?approvalJob(id):null)
}
function status(r,msg,end=false){
 if(msg===r.stage&&end===r.ended)return
 if(end!==r.ended){r.duration=end?time.now-r.start:undefined;term.dirty=true}
 r.stage=msg;r.ended=end
}
function second(line){
 const stamp=line.match(/^(\d\d):(\d\d):(\d\d) /)
 return stamp?Number(stamp[1])*3600+Number(stamp[2])*60+Number(stamp[3]):null
}


function workerClock(r,lines){
 const queued=lines.find(s=>/ selected · \d+ target/.test(s)),item=lines.find(s=>/\[1\/\d+\] ▶/.test(s))
 const before=second(queued||''),start=second(item||''),last=second(lines.at(-1)||'')
 if(before!==null&&start!==null)r.queueSeconds=(start-before+86400)%86400
 if(start!==null)r.sourceStart=start
 if(last!==null&&r.sourceStart!==undefined)r.workerSeconds=(last-r.sourceStart+86400)%86400
}
function timing(r){
 const now=r.start+(r.duration??(time.now-r.start)),start=r.job?.approved??r.start,parts=[]
 if(r.job?.ask&&!r.job.observer)parts.push('Approval '+clock((r.job.approved??now)-r.start))
 if(r.workerAt!==undefined){
  if(r.queueSeconds!==undefined)parts.push('Queue '+clock(r.queueSeconds))
  else if(!r.studio)parts.push('To output '+clock(r.workerAt-start))
  parts.push((r.workerSeconds!==undefined?'Worker ':'Since output ')+clock(r.workerSeconds??now-r.workerAt))
  if(!r.ended)parts.push('Update '+clock(now-r.changed)+' ago')
 }else if(!r.job?.ask||r.job.approved!==undefined||r.job.observer)parts.push((r.ended?'Elapsed ':'Waiting ')+clock(now-start))
 return parts.join(' · ')
}


function diagnose(r){
 const ticket=/^(?:hm|create|guest|batch)[a-z0-9]{1,32}$/.test(r.id)?' #'+r.id:''
 const name=names[r.mode]||'Model job',n=r.job?.sources.length||r.total||0
 r.summary='Hotmesh · '+name+ticket+(n?' · '+n+' selected':'')+'\n'+r.stage+'\n'+timing(r)+(r.trimmed?'\n'+r.trimmed+' older lines trimmed':'')
}
function assign(r,lines,lost=0){
 const clipped=Math.max(0,lines.length-100);lines=lines.slice(-100);lost+=clipped
 const old=r.notes
 if(lost===r.trimmed&&lines.length===old.length&&lines.every((s,i)=>s===old[i]))return
 const added=Math.max(0,lines.length+lost-old.length-(r.trimmed||0))
 r.unseen=(r.unseen||0)+added;r.notes=lines;r.trimmed=lost
 r.changed=time.now;r.workerAt??=time.now
 workerClock(r,lines)
 const stages=lines.slice(-added||lines.length).filter(s=>header(s)&&!s.includes('▶')).length
 r.grouped=stages>1?stages:0
 r.problems=lines.filter(issue).length
}
function studioRun(studio,k){
 const text=studio[k]||'',live=!!studio[k+'Live'];if(!text||term[k]===text&&term[k+'Live']===live)return
 term[k]=text;term[k+'Live']=live
 const lines=text.trim().split('\n'),id=k+lines.slice(0,2).join('\n')
 
 const r=term.runs.find(x=>x.id===id)||(live?begin(id,k,'',null,!!term.runs.length):null)
 if(!r)return
 r.studio=true
 const asset=k==='remesh'&&lines[0].match(/^▶ \/?autoremesh (.+)/)?.[1]
 r.title=asset?'Remesh · '+asset.slice(0,36):'Studio · '+names[k];assign(r,lines)
 status(r,live?'Processing':issue(lines.at(-1))?'Failed':'Finished',!live);diagnose(r)
}
let data='',feed={},next=0
function snapshot(r){
 if(r.studio||r.snapshot===data||!data)return
 r.snapshot=data
 const keys=Object.keys(feed).filter(k=>k===r.id||k.startsWith(r.id+'p')&&/^\d+$/.test(k.slice(r.id.length+1))).sort((a,b)=>Number(a.slice(r.id.length+1))-Number(b.slice(r.id.length+1)))
 if(!keys.length)return
 const n=r.job?.sources.length||r.total,lines=[]
 let lost=0
 
 
 for(const key of keys){
  const page=Number(key.slice(r.id.length+1)),body=feed[key]
  if(!Array.isArray(body))continue
  let current=0,total=0
  for(const line of body){
   if(typeof line!=='string')continue
   const trimmed=line.match(marker);if(trimmed){lost+=Number(trimmed[1]);continue}
   const ts=line.match(stamp)?.[0]||'';let s=line.slice(ts.length)
   const pos=s.match(count)||s.match(/^\[(\d+)\/(\d+)\]/)
   if(pos){current=Number(pos[1]);total=Number(pos[2]);s=s.replace(/^\[?\d+\/\d+\]?\s+/,'')}
   if(s.startsWith('Remixing ')){
    const key=s.slice(9),idx=r.sources?.findIndex(p=>p===key||key.startsWith('asset ')&&p.slice(10,18)===key.slice(6,14))??-1
    current=idx>=0?idx+1:current+1;total=n
   }
   if(s.startsWith('Refreshing '))current=0
   let tag=''
   if(current&&total){
    const i=page*width+current
    tag='['+i+'/'+(n||total)+'] ';r.progress=tag.trim()
    if(pos&&/^(asset |cdn\/)/.test(s))s='▶ '+(entries.get(r.job?.sources[i-1])?.name||s)
   }
   lines.push(ts+tag+s)
  }
 }
 assign(r,lines,lost)
}
function request(r){const $r=$run.rule,$t=$run.thing;try{
 for(const t of $havingAt($s0, root+'request'))if(t[root+'request'].rejected===r.id){status(r,'Failed · invalid request',true);return}
 for(const t of $havingAt($s1, r.key)){let $g0=$run.rule=$runs($run.thing=t);
  const a=t[r.key];if(a.token!==r.id)continue
  const paths=(a.sources||a.subject||'').split(',')
  r.total=paths.length;r.sources=paths
  const name=entries.get(paths[0])?.name
  if(name)r.title=names[r.mode]+' · '+name.slice(0,30)+(paths.length>1?' +'+(paths.length-1):'')
  const failed=a.error&&a.error!=='waits'
  status(r,failed?'Failed · '+problem(a.error):a.done?r.problems?'Ended with errors · see builder report':'Job ended · see builder report':r.notes.length?'Processing':'Queued · waiting for output',!!(failed||a.done));return
 };$run.rule=$r;$run.thing=$t;
}finally{$run.rule=$r;$run.thing=$t}}
export function poll(studio){
 if(!term.show&&term.view)term.view.away=true
 const active=tasks.active
 if(active&&!term.runs.some(r=>r.id===active.id))begin(active.id,active.mode,'',active)
 if(studio)for(const key of ['hotmesh','remesh'])studioRun(studio,key)
 if(!term.runs.length||next>time.now)return
 next=time.now+.2
 for(const t of $havingAt($s2, root+'feed')){
  const raw=t[root+'feed'];if(!raw||raw===data)continue
  try{const value=JSON.parse(raw);if(value&&typeof value==='object'){feed=value;data=raw}}catch(e){}
 }
 let rows
 for(const r of term.runs){
  if(r.studio){diagnose(r);continue}
  if(r.key&&r.key!==root+'approval'&&!r.ended)request(r)
  const old=r.notes
  snapshot(r)
  if(r.key&&r.key!==root+'approval'&&r.notes!==old)request(r)
  if(r.key===root+'approval'){
   r.job??=approvalJob(r.id)
   if(r.job&&(!r.ended||r.job.watching)){
    rows??=receipts();const msg=observe(r.job,rows)
    status(r,msg||'Approved · '+(r.notes.length?'processing':'queued'),!!msg)
   }
  }else if(!r.key){
   const o=tasks.recent?.find(item=>item.job.id===r.id)|| (tasks.last?.job.id===r.id?tasks.last:null)
   if(active?.id===r.id){
    const stage=r.notes.length&&/queued/i.test(active.stage)?(active.ask?'Approved · ':'')+'Processing'+(r.progress?' '+r.progress:''):active.stage
    status(r,stage)
   }else if(o){
    status(r,o.msg,!(o.job.detached&&o.job.watching&&!o.job.report))
    if(r.ended&&o.job.finished!==undefined)r.duration=o.job.finished-r.start
   }
  }
  if(!r.ended&&active?.id!==r.id&&time.now-(r.changed??r.job?.updated??r.start)>7205)status(r,'Tracking timed out',true)
  diagnose(r)
 }
}
export function dismiss(){
 if(!term.runs[0]?.ended)return
 term.runs.shift();term.show=!!term.runs.length;term.follow=true;term.errorsOnly=false;term.jumpError=false;term.dirty=true
}


const outputStyle='flex:none;white-space:pre-wrap;overflow-wrap:anywhere;font:13px/21px monospace;'
function blocks(r){
 const out=[];let block
 const notes=r.notes.slice()
 if(issue(r.stage)&&!r.problems)notes.push(r.stage)
 if(term.errorsOnly||r.focus){
  const first=notes.findIndex(issue)
  if(term.errorsOnly)return [{title:'',lines:notes.filter(issue)}]
  if(first>=0)return [{title:'',lines:notes.slice(first)}]
 }
 for(let i=0;i<notes.length;i++){
  const s=notes[i]
  if(header(s)){block={title:s,lines:[],key:i+' '+s};out.push(block)}
  else{if(!block){block={title:'',lines:[]};out.push(block)}block.lines.push(s)}
 }
 return out
}
function draw(r,view){
 const labels=[]
 function line(text,problem){
  labels.push($spawnAt($s3, {text,style:outputStyle+'color:'+(problem?'#ffd59a':'#b9eada')+';'}))
 }
 function control(text,fn){
  const a=$spawnAt($s4, {press:{},text,style:outputStyle+'margin:5px 0;background:#192e3b;color:#abdcff;border-radius:5px;padding:6px 8px;&:hover{background:#25495a;}'})
  labels.push(a);view.buttons.push([a,fn])
 }
 view.buttons=[]
 if(r.focus&&!term.errorsOnly){
  control('↑   Earlier output',()=>{r.focus=false;view.reset=true})
  const index=r.notes.findIndex(issue)
  const stage=r.notes.slice(0,index===-1?r.notes.length:index).reverse().find(header)
  if(stage)line(stage)
 }
 if(r.trimmed)line('… '+r.trimmed+' earlier lines trimmed')
 if(r.grouped)line('↳ '+r.grouped+' stages arrived together')
 const groups=blocks(r)
 if(term.errorsOnly&&!groups[0]?.lines.length)line('No errors in retained output.')
 for(const b of groups){
  const folded=r.folded.has(b.key)
  if(b.title&&b.lines.length)control((folded?'▸  ':'▾  ')+b.title+(folded?' · '+b.lines.length+' lines'+(b.lines.some(issue)?' · ! error':''):''),()=>{if(folded)r.folded.delete(b.key);else r.folded.add(b.key)})
  else if(b.title)line(b.title,issue(b.title))
  if(folded)continue
  let body=[]
  for(const s of b.lines){
   if(!issue(s)){body.push(s);continue}
   if(body.length){line(body.join('\n'));body=[]}
   line('!  '+s,true)
  }
  if(body.length)line(body.join('\n'))
 }
 term.box.children=[term.body,...labels]
 for(const a of view.labels||[])destroy(a)
 view.labels=labels;view.notes=r.notes;view.stage=r.stage;view.filter=term.errorsOnly
}
export function refreshLog(){const $r=$run.rule,$t=$run.thing;try{
 const r=term.runs[0];if(!r||!term.show||!term.box)return
 const sc=term.box.scroll;let view=term.view
 if(!view||view.box!==term.box||view.run!==r){
  const was=view
  term.view=view={box:term.box,run:r,buttons:[],restore:3}
  if(r.mounted&&(was?.run!==r||was?.away)){term.errorsOnly=!!r.errorsOnly;term.follow=r.follow}
  r.mounted=true;term.y=r.y||0
 }
 $run.rule=2;for(const [a,fn] of view.buttons)if(a.press.pressed){fn();view.notes=null;term.follow=false;break}
 const switched=view.filter!==undefined&&view.filter!==term.errorsOnly
 if(switched||r.mounted&&r.errorsOnly!==undefined&&r.errorsOnly!==term.errorsOnly){
  if(term.errorsOnly){r.savedY=r.y;r.savedFollow=r.follow;term.follow=false;r.y=0}
  else{r.y=r.savedY||0;term.follow=!!r.savedFollow}
  r.focus=false;view.restore=3
 }
 if(term.jumpError){
  term.jumpError=false
  if(issue(r.stage)||r.notes.some(issue)){
   term.follow=false;r.focus=!term.errorsOnly;view.reset=true;view.notes=null
  }
 }
 if(view.reset){view.reset=false;view.restore=3;r.y=0}
 if(!view.restore&&term.follow&&view.following&&term.y>2&&sc.y<term.y-3&&sc.y<sc.end-2)term.follow=false
 if(term.follow&&r.focus){r.focus=false;view.notes=null}
 if(view.notes!==r.notes||view.stage!==r.stage||view.filter!==term.errorsOnly)draw(r,view)
 const quiet=time.now-(r.changed??r.start),statusLine=(r.ended?'■  ':'›  ')+r.stage+'\n'+timing(r)
 const pending=r.job?.ask?.[proposal]?.state===0
 const hint=r.ended?'':pending?'Withdraw before approval to edit.':quiet>=30?'Quiet stage · Files keeps the job running. Retry appears on failure.':r.job&&!r.job.observer&&!r.job.detached?'Stopping swaps does not cancel processing.':''
 const text=statusLine+(hint?'\n'+hint:'')+'\n'
 if(term.body.text!==text)term.body.text=text
 if(term.follow){sc.y=sc.end;if(!term.errorsOnly)r.unseen=0}
 else if(view.restore)sc.y=r.y||0
 if(view.restore)view.restore--
 if(!view.restore||term.follow)r.y=sc.y
 r.follow=term.follow;r.paused=!term.follow;r.errorsOnly=term.errorsOnly;term.y=sc.y;view.following=term.follow
 term.tail.text=term.follow?'Following':r.unseen?'↓ '+r.unseen+' new':'↓ Latest'
 term.head.text=r.title+'   /   '+(r.ended?'■ ':'● ')+clock(r.duration??time.now-r.start);$run.rule=$r;
}finally{$run.rule=$r;$run.thing=$t}}

;$run.rule=2;$module("mods/hotmesh/terminal.js",$m,{"game":true});
