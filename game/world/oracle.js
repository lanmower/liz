import{me}from"../../spawn/net/players.mjs";import{destroy,havingAt as $havingAt,module as $module,spawnAt as $spawnAt,time}from"../../spawn/core/world.mjs";import{adds as $adds,run as $run,site as $site}from"../../spawn/core/run.mjs";import*as $m from"./oracle.js";$run.rule=3;const $z=(v)=>{$run.add=0;return v};const $s0=$site("oracle.js",41,0),$s1=$site("oracle.js",45,1),$s2=$site("oracle.js",47,2),$s3=$site("oracle.js",48,3),$s4=$site("oracle.js",49,4),$s5=$site("oracle.js",51,5),$s6=$site("oracle.js",58,6);
import {build,material} from "./mesh/mesh.js"
import {sound} from "./sound/sound.js"
export {attributes} from "./mesh/mesh.js"
export const schema='bool'
function enamel(){let c=new OffscreenCanvas(1024,256),p=c.getContext('2d');p.fillStyle='#681820';p.fillRect(0,0,1024,256);p.textAlign='center';p.fillStyle=p.strokeStyle='#ffdd97';p.lineWidth=5;p.strokeRect(11,11,1002,234);p.font='bold 124px Georgia, serif';p.fillText('MISS FORTUNE',512,142,930);p.font='bold 50px serif';p.fillText('✦   YOUR FATE   •   ONE PENNY   ✦',512,215,920);return c}
export const textures={pennyInk:{source:enamel()}}
export const shader=material({},textures,0,{fragment:`let p=c.local;let u=vec2f(p.x+p.z,p.y);let f=bellNoise(u*95.);let rust=smoothstep(.51,.75,.32*f+.42*bellNoise(u*vec2f(17.,2.4))+.26*bellNoise(u*4.));s.color=mix(s.color*(.62+.47*f),vec3f(.098,.034,.018)*f,rust)*(.27+.73*smoothstep(.08,.75,p.y));s.roughness=.34+.6*rust;s.emissive+=s.color*vec3f(.24,.19,.14);`})
export function mesh(m){build(m,g=>{
const gold='#d59443',red='#811822',ink='#230f11',blue='#115059',iv='#ffdfab',pi=Math.PI
function M(c,e=0){return g.color(c).metalness(c===gold?.61:0).emissive('#ffb953',e)}
function B(c,x,y,z,w,h,d,r=.013){M(c).box([x-w/2,y-h/2,z-d/2],[x+w/2,y+h/2,z+d/2],r)}
function O(c,x,y,z,r,e=0){M(c,e).sphere([x,y,z],r,9)}
B(blue,0,.46,0,3,.92,3);B(blue,0,1.68,-1.44,3,1.53,.12)
for(let y of [.1,.86,.96,2.52,3.23])B(y===.96||y===3.23?gold:ink,0,y,0,3.21,y===.96?.07:.13,3.2)
for(let s of [-1,1]){
 B(blue,1.4*s,1.68,0,.21,1.6,3)
 for(let i=0;i<9;i++)B(i%3?red:ink,s*1.515,1.63,-1.31+i*.33,.05,1.67,.3)
 for(let z of [-1.4,1.41]){g.save().translate(1.33*s,0,z);M(gold).lathe([[.16,.95],[.16,1.16],[.1,1.25],[.13,1.32],[.073,2.21],[.17,2.36],[.17,2.58]],14);g.restore();O(gold,s*1.33,3.43,z,.13)}
 for(let i=0;i<9;i++){O(i===3?ink:iv,s*1.34,1.14+i*.15,1.55,.048,i===3||i===7?0:4);B(gold,s*1.5,1.31+i*.14,-1.39,.1,.04,.13)}
 
 M(red).parametric((u,v)=>[s*(1.24-u*(.68-.45*Math.sin(v*3.6))),1+v*1.52,.63+.074*Math.sin(36*u)+.22*v],36,12)
 M(gold).tube([[s*1.26,1.61,.7],[s*.99,1.57,.93],[s*.94,1.47,.89],[s*.96,1.24,.95]],.034,7)
 for(let i=0;i<3;i++){let x=s*(.54+i*.345);B(red,x,.48,1.505,.32,.59,.08);g.save().translate(x,.48,1.56).rotate(0,0,.785);B(gold,0,0,0,.18,.18,.048);g.restore()}
}
B(red,0,2.88,0,3.12,.65,3.11);B(gold,0,2.87,1.55,2.91,.66,.11)
g.save().translate(0,2.87,1.62).rotate(0,0,-.019);M('#fff',.14).texture('pennyInk').quad([-1.41,-.29,0,0,1],[1.41,-.29,0,1,1],[1.41,.29,0,1,0],[-1.41,.29,0,0,0]);g.restore()
for(let i=-9;i<=9;i++){let t=i/9;O(iv,i*.167,2.48,1.61,.046,i===-7||i===2?0:5);let h=3.32+.59*(1-t*t)**2;B(i%2?red:blue,i*.15,(h+3.25)/2,1.36,.15,h-3.25,.14);O(gold,i*.15,h,1.39,.078);O(iv,i*.15,h,1.45,.044,i%5?3:0)}
O(gold,0,3.59,1.53,[.28,.23,.063]);O(ink,0,3.59,1.59,[.129,.15,.041]);O(iv,-.03,3.64,1.635,.029,4)
B(gold,0,.53,1.57,.64,.47,.15);B(ink,0,.64,1.65,.048,.143,.03);B(ink,0,.425,1.653,.49,.062,.03);B(iv,0,.41,1.72,.36,.013,.17,.003)

M(red).sphere([0,1.05,.34],[.48,.44,.39],20)
for(let i=0;i<18;i++){let a=2*pi*i/18;O(iv,.29*Math.sin(a),1.37,.42+.21*Math.cos(a),[.09,.07,.12]);}
for(let s of [-1,1]){M(blue).tube([[s*.29,1.27,.44],[s*.52,1.11,.72],[s*.34,1.13,1.07]],[.15,.13,.082],12);O(iv,s*.3,1.13,1.08,.091);for(let i=0;i<4;i++)M(iv).tube([[s*.31,1.16,1.04+i*.036],[s*.235,1.17,1.04+i*.036],[s*.195,1.12,1.04+i*.036]],.021,7)}
M('#72d4d8').emissive('#55ffff',.63).sphere([0,1.15,1.06],.192,20)
})}
const slips=[['THE WIDOW','If you hear wedding bells, run. Your bride has been waiting since 1863 and the dog has buried most of her.'],['THE EMPEROR','If a pig offers you a lift, accept. It’s the last time you’ll be on top of the food chain.'],['THE LOVERS','If you kiss a stranger tonight, count your teeth. You should not have quite that many.'],['THE CHARIOT','If the horse asks for directions, lie. It’s driving your hearse.'],['THE MOON','If you wake with four feet, try not to win the show. First prize is a very hot bath and an apple.'],['THE TOWER','If the ninth bell rings twice, look down. Your shadow has handed in its notice.'],['THE FOOL','If you see your double, applaud. It’s got the part. You can go home now.']]
let doll,hint,paper,start=-20,bang=false,read=false,index=0
export function step(t,dt=$run.dt){const $r=$run.rule,$t=$run.thing;try{
 let b,h,f,k
 for(let a of $havingAt($s0, 'player','at','motion/move'))if(a.player===me)b=a
 if(!b)return
 let x=b.at.x-44.5,z=b.at.z-102,nearby=b.at.space===1&&x>0&&x<3&&Math.abs(z)<1.7&&!b.saddled&&b.at.y<2.6
 if(!doll&&Math.abs(x)>90)return
 $run.rule=2;if(!doll)doll=$spawnAt($s1, {oracleDoll:true,at:[1,43.42,1.79,102],rotation:[0,1.57,0],passable:true})
 if(!nearby){if(hint){destroy(hint);hint=null}if(paper){destroy(paper);paper=null}if(start>-20){if(read)start=-20;doll.at=[1,43.42,1.79,102];doll.rotation=[0,1.57,0]}return}
 for(let a of $havingAt($s2, 'player','hand'))if(a.player===me)h=a.hand
 for(let a of $havingAt($s3, 'player','fairbook'))if(a.player===me)f=a.fairbook
 for(let a of $havingAt($s4, 'player','oracleCut'))if(a.player===me)k=a
 if(!h||!f||!k)return
 if(!hint)hint=$spawnAt($s5, {press:{},style:'position:absolute;left:50%;transform:translateX(-50%);bottom:19%;padding:12px 15px;min-height:48px;text-align:center;max-width:60vw;background:#230e0def;border:2px double #bd8c50;color:#ffdfa8;font:bold 15px Georgia,serif;z-index:9'})
 let age=time.now-start,paid=k.oracleCut>0
 if((h.use.pressed||hint.press.pressed)&&age>2){if(paper){destroy(paper);paper=null;start=-20}else if(!paid||f.tickets>0){if(paid)$z(f.tickets-=$adds(1));index=(me.name.length+k.oracleCut)%slips.length;$z(k.oracleCut+=$adds(1));age=0;start=time.now;bang=false;read=false;sound('cdn/sfx-old-coin-slot-clockwork-winding-clicks.mp3',null,{gain:.52})}}
 let a=time.now-start,reach=a<.94?0:Math.max(0,Math.min(1,(a-.94)*12,(1.92-a)*3.1))
 doll.at=[1,43.42+reach*.59,1.79-.12*Math.sin(Math.min(a,1)*3.14),102+reach*z*.17]
 doll.rotation=[a<1?-.41*Math.sin(a*3.14):0,1.57-Math.atan2(z,1+x)*.82,.09+reach*.27+(a<1.64?.043*Math.sin(a*56):0)]
 if(a>=.95&&a<1.94&&!bang&&start>-20){bang=true;sound('cdn/sfx-loud-sudden-glass-thump-and-creepy-doll-giggle.mp3',null,{gain:.72})}
 if(a>1.94&&!read&&start>-20){read=true;let [title,msg]=slips[index];paper=$spawnAt($s6, {style:'position:absolute;left:50%;top:44%;transform:translate(-50%,-50%) rotate(-2deg);width:min(330px,77vw);padding:16px;color:#301514;background:linear-gradient(115deg,#ba8751,#f6e1ae 28%,#e5c488 82%,#c19765);box-shadow:0 9px 28px #1009;border:5px double #622b22;text-align:center;font: bold clamp(14px,2.6vh,19px) Georgia,serif;line-height:1.24;white-space:pre-line;pointer-events:none;z-index:8',text:`✦  ${title}  ✦\n№ ${k.oracleCut}  •  ${me.name}\n\n${msg}\n\n— Miss Fortune, 1912`})}
 hint.text=paper?'E  ·  Fold card':a<2?'Please hold still…':!paid?'E  ·  Fortune   /   First cut free':f.tickets?'E  ·  Fortune   /   1 ticket':'Earn 1 ticket  ·  High Striker or Nine Bells';$run.rule=$r;
}finally{$run.rule=$r;$run.thing=$t}}

;$run.rule=2;$module("oracle.js",$m,{"step":"each","game":true});
