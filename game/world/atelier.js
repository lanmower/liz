import{destroy,havingAt as $havingAt,module as $module,spawnAt as $spawnAt,time}from"../../spawn/core/world.mjs";import{canvas,pointer}from"../../spawn/device/device.mjs";import{mainCamera}from"../../spawn/draw/gpu.mjs";import{me}from"../../spawn/net/players.mjs";import{run as $run,site as $site}from"../../spawn/core/run.mjs";import*as $m from"./atelier.js";$run.rule=3;const $s0=$site("atelier.js",23,0),$s1=$site("atelier.js",26,1),$s2=$site("atelier.js",27,2),$s3=$site("atelier.js",34,3),$s4=$site("atelier.js",50,4),$s5=$site("atelier.js",51,5),$s6=$site("atelier.js",53,6),$s7=$site("atelier.js",59,7),$s8=$site("atelier.js",60,8),$s9=$site("atelier.js",79,9),$s10=$site("atelier.js",91,10);
import {sound} from "./sound/sound.js"
import "./fixDesk.js"
import "./beautyRequest.js"
import "./studioRequest.js"
import "./remixRequest.js"
let desk344
import "./builderTrace.js"
let focus,button,drag,open=false,boxes=[],routes=[],stamp='',route,request,notice='',until=0,active=false
const click=()=>sound('cdn/sfx-small-mechanical-switch-click.mp3',null,{gain:.26})
const cube=`url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 36 36' fill='none' stroke='%23272017' stroke-linecap='round' stroke-linejoin='round' stroke-width='2.55'%3E%3Cpath d='M18 3 32 11V26L18 34 4 26V11ZM4 11 18 19 32 11M18 19V34M11 7 25 15'/%3E%3C/svg%3E") center/26px 26px no-repeat`
export function target286(value){if(focus&&open&&(focus.medium!==value.medium||focus.id!==value.id)){open=false;clear()}focus=value}
function clear(){for(let v of boxes)destroy(v);boxes=[];routes=[];stamp=''}
function tell(s){notice=s;until=time.now+3;stamp=''}
function label(){return focus?.name||'Select a piece'}
function liveShot(){let f=focus;if(!f?.id)return null
 if(f.medium!==0&&!f.rect)return null
 if(f.medium!==0)return JSON.stringify({workspace:f.medium===1?'2D canvas':'Static page',layer:f.id,kind:f.name,rect:f.rect,viewport:[canvas.width,canvas.height],time:time.now})
 let cam=mainCamera,p=cam?.at,r=cam?.rotation;if(!p||!r||!(cam.camera>0)||!f.at||Math.hypot(p.x-f.at[0],p.y-f.at[1],p.z-f.at[2])<.001)return null
 return JSON.stringify({mode:active?'pin only':'start',piece:f.id,asset:{center:f.at,size:f.size},at:[p.space,...f.at],camera:{from:[p.x,p.y,p.z],aim:f.at,fov:cam.camera,size:[canvas.width,canvas.height],source:'observed'},rotation:[r.x,r.y,r.z],time:time.now})}
function submit(t,kind,scope352){const $r=$run.rule,$t=$run.thing;try{if(!me.builds||request||(!focus?.id&&kind!=='studioRequest'&&kind!=='beautyRequest'&&!scope352?.source))return;let shot=liveShot();if(scope352)shot=JSON.stringify({...scope352,view:shot?JSON.parse(shot):null});if(!shot){tell('Use a perspective view');return}
 route=kind||(focus.medium?'sheetRequest':active?'fixPin':'fixRequest')
 if(![...$havingAt($s0, 'fixDesk')].length){tell('Workshop still starting');return}
 
 if(t.preview286){t.envelope286={route,shot};tell('Preview only');return}
 $run.rule=2;request=$spawnAt($s1, {player:me,[route]:{to:me,wake:kind==='studioRequest'||kind==='beautyRequest'||!active,shot},ends:time.now+120});tell('Sending…');$run.rule=$r;}finally{$run.rule=$r;$run.thing=$t}}
function pairInEditor(){return [...$havingAt($s2, 'player','draft')].some(p=>p.player===me&&p.edit351&&!p.testing)}
function draw(t,x,y,l,a,w,h){const $r=$run.rule,$t=$run.thing;try{if(!open){if(boxes.length)clear();return}let shown=time.now<until?notice:'',f=focus,sub=f?.id?label()+'    /    #'+f.id:'Select an object or layer',flat=!!f?.medium,enabled=!!liveShot(),key=[x,y,w,h,active,open,sub,flat,shown,enabled,!!request,t['mods/gm7/fab'].result].join('|');if(key===stamp)return;$run.rule=2;clear();stamp=key;if(!open)return
 let width=Math.min(292,w-82),height=flat?226:Math.min(h-10,330),X=x>l+w*.5?Math.max(l+6,x-width-7):Math.min(l+w-width-58,x+55),Y=Math.max(a+5,Math.min(y-51,a+h-height-5))
 if(!flat&&w>1000&&h>540&&x>l+w-410){X=l+w-435-width;Y=Math.max(a+70,Y)}
 if(!flat&&w<540&&h>650&&y<a+185)Y=a+167
 if(flat&&h<540)Y=Math.min(a+h-height-5,Math.max(a+55,Y))
 if(X<x+46&&X+width>x&&Y<y+46&&Y+height>y-50){if(y+height+57<=a+h)Y=y+52;else if(y-height-55>=a)Y=y-height-55;else {X=l+6;width=w-70;Y=Math.max(a+3,Math.min(Y,a+h-height-3))}}
 function plate(text,u,v,W,H,css,fn){const $r=$run.rule,$t=$run.thing;try{$run.rule=2;let b=$spawnAt($s3, {text,style:`position:absolute;left:${X+u}px;top:${Y+v}px;width:${W}px;height:${H}px;display:flex;justify-content:center;align-items:center;color:#eef5ff;font:600 13px system-ui;line-height:1.12;text-align:center;border-radius:11px;overflow:hidden;z-index:72;${css}`,...(fn?{press:{}}:{})});boxes.push(b);if(fn)routes.push([b,fn]);return b}finally{$run.rule=$r;$run.thing=$t}}
 plate('',0,0,width,height,'background:linear-gradient(145deg,#22364c,#0c1525 70%);border-radius:19px;border:1px solid #88b7d055;box-shadow:0 12px 26px #050e1d88;z-index:71',()=>{})
 plate('WORKSHOP',14,7,width-64,35,'letter-spacing:1.8px;font:800 12px system-ui;justify-content:flex-start;color:#d8ecff')
 plate('×',width-47,4,42,38,'font-size:20px;color:#b6cde2',()=>{open=false})
 let gm=t['mods/gm7/fab'],busy=gm.send||gm.result===1
 plate(busy?'GM   ·   Sending…':'GM   /   Work through Notes',10,46,width-20,46,`background:${busy?'#92b69e':'#c1ff8c'};color:#102619;font-weight:800;`,busy?null:()=>{const $r=$run.rule,$t=$run.thing;try{$run.rule=2;gm.send=true;gm.result=1;open=false;$run.rule=$r;}finally{$run.rule=$r;$run.thing=$t}})
 plate('BUILDER     ·     '+(flat?'VISUAL REVIEW':active?'PIN ONLY':'ASSET REVIEW'),12,100,width-24,23,'letter-spacing:1.1px;font-size:10px;color:#ffd797;justify-content:flex-start')
 plate(sub,13,123,width-26,24,'justify-content:flex-start;font-size:14px')
 plate(shown||(request?'Sending…':active&&enabled?'Add to review':enabled?'Review selection':'Select a visible piece'),10,151,width-20,44,`background:${enabled||shown?'#ffce81':'#314054'};color:${enabled||shown?'#352415':'#b9c8d7'};font-weight:800;`,shown||request||!enabled?null:()=>{const $r=$run.rule,$t=$run.thing;try{$run.rule=2;return submit(t);}finally{$run.rule=$r;$run.thing=$t}})
 if(!flat){let gap=(width-26)/2,style='background:#244567;border:1px solid #669aca77;',d=Math.min(47,(height-199)/2)
 plate('Assets',10,199,gap,d-3,style,()=>{const $r=$run.rule,$t=$run.thing;try{$run.rule=2;if(pairInEditor()){open=false;focus.work?.()}else tell('Open Assets in God mode');$run.rule=$r;}finally{$run.rule=$r;$run.thing=$t}})
 plate(f.hide?'God mode tools':'Beautify',16+gap,199,gap,d-3,style,()=>{if(f.hide)tell('Open main inspector in God mode');else{open=false;f.beauty?.()}})
 plate('Builder · Preview remix',10,199+d,width-20,d-3,'background:#473a30;color:#ffda98;',enabled&&!request?()=>{const $r=$run.rule,$t=$run.thing;try{$run.rule=2;return submit(t,'remixRequest');}finally{$run.rule=$r;$run.thing=$t}}:null)
 if(height>312)plate('New visual draft only · no swap',5,295,width-10,25,'color:#aec6db;font-size:11px')
 }else plate(flat?'Sends layer bounds, not text':!enabled&&f?.id?'Use perspective for 3D review':'Sends this view and selection',8,196,width-16,24,'color:#adc4db;font-size:11px');$run.rule=$r;
}finally{$run.rule=$r;$run.thing=$t}}
export function step(){const $r=$run.rule,$t=$run.thing;try{desk344=[...$havingAt($s4, "mods/hotmesh/desk")][0];if(desk344)desk344.hmStudioDock=true;$run.rule=2;if(!me?.builds){if(button){destroy(button);button=null};clear();open=false;drag=null;return}
 let t=[...$havingAt($s5, 'mods/gm7/fab','player')].find(v=>v.player===me);if(!t){if(button){destroy(button);button=null}clear();return}
 let s=t['mods/gm7/fab'],[l,a,w,h]=canvas.safeArea
 let pair352=[...$havingAt($s6, 'draft','player')].find(q=>q.player===me)
 let hidden=!!desk344?.['mods/hotmesh/desk']?.active||h<185||w<215
 if(!focus)focus={medium:0,id:0}
 
 t.atelier=hidden?'hidden':'paired'
 if(t.preview286===undefined)t.preview286=false
 if(!button)button=$spawnAt($s7, {press:{},text:'',style:'display:none'})
 active=[...$havingAt($s8, 'builderTrace')].some(v=>v.builderTrace.running)
 if(request){if(!request[route]){request=null;tell('No reply · check chat')}else if(request[route].done){tell(request[route].error?'Not sent · retry':'Sent · check chat');request=null}}
 if(hidden){button.style='display:none';open=false;drag=null;clear();return}
 let W=Math.max(1,w-64),H=Math.max(1,h-114),x=l+9+(s.placed?s.u*W:W),y=a+9+(s.placed?s.v*Math.max(1,h-72):w>800?0:60)
 if(w<620&&h>540&&x+46>l+w-100&&!s.placed)y=Math.max(y,a+110);if(w<620&&h>540&&x+46>l+w-100&&s.placed&&s.v*(h-72)<65)y=a+115;y=Math.min(a+9+H,y);for(let c of canvas.cutouts)if(c&&c[3]>48&&c[0]>l+w*.52&&x+46>c[0]-3&&y<c[1]+c[3]&&y+96>c[1])x=c[0]-50
 let dock350=w>900&&h>540&&x>l+w-475&&!drag
 if(dock350){x=l+w-56;y=a+7}if(w<620&&h>540&&!drag&&x>l+w-135){x=l+w-54;y=a+62}
 if(button.press.pressed&&!pair352?.edit351)drag={x,y,sx:pointer.x,sy:pointer.y}
 if(drag){let dx=pointer.x-drag.sx,dy=pointer.y-drag.sy
 if(button.press.held&&Math.hypot(dx,dy)>7)drag.moved=true
 if(drag.moved&&button.press.held){open=false;s.placed=true;s.u=Math.min(1,Math.max(0,(drag.x+dx-l-9)/W));s.v=Math.min(H,Math.max(0,drag.y+dy-a-9))/(h-72)}
 if(!button.press.held){if(!drag.moved){click();if(pair352?.edit351&&focus?.work&&!focus.hide){open=false;focus.work()}else open=!open}drag=null}}
 if(open&&pointer.down){open=false;clear()}
 for(let [b,fn] of routes)if(b.press.pressed){click();fn();break}
 t.dock286=[x,y];button.text=request?'…':'';button.style=`position:absolute;left:${x}px;top:${y+50}px;width:46px;height:46px;display:grid;place-items:center;background:${request?'':cube+' '}${open?'#ffe4b9':'#ffcd7b'};color:#292010;border:${open?'3px solid #fff7da':'2px solid #1d2939'};border-radius:50%;box-shadow:0 3px 10px #030a1675,inset 0 -2px #38230833;font:900 14px system-ui;z-index:75;touch-action:none;`
 draw(t,x,y+50,l,a,w,h);$run.rule=$r;}finally{$run.rule=$r;$run.thing=$t}}

export function studio352(route,scope){const $r=$run.rule,$t=$run.thing;try{
 if(!me.builds)return 'Builders only'
 let t=[...$havingAt($s9, 'mods/gm7/fab','player')].find(q=>q.player===me)
 if(!t||!focus)return 'Workshop not ready'
 if(request||t['mods/gm7/fab'].send||t['mods/gm7/fab'].result===1)return 'Request in progress'
 if(active&&route==='remixRequest')return 'Builder is busy'
 $run.rule=2;if(route==='review'){if(!liveShot())return 'Use a visible perspective view';submit(t)}else submit(t,route,scope)
 return t.preview286?'Preview only':request?'Sending…':notice||'Not sent'
}finally{$run.rule=$r;$run.thing=$t}}
export function status352(){return request?'Sending…':notice}


export function fab352(d){const $r=$run.rule,$t=$run.thing;try{
 if(!me.builds)return false
 let t=[...$havingAt($s10, 'mods/gm7/fab','player')].find(v=>v.player===me)
 if(!t?.dock286||t.atelier!=='paired'){d.dockDrag352=null;return false}
 let [x,y]=t.dock286,s=t['mods/gm7/fab'],p=d.mouse351
 if(d.tap351&&p.x>=x&&p.x<x+46&&p.y>=y&&p.y<y+96)d.dockDrag352={x,y,px:p.x,py:p.y,amber:p.y>=y+49}
 let q=d.dockDrag352;if(!q)return false
 let dx=p.x-q.px,dy=p.y-q.py
 if(Math.hypot(dx,dy)>7)q.moved=true
 $run.rule=2;if(q.moved){let [l,a,w,h]=canvas.safeArea;s.placed=true;t.moved352=true;s.u=Math.min(1,Math.max(0,(q.x+dx-l-9)/(w-64)));s.v=Math.min(h-114,Math.max(0,q.y+dy-a-9))/(h-72)}
 if(!p.down){d.dockDrag352=null
 if(!q.moved){click();if(q.amber){if(!d.testing&&focus?.medium===0)focus.work?.();else open=!open}
 else if(!s.send&&s.result!==1&&!request){if(t.preview286)t.envelope286={route:'gm'};else{s.send=true;s.result=1}}}}
 d.tap351=null;p.down=false;p.buttons=0;return true
}finally{$run.rule=$r;$run.thing=$t}}

;$run.rule=2;$module("atelier.js",$m,{"step":"tool","game":true});
