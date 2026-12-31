import{canvas,files,pointer,pointers}from"../../spawn/device/device.mjs";import{destroy,drop as $drop,module as $module,spawnAt as $spawnAt,time}from"../../spawn/core/world.mjs";import{me}from"../../spawn/net/players.mjs";import{WeakMap}from"../../spawn/core/weak.mjs";import{adds as $adds,run as $run,site as $site}from"../../spawn/core/run.mjs";import*as $m from"./sheet.js";$run.rule=3;const $z=(v)=>{$run.add=0;return v};const $s0=$site("sheet.js",72,0),$s1=$site("sheet.js",143,1),$s2=$site("sheet.js",203,2),$s3=$site("sheet.js",205,3);let badges350=[],shown350=false,seq350=''
export function hints350(k,pairs){const $r=$run.rule,$t=$run.thing;try{
 if(shown350&&(pointer.down||pairs.some(([b])=>b.press?.pressed)))shown350=false
 if(k.tips350.pressed||pairs.some(([b])=>b.text==='`    Keys'&&b.press?.pressed)){shown350=!shown350;seq350=''}
 $run.rule=2;if(!shown350){for(let [b,s,css] of badges350)if(b.press){b.text=s;b.style=css};badges350=[];return null}
 let abc='ABCDEFGHIJKLMNOPQRSTUVWXYZ',c=[...abc].find(a=>k['find'+a].pressed)
 if(c)seq350+=c
 let idx=-1
 if(seq350.length===2){idx=abc.indexOf(seq350[0])*26+abc.indexOf(seq350[1]);shown350=false}
 if(k.backKey.pressed)shown350=false
 for(let [b,s,css] of badges350)if(b.press){b.text=s;b.style=css}
 badges350=[]
 if(!shown350)return pairs[idx]?.[0]||true
 pairs.forEach(([b],i)=>{const $r=$run.rule,$t=$run.thing;try{let key=abc[Math.floor(i/26)]+abc[i%26];$run.rule=2;if(key.startsWith(seq350)&&b.text){badges350.push([b,b.text,b.style]);b.style+=';font:700 11px system-ui;color:#8bf8db;white-space:normal;text-align:center;line-height:1.05;overflow-wrap:anywhere';b.text=key+' · '+b.text};$run.rule=$r;}finally{$run.rule=$r;$run.thing=$t}})
 return true
}finally{$run.rule=$r;$run.thing=$t}}
import {target286} from "./atelier.js"
import * as team from "./together.js"
import {parse,valid} from "./folioDelta.js"
import {sound} from "./sound/sound.js"
import {clearWidth} from "./boxes/fit.js"

const paper=['#f7f3e9','#131d32','#5168ec','#fa8a5d','#f6cb45','#54c5b3','#7161a8','#fbfbff','#edafca','#253b55','#e6533b','#2461c7','#0b705f','#a4dd7d','#a84a7a']
const types=['Box','Disc','Text','Line','Title','Paragraph','Divider','Banner','Diamond','Art'],faces=['Sans','Serif','Mono'],fonts=['system-ui','serif','monospace']
const mint='#9ef3dc',ink='#e0eeff',light='#a6bed8',dark='#091322'
const clamp=(x,a,b)=>Math.min(b,Math.max(a,x)),json=JSON.stringify,rad=Math.PI/180
const writing=k=>k===2||k===4||k===5||k===7
const field=()=>mode===1?'canvas':'page',piece=()=>d.list.find(p=>p.id===sel)
const photo=p=>typeof p.src==='string'&&/^\/?cdn\/[a-z0-9_./%-]+$/i.test(p.src)
const title=p=>p.k===9&&photo(p)?'Photo':types[p.k]
const contrast=i=>[1,2,6,9,11,12,14].includes(i)?'#fff':dark
const sessions=[null,{past:[],future:[]},{past:[],future:[]}]
let root,mode=0,d,sel=0,tab='',preview=false,editText,focus='',snap=true,device=0
let panes=[],tap=[],cache='',gesture,was=false,ignore=false,job=0,uploading=false,restoreZoom
let stage,layers=[],edge,grip,scroll,dragLabel,boxes=[],frame,start,px,ox,oy,width,height,bodyW
let zoom=1,panX=0,panY=0,reveal=0,dirty=true,reflow=true,handle,lastScroll=0,measurer

function item(k,id,x,y,w,h,c,text='',size=28,style){return {k,id,x,y,w,h,c,text,size,r:0,align:0,...style}}
function initial(m){return m===1?{bg:0,next:11,list:[
 item(1,1,192,203,252,252,10),item(1,2,321,219,145,145,4),
 item(9,3,417,248,242,258,11,'',28,{art:4}),item(9,4,183,319,233,107,1,'',28,{art:5}),
 item(9,5,455,109,112,112,12,'',28,{art:3}),item(3,6,300,427,470,4,1),
 item(2,7,300,485,484,92,1,'Cut paper',78),item(2,8,221,553,307,38,1,'STUDY   /   01',19,{face:2}),
 item(1,9,469,490,28,28,10),item(1,10,509,490,28,28,11)
 ]}:{bg:0,next:9,list:[
 item(4,1,0,0,95,53,1,'Field notes',49,{face:1}),item(6,2,0,0,100,3,1),
 item(9,3,0,0,100,177,11,'',28,{fluid:true,split:true}),
 item(4,4,0,0,100,30,1,'A change of light',29),
 item(5,5,0,0,100,48,1,'At the edge of the bay, the afternoon folds into blue. Every passing boat redraws the sea.',20,{face:1}),
 item(6,6,0,0,25,4,10),item(7,7,0,0,100,84,1,'02    /    After the rain',22),
 item(5,8,0,0,100,48,1,'A line of swallows traces the ridge. In the fields below, tiny mirrors have taken the place of the path.',20,{face:1})
 ]}}
function clear(){for(let b of panes)destroy(b);panes=[];tap=[];cache=''}
function resetStage(){if(stage)destroy(stage);stage=null;layers=[];handle=null}
function repaint(){cache='';dirty=true}
function fit(){zoom=1;panX=panY=lastScroll=0;dirty=true}
export function shut(){game343=null;clear();resetStage();if(editText)destroy(editText);editText=null;mode=0;gesture=null;preview=false;tab='';job++;uploading=ignore=false;restoreZoom=null;boxes=[]}
function read(t,m){root=t;mode=m;let saved=parse(t.edition[field()]);d=valid(saved,m)?saved:initial(m);sel=d.list[0]?.id||0;fit();reveal=0;focus='';was=pointer.down;reflow=true;frame=null;cache=''}
function setDoc(v){if(game343)showPreview();d=v;if(!piece())sel=d.list[0]?.id||0;if(!piece()||piece().lock){if(['Size','Arrange','Art','Fill','Shape'].includes(tab))tab=''}reflow=true;repaint()}
function save(before,id=sel){let text=json(d);reflow=true;repaint();if(before===text)return
 if(text.length>210000||!valid(d,mode)){sel=id;setDoc(parse(before));focus='Full · remove a layer';return}
 if(team.active()){team.write(d);return}
 let s=sessions[mode];s.past.push([before,id]);if(s.past.length>50)s.past.shift();s.future=[];if(root.edition)root.edition[field()]=text}
function change(fn){let b=json(d),id=sel;fn();save(b,id)}
function history(redo){const $r=$run.rule,$t=$run.thing;try{if(team.active()){$run.rule=2;team.undo(redo);return}let s=sessions[mode],a=redo?s.future:s.past,b=redo?s.past:s.future;if(!a.length)return;b.push([json(d),sel]);let [text,id]=a.pop();sel=id;setDoc(parse(text));reveal=sel;if(root.edition)root.edition[field()]=text}finally{$run.rule=$r;$run.thing=$t}}
function select(id){sel=id;reveal=sel;repaint()}
function insert(k,style){change(()=>{let page=mode===2,n=($z(d.next += $adds(1)) - 1),s=piece(),p=item(k,n,300,280,page?k===4?90:100:k===2?330:k===9?270:k===3?210:135,[104,135,72,8,49,54,4,112,120,170][k],[2,3,1,1,1,1,12,6,4,11][k],['','','New text','','Heading','Type your paragraph.','','Banner','',''][k],k===4?39:k===5?19:k===2?36:24,style);d.list.splice(page&&s?d.list.indexOf(s)+1:d.list.length,0,p);select(n);tab='';focus=''})}
function upload(){if(uploading)return;let token=++job,live=team.active();uploading=true;focus='Choose a picture';cache=''
 function finish(src){if(token!==job)return;uploading=false;focus='';cache='';if(tab!=='Add'||live!==team.active())return
  if(photo({src}))insert(9,{src});else if(src)focus='Picture unavailable'}
 files.upload().then(finish,()=>finish(null))}
function text(){let p=piece();if(!p||p.lock)return;tab='Text';editText=$spawnAt($s0, {text:p.text||'',textInput:{},scroll:{},style:'display:none'})}
function done(ok){if(ok&&piece()&&!piece().lock){let txt=editText.text;if(txt.length>8000){focus='Limit · 8,000 characters';return}change(()=>piece().text=txt);reveal=sel}destroy(editText);editText=null;tab='';focus='';repaint()}
let game343=null
const roles343=['Decor','Player','Wall','Gem','Danger','Exit']
function maze343(){change(()=>{
 let n=d.next;d={bg:1,next:n,list:[]}
 function put(role,k,c,x,y,w,h){let a=item(k,($z(d.next += $adds(1)) - 1),x,y,w,h,c);a.role343=role;a.round=k===0;d.list.push(a);return a}
 for(let [x,y,w,h] of [[300,17,570,14],[300,583,570,14],[17,300,14,570],[583,300,14,570],[210,190,28,360],[390,410,28,360]])put(2,0,11,x,y,w,h)
 for(let [x,y] of [[110,480],[300,300],[490,120]])put(3,8,4,x,y,34,34)
 for(let [x,y] of [[54,300],[332,540],[550,305]])put(4,8,10,x,y,44,44)
 put(5,0,13,490,495,92,90);sel=put(1,1,5,110,106,59,59).id
 });tab='Game';focus='Mint player · gold gems · green exit'}
function run343(){let a=d.list.filter(p=>!p.hide&&p.role343),p=a.find(p=>p.role343===1);if(!p||!a.some(q=>q.role343===5)){focus='Set a player and an exit';return}
 game343={p,x:p.x,y:p.y,a,total:a.filter(q=>q.role343===3).length,got:new Set(),last:time.now,end:''};if(!preview)showPreview();repaint()}
function step343(){const $r=$run.rule,$t=$run.thing;try{let g=game343;if(!g||g.end)return;let dt=Math.min(.09,time.now-g.last);g.last=time.now
 if(!pointer.down)return
 let dx=(pointer.x-ox)/px-g.x,dy=(pointer.y-oy)/px-g.y,n=Math.hypot(dx,dy);let f=Math.min(1,dt*(d.speed343||250)/Math.max(.01,n)),m=Math.ceil(n*f/3)||1
 let hit=q=>Math.abs(q.x-g.x)<(q.w+g.p.w)*.47&&Math.abs(q.y-g.y)<(q.h+g.p.h)*.47
 $run.rule=2;for(let j=0;j<m&&!g.end;j++){
 for(let k of ['x','y']){let v=g[k],r=(k==='x'?g.p.w:g.p.h)/2;g[k]=clamp(v+(k==='x'?dx:dy)*f/m,r,600-r);if(g.a.some(q=>q.role343===2&&hit(q)))g[k]=v}
 for(let q of g.a)if(hit(q)){if(q.role343===3&&!g.got.has(q.id)){g.got.add(q.id);cache='';sound('cdn/sfx-bright-glass-chime.mp3',null,{rate:1+g.got.size*.06})}if(q.role343===4)g.end='Hit hazard';if(q.role343===5&&g.total===g.got.size)g.end='You win!'}
 }
 if(g.end){cache='';sound(g.end==='You win!'?'cdn/sfx-bright-glass-chime.mp3':'cdn/sfx-small-mechanical-switch-click.mp3',null,{rate:.74})}dirty=true;$run.rule=$r;}finally{$run.rule=$r;$run.thing=$t}}
function showPreview(){if(preview)game343=null;if(preview){[zoom,panX,panY]=restoreZoom;preview=false}else{restoreZoom=[zoom,panX,panY];fit();preview=true;if(mode===1&&d.list.some(p=>p.chime334&&!p.hide))sound('cdn/sfx-bright-glass-chime.mp3',null,{gain:.32})}tab='';lastScroll=0;repaint()}


const prints=['Bay','Ridge','Orbits','Bloom','Arch','Waves','Star','Triangle']
const designs=new Map()
function art(p){let n=Number.isInteger(p.art)?p.art:0,c=paper[p.c]||paper[11],key=n+':'+c
 if(designs.has(key))return designs.get(key)
 const path=(d,f)=>`<path d="${d}" fill="${f}"/>`,circle=(x,y,r,f)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`
 let s='',ink=paper[1],white=paper[0]
 if(n===1){s=path('M0 0H600V360H0Z','#f9c599')+circle(300,118,84,'#fff4cb')+path('M0 219L169 65L302 187L458 49L600 205V360H0Z','#b75240')+path('M0 284L147 126L272 217L330 183L417 278L600 127V360H0Z',c)+path('M0 271L168 221L361 338L520 203L600 231V360H0Z',ink)
 }else if(n===2){s=path('M0 0H600V360H0Z',ink)+circle(288,191,120,c)
 for(let i=0;i<9;i++)s+=`<ellipse cx="300" cy="180" rx="${175+i*14}" ry="${30+i*8}" transform="rotate(-21 300 180)" stroke="${white}" stroke-width="3" fill="none"/>`
 s+=circle(460,85,30,'#ffd459')+circle(107,240,14,'#ffa378')
 }else if(n===3){for(let i=0;i<12;i++)s+=`<ellipse cx="300" cy="94" rx="43" ry="91" transform="rotate(${i*30} 300 180)" fill="${c}"/>`;s='<g transform="translate(300 0) scale(1.6 1) translate(-300 0)">'+s+circle(300,180,41,'#ffc64e')+'</g>'
 }else if(n===4){s=path('M0 360V180A300 180 0 0 1 600 180V360H389V180A89 53 0 0 0 211 180V360Z',c)
 }else if(n===5){for(let i=0;i<4;i++)s+=`<path d="M0 ${60+80*i}q75 -79 150 0t150 0t150 0t150 0" stroke-width="42" fill="none" stroke="${c}"/>`
 }else if(n===6){s=path('M300 0L375 114L593 139L438 223L482 360L300 292L118 360L162 223L7 139L225 114Z',c)
 }else if(n===7){s=path('M300 0L600 360H0Z',c)
 }else{s=path('M0 0H600V360H0Z','#fcb488')+circle(387,141,89,'#fff4c9')+path('M0 207L131 99L243 159L280 144L378 212L600 153V247H0Z','#e87754')+path('M0 120L86 174L139 161L247 214H0Z','#665582')+path('M600 125L558 147L493 153L421 190L335 212L600 224Z','#604e76')+path('M0 203H600V360H0Z',c)
 for(let i=0;i<18;i++){let x=360+Math.sin(i*40)*26-i*2,y=207+i*7,w=62+Math.cos(i*4)*38;s+=path(`M${x} ${y}l${w} 1l-12 3h-${w}Z`,'#ffe5b1')}
 s+=path('M0 241L75 246L153 281L278 310L383 360H0ZM600 275L510 296L422 360H600Z',ink)+path('M249 196L254 272L209 272Z',white)+path('M258 229L276 270L258 270Z','#ffe5b1')+path('M208 276H283L268 286H220Z',ink)+path('M97 72q18 -12 29 1q9 -14 30 -9q-19 0 -29 17q-12 -13 -30 -9M170 98q12 -8 22 0q7 -10 23 -6q-14 0 -22 12q-13 -10 -23 -6',ink)}
 const url='data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 360" preserveAspectRatio="none">${s}</svg>`)
 designs.set(key,url);return url}

function rowsFor(switcher){const $r=$run.rule,$t=$run.thing;try{let p=piece(),page=mode===2,k=p?.k,t=()=>tab='',index=d.list.indexOf(p),back=['Back',t]
 if(tab==='Together'){$run.rule=2;return team.menu(mode,d,t,t)}
 if(tab==='Format')return [[['Workspace   /   saved separately',null]],team.titles.map((s,i)=>[s,()=>{if(mode===i)t();else switcher(i)},mode===i]),[back]]
 if(tab==='Text')return [[['Cancel',()=>done(false)],['Apply text',()=>done(true),true]]]
 if(tab==='Add')return [[['+   '+(page?'Below':'Layer'),null],back],...(page?[[4,5],[6,7,9]]:[[0,1,8],[2,3,9]]).map(a=>a.map(i=>[types[i],()=>insert(i)])),[...(page?[]:[['Star',()=>insert(9,{art:6,c:4})],['Triangle',()=>insert(9,{art:7,c:10})]]),[uploading?'Choosing…':'Photo…',uploading?null:upload]]]
 if(tab==='Fill'||tab==='Paper'){let bg=tab==='Paper';return [[[bg?'Paper colour':'Layer colour',null],back],...[0,5,10].map(i=>paper.slice(i,i+5).map((s,j)=>[(bg?d.bg:p?.c)===i+j?'✓':'',()=>change(()=>{if(bg)d.bg=i+j;else if(p)p.c=i+j}),false,`background:${s};color:${contrast(i+j)};font-size:20px`]))]}
 if(tab==='Sheet')return [[['Paper',()=>tab='Paper'],['Clear…',()=>tab='Clear'],back],[[page?['Auto','Phone','Wide'][device]:snap?'Snap 10':'Free',()=>{if(page){device=(device+1)%3;fit();reflow=true}else snap=!snap}],['Fit',fit],['Zoom +',()=>zoomAt(zoom*1.25)]],[['Undo',()=>history(false)],['Redo',()=>history(true)],['Preview',showPreview,true]]]
 if(tab==='Clear')return [[['Remove all layers? Undo restores them.',null]],[['Cancel',t],['Clear',()=>change(()=>{d.list=[];sel=0;t()})]]]
 if(tab==='Layers'&&p){let n=Math.max(0,index);return [[[`${n+1} / ${d.list.length} · ${title(p)}`,null],back],...[-1,0,1].map(j=>{let i=n+j,v=d.list[i];return v?[[`${i+1}   ${v.text?.slice(0,12)||title(v)}`,()=>select(v.id),v===p],[v.hide?'Show':'Hide',()=>change(()=>v.hide=!v.hide)],[v.lock?'Unlock':'Lock',()=>change(()=>v.lock=!v.lock)]]:[['—',null]]})]}
 if(tab==='Arrange'&&p){let move=i=>change(()=>{d.list.splice(index,1);d.list.splice(i,0,p);select(p.id)})
 return [[[page?'↑ Earlier':'Back one',index?()=>move(index-1):null],[page?'↓ Later':'Forward',index+1<d.list.length?()=>move(index+1):null],back],[[page?['Left','Centre','Right'][p.align]:'Centre Y',()=>change(()=>page?p.align=(p.align+1)%3:p.y=300)],[page?'Full width':'Centre X',()=>change(()=>page?p.w=100:p.x=300)],['Duplicate',()=>change(()=>{let q={...p,id:($z(d.next += $adds(1)) - 1),x:page?0:Math.min(560,p.x+20),y:page?0:Math.min(560,p.y+20)};d.list.splice(index+1,0,q);select(q.id)})]],[['Delete',()=>change(()=>{d.list.splice(index,1);select(d.list[Math.min(index,d.list.length-1)]?.id||0);t()})],['Lock',()=>change(()=>{p.lock=true;t()})],['Layers',()=>tab='Layers']]]}
 $run.rule=2;if(tab==='Size'&&p){let adjust=(name,key,n,min,max)=>{let add=v=>change(()=>{p[key]=clamp(p[key]+v,min,max);if(key==='h')p.fluid=false});return [['−',p[key]>min?()=>add(-n):null],[name+'  '+p[key]+(key==='w'&&page?'%':''),null],['+',p[key]<max?()=>add(n):null]]};return [adjust('Width','w',page?5:10,page?20:10,page?100:600),adjust(page&&writing(k)?'Min H':'Height','h',page?4:10,2,600),...(writing(k)?[adjust('Type','size',2,10,100)]:[]),[...(page?[]:[['↶ 15°',()=>change(()=>p.r=(p.r-15)%360)],['↷ 15°',()=>change(()=>p.r=(p.r+15)%360)]]),back]]}
 if(tab==='Motion334'&&p&&!p.lock&&!page)return [[['Preview effects',null],back],[...['Still','Float','Pulse'].map((n,i)=>[n,()=>change(()=>p.move334=i),(p.move334||0)===i])],[...[1,2,4].map(s=>[s+' sec',()=>change(()=>p.sec334=s),(p.sec334||2)===s])],[[p.chime334?'✓ Chime on preview':'Silent',()=>change(()=>p.chime334=!p.chime334),!!p.chime334],['Preview',showPreview]]]
 if(tab==='Light329'&&p&&!p.lock){let fields=[['Opacity','opacity329',100,5,5,100],['Shadow X','sx329',0,2,-24,24],['Shadow Y','sy329',0,2,-24,24],['Softness','blur329',0,2,0,32],['Glow','glow329',0,2,0,24]];return [...fields.map(([n,k,d,s,lo,hi])=>{let v=p[k]??d,add=j=>()=>change(()=>p[k]=clamp(v+s*j,lo,hi));return [['− '+n,add(-1)],[n+' '+v,null],['+ '+n,add(1)]]}),[...(page?[]:[['Motion',()=>tab='Motion334']]),['Reset light',()=>change(()=>{for(let [,k] of fields)$drop(p, k)})],back]]}
 if(tab==='Art'&&p)return [...[0,3,6].map(j=>prints.slice(j,j+3).map((s,i)=>[s,()=>change(()=>{p.art=j+i;delete p.src}),(p.art||0)===j+i])),[back]]
 let extra=[]
 if(p&&!p.lock){if(writing(k))extra=[['Edit text',text],[faces[p.face||0],()=>change(()=>p.face=((p.face||0)+1)%3)],[['Left','Centre','Right'][p.align],()=>change(()=>p.align=(p.align+1)%3)]]
 else if(k===9)extra=[[photo(p)?(p.contain?'Fit photo':'Crop photo'):prints[p.art||0],()=>{if(photo(p))change(()=>p.contain=!p.contain);else tab='Art'}],...(page?[['Ratio '+(p.fluid?'auto':'fixed'),()=>change(()=>p.fluid=!p.fluid)],[p.split?'Split wide':'Stack',()=>change(()=>p.split=!p.split),!!p.split]]:[[p.mirror?'Unflip':'Flip',()=>change(()=>p.mirror=!p.mirror)]])]
 else if(k===1||k===0)extra=[[(k===1?'Make square':p.round?'Make disc':'Round corners'),()=>change(()=>{if(k===1){p.k=0;p.round=false}else if(!p.round)p.round=true;else p.k=1})],[p.ring?'Make solid':'Make hollow',()=>change(()=>p.ring=!p.ring)]]}
 if(tab==='Maze')return [[['Replace canvas? Undo restores it',null]],[['Make maze',maze343,true],back]]
 if(tab==='Game'&&!page)return [[['Play',run343,true],['Maze demo',()=>tab='Maze'],back],[[p?'Selected · '+roles343[p.role343||0]:'Select a layer',null],['Speed '+(d.speed343||250),()=>change(()=>d.speed343=({150:250,250:350,350:150})[d.speed343||250])]],...[0,3].map(i=>roles343.slice(i,i+3).map((n,j)=>[n,p&&!p.lock?()=>change(()=>{if(i+j===1)for(let q of d.list)if(q.role343===1)q.role343=0;p.role343=i+j}):null,(p?.role343||0)===i+j]))]
 return [...(page?[]:[[['2D game',()=>tab='Game',true],['Play',run343]]]),[['+ Add',()=>tab='Add',true],['Layers',d.list.length?()=>tab='Layers':null],['Sheet',()=>tab='Sheet'],['Preview',showPreview]],p&&!p.lock?[[page?'Light':'Effects',()=>tab='Light329'],['Fill',()=>tab='Fill',false,`border-left:5px solid ${paper[p.c]}`],['Size',()=>tab='Size'],['Arrange',()=>tab='Arrange']]:[[p?'Locked':'Tap + Add',null],[p?'Unlock':'Paper',p?()=>change(()=>p.lock=false):()=>tab='Paper']],...(extra.length?[extra]:[])]}finally{$run.rule=$r;$run.thing=$t}}


function tile(label,x,y,w,h,css,fn){let v=$spawnAt($s1, {text:String(label??''),style:`position:absolute;left:${x}px;top:${y}px;width:${Math.max(1,w)}px;height:${Math.max(1,h)}px;box-sizing:border-box;display:flex;align-items:center;justify-content:center;font:600 13px system-ui;line-height:1.2;text-align:center;overflow:hidden;color:${ink};z-index:31;${css};${fn?'':'pointer-events:none'}`,...(fn?{press:{}}:{})});panes.push(v);if(fn){v.rect351=[x,y,w,h];tap.push([v,fn])}return v}
function line(x,y,w,h,items){let u=(w+5)/items.length;items.forEach(([s,fn,on,css],i)=>tile(s,x+u*i,y,u-5,h,`background:${on?mint:fn?'#263344':'#101d30'};color:${on?dark:fn?ink:light};font-size:${u<70?11:u<87?12:14}px;border:1px solid ${on?mint:fn?'#3a526f':'#21344e'};border-radius:11px;${css||''}; &:active{background:#416488}`,fn))}
function draw(switcher){const $r=$run.rule,$t=$run.thing;try{clear();let [l,t,w,h]=canvas.safeArea,page=mode===2
 w=clearWidth(canvas.safeArea)
 for(let cut of canvas.cutouts){if(cut&&cut[0]>l+w*.61&&cut[1]+cut[3]>t&&cut[1]<t+h&&cut[3]>40)w=Math.min(w,cut[0]-l)}
 if(me.builds&&w>490&&h<515)w=Math.min(w,canvas.safeArea[2]-70)
 $run.rule=2;let side=!preview&&(w>=749||h<515&&w>490),m=side?Math.min(325,w*.43):w-16,x=side?l+w-m-10:l+8,rows=preview?[]:rowsFor(switcher)
 let head=preview?51:h<320?51:77,lane=clamp((h-head-15)/(rows.length+(side?0:1.55)),30,53),bottom=side?t+head+9:t+h-6-lane*rows.length
 let available=side?x-l-13:w,contentH=(preview||side?h-8:h-Math.max(3,rows.length)*lane-13)-head
 let prev=frame;frame={x:l+10,y:t+head,w:Math.max(32,available-20),h:Math.max(24,contentH)}
 if(!prev||prev.w!==frame.w||prev.h!==frame.h||prev.x!==frame.x||prev.y!==frame.y){reflow=true;dirty=true}
 tile('',0,0,canvas.width,canvas.height,`z-index:18;background:radial-gradient(ellipse at 40% 25%,#233951,${dark} 85%)`)
 if(game343&&h>500)tile('Hold to steer · collect gold · avoid red',l+5,t+53,w-10,34,'color:#b6ede8');;$run.rule=$r;if(game343){$run.rule=2;line(l+6,t+5,Math.min(w-12,450),40,[...(author351?[['‹ Edit',showPreview]]:[]),[game343.end||'◆ '+game343.got.size+'/'+game343.total,null],['Restart',run343,true]]);$run.rule=$r;}
 else if(preview){if(author351){$run.rule=2;line(l+9,t+5,100,40,[['‹ Edit',showPreview]]);$run.rule=$r;}}
 else{$run.rule=2;line(l+8,t+6,Math.min(w-16,490),43,[[team.titles[mode]+' ▾',team.active()||editText?null:()=>tab='Format'],['Undo',editText?null:()=>history(false)],['Redo',editText?null:()=>history(true)],[team.label(),editText?null:()=>tab='Together',team.active()]])
 let msg=focus||team.members()||(page?'PAGE   /   '+['AUTO','PHONE','WIDE'][device]+'    ·    '+d.list.length+' BLOCKS':'CANVAS   /   600 × 600    ·    '+d.list.length+' LAYERS')
 if(head>56)tile(msg,l+11,t+50,Math.min(w-20,550),23,`justify-content:flex-start;color:${light};font:600 11px system-ui;letter-spacing:.8px`)
 if(side)tile('',x-8,bottom-8,m+16,h-head-10,'background:#0c192c;border:1px solid #354863;border-radius:18px;z-index:30');$run.rule=$r;
 if(editText){let top=side?bottom:Math.max(t+head,bottom-168),end=side?t+h-10:bottom-6;if(side){bottom=t+h-lane-5;end=bottom-6}
 $run.rule=2;editText.style=`position:absolute;top:${top}px;left:${x}px;height:${Math.max(42,end-top)}px;width:${m}px;z-index:39;background:#fbfcff;color:#161f29;border:3px solid ${mint};font:18px/1.4 system-ui;white-space:pre-wrap;overflow:auto;word-break:break-word;padding:10px;border-radius:10px;box-sizing:border-box`;$run.rule=$r;}
 $run.rule=2;rows.forEach((r,i)=>{const $r=$run.rule,$t=$run.thing;try{$run.rule=2;return line(x,bottom+i*lane,m,lane-5,r);}finally{$run.rule=$r;$run.thing=$t}});$run.rule=$r;}}finally{$run.rule=$r;$run.thing=$t}}


function wrap(text,face,size,weight,room){if(!measurer)measurer=new OffscreenCanvas(1,1).getContext('2d')
 measurer.font=`${weight} ${size}px ${face}`
 let limit=Math.max(size*1.2,room*.96),fits=s=>measurer.measureText(s).width<=limit,lines=[]
 for(let para of text.split('\n')){let line='';for(let word of para.split(/\s+/)){if(!word)continue
  if(line&&fits(line+' '+word)){line+=' '+word;continue}
  if(line){lines.push(line);line=''}
  if(!fits(word)){for(let ch of word){if(line&&!fits(line+ch)){lines.push(line);line=''}line+=ch}}else line=word}
  lines.push(line)}return lines}
const measured=new WeakMap()
function compose(){const $r=$run.rule,$t=$run.thing;try{let page=mode===2;boxes=[];width=page?device===2?880:device===1?385:clamp(frame.w,278,850):600
 let gap=page?clamp(width*.044,13,26):0,inset=page?clamp(width*.065,17,68):0,y=inset
 bodyW=width-inset*2
 function lay(p,origin,top,room){const $r=$run.rule,$t=$run.thing;try{
 let pw=page?room*p.w/100:p.w,ph=p.h,txt=writing(p.k),size=p.size||24,pad=0,face=fonts[p.face||0]||fonts[0],line=1.14,weight=730,words=p.text||''
 if(page){if(p.k===9&&p.fluid)ph=pw*.6
 if(txt){let body=p.k===5;line=body?1.44:1.16;weight=body?400:730;pad=p.k===7?16:0
 size*=body?clamp(width/370,.94,1.14):clamp(width/365,.78,1.25)
 let key=[pw,face,size,weight,pad].join('/'),memo=measured.get(p)
 $run.rule=2;if(!memo||memo.key!==key||memo.input!==words){let lines=wrap(words,face,size,weight,pw-2*pad);memo={key,input:words,result:lines.join('\n'),count:lines.length};measured.set(p,memo)}
 words=memo.result;ph=Math.max(ph,memo.count*size*line+pad*2+2);$run.rule=$r;}}
 let o={p,room,x:page?origin+(room-pw)*p.align/2:p.x-pw/2,y:page?top:p.y-ph/2,w:pw,h:ph,size,line,face,pad,weight,words,rot:page?0:p.r+(p.k===8?45:0)}
 boxes.push(o);return top+ph+gap}finally{$run.rule=$r;$run.thing=$t}}
 let items=d.list.filter(p=>!p.hide)
 $run.rule=2;for(let i=0;i<items.length;i++){
  let p=items[i],next=items[i+1]
  if(page&&width>=660&&p.k===9&&p.split&&next&&writing(next.k)){
   
   let room=(bodyW-gap)/2,left=lay(p,inset,y,room),x=inset+room+gap,right=lay(next,x,y,room);i++
   if(next.k===4&&items[i+1]?.k===5)right=lay(items[++i],x,right,room)
   y=Math.max(left,right)
  }else y=lay(p,inset,y,bodyW)
 }
 height=page?Math.max(y+inset-gap,Math.min(540,width*1.3)):600;reflow=false;dirty=true;$run.rule=$r;}finally{$run.rule=$r;$run.thing=$t}}
function base(){return mode===2?frame.w/width:Math.min(frame.w/width,frame.h/height)}
function zoomAt(v,x=frame.x+frame.w/2,y=frame.y+frame.h/2,ax=(x-ox)/px,ay=(y-oy)/px){zoom=clamp(v,1,4);let f=base()*zoom
 panX=frame.x+Math.max(0,frame.w-width*f)/2+ax*f-x;panY=frame.y+Math.max(0,frame.h-height*f)/2+ay*f-y;dirty=true}
function position(x,y,w,h){return `position:absolute;pointer-events:none;left:${x}px;top:${y}px;width:${Math.max(.3,w)}px;height:${Math.max(.3,h)}px;box-sizing:border-box;`}
function makeStage(){resetStage();let node=()=>$spawnAt($s2, {text:'',style:'display:none'})
 layers=boxes.map(node);edge=node();grip=node();scroll=node();dragLabel=node();start=node()
 stage=$spawnAt($s3, {style:'pointer-events:none',scissor:[0,0,1,1],children:[start,...layers,edge,grip,scroll,dragLabel]})}
function paintBox(o,b,x,y,w,h,peer){let p=o.p,k=p.k,txt=writing(k)&&k!==7,bg=paper[p.c],radius=k===1?'50%':p.round?'25%':k===7?'6px':'0',color=txt?bg:contrast(p.c)
 let css=`overflow:hidden;transform:rotate(${o.rot}deg);border-radius:${radius};background:${txt||p.ring||k===9&&!photo(p)?'transparent':bg};`
 if(k===9){css+=`background-image:url("${photo(p)?p.src:art(p)}");background-size:${photo(p)?p.contain?'contain':'cover':'100% 100%'};background-position:center;background-repeat:no-repeat;transform:rotate(${o.rot}deg) scaleX(${p.mirror?-1:1});`}
 if(p.ring)css+=`border:${Math.max(1,Math.min(w,h)*.14)}px solid ${bg};`
 if(writing(k))css+=`display:flex;align-items:center;color:${color};font:${o.weight} ${o.size*px}px/${o.line} ${o.face};white-space:pre-wrap;word-break:break-word;justify-content:${['flex-start','center','flex-end'][p.align]};text-align:${['left','center','right'][p.align]};padding:0 ${o.pad*px}px;${k===4?'letter-spacing:-.024em;':''}`
 if(p.opacity329!=null)css+='opacity:'+clamp(p.opacity329/100,.05,1)+';'
 if(p.sx329||p.sy329||p.blur329||p.glow329){let shadow=`${(p.sx329||0)*px}px ${(p.sy329||0)*px}px ${(p.blur329||0)*px}px #07142aa6`;if(p.glow329)shadow+=`,0 0 ${p.glow329*px}px #ffce68`;css+=(txt?'text-shadow:':'box-shadow:')+shadow+';'}
 if(mode===1&&preview&&!game343&&p.move334)css+=`animation:sheetMotion334 ${p.sec334||2}s ease-in-out infinite;@keyframes sheetMotion334{50%{${p.move334===1?'translate:0 -14px':'scale:1.18'}}}`;if(peer&&!preview)css+='border:2px dashed #ff7051;'
 if(b.text!==o.words)b.text=o.words;b.style=position(x,y,w,h)+css}
function render(one){const $r=$run.rule,$t=$run.thing;try{if(reflow)compose();$run.rule=2;if(!stage||layers.length!==boxes.length){makeStage();one=null}
 let f=frame;px=base()*zoom;let tw=Math.min(width*px,f.w),th=Math.min(height*px,f.h),left=f.x+(f.w-tw)*.5,top=f.y+(f.h-th)*.5
 if(reveal){let o=boxes.find(v=>v.p.id===reveal);if(o){if(o.y*px<panY||o.y*px+Math.min(o.h*px,th)>panY+th)panY=o.y*px-(th-Math.min(th,o.h*px))*.5
 if(o.x*px<panX||(o.x+o.w)*px>panX+tw)panX=(o.x+o.w*.5)*px-tw*.5}reveal=0}
 panX=clamp(panX,0,width*px-tw);panY=clamp(panY,0,height*px-th);ox=left-panX;oy=top-panY
 if(!one){stage.style=position(left,top,tw,th)+`z-index:22;background:${paper[d.bg]};overflow:hidden;`;stage.scissor=[left,top,tw,th]
 start.style=boxes.length||preview?'display:none':position(0,th*.4,tw,52)+'font:600 16px system-ui;text-align:center;color:#8794a6;';start.text='Tap + Add to begin'
 scroll.style=mode===2&&height*px>th+1&&!preview?position(tw-4,panY*th/(height*px),3,th*th/(height*px))+'background:#4e78b3aa;border-radius:3px;':'display:none'}
 let peers=one?[]:team.people();handle=null;edge.style=grip.style='display:none';$run.rule=$r;
 for(let i=0;i<boxes.length;i++){$run.rule=$r;let o=boxes[i],p=o.p;if(one&&one!==p)continue
 let b=layers[i],x=o.x*px-panX,y=o.y*px-panY,w=o.w*px,h=o.h*px
 $run.rule=2;if(game343){if(game343.got.has(p.id)){b.style='display:none';continue}if(game343.p===p){x+=(game343.x-p.x)*px;y+=(game343.y-p.y)*px}}
 if(!o.rot&&(x>tw||y>th||x+w<0||y+h<0)){if(o.visible!==false)b.style='display:none';o.visible=false;continue}o.visible=true
 paintBox(o,b,x,y,w,h,peers.some(t=>t.edition.focus===p.id))
 if(!preview&&sel===p.id){let c=p.lock?'#798590':'#147bd8';edge.style=position(x-2,y-2,w+4,h+4)+`transform:rotate(${o.rot}deg);border:2px solid ${c};box-shadow:0 0 0 1px #ffffffaa;border-radius:3px;`
 if(!p.lock){let a=o.rot*rad,dx=.5*w,dy=.5*h,hx=mode===2&&p.align===2?x:x+dx+dx*Math.cos(a)-dy*Math.sin(a),hy=y+dy+dx*Math.sin(a)+dy*Math.cos(a)
 if(hx>=0&&hy>=0&&hx<=tw&&hy<=th){hx=clamp(hx,9,tw-9);hy=clamp(hy,9,th-9);handle={x:hx+left,y:hy+top,o};grip.style=position(hx-8,hy-8,16,16)+`border:2px solid white;background:${c};border-radius:6px;box-shadow:0 1px 4px #10234d80;`}}};$run.rule=$r;};$run.rule=$r;
 let g=gesture;$run.rule=2;if(g?.moved&&g.p&&(g.resize||mode===1)){dragLabel.text=g.resize?`${g.p.w}${mode===2?'%':''} × ${g.p.h}`:`${g.p.x} , ${g.p.y}`;dragLabel.style=position(tw/2-56,8,112,28)+'background:#0c1c32ea;color:white;border-radius:9px;font:600 13px monospace;display:flex;align-items:center;justify-content:center;'}else dragLabel.style='display:none'
 dirty=false;$run.rule=$r;}finally{$run.rule=$r;$run.thing=$t}}
function hit(x,y){for(let i=boxes.length-1;i>=0;i--){let o=boxes[i],dx=(x-ox)/px-o.x-o.w/2,dy=(y-oy)/px-o.y-o.h/2,c=Math.cos(o.rot*rad),s=Math.sin(o.rot*rad),u=dx*c+dy*s,v=dy*c-dx*s
 if(o.p.k===1&&Math.hypot(u/o.w,v/o.h)>.51)continue
 if(Math.abs(u)<=o.w/2+2/px&&Math.abs(v)<Math.max(o.h/2,6/px))return o}}
function within(x,y){return x>=frame.x&&x<=frame.x+frame.w&&y>=frame.y&&y<=frame.y+frame.h}
function begin(x,y){lastScroll=0;let resize=!preview&&handle&&Math.hypot(handle.x-x,handle.y-y)<=20,o=resize?handle.o:hit(x,y),p=o?.p,edit=!preview&&p&&!p.lock&&(resize||mode===1)
 gesture={x,y,o,p:edit?p:null,resize,old:sel,state:edit?{...p}:null,u:panX,v:panY,f:px,w:o?.w,h:o?.h}
 if(!preview&&p&&mode===1&&p.id!==sel){sel=p.id;dirty=true}}
function cancel(){const $r=$run.rule,$t=$run.thing;try{let g=gesture;if(!g)return;$run.rule=2;if(g.b){Object.assign(g.p,g.state);if(g.state.fluid===undefined)delete g.p.fluid;reflow=true}
 if(g.old!==undefined)sel=g.old;gesture=null;repaint();$run.rule=$r;}finally{$run.rule=$r;$run.thing=$t}}
function move(g,dx,dy){let p=g.p,s=g.state,x=dx/g.f,y=dy/g.f
 if(!g.b)g.b=json(d)
 if(g.resize){let r=g.o.rot*rad,c=Math.cos(r),sn=Math.sin(r),dw=c*x+sn*y,dh=c*y-sn*x
 if(mode===2){p.w=clamp(Math.round(s.w+dw*100/g.o.room*(p.align===1?2:p.align===2?-1:1)),20,100);if(Math.abs(dh)>3){p.h=clamp(Math.round(g.h+dh),2,600);if(p.k===9)p.fluid=false}reflow=true;dirty=true;return}
 p.w=clamp(Math.round(s.w+dw),8,600);p.h=clamp(Math.round(s.h+dh),2,600)
 p.x=clamp(Math.round(s.x+((p.w-s.w)*c-(p.h-s.h)*sn)*.5),0,600);p.y=clamp(Math.round(s.y+((p.w-s.w)*sn+(p.h-s.h)*c)*.5),0,600)
 }else{let n=snap?10:1,round=v=>clamp(Math.round(v/n)*n,0,600);p.x=round(s.x+x);p.y=round(s.y+y)}
 Object.assign(g.o,{x:p.x-p.w/2,y:p.y-p.h/2,w:p.w,h:p.h});render(p)}
function touch(){const $r=$run.rule,$t=$run.thing;try{let x=pointer.x,y=pointer.y,down=pointer.down,second=pointers[1],g=gesture
 if(ignore){was=down;if(!down&&!second?.down)ignore=false;return}
 if(pointer.wheel&&!g){if(mode===1||root.draft.ctrl.held){if(within(x,y))zoomAt(zoom*Math.exp(-pointer.wheel*.0018),x,y)}else{panY+=pointer.wheel*.85;dirty=true}lastScroll=0}
 $run.rule=2;if(second?.down&&down&&(g||within(x,y))){let u=(x+second.x)/2,v=(y+second.y)/2,r=Math.max(10,Math.hypot(second.x-x,second.y-y))
 if(!g?.pinch){cancel();lastScroll=0;gesture={pinch:true,z:zoom,r,ax:(u-ox)/px,ay:(v-oy)/px}}else zoomAt(g.z*r/g.r,u,v,g.ax,g.ay)
 }else if(g?.pinch){ignore=true;gesture=null;repaint()}
 else if(down&&!was&&within(x,y))begin(x,y)
 else if(g){let dx=x-g.x,dy=y-g.y
 if(!down){gesture=null;if(g.b)save(g.b,g.old);if(!g.moved&&!preview){if(g.o)sel=g.o.p.id;else select(0);tab='';focus=''}repaint()}
 else if(g.moved||Math.hypot(dx,dy)>5){g.moved=true
 if(g.p)move(g,dx,dy);else {panX=g.u-dx;let next=g.v-dy;lastScroll=mode===2&&pointer.touch?clamp(next-panY,-34,34):0;panY=next;dirty=true}}}
 else if(!down&&Math.abs(lastScroll)>.4){panY+=lastScroll;lastScroll*=.85;dirty=true}
 was=down;$run.rule=$r;}finally{$run.rule=$r;$run.thing=$t}}
let author351=false
export function sheet(t,m,switcher){const $r=$run.rule,$t=$run.thing;try{author351=!!t.edit351;if(mode!==m){shut();read(t,m)}if(t.sheet351!==author351||!author351&&!preview){t.sheet351=author351;if(author351&&preview)showPreview();if(!author351&&!preview){$run.rule=2;if(gesture)cancel();;$run.rule=$r;if(editText)done(false);if(mode===1&&d.list.some(o=>o.role343===1)&&d.list.some(o=>o.role343===5))run343();if(!preview)showPreview()}}
 $run.rule=2;let next=team.tick(t,m,d,sel,!gesture&&!editText);if(next)setDoc(next)
 if(me.builds){let v=piece(),o=boxes.find(b=>b.p===v);target286({medium:mode,id:v&&!v.hide?v.id:0,name:v?title(v):'',rect:o?[o.x,o.y,o.w,o.h]:null,hide:!!(preview||editText||gesture)})}
 let status=team.label();if((team.busy()||status==='Conflict'||status==='Review')&&!editText&&!gesture){if(preview)showPreview();tab='Together'}
 let key=[...canvas.safeArea,...canvas.cutouts,tab,preview,status,team.revision(),team.members(),gesture?.old??sel,focus].join('|');if(cache!==key){draw(switcher);cache=key;dirty=true}
 if(dirty)render()
 let hit350=!editText&&hints350(t.draft,tap);if(hit350===true)return;for(let [b,fn] of tap)if((b===hit350||b.press?.pressed||author351&&t.tap351&&((x,y,w,h)=>t.tap351[0]>=x&&t.tap351[0]<x+w&&t.tap351[1]>=y&&t.tap351[1]<y+h)(...b.rect351))&&!gesture){if(team.busy()&&!['Keep room','Use mine','Retry','Leave live','Discard unsent edits'].includes(b.text))return;sound('cdn/sfx-small-mechanical-switch-click.mp3',null,{gain:.24});focus='';lastScroll=0;fn();repaint();was=true;return}
 if(team.busy()&&!gesture&&!editText)return
 if(editText){if(t.draft.backKey.pressed)done(false);else if(t.draft.applyKey.pressed&&!t.draft.panKey.held)done(true);return}
 if(author351&&(t.input351||t.draft).backKey.pressed){if(gesture)cancel();if(preview)showPreview();else{tab='';focus='';select(0)}repaint();return}
 if(!preview&&!gesture&&t.draft.ctrl.held&&t.draft.undoKey.pressed)history(t.draft.panKey.held)
 if(game343)step343();else touch();if(dirty)render();$run.rule=$r;}finally{$run.rule=$r;$run.thing=$t}}

export function keyMode352(){return shown350}

;$run.rule=2;$module("sheet.js",$m,{"game":true});
