import{files,pointer}from"../../../../spawn/device/device.mjs";import{destroy,module as $module,spawnAt as $spawnAt}from"../../../../spawn/core/world.mjs";import{adds as $adds,run as $run,site as $site}from"../../../../spawn/core/run.mjs";import*as $m from"./compare.js";$run.rule=3;const $z=(v)=>{$run.add=0;return v};const $s0=$site("mods/hotmesh/compare.js",31,0),$s1=$site("mods/hotmesh/compare.js",73,1),$s2=$site("mods/hotmesh/compare.js",76,2);
import {entries,metrics,sizeText} from "./catalog.js"
import {measureShape} from "./inspectShape.js"
const slots=[{space:18745,key:'mods/hotmesh/turn',panel:'mods/hotmesh/monitor'},{space:18746,key:'mods/hotmesh/alternate',panel:'mods/hotmesh/second'}]
function scaleChange(h){return h.every(v=>v>0)&&Math.abs(Math.log(h[1]/h[0]))>Math.log(1.2)}
let serial=0
let angle=Math.PI,tilt=.09,zoom=1,spin=false,last=null
export const compare={open:false}
export function batch(rows){
 const unique=new Map();for(const r of rows){const key=r.obj.path+'|'+r.dest;if(!unique.has(key))unique.set(key,{a:r.obj.path,b:r.dest,n:0});$z(unique.get(key).n += $adds(1))}
 const pages=[...unique.values()],m=pages[0];pair(m.a,m.b,rows.map(r=>r.obj));compare.pages=pages;compare.page=0;compare.ready=new Set();compare.dirty=true
}
function move(direction){const {ready,pages,page,swap}=compare;const i=(page+pages.length+direction)%pages.length;pair(pages[i].a,pages[i].b,swap);Object.assign(compare,{ready,pages,page:i,dirty:true})}
export function pair(a,b,swap=false){
 if(!a||!b||a===b)return false
 const seq=++serial
 Object.assign(compare,{open:true,a,b,swap,approved:false,heights:[null,null],origins:[null,null],pages:[],page:0,ready:new Set(),solo:0,wipe:false,cut:.5,flip:false,hold:false,ratio:[1,1],waiting:[true,true],error:['',''],age:0})
 ;[a,b].forEach((p,i)=>files.bytes(p).then(bytes=>{if(seq!==serial)return;const d=measureShape(bytes);compare.heights[i]=d.y;compare.origins[i]=d.origin;if(d?.y)compare.ratio[i]=Math.min(1,d.fit/.84);compare.waiting[i]=false}).catch(()=>{if(seq===serial){compare.error[i]='Model unavailable';compare.waiting[i]=false}}))
 angle=Math.PI;tilt=.09;zoom=1;spin=false;last=null;return true
}
export function dispose(){serial++;for(const q of slots){if(q.screen)destroy(q.screen);if(q.model)destroy(q.model);q.model=null;q.screen=null;q.path=''}compare.open=false}
const delta=(a,b,unit)=>a===b?'±0 '+unit:(b>a?'+':'−')+(unit==='B'?sizeText(Math.abs(b-a)):Math.abs(b-a).toLocaleString()+' '+unit)
export function render(rows,ui,w,h,done,apply){
 const {label,button,group,col}=ui,c=compare,narrow=w<630,short=h<440,duo=!c.solo&&!c.wipe
 const flex='min-width:0;flex:1 1 0;',btn='height:31px;padding:0 6px;font-size:12px;',a=entries.get(c.a),b=entries.get(c.b)
 const caption=c.swap?'Compare swap':'Compare versions'
 rows.push(group([button('backPair','‹ Files',done,'',btn+'flex:none;'),label(caption,'#ffce7e',14,flex),...(c.wipe?[button('splitWipe','Split',()=>c.wipe=false,'mint',btn+'flex:none;'),label('A   /   B','#ffdf94',12)]:[button('wipe','Wipe',()=>{c.wipe=true;c.solo=0;c.flip=false},'',btn+'flex:none;'),button('solo',duo?'A / B':'Split',()=>c.solo=duo?1:0,'mint',btn+'flex:none;'),button('flip',duo?'Flip':c.solo===1?'Show B':'Show A',()=>{if(duo)c.flip=!c.flip;else c.solo=3-c.solo},'',btn+'flex:none;')])]))
 c.multiple=c.pages.length>1
 if(c.multiple)rows.push(group([button('pairPrev','‹',()=>move(-1),'',btn+'flex:0 0 36px;'),label('Change '+(c.page+1)+' / '+c.pages.length+'  ·  '+c.pages[c.page].n+(c.pages[c.page].n===1?' copy':' copies'),'#a6b5c7',12,flex),button('pairNext','Next ›',()=>move(1),'mint',btn+'flex:0 0 64px;')]))
 const pane=(r,i)=>{
 const pad=$spawnAt($s0, {press:{},style:'background:#1c2635;border-radius:8px;min-height:0;flex:1 1 0;cursor:grab;'})
 const tag=c.wipe?'A  ←  Drag to reveal  →  B':(i?'B  ':'A  ')+(r?.tag||'Model'),tint=i?'#9aefcd':'#ffce7e'
 const top=label(tag+(narrow&&duo?'':'   /   '+(r?.name?.split(' · ')[0]||'Unavailable')),tint,12,flex+'text-align:center;')
 const stats=short||c.wipe?null:label(metrics(r),'#c3d4e6',12,'text-align:center;flex:none;height:'+(narrow?36:20)+'px;white-space:normal;line-height:16px;')
 slots[i].pad=pad;return col([group([top],'height:23px;'),pad,...(short||c.wipe?[]:[stats])],flex+'min-height:0;gap:4px;background:#17212f;padding:5px;border-radius:9px;')
 }
 for(const q of slots)q.pad=null
 c.order=c.wipe?[0]:c.solo?[c.solo-1]:c.flip?[1,0]:[0,1]
 c.vertical=narrow&&h>400&&duo;rows.push(group(c.order.map(i=>pane(i?b:a,i)),flex+'min-height:0;align-items:stretch;gap:6px;'+(c.vertical?'flex-direction:column;':'')))
 const x=a?.stats,y=b?.stats
 const diff=x&&y?'B − A    '+delta(x.bytes,y.bytes,'B')+'   ·   '+delta(x.tris,y.tris,'tris')+'   ·   '+delta(x.maps.length,y.maps.length,Math.abs(x.maps.length-y.maps.length)===1?'map':'maps'):'No paired measurements'
 const deltaRig=x?.joints!==undefined&&y?.joints!==undefined&&x.joints!==y.joints?'  · joints '+x.joints+'→'+y.joints:''
 const deltaClip=x?.animations!==undefined&&y?.animations!==undefined&&x.animations!==y.animations?' · clips '+x.animations+'→'+y.animations:''
 const mapNames=d=>new Set((d?.maps||[]).filter(Boolean).map(m=>m[3])),ma=mapNames(x),mb=mapNames(y),names=[...[...ma].filter(k=>!mb.has(k)).map(k=>'−'+k),...[...mb].filter(k=>!ma.has(k)).map(k=>'+'+k)].join(', ')
 c.rigNote=(deltaRig+deltaClip).trim().replace(/^· /,'');c.delta=(x?.sha256&&x.sha256===y?.sha256?'Identical bytes':names)
 c.diff=diff;c.feedback=label(diff,'#b7ead8',narrow?11:12,'height:20px;flex:none;text-align:center;')
 rows.push(c.feedback)
 if(c.rigNote)rows.push(label(c.rigNote,'#ffcd88',12,'height:18px;flex:none;text-align:center;'))
 c.label=c.swap?'Apply ×'+c.swap.length:''
 c.apply=c.swap?button('apply',c.label,()=>{if(!c.approved){if(c.multiple)move(1);return}apply()},'gold',btn+'flex:0 0 96px;'):null
 c.spin=button('pairSpin',spin?'Pause':'Spin',()=>spin=!spin,'mint',btn)
 rows.push(group([c.spin,button('pairOut','−',()=>zoom=Math.max(.35,zoom/1.22),'',btn),button('pairFit','Fit',()=>{angle=Math.PI;tilt=.09;zoom=1;spin=false},'',btn),button('pairIn','+',()=>zoom=Math.min(4,zoom*1.22),'',btn),...(!narrow&&!c.wipe?[label('Drag both · hold B to blink','#a6b5c7',12,'padding:0 10px;')]:[]),...(c.apply?[c.apply]:[])]))
 c.short=short;c.narrow=narrow
}
export function update(x,y,w,h,dt){const $r=$run.rule,$t=$run.thing;try{
 const c=compare,held=slots.some(q=>q.pad?.press?.held)
 if(held&&c.wipe){last=null;spin=false}else if(held){if(last){angle+=(pointer.x-last[0])*.017;tilt=Math.max(-1.55,Math.min(1.55,tilt+(pointer.y-last[1])*.013));spin=false}last=[pointer.x,pointer.y]}else {last=null;if(spin)angle+=.5*dt}
 c.spin.text=spin?'Pause':'Spin'
 c.age+=dt
 const pending=c.waiting.some(Boolean),error=c.error.find(Boolean)
 const drift=c.origins.every(Boolean)&&Math.hypot(...c.origins[0].map((v,i)=>v-c.origins[1][i]))>.1
 const note=scaleChange(c.heights)?'File height ×'+(c.heights[1]/c.heights[0]).toFixed(2)+' · check scale':drift?'Pivot differs · check placement':c.delta
 c.feedback.text=error?error+' · return to Files to retry':pending?(c.age>15?'Still reading · return to Files to retry':'Checking files…'):note&&c.narrow?c.age%6>3?note:c.diff:c.diff+(note?'    /    '+note:'')
 if(!pending&&!error&&c.age>.4)c.ready.add(c.page)
 c.approved=!pending&&!error&&c.ready.size>=Math.max(1,c.pages.length)
 if(c.apply)c.apply.text=error?'Blocked':pending?'Checking':c.approved?c.label:c.multiple?'View each':'Checking'
 if(!c.wipe&&c.hold&&!c.held){c.held=true;c.backSolo=c.solo;c.solo=c.solo===2?1:2;c.dirty=true}
 if(!c.hold&&c.held){c.held=false;c.solo=c.backSolo;c.dirty=true}
 const cols=c.vertical?1:c.order.length,rows=c.vertical?2:1,pw=(w-20-(cols-1)*6)/cols,block=(h-126-(c.rigNote?23:0)-(rows-1)*6-(c.multiple?36:0))/rows,top=82+(c.multiple?36:0),available=block-37-(c.short?0:c.narrow?40:24),side=Math.floor(Math.min(pw-18,available))
 for(let i=0;i<2;i++){$run.rule=$r;
  const q=slots[i],pos=c.wipe?0:c.order.indexOf(i),p=i?c.b:c.a
  if(pos<0||side<24){if(q.screen)destroy(q.screen);q.screen=null;continue}
  if(!q.model||q.path!==p){if(q.model)destroy(q.model);q.path=p;q.model=$spawnAt($s1, {[q.key]:{path:p,eye:[0,0,3],look:[0,0]},at:[q.space,0,0,0],size:[1,1,1],rotation:[0,0,0],passable:true})}
  const k=.79*zoom*(c.ratio[i]||1)
  q.model.size=[k,k,k];$run.rule=2;q.model.rotation=[tilt,angle,0];$run.rule=$r;
  if(!q.screen)q.screen=$spawnAt($s2, {[q.panel]:true,at:[0,0,0,30001+i],size:[side,side,1]})
  q.screen.at.x=x+10+pw/2+(c.vertical?0:pos*(pw+6));q.screen.at.y=y+top+available*.5+(c.vertical?pos*(block+6):0);q.screen.size=[side,side,1]
  if(i){if(c.wipe&&held)c.cut=Math.min(.99,Math.max(.01,.5+(pointer.x-q.screen.at.x)/side));$run.rule=2;q.screen.size.z=c.wipe?c.cut:1;$run.rule=$r;}
 };$run.rule=$r;
}finally{$run.rule=$r;$run.thing=$t}}

;$run.rule=2;$module("mods/hotmesh/compare.js",$m,{"game":true});
