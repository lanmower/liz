import{canvas}from"../../spawn/device/device.mjs";import{drop as $drop,havingAt as $havingAt,module as $module}from"../../spawn/core/world.mjs";import{run as $run,site as $site}from"../../spawn/core/run.mjs";import*as $m from"./studio352.js";$run.rule=3;const $s0=$site("studio352.js",8,0);import {projectFiles,drawSource} from "./source355.js"
import {renderPreview,previewStep} from "./preview354.js"
import * as find from "./mods/hotmesh/discovery.js"
import * as copies from "./mods/hotmesh/scene.js"
import {tasks,looks,plan,optimize,startJob,detach} from "./mods/hotmesh/workflow.js"
import {term} from "./mods/hotmesh/terminal.js"
import {sizeText} from "./mods/hotmesh/catalog.js"
function librarian(){return [...$havingAt($s0, 'mods/hotmesh/desk')][0]?.library354}
const tuners=[['Geometry','Auto','Keep','Rebuild'],['Texture cap','1k','2k','4k'],['Bits · XYZ / UV / N','14/12/8','16/14/12','16/16/16'],['Normal cutoff','8°','4°','Keep'],['Flat maps','5%','2%','Keep'],['UV margins','Keep','Trim'],['Atlas shape','Organic','Hard'],['Sharp angle','35°','20°','55°'],['Area tolerance','8%','3%','15%'],['RGB rounding','±2','Exact','±4']]
export function assetTick354(t,active,dt){
 const n=t.work352?.nav353,inside=active&&t.work352?.tab===2
 if(inside&&n?.tool==='preview'&&t.mouse351&&!t.mouse351.down)t.mouse351.wheel=0
 previewStep(inside&&n?.tool==='preview',dt)
 if(n?.placing&&(!inside||n.tool!=='place')){copies.cancelPlace();n.placing=false}
 if(n&&!inside){n.write='';if(n.tool==='place')n.tool=''}
 return active&&(n?.mode===2||inside)?[catalog.version,tasks.revision,term.runs.length,!!librarian()].join(':'):''
}
function inventory(u){const $r=$run.rule,$t=$run.thing;try{
 let n=u.nav353??={mode:0,dir:'',pages:{},file:'',filter:0}
 if(!n.sort)Object.assign(n,{facets:find.blank(),sort:'name',rev:false,q:'',usage:0,shelf:0,picks:[],tool:n.tool||'',budget:9000,tune:0,look:0,brief:'',write:'',facing:0})
 refresh();$run.rule=2;let lib=librarian(),live=copies.collect(),counts=new Map(),query=find.query(n.q)
 for(let r of live)counts.set(r.path,(counts.get(r.path)||0)+1)
 let all=Array.from(entries.values()).filter(e=>!lib?.purged.has(e.path)&&(n.shelf===2?lib?.hidden.has(e.path):!lib?.hidden.has(e.path)&&(!n.shelf||lib?.workspace.has(e.path))))
 let rows=all.filter(e=>{const $r=$run.rule,$t=$run.thing;try{$run.rule=2;return (!n.filter||(n.filter===1?e.procedural:!e.procedural))&&(!n.usage||(n.usage===1)===counts.has(e.path))&&query([e.name,e.tag,e.path,...e.sources||[]].join(' '))&&find.eligible(e,n.facets);}finally{$run.rule=$r;$run.thing=$t}}).sort((a,b)=>{const $r=$run.rule,$t=$run.thing;try{$run.rule=2;return find.sortBy(a,b,n.sort,n.rev,counts);}finally{$run.rule=$r;$run.thing=$t}})
 return {lib,live,counts,n,rows}
}finally{$run.rule=$r;$run.thing=$t}}
import {recipe352,paint352} from "./recipe352.js"
import {entries,catalog,refresh,metrics} from "./mods/hotmesh/catalog.js"
import {studio352,status352} from "./atelier.js"
const mint='#70ddc7',muted='#9daabb',paper='#e1e8ef',surface='#191e25',line='#303841',blue='#94bfff'
const shape=['M3 6 10 2 17 6 10 10ZM3 6V14L10 18 17 14V6M10 10V18','M3 17V4H17V17H13V8H7V17Z','M3 8 10 2 17 8ZM5 8V17H15V8M10 11V14','M2 17V13H6V9H10V5H14V2H18V17Z','M10 2 4 10H7L3 15H17L13 10H16ZM10 15V18','M2 8 6 3H14L18 8 10 18ZM2 8H18M6 3 10 8 14 3','M5 3V17M5 3H16L12 7 16 11H5','M1 16 4 6 7 16 10 6 13 16 16 6 19 16Z','M18 10A8 8 0 1 1 2 10 8 8 0 1 1 18 10ZM6 9Q6 6 9 6','M3 5Q10 0 17 5V15Q10 20 3 15ZM3 5Q10 10 17 5']
function icon(path,c,x=8,size=16){return `background-image:url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" stroke="${c}" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.55"><path d="${path}"/></svg>`)}");background-position:${x}px center;background-repeat:no-repeat;background-size:${size}px;padding-left:${x+size+7}px;`}
const sub='font-size:11px;letter-spacing:1px;font-weight:650;color:'+muted+';',left='justify-content:flex-start;padding-left:10px;',mono='font:500 12px ui-monospace,monospace;font-variant-numeric:tabular-nums;',field='background:#10151b;border:1px solid #323c47;border-radius:5px;',primary=`color:#082620;background:${mint};border-radius:5px;font-weight:700;`
const cap=(x,l,h)=>Math.min(h,Math.max(l,x)),round=x=>Math.round(x*1000)/1000
export function studioPaint352(o){const $r=$run.rule,$t=$run.thing;try{
 let {button,list,p,doc,sel,names,root:r,go,select,edit,tab,mode,shade,undo,redo,run,focus,open,shadeOn,fram,fit,solo,can,partSync,num,copy,snap,grid,fmt,add,tree352}=o
 let [l,t,w,h]=canvas.safeArea,desk=w>900&&h>540,land=h<=540,side=desk?346:land?Math.min(350,Math.floor(w*.47)):Math.min(w-62,440),sx=desk?l+w-side-67:land?l+w-side-59:l+5,sy=desk?t+53:land?t+4:t+h-Math.min(h-152,464)-5,height=desk?h-53:land?h-8:t+h-sy-5
 let u=r.work352??= {tab:0,group:0,part:0,view:0,prop:0,scope:0,kind:0,device:0,goal:0,job:0,hold:0,style:0,detail:1,source:0,category:0,page:0,inspect:0,filter:0,axis:0,pageRaw:0}
 if(u.last!==p?.id){u.last=p?.id;$run.rule=2;u.part=u.view=u.pageRaw=0;u.confirm='';u.collapse=false;u.treePage=null;$run.rule=$r;}
 let name=v=>v?.label||names[v?.k]||'No selection',id=v=>String(list.indexOf(v)+1).padStart(3,'0')
 function box(txt,x,y,W,H,fn,css=''){
  let b=button(txt,x,y,Math.max(W,1),fn,false,Math.max(1,H));b.studio352=true;b.style=`position:absolute;box-sizing:border-box;left:${x}px;top:${y}px;width:${W}px;height:${H}px;display:flex;align-items:center;justify-content:center;white-space:pre;overflow:hidden;color:${paper};font:550 13px system-ui;background:transparent;border:0;border-radius:4px;${css}${fn?'cursor:pointer;&:hover{background-color:#334451;color:#fff;box-shadow:inset 0 0 0 1px #8ccbd34d}&:active{background-color:#295c59}':'pointer-events:none;'}`;return b
 }
 const rail=(x,y,W,H)=>box('',x,y,W,H,null,`background:${surface};border-radius:0;border:1px solid ${line};`),tag=(a,x,y,W,H,C='')=>box(a,x,y,W,H,null,sub+left+C)
 let dockPanel352=desk&&o.panel,view=dockPanel352?0:u.tab,accent=[mint,'#bca8ff','#ffc689',blue,mint,mint][view]||mint,treeW=desk?216:side,phoneTree=!desk&&view===5
 function tree(x,y,W,H){const $r=$run.rule,$t=$run.thing;try{
  
  let nav=u.nav353??={mode:0,dir:'',pages:{},file:'',filter:0}
  let mode=nav.mode,dx=(W-12)/3
  ;['Scene','Files','Assets'].forEach((txt,i)=>box(txt,x+6+i*dx,y+3,dx,34,()=>{const $r=$run.rule,$t=$run.thing;try{nav.mode=i;nav.tool=nav.write='';if(!i&&[2,6,7].includes(u.tab)){$run.rule=2;go(desk?0:5);;$run.rule=$r;}$run.rule=2;if(i===2&&desk)go(2);if(i===1&&desk&&u.tab===2)go(nav.file?6:0);$run.rule=$r;}finally{$run.rule=$r;$run.thing=$t}},`border-radius:0;font-size:12px;color:${mode===i?mint:muted};border-bottom:${mode===i?'2px solid '+mint:'1px solid '+line};`))
  H-=40;y+=40
  if(mode===2){
   $run.rule=2;let {lib,n,counts,rows}=inventory(u),tab=['All','Designs','Models'],Y=y+H-38
   tab.forEach((s,i)=>{const $r=$run.rule,$t=$run.thing;try{$run.rule=2;return box(s,x+6+i*dx,y+3,dx-2,33,()=>{const $r=$run.rule,$t=$run.thing;try{$run.rule=2;n.filter=i;n.page=0;n.tool='';if(desk)go(2);$run.rule=$r;}finally{$run.rule=$r;$run.thing=$t}},field+'font-size:11px;color:'+(i===n.filter?mint:muted)+';');}finally{$run.rule=$r;$run.thing=$t}})
   box((n.shelf?['','Workspace','Bin'][n.shelf]:'Filter')+(n.q?' · '+n.q.slice(0,9):'')+'   ▾',x+6,y+42,W-85,30,()=>{n.tool='filter';go(2)},left+field+'font-size:12px;color:'+mint+';')
   box(`${rows.length} found`,x+W-80,y+42,76,30,null,'font-size:11px;color:'+muted+';')
   let rh=desk?46:43,N=Math.max(1,Math.floor((H-165)/rh)),last=Math.max(0,Math.ceil(rows.length/N)-1),page=cap(n.page||0,0,last)
   let chosen=rows.find(v=>v.path===u.path)||rows[0]
   function pick(e,range=false){const $r=$run.rule,$t=$run.thing;try{let at=rows.indexOf(e),start=rows.findIndex(v=>v.path===n.anchor);if(range&&start>=0){for(let r of rows.slice(Math.min(start,at),Math.max(start,at)+1))if(n.picks.length<16&&!n.picks.includes(r.path))n.picks.push(r.path)}else if(n.picks.includes(e.path))n.picks=n.picks.filter(p=>p!==e.path);else if(n.picks.length<16)n.picks.push(e.path);n.anchor=e.path;n.tool='batch';n.write='';$run.rule=2;if(desk)go(2);$run.rule=$r;}finally{$run.rule=$r;$run.thing=$t}}
   rows.slice(page*N,page*N+N).forEach((e,j)=>{const $r=$run.rule,$t=$run.thing;try{
    let a=y+78+j*rh,picked=n.picks.includes(e.path),on=e===chosen,count=counts.get(e.path)||0,d=e.stats
    let detail=e.procedural?'Design':e.raw?e.tag:'Model';detail+=count?'   ·   '+count+' live':d?'   ·   '+sizeText(d.bytes):''
    $run.rule=2;box(e.name.slice(0,20)+'\n'+detail.slice(0,25),x+6,a,W-46,rh-2,()=>{const $r=$run.rule,$t=$run.thing;try{$run.rule=2;if(r.input351?.ctrl.held||r.input351?.panKey.held){pick(e,r.input351.panKey.held);return}n.anchor=e.path;n.tool='';u.path=e.path;n.write='';go(2);$run.rule=$r;}finally{$run.rule=$r;$run.thing=$t}},left+`font-size:12px;line-height:1.42;color:${on?mint:paper};background:${on?'#224041':'transparent'};border-bottom:1px solid ${line};`+icon(shape[e.procedural?0:8],e.procedural?'#ffcc87':blue))
    box(picked?'☑':'☐',x+W-40,a,36,rh-2,()=>{const $r=$run.rule,$t=$run.thing;try{$run.rule=2;return pick(e,!!r.input351?.panKey.held);}finally{$run.rule=$r;$run.thing=$t}},'font-size:19px;color:'+(picked?mint:muted)+';');$run.rule=$r;
   }finally{$run.rule=$r;$run.thing=$t}})
   if(!rows.length)tag('NO MATCHES',x+5,y+82,W-10,28)
   box(n.picks.length?'Selection   ·   '+n.picks.length:'Library tools',x+6,Y-43,W-89,36,()=>{n.tool=n.picks.length?'batch':'filter';go(2)},field+'font-size:12px;')
   box(tasks.active?'● Jobs':'Jobs',x+W-80,Y-43,74,36,()=>{n.tool='jobs';go(2)},field+'font-size:12px;color:'+mint+';')
   box('‹',x+6,Y,40,33,page?()=>{const $r=$run.rule,$t=$run.thing;try{$run.rule=2;return n.page=page-1;}finally{$run.rule=$r;$run.thing=$t}}:null,field);box(`${page+1} / ${last+1}`,x+48,Y,W-96,33,null,'color:'+muted+';font-size:12px;');box('›',x+W-46,Y,40,33,page<last?()=>{const $r=$run.rule,$t=$run.thing;try{$run.rule=2;return n.page=page+1;}finally{$run.rule=$r;$run.thing=$t}}:null,field);return
  }
  if(mode===1){refresh();let all=Array.from(entries.values()),rows=[],folder=nav.dir,prefix=folder?folder+'/':'',dirs=new Set()
   for(let path of projectFiles(r,catalog.files,folder)){if(!path.startsWith(prefix))continue;let text=path.slice(prefix.length),first=text.split('/')[0];if(text.includes('/'))dirs.add(first);else rows.push({txt:text,path})}
    rows=[...[...dirs].sort().map(dir=>({txt:dir,dir:prefix+dir})),...rows]
   let key='dir:'+folder,rh=desk?31:37,n=Math.max(2,Math.floor((H-133)/rh)),last=Math.max(0,Math.ceil(rows.length/n)-1),page=cap(nav.pages[key]||0,0,last),Y=y+H-38
   box(folder?'‹  '+folder.slice(-21):'Project files   /   '+rows.length,x+5,y+3,W-48,33,folder?()=>nav.dir=folder.split('/').slice(0,-1).join('/'):null,left+'color:'+mint+';');box('⌂',x+W-43,y+3,38,33,()=>nav.dir='',field)
   $run.rule=2;rows.slice(page*n,page*n+n).forEach(({txt,path,dir},i)=>{const $r=$run.rule,$t=$run.thing;try{
    let Y=y+44+rh*i,selected=path&&nav.file===path
    let buf=r.source355?.buffers.get(path);$run.rule=2;box((buf&&buf.value!==buf.base?'● ':'')+(txt.length>22?txt.slice(0,14)+'…'+txt.slice(-7):txt),x+6,Y,W-12,rh-1,()=>{
     if(dir){nav.dir=dir;return}
     nav.file=path;nav.related=all.filter(e=>e.sources?.includes(path)||e.props?.some(k=>k+'.js'===path)||e.path==='mesh:'+path.replace(/\.js$/,'')).map(e=>e.path);go(6)
    },left+`font-size:12px;background:${selected?'#244041':'transparent'};color:${selected?mint:paper};`+icon(dir?'M2 4H8L10 6H18V16H2Z':'M4 2H11L16 7V18H4ZM11 2V7H16M7 11H13M7 14H12',dir?'#eebd74':muted));$run.rule=$r;
   }finally{$run.rule=$r;$run.thing=$t}});$run.rule=$r;
   if(!rows.length)tag('No indexed items',x,y+53,W,31)
   box(nav.file?nav.file.split('/').pop().slice(0,16)+'   ›':'Library tools',x+6,Y-42,W-12,36,()=>{if(nav.file)go(6);else{nav.mode=2;nav.tool='filter';go(2)}},field+'font-size:12px;')
   $run.rule=2;box('‹',x+6,Y,40,33,page?()=>nav.pages[key]=page-1:null,field);box(`${page+1} / ${last+1}`,x+48,Y,W-96,33,null,'color:'+muted+';font-size:12px;');box('›',x+W-46,Y,40,33,page<last?()=>nav.pages[key]=page+1:null,field);return
  }

  let flexible=H>495,rh=flexible?29:36,n=Math.max(3,Math.floor((H-92)/rh)),items=[],seen=new Set(),fold=u.fold??={},kids=new Map()
  for(let v of list){if(!kids.has(v.parent))kids.set(v.parent,[]);kids.get(v.parent).push(v)}
  function branch(v,level=0){if(seen.has(v))return;seen.add(v);let child=kids.get(v.id)||[],expanded=v===p&&!u.collapse
   items.push({v,level,expanded,child});if(expanded){for(let a of [v.points?'Mesh data':'Assembly','Material','Relationships','Rules'])if(v.k!==6||!['Material'].includes(a))items.push({a,level:level+1,v,child})}
   for(let c of child)branch(c,level+1)
  }
  for(let v of list)if(!v.parent||!list.some(q=>q.id===v.parent))branch(v);for(let v of list)branch(v)
  let index=items.findIndex(e=>e.v===p),last=Math.max(0,items.length-n),start=cap(u.treePage??Math.max(0,index-2),0,last)
  box('SCENE   /   '+list.length+'   ▾',x+3,y+2,W-79,38,()=>open('Scene'),sub+left)
  r.addBtn=box('＋ Add',x+W-70,y+5,62,30,add,`color:${mint};background:#233933;`)
  r.treeB=[]
  items.slice(start,start+n).forEach(({v,a,level,expanded,child},i)=>{
   let Y=y+44+i*rh,indent=Math.min(level,3)*13,X=x+indent+6,span=W-indent-12,chosen=p===v
   if(a){let num=a==='Rules'?(doc.rules||[]).filter(q=>q.from===v.id||q.to===v.id).length:a==='Assembly'?recipe352(v.k,v.steps).length:a==='Relationships'?child.length+(v.parent?1:0):''
    box('└   '+a+(num!==''?'   '+num:'')+'     ›',X,Y,span,rh-1,()=>{if(a==='Assembly')go(4);else if(a==='Mesh data')open('Mesh');else if(a==='Material')open('Material');else if(a==='Relationships')open('Links');else open('Rules')},left+'font-size:12px;color:'+(a==='Assembly'?mint:muted)+';border-left:1px solid #3c4c57;border-radius:0;');return}
   let fg=chosen?mint:v.hidden?'#72818f':paper
   function choose(){const $r=$run.rule,$t=$run.thing;try{if(chosen){u.collapse=!u.collapse;u.treePage=null}else{select(list.indexOf(v));u.collapse=false}$run.rule=2;if(phoneTree)go(5);$run.rule=$r;}finally{$run.rule=$r;$run.thing=$t}}
   let color=paint352[v.c]||mint
   let b=box(name(v).slice(0,level?10:14)+'  '+id(v)+(v.locked?'  •':v.hidden?'  ○':''),X,Y,span,rh-1,choose,left+`color:${fg};background:${chosen?'#233f3d':'transparent'};font-weight:${chosen?700:500};font-size:12px;`+icon(shape[v.k],color,26,16));r.treeB.push(b)
   box(expanded?'⌄':'›',X,Y,23,rh-1,null,'color:'+fg+';font-size:18px;')
  })
  let Y=y+H-42
  box('‹',x+6,Y,36,33,start?()=>u.treePage=Math.max(0,start-n+1):null,'font-size:20px;color:'+(start?paper:'#535c68')+';')
  r.sceneBtn=box(p?'Clear selection':'All objects',x+42,Y,W-84,33,p?o.clear:()=>open('Scene'),field+'font-size:12px;')
  box('›',x+W-42,Y,36,33,start<last?()=>u.treePage=start+n-1:null,'font-size:20px;color:'+(start<last?paper:'#535c68')+';')
 }finally{$run.rule=$r;$run.thing=$t}}
 if(view===6)o.related=()=>go(7)
 $run.rule=2;if(desk){
  rail(l,t,w,53);rail(l,t+52,treeW,h-52);rail(sx-8,t+52,side+75,h-52)
  let narrow=w<1110
  box(r.edition.title353?(r.edition.title353.length>8?r.edition.title353.slice(0,7)+'…':r.edition.title353):'FOLIO',l+6,t+7,103,38,()=>open('Project'),left+'font:700 13px system-ui;letter-spacing:.25px;'+icon('M2 3H18L13 8H7V16L2 19ZM9 11H14L9 16Z',mint,5,23))
  box('3D  ▾',l+112,t+9,62,34,()=>open('Format'),field)
  r.undo=box('Undo',l+188,t+8,66,36,undo,left+icon('M2 7H12Q18 7 18 12Q18 17 12 17H7M7 2L2 7L7 12',muted,6,14))
  r.redo32=box('Redo',l+258,t+8,66,36,redo,left+icon('M18 7H8Q2 7 2 12Q2 17 8 17H13M13 2L18 7L13 12',muted,6,14))
  let fw=Math.min(275,w-742)
  box(o.panel==='Commands121'?'⌕    '+(o.query||'Type to search')+'  │':narrow?'/   Search':'/    Find a tool or object',l+341,t+9,fw,34,()=>open('Search'),field+left+(o.panel==='Commands121'?'color:'+mint+';border-color:'+mint+';':'color:'+muted+';'))
  if(!narrow)box('`    Keys',l+348+fw,t+9,76,34,()=>r.tipsToggle350=true,'color:'+muted+';')
  r.worldBtn=box('World',l+w-381,t+9,65,34,()=>open('World'))
  r.projectBtn=box('Project',l+w-315,t+9,70,34,()=>open('Project'))
  r.hideDeskB=box('Hide tools',l+w-244,t+9,86,34,()=>open('Hide'))
  r.run=box('▶  Test',l+w-153,t+9,82,34,run,primary)
  tree(l,t+53,treeW,h-53)
  if(view===6){drawSource(o,box,l+treeW,t+53,w-treeW-65,h-53,()=>go(0));return}
  let x=l+treeW+12,Y=t+65
  r.shadeBtn=box(shadeOn?'Shaded':'Solid',x,Y,84,32,shade,field+left+icon(shape[8],mint,6,15))
  r.viewTools=box('Views  ▾',x+88,Y,78,32,()=>open('Views'),field)
  box('Fit',x+170,Y,52,32,fit,field)
  if(sx-x>305)box(solo?'Show all':'Isolate',x+226,Y,74,32,()=>open('Solo'),field)
  if(sx-x>385)box('Focus',x+304,Y,64,32,focus,field)
  let W=sx-l-treeW-8
  box(W>480?'WASD   Move   /   Shift + drag   Pan   /   Wheel   Zoom   /   F   Focus':'WASD   Move    /    F   Focus',l+treeW,t+h-29,W,29,null,'background:#13181ee8;border-radius:0;color:#b6c5d2;font-size:11px;')
 }else{
  if(view===6){drawSource(o,box,l,t,w-52,h,()=>go(5));return}
  rail(sx,sy,side,height);box('×',sx+side-42,sy+2,40,38,()=>go(0),'font-size:22px;color:'+muted+';')
 }
 let x=sx+9,W=side-18,top=sy+5
 let labels=desk?['Inspect','Beautify','Assets','Build']:['Tree','Beautify','Assets','Build'],D=(W-(desk?0:30))/4
 labels.forEach((v,i)=>{const $r=$run.rule,$t=$run.thing;try{let j=i|| (desk?0:5),on=view===j||!i&&view===4;$run.rule=2;box(v,x+i*D,top,D,39,()=>{const $r=$run.rule,$t=$run.thing;try{let n=u.nav353??={mode:0,dir:'',pages:{},file:'',filter:0};n.write=n.tool='';$run.rule=2;if(j===2){n.mode=2;if(!desk)j=5}else if(j===0||j===5)n.mode=0;go(j);$run.rule=$r;}finally{$run.rule=$r;$run.thing=$t}},`border-radius:0;font-size:${D<75?11:13}px;color:${on?accent:muted};font-weight:${on?720:530};border-bottom:${on?'2px solid '+accent:'1px solid '+line};`);$run.rule=$r;}finally{$run.rule=$r;$run.thing=$t}})
 if(dockPanel352){
   let txt=({Name353:'Project name',Commands121:'Find',Find:'Find objects',Channels:['Relationships','Geometry','Material'][r.tab351||0],Graph101:'Node editor',Adjust:'Properties',Scene:'All objects',Number:'Enter value',Format:'Workspace',Build31:'Build tools',Game50:'Game rules',Finish:'Finish',Tree55:'Parent',Lens140:'Lens and lighting'})[o.panel]||o.panel.replace(/\d+$/,'').replace(/([a-z])([A-Z])/g,'$1 $2')
   r.inspectorB=box('‹    '+name(p).slice(0,16)+'     /     '+txt,x,sy+48,W,36,o.back,left+'color:#c1d3dc;font-size:13px;border-bottom:1px solid #303841;border-radius:0;')
   return
 }
 if(phoneTree){tree(sx+3,top+42,side-6,height-50);return}
 let start=top+47,H=height-56,scale=Math.min(1.18,H/430),fy=y=>start+Math.round(y*scale)
 function cell(s,y,f=null,css='',a=0,d=W,b=34){const $r=$run.rule,$t=$run.thing;try{$run.rule=2;return box(s,x+a,fy(y),d,Math.round(b*scale)-2,f,css)}finally{$run.rule=$r;$run.thing=$t}}
 function head(s,y=0,more,fn){const $r=$run.rule,$t=$run.thing;try{$run.rule=2;let b=cell(s,y,null,left+'font-size:16px;font-weight:700;',0,W-(more?77:0),35);;$run.rule=$r;if(more){$run.rule=2;cell(more,y,fn,'color:'+accent+';font-size:12px;',W-78,78,35);;$run.rule=$r;}return b}finally{$run.rule=$r;$run.thing=$t}}
 function note(s,y){const $r=$run.rule,$t=$run.thing;try{$run.rule=2;return cell(s,y,null,left+`font-size:${s.length>39?10:11}px;color:${muted};`,0,W,25)}finally{$run.rule=$r;$run.thing=$t}}
 function options(arr,y,which,fn,h=36){const $r=$run.rule,$t=$run.thing;try{let d=(W+3)/arr.length;$run.rule=2;return arr.map((a,i)=>{const $r=$run.rule,$t=$run.thing;try{$run.rule=2;return cell(a,y,()=>{fn(i);u.confirm='';u.msg=''},field+`font-size:${d<73?11:12}px;${which===i?'background:#293b46;color:'+accent+';border-color:'+accent+'80;':''}`,d*i,d-3,h);}finally{$run.rule=$r;$run.thing=$t}})}finally{$run.rule=$r;$run.thing=$t}}
 function caption(s,y){const $r=$run.rule,$t=$run.thing;try{$run.rule=2;cell(s,y,null,sub+left,0,W,25);$run.rule=$r;}finally{$run.rule=$r;$run.thing=$t}}
 function link(s,y,fn,subtitle=''){const $r=$run.rule,$t=$run.thing;try{$run.rule=2;return cell(s+(subtitle?'     '+subtitle:'')+'     ›',y,fn,left+'border-bottom:1px solid '+line+';border-radius:0;font-size:13px;',0,W,40)}finally{$run.rule=$r;$run.thing=$t}}
 function send(route,brief,y,label){const $r=$run.rule,$t=$run.thing;try{let key=JSON.stringify([route,p?.id,brief]);let yes=u.confirm===key
  $run.rule=2;cell(yes?'Confirm  ·  '+label:label,y,()=>{const $r=$run.rule,$t=$run.thing;try{if(!yes){u.confirm=key;u.msg='';return}u.confirm='';$run.rule=2;u.msg=studio352(route,brief);$run.rule=$r;}finally{$run.rule=$r;$run.thing=$t}},yes?'background:#fcd899;color:#201702;':primary,0,yes?W-66:W,39)
  if(yes)cell('Cancel',y,()=>u.confirm='',field,W-62,62,39);$run.rule=$r;
 }finally{$run.rule=$r;$run.thing=$t}}
 function step(name,val,y,fn,reset,frac=0){const $r=$run.rule,$t=$run.thing;try{let cut=W-148
  $run.rule=2;cell(name,y,null,left+'color:#c9d5de;font-size:11px;',0,cut,39)
  cell('−',y,()=>fn(-1),field+'font-size:17px;',cut,36,39);cell(String(val),y,reset,field+mono+'color:'+accent+';border-bottom:2px solid transparent;background:linear-gradient(to right,#416074 '+Math.round(100*frac)+'%,transparent 0) bottom / 100% 3px no-repeat,#0f151c;',cut+39,70,39);cell('+',y,()=>fn(1),field+'font-size:16px;',W-36,36,39);$run.rule=$r;
 }finally{$run.rule=$r;$run.thing=$t}}
 let title=name(p).slice(0,17)+'   '+(p?id(p):''),reason=!p?'Select an object':p.locked?'Unlock to edit':p.hidden?'Hidden in scene':''
 if(!view){
  if(!p){head('No selection');note('Select a piece here or in the viewport.',48);link('All objects',95,()=>open('Scene'));link('Add object',140,add);link('Find a tool',185,()=>open('Search'));return}
  r.inspectorB=head(title,0,'Focus',focus);if(reason){note(reason,47);link('Visibility and locks',90,()=>open('Scene'));if(p?.locked)link('Unlock',135,()=>edit(()=>p.locked=false));return}
  r.dragTools=options(['Move','Scale','Rotate'],42,tab,mode,35)
  let fieldBtn=(i,y,j,n)=>{const $r=$run.rule,$t=$run.thing;try{let d=(W+4)/n;$run.rule=2;return cell(['X','Y','Z','Width','Height','Depth','Y'][i]+'   '+fmt(i)+(i===6?'°':''),y,()=>num(i),field+mono+`border-left:2px solid ${['#e68c96',mint,blue][i%3]};font-size:${d<102?11:12}px;`,j*d,d-4,34)}finally{$run.rule=$r;$run.thing=$t}}
  caption('POSITION    /    m',83);r.numberBtn=[0,1,2].map(i=>fieldBtn(i,110,i,3))[0]
  caption('DIMENSIONS    /    m',147);r.sizeBtn=[3,4,5].map(i=>fieldBtn(i,174,i-3,3))[0]
  fieldBtn(6,216,0,2);r.snapB=cell('Snap   '+snap+' m',216,grid,field+mono,W/2+2,W/2-2,34)
  r.meshBtn=link(p.points?'Mesh data':'Assembly',260,()=>p.points?open('Mesh'):go(4),p.points?p.points.length/3+' vertices':recipe352(p.k,p.steps).length+' parts')
  r.rulesBtn=link('Rules',302,()=>open('Rules'),(doc.rules||[]).filter(a=>a.from===p.id||a.to===p.id).length+' linked')
  let buttons=options(['Properties',p.k===6?'Game':'Material','Actions'],348,-1,i=>open(['Adjust',p.k===6?'Game50':'Material','Actions'][i]))
  r.adjust29=buttons[0];let footer=options([p.k===6?'Build tools':'Duplicate','Scene graph','Mesh'],390,-1,i=>{if(!i&&p.k!==6)copy();else open([p.k===6?'Build31':'Adjust','Links',p.k===6?'Build31':'Mesh'][i])});r.copy=footer[0];return
 }
 if(view===7){let n=u.nav353;head('Linked models',0,'‹ File',()=>go(6));note(n.file.slice(-34),43);(n.related||[]).slice(0,8).forEach((k,i)=>{const $r=$run.rule,$t=$run.thing;try{let e=entries.get(k);if(e){$run.rule=2;link(e.name.slice(0,27),82+i*41,()=>{const $r=$run.rule,$t=$run.thing;try{$run.rule=2;u.path=k;n.mode=2;n.tool='';n.q='';n.shelf=n.filter=n.usage=0;n.facets=find.blank();;$run.rule=$r;go(2)}finally{$run.rule=$r;$run.thing=$t}});$run.rule=$r;}}finally{$run.rule=$r;$run.thing=$t}});return}
 if(view===1){
  let sections=['Light','Sky','Film','Surface'],g=u.group,fields=beauty352[g],obj=g===3?p:doc
  head(g===3?title:'Scene look',0,'Shaded',()=>{if(!shadeOn)shade()});options(sections,40,g,i=>u.group=i)
  if(g===3&&!can){note(reason||'Select a mesh to edit its surface.',99);link('Choose object',149,()=>open('Scene'));return}
  fields.forEach(([label,k,d,s,l,h],i)=>{const $r=$run.rule,$t=$run.thing;try{let v=obj[k]??d,update=m=>edit(()=>{const $r=$run.rule,$t=$run.thing;try{if(!m){$run.rule=2;$drop(obj, k);;$run.rule=$r;}else obj[k]=cap(round(v+s*m),l,h);if(g===2)doc.bypass321=false}finally{$run.rule=$r;$run.thing=$t}});$run.rule=2;step(label,k==='grade'?['Neutral','Warm','Cool','Mono'][v]:round(v),84+i*42,update,()=>update(0),(v-l)/(h-l));$run.rule=$r;}finally{$run.rule=$r;$run.thing=$t}})
  note('Tap a value to reset it. Undo works for every edit.',251)
  options(['Balanced','Softer','Dramatic'],281,u.goal,i=>u.goal=i,32)
  options(['Audit','Apply','Verify'],317,u.job,i=>u.job=i,32)
  send('beautyRequest',{mode:['audit','apply','verify'][u.job],medium:0,target:p?.id,section:sections[g],goal:['Balanced','Soft','Dramatic'][u.goal],controls:Object.fromEntries(fields.map(([,k,d])=>[k,obj[k]??d]))},357,['Audit','Request pass','Verify'][u.job]+'  ·  '+sections[g])
  note(u.msg||(u.job===1?'Request changes to defaults, not your saved scene.':'Read-only review of this section.'),399);return
 }
 if(view===2){
  let {n,lib,live,counts,rows}=inventory(u),v=rows.find(e=>e.path===u.path)||rows[0],tool=n.tool,liveRows=live.filter(a=>a.path===v?.path),chosen=n.picks.map(path=>entries.get(path)).filter(Boolean)
  const jump=(s='')=>{n.tool=s;n.write='';u.confirm=u.msg='';n.index=0}, back=()=>jump(), briefKey=()=>n.targets?.map(e=>e.path).join('|')||'',action=(text,y,f)=>{const $r=$run.rule,$t=$run.thing;try{$run.rule=2;return cell(text,y,f,primary,0,W,39);}finally{$run.rule=$r;$run.thing=$t}},foot=txt=>{const $r=$run.rule,$t=$run.thing;try{$run.rule=2;return note((u.msg||txt||'').slice(0,49),399);}finally{$run.rule=$r;$run.thing=$t}}
  const adjust=(label,value,y,f)=>{const $r=$run.rule,$t=$run.thing;try{$run.rule=2;cell(label,y,null,left+'font-size:12px;',0,W*.45,36);cell(value+'    ▾',y,f,field+'color:'+mint+';font-size:12px;',W*.45,W*.55,36);$run.rule=$r;}finally{$run.rule=$r;$run.thing=$t}}
  function write(key){const $r=$run.rule,$t=$run.thing;try{$run.rule=2;n.before=n[key];n.write=key;n.caps=false;u.confirm=u.msg='';$run.rule=$r;}finally{$run.rule=$r;$run.thing=$t}}
  function updateList(){const $r=$run.rule,$t=$run.thing;try{$run.rule=2;n.page=0;u.path='';$run.rule=$r;}finally{$run.rule=$r;$run.thing=$t}}
  function configure(targets,kind){const $r=$run.rule,$t=$run.thing;try{n.targets=targets.slice();$run.rule=2;n.kind=kind;jump('review');n.drafts??={};n.brief=n.drafts[briefKey()]||'';;$run.rule=$r;if(['remix','redraw','new'].includes(kind))write('brief')}finally{$run.rule=$r;$run.thing=$t}}
  function place(paths){const $r=$run.rule,$t=$run.thing;try{$run.rule=2;if(!copies.propose(paths)){u.msg='Cannot place here';return}jump('place');n.placing=true;$run.rule=$r;}finally{$run.rule=$r;$run.thing=$t}}
  function showFile(path){const $r=$run.rule,$t=$run.thing;try{n.dir=path.split('/').slice(0,-1).join('/');$run.rule=2;n.file=path;n.related=[v.path];n.mode=1;jump();;$run.rule=$r;go(6)}finally{$run.rule=$r;$run.thing=$t}}
  function fileAction(){let src=v.props?.[0]?v.props[0]+'.js':v.sources?.[0]|| (v.procedural?v.path.slice(5)+'.js':'');return src}
  function reveal(e){const $r=$run.rule,$t=$run.thing;try{$run.rule=2;u.path=e.path;n.page=0;n.q='';n.filter=n.usage=n.shelf=0;n.facets=find.blank();jump();$run.rule=$r;}finally{$run.rule=$r;$run.thing=$t}}
  function storagePick(paths,key,remove){const $r=$run.rule,$t=$run.thing;try{if(!lib)return;$run.rule=2;for(let path of paths)lib[key][remove?'delete':'add'](path);lib.save();n.picks=[];jump();u.msg=remove?'Removed from '+key:'Added to '+key;$run.rule=$r;}finally{$run.rule=$r;$run.thing=$t}}
  if(n.write){
   let q=n.write==='q',current=n[n.write]||'',limit=q?42:340
   head(q?'Search assets':n.kind==='new'?'New design':'Remix prompt',0,'Cancel',()=>{n[n.write]=n.before||'';n.write='';u.confirm=''})
   note(q?'Search names, paths and tags. − excludes a word.':(n.targets?.map(e=>e.name).join(', ')||'Builder   /   Procedural').slice(0,44),39)
   const put=c=>{n[n.write]=c==='⌫'?current.slice(0,-1):(current+c).slice(0,limit)}
   let width=Math.max(24,Math.floor((W-24)/7.4)),lines=(current+'│').match(new RegExp('.{1,'+width+'}','g'))||['│']
   r.prompt354=cell(current?lines.slice(-4).join('\n'):q?'Type to filter  │':'Describe the changes…  │',69,null,field+mono+left+'border-color:'+mint+';color:'+(current?paper:muted)+';line-height:1.4;',0,W,88)
   note((current.length)+' / '+limit+'     ·     Enter to review',157)
   if(desk&&!r.mouse351?.touch){cell('Enter    Review     /     Esc    Cancel',193,null,left+'color:'+muted+';font-size:12px;');note(q?'Examples: kit, -stair, pine':n.kind==='new'?'Describe the shape, finish and scale.':'What should change? What should stay?',240);if(!q)note('Example: brass edges, keep the silhouette.',270)}else{
   ;['1234567890','qwertyuiop','asdfghjkl','zxcvbnm.-'].forEach((s,i)=>{let d=(W+2)/s.length;[...s].forEach((a,j)=>{const $r=$run.rule,$t=$run.thing;try{let c=n.caps?a.toUpperCase():a;$run.rule=2;cell(c,185+39*i,()=>put(c),field+'font-size:14px;',j*d,d-2,38);$run.rule=$r;}finally{$run.rule=$r;$run.thing=$t}})})
   options(['Shift','Space',',','⌫'],342,n.caps?0:-1,i=>{if(!i)n.caps=!n.caps;else put(['',' ',',','⌫'][i])},37)}
   cell('Clear',384,()=>n[n.write]='',field,0,69,39)
   cell(q?'Show '+rows.length+' matches':'Review prompt  ›',384,()=>{const $r=$run.rule,$t=$run.thing;try{n.write='';$run.rule=2;if(!q)n.drafts[briefKey()]=n.brief;else updateList();$run.rule=$r;}finally{$run.rule=$r;$run.thing=$t}},primary,74,W-74,39);return
  }
  if(tool==='filter'){
   head('Library  /  '+rows.length,0,'Done',()=>{const $r=$run.rule,$t=$run.thing;try{jump();$run.rule=2;if(!desk)go(5);$run.rule=$r;}finally{$run.rule=$r;$run.thing=$t}})
   cell('⌕    '+(n.q||'Search assets…'),39,()=>write('q'),field+left+'color:'+mint+';')
   options(['Library','Workspace','Bin'],78,n.shelf,i=>{n.shelf=i;updateList()})
   options(['Any use','Placed','Unused'],117,n.usage,i=>{n.usage=i;updateList()})
   Object.entries(find.facets).forEach(([k,a],i)=>{const $r=$run.rule,$t=$run.thing;try{$run.rule=2;return adjust(['Type','File size','Triangles','Textures'][i],a[n.facets[k]],157+i*37,()=>{n.facets[k]=(n.facets[k]+1)%a.length;updateList()});}finally{$run.rule=$r;$run.thing=$t}})
   let sorts=['name','bytes','tris','placed','tex','version'];cell('Sort: '+['Name','Size','Triangles','Live','Maps','Version'][sorts.indexOf(n.sort)],307,()=>{const $r=$run.rule,$t=$run.thing;try{n.sort=sorts[(sorts.indexOf(n.sort)+1)%sorts.length];$run.rule=2;n.page=0;$run.rule=$r;}finally{$run.rule=$r;$run.thing=$t}},field,0,W-48);cell(n.rev?'↓':'↑',307,()=>{const $r=$run.rule,$t=$run.thing;try{$run.rule=2;return n.rev=!n.rev;}finally{$run.rule=$r;$run.thing=$t}},field,W-44,44)
   cell('Reset',347,()=>{const $r=$run.rule,$t=$run.thing;try{n.facets=find.blank();$run.rule=2;n.usage=n.filter=n.shelf=0;n.q='';n.sort='name';n.rev=false;;$run.rule=$r;updateList()}finally{$run.rule=$r;$run.thing=$t}},field,0,W*.33)
   cell('Reindex',347,()=>{const $r=$run.rule,$t=$run.thing;try{$run.rule=2;if(lib){lib.scan();u.msg=lib.message()};$run.rule=$r;}finally{$run.rule=$r;$run.thing=$t}},field,W*.34,W*.32)
   cell('+ Design',347,()=>configure([],'new'),field,W*.67,W*.33);foot('Workspace and bin are personal.');return
  }
  if(tool==='jobs'){
   head('Processing',0,'Back',back);let j=tasks.active||tasks.last?.job
   caption('HOTMESH   /   '+(tasks.active?'RUNNING':'HISTORY'),45);note(j?.title?.slice(0,45)||'No model jobs this session.',75);note((j?.stage||'').slice(0,47),101)
   if(tasks.active&&j.targets?.length)link('Stop swaps',130,()=>{const $r=$run.rule,$t=$run.thing;try{$run.rule=2;return detach();}finally{$run.rule=$r;$run.thing=$t}})
   let recent=[...term.runs].reverse();caption('TERMINAL   /   '+recent.length,173)
   recent.slice(0,4).forEach((r,i)=>{const $r=$run.rule,$t=$run.thing;try{$run.rule=2;return note((r.ended?'✓   ':'●   ')+(r.title||r.id).slice(0,39),205+i*32);}finally{$run.rule=$r;$run.thing=$t}});link('Asset undo',342,()=>jump('undo'),copies.pendingUndo()||'No changes');foot('Job history is separate from the scene.');return
  }
  if(tool==='undo'){head('Asset edits',0,'Back',back);note('Only shared model placements and swaps.',53);link('Undo',96,()=>{const $r=$run.rule,$t=$run.thing;try{$run.rule=2;return u.msg=copies.undo()?'Undone':'Nothing to undo or copy changed';}finally{$run.rule=$r;$run.thing=$t}},copies.pendingUndo());link('Redo swap',140,()=>{const $r=$run.rule,$t=$run.thing;try{$run.rule=2;return u.msg=copies.redo()?'Restored':'Nothing to restore';}finally{$run.rule=$r;$run.thing=$t}});foot();return}
  if(tool==='place'){head('Place in room',0,'Cancel',back);note('Adds to the room, not the personal draft.',54);link('Rotate 45°',105,copies.turnPlacement);action('Place shared copies',200,()=>{const $r=$run.rule,$t=$run.thing;try{$run.rule=2;if(copies.place()){jump('undo');n.placing=false;u.msg='Placed in this room'}else u.msg='Move away from other players';$run.rule=$r;}finally{$run.rule=$r;$run.thing=$t}});foot();return}
  if(tool==='targets'){
   head('Selection   /   '+chosen.length,0,'Back',()=>jump('batch'));let start=Math.min(n.index||0,Math.max(0,chosen.length-7))
   chosen.slice(start,start+7).forEach((e,i)=>{const $r=$run.rule,$t=$run.thing;try{$run.rule=2;cell(e.name.slice(0,29),48+i*40,null,left+field,0,W-43,38);cell('×',48+i*40,()=>{n.picks=n.picks.filter(p=>p!==e.path);if(!n.picks.length)back()},field,W-39,39,38);$run.rule=$r;}finally{$run.rule=$r;$run.thing=$t}})
   options(['‹','›'],339,-1,i=>n.index=cap(start+(i?7:-7),0,Math.max(0,chosen.length-7)));foot('Remove a pick with ×. Files stay intact.');return
  }
  if(tool==='batch'){
   head(chosen.length+' selected',0,'Clear',()=>{n.picks=[];jump()});cell(chosen.length?chosen.map(e=>e.name).join(', ').slice(0,32)+'    ›':'Check boxes in the asset list.',40,chosen.length?()=>jump('targets'):null,left+'color:'+mint+';font-size:12px;')
   if(!chosen.length){link('Back to list',90,()=>{const $r=$run.rule,$t=$run.thing;try{jump();$run.rule=2;if(!desk)go(5);$run.rule=$r;}finally{$run.rule=$r;$run.thing=$t}});return}
   if(n.shelf===2){link('Restore to library',84,()=>{const $r=$run.rule,$t=$run.thing;try{$run.rule=2;return storagePick(n.picks,'hidden',true);}finally{$run.rule=$r;$run.thing=$t}});return}
   link(n.shelf?'Unpin from workspace':'Pin to workspace',80,()=>{const $r=$run.rule,$t=$run.thing;try{$run.rule=2;return storagePick(n.picks,'workspace',!!n.shelf);}finally{$run.rule=$r;$run.thing=$t}});link('Move to personal bin',123,()=>{const $r=$run.rule,$t=$run.thing;try{$run.rule=2;return storagePick(n.picks,'hidden',false);}finally{$run.rule=$r;$run.thing=$t}})
   if(chosen.length===2)link('Compare metadata',166,()=>{const $r=$run.rule,$t=$run.thing;try{$run.rule=2;n.pair=chosen;jump('compare');$run.rule=$r;}finally{$run.rule=$r;$run.thing=$t}})
   if(chosen.every(e=>!e.procedural)){
    link('Place copies',209,()=>{const $r=$run.rule,$t=$run.thing;try{$run.rule=2;return place(n.picks);}finally{$run.rule=$r;$run.thing=$t}});link('Optimize',252,()=>{const $r=$run.rule,$t=$run.thing;try{$run.rule=2;return configure(chosen,'optimize');}finally{$run.rule=$r;$run.thing=$t}});link('Remesh',295,()=>{const $r=$run.rule,$t=$run.thing;try{$run.rule=2;return configure(chosen,'remesh');}finally{$run.rule=$r;$run.thing=$t}});if(chosen.length===2)link('Replace copies…',338,()=>jump('swap'))
   }else if(chosen.every(e=>e.procedural))action('Builder remix…',211,()=>{const $r=$run.rule,$t=$run.thing;try{$run.rule=2;return configure(chosen,'remix');}finally{$run.rule=$r;$run.thing=$t}})
   else note('Choose just designs or just models to edit.',240)
   foot('Up to 16 picks. Originals stay in the project.');return
  }
  if(tool==='swap'&&chosen.length===2){let [a,b]=chosen,targets=live.filter(e=>!e.readonly&&e.path===a.path);head('Replace in room',0,'Cancel',back);note(a.name.slice(0,36),50);note('→ '+b.name.slice(0,36),85);link('Reverse direction',143,()=>n.picks.reverse());note('Shared room copies only. Originals are kept.',202);if(targets.length)action('Replace '+targets.length+' copies',274,()=>{const $r=$run.rule,$t=$run.thing;try{$run.rule=2;let op=copies.edit(targets,b.path);if(op){copies.commit(op);jump('undo')}else u.msg='Copies changed. Review again.';$run.rule=$r;}finally{$run.rule=$r;$run.thing=$t}});foot(targets.length?'':'No editable copies here.');return}
  if(tool==='compare'){
   head('Compare',0,'Back',back);n.pair.forEach((e,i)=>{const $r=$run.rule,$t=$run.thing;try{let y=44+i*172;$run.rule=2;link((i?'B    ':'A    ')+e.name.slice(0,25),y,()=>reveal(e));note(e.tag+'   ·   '+(counts.get(e.path)||0)+' live',y+42);note(metrics(e,true).slice(0,44),y+72);note(metrics(e,true).slice(44,88),y+101);$run.rule=$r;}finally{$run.rule=$r;$run.thing=$t}})
   foot('Select a name to inspect the asset.');return
  }
  if(tool==='tune'){
   head('Remesh settings',0,'Done',()=>jump('review'));let i=n.tunePage||0
   options(['Geometry','Packing'],39,i,k=>n.tunePage=k)
   tuners.slice(i*5,i*5+5).forEach(([name,...a],j)=>{const $r=$run.rule,$t=$run.thing;try{let power=10**(i*5+j),current=Math.floor(n.tune/power)%10;$run.rule=2;adjust(name,a[current],91+j*43,()=>n.tune+=((current+1)%a.length-current)*power);$run.rule=$r;}finally{$run.rule=$r;$run.thing=$t}})
   options(['Small','Balanced','Hero'],323,-1,k=>{n.tune=[2000100000,0,1100022110][k];n.budget=[4000,9000,20000][k]});foot('Tap a value to cycle. Balanced resets all.');return
  }
  if(tool==='review'){
   let targets=n.targets,kind=n.kind,text=n.brief.trim(),isRemix=kind==='remix',isNew=kind==='new',art=isRemix||isNew||kind==='redraw',names=targets.map(a=>a.name),label=({remix:'Remix',new:'New design',optimize:'Optimize',remesh:'Remesh',redraw:'Redraw'})[kind]
   head(label+(targets.length?'  /  '+targets.length:''),0,'Cancel',()=>jump(targets.length>1?'batch':''));note(names.join(' · ').slice(0,43)||'Procedural design',38)
   if(art){let width=Math.floor((W-22)/7.4),lines=text.match(new RegExp('.{1,'+width+'}','g'))||[]
    cell(lines.length?lines.slice(0,3).join('\n'):'Add prompt…',68,()=>write('brief'),field+left+mono+'line-height:1.4;',0,W,78)
    if(isRemix||isNew){options(['Faithful','Stylized','Simplify'],155,u.style,i=>u.style=i);options(['Low detail','Balanced','Fine'],197,u.detail,i=>u.detail=i);note('One standalone draft per source. No swaps.',248)}
    else{options(['Preserve','Painted','Aged','Glaze'],157,n.look,i=>{const $r=$run.rule,$t=$run.thing;try{$run.rule=2;return n.look=i;}finally{$run.rule=$r;$run.thing=$t}});options(['Auto','View 1','View 2','View 3'],200,n.facing,i=>n.facing=i)}
   }else{
    caption('TRIANGLE TARGET',82);options(['4k','9k','20k'],112,[4000,9000,20000].indexOf(n.budget),i=>n.budget=[4000,9000,20000][i]);link('Advanced settings',164,()=>jump('tune'),n.tune?'Custom':'Balanced');note('Creates new versions. No automatic swaps.',230)
   }
   if(isRemix||isNew){if(text)send('remixRequest',{source:targets[0]?.path||'new',sources:targets.map(a=>a.path),task:kind,prompt:text,direction:['Faithful','Stylized','Simplify'][u.style],detail:['Low','Balanced','Fine'][u.detail],preserve:'Role, pivot and scale'},346,'Request '+(isNew?'design':'remix'));else link('Describe your changes',346,()=>write('brief'))}
   else{
    let request=kind==='optimize'?optimize(targets,false):plan(targets,false,kind);request.targets=[]
    note(request.sources.length+' eligible   ·   Library output only',271)
    if(request.sources.length)action(u.confirm==='job'?'Confirm  ·  '+label:'Request '+label,346,()=>{const $r=$run.rule,$t=$run.thing;try{if(u.confirm!=='job'){u.confirm='job';return}u.confirm='';$run.rule=2;let err=startJob(request,n.budget,(kind==='redraw'&&n.facing?'[view:'+n.facing+'] ':'')+(text||looks[n.look]),n.look,n.tune);if(err)u.msg=err;else jump('jobs');$run.rule=$r;}finally{$run.rule=$r;$run.thing=$t}})
   }
   foot('Review before sending.');return
  }
  if(!v){head('No matches',0,'Filter',()=>jump('filter'));note('Adjust filters or refresh the project index.',67);link('Library tools',125,()=>jump('filter'));link('New procedural design',176,()=>configure([],'new'));return}
  if(tool==='preview'){renderPreview({v,live:liveRows,cell,options,note,field,primary,head,W,x,fy,scale,goBack:back});return}
  if(tool==='copies'){
   head('Scene copies   /   '+liveRows.length,0,'Back',back);let ix=n.index||0
   liveRows.slice(ix,ix+7).forEach((a,i)=>{const $r=$run.rule,$t=$run.thing;try{let pos=a.t.at,j=o.objects.indexOf(a.t);$run.rule=2;cell((j>=0?name(list[j])+' '+id(list[j]):'Copy '+a.id)+'     '+[pos.x,pos.y,pos.z].map(round).join('   '),48+41*i,j<0?null:()=>{const $r=$run.rule,$t=$run.thing;try{jump();$run.rule=2;n.mode=0;;$run.rule=$r;select(j);go(0)}finally{$run.rule=$r;$run.thing=$t}},left+field+mono+'font-size:11px;',0,W,39);$run.rule=$r;}finally{$run.rule=$r;$run.thing=$t}})
   options(['‹','›'],345,-1,i=>n.index=cap(ix+(i?7:-7),0,Math.max(0,liveRows.length-7)));foot('Pick a draft object to focus it.');return
  }
  if(tool==='versions'){
   head('Versions',0,'Back',back);let versions=[...entries.values()].filter(e=>(e.root||e.path)===(v.root||v.path)&&!lib?.hidden.has(e.path)&&!lib?.purged.has(e.path)),ix=n.index||0
   versions.slice(ix,ix+6).forEach((e,i)=>{const $r=$run.rule,$t=$run.thing;try{$run.rule=2;cell(e.tag.slice(0,21),49+i*46,()=>reveal(e),field+left,0,W-87,42);if(e!==v)cell('Compare',49+i*46,()=>{const $r=$run.rule,$t=$run.thing;try{$run.rule=2;n.pair=[v,e];jump('compare');$run.rule=$r;}finally{$run.rule=$r;$run.thing=$t}},field,W-83,83,42);$run.rule=$r;}finally{$run.rule=$r;$run.thing=$t}});options(['‹','›'],342,-1,i=>n.index=cap(ix+(i?6:-6),0,Math.max(0,versions.length-6)));foot(versions.length+' in this model family');return
  }
  if(tool==='info'){
   head('File details',0,'Back',back);note(v.tag.slice(0,44),39);let lines=[...v.path.match(/.{1,34}/g)||[],...metrics(v,true).match(/.{1,34}/g)||[]];cell(lines.slice(0,7).join('\n'),71,null,field+left+mono+'font-size:11px;line-height:1.48;',0,W,135)
   if(fileAction())link('Show file',213,()=>{const $r=$run.rule,$t=$run.thing;try{$run.rule=2;return showFile(fileAction());}finally{$run.rule=$r;$run.thing=$t}},fileAction().split('/').pop().slice(0,21));link('Versions',257,()=>jump('versions'));link('Live copies',301,()=>jump('copies'),liveRows.length);link('Move to personal bin',345,()=>{const $r=$run.rule,$t=$run.thing;try{$run.rule=2;return storagePick([v.path],'hidden',true);}finally{$run.rule=$r;$run.thing=$t}});foot('Source files stay in the project.');return
  }
  let pinned=lib?.workspace.has(v.path),source=fileAction()
  head(v.name.slice(0,23),0,desk?'Filter':'List',()=>{const $r=$run.rule,$t=$run.thing;try{$run.rule=2;if(desk)jump('filter');else go(5);$run.rule=$r;}finally{$run.rule=$r;$run.thing=$t}})
  caption((v.procedural?'PROCEDURAL DESIGN':v.tag.toUpperCase()).slice(0,23)+'    /    '+liveRows.length+' LIVE',39)
  note(metrics(v).slice(0,48),69)
  if(n.shelf===2){action('Restore to library',131,()=>{const $r=$run.rule,$t=$run.thing;try{$run.rule=2;return storagePick([v.path],'hidden',true);}finally{$run.rule=$r;$run.thing=$t}});return}
  cell('Preview',104,()=>jump('preview'),field+'color:'+mint+';',0,W*.49,37);cell(pinned?'Unpin':'Pin to workspace',104,()=>{const $r=$run.rule,$t=$run.thing;try{$run.rule=2;return storagePick([v.path],'workspace',pinned);}finally{$run.rule=$r;$run.thing=$t}},field,W*.5,W*.5,37)
  link('Details',148,()=>jump('info'),source?.split('/').pop().slice(0,19)||'Size and maps')
  link('Scene copies',190,()=>jump('copies'),liveRows.length)
  if(v.procedural){if(source)link('Show file',232,()=>{const $r=$run.rule,$t=$run.thing;try{$run.rule=2;return showFile(source);}finally{$run.rule=$r;$run.thing=$t}},source.split('/').pop().slice(0,19));link('New procedural design',276,()=>configure([],'new'));action('Remix…',341,()=>{const $r=$run.rule,$t=$run.thing;try{$run.rule=2;return configure([v],'remix');}finally{$run.rule=$r;$run.thing=$t}});foot('Describe changes for a separate Builder draft.')}
  else{options(['Versions','Place…','History'],237,-1,i=>{const $r=$run.rule,$t=$run.thing;try{$run.rule=2;return i===1?place([v.path]):jump(i?'undo':'versions');}finally{$run.rule=$r;$run.thing=$t}});options(['Optimize','Remesh','Redraw…'],285,-1,i=>{const $r=$run.rule,$t=$run.thing;try{$run.rule=2;return configure([v],['optimize','remesh','redraw'][i]);}finally{$run.rule=$r;$run.thing=$t}});link('Processing',337,()=>jump('jobs'));foot('Check two models to compare or replace.')}
  return
 }
 if(view===3){
  head('Build',0,'Tools',()=>open('Actions'));caption('01    TASK   /   GM',40)
  let kinds=['Inspect','Repair','Improve'],scopes=['Selection','Workspace','All notes'],devices=['Desktop','Phone','Both']
  options(kinds,67,u.kind,i=>u.kind=i);note(['Read only. List issues and evidence.','Fix existing faults only.','Work through relevant open Notes.'][u.kind],104)
  caption('02    SCOPE',135);options(scopes,161,u.scope,i=>u.scope=i);note(!u.scope?title:u.scope===1?'3D editor and its tools':'Entire project · native Notes',199)
  caption('03    VERIFY ON',232);options(devices,259,u.device,i=>u.device=i)
  if(u.scope||p)send('studioRequest',{task:kinds[u.kind],scope:scopes[u.scope],selection:u.scope?null:{id:p.id,type:names[p.k]},verify:devices[u.device]},306,'GM  ·  '+kinds[u.kind])
  note(u.msg||'Opens in chat. No automatic publication.',347)
  if(p)send('review',{},384,'Builder  ·  Review selection');return
 }
 if(view===4&&p){
  if(p.points){head('Polygon mesh');note(`${p.points.length/3} vertices`,48);link('Edit mesh',92,()=>open('Mesh'));link('Topology',136,()=>open('Topology'));return}
  let parts=recipe352(p.k,p.steps),i=u.part=cap(u.part,0,parts.length-1),part=parts[i],j=i*9,values=p.parts352||[],val=a=>values[j+a]||0
  head(title,0,'Close',()=>go(0));options(['Together','Explode','Solo'],39,u.view,n=>{u.view=n;partSync()})
  cell('‹',81,()=>{const $r=$run.rule,$t=$run.thing;try{$run.rule=2;u.part=(i+parts.length-1)%parts.length;;$run.rule=$r;partSync()}finally{$run.rule=$r;$run.thing=$t}},field+'font-size:18px;',0,40,38)
  cell(`${i+1} / ${parts.length}    ${part.name}`,81,()=>{const $r=$run.rule,$t=$run.thing;try{$run.rule=2;u.part=(i+1)%parts.length;;$run.rule=$r;partSync()}finally{$run.rule=$r;$run.thing=$t}},'color:'+mint+';',42,W-84,38)
  cell('›',81,()=>{const $r=$run.rule,$t=$run.thing;try{$run.rule=2;u.part=(i+1)%parts.length;;$run.rule=$r;partSync()}finally{$run.rule=$r;$run.thing=$t}},field+'font-size:18px;',W-40,40,38)
  let raw=part.op+' '+JSON.stringify(part.data),pivot=part.pivot.map(round).join(', '),segments=raw.match(/.{1,34}/g)||[]
  cell('pivot ['+pivot+']   '+round(part.angle*180/Math.PI)+'°\n'+segments.join('\n'),124,null,field+mono+left+'color:#a9c8df;font-size:11px;line-height:1.28;',0,W,78)
  options(['Offset','Scale','Finish'],208,u.prop,a=>u.prop=a)
  let set=(a,v)=>{const $r=$run.rule,$t=$run.thing;try{if(reason)return;$run.rule=2;edit(()=>{const $r=$run.rule,$t=$run.thing;try{let out=Array.from({length:Math.max(j+9,values.length)},(_,k)=>values[k]||0);out[j+a]=v;while(out.length&&!out[out.length-1])out.pop();$run.rule=2;if(out.length)p.parts352=out;else delete p.parts352;$run.rule=$r;}finally{$run.rule=$r;$run.thing=$t}});$run.rule=$r;}finally{$run.rule=$r;$run.thing=$t}}
  if(reason){note(reason,252);return}
  if(u.prop<2)for(let a=0;a<3;a++){let k=u.prop*3+a;step((u.prop?['Width','Height','Depth']:['Offset X','Offset Y','Offset Z'])[a],(val(k)+(u.prop?100:0))+'%',251+42*a,m=>{const $r=$run.rule,$t=$run.thing;try{$run.rule=2;return set(k,cap(val(k)+m*5,u.prop?-95:-100,100));}finally{$run.rule=$r;$run.thing=$t}},()=>{const $r=$run.rule,$t=$run.thing;try{$run.rule=2;return set(k,0);}finally{$run.rule=$r;$run.thing=$t}},(100+val(k))/200)}
  else {step('Yaw',round(val(6)*3.6)+'°',251,m=>set(6,cap(val(6)+m*5,-100,100)),()=>set(6,0));step('Colour',['Source','Sand','Coral','Jade','Iris','Gold','Sky','Slate','Snow'][val(7)],293,m=>set(7,(val(7)+m+9)%9),()=>set(7,0));cell(val(8)?'Hidden   /   Show part':'Visible   /   Hide part',335,()=>set(8,1-val(8)),field)}
  cell('Reset part',381,()=>edit(()=>{const $r=$run.rule,$t=$run.thing;try{let a=values.slice();a.fill(0,j,j+9);$run.rule=2;if(a.some(Boolean))p.parts352=a;else delete p.parts352;$run.rule=$r;}finally{$run.rule=$r;$run.thing=$t}}),field,0,W*.4,39)
  cell('Geometry channels  ›',381,()=>open('Geometry'),left+'color:'+mint+';',W*.42,W*.58,39)
 };$run.rule=$r;
}finally{$run.rule=$r;$run.thing=$t}}
export const beauty352=[
 [['Sun exposure','power140',0,.25,-4,4],['Sky fill','fill',0,.25,-4,4],['Softness','soft',.02,.01,.01,.2],['Floor fill %','contact336',0,5,0,40]],
 [['Clouds','cloud',1,.25,0,3],['Mist','mist',0,.25,0,4],['Bloom threshold','bloom',0,.05,0,1],['Grade','grade',0,1,0,3]],
 [['Tint','tint321',0,.1,-1,1],['Grain','grain321',0,.1,0,1],['Fade','fade321',0,.1,0,.9],['Vignette','edge321',0,.1,0,1]],
 [['Roughness %','rough62',50,5,0,100],['Grain','grain30',0,1,0,4],['Finish','finish',0,1,0,3],['Lamp','lamp30',0,1,0,30]]]


export function material352(button,tab,rows,actions,p,pager,go){const $r=$run.rule,$t=$run.thing;try{
 let [l,t,w,h]=canvas.safeArea,x=l+w-404,Y=t+150,W=328,unit=Math.min(1.23,(h-159)/396)
 function cell(a,y,fn,k=0,d=W,H=38,css=''){const $r=$run.rule,$t=$run.thing;try{$run.rule=2;let b=button(a,x+k,Y+unit*y,d,fn,false,Math.max(22,H*unit-4));b.studio352=true;b.style+=`;font-size:12px;letter-spacing:.1px;border-radius:4px;${css}`;return b}finally{$run.rule=$r;$run.thing=$t}}
 let width=(W+3)/3
 ;$run.rule=2;['Object','Geometry','Material'].forEach((v,i)=>{const $r=$run.rule,$t=$run.thing;try{$run.rule=2;return cell(v,0,()=>go(i),i*width,width-3,39,field+(i===tab?'color:'+mint+';border-color:#468372;':''));}finally{$run.rule=$r;$run.thing=$t}})
 cell(pager[0],49,pager[1],0,35,34,field);cell(pager[2],49,pager[3],39,W-78,34,'background:transparent;border:none;color:'+muted+';');cell(pager[4],49,pager[5],W-35,35,34,field);$run.rule=$r;
 rows.forEach((r,j)=>{const $r=$run.rule,$t=$run.thing;try{
  let y=94+54*j
  if(!tab){$run.rule=2;cell(r[0],y,r[1],0,W,48,left+'background:transparent;border:none;border-bottom:1px solid #34404c;');return}
  let [[label,inspect],[minus,dec],[v,inspect2],[plus,inc,on]]=r
  $run.rule=2;cell(label+'   ›',y,inspect,0,121,44,left+'background:transparent;border:none;font-size:13px;')
  cell(minus,y,dec,123,41,44,field+'font-size:17px;');cell(v,y,inspect2,168,111,44,field+mono+'color:'+mint+';'+(label==='Colour'?'border-left:6px solid '+(paint352[p.c]||mint)+';':''));cell(plus,y,inc,283,45,44,field+(on?'color:'+blue+';':'font-size:16px;'));$run.rule=$r;
 }finally{$run.rule=$r;$run.thing=$t}})
 $run.rule=2;cell(tab?'Click a property name to inspect its node.':'Follow a link or add a relationship below.',310,null,0,W,32,left+'background:transparent;border:none;font-size:11px;color:'+muted+';')
 actions.forEach(([v,f],i)=>{const $r=$run.rule,$t=$run.thing;try{$run.rule=2;return cell(v,350,f,i*width,width-3,42,i===1?primary:field);}finally{$run.rule=$r;$run.thing=$t}});$run.rule=$r;
}finally{$run.rule=$r;$run.thing=$t}}


export function settings352(row,left,y,height,place){
 if(row.length===4&&row[3].text==='Reset'&&row[0].text.startsWith('−')&&row[2].text.startsWith('+')){
  let [minus,label,plus,reset]=row
  place(label,left,y,153,height);label.style+=';justify-content:flex-start;padding-left:8px;background:transparent;border:none;color:#d2deea;font-size:12px;'
  for(let [i,b] of [minus,plus,reset].entries()){place(b,left+155+59*i,y,55,height);b.style+=';'+field+'font-size:11px;color:'+(i===2?muted:mint)+';'}return true
 }
 if(row.length!==3||!/^[-−–]$/.test(row[0].text)||row[2].text!=='+')return false
 let [minus,label,plus]=row
 place(label,left,y,232,height);label.style+=';justify-content:flex-start;letter-spacing:.1px;font-weight:530;text-align:left;padding-left:10px;background:transparent;border:none;border-bottom:1px solid #313941;color:#d2deea;border-radius:0;font-variant-numeric:tabular-nums;'
 for(let [v,i] of [[minus,0],[plus,1]]){place(v,left+239+i*46,y,42,height);v.style+=';'+field+'font-size:17px;color:'+mint+';'}
 return true
}

;$run.rule=2;$module("studio352.js",$m,{"game":true});
