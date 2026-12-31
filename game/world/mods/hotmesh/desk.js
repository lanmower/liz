import{canvas,files,navigator,pointer,storage}from"../../../../spawn/device/device.mjs";import{me,room}from"../../../../spawn/net/players.mjs";import{destroy,drop as $drop,havingAt as $havingAt,module as $module,random as $random,spawnAt as $spawnAt,time}from"../../../../spawn/core/world.mjs";import{mainCamera}from"../../../../spawn/draw/gpu.mjs";import{adds as $adds,run as $run,site as $site}from"../../../../spawn/core/run.mjs";import{runs as $runs}from"../../../../spawn/net/authority.mjs";import*as $m from"./desk.js";$run.rule=3;const $z=(v)=>{$run.add=0;return v};const $s0=$site("mods/hotmesh/desk.js",69,0),$s1=$site("mods/hotmesh/desk.js",111,1),$s2=$site("mods/hotmesh/desk.js",113,2),$s3=$site("mods/hotmesh/desk.js",114,3),$s4=$site("mods/hotmesh/desk.js",118,4),$s5=$site("mods/hotmesh/desk.js",119,5),$s6=$site("mods/hotmesh/desk.js",128,6),$s7=$site("mods/hotmesh/desk.js",144,7),$s8=$site("mods/hotmesh/desk.js",145,8),$s9=$site("mods/hotmesh/desk.js",146,9),$s10=$site("mods/hotmesh/desk.js",147,10),$s11=$site("mods/hotmesh/desk.js",156,11),$s12=$site("mods/hotmesh/desk.js",189,12),$s13=$site("mods/hotmesh/desk.js",205,13),$s14=$site("mods/hotmesh/desk.js",207,14),$s15=$site("mods/hotmesh/desk.js",253,15),$s16=$site("mods/hotmesh/desk.js",323,16),$s17=$site("mods/hotmesh/desk.js",337,17),$s18=$site("mods/hotmesh/desk.js",337,18),$s19=$site("mods/hotmesh/desk.js",342,19),$s20=$site("mods/hotmesh/desk.js",401,20),$s21=$site("mods/hotmesh/desk.js",437,21),$s22=$site("mods/hotmesh/desk.js",442,22),$s23=$site("mods/hotmesh/desk.js",504,23),$s24=$site("mods/hotmesh/desk.js",571,24),$s25=$site("mods/hotmesh/desk.js",583,25),$s26=$site("mods/hotmesh/desk.js",586,26),$s27=$site("mods/hotmesh/desk.js",613,27),$s28=$site("mods/hotmesh/desk.js",636,28),$s29=$site("mods/hotmesh/desk.js",655,29),$s30=$site("mods/hotmesh/desk.js",657,30),$s31=$site("mods/hotmesh/desk.js",683,31),$s32=$site("mods/hotmesh/desk.js",709,32),$s33=$site("mods/hotmesh/desk.js",710,33),$s34=$site("mods/hotmesh/desk.js",714,34),$s35=$site("mods/hotmesh/desk.js",773,35),$s36=$site("mods/hotmesh/desk.js",785,36),$s37=$site("mods/hotmesh/desk.js",903,37),$s38=$site("mods/hotmesh/desk.js",933,38),$s39=$site("mods/hotmesh/desk.js",953,39),$s40=$site("mods/hotmesh/desk.js",970,40),$s41=$site("mods/hotmesh/desk.js",971,41),$s42=$site("mods/hotmesh/desk.js",972,42),$s43=$site("mods/hotmesh/desk.js",972,43),$s44=$site("mods/hotmesh/desk.js",982,44),$s45=$site("mods/hotmesh/desk.js",998,45),$s46=$site("mods/hotmesh/desk.js",1070,46),$s47=$site("mods/hotmesh/desk.js",1163,47),$s48=$site("mods/hotmesh/desk.js",1163,48),$s49=$site("mods/hotmesh/desk.js",1167,49);import * as inspector from "./inspector.js"
let viewer=null,showPreview=false
import * as split from "./compare.js"
import {jump,hasReturn,returnTrip} from "./jump.js"
import {looks,tasks,proposals,approve,plan,optimize,startJob,tick,detach} from "./workflow.js"
import {entries,catalog,refresh,register,valid,metrics,sizeText,percent} from "./catalog.js"
import {describe,collect,edit,reverse,commit,canUndo,undo,canRedo,redo,pendingUndo,undoBlockers,place,propose,turnPlacement,cancelPlace,protectedPaths} from "./scene.js"
export const local=true
export const schema={active:'bool'}
const state={tab:'scene',selection:new Set(),list:[],page:0,advanced:false,filter:'All',sort:false,hidden:new Set(),note:'',dirty:true}
const s=state

let rebuildBrowser=55
let siblings=false,folderInfo='',gridAnchor='',colHandles=[],dragColumn=null,guideSeen=false,prevTab='',intro=false,routeShelf=null,showFactsAt='',flashHint=true,drawerOptions=false,previewExpanded=false
const hintKey='hotmesh-intro1'
$run.rule=2;storage.read(hintKey).then(v=>{guideSeen=v==='hide';if(guideSeen)s.dirty=true}).catch(()=>{})
function dismissIntro(){const $r=$run.rule,$t=$run.thing;try{guideSeen=true;$run.rule=2;storage.write(hintKey,'hide').catch(()=>{});$run.rule=$r;}finally{$run.rule=$r;$run.thing=$t}}
function rememberSpot(){const $r=$run.rule,$t=$run.thing;try{if(s.swap||compact())return;stashPlace();prevTab=s.tab;$run.rule=2;storage.write('hotmesh-last2',JSON.stringify([s.tab,dir,s.scope,allFiles])).catch(()=>{});$run.rule=$r;}finally{$run.rule=$r;$run.thing=$t}}
storage.read('hotmesh-last2').then(v=>{if(v){const data=JSON.parse(v);if(Array.isArray(data)&&['scene','library','graph','workshop','workspace','bin'].includes(data[0])&&typeof data[1]==='string')routeShelf=data}}).catch(()=>{})
function resume(){const $r=$run.rule,$t=$run.thing;try{if(prevTab&&places.has(prevTab)){const goBack=prevTab;s.tab='';location(goBack)}else if(routeShelf){go(routeShelf[0]);dir=routeShelf[1];s.scope=['game','here','work'].includes(routeShelf[2])?routeShelf[2]:'here';allFiles=!!routeShelf[3];$run.rule=2;s.list=gather();$run.rule=$r;}else go('library')}finally{$run.rule=$r;$run.thing=$t}}

import * as find from "./discovery.js"
let cycleHits=[],cycleAt=0,lastPick=null,focusMark=null,movement=[],factsPath='',nickInput=null,nicks={},mapView=null,help=false,selectionSheet=false,treeMode=false,inspectorTools=false,collapsedRail=false,treeWidth=203,previewWidth=0,dragBar=null,facets=find.blank(),sortField='',reverseSort=false,flatView=false,cardSize=205,historyQ=[],recentKey='',searchKey='hotmesh-finds-2',keyRig,navKey,order=[],cursor=-1,anchorKey=null,heldPicks=null,visibleKeys=[],drawCells=[],treeKeys=[],treeIndex=-1
const places=new Map(),draftBank=new Map()
let draftID='',longEdit=false,manualJob=false,watchOutputs=[],issue='',resultsExpanded=false,logList=false,logTips=false
function saveDraft(){const $r=$run.rule,$t=$run.thing;try{
 if(draftBox&&choice)drafts[choice]=draftBox.text||''
 if(choice&&changeInput&&(s.review?.mode==='redraw'||s.prompt?.path))drafts[choice]=changeInput.text||''
 if(!draftID)return
 draftBank.set(draftID,{choice,drafts:{...drafts},tune,budget:s.budget})
 $run.rule=2;if(draftBank.size>48)draftBank.delete(draftBank.keys().next().value);$run.rule=$r;
}finally{$run.rule=$r;$run.thing=$t}}
function bindDraft(paths){const id=paths.slice().sort().join('|');if(id===draftID)return
 if(draftID)saveDraft();draftID=id;const memo=draftBank.get(id);drafts=memo?{...memo.drafts}:{};choice=memo?.choice||'';warning='';longEdit=false
 if(memo){tune=memo.tune;s.budget=memo.budget}
}
function reviewTarget(p,from){const e=entries.get(p);return (e?.name?.split(' · ')[0]||'Unindexed model')+' · '+(e?.tag||from)}
function applyReady(){const $r=$run.rule,$t=$run.thing;try{const op=[];let skipped=0
 if(!watchOutputs.length||!split.compare.approved||watchOutputs.some(r=>r.builder!==undefined&&r.builder!==me.builds))return
 if(watchOutputs.length&&watchOutputs[0].run)watchOutputs[0].run.reviewCopies=[]
 $run.rule=2;for(const r of watchOutputs){const now=describe(r.obj.t);if(!now||now.path!==r.obj.path||now.key!==r.obj.key||now.privateView!==r.obj.privateView||now.readonly){skipped++;continue}
 const changes=edit([r.obj],r.dest);if(changes)op.push(...changes);else skipped++}
 if(op.length)commit(op);watchOutputs=[];split.dispose();go('scene',op.length+' swapped · '+skipped+' skipped'+(op.length?' · Undo to restore':''));$run.rule=$r;
}finally{$run.rule=$r;$run.thing=$t}}
function readyPairs(o){const j=o.job,rows=[];for(const obj of j.reviewCopies||[]){const dest=j.results?.get(j.models.get(obj.path));if(dest?.state==='ok'&&valid(dest.path)&&obj.path!==dest.path)rows.push({obj,dest:dest.path,builder:j.builder,run:j})}return rows}
function showReady(o){const pairs=readyPairs(o);if(!pairs.length)return;watchOutputs=pairs;split.batch(pairs)}
function resultMenu(rows,o){const dest=[...new Set([...(o.job.results?.values()||[])].filter(r=>r.state==='ok'&&valid(r.path)).map(r=>r.path))],ready=readyPairs(o)
 const view=()=>{term.show=false;go('workshop');dir='';resetSearch();for(const p of dest){register(p);s.selection.add(p)}s.seek=dest[0];s.note='New versions · '+dest.length+' selected'}
 rows.push(group([label(o.job.mode+' · '+o.msg,DIM,12,flex),...(ready.length?[button('confirmOutputs:'+o.job.id,'Compare ×'+ready.length,()=>showReady(o),'gold','flex:none;')]:[]),...(dest.length?[button('results:'+o.job.id,'View '+dest.length,view,'mint','flex:none;')]:[])]))
}
function pairBack(){s.returnFocus=split.compare.swap?'actions':'compareNow';watchOutputs=[];split.dispose()}

const keyOf=r=>s.tab==='scene'?r.id:r.path
function sortColumn(field){if(sortField===field)reverseSort=!reverseSort;else{sortField=field;reverseSort=['bytes','tex','tris','placed'].includes(field)}s.dirty=true}
function resetSearch(){s.query='';s.family='';s.filter='All';facets=find.blank();s.closed.clear();s.note='';s.dirty=true;cursor=-1}
function prior(){if(past.length){future.push(dir);visit(past.pop(),false)}}
function following(){if(future.length){past.push(dir);visit(future.pop(),false)}}
function saveQuery(){const $r=$run.rule,$t=$run.thing;try{const q=(s.query||'').trim();if(!q||q===recentKey||!results||q.length>120)return;recentKey=q;historyQ=[q,...historyQ.filter(x=>x!==q)].slice(0,8);$run.rule=2;storage.write(searchKey,JSON.stringify(historyQ)).catch(()=>{});$run.rule=$r;}finally{$run.rule=$r;$run.thing=$t}}
storage.read(searchKey).then(v=>{if(v){const list=JSON.parse(v);if(Array.isArray(list))historyQ=list.filter(x=>typeof x==='string').slice(0,8)}}).catch(()=>{})
function pickSet(keys,on){const $r=$run.rule,$t=$run.thing;try{for(const k of keys)if(on)s.selection.add(k);else s.selection.delete(k);if(on&&s.tab!=='bin'){const chosen=selected();$run.rule=2;remember(chosen.map(e=>e.path));$run.rule=$r;}s.confirm='';s.dirty=true}finally{$run.rule=$r;$run.thing=$t}}
function clearPicked(){heldPicks={tab:s.tab,keys:[...s.selection]};s.selection.clear();clearDraft();s.confirm='';s.dirty=true}
function stashPlace(){if(!s.tab||s.swap)return;places.set(s.tab,{dir,allFiles,past:past.slice(),future:future.slice(),branches:new Set(branches),closed:new Set(s.closed),filter:s.filter,scope:s.scope,q:s.query,railY:rail?.scroll?.y||railY,facets:{...facets}})}
function location(tab){const $r=$run.rule,$t=$run.thing;try{if(s.tab===tab)return;stashPlace();const memo=places.get(tab);go(tab);if(memo){dir=memo.dir;allFiles=!!memo.allFiles;past=memo.past;future=memo.future;branches=memo.branches;s.closed=memo.closed;s.filter=memo.filter;s.query=memo.q;railY=memo.railY;facets=memo.facets;if(tab==='scene'){s.scope=memo.scope;$run.rule=2;s.list=gather();$run.rule=$r;}}}finally{$run.rule=$r;$run.thing=$t}}

function signal(row){
 if(focusMark){destroy(focusMark);focusMark=null}
 if(!row?.t?.at||row.remote||row.parent||row.path.startsWith('mesh:'))return
 const p=row.t.at
 focusMark=$spawnAt($s0, {at:[p.space,p.x,p.y+(row.t.size?.y||1)*(row.key==='shown'?.65:1.15),p.z],style:'background:#18342e;color:#9ef4ce;padding:5px 9px;border-radius:6px;font:600 13px sans-serif;white-space:nowrap;pointer-events:none;',text:'#'+row.id+'  ·  '+shortName(entries.get(row.path)),ends:time.now+2.25})
}
function chooseCard(k,path,lib,box=false){const $r=$run.rule,$t=$run.thing;try{
 saveQuery();cursor=order.findIndex(r=>keyOf(r)===k)
 const start=order.findIndex(r=>keyOf(r)===anchorKey)
 $run.rule=2;if(!s.swap&&navKey?.shift.held&&start>=0&&cursor>=0){pickSet(order.slice(Math.min(cursor,start),Math.max(cursor,start)+1).map(keyOf),true);return}
 anchorKey=k
 const had=s.selection.has(k)
 if(s.swap)s.selection.clear()
 if(had)s.selection.delete(k);else{s.selection.add(k);if(!s.swap)remember([path])}
 s.confirm='';s.note='';s.dirty=true
 if(!had&&!box&&!s.swap&&s.tab!=='bin'&&s.autoJump!==false){
  const direct=lib?null:s.list.find(r=>r.id===k)
  if(direct)signal(direct);s.note=direct?.parent?'Attached copy · use File details for the parent':jump(path,direct,s.studioJump)
  if(!s.note&&lib&&valid(path))s.note='Not placed here · preview only'
 };$run.rule=$r;
}finally{$run.rule=$r;$run.thing=$t}}
s.purged=new Set();s.workspace=new Set();s.outline=false;s.scope='here'
function gather(){const $r=$run.rule,$t=$run.thing;try{$run.rule=2;return collect(s.tab!=='scene'||s.scope==='game')}finally{$run.rule=$r;$run.thing=$t}}
function scope(v){dir='';past=[];future=[];s.scope=v;go('scene')}
function remember(paths){if(!s.workspace.size&&paths.length&&!guideSeen)s.firstPick=true;if(s.tab==='bin')return;let changed=false;for(const p of paths)if(p&&!s.purged.has(p)&&!s.workspace.has(p)){s.workspace.add(p);changed=true}if(changed)save()}
function unpin(){for(const p of s.selection)s.workspace.delete(p);save();go('workspace','Removed from workspace only')}
function clearWork(){s.previous=new Set(s.workspace);s.workspace.clear();save();go('workspace','Workspace cleared · originals kept')}
function restoreWork(){for(const p of s.previous)s.workspace.add(p);s.previous=null;save();go('workspace','Workspace restored')}

s.budget=9000;s.styleChoice=0;s.requests=[];s.textEdit=''
let changeInput=null
const key='hotmesh-shelf-v1',binPlaces=new Map()
function save(){const $r=$run.rule,$t=$run.thing;try{$run.rule=2;storage.write(key,JSON.stringify([[],[...s.hidden],[...s.workspace],[...s.purged],[...binPlaces]])).catch(()=>{});$run.rule=$r;}finally{$run.rule=$r;$run.thing=$t}}
function prefs(){const $r=$run.rule,$t=$run.thing;try{if(s.read)return;s.read=true;$run.rule=2;storage.read(key).then(v=>{
 if(!v)return
 const value=JSON.parse(v);if(!Array.isArray(value))return
 const paths=a=>Array.isArray(a)?a.filter(p=>valid(p)||typeof p==='string'&&/^mesh:[\w/-]+$/.test(p)):[]
 const [,hidden,work,purged,where]=value
 for(const p of paths(purged))s.purged.add(p)
 for(const p of paths(work))if(!s.purged.has(p))s.workspace.add(p)
 for(const p of paths(hidden))if(!s.purged.has(p))s.hidden.add(p)
 if(Array.isArray(where))for(const r of where){if(!Array.isArray(r)||!s.hidden.has(r[0]))continue
  const h=r[1];if(typeof h?.dir==='string'&&['library','workspace','workshop','graph'].includes(h.tab))binPlaces.set(r[0],{dir:h.dir,tab:h.tab,all:h.all===true})}
 s.dirty=true
 }).catch(()=>{});$run.rule=$r;}finally{$run.rule=$r;$run.thing=$t}}
import {term,poll,refreshLog,dismiss,track} from "./terminal.js";$run.rule=3;
const tabLog=$spawnAt($s1, {style:'display:none',press:{},text:'Terminal'})
tabLog.hm='terminal'
const root=$spawnAt($s2, {style:'display:none',children:[]})
const toggle=$spawnAt($s3, {text:'◇  Hotmesh',press:{},style:'display:none'})
toggle.hm='open'
const GOLD='#ffc563',MINT='#8ce5c1',INK='#edf3fc',DIM='#a6b5c7',BLACK='#241c12',LINE='rgba(255,255,255,.11)'
const panel='position:absolute;display:flex;flex-direction:column;gap:5px;padding:8px;background:#131820;border:1px solid #384654;border-radius:12px;box-shadow:0 18px 60px #0009;'
const label=(text,color=INK,px=14,extra='')=>$spawnAt($s4, {text,style:`font:500 ${px}px sans-serif;color:${color};white-space:nowrap;overflow:hidden;text-overflow:ellipsis;${extra}`})
const group=(children,extra='')=>$spawnAt($s5, {style:'display:flex;align-items:center;gap:6px;flex-shrink:0;'+extra,children})
const col=(children,extra='')=>group(children,'flex-direction:column;align-items:stretch;'+extra)
const flex='flex:1 1 0;min-width:0;'
const base='display:flex;align-items:center;justify-content:center;flex:1 1 auto;min-width:0;padding:0 8px;font:550 13px sans-serif;height:31px;white-space:nowrap;border-radius:6px;cursor:pointer;&:hover{filter:brightness(1.25)} &:active{transform:scale(.96)};'
let refreshActionLabels=true
let controls=[],input=null
function button(id,text,fn,type='',css='',kids=null){
 const tone=type==='gold'?[GOLD,BLACK]:type==='danger'?['#5c292a','#ffb6a1']:type==='on'?['#394331',GOLD]:type==='mint'?['#203f39',MINT]:['#242d3a',INK]
 const style=base+`background:${tone[0]};color:${tone[1]};border:1px solid ${type==='on'?GOLD:LINE};`+css
 const b=$spawnAt($s6, kids?{style,press:{},children:kids}:{style,press:{},text});b.hm=id;controls.push({b,fn});return b
}
const sm='flex:0 0 38px;padding:0;'
function reset(){saveDraft();s.newMenu=false;clearDraft();s.commands=false;s.prompt=null;s.changed=undefined;s.refocus=false;s.review=null;s.seek=null;s.selection.clear();s.page=0;s.query='';s.filter='All';s.family='';s.note='';s.dirty=true}
function go(tab,note=''){const $r=$run.rule,$t=$run.thing;try{siblings=false;drawerOptions=false;cancelPlace();watchOutputs=[];treeMode=false;selectionSheet=false;help=false;cursor=-1;anchorKey=null;facets=find.blank();split.dispose();s.historyPanel=false;reset();drawer=false;if(tab!==s.tab){dir='';past=[];future=[];branches=new Set(['']);railY=0;s.closed.clear()} s.tab=tab;s.inbox=false;s.note=note;s.special='';s.confirm='';$run.rule=2;s.list=gather();s.swap=null;s.advanced=false;$run.rule=$r;}finally{$run.rule=$r;$run.thing=$t}}
function selected(){return s.tab==='scene'?s.list.filter(a=>s.selection.has(a.id)):[...s.selection].map(p=>entries.get(p)).filter(Boolean)}
function rollback(){const $r=$run.rule,$t=$run.thing;try{if(!s.op)return true
 $run.rule=2;if(!reverse(s.op)){s.note='A model changed elsewhere. No overwrite.';s.op=null;return false}
 s.op=null;return true
}finally{$run.rule=$r;$run.thing=$t}}
const WIRE_SVG = (() => {
  const c = "#2a2522", ln = [];
  for (const r of [0.35, 0.7, 1]) ln.push(`<ellipse cx="0" cy="0" rx="${r * 18}" ry="18"/>`);
  for (const y of [-12, 0, 12]) { const w = Math.sqrt(324 - y * y); ln.push(`<ellipse cx="0" cy="${y}" rx="${w}" ry="${w * 0.28}"/>`); }
  return URL.createObjectURL(new Blob([`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-21 -21 42 42"><g fill="none" stroke="${c}" stroke-width="1.3">${ln.join("")}</g></svg>`], { type: "image/svg+xml" }));
})();
const fold=$spawnAt($s7, {press:{},text:'⌄',style:'display:none'})
const shortcuts=['Game repo','Scene','Workshop','Pick'].map(text=>$spawnAt($s8, {press:{},text,style:base+'background:#ffffff15;color:white;padding:0 3px;font-size:12px;'}))
const handle=$spawnAt($s9, {press:{},text:'⠿',style:base+'flex:0 0 38px;padding:0;cursor:move;color:#ffd595;font-size:22px;'})
const grip=$spawnAt($s10, {press:{},text:'⠿   HOTMESH    /    FILES',style:'display:none'})
let floating={},moving=null
const positionKey='hotmesh-floating-v1'
$run.rule=2;storage.read(positionKey).then(v=>{if(v&&!moving&&!floating.bar&&!floating.panel)floating=JSON.parse(v)||{}}).catch(()=>{})
function anchor(id,h,w,height,X,Y){const $r=$run.rule,$t=$run.thing;try{let [l,t,W,H]=canvas.safeArea,right=l+W-w-6,low=t+H-height-6
 let [a,b]=floating[id]||[X,Y];if(h.press.pressed)moving={id,dx:pointer.x-a,dy:pointer.y-b,px:pointer.x,py:pointer.y}
 $run.rule=2;if(moving?.id===id){if(h.press.held){if(pointer.x!==moving.px||pointer.y!==moving.py){a=pointer.x-moving.dx;b=pointer.y-moving.dy}else{a+=pointer.dx||0;b+=pointer.dy||0}moving.px=pointer.x;moving.py=pointer.y}else{moving=null;storage.write(positionKey,JSON.stringify(floating)).catch(()=>{})}}
 let xy=[Math.max(l+5,Math.min(right,a)),Math.max(t+5,Math.min(low,b))];if(moving?.id===id){if(xy[0]-l<19)xy[0]=l+6;else if(right-xy[0]<14)xy[0]=right;if(xy[1]-t<19)xy[1]=t+6;else if(low-xy[1]<14)xy[1]=low;floating[id]=xy}return xy}finally{$run.rule=$r;$run.thing=$t}}
s.tree=true;s.closed=new Set();$run.rule=3;
const curtain=$spawnAt($s11, {style:'display:none'})

function compact(){return s.special==='pick'||s.special==='preview'||s.special==='place'}
function wide(){return s.active&&!compact()}




let colWidths=[0,16,12,9,24,11],showCols=[true,true,true,true,true,true],folderGrip=null,previewGrip=null,widthDrag=null,layoutDirty=false



const layoutKey='hotmesh-panels-v1'
function saveLayout(){const $r=$run.rule,$t=$run.thing;try{$run.rule=2;storage.write(layoutKey,JSON.stringify([treeWidth,previewWidth,collapsedRail,colWidths,showCols,cardSize])).catch(()=>{});$run.rule=$r;}finally{$run.rule=$r;$run.thing=$t}}
$run.rule=2;storage.read(layoutKey).then(raw=>{if(!raw)return;const a=JSON.parse(raw);if(!Array.isArray(a))return
 if(Number.isFinite(a[0])&&a[0]>=150&&a[0]<=370)treeWidth=a[0]
 if(Number.isFinite(a[1])&&a[1]>=0&&a[1]<=600)previewWidth=a[1]
 collapsedRail=a[2]===true
 if(Array.isArray(a[3])&&a[3].length===6&&a[3].every(v=>Number.isFinite(v)&&v>=0&&v<=60))colWidths=a[3]
 if(Array.isArray(a[4])&&a[4].length===6&&a[4].every(v=>typeof v==='boolean')&&a[4][0])showCols=a[4]
 if([160,205,275].includes(a[5]))cardSize=a[5];s.dirty=true}).catch(()=>{})
function resetWidths(){treeWidth=203;previewWidth=0;collapsedRail=false;colWidths=[0,16,12,9,24,11];showCols=[true,true,true,true,true,true];saveLayout()}
function handleWidths(){const $r=$run.rule,$t=$run.thing;try{if(!s.active)return
 if(folderGrip?.press?.pressed)widthDrag=[1,pointer.x,treeWidth]
 if(previewGrip?.press?.pressed)widthDrag=[-1,pointer.x,viewer?.viewWidth||300]
 $run.rule=2;if(widthDrag){const [sign,start,was]=widthDrag,g=sign===1?folderGrip:previewGrip
  if(g?.press?.held){const now=was+sign*(pointer.x-start);if(sign===1){treeWidth=Math.round(Math.min(370,Math.max(158,now)));if(rail)rail.style=rail.style.replace(/flex:0 0 [0-9]+px;/,'flex:0 0 '+treeWidth+'px;')}
   else{previewWidth=Math.round(Math.min(560,span()*.41,Math.max(240,now)));if(viewer){viewer.viewWidth=previewWidth;viewer.parent.style=viewer.parent.style.replace(/margin-right:[0-9]+px;/,'margin-right:'+(previewWidth+8)+'px;')}}}
  else{widthDrag=null;saveLayout();s.dirty=true}};$run.rule=$r;
}finally{$run.rule=$r;$run.thing=$t}}


function span(){return compact()?Math.min(400,canvas.safeArea[2]-14):canvas.safeArea[2]};$run.rule=3;
const updateBtn=$spawnAt($s12, {press:{},text:'Update',style:'display:none'})
updateBtn.hm='updateHotmesh'
let installed='',latest='',checking=null,nextCheck=0,requested=null
function newer(v,old){
 const sem=/^\d+\.\d+\.\d+$/
 if(!sem.test(v)||!sem.test(old))return false
 const a=v.split('.'),b=old.split('.')
 for(let i=0;i<3;i++)if(+a[i]!==+b[i])return +a[i]>+b[i]
 return false
}
function updateTitle(a,b,tiny){const $r=$run.rule,$t=$run.thing;try{
 $run.rule=2;updateBtn.style='display:none'
 if(tiny||!room.build||!me.builds)return
 if(time.now>=nextCheck){
  nextCheck=time.now+180
  files.bytes('mods/hotmesh/mod.json').then(data=>{const $r=$run.rule,$t=$run.thing;try{installed=JSON.parse(new TextDecoder().decode(data)).version||'';if(installed){$run.rule=2;storage.read('hm-update-target').then(goal=>{const $r=$run.rule,$t=$run.thing;try{if(goal&&(goal===installed||newer(installed,goal))){s.note='Updated · Hotmesh '+installed;s.dirty=true;$run.rule=2;storage.write('hm-update-target','').catch(()=>{});$run.rule=$r;}}finally{$run.rule=$r;$run.thing=$t}}).catch(()=>{});$run.rule=$r;}}finally{$run.rule=$r;$run.thing=$t}}).catch(()=>{installed=''})
  for(const t of $havingAt($s13, 'mods/hotmesh/channel')){$run.thing=t;$z(t['mods/hotmesh/channel'].refresh+=$adds(1));};$run.thing=$t;
 }
 for(const t of $havingAt($s14, 'mods/hotmesh/channel')){checking=t['mods/hotmesh/channel'].check;requested=t['mods/hotmesh/channel'].job}
 const result=checking?.['mods/hotmesh/release']
 if(result?.version)latest=result.version
 if(!newer(latest,installed))return
 const busy=tasks.active||requested&&!requested['mods/hotmesh/upgrade']?.done
 updateBtn.text=busy?(tasks.active?'Job active':'Requested'):'↑ Update'
 updateBtn.style=base+`position:absolute;left:${a+5}px;top:${b+4}px;width:87px;height:30px;border:1px solid #528674;background:#1c4038;color:#acffdc;z-index:63;font-size:12px;`
 if(!busy&&updateBtn.press.pressed){s.updatePrompt=true;s.dirty=true};$run.rule=$r;
}finally{$run.rule=$r;$run.thing=$t}}
function placePanel(){const $r=$run.rule,$t=$run.thing;try{curtain.style=wide()?'position:absolute;left:0;top:0;width:100vw;height:100vh;background:#131820;z-index:58;':'display:none';$run.rule=2;tabLog.style='display:none';;$run.rule=$r;if(!s.active){$run.rule=2;updateBtn.style=grip.style='display:none';return}
 const [l,t,W,H]=canvas.safeArea,w=span(),big=wide(),tiny=compact()
 $run.rule=2;const [a,b]=big?[l,t]:anchor('panel',grip,w,Math.min(415,H-10),l+(W-w)/2,t+7)
 s.left=a;s.top=b;updateTitle(a,b,tiny)
 grip.text=w<440?titleFor(s.tab).toUpperCase():(big?'':'⠿   ')+'HOTMESH   /   '+(split.compare.open?'COMPARE':titleFor(s.tab).toUpperCase());$run.rule=$r;
 if(term.runs.length&&!tiny){
  const busy=term.runs.some(r=>!r.ended)
  tabLog.text=term.show?'‹ Files':busy?'● Terminal':'›_ Terminal'
  $run.rule=2;tabLog.style=base+`position:absolute;left:${a+(updateBtn.style==='display:none'?6:102)}px;top:${b+4}px;height:30px;width:94px;z-index:65;background:#143b38;color:#92efce;`
  grip.text=w<570?'':term.show?'HOTMESH   /   TERMINAL':'HOTMESH   /   FILES';$run.rule=$r;
 }
 $run.rule=2;grip.style=`position:absolute;left:${a}px;top:${b}px;width:min(${w}px,calc(100vw - ${a+(big?0:7)}px - env(safe-area-inset-right)));height:38px;display:flex;align-items:center;justify-content:center;border-radius:${big?'0':'15px 15px 0 0'};background:#242e3c;color:#e9eef9;font:700 11px sans-serif;letter-spacing:2px;cursor:${big?'default':'move'};z-index:61;`


 const limit=Math.max(72,t+H-b-(big?38:46))
 const room=limit;s.height=room;$run.rule=$r;
 if(s.pairMounted){$run.rule=2;split.update(a,b+38,Math.min(w,canvas.width-52-a),room,s.frameDt||.016);$run.rule=$r;}
 $run.rule=2;if(viewer){
  const right=Math.min(a+w,canvas.width-52),width=right-a,side=!!viewer.viewWidth
  const extra=(viewer.stats?viewer.stats+6:0)+(viewer.extra||0)
  const pw=side?viewer.viewWidth:width-16,ph=side?Math.min(room-(extra?146:219),pw+81+extra):room-16
  const top=side?51:7
  if(previewGrip)previewGrip.style=base+'position:absolute;right:'+(pw+6)+'px;top:'+top+'px;width:9px;height:'+ph+'px;z-index:12;background:transparent;padding:0;cursor:ew-resize;color:#647c96;font-size:14px;&:hover{background:#54718b;}'
  viewer.pane.style=`position:absolute;top:${top}px;right:7px;width:${pw}px;height:${ph}px;display:flex;flex-direction:column;gap:6px;padding:7px;background:#1c2532;border-radius:8px;z-index:5;`
  inspector.update(viewer,right-pw/2-8,b+38+top+(ph-extra)/2-6,pw-14,ph-81-extra,viewer.dt)
 }








 root.style=panel+`left:${a}px;top:${b+38}px;width:min(${w}px,calc(100vw - ${a+(big?0:7)}px - env(safe-area-inset-right)));${big||listBox||s.sheet?'height':'max-height'}:${room}px;${s.sheet?'overflow:hidden;':listBox?'overflow-y:auto;padding-bottom:10px;padding-right:9px;'  :'overflow-y:auto;& > * {flex-shrink:0;}'}${big?'border:none;border-radius:0;box-shadow:none;':'border-radius:0 0 16px 16px;'}z-index:59;${w<400?'padding:6px;':''}`;$run.rule=$r;
}finally{$run.rule=$r;$run.thing=$t}}
shortcuts.forEach((b,i)=>b.hm='shortcut'+i)
const bar=$spawnAt($s15, {style:'display:none',children:[handle,...shortcuts,fold]})
let expanded=false,x=18,y=58,drag=null
$run.rule=2;storage.read('hotmesh-position').then(v=>{if(v&&!drag)[x,y]=JSON.parse(v)}).catch(()=>{})
function close(){const $r=$run.rule,$t=$run.thing;try{s.updatePrompt=false;rememberSpot();cancelPlace();factsPath='';nickInput=null;mapView=null;watchOutputs=[];help=false;selectionSheet=false;split.dispose();s.commands=false;$run.rule=2;rollback();s.inbox=false;s.review=null;s.active=false;s.special='';s.dirty=true;$run.rule=$r;}finally{$run.rule=$r;$run.thing=$t}}
function open(){prefs();s.active=true;refresh();s.scope='here';go('scene');s.requests=proposals()}
function changeFilter(v){const $r=$run.rule,$t=$run.thing;try{cursor=-1;s.commands=false;if(v==='Unused'){if(dir){past.push(dir);future=[];dir=''}s.query='';s.closed.clear();$run.rule=2;s.list=gather();$run.rule=$r;}s.note='';s.confirm='';s.filter=v;s.page=0;s.family=''}finally{$run.rule=$r;$run.thing=$t}}
function usedCounts(){
 const m=new Map();for(const r of s.list)m.set(r.path,(m.get(r.path)||0)+1);return m
}
function spare(){
 const safe=protectedPaths()
 for(const a of entries.values())if(!a.raw||a.linked)safe.add(a.path)
 for(const p of tasks.active?.paths||[])safe.add(p)
 for(const p of tasks.active?.sources||[])safe.add(p)
 for(const t of s.requests)for(const p of t['mods/hotmesh/proposal'].batch.split(','))safe.add(p)
 for(const p of safe){const a=entries.get(p);if(a?.raw)safe.add(a.raw)}
 return new Set([...entries.keys()].filter(p=>!safe.has(p)&&!s.hidden.has(p)))
}
let allFiles=false
let dir='',past=[],future=[],branches=new Set(['']),drawer=false,rail=null,railY=0
const hostNames=new Map();$run.rule=3;
files.bytes('world.config.yaml').then(data=>{const txt=new TextDecoder().decode(data);let active=false,name=''
 for(const line of txt.split('\n')){if(/^places:/.test(line)){active=true;continue}if(!active)continue;if(/^\S/.test(line))break
 const k=line.match(/^  ([^:]+):/);if(k)name=k[1].trim().replace(/["'/]/g,'')
 const m=line.match(/at:\s*\[\s*(\d+)\s*,/);if(m&&name&&!hostNames.has(+m[1]))hostNames.set(+m[1],name)}s.dirty=true}).catch(()=>{})
function spaceName(id){return 'Scene '+id+(hostNames.has(id)?' · '+hostNames.get(id):'')}
function sceneSource(r){const e=entries.get(r.path);return spaceName(r.space)+'/'+(e?.sources?.[0]||e?.props?.[0]&&e.props[0]+'.js'||'Session models')}
function sources(e){if(s.tab==='scene')return [sceneSource(e)];if(s.tab==='workshop')return [(e.procedural?'Designs':e.raw?'Versions':e.sources?.length?'Originals':'Imports')+'/'+(e.sources?.[0]||e.props?.[0]&&e.props[0]+'.js'||'Session models')];return e.sources?.length?e.sources:(e.props||[]).map(p=>p+'.js')}
function inside(e){return sources(e).some(f=>f===dir||f.startsWith(dir+'/'))}
function primary(e){return sources(e).find(f=>!dir||f===dir||f.startsWith(dir+'/'))||'Session models'}
function visit(path,record=true){siblings=false;
 if(record&&path!==dir){past.push(dir);future=[]}
 dir=path;drawer=false;s.page=0;cursor=-1;s.note='';s.closed.clear();branches.add('')
 const parts=path.split('/');for(let i=1;i<parts.length;i++)branches.add(parts.slice(0,i).join('/'))
}
function explorer(narrow){const $r=$run.rule,$t=$run.thing;try{
 const scene=s.tab==='scene',shop=s.tab==='workshop'||scene
 const dirs=new Map([['',new Set()]]),counts=new Map();let totalModels=0
 const add=file=>{let parent='';for(const part of file.split('/')){const k=parent?parent+'/'+part:part;dirs.get(parent).add(k);if(!dirs.has(k))dirs.set(k,new Set());parent=k}}
 const shownFiles=new Set()
 const include=f=>{shownFiles.add(f);add(f)}
 const matches=find.query(s.query||'')
 if(!shop&&s.filter==='All'&&!s.family&&!find.active(facets).length)for(const file of catalog.files||[]){
   const textures=catalog.textures?.[file]||[]
   if((allFiles||textures.length||/\.(glb|gltf|fbx|obj|usd[zac]?|dae|blend|png|jpe?g|webp|ktx2?|dds|exr|tga|hdr|pbr\.json)$/i.test(file))&&matches(file+' '+textures.join(' ')))include(file)
 }
 const totals=new Map(),constrained=!!(s.query||find.active(facets).length||s.filter!=='All'||s.family)
 if(constrained){for(const r of scene?s.list:entries.values()){
   if(!scene&&(s.hidden.has(r.path)||s.purged.has(r.path)))continue
   const seen=new Set();for(const file of sources(r)){let k='';for(const part of file.split('/')){k=k?k+'/'+part:part;seen.add(k)}}for(const k of seen)totals.set(k,(totals.get(k)||0)+1)
 }}
 $run.rule=2;for(const e of filtered(true)){
   const seen=new Set()
   totalModels++;for(const file of sources(e)){include(file);let k='';for(const part of file.split('/')){k=k?k+'/'+part:part;seen.add(k)}}
   for(const k of seen)counts.set(k,(counts.get(k)||0)+1)
 }
 {past=past.filter(p=>dirs.has(p));future=future.filter(p=>dirs.has(p))}
 if(dir&&!dirs.has(dir)){while(dir&&!dirs.has(dir))dir=dir.split('/').slice(0,-1).join('/');s.note='Folder unavailable · showing '+(dir||titleFor(s.tab))}
 const compact='height:26px;padding:0 4px;font-size:12px;border-radius:4px;',arrow=compact+'flex:0 0 30px;font-size:19px;';$run.rule=$r;
 const steps=dir?dir.split('/'):[],nav=[button('backDir','‹',()=>{if(past.length)prior();else s.note='No earlier folder here'},'',arrow+(!past.length?'opacity:.4;':'')),button('forwardDir','›',()=>{if(future.length)following();else s.note='No later folder here'},'',arrow+(!future.length?'opacity:.4;':'')),button('upDir','↑',()=>{if(dir)visit(steps.slice(0,-1).join('/'));else s.note='Already at the top folder'},'',arrow)]
 if(!narrow&&!s.swap)nav.unshift(button('foldRail',collapsedRail?'☰':'◧',()=>{collapsedRail=!collapsedRail;saveLayout()},collapsedRail?'on':'',arrow))
 if(narrow)nav.push(button('folders','☰',()=>drawer=!drawer,drawer?'on':'',arrow))
 s.navHints=nav.filter(b=>b.hm==='backDir'&&!past.length||b.hm==='forwardDir'&&!future.length||b.hm==='upDir'&&!dir);for(const b of s.navHints)b.hover={}
 const crumbs=[button('homeDir',scene?'Scene':shop?'Workshop':'Game repo',()=>visit(''),dir?'':'on',compact+'flex:0 0 75px;')]
 steps.forEach((part,i)=>{if(i<steps.length-(narrow?1:3))return;crumbs.push(button('crumb'+i,'',()=>visit(steps.slice(0,i+1).join('/')),i===steps.length-1?'on':'',compact,[label('›  '+part,INK,12,flex)]))})
 if(dir)crumbs.push(button('siblings','⋯',()=>siblings=!siblings,siblings?'on':'',compact+'flex:none;width:27px;'))
 const address=group([...nav,group(crumbs,flex+'gap:2px;background:#0e131b;border-radius:7px;')],'gap:3px;')
 s.siblings=null
 if(siblings&&dir){const parent=steps.slice(0,-1).join('/'),adj=Array.from(dirs.get(parent)||[]).sort(find.compareNames)
  const items=[label(dir,GOLD,12,'white-space:normal;overflow-wrap:anywhere;flex:none;'),...adj.slice(0,120).map(k=>button('sibling:'+k,'',()=>visit(k),dir===k?'on':'',compact+'flex:none;',[label(k.split('/').pop(),INK,12,flex+'text-align:left;')]))]
  s.siblings=$spawnAt($s16, {style:'display:flex;flex-direction:column;gap:3px;padding:5px;max-height:126px;flex:none;overflow-y:auto;background:#1c2634;',scroll:{},children:items})
 }
 const mode=v=>{const $r=$run.rule,$t=$run.thing;try{allFiles=v;railY=0;$run.rule=2;if(rail)rail.scroll.y=0;;$run.rule=$r;changeFilter('All');s.query='';s.family='';dir='';branches=new Set(['']);s.closed.clear();if(narrow)drawer=true}finally{$run.rule=$r;$run.thing=$t}}
 if(!shop){
  const buttons=group([button('assetFiles','Models + textures',()=>mode(false),!allFiles?'gold':'',compact+'flex:1.45 1 0;'),button('allFiles','All files',()=>mode(true),allFiles?'gold':'',compact+'flex:1 1 0;')],'flex:0 0 '+(narrow?'28':'210')+'px;gap:2px;')
  if(narrow)s.fileSwitch=buttons;else address.children=[...address.children,buttons]
 }
 treeKeys=[]
 $run.rule=2;const focusRows=filtered(),shown=focusRows.map(keyOf),hits=shown.filter(k=>s.selection.has(k)).length;$run.rule=$r;
 const kids=[group([label(scene?'LIVE TREE':shop?'VIRTUAL FOLDERS':'FILES  ·  '+shownFiles.size,DIM,11,flex+'letter-spacing:1px;'),button('pathOnly','↤',()=>{branches=new Set(['']);const parts=dir.split('/');for(let i=1;i<=parts.length;i++)branches.add(parts.slice(0,i).join('/'))},'',compact+'flex:none;width:23px;')],'padding:2px 4px;')]
 $run.rule=2;if(dir&&shown.length&&!s.swap)kids.push(button('pickBranch',(hits===0?'○  ':hits===shown.length?'✓  ':'−  ')+hits+' / '+shown.length+' selected',()=>{const $r=$run.rule,$t=$run.thing;try{$run.rule=2;return pickSet(shown,hits!==shown.length);}finally{$run.rule=$r;$run.thing=$t}},hits?'on':'',compact+'flex:none;'));$run.rule=$r;
 if(dir&&dirs.get(dir)?.size){$run.rule=2;kids.push(label(dirs.get(dir).size+' children · '+shown.length+' models below',MINT,11,'height:21px;padding:4px;flex:none;'));$run.rule=$r;}
 function branch(path,d){const $r=$run.rule,$t=$run.thing;try{const nested=dirs.get(path),on=path===dir,expanded=branches.has(path),name=path?path.split('/').pop():scene?'Scene':shop?'Workshop':'Game repo'
 const lit=treeMode&&treeIndex===treeKeys.length;treeKeys.push({path,nested:!!nested.size})
 const icon=!nested.size?label('▤',on?GOLD:'#99b6cc',14,'flex-shrink:0;'):$spawnAt($s17, {style:`position:relative;width:14px;height:10px;flex-shrink:0;background:${on?'#ffd491':'#d49e55'};border-radius:2px;`,children:[$spawnAt($s18, {style:'position:absolute;top:-2px;width:7px;height:3px;border-radius:1px;background:#ffd491;'})]})
 $run.rule=2;kids.push(group([button('branch:'+path,nested.size?(expanded?'▾':'▸'):'·',()=>{if(!nested.size)visit(path);else if(expanded)branches.delete(path);else branches.add(path)},'',compact+'flex:0 0 19px;background:transparent;border:none;'),button('dir:'+path,'',()=>{visit(path);branches.add(path)},on?'on':'',compact+flex+'gap:6px;text-align:left;'+(lit?'background:#304867;border:1px solid #8ecbff;':on?'':'background:transparent;border:none;'),[icon,label(name,on?GOLD:INK,12,flex),label(constrained&&totals.get(path)?(counts.get(path)||0)+' / '+totals.get(path):nested.size?(path?String(counts.get(path)||''):String(shop?totalModels:shownFiles.size)):shop?String(counts.get(path)||''):sizeText(catalog.sizes?.get(path)),DIM,11,'flex-shrink:0;')])],`gap:0;margin-left:${Math.min(5,d)*10}px;border-left:1px solid #ffffff18;`));$run.rule=$r;
 if(expanded)for(const child of [...nested].sort((a,b)=>Number(!!dirs.get(b).size)-Number(!!dirs.get(a).size)||find.compareNames(a,b)))branch(child,d+1)
 }finally{$run.rule=$r;$run.thing=$t}}
 branch('',0)
 $run.rule=2;rail=$spawnAt($s19, {scroll:{y:railY},style:`display:flex;flex-direction:column;gap:1px;background:#1c232e;border:1px solid #ffffff13;border-radius:10px;padding:4px;overflow-y:auto;min-height:0;flex:${narrow?'1 1 0':'0 0 '+treeWidth+'px'};`,children:kids})
 return address
}finally{$run.rule=$r;$run.thing=$t}}
function filtered(across=false){const $r=$run.rule,$t=$run.thing;try{
 const lib=s.tab!=='scene',matches=find.query(s.query||'')
 const unused=s.filter==='Unused'
 let list=lib?[...entries.values()]:s.list
 $run.rule=2;list=list.filter(r=>{const e=entries.get(r.path);if(!e||s.swap&&e.procedural||!find.eligible(e,facets))return false
   if((s.tab==='workspace'||!lib&&s.scope==='work')&&!s.workspace.has(e.path))return false
   if(s.tab==='library'&&!allFiles&&e.procedural)return false
   if((s.tab==='workshop'||s.tab==='graph')&&s.filter==='All'&&e.procedural)return false
   if(!across&&(s.tab==='library'||s.tab==='workshop')&&dir&&!inside(e))return false
   if(!across&&!lib&&dir&&!inside(r))return false
   if(lib&&s.purged.has(e.path))return false
   if(lib&&s.hidden.has(e.path)!==(s.tab==='bin'))return false
   if(unused&&s.counts.has(e.path))return false
   if(s.filter==='Live'&&!s.counts.has(e.path))return false
   if(s.filter==='Originals'&&(e.raw||e.procedural))return false
   if(s.filter==='Versions'&&!e.raw)return false
   if(s.filter==='Designs'&&!e.procedural)return false
   
   if(s.family&&(e.raw||e.path)!==s.family)return false
   const words=((nicks[e.path]||'')+' '+sources(r).join(' ')+' '+e.name+' '+e.tag+' '+(e.sources||[]).join(' ')+' '+(e.label||'')+' '+e.path).toLowerCase();return matches(words)});$run.rule=$r;
 if(s.tab==='graph'){
   const roots=[],children=new Map(),seen=new Set(),pool=new Set(list.map(e=>e.path))
   for(const e of list){if(e.raw&&pool.has(e.raw)){if(!children.has(e.raw))children.set(e.raw,[]);children.get(e.raw).push(e)}else roots.push(e)}
   const out=[];function branch(e,depth){const $r=$run.rule,$t=$run.thing;try{if(seen.has(e.path))return;seen.add(e.path);e.depth=depth;out.push(e);$run.rule=2;for(const child of children.get(e.path)||[])branch(child,depth+1);$run.rule=$r;}finally{$run.rule=$r;$run.thing=$t}}
   if(s.sort)roots.sort((a,b)=>a.name.localeCompare(b.name))
   $run.rule=2;for(const e of roots)branch(e,0);return out
 }
 if(sortField){const cmp=(a,b)=>find.sortBy(entries.get(a.path),entries.get(b.path),sortField,reverseSort,s.counts)
  if(lib&&!flatView&&s.tree){const groups=new Map();for(const a of list){const key=a.root||a.path;if(!groups.has(key))groups.set(key,[]);groups.get(key).push(a)}$run.rule=2;return [...groups.values()].map(g=>g.sort(cmp)).sort((a,b)=>cmp(a[0],b[0])).flat()}
  $run.rule=2;return list.sort(cmp)}
 if(lib&&!s.sort){
   const groups=new Map()
   for(const r of list){const k=r.root||r.path;if(!groups.has(k))groups.set(k,[]);const family=groups.get(k);if(r.raw)family.push(r);else family.unshift(r)}
   list=[...groups.values()].flat()
 }
 if(s.sort)list.sort((a,b)=>entries.get(a.path).name.localeCompare(entries.get(b.path).name))
 return list
}finally{$run.rule=$r;$run.thing=$t}}
function byRay(){
 cycleHits=[];cycleAt=0
 const d=pointer.direction,o=pointer.origin
 if(!d||!o)return null
 let best=null,near=Infinity
 for(const a of s.list){const t=a.t;if(!t.at||a.parent||a.remote||t.player)continue
  const h=t.size?.y||1,x=t.at.x-o.x,y=t.at.y+(a.key==='shown'?0:h/2)-o.y,z=t.at.z-o.z
  const r=Math.max(h,t.size?.x||0,t.size?.z||0)*.6
  const q=x*d.x+y*d.y+z*d.z,err=x*x+y*y+z*z-q*q
  if(q>0&&err<r*r&&r<18){cycleHits.push({a,q});if(q<near){best=a;near=q}}
 }
 cycleHits.sort((a,b)=>a.q-b.q);cycleHits=cycleHits.map(r=>r.a);return best
}
function togglePick(a){if(!a?.path)return;lastPick=a;const had=s.selection.has(a.id);if(had)s.selection.delete(a.id);else{s.selection.add(a.id);remember([a.path]);signal(a)}s.note=(had?'Removed ':'Selected ')+'#'+a.id+' · '+(entries.get(a.path)?.name||'Model');s.dirty=true}
function cyclePick(){const $r=$run.rule,$t=$run.thing;try{const a=cycleHits[++cycleAt%cycleHits.length];$run.rule=2;if(lastPick)s.selection.delete(lastPick.id);if(!s.selection.has(a.id))togglePick(a);else{signal(a);lastPick=a};$run.rule=$r;}finally{$run.rule=$r;$run.thing=$t}}
function pick(){cycleHits=[];lastPick=null;if(s.tab!=='scene'||s.scope!=='here')scope('here');s.query='';s.page=0;s.special='pick';s.down=pointer.down;s.origin=null;s.confirm='';s.note=''}
function scan(){const $r=$run.rule,$t=$run.thing;try{if(!me.builds)return
 if(s.lastScan!==undefined&&time.now-s.lastScan<45){s.note='Scan requested. Give it a moment.';return}
 $run.rule=2;for(const t of $havingAt($s20, 'mods/hotmesh/request')){$run.thing=t;const r=t['mods/hotmesh/request'];if(r.asked!==r.sent)return;r.scanned=true;s.lastScan=time.now;t['mods/hotmesh/request'].mode='scan';t['mods/hotmesh/request'].batch='';$z(t['mods/hotmesh/request'].asked += $adds(1))};$run.thing=$t;;s.note='Scanning this game · meshes + imports';$run.rule=$r;
}finally{$run.rule=$r;$run.thing=$t}}
function configure(mode){const $r=$run.rule,$t=$run.thing;try{
 s.facing=0
 manualJob=mode==='redraw'||setting(0)===2;$run.rule=2;s.review=plan(selected(),s.tab==='scene',mode);if(s.filter==='Unused')s.review.targets=[];s.confirm='';s.note='';s.textEdit='';s.styleChoice=0;$run.rule=$r;
}finally{$run.rule=$r;$run.thing=$t}}
function optimizePicked(){const $r=$run.rule,$t=$run.thing;try{manualJob=setting(0)===2;$run.rule=2;s.review=optimize(selected(),s.tab==='scene');if(s.filter==='Unused')s.review.targets=[];s.note='';s.confirm='';s.textEdit='';s.styleChoice=0;s.reviewPage=0;$run.rule=$r;}finally{$run.rule=$r;$run.thing=$t}}
function modelList(rows,paths){
 rows.push(label(paths.length+(paths.length===1?' source':' sources'),GOLD,13))
 for(const path of paths){const a=entries.get(path);rows.push(label((a?.name||path)+' · '+(a?.tag||'Model')+' · '+metrics(a),INK,13,'flex-shrink:0;'))}
}
function submit(){const $r=$run.rule,$t=$run.thing;try{
 const words=(changeInput?.text??s.textEdit??'').trim()
 if(new TextEncoder().encode(words).length>480){s.note='Shorten your prompt to 480 bytes';return}
 const checked=manualJob&&s.review.targets.length?{...s.review,targets:[]}:s.review
 const visual=words||looks[s.styleChoice],brief=me.builds&&checked.mode==='redraw'&&s.facing?'[view:'+s.facing+'] '+visual:visual
 if(new TextEncoder().encode(brief).length>480){s.note='Leave 9 bytes for camera direction';return}
 $run.rule=2;const error=startJob(checked,s.budget,brief,s.styleChoice,tune)
 if(error){s.note=error;return}
 if(tasks.active&&checked!==s.review)tasks.active.reviewCopies=[...s.review.targets]
 s.review=null;s.confirm='';s.note=me.builds?'Batch queued · keep browsing':'Request sent to a builder';s.dirty=true;$run.rule=$r;
}finally{$run.rule=$r;$run.thing=$t}}
function retry(){const {job,failed}=tasks.last
 const targets=job.targets.filter(a=>failed.includes(job.models.get(a.path)))
 manualJob=!!job.reviewCopies;s.reviewPage=0;s.review={...job,sources:failed,targets:job.reviewCopies?.filter(a=>failed.includes(job.models.get(a.path)))||targets,retry:true};const facing=job.words?.match(/^\[view:([123])\] /);s.facing=facing?+facing[1]:0;s.textEdit=facing?job.words.slice(facing[0].length):job.words;tune=job.tuning||0;s.budget=job.budget;s.styleChoice=job.style;s.note=''
}
function jobMenu(rows,xx){const $r=$run.rule,$t=$run.thing;try{
 const j=s.review,regen=j.mode==='redraw',clean=j.mode==='clean',n=j.sources.length
 const auto=j.mode==='optimize'
 const title=auto?(j.retry?'Retry optimization':'Optimize selection'):regen?'Redraw from model':clean?'Clean materials':'Remesh selection'
 $run.rule=2;rows.push(group([label(title,GOLD,18,flex),xx]),label(`${n} source${n===1?'':'s'}  →  ${j.targets.length} in-place swap${j.targets.length===1?'':'s'}`,MINT,14))
 if(auto&&!j.retry){
  rows.push(label(`${j.skipped} already optimized · ${j.unsupported} unsupported`,DIM,12))
  if(!n){rows.push(label('No eligible models selected',MINT,15),label('Select original models or use Remesh.',DIM,12),button('cancel','‹ Back',()=>s.review=null,'','flex:0 0 40px;'));return}
 }
 if(regen){const e=entries.get(j.sources[0]);if(e){
   const pic=$spawnAt($s21, {style:`height:100px;width:100px;border-radius:14px;background:#35302c${e.pic?' url("'+e.pic+'") center / cover no-repeat':''};flex-shrink:0;`})
   rows.push(group([pic,col([label('01    REFERENCE',GOLD,11),label(e.name,INK,14),label(e.tag,MINT,12),label(metrics(e),DIM,12),label(e.pic?'Fresh render on run':'Render on run',DIM,12)],flex)],'gap:12px;'))}
   if(me.builds)rows.push(label('Isolated render · file axes, not scene camera',DIM,12),group(['¾','Front','Side','Back'].map((v,i)=>{const $r=$run.rule,$t=$run.thing;try{$run.rule=2;return button('facing'+i,(i===(s.facing||0)?'✓ ':'')+v,()=>s.facing=i,i===(s.facing||0)?'on':'','padding:0 3px;font-size:12px;');}finally{$run.rule=$r;$run.thing=$t}})))
   rows.push(label('02    EDIT THE PICTURE',GOLD,11,'margin-top:6px;'))
   rows.push(group(['Faithful','Painted','Aged','Glazed'].map((v,i)=>{const $r=$run.rule,$t=$run.thing;try{$run.rule=2;return button('style'+i,v,()=>{s.styleChoice=i;s.textEdit=''},s.styleChoice===i?'on':'','padding:0 4px;font-size:12px;');}finally{$run.rule=$r;$run.thing=$t}})))
   if(me.builds){s.counter=label((480-new TextEncoder().encode(s.textEdit||'').length)+' bytes left',DIM,12);changeInput=$spawnAt($s22, {textInput:{},text:s.textEdit,style:'height:66px;padding:10px;background:#0d0d0f;color:#fff3d8;border:1px solid #605245;border-radius:10px;font:14px sans-serif;overflow:hidden;'});rows.push(label('Or describe a change, like “jade scarf”',DIM,12),changeInput,s.counter)}
   rows.push(label('03    FOUR VIEWS  →  NEW MODEL',GOLD,11))
 }else{
   if(auto){
    modelList(rows,j.sources)
    rows.push(label(n>16?`${Math.ceil(n/16)} groups · one approval · one undo`:'Remesh once per design · reuse matches',GOLD,12))
   }else for(const p of j.sources.slice(0,4)){const e=entries.get(p);rows.push(label('›  '+(e?.name||p)+'  ·  '+(e?.tag||'Session')+' · '+metrics(e),INK,13))}
   if(!auto&&n>4)rows.push(label('and '+(n-4)+' more',DIM,12))
   if(!clean){const keep=j.sources.filter(p=>entries.get(p)?.stats?.tris<=s.budget).length;rows.push(label(setting(0)===1?'Keep geometry · texture and packing changes only':setting(0)===2?'Rebuild requested · inspect fine edges before applying':keep+' of '+j.sources.length+' within budget · only larger meshes may be reduced.',MINT,12,'white-space:normal;'))}
   if(clean)rows.push(label('Strip unreferenced materials and textures.',INK,13),label('Keep live geometry and texture data intact.',DIM,12))
   else rows.push(label('Triangle target · from source design',DIM,13),group([4000,9000,20000].map((v,i)=>{const $r=$run.rule,$t=$run.thing;try{$run.rule=2;return button('budget'+i,v/1000+'k',()=>s.budget=v,s.budget===v?'on':'');}finally{$run.rule=$r;$run.thing=$t}})),label(recap(),DIM,12,'white-space:normal;'))
 }
 if(!regen&&!clean&&n===1){const src=entries.get(j.sources[0]);if(src?.stats?.sha256){const rates=[...entries.values()].filter(r=>r.sourceHash===src.stats.sha256&&r.kind==='remesh'&&r.budget===s.budget&&r.tuning==='tune'+tune&&r.stats&&!r.stats.stale&&!r.outputChanged).map(r=>Math.round(100*(1-r.stats.bytes/src.stats.bytes)));if(rates.length>=2)rows.push(label('Prior stored savings · '+Math.min(...rates)+'–'+Math.max(...rates)+'% across '+rates.length+' matching runs · not guaranteed',MINT,12,'white-space:normal;'))}}
 if(j.targets.length)rows.push(group([button('manual','Compare first',()=>manualJob=true,manualJob?'on':''),button('autoSwap','Auto-swap',()=>manualJob=false,manualJob?'':'on')]))
 rows.push(label(!j.targets.length?'Library only · no editable copies':manualJob?'Nothing changes until you compare and apply.':'Replaces editable copies here. Undo restores originals.',MINT,13,'white-space:normal;'),label(me.builds?manualJob||!j.targets.length?'Find results in ••• → Results.':'Stay in this room for automatic swaps.':'Builder approval needed · stay in room.',DIM,12))
 const others=collect(true).filter(a=>j.paths.includes(a.path)&&!j.targets.some(t=>t.t===a.t));if(others.length)rows.push(label(others.length+' other copies stay untouched.',DIM,12))
 if(j.targets.length)rows.push(label(j.targets.map(t=>'#'+t.id+' '+(entries.get(t.path)?.tag||'Model')).slice(0,6).join('   ·   ')+(j.targets.length>6?'   +'+(j.targets.length-6):''),DIM,12,'white-space:normal;'))
 if(s.note)rows.push(label(s.note,GOLD,12,'white-space:normal;'))
 const run=(me.builds?(auto?'Optimize':regen?'Redraw':clean?'Clean':'Remesh'):'Request')+' '+n
 rows.push(group([button('cancel','‹ Back',()=>{s.review=null;s.note=''}),!auto&&n>16?label('Choose up to 16',GOLD):button('run',run+(j.targets.length&&!manualJob?' + swap':''),submit,'gold')]));$run.rule=$r;
}finally{$run.rule=$r;$run.thing=$t}}
function compareSelected(a,b,swap=false){
 if(!valid(a)||!valid(b)||a===b){s.note='Choose two different 3D files';return}
 split.pair(a,b,swap);s.commands=false;s.note='';s.dirty=true
}
function preview(){const $r=$run.rule,$t=$run.thing;try{
 const v=selected()[0];if(!v||!s.swap)return
 const before=s.swap.find(a=>a.path!==v.path);if(!before){s.note='Already using this model';return}
 const swaps=s.swap.filter(a=>a.path!==v.path);$run.rule=2;split.batch(swaps.map(obj=>({obj,dest:v.path})));$run.rule=$r;
}finally{$run.rule=$r;$run.thing=$t}}
function back(){const $r=$run.rule,$t=$run.thing;try{$run.rule=2;if(s.special==='place'){cancelPlace();s.special='';s.note='Preview cancelled · no copies placed';return}
 if(s.special==='preview'){if(!rollback()){go('scene','Model changed elsewhere');return}s.special='';return}
 if(s.special==='pick'||s.confirm){s.special='';s.confirm='';return}
 if(s.swap){const old=s.swap;go('scene');for(const a of old)s.selection.add(a.id);return}
 close();$run.rule=$r;
}finally{$run.rule=$r;$run.thing=$t}}
function apply(){const $r=$run.rule,$t=$run.thing;try{const {swap,b}=split.compare;if(!split.compare.approved)return;$run.rule=2;const op=edit(swap,b);;$run.rule=$r;split.dispose();$run.rule=2;if(!op){go('scene','Scene changed · nothing overwritten');return}commit(op);go('scene',`Replaced ${op.length} · Undo to restore`);$run.rule=$r;}finally{$run.rule=$r;$run.thing=$t}}
function remove(){const $r=$run.rule,$t=$run.thing;try{const items=selected();$run.rule=2;const op=edit(items,'');if(op)commit(op);go('scene',op?`Removed ${items.length} · originals kept`:'Scene changed · select again');$run.rule=$r;}finally{$run.rule=$r;$run.thing=$t}}
function reveal(one,file){
 go('library');allFiles=!!one.procedural;visit(file);s.selection.add(one.path);s.seek=one.path;s.note=file;branches.add(file)
}
function recycle(restore=false){const $r=$run.rule,$t=$run.thing;try{
 const paths=selected().map(e=>e.path)
 const home=binPlaces.get(paths[0])
 $run.rule=2;for(const p of paths)if(restore){s.hidden.delete(p);binPlaces.delete(p)}else{s.hidden.add(p);binPlaces.set(p,{tab:s.tab,dir:s.tab==='library'||s.tab==='workshop'?dir:'',all:allFiles})}
 if(restore&&paths.length===1&&home){save();clearDraft();s.confirm='';s.selection.clear();go(home.tab);allFiles=home.all;resetSearch();visit(home.dir);s.seek=paths[0];s.note='Restored · '+titleFor(home.tab)+(home.dir?' / '+home.dir:'');return}
 save();clearDraft();s.confirm='';s.selection.clear();s.note=restore?'Restored '+paths.length+' · see Workshop':'Moved '+paths.length+' to Recycle bin · live copies unchanged';s.dirty=true;$run.rule=$r;
}finally{$run.rule=$r;$run.thing=$t}}
let draftBox=null,ghost=null,choice='',drafts={},warning=''
function clearDraft(){if(draftID)saveDraft();draftID='';longEdit=false;tuningOpen=false;choice='';drafts={};warning='';s.commands=false;draftBox=null}
let tune=0,tuningOpen=false
const knobs=[['Geometry','Auto','Keep','Rebuild'],['Texture cap','1k','2k','4k'],['Bits · XYZ / UV / N','14/12/8','16/14/12','16/16/16'],['Normal cutoff','8°','4°','Keep'],['Flat maps','5%','2%','Keep'],['UV margins','Keep','Trim'],['Atlas shape','Organic','Hard'],['Sharp angle','35°','20°','55°'],['Area tolerance','8%','3%','15%'],['RGB rounding','±2','Exact','±4']]
function setting(i,v=tune){return Math.floor(v/10**i)%10}
function recap(v=tune){return knobs.map((k,i)=>k[0]+': '+k[1+setting(i,v)]).join(' · ')}
function tuning(rows){const $r=$run.rule,$t=$run.thing;try{
 const css='height:31px;font-size:12px;padding:0 5px;'
 const pick=(i,v)=>{tune+=(v-setting(i))*10**i}
 const target=n=>{s.budget=n;drafts.remesh='';drafts.optimizePicked=''}
 rows.push(group([label('Advanced · Remesh',GOLD,16,flex),button('resetTune','Reset',()=>{tune=0;target(9000)},'',css+'flex:none;'),button('doneTune','Done',()=>tuningOpen=false,'gold',css+'flex:none;')]))
 $run.rule=2;const panes=[label('Small · fewer triangles   /   Balanced · preserve shapes   /   Hero · more texture detail',DIM,12,'white-space:normal;'),group([['Small',4000,2000100000],['Balanced',9000,0],['Hero',20000,1100022110]].map(([title,n,v],i)=>{const $r=$run.rule,$t=$run.thing;try{$run.rule=2;return button('profile'+i,title,()=>{target(n);tune=v},v===tune&&s.budget===n?'on':'',css);}finally{$run.rule=$r;$run.thing=$t}})),group([label('Triangle target',DIM,12,'width:105px;'),...[4000,9000,20000].map((n,i)=>{const $r=$run.rule,$t=$run.thing;try{$run.rule=2;return button('limit'+i,n/1000+'k',()=>target(n),s.budget===n?'on':'',css);}finally{$run.rule=$r;$run.thing=$t}})])]
 knobs.forEach(([name,...opts],i)=>{const $r=$run.rule,$t=$run.thing;try{$run.rule=2;return panes.push(group([button('resetKnob'+i,'',()=>pick(i,0),'',css+'width:105px;flex:none;justify-content:flex-start;background:transparent;border:none;padding:0;',[label((setting(i)?'↺ ':'')+name,setting(i)?GOLD:DIM,12,'overflow:hidden;')]),...opts.map((x,j)=>button('tune'+i+j,x,()=>pick(i,j),setting(i)===j?'on':'',css+'flex:1 1 0;'))]));}finally{$run.rule=$r;$run.thing=$t}})
 panes.push(label('Tap a gold label to reset one setting. Auto preserves shapes below target. Rigs skip atlas. Complex models keep geometry. Trim flattens unused UV space past 12 px. Larger or unsafe outputs stay out.',MINT,12,'white-space:normal;flex:none;'))
 rows.push($spawnAt($s23, {style:'display:flex;flex-direction:column;gap:7px;overflow-y:auto;min-height:0;max-height:64vh;padding:6px;',scroll:{},children:panes}));$run.rule=$r;
}finally{$run.rule=$r;$run.thing=$t}}

function composer(rows,narrow){const $r=$run.rule,$t=$run.thing;try{
 const lib=s.tab!=='scene',work=s.tab==='workspace',items=selected(),n=items.length,paths=[...new Set(items.map(r=>r.path))],files=paths.filter(valid),mixed=files.length&&files.length!==paths.length
 const remote=items.some(r=>r.remote),locked=items.some(r=>r.readonly),one=entries.get(paths[0]),scopeName=lib?(work?'Workspace':s.tab==='workshop'?'Workshop':s.tab==='graph'?'Version tree':'Game repo'):'Scene'
 const reasons=[],options=[],action=(id,title,detail,fn,tone='')=>options.push({id,title:title.replace('…',''),detail,fn,tone}),section=()=>{},hint=v=>reasons.push(v)
 const mini='height:32px;padding:0 6px;font-size:12px;'
 if(!n)return
 $run.rule=2;bindDraft(paths)
 if(s.tab==='bin'){
  if(s.confirm==='purge'){
   rows.push(label('Delete '+n+' from your personal Hotmesh library on this device? No restore. Game files and scene copies stay.'+(items.some(a=>!a.raw)?' Includes an original. Its versions may lose their source in your library.':''),GOLD,13,'white-space:normal;'),group([button('cancel','Cancel',()=>s.confirm=''),button('purgeNow','Delete forever',()=>{const $r=$run.rule,$t=$run.thing;try{
    $run.rule=2;for(const p of paths)if(s.hidden.has(p)){s.hidden.delete(p);s.workspace.delete(p);s.previous?.delete(p);binPlaces.delete(p);s.purged.add(p)};$run.rule=$r;
    save();s.confirm='';s.selection.clear();s.note='Permanently deleted '+n+' from your library';s.dirty=true
   }finally{$run.rule=$r;$run.thing=$t}},'danger')]))
  }else {const live=items.reduce((sum,a)=>sum+(s.counts.get(a.path)||0),0);rows.push(label((n===1?(binPlaces.has(paths[0])?titleFor(binPlaces.get(paths[0]).tab)+' / '+(binPlaces.get(paths[0]).dir||'root'):one?.sources?.[0]||'Workshop')+' · ':'')+live+' live copies unaffected',DIM,12),group([label(n+' picked',MINT,12,flex),button('restore','Restore',()=>{const $r=$run.rule,$t=$run.thing;try{$run.rule=2;return recycle(true);}finally{$run.rule=$r;$run.thing=$t}},'mint'),button('purge','Delete forever',()=>s.confirm='purge','danger'),button('deselect','×',()=>s.selection.clear())]))}
  return
 }
 if(s.confirm==='hide'||s.confirm==='remove'){
  const hide=s.confirm==='hide'
  rows.push(label((hide?'Recycle ':'Remove ')+n+(hide?' · local only':me.builds?' · shared room':' · personal view')+' · originals kept',GOLD,12),group([button('cancel','Cancel',()=>s.confirm=''),button('confirm',hide?'Move to bin':'Remove',()=>{const $r=$run.rule,$t=$run.thing;try{s.confirm='';$run.rule=2;if(hide)recycle();else remove();$run.rule=$r;}finally{$run.rule=$r;$run.thing=$t}},'danger')]))
  return
 }
 const full=files.length===paths.length
 if(s.swap)return
 else {
 const pair=paths.length===2&&full?paths:paths.length===1&&valid(one?.raw)?[one.raw,paths[0]]:null
 if(pair)action('compare','Compare',paths.length===1?'Compare with the source.':'Compare the two checked files.',()=>{const $r=$run.rule,$t=$run.thing;try{$run.rule=2;return compareSelected(...pair);}finally{$run.rule=$r;$run.thing=$t}},'mint')
 if(!remote&&!tasks.active&&files.length&&s.filter!=='Hidden'&&optimize(items,!lib).sources.length)action('optimizePicked','Optimize selection…','Review eligible originals in this selection only.',optimizePicked,'mint')
 if(mixed){section('MIXED SELECTION');hint('Choose one type for model tools. Organizing works across types.');for(const glb of [true,false])action('only'+glb,glb?'Select 3D models only':'Select procedural designs only','Only changes your selection.',()=>{s.selection=new Set(items.filter(a=>valid(a.path)===glb).map(a=>lib?a.path:a.id))})}
 if(full){section('SCENE');if(lib){if(s.turntable?.shown&&n===1)action('display','Show on turntable','Return to the studio with this model.',()=>{const $r=$run.rule,$t=$run.thing;try{$run.rule=2;s.turntable.shown.path=paths[0];expanded=false;;$run.rule=$r;close()}finally{$run.rule=$r;$run.thing=$t}},'mint');action('place','Place '+n+(n===1?' copy':' copies'),me.builds?'Add to the shared room. Undo as a group.':'Add to your own view only.',()=>{const $r=$run.rule,$t=$run.thing;try{$run.rule=2;if(propose(paths)){s.special='place';s.ghostCount=paths.length;s.note=''}else s.note='No clear space · try a smaller batch';$run.rule=$r;}finally{$run.rule=$r;$run.thing=$t}},'mint')}
 else if(remote||locked)hint(remote?'Other scenes are read only. Select local copies for swaps.':'Shared sources are read only. You can request a version.')
 else action('replace','Replace…','Choose a model, preview the swap, then apply.',()=>{go('library');s.swap=items},'mint')
 if(!remote){section('CREATE A VERSION');if(tasks.active)hint('A job is running. Version tools return when it finishes.');else if(s.filter==='Hidden')hint('Restore from Archive to make versions.');else if(paths.length>16)hint('Select up to 16 models per version job.');else{
 hint((me.builds?'Review before running. ':'Builder approval required. ')+(s.filter==='Unused'?'Files only.':lib?'Review matching swaps in this scene.':'Only selected editable copies swap.'))
 action('remesh','Remesh…','Reduce triangles from the source design.',()=>configure('remesh'))
 if(paths.length===1)action('redraw','Redraw…','Edit the reference image, then rebuild.',()=>configure('redraw'));else hint('Select one design for image redraw.')
 }}
 }else if(!mixed&&!remote){section('PROCEDURAL');if(me.builds&&paths.length===1)action('remix','Remix design…','Edit the design for all copies.',()=>compose(paths[0]),'mint');else hint('Single design editing requires a builder and one design.')}
 if(me.builds&&!remote&&paths.length>1&&paths.length<=16)action('batch','Batch remix…','Create new designs from '+paths.length+' references.',()=>{compose('');s.prompt={path:paths.join(','),method:'Batch'}})
 section('ORGANIZE');if(work)action('unpin','Remove from workspace','Only your personal list changes.',unpin);
 if(lib){
 action('copies','Find scene copies','Select matching live copies in this scene.',()=>{scope('here');for(const a of s.list)if(paths.includes(a.path))s.selection.add(a.id);s.note=s.selection.size?'Matching copies selected':'No copies here'})}
 if(n===1&&one?.kind==='redraw'&&!tasks.active&&valid(one.path))action('resumeRemesh','Optimize remix','Reuse this completed model. No new generation or swaps.',()=>{configure('remesh');s.review.targets=[];s.note='Optimization only · existing remix reused · Library output'},'mint')
 if(n===1)action('details','File details','Source, placements, maps and exact sizes.',()=>openFacts(one.path),'mint')
 if(n===1)for(const file of one?.sources||one?.props?.map(k=>k+'.js')||[])action('reveal:'+file,'Reveal in '+file,'Open the source file in Game repo.',()=>{const $r=$run.rule,$t=$run.thing;try{$run.rule=2;return reveal(one,file);}finally{$run.rule=$r;$run.thing=$t}})
 if(s.tab!=='graph')action('versions','View versions','Locate selected models in the version tree.',()=>{go('graph');s.closed.clear();for(const p of paths)if(!s.hidden.has(p))s.selection.add(p);s.seek=paths[0];s.note=s.selection.size?'Selected in version tree':'Restore models from Recycle bin'})
 if(lib)action('hide','Delete…','Move to your Recycle bin. Keep source files and scene copies.',()=>s.confirm='hide','danger')
 else if(full&&!locked&&!remote)action('remove','Remove from scene…','Review before removing these copies.',()=>s.confirm='remove','danger')
 }
 const find=id=>options.find(o=>o.id===id)
 const current=find(choice)||find('remesh')||(me.builds&&find('redraw'))||find('remix')||find('batch')||find('remesh')||options[0]
 const {id,title,detail,fn,tone}=current
 choice=id
 const mesh=id==='remesh'||id==='optimizePicked',creative=id==='remix'||id==='batch'||id==='redraw',preset=id==='redraw'&&!me.builds
 const editable=mesh||creative
 const prompt=mesh?'Default '+(s.budget/1000)+'k · 4k, 9k or 20k':preset?'Faithful, painted, aged or glazed':'Describe changes, e.g. a jade scarf'
 const run=()=>{const $r=$run.rule,$t=$run.thing;try{
  const words=(draftBox?.text||drafts[id]||'').trim();if(creative&&new TextEncoder().encode(words).length>480){warning='Shorten your prompt to 480 bytes';return}
  if(mesh&&words){const match=words.toLowerCase().replace(/,/g,'').match(/^(?:(?:target|about|to|remesh to) +)?(4|9|20) *(?:k|000)(?: *(?:tris|triangles))?$/);if(!match){warning='Use 4k, 9k or 20k triangles';return}s.budget=Number(match[1])*1000}
  const style=['faithful','painted','aged','glazed'].indexOf(words.toLowerCase())
  if(preset&&words&&style<0){warning='Choose faithful, painted, aged or glazed';return}
  warning='';s.commands=false;$run.rule=2;fn()
  if(creative){if(preset)s.styleChoice=Math.max(0,style);else s.textEdit=words};$run.rule=$r;
 }finally{$run.rule=$r;$run.thing=$t}}
 const actionName=title.replace(/…$/,'')
 const arrow=$spawnAt($s24, {style:`width:8px;height:8px;flex:none;border-right:2px solid ${GOLD};border-bottom:2px solid ${GOLD};transform:translateY(${s.commands?2:-2}px) rotate(${s.commands?225:45}deg);`})
 const menu=button('actions','',()=>{s.commands=!s.commands;warning=''},'on',mini+(narrow?'flex:1 1 auto;max-width:50%;':'flex:0 0 132px;')+'gap:6px;padding:0 10px;overflow:hidden;',[label(actionName,GOLD,12,flex+'text-align:left;'),arrow])
 const head=group([menu,button('picks',narrow?String(n):n+' picked',()=>selectionSheet=true,'mint',mini+(narrow?'flex:0 0 26px;padding:0;':'flex:0 0 60px;padding:0;')),button('deselect','Clear',clearPicked,'',mini+'flex:0 0 46px;')])
 const chosen=[...new Set(selected().map(r=>r.path))].map(p=>entries.get(p))
 const known=chosen.filter(a=>a?.stats)
 const maps=known.flatMap(a=>a.stats.maps),sumBytes=known.reduce((n,a)=>n+a.stats.bytes,0)
 const summary=chosen.length===1?metrics(chosen[0],true):known.length+' measured files · '+sizeText(known.reduce((n,a)=>n+a.stats.bytes,0))+' · '+known.reduce((n,a)=>n+a.stats.tris,0).toLocaleString()+' tris'+(maps.length&&maps.every(Boolean)?' · '+percent(maps.reduce((n,m)=>n+m[2],0),sumBytes)+' textures':'')
 const parts=[head]
 if(!s.commands&&!s.swap&&canvas.safeArea[3]>540&&(s.firstPick||!me.builds&&!s.approvalRead))parts.push(group([label((s.firstPick?'Workspace saves picks automatically. Choose an action above. ':'')+(!me.builds?'Processing needs builder approval.':''),MINT,12,flex+'white-space:normal;'),button('gotIt','Got it',()=>{s.firstPick=false;s.approvalRead=true},'mint','height:27px;flex:none;')]))
 if(s.commands){
  if(reasons.length)parts.push(label(reasons.join('  ·  '),DIM,12,'white-space:normal;line-height:15px;'))
  const items=options.map(o=>{const $r=$run.rule,$t=$run.thing;try{$run.rule=2;return button(o.id,o.title,()=>{const changed=choice!==o.id&&drafts[choice]?.trim();choice=o.id;s.commands=false;warning=changed?'Previous draft saved separately':''},o.id===choice?'on':o.tone,mini+'flex:0 0 33px;justify-content:flex-start;');}finally{$run.rule=$r;$run.thing=$t}})
  parts.push($spawnAt($s25, {style:'display:flex;flex-direction:column;gap:3px;overflow-y:auto;height:'+Math.min(190,Math.max(85,canvas.safeArea[3]*.23))+'px;',scroll:{},children:items}))
 }else{
  const controls=[]
  if(editable){draftBox=$spawnAt($s26, {textInput:{},text:drafts[id]||'',style:flex+'height:'+(longEdit?86:42)+'px;padding:10px;background:#111820;color:#ffefd8;border:1px solid #806344;border-radius:9px;font:14px sans-serif;white-space:'+(longEdit?'pre-wrap':'nowrap')+';overflow:hidden;'})
   draftBox.hmDraft=true;ghost=label(prompt,DIM,12,'position:absolute;left:10px;right:7px;pointer-events:none;');ghost.base=ghost.style
   controls.push(group([draftBox,ghost],flex+'position:relative;'))
  }else controls.push(label(detail,DIM,12,flex+'white-space:normal;line-height:15px;'))
  if(creative&&!preset){const expand=button('expandPrompt',longEdit?'−':'↗',()=>longEdit=!longEdit,'',mini+'flex:0 0 32px;');if(narrow)head.children=[...head.children,expand];else controls.push(expand)}
  if(mesh){
   const adv=button('tune','Advanced',()=>{tuningOpen=true},tune?'mint':'',mini+'flex:0 0 76px;')
   if(narrow)head.children=[...head.children,adv];else controls.push(adv)
  }
  controls.push(button('continue',actionName,run,tone==='danger'?'danger':'gold','height:40px;flex:0 1 auto;max-width:50%;white-space:normal;overflow-wrap:anywhere;line-height:13px;'+(narrow?'font-size:12px;padding:0 7px;':'min-width:86px;')))
  if(warning)parts.push(label(warning,GOLD,12))
  if(!narrow&&!warning){parts[0]=group([group([head],'flex:0 0 322px;min-width:0;& > * {width:100%;}'),group(controls,flex)],'gap:10px;')}else parts.push(group(controls))
 }
 if(viewer?.viewWidth&&chosen.length===1&&!inspectorTools){
  if(!known.length){if(lib)head.children=[...head.children,button('delete','Delete',()=>s.confirm='hide','danger','flex:0 0 54px;height:30px;font-size:12px;')];rows.push(col(parts,'padding:4px;background:#202b3b;border-radius:7px;'));return}
  const st=known[0].stats
  const info=(k,v,c=INK)=>group([label(k,DIM,12,flex),label(v,c,12,'max-width:69%;')],'height:18px;')
  const data=[button('openFacts','',()=>openFacts(known[0].path),'','height:20px;background:transparent;border:none;padding:0;flex:none;',[label('Details  ›',MINT,12,flex+'text-align:left;'),label(known[0].tag,INK,12)]),info('File',st.bytes.toLocaleString()+' B'),info('Triangles',st.tris.toLocaleString()),info('Textures',sizeText(maps.reduce((n,m)=>n+(m?.[2]||0),0))+'  ·  '+percent(maps.reduce((n,m)=>n+(m?.[2]||0),0),sumBytes),MINT)]
  maps.forEach((m,i)=>{const $r=$run.rule,$t=$run.thing;try{if(m){$run.rule=2;data.push(info(m[3]||'Map '+(i+1),m[0]+'×'+m[1]+'   '+percent(m[2],sumBytes),'#c0d6f0'));$run.rule=$r;}}finally{$run.rule=$r;$run.thing=$t}})
  viewer.stats=Math.min(121,8+20*data.length)
  const box=col(data,'gap:2px;overflow-y:auto;padding:4px 3px;border-top:1px solid #384657;flex:0 0 '+viewer.stats+'px;');box.scroll={};viewer.pane.children=[...viewer.pane.children,box]
  if(lib)head.children=[...head.children,button('delete','Delete',()=>s.confirm='hide','danger','flex:0 0 54px;height:30px;font-size:12px;')]
  rows.push(col(parts,'padding:4px;background:#202b3b;border-radius:7px;'));return
 }
 if(canvas.safeArea[3]<460||s.commands||inspectorTools&&viewer?.viewWidth){rows.push(col(parts,'padding:4px;background:#202b3b;border-radius:7px;'));return}
 if(chosen.length===1&&maps.length){
  const chips=maps.map((m,i)=>{const $r=$run.rule,$t=$run.thing;try{$run.rule=2;return label(m?(m[3]||'Map '+(i+1))+'   '+m[0]+'×'+m[1]+'   '+percent(m[2],sumBytes):'Map '+(i+1)+' unknown',MINT,11,'background:#14232b;border-radius:4px;padding:3px 7px;flex:none;');}finally{$run.rule=$r;$run.thing=$t}})
  parts.unshift($spawnAt($s27, {scroll:{},style:'display:flex;flex-wrap:wrap;gap:4px;max-height:62px;overflow-y:auto;',children:chips}))
 }
 const stats=label(summary,'#bbd6f6',12,flex+'white-space:normal;line-height:15px;max-height:60px;')
 parts.unshift(lib?group([stats,button('delete','Delete',()=>s.confirm='hide','danger','flex:0 0 60px;height:26px;')]):stats)
 rows.push(col(parts,'padding:5px;background:#222d3c;border:1px solid #40536e;border-radius:13px;'));$run.rule=$r;
}finally{$run.rule=$r;$run.thing=$t}}
function release(node){
  for(const b of node.children||[])release(b)
  destroy(node)
}
function compose(path){s.prompt={path,method:path?'Remix':'Procedural',preview:!!path};s.note='';s.textEdit=''}
function sendDesign(){const $r=$run.rule,$t=$run.thing;try{
 const design=(changeInput?.text||'').trim(),p=s.prompt
 if(!me.builds||!p)return
 if(!design||new TextEncoder().encode(design).length>480){s.note='Enter a description · up to 480 bytes';return}
 if(p.method==='Batch'){
  const paths=p.path.split(','),used=new Set();let common=false
  for(const line of design.split('\n')){const m=line.trim().match(/^@(\d+):\s*(.*)$/);if(!m){if(line.trim())common=true;continue}
   if(!m[2].trim()||+m[1]<1||+m[1]>paths.length||used.has(+m[1])){s.note='Use each listed number once, e.g. @2: blue scarf';return}used.add(+m[1])}
  if(!common){s.note='Add a shared description first';return}
 }
 if(p.method!=='Batch'&&p.path&&!entries.get(p.path)?.procedural){s.note='Design changed · select it again';return}
 let sent=false
 $run.rule=2;for(const t of $havingAt($s28, 'mods/hotmesh/request')){$run.thing=t;
  const a=t['mods/hotmesh/request'];if(a.asked!==a.sent)break
  a.serial=1+Math.floor($random()*4294967293);track('create'+a.serial,p.method,p.method==='Batch'?'batch':'create');a.mode='create';a.batch=p.path||'new';a.ticket=p.preview?'Preview':p.method;a.edit=design;$z(a.asked += $adds(1));sent=true;break
 };$run.thing=$t;
 if(!sent){s.note='Queue busy · try again';return}
 s.prompt=null;s.note='Requested · watch chat for the result';$run.rule=$r;
}finally{$run.rule=$r;$run.thing=$t}}
function promptPanel(rows,xx){const $r=$run.rule,$t=$run.thing;try{
 const p=s.prompt
 $run.rule=2;rows.push(group([label(p.method==='Batch'?'Batch remix · '+p.path.split(',').length:p.path?'Remix · '+entries.get(p.path)?.name:'Generate model',GOLD,17,flex),xx]))
 if(!p.path)rows.push(group(['Procedural','Tripo'].map(v=>{const $r=$run.rule,$t=$run.thing;try{$run.rule=2;return button(v,v,()=>{const $r=$run.rule,$t=$run.thing;try{$run.rule=2;return p.method=v;}finally{$run.rule=$r;$run.thing=$t}},p.method===v?'on':'');}finally{$run.rule=$r;$run.thing=$t}})))
 rows.push(label(p.method==='Batch'?'4 views → Tripo → optimize → Workshop':p.path?p.preview?'Isolated draft · no room changes':'Edits all copies · not a room swap':p.method==='Tripo'?'Four views → Tripo → Workshop':'On-device materials · placed in scene',MINT,12),label(p.path?'What should change?':'Describe one model',INK,13))
 if(!p.path)rows.push(label(p.method==='Tripo'?'For detailed shapes like a ceramic teapot. Makes a textured model file. Place it from Workshop.':'For editable forms like a tiled floor. Makes a game design, not a downloadable model file.',INK,13,'white-space:normal;flex:none;'))
 if(p.method==='Remix'){
  const copies=collect(true).filter(r=>r.path===p.path).length
  rows.push(label(copies+(copies===1?' live copy':' live copies')+(p.preview?' · preview leaves the original unchanged.':' · sending changes the original for everyone.'),GOLD,12,'white-space:normal;'),button('previewDesign',p.preview?'✓ Preview design only':'Preview design first',()=>{const $r=$run.rule,$t=$run.thing;try{$run.rule=2;return p.preview=!p.preview;}finally{$run.rule=$r;$run.thing=$t}},p.preview?'on':''))
 }
 if(p.method==='Batch'){
  rows.push(label('Shared by all. Add a line like @2: blue scarf to replace the brief for #2.',GOLD,12,'white-space:normal;'))
  rows.push($spawnAt($s29, {scroll:{},style:'display:flex;flex-direction:column;gap:3px;max-height:104px;overflow-y:auto;',children:p.path.split(',').map((key,i)=>{const e=entries.get(key);return button('exception'+i,'@'+(i+1)+'  '+(e?shortName(e)+' · '+e.tag:'Missing')+(e?.procedural?' · needs capture':e?.pic?'':' · render on run'),()=>{const v='@'+(i+1)+':';if(!s.textEdit.split('\n').some(line=>line.startsWith(v)))s.textEdit+='\n'+v+' '},'','height:30px;flex:none;font-size:12px;justify-content:flex-start;')})}))
 }
 changeInput=$spawnAt($s30, {textInput:{},text:s.textEdit,style:'height:84px;flex-shrink:0;padding:10px;background:#0e0d10;color:#fff3d8;border:1px solid #816843;border-radius:10px;font:15px sans-serif;white-space:pre-wrap;overflow:hidden;'})
 s.counter=label((480-new TextEncoder().encode(s.textEdit||'').length)+' bytes left',DIM,12);rows.push(changeInput,s.counter,label(s.note||'Savi builds from your prompt',DIM,12,'white-space:normal;'),group([button('cancel','Back',()=>{s.prompt=null;s.note=''}),button('generate',p.preview?'Preview design':p.path?'Send remix':'Generate',sendDesign,'gold')]));$run.rule=$r;
}finally{$run.rule=$r;$run.thing=$t}}
let listBox=null,listKey='',meter=null,progress=null,total=0,nextChunk=null,restoreY=null,delay=0,results=0
function rowAt(starts,y){let lo=0,hi=starts.length-1;while(lo<hi){const mid=(lo+hi)>>1;if(starts[mid+1]<=y)lo=mid+1;else hi=mid}return lo}
const offsets=new Map()
function titleFor(tab){return ({scene:'Scene',library:'Game repo',workspace:'Workspace',workshop:'Workshop',graph:'Versions',bin:'Recycle bin'})[tab]||'Files'}
function draw(){const $r=$run.rule,$t=$run.thing;try{
 saveDraft()
 const focused=draftBox?.textInput?.focused?draftBox:changeInput?.textInput?.focused?changeInput:null
 const caret=focused?[focused.textInput.start,focused.textInput.end,focused===draftBox,focused.text]:null
 s.navHints=[];viewer=null;folderGrip=null;previewGrip=null;draftBox=null;ghost=null;s.sheet=false;
 if(rail&&(s.tab==='library'||s.tab==='workshop'||s.tab==='scene'))railY=rail.scroll.y;rail=null
 $run.rule=2;if(listBox&&listBox.style!=="display:none"){offsets.delete(listKey);offsets.set(listKey,listBox.scroll.y);if(offsets.size>128)offsets.delete(offsets.keys().next().value)}
 listBox=null;nextChunk=null;meter=null;progress=null;restoreY=null

 s.counter=null;changeInput=null;s.taskRev=tasks.revision;s.dirty=false;s.w=canvas.width;s.h=canvas.height;s.rev=catalog.version
 for(const {b} of controls)b.hm='';controls=[];const stale=[...(root.children||[])];root.children=[];for(const box of stale)release(box);input=null
 if(!s.active){s.pairMounted=false;tuningOpen=false;root.style='display:none';root.children=[];return}
 const phone=span()<530,lib=s.tab!=='scene',graph=s.tab==='graph'
 const W=span(),H=canvas.safeArea[3]-(wide()?54:118)
 const rows=[],small=compact()
 const xx=button('close','×',close,'',sm+'font-size:22px;')
 term.box=null
 s.pairMounted=split.compare.open&&!term.show&&!factsPath&&!selectionSheet&&!help
 if(s.updatePrompt){
  rows.push(group([label('Update Hotmesh',GOLD,16,flex),xx]),label('Installed '+installed+'   →   Available '+latest,MINT,14),label('Newer browsers can preview static designs, recover filtered results and restore recycled folders. The update replaces the mod’s browser and processing files. Changes made directly to those files may conflict. Savi will check for local edits before updating. Game models and personal picks are separate.',INK,13,'white-space:normal;line-height:20px;'),group([button('updateLater','Not now',()=>s.updatePrompt=false),button('updateNow','Check & update',()=>{const $r=$run.rule,$t=$run.thing;try{for(const t of $havingAt($s31, 'mods/hotmesh/channel')){let $g3=$run.rule=$runs($run.thing=t);$z(t['mods/hotmesh/channel'].apply+=$adds(1));;};$run.rule=$r;$run.thing=$t;$run.rule=2;storage.write('hm-update-target',latest).catch(()=>{});nextCheck=time.now+10;s.updatePrompt=false;s.note='Requested Hotmesh '+latest+' · local changes checked first';$run.rule=$r;}finally{$run.rule=$r;$run.thing=$t}},'gold')]))
 }else if(factsPath){drawFacts(rows,xx,W)}
 else if(help||selectionSheet){
  const picks=selectionSheet,done=()=>{selectionSheet=false;help=false}
  rows.push(group([label(picks?s.selection.size+' selected · '+new Set(selected().map(r=>r.path)).size+' files':'Hotmesh   /   Quick guide',GOLD,16,flex),button('guideDone','‹ Files',done,'mint','flex:none;'),xx]))
  if(picks){
   const items=selected(),distinct=[...new Set(items.map(e=>e.path))].map(p=>entries.get(p)),known=distinct.filter(e=>e?.stats)
   rows.push(label(sizeText(known.reduce((v,e)=>v+e.stats.bytes,0))+' in '+known.length+' measured files · shared bytes counted once',MINT,12,'white-space:normal;'),group([button('clearAllPicks','Clear selection',()=>{clearPicked();done()}),button('pickDone','Done',done,'gold')]))
   for(const a of items.slice(0,160)){const e=entries.get(a.path);rows.push(group([label((a.id?'#'+a.id+' · ':'')+(e?.name||a.path)+' · '+(e?.tag||''),INK,13,flex),button('drop:'+keyOf(a),'−',()=>{const $r=$run.rule,$t=$run.thing;try{$run.rule=2;s.selection.delete(keyOf(a));if(!s.selection.size)done();$run.rule=$r;}finally{$run.rule=$r;$run.thing=$t}},'',sm)]))}
   if(items.length>160)rows.push(label('Showing first 160. Use filters in Files to refine the batch.',DIM,12))
  }else{
   const line=(k,v)=>{const $r=$run.rule,$t=$run.thing;try{$run.rule=2;return rows.push(group([label(k,MINT,13,'flex:0 0 90px;'),label(v,INK,13,flex+'white-space:normal;line-height:18px;')],'padding:9px;border-bottom:1px solid #ffffff16;'));}finally{$run.rule=$r;$run.thing=$t}}
   line('Preview','Only you see the turntable. Place adds a copy after confirmation.');line('First pick','Open Game repo and tap a model. The last gold edge is in focus. Check circles to batch without jumping.');line('Scene','Live copies. Replace compares before applying. Shared edits end on room reset.');line('Workshop','Originals, versions and generated models. Designs are procedural scripts, not GLBs.');line('Workspace','Your picks collect automatically. Clearing this list never deletes source files.');line('Prompt','Choose the action below your picks. Remesh accepts 4k, 9k or 20k. Redraw describes a visual change.');line('Undo','Restore a room change here. Your bin hides files only for you.');line('Permissions',me.builds?'Room swaps are shared. Creating or editing designs writes to this game.':'Model jobs need builder approval. Your personal view changes only for you.')
   if(!pointer.touch){line('[    ]','Previous or next browser action. Enter activates it.');line('/','Search. Use quotes for a phrase or -word to exclude.');line('↑ ↓   Enter','Move through results, then select. Hold Shift to extend.');line('T   ← →','Toggle folder focus, then fold or expand with arrows.');line('Backspace','Up one folder. Mouse side buttons: history.');line('Flight','Drag to look, WASD to fly, Shift for precision, Q / E turn, Space / Ctrl rise and fall. Esc exits flight.')}
   line('Files & logs','Switch from the title bar during a job. Stopping swaps does not stop processing.');line('Version',installed||'Author workshop')
  }
 }else if(s.pairMounted){s.sheet=true;controls.pop();release(xx);split.render(rows,{label,button,group,col},W,H,pairBack,watchOutputs.length?applyReady:apply)}
 else if(term.show&&term.runs.length){
  const r=term.runs[0];s.sheet=true
  const job=tasks.active?.id===r.id?tasks.active:tasks.recent?.find(o=>o.job.id===r.id)?.job
  const name=job?.sources?.length?reviewTarget(job.sources[0],'Input')+(job.sources.length>1?' +'+(job.sources.length-1):''):''
  const chip='height:28px;font-size:12px;padding:0 7px;'
  const next=()=>{term.runs.push(term.runs.shift());term.follow=true;term.errorsOnly=false}
  const copy=()=>{const $r=$run.rule,$t=$run.thing;try{const summary=r.summary||r.title+' · '+r.stage;if(typeof navigator!=='undefined'&&navigator.clipboard?.writeText){$run.rule=2;navigator.clipboard.writeText(summary).then(()=>{issue='Summary copied';s.dirty=true}).catch(()=>{issue='Copy unavailable';s.dirty=true});;$run.rule=$r;}else issue='Copy unavailable'}finally{$run.rule=$r;$run.thing=$t}}
  term.head=label('',r.ended?GOLD:MINT,13,flex)
  term.tail=button('follow','Following',()=>term.follow=!term.follow,'mint','flex:0 0 84px;')
  term.body=$spawnAt($s32, {text:'',style:'white-space:pre-wrap;overflow-wrap:anywhere;color:#b9eada;font:13px/21px monospace;'})
  term.box=$spawnAt($s33, {scroll:{},style:'flex:1 1 0;min-height:0;overflow-y:auto;background:#0c121a;padding:14px;border-radius:7px;',children:[term.body]});term.y=0
  rows.push(group([term.head,term.tail,xx]))
  if(name)rows.push(label(name,GOLD,12))
  rows.push(group([button('runsList',logList?'Hide':term.runs.length+(term.runs.length===1?' run':' runs'),()=>logList=!logList,logList?'on':'',chip),button('firstError','First issue',()=>term.jumpError=true,'',chip),button('logErrors',term.errorsOnly?'All lines':'Errors',()=>{term.errorsOnly=!term.errorsOnly;term.follow=true},term.errorsOnly?'on':'',chip),button('copySummary',issue||'Copy',copy,'',chip)]))
  if(logList)rows.push($spawnAt($s34, {style:'display:flex;flex-direction:column;gap:4px;max-height:105px;overflow-y:auto;',scroll:{},children:term.runs.map((run,i)=>{const $r=$run.rule,$t=$run.thing;try{$run.rule=2;return button('run:'+i,'',()=>{term.runs.splice(i,1);term.runs.unshift(run);logList=false;term.follow=true;term.errorsOnly=false;issue=''},i?'':'on',chip+'flex:none;',[label((run.ended?'■  ':'●  ')+run.title+'   /   '+run.stage,run.ended?INK:MINT,12,flex)]);}finally{$run.rule=$r;$run.thing=$t}})}))
  const completed=tasks.recent?.find(o=>o.job.id===r.id)
  if(completed&&completed===tasks.last&&r.ended&&completed.failed.length&&!tasks.active)rows.push(button('logRetry','Review failed items · '+completed.failed.length,()=>{const $r=$run.rule,$t=$run.thing;try{$run.rule=2;term.show=false;retry();$run.rule=$r;}finally{$run.rule=$r;$run.thing=$t}},'mint','height:30px;'))
  if(completed&&r.ended&&completed.job.results?.size)resultMenu(rows,completed)
  if(!r.ended&&tasks.active?.id===r.id&&tasks.active.ask?.['mods/hotmesh/proposal']?.state!==0)rows.push(label('Stop swaps leaves processing running. Results stay in Workshop.',MINT,12,'white-space:normal;flex:none;'))
  rows.push(term.box,group([button('files','‹ Files',()=>{const $r=$run.rule,$t=$run.thing;try{$run.rule=2;return term.show=false;}finally{$run.rule=$r;$run.thing=$t}}),...(term.runs.length>1?[button('nextRun','Next · '+term.runs.length,next)]:[]),...(r.ended?[button('closeLog','Close log',()=>{dismiss();term.errorsOnly=false;issue='';logList=false},'gold')]:tasks.active?.id===r.id?[button('stopSwap',tasks.active.ask?.['mods/hotmesh/proposal']?.state===0?'Withdraw':'Stop swaps',detach)]:[])]))
 }else if(tuningOpen){controls.pop();release(xx);tuning(rows)}
 else if(s.prompt)promptPanel(rows,xx)
 else if(s.review)jobMenu(rows,xx)

 else if(s.inbox&&s.requests.length){
    const t=s.requests[0],p=t['mods/hotmesh/proposal'],paths=p.batch.split(',')
    rows.push(group([label((p.owner?.name||'Player')+' requests',GOLD,17,flex),xx]),label(p.mode+' · '+paths.length+' source'+(paths.length===1?'':'s')+' · for requester',MINT,14))
    rows.push(label((p.copies||0)+' personal swaps · no shared placements changed',MINT,12))
    if(p.mode==='redraw')rows.push(label(looks[p.hmStyle]||looks[0],DIM,12))
    if(p.mode==='optimize')rows.push(label('Optimize selection · '+Math.ceil(paths.length/16)+(paths.length>16?' groups':' group'),GOLD,13))
    if(p.mode==='remesh'||p.mode==='optimize')rows.push(label(p.hmBudget/1000+'k · '+recap(p.tuning||0),DIM,12,'white-space:normal;'))
    modelList(rows,paths)
    function answer(yes){const $r=$run.rule,$t=$run.thing;try{$run.rule=2;if(approve(t,yes)){if(yes)track(p.mode==='optimize'?'batch'+p.serial.toString(16).padStart(8,'0'):'guest'+p.serial.toString().padStart(10,'0'),p.mode,'approval');s.inbox=false;s.requests=proposals();s.note=yes?'Approved':'Declined'}else s.note='Queue busy · try again';$run.rule=$r;}finally{$run.rule=$r;$run.thing=$t}}
    if(s.note)rows.push(label(s.note,DIM,12))
    rows.push(group([button('decline','Decline',()=>answer(false)),button('approve','Approve',()=>answer(true),'gold')]))
 }else if(small){
   if(s.special==='place')rows.push(group([label('Placement · '+s.ghostCount,GOLD,16,flex),button('turnPlace','Turn 45°',turnPlacement,'mint'),xx]),label(s.note||'Only you can see the proposed copies.',MINT,12,'white-space:normal;'),group([button('cancelPlace','Cancel',back),button('commitPlace',me.builds?'Place in room':'Place privately',()=>{const $r=$run.rule,$t=$run.thing;try{$run.rule=2;if(!place()){s.note='Space occupied · move clear first';return}scope('here');s.note='Placed '+s.ghostCount+' · Undo to remove';$run.rule=$r;}finally{$run.rule=$r;$run.thing=$t}},'gold')]))
   else if(s.special==='pick')rows.push(group([label('Pick',GOLD,16,flex),...(cycleHits.length>1?[button('cycle','Next · '+cycleHits.length,cyclePick,'mint','flex:none;')]:[]),button('pickDone','Done · '+s.selection.size,()=>{const $r=$run.rule,$t=$run.thing;try{s.special='';s.note='';$run.rule=2;s.list=gather();const ids=new Set(s.list.map(a=>a.id));for(const id of s.selection)if(!ids.has(id))s.selection.delete(id);$run.rule=$r;}finally{$run.rule=$r;$run.thing=$t}},'gold','flex:0 0 112px;'),xx]),label(s.note||'Tap again to unpick · drag to orbit',DIM,13))
   else rows.push(group([label('Preview · '+s.op.length+' selected',GOLD,16,flex),xx]),label(s.target.name+' · '+s.target.tag+' · '+metrics(s.target)),label(me.builds?'Live in this room until applied or cancelled':'Only you see these changes',DIM,12),group([button('cancel','Cancel',back),button('apply','Apply swap',apply,'gold')]))
 }else{
  const bin=s.tab==='bin',shop=s.tab==='workshop',work=s.tab==='workspace',browsing=s.tab==='library'&&!s.swap,narrow=W<660
  const fixed=[]
  if(s.swap)fixed.push(group([button('cancel','‹ Back',back,'','flex:0 0 auto;'),label('Swap '+s.swap.length+' · choose a model',INK,13,flex),xx]))
  else{
   const style='padding:0 3px;height:30px;font-size:'+(narrow?11:13)+'px;'
   const tabs=[button('scene','Scene',()=>location('scene'),lib?'':'on',style),button('library',narrow?'Repo':'Game repo',()=>location('library'),browsing?'on':'',style),button('workshop','Workshop',()=>location('workshop'),shop||graph?'on':'',style),button('workspace','Workspace',()=>location('workspace'),work?'on':'',style)]
   const tools=[button('pick','Pick',pick,'gold',style)]
   if(me.builds)tools.push(button('new',shop&&s.newMenu?'− New':'+ New',()=>{if(shop)s.newMenu=!s.newMenu;else compose('')},'mint',style))
   if(canUndo())tools.push(button('undo',narrow?'Undo':'↶ Undo '+pendingUndo(),()=>{const $r=$run.rule,$t=$run.thing;try{$run.rule=2;const conflicts=undoBlockers(),ok=undo();;$run.rule=$r;scope('here');s.note=ok?'Change undone':conflicts+' changed targets · undo blocked, nothing overwritten'}finally{$run.rule=$r;$run.thing=$t}},'',style))
   if(canRedo())tools.push(button('redo',narrow?'Redo':'↷ Redo',()=>{const $r=$run.rule,$t=$run.thing;try{$run.rule=2;const ok=redo();;$run.rule=$r;scope('here');s.note=ok?'Change reapplied':'Scene changed · redo blocked'}finally{$run.rule=$r;$run.thing=$t}},'',style))
   if(!narrow&&W>1020)tools.push(button('help','?',()=>help=true,'',style))
   const mode='height:28px;font-size:12px;'
   if(!narrow)tabs.push(button('bin','Recycle bin',()=>location('bin'),bin?'on':'',style))
   else tools.push(button('bin','Bin '+s.hidden.size,()=>location('bin'),bin?'on':'',style))
   const title=bin?'Recycle bin':browsing?'Game repo':work?'Workspace':lib?'Workshop':'Scene'
   const sub=bin?'Your deleted models':work?'Recent picks':shop?'Gallery':graph?'Version tree':s.scope==='here'?'Current scene':s.scope==='game'?'Entire game':'Workspace here'
   s.counts=usedCounts()
   const nav=browsing||shop||!lib?explorer(narrow):group([label('⌂',GOLD,17),label(title+'    ›    '+sub,INK,13,flex)],flex+'padding:5px 10px;background:#0e131b;border-radius:6px;')
   const sections=[]
   const cat=text=>label(text,DIM,10,'letter-spacing:1.4px;padding:7px 9px 4px;flex-shrink:0;')
   if(narrow){nav.style+=';flex:0 0 30px;';fixed.push(group([...tabs,xx],'gap:3px;'),nav);if(browsing)fixed.push(s.fileSwitch);rows.push(group(tools))}
   else{
    const icons=['◈','▤','▦','◷','♲']
    const places=[cat('PLACES')]
    tabs.forEach((tab,i)=>{const $r=$run.rule,$t=$run.thing;try{const on=[!lib,browsing,shop||graph,work,bin][i];const name=tab.text;tab.text='';$run.rule=2;tab.children=[label(icons[i],on?'#b7dbff':GOLD,18,'width:24px;text-align:center;'),label(name,INK,14,flex+'text-align:left;'),...(i>=3?[label(String(i===4?s.hidden.size:[...s.workspace].filter(p=>!s.hidden.has(p)).length),DIM,12)]:[])];tab.style=base+'flex:0 0 31px;gap:7px;justify-content:flex-start;border:none;background:'+(on?'#374c68':'transparent')+';&:hover{background:#354558;}';places.push(tab);$run.rule=$r;}finally{$run.rule=$r;$run.thing=$t}})
    sections.push(...places)
    for(const tool of tools)tool.style+=';flex:0 0 auto;padding:0 14px;';fixed.push(group([group([nav],flex+'& > *{width:100%;}'),...tools,xx]))
   }
   const opts=(name,opts)=>{const $r=$run.rule,$t=$run.thing;try{$run.rule=2;if(narrow)fixed.push(group(opts));else{sections.push(cat(name));for(const item of opts){item.style+=';flex:0 0 29px;justify-content:flex-start;padding-left:16px;border:none;';sections.push(item)}};$run.rule=$r;}finally{$run.rule=$r;$run.thing=$t}}
   if(!lib){opts('SCOPE',[button('here','Current scene',()=>scope('here'),s.scope==='here'?'on':''),button('game','Entire game',()=>scope('game'),s.scope==='game'?'on':''),button('workHere','Workspace here',()=>scope('work'),s.scope==='work'?'on':'')]);opts('VIEW',[button('sceneFiles','Browse files',()=>s.outline=false,!s.outline?'on':''),button('outline','Scene graph',()=>s.outline=true,s.outline?'on':'')])}
   if(shop||graph)opts('VIEW',[button('gallery','Browse files',()=>go('workshop'),shop?'on':''),button('graph','Version tree',()=>go('graph'),graph?'on':'')])
   if(work){const mini=style+'height:30px;';if(s.confirm==='empty')fixed.push(group([label('Clear list only?',INK,12,flex),button('cancelEmpty','Cancel',()=>s.confirm='','',mini),button('empty','Clear list',clearWork,'danger',mini)]));else if(s.previous||s.workspace.size)opts('MANAGE',[...(s.previous?[button('restoreWork','Undo clear',restoreWork,'',mini)]:[]),...(s.workspace.size?[button('clearWork','Clear workspace',()=>s.confirm='empty','danger',mini)]:[])])}
   if(s.siblings&&(browsing||shop||!lib))fixed.push(s.siblings)
   if(!narrow){if(browsing||shop||!lib)rail.children=[...sections,...rail.children];else rail=$spawnAt($s35, {scroll:{},children:sections,style:'display:flex;flex-direction:column;gap:2px;overflow-y:auto;flex:0 0 182px;min-height:0;background:#1c232e;border-radius:8px;padding:5px;'})}
   if(shop){const mini='height:32px;padding:0 4px;font-size:12px;';if(me.builds&&s.newMenu)fixed.push(group([button('design','+ Design',()=>compose(''),'mint',mini),button('generate','+ 3D model',()=>{compose('');s.prompt.method='Tripo'},'gold',mini),button('importModel','Import GLB',()=>files.upload('model').then(p=>{if(valid(p)){register(p).session=true;remember([p]);dir='';reset();s.selection.add(p);s.seek=p;s.note='Imported for this session'}else s.note='Import cancelled';s.dirty=true}).catch(()=>{s.note='Import failed';s.dirty=true}),'',mini)]));rows.push(group(['All','Originals','Versions','Designs'].map(v=>{const $r=$run.rule,$t=$run.thing;try{$run.rule=2;return button('shop'+v,v==='All'?'Models':v,()=>{visit('');changeFilter(v)},s.filter===v?'on':'',mini);}finally{$run.rule=$r;$run.thing=$t}})))}
  }
  let status=0
  if(s.requests.length){rows.push(button('inbox',s.requests.length+(s.requests.length===1?' player request':' player requests'),()=>{s.reviewPage=0;s.note='';s.inbox=true},'mint','flex:0 0 36px;'));status+=44}
  if(tasks.active){rows.push(group([label(tasks.active.stage,MINT,13,flex),button('detach',tasks.active.ask?.['mods/hotmesh/proposal']?.state===0?'Withdraw':'Stop swaps',detach,'','flex:0 0 auto;')]));status+=46}
  else if(tasks.last){if(readyPairs(tasks.last).length)resultMenu(rows,tasks.last);rows.push(group([label(tasks.last.msg,MINT,12,flex),...(tasks.last.failed.length?[button('retry','Retry',retry,'','flex:0 0 auto;')]:[]),button('dismiss','×',()=>tasks.last=null,'',sm)]));status+=46}
  s.counts=usedCounts()
  s.pin=null;s.pinTitle=null;if(s.swap)dir='';const list=filtered(),n=s.selection.size
  if(!guideSeen&&!s.swap&&!s.commands&&!n&&list.length&&!s.advanced&&canvas.safeArea[3]>540){const e=entries.get(list[0].path),msg=lib?'Pick '+shortName(e)+' to see actions below.':'Tap a name to jump. Check circles to batch.'
    rows.push(group([label(msg,MINT,12,flex),button('teach','Show me',()=>{const $r=$run.rule,$t=$run.thing;try{const a=list[0];s.closed.clear();$run.rule=2;chooseCard(keyOf(a),a.path,lib,true);s.keySeek=keyOf(a);s.firstPick=true;s.note='Choose an action below · the number opens your picks';;$run.rule=$r;dismissIntro()}finally{$run.rule=$r;$run.thing=$t}},'mint','height:24px;flex:none;font-size:11px;'),button('skipGuide','×',dismissIntro,'','height:24px;flex:none;')]))}
  const top=button('advanced',s.advanced?'Less':'•••',()=>s.advanced=!s.advanced,s.advanced?'on':'','flex:0 0 auto;')
  input=$spawnAt($s36, {textInput:{},text:s.query||'',style:flex+'height:31px;background:#0e131b;color:#fff4eb;font:13px sans-serif;border-radius:6px;padding:8px;white-space:nowrap;overflow:hidden;'})
  const ph=label(narrow?'Search '+(dir?dir.split('/').pop():lib?titleFor(s.tab):s.scope==='game'?'all scenes':s.scope==='work'?'workspace':'here'):'Search '+(dir||titleFor(s.tab)),DIM,13,'position:absolute;left:10px;pointer-events:none;')
  s.ph=ph;s.phStyle=ph.style;if(s.query)ph.style='display:none'
  const toolbar=group([group([input,ph],flex+'position:relative;'),...(!graph&&(lib||!s.outline)?[button('tree',s.tree?'▦ Grid':'▸ Tree',()=>{s.keySeek=gridAnchor;s.tree=!s.tree;s.page=0;s.closed.clear()},s.tree?'on':'','flex:0 0 auto;')]:[]),top])
  if(s.advanced){if(me.builds&&lib&&!tasks.active)rows.push(button('reindex','Refresh game index',scan,'mint','height:28px;'));const bar=[button('sort',sortField?sortField+(reverseSort?' ↓':' ↑'):'Sort',()=>{const fields=['','name','bytes','tris','tex','placed'];sortColumn(fields[(fields.indexOf(sortField)+1)%fields.length])}),button('reverse','⇅',()=>{if(!sortField)sortField='name';reverseSort=!reverseSort},'','flex:0 0 34px;'),button('flat',flatView?'Grouped':'Flat',()=>{flatView=!flatView;s.tree=true;s.closed.clear()}),button('refresh','Refresh',()=>{const $r=$run.rule,$t=$run.thing;try{refresh();$run.rule=2;s.list=gather();s.note='List refreshed';$run.rule=$r;}finally{$run.rule=$r;$run.thing=$t}})];rows.push(group(bar))
   const mini='height:29px;padding:0 5px;font-size:12px;'
   rows.push(group(Object.keys(find.facets).map(k=>{const $r=$run.rule,$t=$run.thing;try{$run.rule=2;return button('facet'+k,facets[k]?find.facets[k][facets[k]]:({type:'Type',size:'Size',tris:'Triangles',map:'Maps'})[k],()=>{facets[k]=(facets[k]+1)%find.facets[k].length},facets[k]?'on':'',mini);}finally{$run.rule=$r;$run.thing=$t}})))
   rows.push(label('Use “exact words”, -exclude or paste a model link. Tap filters to cycle.',DIM,12,'white-space:normal;'))
   if(list.length&&!s.swap)rows.push(group([button('onPage','Select visible',()=>{const $r=$run.rule,$t=$run.thing;try{$run.rule=2;return pickSet(visibleKeys,true);}finally{$run.rule=$r;$run.thing=$t}},'',mini),button('scopeQuery',dir?'Search all folders':'All folders',()=>{if(dir){past.push(dir);dir=''}},'',mini)]))
   if(!narrow&&s.tree&&!graph){const names=['','Version','Size','Tris','Maps','Placed'];rows.push(group([...names.slice(1).map((name,j)=>{const $r=$run.rule,$t=$run.thing;try{$run.rule=2;return button('col'+(j+1),name,()=>{showCols[j+1]=!showCols[j+1];saveLayout()},showCols[j+1]?'on':'',mini);}finally{$run.rule=$r;$run.thing=$t}}),button('resetWidth','Reset layout',resetWidths,'mint',mini)]))}
   if(!s.tree&&!graph)rows.push(group([label('Cards',DIM,12,flex),...[160,205,275].map((v,i)=>{const $r=$run.rule,$t=$run.thing;try{$run.rule=2;return button('cards'+i,['S','M','L'][i],()=>{cardSize=v;saveLayout()},cardSize===v?'on':'',mini);}finally{$run.rule=$r;$run.thing=$t}})]))
   if(historyQ.length){rows.push(group([...historyQ.slice(0,narrow?2:4).map((q,i)=>{const $r=$run.rule,$t=$run.thing;try{$run.rule=2;return button('recent'+i,'',()=>{s.query=q;s.advanced=false},'',mini+flex,[label(q,INK,12,flex)]);}finally{$run.rule=$r;$run.thing=$t}}),button('forget','Clear recent',()=>{const $r=$run.rule,$t=$run.thing;try{historyQ=[];recentKey='';$run.rule=2;storage.write(searchKey,'[]').catch(()=>{});$run.rule=$r;}finally{$run.rule=$r;$run.thing=$t}},'',mini+'flex:none;')]))}
   if(heldPicks?.tab===s.tab&&!n)rows.push(button('restorePicks','Undo clear selection',()=>{const $r=$run.rule,$t=$run.thing;try{const live=new Set(s.tab==='scene'?s.list.map(r=>r.id):entries.keys());$run.rule=2;pickSet(heldPicks.keys.filter(k=>live.has(k)),true);heldPicks=null;$run.rule=$r;}finally{$run.rule=$r;$run.thing=$t}}))
   if(lib&&me.builds&&!shop&&!bin)rows.push(group([button('upload','Import GLB',()=>files.upload('model').then(p=>{if(valid(p)){register(p).session=true;remember([p]);dir='';reset();s.selection.add(p);s.page=Math.floor((entries.size-1)/36);s.seek=p;s.note='Imported for this session'}else s.note='Import cancelled';s.dirty=true}).catch(()=>{s.note='Could not import';s.dirty=true}))]))
   if(narrow||W<=1020)rows.push(button('help','Quick guide',()=>help=true,'mint','height:28px;'))
   if(tasks.recent?.length){rows.push(group([label('Recent jobs · this visit',GOLD,12,flex),button('runs',s.historyPanel?'Hide':'Results',()=>s.historyPanel=!s.historyPanel,'mint','flex:none;')]))
    if(s.historyPanel)for(const o of tasks.recent)resultMenu(rows,o)}
   rows.push(group([button('jumpMode',s.autoJump===false?'Jump off':'Jump on',()=>s.autoJump=s.autoJump===false,s.autoJump===false?'':'on'),...(hasReturn()?[button('returnTrip','Return',()=>{returnTrip();s.note='Returned';s.dirty=true},'mint')]:[])]))
   if(n===1){const a=entries.get(selected()[0]?.path);if(a)rows.push(label((a.label||a.name)+' · '+a.path.replace('cdn/value.','').slice(0,8),MINT,12))}
  }
  const id=a=>lib?a.path:a.id,all=list.length&&list.every(a=>s.selection.has(id(a)))
const selectAll=s.swap?null:button('all',all?'Clear':'Select all',()=>{const $r=$run.rule,$t=$run.thing;try{s.confirm='';$run.rule=2;if(all){for(const a of list)s.selection.delete(id(a))}else {for(const a of list)s.selection.add(id(a));if(!bin)remember(list.map(a=>a.path))};$run.rule=$r;}finally{$run.rule=$r;$run.thing=$t}},all?'on':'')

  if(!s.swap){
   selectAll.text=(all?'Clear':narrow?'All':'Select all')+' '+list.length;selectAll.style+=';flex:0 0 auto;height:30px;padding:0 9px;'
   const filters=lib&&!shop&&!bin?[button('unused',s.filter==='Unused'?'Unused ×':'Unused',()=>{const $r=$run.rule,$t=$run.thing;try{$run.rule=2;return changeFilter(s.filter==='Unused'?'All':'Unused');}finally{$run.rule=$r;$run.thing=$t}},s.filter==='Unused'?'on':''),button('live',s.filter==='Live'?'Placed ×':'Placed',()=>{const $r=$run.rule,$t=$run.thing;try{$run.rule=2;return changeFilter(s.filter==='Live'?'All':'Live');}finally{$run.rule=$r;$run.thing=$t}},s.filter==='Live'?'on':'')]:[]
   for(const f of filters)f.style+=';height:29px;flex:0 0 auto;'
   toolbar.children=[...toolbar.children,selectAll,...(W>=920?filters:[])]
   if(W<920&&filters.length){if(narrow&&browsing){const toolsRow=rows.find(r=>r.children?.some(b=>b.hm==='pick'));if(toolsRow){for(const b of [...toolsRow.children,...filters])b.style+=';padding:0 3px;font-size:11px;flex:1 1 auto;';toolsRow.children=[...toolsRow.children,...filters]}else rows.push(group(filters))}else rows.push(group(filters))}
  }
  input.hmSearch=true
  rows.push(toolbar)
  const limits=find.active(facets)
  if(limits.length||s.query||s.filter!=='All'&&!shop)rows.push(group([...limits.map(k=>button('off'+k,find.facets[k][facets[k]]+' ×',()=>facets[k]=0,'on','height:25px;padding:0 3px;font-size:11px;')),button('clearSearch','Clear filters',()=>resetSearch(),'mint','height:25px;padding:0 5px;font-size:11px;flex:none;')],'flex-wrap:wrap;'))
  if(n){const shown=new Set(list.map(id)),hidden=[...s.selection].filter(k=>!shown.has(k));if(hidden.length)rows.push(group([label(hidden.length+' hidden picks · still included',GOLD,12,flex),button('removeHidden','Drop hidden',()=>{const $r=$run.rule,$t=$run.thing;try{$run.rule=2;return pickSet(hidden,false);}finally{$run.rule=$r;$run.thing=$t}},'','height:26px;flex:none;')]))}
  const msg=s.note||(bin?'Restore here · scene copies stay in place':s.filter==='Unused'?list.length+' unused · no live copies here':graph?'Original files and their derived versions':lib?(s.swap?'Preview before you commit':shop?'Select models to work on them below.':'Name   /   Version                                   Placement'):s.scope==='game'?'Live across all scenes in this room · other scenes are read only':s.scope==='work'?'Copies here of models in your personal list':'Live copies here · scene '+(mainCamera?.hmParking||mainCamera?.at?.space))
  if(hasReturn()&&!s.advanced&&!s.swap)rows.push(group([label(msg,MINT,12,flex),button('returnTrip','↶ Return',()=>{returnTrip();s.note='Returned'},'mint','height:24px;flex:0 0 86px;')]))
  else if(s.note&&s.note!=='Model list refreshed'||s.filter!=='All'&&!shop||s.swap||bin)rows.push(label(msg,s.note?MINT:DIM,12))
  const textureFiles=browsing&&dir&&s.filter==='All'?catalog.textures?.[dir]:null
  if(textureFiles)for(const t of textureFiles)rows.push(label('▧  '+t.slice(4),MINT,12,'padding:6px;background:#1c232e;border-radius:4px;'))
  const tree=(lib||!s.outline)&&!graph&&s.tree,outline=!lib&&s.outline,branching=graph||outline
  const folders=new Map(),nodes=[]
  const latestPick=[...s.selection].reverse().map(k=>lib?entries.get(k):s.list.find(r=>r.id===k)).find(r=>r?.path)
  const designSource=latestPick?.path?.startsWith('mesh:')?(latestPick.t||collect(true).find(r=>r.path===latestPick.path)?.t):null
  const designKey=latestPick?.path?.slice(5),designEntry=entries.get(latestPick?.path)
  const focus=valid(latestPick?.path)?latestPick:designSource?.shown?.path&&designKey==='shown'?{path:designSource.shown.path}:designEntry?.procedural&&designEntry.props?.includes(designKey)&&(designEntry.staticVisual===true&&(!designSource||designSource[designKey]===true))?latestPick:null
  if(latestPick&&!focus){showPreview=false;previewExpanded=false;inspectorTools=false}
  if(!focus){showPreview=false;previewExpanded=false}
  const side=!previewExpanded&&!s.commands&&!s.confirm&&!warning&&W>=1020&&H>=500,viewWidth=focus&&side?Math.min(previewWidth||355,Math.round(W*(previewWidth?.41:.26))):0
  const detail=tree&&W-viewWidth-(collapsedRail||narrow||s.swap?0:treeWidth)>=690
  function matched(text,sz,css){const $r=$run.rule,$t=$run.thing;try{
   const term=(s.query||'').match(/"([^" ]+(?: [^"]+)*)"|[^\s]+/)?.[0]?.replace(/"/g,'')||''
   const pos=term?text.toLowerCase().indexOf(term.toLowerCase()):-1
   $run.rule=2;if(pos<0)return label(text,INK,sz,css)
   return group([label(text.slice(0,pos).replace(/ $/,"\u00a0"),INK,sz,'min-width:0;'),label(text.slice(pos,pos+term.length),'#ffe09b',sz,'background:#594221;border-radius:2px;min-width:0;'),label(text.slice(pos+term.length).replace(/^ /,"\u00a0"),INK,sz,'min-width:0;')],css+'gap:0;justify-content:flex-start;overflow:hidden;')
  }finally{$run.rule=$r;$run.thing=$t}}
  function cells(values,head=false){const $r=$run.rule,$t=$run.thing;try{
   const widths=colWidths.map(v=>v+'%')
   if(head){const fields=['name','version','bytes','tris','tex','placed'];return group(values.map((v,i)=>button('column'+i,v+(sortField===fields[i]?reverseSort?' ↓':' ↑':''),()=>sortColumn(fields[i]),'',(!showCols[i]?'display:none;':'')+(i?'flex:0 0 '+widths[i]+';':flex)+'height:24px;padding:0;border:none;font-size:10px;letter-spacing:.5px;background:transparent;justify-content:'+(i>=2?'flex-end':'flex-start')+';color:'+(sortField===fields[i]?GOLD:DIM)+';')),flex+'gap:4px;')}
   $run.rule=2;return group(values.map((v,i)=>{const $r=$run.rule,$t=$run.thing;try{$run.rule=2;return i===0?matched(v,13,flex):label(v,head?DIM:i===1?GOLD:i===5?MINT:i? '#c6d6e9':INK,head?10:i?12:13,(!showCols[i]?'display:none;':'')+(i?'flex:0 0 '+widths[i]+';':flex)+'text-align:'+(i>=2?'right':'left')+';'+(head?'font-weight:700;letter-spacing:.6px;':''));}finally{$run.rule=$r;$run.thing=$t}}),flex+'gap:4px;')
  }finally{$run.rule=$r;$run.thing=$t}}
  if(tree){
    const sections=new Map()
    for(const e of list){const root=lib?e.root||e.path:e.path,file=primary(e),id=file+'|'+root
      if(!sections.has(file))sections.set(file,[])
      if(!folders.has(id)){const kids=[];folders.set(id,kids);sections.get(file).push({folder:id,kids})}
      folders.get(id).push(e)
    }
    if(flatView)nodes.push(...list);else for(const [file,groups] of sections){const key='dir:'+file;nodes.push({folder:key,title:file.split('/').join('  ›  '),kids:groups,amount:groups.reduce((sum,g)=>sum+g.kids.length,0)});if(!s.closed.has(key))for(const group of groups){if(group.kids.length>1)nodes.push(group);if(group.kids.length===1||!s.closed.has(group.folder))nodes.push(...group.kids)}}
    const foldAll=button('branches',flatView?'≡':s.closed.size?'▸':'▾',()=>{s.closed=s.closed.size?new Set():new Set([...folders.keys(),...Array.from(sections.keys(),v=>'dir:'+v)]);s.page=0},'','flex:0 0 30px;height:25px;font-size:16px;')
    s.pin=group([foldAll,detail?cells(['NAME','VERSION','SIZE','TRIS','TEXTURES',lib?'PLACED':'COPY'],true):label(list.length+(lib?' models':' live copies'),DIM,12,flex)],'padding:0 48px 0 12px;gap:7px;background:#222e3e;border-radius:4px;');rows.push(s.pin);if(detail)s.pinTitle=s.pin.children[1]?.children?.find(b=>b.hm==='column0'&&!sortField)
  }
  if(branching){
    const visible=new Set(list.map(a=>a.path)),spaces=new Map(),branches=[]
    if(outline)for(const copy of list){if(!visible.has(copy.path))continue;if(!spaces.has(copy.space))spaces.set(copy.space,[]);spaces.get(copy.space).push(copy)}
    const branch=(key,title,depth,count)=>{branches.push(key);nodes.push({head:key,title,depth,count});return !s.closed.has(key)}
    for(const [space,copies] of [...spaces].sort((a,b)=>Number(a[1][0].remote)-Number(b[1][0].remote))){
     if(!branch('space:'+space,spaceName(space)+(copies[0].remote?'  ·  read only':'  ·  current'),0,copies.length))continue
     const visible=new Set(copies.map(a=>a.t)),children=new Map(),seen=new Set()
     for(const r of copies){const key=visible.has(r.parent)?r.parent:null;if(!children.has(key))children.set(key,[]);children.get(key).push(r)}
     function emitNode(copy,depth){if(seen.has(copy))return;seen.add(copy);const kids=children.get(copy.t),head='copy:'+copy.id
      nodes.push({copy,path:copy.path,depth,fold:kids?head:''});if(!kids)return;branches.push(head);if(!s.closed.has(head))for(const child of kids)emitNode(child,depth+1)}
     for(const c of children.get(null)||[])emitNode(c,1)
    }
    const parents=new Map();for(const a of list)if(a.raw&&visible.has(a.raw))parents.set(a.raw,1+(parents.get(a.raw)||0))
    if(graph&&branch('assets','Originals  /  Versions',0,list.length)){
      let hiddenAt=Infinity
      for(const a of list){if(a.depth>hiddenAt)continue;hiddenAt=Infinity;const head='family:'+a.path,has=parents.has(a.path);nodes.push({path:a.path,depth:a.depth+1,fold:has?head:''});if(has){branches.push(head);if(s.closed.has(head))hiddenAt=a.depth}}
    }
    if(list.length)rows.push(group([label(graph?'VERSION TREE':'SCENE GRAPH',GOLD,11,flex+'letter-spacing:1px;'),button('expandGraph','Expand',()=>s.closed.clear(),'','height:28px;flex:0 0 63px;'),button('collapseGraph','Collapse',()=>{for(const key of branches)s.closed.add(key)},'','height:28px;flex:0 0 80px;')]))
  }
  const display=tree||branching?nodes:list
  order=display.filter(r=>r.path).map(r=>r.copy||(!lib?r:entries.get(r.path)));if(cursor>=order.length)cursor=-1
  const budget=H-302-status-(lib&&!s.swap?46:0)-(n?78:0)-(s.advanced?(lib?119:75):0)-(s.confirm?53:0)
  const cols=tree||branching?1:Math.max(1,Math.floor((W-viewWidth-20-(!s.swap&&!narrow?250:0))/(graph?248:cardSize))),tile=!tree&&!branching&&W>=315
  const key=[s.tab,lib?"":s.scope,outline,browsing||shop||!lib?dir+allFiles:"",s.filter,s.query||'',tree,s.sort,sortField,reverseSort,flatView,...Object.values(facets),!!s.swap].join('|')
  const same=key===listKey;listKey=key
  let wanted=offsets.get(key)||0
  const makeCard=(row,i)=>{const $r=$run.rule,$t=$run.thing;try{
    $run.rule=2;if(branching){
      const key=row.head||row.fold,depth=Math.min(5,row.depth),collapsed=s.closed.has(key),open=()=>{const $r=$run.rule,$t=$run.thing;try{$run.rule=2;if(collapsed)s.closed.delete(key);else s.closed.add(key);$run.rule=$r;}finally{$run.rule=$r;$run.thing=$t}}
      const flat='height:35px;padding:0 4px;border-radius:5px;'
      if(row.head)return button('node'+i,'',open,'',flat+'background:#263243;gap:8px;',[label(collapsed?'▸':'▾',GOLD,16),label(row.title,GOLD,13,flex+'text-align:left;'),label(String(row.count),INK,12)])
      const e=entries.get(row.path),r=row.copy,k=r?r.id:row.path,yes=s.selection.has(k),children=[]
      for(let j=0;j<depth;j++)children.push(label(j===depth-1?'├─':'│','#9c8467',14,'flex:0 0 14px;text-align:center;'))
      if(key)children.push(button('node'+i,collapsed?'▸':'▾',open,'',flat+'flex:0 0 22px;color:#ffc563;'))
      const icon=label(r?'◇':e.raw?'↳':'◆',r?MINT:GOLD,15)
      const title=label((r?'#'+r.id+'  ':'')+shortName(e)+(r?'   /   '+r.key:''),INK,13,flex+'text-align:left;')
      children.push(button('card'+i,'',()=>{const $r=$run.rule,$t=$run.thing;try{$run.rule=2;return chooseCard(k,row.path,lib);}finally{$run.rule=$r;$run.thing=$t}},yes?'on':'',flat+flex+'height:50px;gap:7px;'+(yes?'':'background:#171e29;border:none;'),[icon,col([group([title,label(r?.readonly?'Read only':r?.privateView||r?.key?.endsWith('/personal')?'Private':e.tag,r?MINT:DIM,11,'max-width:40%;')]),label(metrics(e),'#adc7e6',11,'text-align:left;white-space:normal;line-height:12px;')],flex+'gap:3px;')]))
      children.push(button('check'+i,yes?'✓':'○',()=>{const $r=$run.rule,$t=$run.thing;try{$run.rule=2;return chooseCard(k,row.path,lib,true);}finally{$run.rule=$r;$run.thing=$t}},yes?'gold':'',flat+'flex:0 0 31px;font-size:17px;'))
      return group(children,'gap:1px;min-width:0;')
    }
    if(row.folder){const r=row.folder,open=!s.closed.has(r);const head=button('folder'+i,'',()=>{const $r=$run.rule,$t=$run.thing;try{$run.rule=2;if(open)s.closed.add(r);else s.closed.delete(r);$run.rule=$r;}finally{$run.rule=$r;$run.thing=$t}},'','height:25px;gap:7px;justify-content:flex-start;border:none;border-radius:3px;'+(row.title?'background:#263243;':'margin-left:10px;'),[label(open?'▾':'▸',GOLD,17),label(row.title||entries.get(r)?.name||entries.get(row.kids[0].path)?.name||row.kids[0].name,row.title?GOLD:INK,14,flex+'text-align:left;'),label(String(row.amount||row.kids.length),GOLD,12)])
     if(s.swap)return head
     const rows=row.title?row.kids.flatMap(g=>g.kids):row.kids,keys=rows.map(id),marked=keys.filter(k=>s.selection.has(k)).length
     return group([head,button('folderPick'+i,marked===0?'□':marked===keys.length?'✓':'−',()=>{const $r=$run.rule,$t=$run.thing;try{$run.rule=2;return pickSet(keys,marked!==keys.length);}finally{$run.rule=$r;$run.thing=$t}},marked?'mint':'','height:24px;flex:0 0 30px;font-size:15px;background:transparent;')],'gap:3px;min-width:0;')}

    const a=entries.get(row.path),k=id(row),yes=s.selection.has(k)
    const pic=$spawnAt($s37, {style:`${tile?'width:100%;height:110px;':'width:23px;height:23px;'}flex-shrink:0;border-radius:5px;background:#232e3d${a.pic?' url("'+a.pic+'") center / contain no-repeat':''};color:${GOLD};display:flex;align-items:center;justify-content:center;font:20px sans-serif`,text:a.stalePic?'⚠':a.pic?'':'◇'})
    const tag=(a.stats?.stale?'Stale · ':'')+(s.hidden.has(a.path)?'In bin · ':'')+(lib?'':(s.scope==='game'?spaceName(row.space)+(row.remote?' · View only':' · Here')+' · ':'')+'#'+row.id+' · ')+a.tag+(graph&&a.depth>1?' ← '+(entries.get(a.raw)?.tag||''):'')
    const info=detail?null:tree&&W>=840?group([label(shortName(a),INK,13,flex+'text-align:left;'),label(lib?tag:a.tag,a.raw?MINT:GOLD,12,'flex:0 0 30%;text-align:left;'),...(!lib?[label((row.remote?'Remote ':'')+'#'+row.id,MINT,12,'flex:0 0 102px;text-align:right;')]:[])],flex):col([label((tree||graph&&a.raw?'↳  ':'')+shortName(a),INK,14),label(tag,a.raw?MINT:GOLD,12)],(tile?'width:100%;':flex)+'gap:1px;')
    const parts=metrics(a).split(' · ')
    const lines=detail?cells([shortName(a),a.tag,parts[0]==='Script'?parts[1]:parts[0],a.stats?a.stats.tris.toLocaleString():a.procedural?'Runtime':'Unknown',parts.slice(2).join(' · ').replace(/(\d+)×\1/g,'$1²').replace(' tex','')||'—',lib?(s.counts.has(a.path)?'Live ×'+s.counts.get(a.path):'—'):(row.remote?'Remote #':'#')+row.id]):col([info,...(tile?[label(parts.slice(0,2).join(' · '),'#bbd6f6',11),label(parts.slice(2).join(' · '),DIM,11)]:[label(metrics(a),'#bbd6f6',11,'white-space:normal;line-height:12px;')])],(tile?'width:100%;':flex)+'gap:2px;text-align:left;pointer-events:none;')
    for(const child of [pic,lines,...lines.children])child.style+=';pointer-events:none;'
    const face=cursor>=0&&order[cursor]&&keyOf(order[cursor])===k&&!yes?'background:#29394b;border:1px solid #88bdee;':yes?(focus?.path===row.path&&(lib||focus.id===k)?'background:#324e6d;border:none;box-shadow:inset 3px 0 #ffc563;':'background:#22384e;border:none;box-shadow:inset 2px 0 #84bcff;'):tile?'background:#1c232e;border:1px solid #ffffff0a;':'background:'+(i%2?'#1b222e':'#171e28')+';border:none;' 
    const card=button('card'+i,'',()=>{const $r=$run.rule,$t=$run.thing;try{$run.rule=2;return chooseCard(k,row.path,lib);}finally{$run.rule=$r;$run.thing=$t}},yes?'on':'',face+'width:100%;flex:1 1 0;& > * {pointer-events:none;}'+(tile?'height:201px;flex-direction:column;gap:6px;padding:6px;position:relative;text-align:left;':(tree?'padding-left:12px;':'')+(detail?'height:31px;':'height:61px;')+'gap:8px;border-radius:5px;justify-content:flex-start;text-align:left;'),[pic,lines,...(!detail&&lib&&(tile||W>=750)?[label((s.counts.has(a.path)?'Live ×'+s.counts.get(a.path):'Not placed'),s.counts.has(a.path)?MINT:DIM,12,tree?'flex:0 0 80px;text-align:right;':tile?'position:absolute;left:10px;top:10px;background:#171513de;padding:4px;border-radius:6px;':'')]:[])])
    if(s.swap)return card
    const mark=button('check'+i,yes?'✓':'○',()=>{const $r=$run.rule,$t=$run.thing;try{$run.rule=2;return chooseCard(k,row.path,lib,true);}finally{$run.rule=$r;$run.thing=$t}},yes?'gold':'','padding:0;font-size:19px;'+(tile?'position:absolute;right:7px;top:7px;width:32px;height:32px;z-index:3;':'flex:0 0 '+(pointer.touch?39:30)+'px;height:'+(pointer.touch?44:31)+'px;border:none;background:transparent;color:'+(yes?MINT:'#66778d')+';'))
    return group([card,mark],'position:relative;min-width:0;gap:4px;'+(tree?'margin-left:4px;':''))
   }finally{$run.rule=$r;$run.thing=$t}}
  const cards=[]
  if(!display.length&&me.builds&&!s.swap&&catalog.indexed&&!s.query&&!dir&&!bin&&!work)cards.push(button('startNew','+ Create a model',()=>compose(''),'mint'))
  if(!display.length&&s.query&&browsing&&!s.swap){
   const match=find.query(s.query),found=[...entries.values()].filter(e=>{const $r=$run.rule,$t=$run.thing;try{$run.rule=2;return !s.purged.has(e.path)&&match([nicks[e.path],e.name,e.tag,e.label,e.path,...(e.sources||[])].join(' '));}finally{$run.rule=$r;$run.thing=$t}})
   const hidden=found.filter(e=>s.hidden.has(e.path)).length,visible=found.length-hidden
   if(visible){const reason=dir?'folder or filters':!allFiles&&found.some(e=>e.procedural)?'file type or filters':'active filters'
    cards.push(label(`${visible} matching ${visible===1?'file':'files'} outside your ${reason}`,GOLD,13,'white-space:normal;'),button('revealMatches','Search all files · keep query',()=>{const q=s.query;resetSearch();s.query=q;allFiles=true;visit('');s.advanced=false},'mint'))}
   if(hidden)cards.push(label(hidden+' matching in Recycle bin · restore there',MINT,13,'white-space:normal;'))
  }
  if(!display.length&&s.query){const hit=find.suggest(s.query,entries.values());if(hit)cards.push(button('suggest','Search for “'+hit+'” instead',()=>s.query=hit,'mint'))}
  if(!display.length&&(s.query||s.filter!=='All'||dir||find.active(facets).length))cards.push(group([label('Limited to '+(dir||s.tab)+' · '+s.filter+(s.query?' · “'+s.query+'”':''),GOLD,12,flex),button('clearLimits','Clear filters',()=>{resetSearch();dir=''},'mint','flex:none;')]))
  if(!display.length&&browsing&&dir&&catalog.sizes?.has(dir)&&!textureFiles){cards.push(label(dir+' · '+sizeText(catalog.sizes.get(dir)),INK,14))}
  else if(!display.length&&textureFiles){cards.push(label(textureFiles.length+' texture references',DIM,12))}
  else if(!display.length){cards.push(label(s.query?'No matches in '+titleFor(s.tab):work&&!s.workspace.size?'Workspace empty':lib?(bin?'Recycle bin empty':s.filter==='Unused'?'No unused versions':s.filter==='Live'?'No live copies':browsing&&dir?'No indexed models here':catalog.indexed?'0 designs indexed':'No models here yet'):(catalog.indexed?'0 editable models in scene':'No editable models here'),INK,14),label(bin?'Only your library changes. Game files stay.':shop?'Originals and versions appear here · try + New.':work&&!s.workspace.size?'Pick models in Scene or Repo to collect them here':lib?(s.filter!=='All'?'Switch to all models.':browsing&&dir?'Choose another file or go up a folder.':me.builds?'Import a model or wait for indexing.':'Waiting for the game index.'):'Try Entire game or Game repo.',DIM,13));}
  total=display.length
  if(total){
   const starts=[0],count=Math.ceil(total/cols)
   for(let r=0;r<count;r++)starts.push(starts[r]+(branching?(display[r].head?43:58):display[r*cols].folder?29:tile?209:detail?34:69))
   const grid=$spawnAt($s38, {style:`position:relative;height:${starts[count]-4}px;flex-shrink:0;`,children:[]}),live=new Map()
   const header=Math.max(0,rows.length-(!narrow&&s.pin&&s.tree&&!s.advanced?1:0))*35
   const families=[];let family=''
   if(tree&&!flatView&&!narrow)for(const node of display){if(node.folder)family=node.title||entries.get(node.kids[0]?.path)?.name||'';families.push(family)}
   s.showIndex=k=>{const p=display.findIndex(r=>r.path&&keyOf(r.copy||r)===k);if(p>=0){restoreY=Math.max(0,starts[Math.floor(p/cols)]+header-100);delay=2;offsets.set(listKey,restoreY)}}
   nextChunk=y=>{const $r=$run.rule,$t=$run.thing;try{
    const lo=y-header-100,hi=y-header+Math.max(200,canvas.height-90)+80
    let a=0,b=count
    while(a<b){let mid=(a+b)>>1;if(starts[mid+1]<lo)a=mid+1;else b=mid}
    let end=a;while(end<count&&starts[end]<hi)end++
    const firstIndex=rowAt(starts,y-header),visibleHeight=Math.max(30,(s.height||canvas.height)-155-(n?85:0)),visibleEnd=rowAt(starts,y-header+visibleHeight-1)+1
    if(s.pinTitle&&families.length){const title=firstIndex>0?families[firstIndex]:null;s.pinTitle.text=title?title+'  /  NAME':'NAME'}
    visibleKeys=display.slice(Math.max(0,firstIndex)*cols,(visibleEnd<0?count:visibleEnd)*cols).filter(r=>r.path).map(r=>keyOf(r.copy||r));gridAnchor=visibleKeys[0]
    if(live.size===end-a&&live.has(a)&&live.has(end-1))return
    const discard=[],dead=new Set()
    $run.rule=2;for(const [r,node] of live)if(r<a||r>=end){for(const c of node.children){dead.add(c);for(const j of c.children||[])dead.add(j)}discard.push(node);live.delete(r)}
    controls=controls.filter(c=>!dead.has(c.b))
    const line=[]
    for(let r=a;r<end;r++){
     if(!live.has(r)){const kids=[];for(let k=r*cols;k<Math.min(total,(r+1)*cols);k++)kids.push(makeCard(display[k],k))
      live.set(r,$spawnAt($s39, {style:`position:absolute;left:0;right:0;top:${starts[r]}px;height:${starts[r+1]-starts[r]-(tree?4:8)}px;display:grid;grid-template-columns:repeat(${cols},minmax(0,1fr));gap:8px;`,children:kids}))}
     line.push(live.get(r))
    }
    grid.children=line;for(const node of discard)release(node);$run.rule=$r;
   }finally{$run.rule=$r;$run.thing=$t}}
   if(s.keySeek!=null){const at=display.findIndex(r=>r.path&&keyOf(r.copy||r)===s.keySeek);if(at>=0)wanted=Math.max(0,starts[Math.floor(at/cols)]+header-90);s.keySeek=null}
   if(s.seek){const at=display.findIndex(a=>!a.copy&&a.path===s.seek);if(at>=0)wanted=starts[Math.floor(at/cols)]+header-80;s.seek=null}
   nextChunk(wanted);rows.push(grid)
  }else rows.push(col(cards))
  const pickedBar=n&&s.swap?button('actions','Compare ›',preview,'gold','height:29px;'):null
  const body=rows.splice(0);rows.push(...fixed)
  if(cursor>=0&&order[cursor]&&!s.commands&&!treeMode&&!narrow){const a=entries.get(order[cursor].path);if(a)rows.push(label(a.name+' · '+a.tag, MINT,12,'white-space:normal;overflow-wrap:anywhere;flex:none;'))}
  if(narrow&&drawer&&n){showPreview=false}
  if(canvas.safeArea[3]<460&&n&&s.commands){body.forEach(b=>b.style+=';display:none;')}
  const pinned=!narrow&&s.pin&&s.tree&&!s.advanced?s.pin:null;if(pinned)body.splice(body.indexOf(pinned),1)
  meter=label('',DIM,12,pickedBar?'display:none':flex)
  const statusLine=group([meter,...(pickedBar?[pickedBar]:[]),button('scrollTop','↑ Top',()=>{},'','height:24px;flex:0 0 49px;padding:0;'),button('scrollEnd','↓ End',()=>{},'','height:24px;flex:0 0 52px;padding:0;')],(narrow&&n&&!s.swap||s.full?'padding:0 4px;':'padding:0 38px 0 4px;'))
  progress=$spawnAt($s40, {style:'height:2px;background:#6488a8;width:0%;'})
  rows.push($spawnAt($s41, {style:'height:2px;flex-shrink:0;background:#263242;',children:[progress]}))
  listBox=$spawnAt($s42, {style:'display:flex;flex-direction:column;gap:5px;min-height:0;min-width:0;flex:1 1 0;overflow-y:auto;& > * {flex-shrink:0;}',scroll:{},children:body});const listPane=pinned?col([pinned,listBox],flex+'min-height:0;gap:3px;'):listBox;if(browsing||shop||!lib||!s.swap&&!narrow){if(narrow){if(drawer){listBox.style='display:none';rows.push(rail,listBox)}else{rail.style='display:none';rows.push(rail,listBox)}}else {const hideRail=collapsedRail&&!s.swap;if(hideRail)rail.style='display:none';else folderGrip=$spawnAt($s43, {press:{},style:'display:flex;align-items:center;justify-content:center;flex:0 0 9px;font:14px sans-serif;cursor:ew-resize;color:#60748a;&:hover{background:#39516d;border-radius:4px;}',text:'⋮'});rows.push(group([rail,...(folderGrip?[folderGrip]:[]),listPane],'flex:1 1 0;align-items:stretch;min-height:0;gap:0;'))}}else rows.push(listPane);restoreY=wanted;delay=2;results=list.length
  if(focus&&!s.swap){
   const picked=[...new Set(selected().map(r=>r.path))],alt=picked.length===2&&picked.every(valid)?picked:picked.length===1&&valid(entries.get(focus.path)?.raw)?[entries.get(focus.path).raw,focus.path]:null
   if(alt)statusLine.children=[button('compareNow','Compare',()=>{const $r=$run.rule,$t=$run.thing;try{$run.rule=2;return compareSelected(...alt);}finally{$run.rule=$r;$run.thing=$t}},'mint','height:26px;flex:0 0 auto;'),...statusLine.children]
  }
  if(focus){
   if(narrow&&statusLine.children.length>3){for(const btn of statusLine.children){if(btn.hm==='scrollTop'||btn.hm==='scrollEnd'){btn.text=btn.hm==='scrollTop'?'↑':'↓';btn.style+=';flex:0 0 29px;'}}}
   if(side)statusLine.children=[button('bigView','Expand',()=>{previewExpanded=true;showPreview=true},'','height:26px;flex:0 0 auto;'),...statusLine.children]
   if(!side)statusLine.children=[button('view3d',showPreview?'‹ Files':'Preview',()=>showPreview=!showPreview,'mint','height:26px;flex:0 0 auto;'),...statusLine.children]
   if(side||showPreview){
    const a=entries.get(focus.path),pad=$spawnAt($s44, {press:{},style:'flex:1 1 0;min-height:0;cursor:grab;background:#283546;border-radius:7px;'}),pause=button('turnPause','Pause',inspector.rotate,'mint')
    const keys=label('',MINT,11,flex),pane=col([group([keys,button('inspectTools',inspectorTools?'Done':'•••',()=>inspectorTools=!inspectorTools,inspectorTools?'on':'','height:24px;flex:0 0 44px;padding:0;')] ,'height:24px;'),pad,group([pause,button('turnOut','−',()=>inspector.zoom(.83)),button('turnFit','Fit',()=>inspector.zoom(0)),button('turnIn','+',()=>inspector.zoom(1.2))])],(side?'flex:0 0 '+viewWidth+'px;':'flex:1 1 0;')+'padding:7px;background:#1c2532;border-radius:8px;min-height:0;min-width:0;')
    const bodyBox=rows[rows.length-1];if(!side)bodyBox.style='display:none';
    if(side)bodyBox.style+=';margin-right:'+(viewWidth+8)+'px;'
    else pane.children[0].children=[...pane.children[0].children,button('back3d','‹ Files',()=>{showPreview=false;previewExpanded=false},'gold','height:27px;flex:0 0 74px;')]
    viewer={source:designSource,path:focus.path,pad,pause,viewWidth,pane,keys,parent:bodyBox,extra:0}
    if(inspectorTools){
     const menus=[[['front','Front'],['side','Side'],['back','Back'],['top','Top']],[['light','Light'],['checker','Alpha'],['grazing','Rake'],['clay','Clay']],[['wire','Wire'],['measure','Ruler'],['precision','Fine'],['reset','Reset']]]
     const bar=menus.map(row=>{const $r=$run.rule,$t=$run.thing;try{$run.rule=2;return group(row.filter(([k])=>!a?.procedural||k!=='wire').map(([k,v])=>button('inspect:'+k,v,()=>inspector.control(k),'','height:28px;flex:1 1 0;padding:0;font-size:12px;')),'gap:3px;');}finally{$run.rule=$r;$run.thing=$t}})
     bar.push(group([button('inspect:retry','Retry image',()=>inspector.control('retry'),'','height:28px;padding:0 4px;font-size:12px;'),button('facts','File details',()=>openFacts(focus.path),'mint','height:28px;padding:0 4px;font-size:12px;')]))
     if(a?.stats?.animations&&a.stats.joints){const mini='height:28px;font-size:11px;padding:0 3px;min-width:0;overflow:hidden;'
      viewer.clipNext=button('clipNext','Clip ›',()=>inspector.clipChange('next'),'',mini+flex)
      viewer.clipPlay=button('clipPlay','Play',()=>inspector.clipChange('play'),'mint',mini+'flex:0 0 65px;')
      bar.push(group([viewer.clipNext,button('clipBack','−',()=>inspector.clipChange(-.025),'',mini+'flex:0 0 28px;'),viewer.clipPlay,button('clipStep','+',()=>inspector.clipChange(.025),'',mini+'flex:0 0 28px;')]))}
     pane.children=[...pane.children,...bar];viewer.extra=bar.length*34
    }
    if(side)previewGrip=$spawnAt($s45, {press:{},text:'⋮',style:'display:none'})
   }
  }
  if(latestPick&&!focus&&latestPick.path.startsWith('mesh:'))rows.push(label('Design · '+latestPick.path.slice(5)+' · needs its live scene · no standalone 3D view',MINT,12,'flex:none;height:18px;'))
  rows.push(statusLine)
  if(n&&!s.swap&&s.confirm!=='empty'){composer(rows,narrow)}
 }
 if(viewer){if(!viewer.viewWidth)for(const row of rows)row.style='display:none';rows.push(viewer.pane);if(previewGrip)rows.push(previewGrip)}
 root.children=rows;root.scroll={};
 if(s.returnFocus){const c=controls.find(c=>c.b.hm===s.returnFocus);if(c)c.b.style+=';box-shadow:inset 0 0 0 2px #96d4ff;';else s.returnFocus=''}
 if(caret){const f=caret[2]?draftBox:changeInput;if(f&&f.text===caret[3]){f.textInput.focused=true;f.textInput.start=caret[0];f.textInput.end=caret[1]}}
 if(input&&s.refocus){input.textInput.focused=true;input.textInput.start=input.text.length;input.textInput.end=input.text.length;s.refocus=false};$run.rule=$r;
}finally{$run.rule=$r;$run.thing=$t}}
export function step(t,dt=$run.dt){const $r=$run.rule,$t=$run.thing;try{
 if(!me)return
 if(!t.library354)t.library354={hidden:s.hidden,workspace:s.workspace,purged:s.purged,save,scan,message:()=>s.note}
 $run.rule=2;if(t.hmStudioDock){
  if(s.active||expanded){expanded=false;close();draw()}
  t['mods/hotmesh/desk'].active=false;t.hmCovered=false
  t.hmBrowse=null;t.hmLogs=false;tick(false);poll(t.hmStudioLog)
  return
 }
 handleWidths()

 s.frameDt=dt;if(split.compare.dirty){s.dirty=true;split.compare.dirty=false}if(keyRig)navKey=keyRig['mods/hotmesh/keys']
 if(refreshActionLabels){refreshActionLabels=false;s.dirty=true}
 if(rebuildBrowser){s.outline=false;s.tree=true;s.purged=s.purged||new Set();shortcuts[2].text='Workshop';s.dirty=true;rebuildBrowser=false}
 s.studioJump=t.hmJump
 s.turntable=t.hmTurntable
 if(t.hmRepair&&entries.has(t.hmRepair[1])){
  const [old,path]=t.hmRepair
  if(s.tab!=='scene'&&s.selection.delete(old)){s.selection.add(path);s.dirty=true}
  if(s.workspace.delete(old)){s.workspace.add(path);save();s.dirty=true}
 }
 t.hmRuns=term.runs.length;t.hmRunning=term.runs.some(q=>!q.ended)
 tick(!!s.op)
 poll(t.hmStudioLog)
 if(term.dirty){term.dirty=false;s.dirty=true}
 if(s.active&&tabLog.press.pressed){s.updatePrompt=false;help=false;selectionSheet=false;factsPath='';nickInput=null;mapView=null;if(split.compare.open)pairBack();term.show=!term.show;term.follow=true;s.dirty=true}
 if(s.note?.startsWith('Scanning this game')&&catalog.ready){s.note='Model list refreshed';s.dirty=true}
 if(s.taskRev!==tasks.revision){issue='';term.errorsOnly=false;if(s.active&&!s.review&&!s.op){refresh();s.list=gather();if(!tasks.active){s.confirm=''}s.note=''}s.dirty=true}
 if(me.builds&&(!s.reviewAt||time.now>s.reviewAt)){s.reviewAt=time.now+(s.active?1:3);const next=proposals();if(next.length!==s.requests.length||next.some((v,i)=>v!==s.requests[i])){s.requests=next;s.dirty=true}}
 const folded=!expanded&&!s.active&&!t.hmStudioDock
 let [safeX,safeY,safeW,safeH]=canvas.safeArea;x=Math.max(safeX+6,Math.min(safeX+safeW-100,x));y=Math.max(safeY+6,Math.min(safeY+safeH-56,y))
 toggle.text=s.requests.length?String(s.requests.length):term.runs.length?(term.runs.some(o=>!o.ended)?'›_':'✓'):''
 toggle.style=folded?base+`position:absolute;left:${x}px;top:${y}px;width:48px;height:48px;border-radius:50%;background:${GOLD} url('${WIRE_SVG}') center/34px 34px no-repeat;color:white;text-shadow:0 1px 4px black;${term.runs.length?'box-shadow:0 0 0 3px #8ce5c1;font-size:18px;':''}`:'display:none'
 let [L,T,B,H]=canvas.safeArea,bw=Math.min(640,B-14),[bx,by]=anchor('bar',handle,bw,54,L+(canvas.width<650?6:(B-bw)/2),T+H-65)
 bar.style=!expanded||s.active?'display:none':`position:absolute;left:${bx}px;top:${by}px;width:${bw}px;display:flex;gap:3px;padding:8px;background:#241f1ef5;border-radius:17px;z-index:60;`
 for(let item of shortcuts)item.style=base+`background:#ffffff15;color:white;padding:0 3px;font-size:${bw<300?10:bw<355?11:13}px;`
 fold.style=base+'background:#48413d;color:white;flex:0 0 34px;font-size:20px;'
 if(folded&&toggle.press.pressed)drag=[pointer.x,pointer.y,x,y,false]
 if(drag){const dx=pointer.x-drag[0],dy=pointer.y-drag[1];if(toggle.press.held){if(Math.hypot(dx,dy)>6)drag[4]=true;if(drag[4]){x=drag[2]+dx;y=drag[3]+dy}}else{if(drag[4])storage.write('hotmesh-position',JSON.stringify([x,y])).catch(()=>{});else if(term.runs.length){open();term.show=true;expanded=false}else expanded=true;drag=null}}
 const chosen=shortcuts.findIndex(b=>b.press.pressed)

 if((expanded||s.active)&&fold.press.pressed){if(s.active)close();else expanded=false}
 else if(expanded&&!s.active&&chosen>=0){if(s.active)close();open();if(chosen===0)go('library');if(chosen===2)go('workshop');if(chosen===3)pick()}
 else if(s.active){
  refresh()
  if(me.builds&&s.lastScan===undefined&&!catalog.ready&&!tasks.active){if(!s.scanAfter)s.scanAfter=time.now+2;else if(time.now>s.scanAfter)scan()}
  if(draftBox){const typed=draftBox.text||'';if(navKey?.shift?.held&&typed.includes('\n')&&!longEdit){longEdit=true;s.dirty=true}drafts[choice]=longEdit?typed:typed.replace(/[\r\n]+/g,' ');if(!longEdit&&typed!==drafts[choice])draftBox.text=drafts[choice];ghost.style=drafts[choice]||draftBox.textInput.focused?'display:none':ghost.base}

  if(changeInput){s.textEdit=changeInput.text||'';if(s.counter)s.counter.text=(480-new TextEncoder().encode(s.textEdit).length)+' bytes left';if(choice&&(s.prompt||s.review))drafts[choice]=s.textEdit}
  if(draftBox?.textInput?.focused||changeInput?.textInput?.focused)s.refreshAt=time.now+1
  if(s.rev!==catalog.version){if(gridAnchor&&listBox&&listBox.scroll.y>100)s.keySeek=gridAnchor;if(s.lastScan!==undefined&&!s.review&&!s.prompt)s.note='Model list refreshed';s.list=gather();s.dirty=true}
  if(!s.prompt&&!s.review&&!s.op&&!s.swap&&(!s.refreshAt||time.now>s.refreshAt)){
    s.refreshAt=time.now+1;const fresh=gather()
    if(fresh.length!==s.list.length||fresh.some((r,i)=>s.list[i].space!==r.space||s.list[i].remote!==r.remote||s.list[i].id!==r.id||s.list[i].path!==r.path)){
      let changedCopies=false;if(s.tab==='scene'){const before=new Map(s.list.map(a=>[a.id,a.path])),kept=new Set(fresh.filter(a=>before.get(a.id)===a.path).map(a=>a.id));changedCopies=fresh.some(r=>before.has(r.id)&&before.get(r.id)!==r.path);for(const id of s.selection)if(!kept.has(id))s.selection.delete(id)}
      if(changedCopies)s.note='Scene changed · review updated copies';s.list=fresh;s.dirty=true
    }
  }
  for(const c of controls)if(c.b.press.pressed){s.returnFocus='';if(c.b.hm==='scrollTop'){listBox.scroll.y=0;break}if(c.b.hm==='scrollEnd'){restoreY=9999999;delay=2;break}c.fn();s.dirty=true;break}
  if(!navKey||!navKey.shift){keyRig=$spawnAt($s46, {player:me,'mods/hotmesh/keys':{}});navKey=keyRig['mods/hotmesh/keys']}
  const typing=input?.textInput?.focused||draftBox?.textInput?.focused||changeInput?.textInput?.focused||nickInput?.textInput?.focused
  if(navKey&&!typing){
   const hit=k=>navKey[k].pressed;if(hit('down')||hit('up')||hit('focus'))s.returnFocus='' 
   if(split.compare.open)split.compare.hold=navKey.hold.held
   if(hit('prevFocus')||hit('nextFocus')){
    const ids=new Set(controls.map(c=>c.b.hm)),seq=[]
    function visitBox(el){if(!el||/display:\s*none/.test(el.style||''))return;if(el.hm&&ids.has(el.hm))seq.push(el.hm);for(const ch of el.children||[])visitBox(ch)}
    visitBox(root);const index=seq.indexOf(s.returnFocus),delta=hit('nextFocus')?1:-1
    if(seq.length){s.returnFocus=seq[(index<0?(delta>0?0:seq.length-1):(index+delta+seq.length)%seq.length)];s.dirty=true}
   }else if(hit('enter')&&s.returnFocus){const c=controls.find(c=>c.b.hm===s.returnFocus);s.returnFocus='';if(c){c.fn();s.dirty=true}}
   else if(hit('esc')){s.returnFocus='';
    if(s.updatePrompt)s.updatePrompt=false
    else if(factsPath){factsPath='';nickInput=null;mapView=null}
    else if(help||selectionSheet){help=false;selectionSheet=false}
    else if(split.compare.open)pairBack()
    else if(term.show)term.show=false
    else if(s.commands)s.commands=false
    else if(tuningOpen)tuningOpen=false
    else if(s.review||s.prompt){s.review=null;s.prompt=null;s.note=''}
    else if(s.special||s.confirm||s.swap)back()
    else if(showPreview&&!inspector.flightActive()){showPreview=false;previewExpanded=false}
    else if(!viewer||!inspector.flightActive())close()
    s.dirty=true
   }else if(listBox&&s.special!=='pick'&&!showPreview){
    if(hit('focus')&&input){input.textInput.focused=true;input.textInput.start=0;input.textInput.end=input.text.length}
    if(hit('tab')&&rail&&treeKeys.length){treeMode=!treeMode;treeIndex=Math.max(0,treeKeys.findIndex(r=>r.path===dir));s.dirty=true}
    if(hit('back')&&dir){visit(dir.split('/').slice(0,-1).join('/'));s.dirty=true}
    if(navKey.prior?.pressed){prior();s.dirty=true}
    if(hit('forward')){following();s.dirty=true}
    const dy=(hit('down')?1:0)-(hit('up')?1:0)
    if(treeMode&&rail&&treeKeys.length){
     if(dy){treeIndex=Math.max(0,Math.min(treeKeys.length-1,treeIndex+dy));rail.scroll.y=Math.max(0,treeIndex*27-75);s.dirty=true}
     const e=treeKeys[treeIndex];if(e){if(hit('right')||hit('left')){if(hit('left'))branches.delete(e.path);else branches.add(e.path);s.dirty=true}
     if(hit('enter')){branches.add(e.path);visit(e.path);treeMode=false;s.dirty=true}}
    }else if(order.length){
     if(dy){cursor=Math.min(order.length-1,Math.max(0,cursor+dy));s.keySeek=keyOf(order[cursor]);if(navKey.shift.held&&anchorKey!=null)chooseCard(s.keySeek,order[cursor].path,s.tab!=='scene',true);s.dirty=true}
     if((hit('enter')||hit('check')&&!viewer)&&order[cursor]){const r=order[cursor];chooseCard(keyOf(r),r.path,s.tab!=='scene',!hit('enter'))}
    }
   }
  }
  if(s.special==='pick'&&!term.show){
    if(pointer.down&&!s.down){s.origin=[pointer.x,pointer.y];s.hit=pointer.thing}
    if(pointer.down&&pointer.thing)s.hit=pointer.thing
    if(!pointer.down&&s.down&&s.origin&&Math.hypot(pointer.x-s.origin[0],pointer.y-s.origin[1])<9){
      const front=describe(s.hit),alt=byRay(),a=front||alt;if(a&&a.path){cycleHits=[a,...cycleHits.filter(r=>r.t!==a.t)];togglePick(a);if(s.selection.has(a.id)&&s.autoJump!==false&&!a.t.at.space?.at)jump(a.path,{t:a.t,space:a.t.at.space},s.studioJump)}else s.note='No indexed visual on this surface · picks kept';s.dirty=true;s.origin=null
    }s.down=pointer.down
  }
  if(input&&!s.dirty){const q=input.text||'';if(q!==s.query){s.query=q;s.page=0;s.confirm='';s.ph.style=q?'display:none':s.phStyle;s.note='';s.changed=time.now}
    if(s.changed!==undefined&&time.now-s.changed>.26){s.refocus=!!input.textInput.focused;s.dirty=true;s.changed=undefined}}
 }
 t['mods/hotmesh/desk'].active=!!s.active||expanded
 if(s.filter==='Stars'){s.filter='All';s.dirty=true}
 if(!s.selection.size&&choice&&!s.review&&!s.prompt)clearDraft()
 if(!s.selection.size){showPreview=false;previewExpanded=false;inspectorTools=false}
 if(ghost&&draftBox)ghost.style=draftBox.text||draftBox.textInput.focused?'display:none':ghost.base
 if(s.dirty||s.w!==canvas.width||s.h!==canvas.height)draw()
 if(viewer){viewer.dt=dt;viewer.menu=!!(s.commands||s.advanced||s.confirm);viewer.typing=input?.textInput?.focused||draftBox?.textInput?.focused||changeInput?.textInput?.focused}else inspector.update(null)
 placePanel();t.hmCovered=wide()
 if(factsPath)for(const r of movement){const p=r.t.at;if(!p)r.tag.text='Removed · '+r.who;else if(Math.hypot(p.x-r.coords[0],p.y-r.coords[1],p.z-r.coords[2])>.01)r.tag.text='Moved · '+[p.x,p.y,p.z].map(v=>v.toFixed(2)).join(', ')+' m · was '+r.who}
 if(s.active)refreshLog()
 if(listBox){const sc=listBox.scroll;if(restoreY!==null){sc.y=restoreY;if(--delay<=0)restoreY=null}
 if(nextChunk)nextChunk(Math.min(sc.end,sc.y))
 const pct=sc.end?Math.round(100*sc.y/sc.end):0
 meter.text=span()<530?(s.selection.size?s.selection.size+' picked':s.tab==='scene'?(s.scope==='game'?'All scenes':s.scope==='work'?'Workspace':'Here')+' · '+results:titleFor(s.tab)+' · '+results):!s.selection.size&&!s.swap?(span()<530?'Tap models to select':results+' · Select models for actions below'):results+(s.tab==='scene'?' live':results===1?' model':' models')+(s.selection.size?' · '+s.selection.size+' picked':'')+(sc.end?'   ·   '+(pct>=100?'End':pct+'% ↓'):'')
 if(cursor>=0&&order[cursor]&&span()>=780&&!s.swap){const a=entries.get(order[cursor].path);if(a)meter.text=shortName(a)+' · '+(a.stats?a.stats.bytes.toLocaleString()+' B':metrics(a))+' · '+s.selection.size+' picked'}
 const hovered=s.navHints?.find(b=>b.hover?.on);if(hovered)meter.text=hovered.hm==='backDir'?'No earlier folder':hovered.hm==='forwardDir'?'No later folder':'Top folder'
 progress.style=`height:2px;background:#6488a8;width:${sc.end?Math.max(2,pct):0}%;`};$run.rule=$r;

}finally{$run.rule=$r;$run.thing=$t}}
import {picture,channel} from "./maps.js"
const nickKey='hotmesh-alias-v1'
$run.rule=2;storage.read(nickKey).then(v=>{if(v){const r=JSON.parse(v);if(r&&typeof r==='object'){nicks=r;s.dirty=true}}}).catch(()=>{})
function shortName(a){return nicks[a.path]||a.name.split(' · ')[0]}
function clearMap(){if(mapView?.filter)URL.revokeObjectURL(mapView.filter);mapView=null}
function filterMap(key){const view=mapView;if(!view?.url)return
 if(view.filter)URL.revokeObjectURL(view.filter);view.filter=null;view.key=key
 if(key==='all')return
 channel(view.url,key,url=>{if(mapView!==view||view.key!==key){if(url)URL.revokeObjectURL(url);return}view.filter=url;view.error=!url;s.dirty=true})
}
function openFacts(path){movement=[];factsPath=path;mapView=null;nickInput=null;s.dirty=true}
function drawFacts(rows,xx,W){const $r=$run.rule,$t=$run.thing;try{movement=[]
 const e=entries.get(factsPath),d=e?.stats,done=()=>{factsPath='';mapView=null;nickInput=null},small=W<600
 const css='height:30px;font-size:12px;flex:none;'
 const line=(n,v,c=INK)=>group([label(n,DIM,12,'width:90px;flex-shrink:0;'),label(v,c,13,flex+'white-space:normal;line-height:17px;overflow-wrap:anywhere;')],'padding:5px 7px;background:#1c2634;border-radius:5px;')
 rows.push(group([button('factsBack',mapView?'‹ Details':'‹ Files',()=>{if(mapView)clearMap();else done()},'mint',css),label(e?.tag||'Unavailable',GOLD,14,flex),xx]))
 if(!e){rows.push(label('File no longer indexed',DIM,13));return}
 if(mapView){const m=d?.maps[mapView.id];if(!m)return
  rows.push(line(m[3],m[0]+' × '+m[1]+' · '+(m[4]||'Embedded')),group([button('actual',mapView.real?'Fit':'1:1',()=>mapView.real=!mapView.real,'',css),button('mapBg',mapView.dark?'Light mat':'Dark mat',()=>mapView.dark=!mapView.dark,'',css),label('Drag to pan at 1:1',DIM,11,flex)]))
  if(!mapView.url){rows.push(label(mapView.url===null?'Reading selected map…':'No supported embedded PNG, JPEG or WebP.',DIM,12));return}
  rows.push(group(['all','rgb','r','g','b','a'].map(k=>button('channel'+k,k==='a'?'Alpha':k.toUpperCase(),()=>filterMap(k),(mapView.key||'all')===k?'on':'','height:27px;font-size:12px;padding:0 6px;'))))
  if(mapView.error)rows.push(label('Channel not readable here · original shown',GOLD,12))
  const ratio=mapView.real?1:Math.min((W-76)/m[0],(canvas.safeArea[3]-240)/m[1],1),w=Math.max(1,Math.round(m[0]*ratio)),h=Math.max(1,Math.round(m[1]*ratio))
  $run.rule=2;rows.push($spawnAt($s47, {scroll:{},style:`height:${Math.max(120,canvas.safeArea[3]-245)}px;overflow:auto;background:${mapView.dark?'#171e29':'#c1cbd0'};`,children:[$spawnAt($s48, {style:`width:${w}px;height:${h}px;background:url('${mapView.filter||mapView.url}') center/contain no-repeat;margin:auto;`})]}));return
 }
 const top=label(e.name,INK,16,flex+'white-space:normal;')
 rows.push(group([top,button('copyRef','Copy ref',()=>{navigator.clipboard.writeText(e.path).catch(()=>{})},'',css)]))
 nickInput=$spawnAt($s49, {textInput:{},text:nicks[e.path]||'',style:flex+'height:32px;background:#0e121b;color:white;padding:7px;font:13px sans-serif;border-radius:4px;'})
 rows.push(group([label('My label',DIM,12,'flex:0 0 66px;'),nickInput,button('nick','Save',()=>{const $r=$run.rule,$t=$run.thing;try{const a=nickInput.text.trim().replace(/[\r\n]+/g,' ').slice(0,80);if(a)nicks[e.path]=a;else $drop(nicks, e.path);$run.rule=2;storage.write(nickKey,JSON.stringify(nicks)).catch(()=>{});done();$run.rule=$r;}finally{$run.rule=$r;$run.thing=$t}},'mint',css)]))
 if(e.stalePic)rows.push(label('Thumbnail out of date · inspect the live model',GOLD,12))
 if(e.sourceChanged||d?.stale)rows.push(label('Source or measurements changed · refresh before comparing',GOLD,12,'white-space:normal;'))
 if(e.created)rows.push(line('Created',(e.kind||'Version')+' · '+e.created.slice(0,10)))
 if(e.raw){const parent=e.parentAvailable===false?null:entries.get(e.raw);rows.push(group([label('From: '+(parent?shortName(parent)+' · '+parent.tag:'Missing source'),GOLD,13,flex+'white-space:normal;'),...(parent?[button('parent','Parent',()=>openFacts(e.raw),'',css)]:[])]));if(parent&&valid(e.raw))rows.push(button('factsCompare','Compare with parent',()=>{done();compareSelected(e.raw,e.path)},'mint'))}
 if(e.tuning?.startsWith('tune')){const v=+e.tuning.slice(4)||0;rows.push(line('Tuning',recap(v)),button('useTune','Use settings for next remesh',()=>{done();tune=v;s.budget=e.budget||9000;choice='remesh';drafts.remesh=''},'mint',css))}
 if(d){
  rows.push(line('Stored file',d.bytes.toLocaleString()+' B   ·   '+d.tris.toLocaleString()+' triangles',MINT))
  if(d.joints!=null)rows.push(line('Contents',d.materials+(d.materials===1?' material · ':' materials · ')+d.joints+' joints · '+d.animations+' clips'+(d.morphs?' · '+d.morphs+' morphs':'')+(d.alpha?' · alpha':'')))
  if(d.textureBytes!=null)rows.push(line('Embedded',sizeText(d.textureBytes)+' / '+sizeText(d.bytes)+' = '+percent(d.textureBytes,d.bytes)),line('Other bytes',sizeText(d.remainder)+' · geometry, rig, metadata and padding'))
  if(d.external)rows.push(line('External',d.external+' references · not included in stored bytes',GOLD))
  rows.push(line('Est. RGBA8',d.rgba8==null?'Unavailable':sizeText(d.rgba8)+' decoded · no mips. Not measured GPU memory or download size.'))
  for(const note of d.warnings||[])rows.push(line('Check',note,GOLD))
  d.maps.forEach((m,i)=>{
   if(!m){rows.push(line('Map '+(i+1),'External or unreadable'));return}
   rows.push(group([label(m[3]+'   '+m[0]+'×'+m[1]+'   ·   '+sizeText(m[2])+'   ·   '+percent(m[2],d.bytes),MINT,13,flex+'white-space:normal;'),button('map'+i,'View',()=>{const view={id:i,url:null,real:false,dark:true};mapView=view;picture(e.path,i,url=>{if(view===mapView){view.url=url;s.dirty=true}})},'',css)]))
   if(m[4])rows.push(label(m[4],DIM,12,'white-space:normal;'))
  })
 }else rows.push(line('Stored',metrics(e)))
 const distance=a=>a.remote||a.parent?Infinity:Math.hypot(a.t.at.x-mainCamera.at.x,a.t.at.y-mainCamera.at.y,a.t.at.z-mainCamera.at.z);$run.rule=2;const copies=collect(true).filter(r=>r.path===e.path).sort((a,b)=>distance(a)-distance(b))
 rows.push(label(copies.length+(copies.length===1?' live copy · ':' live copies · ')+copies.filter(r=>!r.remote).length+' here · '+copies.filter(r=>r.remote).length+' elsewhere',GOLD,13))
 for(const a of copies.slice(0,40)){const p=a.t.at,coord=[p.x,p.y,p.z].map(v=>v.toFixed(2)).join(', ')
  const who=spaceName(a.space)+' · #'+a.id+' · '+a.key+' · '+(a.parent?'local ':'')+coord+' m'+(a.readonly?a.remote?' · remote, read only':' · source controlled':a.privateView||a.key.endsWith('/personal')?' · private':' · shared')
  const tag=label(who,INK,12,flex+'white-space:normal;overflow-wrap:anywhere;');movement.push({t:a.t,tag,who,coords:[p.x,p.y,p.z]})
  rows.push(group([tag,...(!a.remote&&!a.parent?[button('goCopy'+a.id,'Jump',()=>{const $r=$run.rule,$t=$run.thing;try{done();$run.rule=2;s.note=jump(a.path,a,s.studioJump);$run.rule=$r;}finally{$run.rule=$r;$run.thing=$t}},'',css)]:[])]))}
 const refs=e.sources||e.props?.map(k=>k+'.js')||[];$run.rule=$r;
 rows.push(label(refs.length?'Source locations':'No indexed source path · session or generated file',GOLD,13))
 for(const file of refs)rows.push(button('src:'+file,'',()=>{done();reveal(e,file)},'',css,[label(file,INK,12,flex+'text-align:left;'),label('Reveal ›',MINT,12)]))
}finally{$run.rule=$r;$run.thing=$t}};$run.rule=3;

;$run.rule=2;$module("mods/hotmesh/desk.js",$m,{"step":"each","game":true});
