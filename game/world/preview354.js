import{havingAt as $havingAt,module as $module}from"../../spawn/core/world.mjs";import{run as $run,site as $site}from"../../spawn/core/run.mjs";import{runs as $runs}from"../../spawn/net/authority.mjs";import*as $m from"./preview354.js";$run.rule=3;const $s0=$site("preview354.js",16,0);import * as inspector from "./mods/hotmesh/inspector.js"
import {valid} from "./mods/hotmesh/catalog.js"




const carrier='mesh:preview',turn='mods/hotmesh/turn'
const visuals=['assembly352','axes','clay','dots276','kit','polygon','ridge274','stair','track279']
const finishes=['finish','grain30','rough62','coat103','ink104','wave110']
let frame=null,running=false,asset='',index=0,drawn=null,owner=null
function close(){
 if(running)inspector.update(null)
 running=false;drawn=owner=null
}
function paint(view){const $r=$run.rule,$t=$run.thing;try{
 for(const t of $havingAt($s0, turn)){let $g0=$run.rule=$runs($run.thing=t);
  if(t[turn].path!==carrier||t===drawn)continue
  const src=view.source,key=view.key
  if(src?.[key]===undefined)continue
  t[key]=src[key]
  if(src.color)t.color=src.color
  for(const k of finishes)if(src[k]!==undefined)t[k]=src[k]
  drawn=t
 };$run.rule=$r;$run.thing=$t;
}finally{$run.rule=$r;$run.thing=$t}}
export function previewStep(active,dt){
 if(!active||!frame){close();if(!active){frame=null;asset='';index=0}return}
 const {view,cx,cy,side}=frame
 if(view.path===carrier&&owner!==view.source)close()
 owner=view.source
 running=true
 inspector.update(view,cx,cy,side,side,dt)
 if(view.path===carrier&&(!drawn||!drawn[turn]))paint(view)
}

export function renderPreview({v,live=[],cell,options,note,field,primary,head,W,x,fy,scale,goBack}){
 frame=null
 if(asset!==v?.path){index=0;asset=v?.path}
 const title=v?.name||'Preview',limit=Math.max(10,Math.floor((W-88)/10))
 head(title.length>limit?title.slice(0,limit-1)+'…':title,0,'‹ Back',goBack)
 if(!asset){note('Choose an asset in the browser.',60);return}
 const design=asset.startsWith('mesh:'),key=design?asset.slice(5):''
 const instances=design?live.filter(a=>a.path===asset&&a.t?.[key]!==undefined):[]
 index=index%Math.max(1,instances.length)
 const source=instances[index]?.t
 let path=asset
 if(design){
  if(key==='shown'&&valid(source?.shown?.path))path=source.shown.path
  else if(visuals.includes(key)&&source)path=carrier
  else if(!v.staticVisual||!v.props?.includes(key)||(source&&source[key]!==true))path=''
 }
 if(!path||!design&&!valid(path)){
  cell('No standalone preview',85,null,field,0,W,60)
  note(design&&!source?'This design needs a live scene instance.':'This asset needs its scene to render.',155)
  cell('Return to asset',207,goBack,primary,0,W,40)
  return
 }
 const mesh=path.startsWith('mesh:'),height=178,side=Math.min(W,Math.round(height*scale)-2)
 const view={path,key,source}
 
 
 view.pad=cell('',37,()=>{},'background:#0d1218;',0,W,height)
 view.keys=cell('Loading preview…',215,null,'color:#a4c3d1;font-size:11px;',0,W,26)
 const row=(labels,keys,y)=>options(labels,y,-1,i=>inspector.control(keys[i]),35)
 const controls=options(['Pause','−','Fit','+'],242,-1,i=>i===0?inspector.rotate():inspector.zoom([0,.8,0,1.25][i]),35)
 view.pause=controls[0]
 row(['Front','Side','Rear','Top'],['front','side','back','top'],279)
 row(['Light','Alpha','Rake','Clay'],['light','checker','grazing','clay'],316)
 if(mesh){
  row(['Ruler','Fine','Reset','Retry'],['measure','precision','reset','retry'],353)
  const n=instances.length
  if(n>1){
   cell('‹',390,()=>index=(index+n-1)%n,field,0,47,35)
   cell('Instance  '+(index+1)+' / '+n,390,null,'color:#70ddc7;',50,W-100,35)
   cell('›',390,()=>index=(index+1)%n,field,W-47,47,35)
  }else note(n?'Live instance · preview only':'Design · preview only',395)
 }else{
  row(['Wire','Ruler','Fine','Retry'],['wire','measure','precision','retry'],353)
  const d=W-147
  view.clipNext=cell('Clip ›',390,()=>inspector.clipChange('next'),field+'font-size:11px;',0,d,35)
  cell('−',390,()=>inspector.clipChange(-.025),field,d+3,33,35)
  view.clipPlay=cell('Play',390,()=>inspector.clipChange('play'),primary+'font-size:11px;',d+39,72,35)
  cell('+',390,()=>inspector.clipChange(.025),field,d+114,33,35)
 }
 frame={view,cx:x+W/2,cy:fy(37)+(Math.round(height*scale)-2)/2,side}
}

;$run.rule=2;$module("preview354.js",$m,{"game":true});
