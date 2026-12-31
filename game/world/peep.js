import{destroy,havingAt as $havingAt,module as $module,spawnAt as $spawnAt,time}from"../../spawn/core/world.mjs";import{me,room}from"../../spawn/net/players.mjs";import{page,pointer}from"../../spawn/device/device.mjs";import{mainCamera}from"../../spawn/draw/gpu.mjs";import{run as $run,site as $site}from"../../spawn/core/run.mjs";import{runs as $runs}from"../../spawn/net/authority.mjs";import*as $m from"./peep.js";$run.rule=3;const $s0=$site("peep.js",50,0),$s1=$site("peep.js",56,1),$s2=$site("peep.js",75,2);

import {sound} from "./sound/sound.js"
import {wake} from "./lastlineaudio.js"
export const schema={glimpse:'f32'}
export const local=['glimpse']
export const attributes={slit:'float32x2'}
export function mesh(m){
 function edge(x,y,z,u,v){m.vertex(x,y,z,u,v)}
 for(let i=0;i<16;i++){
  function pt(j,k){let u=j/16,x=(u-.5)*.68;return [x,-.015+Math.min(.014,1.3*x*x),(.5-k)*.248,u,k]}
  let a=pt(i,0),b=pt(i,1),c=pt(i+1,1),d=pt(i+1,0);for(let p of [a,b,c,a,c,d])edge(...p)
 }
}
export const shader=`
struct VertexOutput{at:vec3f,uv:vec2f}
fn vertex(v:VertexInput,k:Thing)->VertexOutput{return VertexOutput(toWorld(v.at,k),v.slit);}
fn fragment(c:VertexOutput)->vec4f{
 let live=peep_glimpse(c.thing);
 if(live<=0.){return vec4f(.00032,.00021,.00017,1.);}
 // Register her eyes with the opening, not the deeper backing board.
 let slope=(camera.at.xz-c.at.xz)/max(.55,c.at.y-camera.at.y);
 let q=(c.uv-.5)*vec2f(.68,.248)+slope*vec2f(.056,-.056);
 let coord=vec2f(q.x+.064*q.y,q.y-.064*q.x);
 let uv=(vec2f(668.,218.)+coord*vec2f(333.,362.))/vec2f(1344.,756.);
 let face=cryFace(uv).rgb;
 let border=(1.-smoothstep(.156,.303,abs(q.x)))*(1.-smoothstep(.047,.097,abs(q.y)));
 let eye=1.-smoothstep(.01,.036,length(vec2f(abs(coord.x)-.111,coord.y*1.72)));
 let sk=vec3f(.61,.73,.87)*face*(.31+eye*.56);
 return vec4f(vec3f(.00032,.00021,.00017)+sk*border*live,1.);
}`
export function rebate(B,S,R){
 const x=-3.1,z=6.93,h=3.50
 S('bo',1.22,.71)
 
 B(-3.25,3.31,6.59,2.5,.53,.148,'#473429',.005)
 B(-3.25,3.155,6.677,2.5,.093,.11,'#674b36',.009)
 for(let s of [-1,1]){
  B(x+s*.789,h,z,.952,.147,.694,'#57402f',.007)
  B(x,h,z+s*.221,.645,.147,.247,'#4b372a',.006)
  B(x+s*.313,h-.059,z,.026,.063,.215,'#311e14',.005)
  B(x,h-.068,z+s*.109,.642,.027,.042,'#815d40',.006)
  for(let f of [-1,1])R([x+s*.385,h-.07,z+f*.119],[x+s*.385,h-.08,z+f*.119],'#40332a',.013,.009,7)
 }
}
const thunder='cdn/sfx-lightning-strike-overhead-sharp-thunder-crack-rolling-for-five-seconds.mp3'
let preview
function hidePreview(){const $r=$run.rule,$t=$run.thing;try{$run.rule=2;if(preview){destroy(preview);preview=null};$run.rule=$r;}finally{$run.rule=$r;$run.thing=$t}}
export function overhead(p,q,hand,active,ask,h){const $r=$run.rule,$t=$run.thing;try{
 for(const t of $havingAt($s0, 'peep')){let $g0=$run.rule=$runs($run.thing=t);
  const now=time.now
  $run.rule=2;if(t.peekAt!==undefined){
   const elapsed=now-t.peekAt
   if(elapsed>=.84&&!t.bolt){
    t.bolt=true;t.peep.glimpse=me.reduceFlashing?1.25:2.35
    $spawnAt($s1, {slitFlash:true,at:[1,-3.02,-1.39,62.32],passable:true,color:[.91,.052,241],'light/lamp':{intensity:me.reduceFlashing?3:22,range:4.8,castShadow:false},ends:now+.34})
    sound(thunder,null,{from:.235,gain:.32})
    if(active){ask(24,q);page.moment('I looked up. She was already watching.',10,8)}
    t.goneAt=now+.105
   }
   if(t.bolt&&now>=t.goneAt){
    t.peep.glimpse=0;t.peekAt=undefined;t.bolt=false;t.heldSince=undefined;t.restUntil=now+3.2
    sound(wake,null,{gain:.19,rate:.86})
   }
   return
  }
  const director=room.build&&me.builds
  if((!director&&(!active||hand.sawSlit))||!mainCamera?.rotation||now<t.restUntil){hidePreview();t.heldSince=undefined;return}
  const a=mainCamera.at,b=mainCamera.rotation,x=t.at.x-a.x,y=t.at.y-a.y,z=t.at.z-a.z
  const aligned=a.space===1&&a.y< -1.54&&a.y> -3.6&&a.x< -1.99&&a.x> -4.45&&a.z>61.79&&a.z<63.59&&
   (y*Math.sin(b.x)-Math.cos(b.x)*(Math.sin(b.y)*x+Math.cos(b.y)*z))>.949*Math.hypot(x,y,z)
  if(!aligned){t.heldSince=undefined;hidePreview();return}
  t.heldSince??=now
  if(director){
   if(!preview)preview=$spawnAt($s2, {text:pointer.touch?'Preview scare':'E  ·  Preview scare',press:{},style:'position:absolute;left:50%;top:65%;transform:translateX(-50%);padding:12px 17px;border:1px solid #cbad7359;border-radius:3px;background:#100e0bdd;color:#e6d3b2;font:15px Georgia,serif;white-space:nowrap'})
   if(!preview.press.pressed&&!h.use.pressed)return
   hidePreview()
  }else{
   if(now-t.heldSince<.074)return
   hand.sawSlit=true
  }
  t.peekAt=now;t.peep.glimpse=1.12
  sound('cdn/sfx-woman-drawing-in-a-sharp-rasping-breath.mp3',[1,t.at.x,t.at.y-.15,t.at.z],{gain:.53,rate:.85});$run.rule=$g0;
 };$run.rule=$r;$run.thing=$t;
}finally{$run.rule=$r;$run.thing=$t}}

;$run.rule=2;$module("peep.js",$m,{"game":true});
