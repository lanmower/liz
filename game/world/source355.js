import{files}from"../../spawn/device/device.mjs";import{me,room}from"../../spawn/net/players.mjs";import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./source355.js";$run.rule=3;import {textAssets355} from "./textAssets355.js"

const mint='#74e1c7',muted='#93a6ba',gold='#ffd083',paper='#dce7f4',border='#303c48'
const code='font:13px ui-monospace,monospace;letter-spacing:0;',left='justify-content:flex-start;text-align:left;',field='background:#1d2732;border:1px solid #364451;border-radius:5px;',cta=`background:${mint};color:#092620;font-weight:700;`
const safe=p=>typeof p==='string'&&p.length&&!/^(?:lib|memory|history|work|cdn|node_modules)(?:\/|$)/.test(p)&&!p.split('/').some(a=>!a||a.startsWith('.')||a==='__pycache__')&&!/[\\:\0]/.test(p)
const ext=p=>p.split('.').pop().toLowerCase()
const title=p=>({md:'Markdown',js:'JavaScript',json:'JSON',yml:'YAML',yaml:'YAML',py:'Python',sql:'SQL',txt:'Plain text'})[ext(p)]||ext(p).toUpperCase()
function bump(r){r.rev355=(r.rev355||0)+1}
function book(r){return r.source355??={buffers:new Map(),extra:[],seen:new Set()}}
export function projectFiles(r,paths,dir){
 let b=book(r),io=r.io355
 if(io&&!b.seen.has(dir)&&!b.live){
  b.seen.add(dir);io.list(dir?dir+'/':'').then(rows=>{
   if(!Array.isArray(rows))return
   let add=[];for(let item of rows){let path=typeof item==='string'?item:item?.path;if(path&&safe(path)&&(!dir||path.startsWith(dir+'/')))add.push(path)}
   if(add.length){if(!dir&&add.some(p=>p.includes('/')))b.live=true;b.extra=[...new Set([...b.extra,...add])];bump(r)}
  }).catch(()=>{})
 }
 return [...new Set([...(b.live?[]:[...paths,...textAssets355]),...b.extra])].filter(p=>safe(p)&&!['CLAUDE.md','AGENTS.md'].includes(p)).sort()
}
function split(text,cols){
 let out=[],ln=1,pos=0
 for(let line of text.split('\n')){
  let i=0,a=pos,c=0,first=true
  for(let ch of line){let w=ch==='\t'?4:ch.codePointAt(0)>2047?2:1
   if(c+w>cols){out.push({a,z:pos+i,n:first?ln:0});first=false;c=0;a=pos+i}
   i+=ch.length;c+=w
  }
  out.push({a,z:pos+i,n:first?ln:0});pos+=i+1;ln++
 }
 return out
}
function hexPage(data,cols,k,N){let rows=[];for(let i=k*cols;i<data.length&&rows.length<N;i+=cols){let bytes=Array.from(data.subarray(i,i+cols));rows.push(i.toString(16).padStart(8,'0')+'   '+bytes.map(n=>n.toString(16).padStart(2,'0')).join(' ').padEnd(cols*3,' ')+'  '+bytes.map(n=>n>=32&&n<127?String.fromCharCode(n):'·').join(''))}return rows.join('\n')}
function load(r,path){
 let b=book(r),d={path,mode:'read',pos:0,busy:true,message:'Opening…'};b.buffers.set(path,d)
 if(!r.io355||!safe(path)){d.message='Unavailable here';d.busy=false;return d}
 let reader=/\.(md|txt|bin)$/i.test(path)?files.bytes(path):r.io355.read(path)
 reader.then(raw=>{
  if(raw==null)throw Error()
  let bytes=new Uint8Array(raw);d.size=bytes.length;d.message=''
  try{
   let s=new TextDecoder('utf-8',{fatal:true,ignoreBOM:true}).decode(bytes)
   if(/[\x00-\x08\x0e-\x1a]/.test(s))throw Error()
   d.base=d.value=s;d.pos=0
  }catch{d.binary=bytes}
 }).catch(()=>{d.message='Not a readable project file. Choose a file from the list.'}).finally(()=>{d.busy=false;bump(r)})
 return d
}
function rowsFor(d,cols){
 let s=d.value,review=d.mode==='review'
 if(d.layout&&d.layout.cols===cols&&d.layout.value===s&&d.layout.review===review)return d.layout
 let info=''
 if(review){let a=d.base.split('\n'),b=s.split('\n'),i=0,j=0
  while(i<a.length&&i<b.length&&a[i]===b[i])i++
  while(j<a.length-i&&j<b.length-i&&a[a.length-j-1]===b[b.length-j-1])j++
  let before=a.slice(i,a.length-j),after=b.slice(i,b.length-j)
  info='Line '+(i+1)+'    −'+before.length+'  +'+after.length
  s=[...before.map(t=>'− '+t),...after.map(t=>'+ '+t)].join('\n')
 }
 return d.layout={cols,review,rows:split(s,cols),value:d.value,text:s,info}
}
function updateInput(b){let d=b.open,t=b.input;if(d&&t?.textInput?.focused)d.keep=[t.textInput.start,t.textInput.end];if(!d||!t?.textInput||d.mode!=='edit'||t.text===undefined||t.text===b.last)return
 b.last=t.text;let s=b.last;if(d.crlf)s=s.replace(/\r?\n/g,'\r\n');d.value=d.pre+s+d.post
 if(b.label?.style)b.label.text=d.value===d.base?'No changes':'●  Local draft'
}
function review(d){d.mode='review';d.before=d.pos;d.pos=0;d.message=''}
function save(r,d){const $r=$run.rule,$t=$run.thing;try{
 if(!d.value.length){d.message='Empty file not saved. Add text first.';return}
 if(d.mode!=='review'||d.busy||d.base===d.value||!r.io355||!me.god||!me.builds||!room.build)return
 d.busy=true;d.message='Saving…';let text=d.value,was=d.base,path=d.path
 $run.rule=2;r.io355.save(path,text,was).then(()=>{const $r=$run.rule,$t=$run.thing;try{$run.rule=2;d.base=text;;$run.rule=$r;d.mode='read';d.pos=d.before||0;$run.rule=2;d.size=new TextEncoder().encode(text).length;d.message='Saved to project';d.conflict=false;$run.rule=$r;}finally{$run.rule=$r;$run.thing=$t}}).catch(e=>{d.conflict=!!e?.moved;d.message=d.conflict?'File changed elsewhere. Draft kept.':'Save refused. Draft kept.'}).finally(()=>{d.busy=false;bump(r)});$run.rule=$r;
}finally{$run.rule=$r;$run.thing=$t}}
export function sourceTick(r,active){const $r=$run.rule,$t=$run.thing;try{
 let b=r.source355;if(!b)return
 updateInput(b)
 if(!active){if(b.open)b.open.keep=null;b.open=b.input=b.label=null;return}
 let d=b.open,m=r.mouse351;if(!d||!m)return
 let k=r.input351
 if(m.wheel&&m.x>=b.x){$run.rule=2;if(d.mode!=='edit'&&b.page){b.page(Math.sign(m.wheel)*Math.max(1,Math.round(Math.abs(m.wheel)/28)));bump(r)}m.wheel=0;$run.rule=$r;}
 $run.rule=2;if(k?.backKey.pressed&&!d.busy){if(d.confirm)d.confirm=false;else if(d.mode==='review'){d.mode='read';d.pos=d.before||0}else if(d.mode==='edit'){d.mode='read'}else b.back();bump(r)}
 if(k?.ctrl.held&&k.findS?.pressed&&d.value!==d.base&&d.mode!=='review'&&!d.busy){review(d);bump(r)};$run.rule=$r;
}finally{$run.rule=$r;$run.thing=$t}}
function ink(text,review){if(review)return text.startsWith('− ')?'#ff9eab':'#83e6bb';let s=text.trim();return /^(\/\/|\/\*|\*)/.test(s)?'#8da4b9':s.startsWith('#')?gold:/^(import|export|from)\b/.test(s)?'#c6b5ff':/^(function |const |let |class |async )/.test(s)?'#92ccff':paper}
export function drawSource(o,box,X,Y,W,H,back){const $r=$run.rule,$t=$run.thing;try{
 let r=o.root,b=book(r),n=r.work352.nav353,path=n.file
 updateInput(b);b.x=X;$run.rule=2;b.input=b.label=b.page=null;;$run.rule=$r;b.back=back
 $run.rule=2;let d=b.open=b.buffers.get(path)||load(r,path),compact=W<600,can=me.builds&&room.build&&me.god,dirty=d.value!==d.base,editing=d.mode==='edit',checking=d.mode==='review',bin=!!d.binary
 let name=path.split('/').pop(),x=X+12,w=W-24,y=Y+7,h=compact?40:36,cols=Math.max(10,Math.floor((w-73)/8.1)),N=Math.max(2,Math.floor((H-196)/20)),z=Y+H-48
 const put=(s,a,c,f,g,fn,css='')=>box(s,a,c,f,g,fn,'z-index:5;'+css);$run.rule=$r;
 put('',X,Y,W,H,null,'background:#11171f;border-radius:0;border-left:1px solid #303b48;')
 put('‹  Files',x,y,70,h,back,field+'color:'+mint+';')
 let k=Math.max(5,Math.floor((w-184-(!compact&&n.related?.length?94:0))/8));put((dirty?'●  ':'')+(name.length>k?'…'+name.slice(1-k):name),x+81,y,w-166,h,null,code+left+'color:'+(dirty?gold:paper)+';')
 let reset=()=>{if((d.value!==d.base||editing)&&!d.confirm){d.confirm=true;return}load(r,path)}
 if(!compact&&!d.busy&&!editing&&!checking&&n.related?.length&&o.related)put('Models · '+n.related.length,x+w-178,y,92,h,o.related,field)
 if(!d.busy&&!d.confirm)put(dirty||editing?'Discard':'Reload',x+w-80,y,80,h,reset,field+'color:'+(dirty?'#ffb2ac':muted)+';')
 if(d.confirm){put('Discard changes to this file?',x,y+60,w,42,null,'color:'+gold+';');put('Keep draft',x,y+110,w*.49,h,()=>d.confirm=false,field);put('Discard',x+w*.51,y+110,w*.49,h,reset,field+'color:#ffb2ac;');return}
 if(d.value===undefined&&!bin){put(d.message,x,y+64,w,80,null,'white-space:pre-wrap;color:'+muted+';');return}
 let bytes=cols>78?16:cols>36?8:4,layout=bin?null:rowsFor(d,cols),rows=layout?.rows,total=bin?Math.ceil(d.size/bytes):rows.length
 let pos=d.pos=Math.min(Math.max(0,d.pos),Math.max(0,total-1)),end=Math.min(total,pos+N),a=y+81
 let badge=bin?'Binary   /   HEX':checking?'Review changes':title(path)
 put(badge,x,y+42,compact?w*.48:155,32,null,left+'color:'+mint+';font-weight:680;')
 let info=checking?layout.info:bin?d.size+' bytes':compact?(d.size+' B'):(d.size.toLocaleString()+' bytes    /    UTF-8')
 put(info,compact?x+w*.48:x+158,y+42,compact?w*.52:w-158,32,null,code+'justify-content:flex-end;color:'+muted+';font-size:12px;')
 let ah=z-a-41
 put('',x-4,a-4,w+8,ah+8,null,'background:#0c1118;border:1px solid #263343;border-radius:5px;')
 if(editing){
  if(d.pre===undefined){d.pre=d.value.slice(0,rows[pos].a);d.post=end<total?d.value.slice(rows[end].a):'';d.crlf=/\r\n/.test(d.value)&&!/(^|[^\r])\n/.test(d.value)}
  let s=d.value.slice(d.pre.length,d.value.length-d.post.length);if(d.crlf)s=s.replace(/\r\n/g,'\n')
  let input=r.ui351({text:s,textInput:{},style:`position:absolute;left:${x}px;top:${a}px;width:${w}px;height:${ah}px;z-index:7;background:#101b26;border:1px solid #54bfa8;border-radius:4px;padding:8px;white-space:pre-wrap;overflow-wrap:anywhere;overflow:auto;${code}line-height:20px;tab-size:4;color:#eef4ff;`})
  input.studio352=true;input.plate44={l:x,t:a,w,h:ah};o.elements.push(input);$run.rule=2;b.input=input;b.last=s;$run.rule=$r;
  if(d.focus||d.keep){input.textInput.focused=true;input.textInput.start=d.keep?.[0]||0;input.textInput.end=d.keep?.[1]||0;d.focus=false;d.keep=null}
 }else if(bin){put(hexPage(d.binary,bytes,pos,N),x+3,a,w-6,ah,null,code+left+'align-items:flex-start;line-height:20px;color:#b0d2f4;')}
 else{
  let col=paper
  for(let j=pos;j<end;j++){
   let v=rows[j],text=layout.text.slice(v.a,v.z).replace(/\r$/,'').replace(/\t/g,'    '),top=a+(j-pos)*20
   if(v.n)col=ink(text,checking)
   if(checking)put('',x,top,w,20,null,'background:'+(col==='#ff9eab'?'#351f2b':'#153329')+';border-radius:0;')
   put(v.n?String(v.n):'·',x,top,45,20,null,code+'font-size:11px;justify-content:flex-end;color:#72849a;')
   put(text,x+57,top,w-60,20,null,left+code+'color:'+col+';')
  }
 }
 let msg=d.message||(checking?'Save changes the shared project':dirty?'●  Local draft':editing?'Edit this page':'')
 $run.rule=2;b.label=put(msg||(!compact&&path.includes('/')?path:(can&&!bin?'Edit this page  ·  Changes stay local':'Read only')),x,z-34,w,29,null,left+'font-size:12px;color:'+(d.message||dirty||checking?gold:muted)+';')
 if(d.busy)return
 const edit=()=>{if(checking)d.pos=d.before||0;d.keep=null;d.pre=undefined;d.mode='edit';d.focus=true;d.message=''}
 const read=()=>{d.mode='read';d.message=''};$run.rule=$r;
 if(editing){put('Done editing',x,z,w*.48,h,read,field);put('Review',x+w*.5,z,w*.5,h,()=>{if(d.base!==d.value)review(d);else read()},cta);return}
 let act=checking?2:!bin&&can?(dirty?2:1):0,space=act?(compact?Math.min(w*.54,182):220):0,nav=w-space
 let page=amount=>{d.pos=Math.max(0,Math.min(total-1,pos+amount))};b.page=amount=>{d.pos=Math.max(0,Math.min(Math.max(0,total-N),pos+amount))}
 put('‹',x,z,36,h,pos?()=>page(-N):null,field+'font-size:21px;');$run.rule=2;put(`${end===total?Math.ceil(total/N):1+Math.floor(pos/N)} / ${Math.ceil(total/N)}`,x+36,z,nav-76,h,null,'font-size:12px;color:'+muted+';');put('›',x+nav-40,z,36,h,end<total?()=>page(N):null,field+'font-size:21px;')
 if(act){let delta=space/act
  put(checking?'Back':'Edit',x+nav,z,delta-3,h,edit,dirty?field:cta)
  if(act===2)put(checking?'Save file':'Review',x+w-delta,z,delta,h,checking?()=>{const $r=$run.rule,$t=$run.thing;try{$run.rule=2;return save(r,d);}finally{$run.rule=$r;$run.thing=$t}}:()=>review(d),cta)
 };$run.rule=$r;
}finally{$run.rule=$r;$run.thing=$t}}

;$run.rule=2;$module("source355.js",$m,{"game":true});
