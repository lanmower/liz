import{me,room}from"../../spawn/net/players.mjs";import{destroy,havingAt as $havingAt,module as $module,random as $random,spawnAt as $spawnAt,time}from"../../spawn/core/world.mjs";import{page,pointer}from"../../spawn/device/device.mjs";import{adds as $adds,run as $run,site as $site}from"../../spawn/core/run.mjs";import{runs as $runs}from"../../spawn/net/authority.mjs";import*as $m from"./requiem.js";$run.rule=3;const $z=(v)=>{$run.add=0;return v};const $s0=$site("requiem.js",8,0),$s1=$site("requiem.js",24,1),$s2=$site("requiem.js",30,2),$s3=$site("requiem.js",30,3),$s4=$site("requiem.js",32,4),$s5=$site("requiem.js",41,5),$s6=$site("requiem.js",50,6),$s7=$site("requiem.js",64,7),$s8=$site("requiem.js",75,8),$s9=$site("requiem.js",82,9),$s10=$site("requiem.js",84,10),$s11=$site("requiem.js",85,11),$s12=$site("requiem.js",89,12),$s13=$site("requiem.js",100,13),$s14=$site("requiem.js",105,14),$s15=$site("requiem.js",105,15),$s16=$site("requiem.js",111,16),$s17=$site("requiem.js",112,17),$s18=$site("requiem.js",121,18),$s19=$site("requiem.js",121,19);import {barred, washDoor, washInside, keyReach, lockReach, washHint, laundry} from "./wards.js"
import {overhead} from "./peep.js"
import {passage} from "./afterimage.js"
import {sound} from "./sound/sound.js"
import {watch} from "./watchhouse.js"
room.maxPlayers=4
export const schema={iron:'bool',provoked:'time',briefed:'bool',eightfold:'bool',round:'u32',seed:'u32',taken:'u16',wards:'u8',clean:'u16',until:'time',win:'time',spent:'u8',start:'time',seal:'time',final:'time',rescues:'u16',event:'u8',tick:'time',enemy:'position',mode:'u8',next:'time',focus:'player',secret:'bool',lost:'bool',...Object.fromEntries(Array.from({length:8},(_,i)=>['bag'+i,'player'])),...Object.fromEntries(Array.from({length:4},(_,i)=>['down'+i,'player']))}
export function ledger(){for(let t of $havingAt($s0, 'requiem'))return t.requiem}
function count(x){let n=0;while(x){n+=x&1;x>>=1}return n}
export function rank(q){return q?count(q.clean):0}
export function down(q,p){for(let i=0;i<4;i++)if(q?.['down'+i]===p)return i;return -1}
const names=['Brass key','Silver key','Ash bell','Bone bell','Thorn bell','Veil bell','Salt','Salt','Salt','Censer','Cradle bell','Widow bell','Rafter bell','Grave bell','Family ledger','False wall']
export const bells=[2,3,4,5,10,11,12,13]
const sites=[[[1.87,41],[-2.6,44],[2.66,44.5]],[[-3.35,42],[3.34,44],[3.29,49]],[[6.7,41],[7.46,43],[7.13,45]],[[7,49],[8,52.7],[6.5,51]],[[-6.94,41],[-7.1,44],[-9,45.36]],[[-7,49],[-6.4,52.6],[-10.1,48.74]],[[-2.36,40.5],[2.59,42]],[[-3.34,49],[3.37,51.7]],[[-6.65,45.65],[6.68,53.6]],[[0,47]],[[6.6,43],[7,45]], [[-7,51],[-6.5,49]],[[0,44],[0,46],[0,49]],[[1.6,51],[-1.5,48],[-1,44]],[[1.4,43]],[[0,57.2]]]
export function locus(q,i){if(i===13&&barred(q))return [-8.13,-3.949,57.45];let a=sites[i],v=a[(Math.imul(q.seed,65537+i*15731)>>>12)%a.length];return [v[0],[1,7,10,11].includes(i)?4.25:i===12?8.36:[9,13,15].includes(i)?-3.95:.15,v[1]]}
const inside=p=>p.space===1&&p.z>39.45&&p.z<64.65&&(Math.abs(p.x)<(p.z>55?4.6:12)||p.y< -1.2&&p.z>45.7&&p.x< -4&&p.x> -18.8)
function close(p,q,i){if(i===13&&barred(q)&&(!(q.wards&4)||!washInside(p)))return false;let [x,y,z]=locus(q,i);return Math.abs(p.y-y-.85)<1.24&&Math.hypot(p.x-x,p.z-z)<2.1&&(Math.abs(x)<4.6||Math.abs(p.x)>4.6)}
export function lock(t){return Math.abs(Math.abs(t.at.x)-4.6)<.01?(t.at.x>0?1:2):0}
export function locked(t){let q=ledger(),k=washDoor(t)&&barred(q)?4:lock(t);return !room.build&&q&&k&&!(q.wards&k)?k:0}
export function unlock(k){ask(k===4?26:20+k,ledger())}
function mine(q,p){return bells.filter((i,j)=>q['bag'+j]===p)}
export function step(t,dt=$run.dt){const $r=$run.rule,$t=$run.thing;try{let q=t.requiem,N=time.now
 if(room.build){
  if(q.seal){for(let d of $havingAt($s1, 'belldoor')){let $g0=$run.rule=$runs($run.thing=d);if(d.belldoor.pair)d.belldoor.open=true;};$run.rule=$r;$run.thing=$t;}
  if(q.seal||q.start||q.briefed||q.final||q.win){q.briefed=false;q.seal=q.start=q.mode=q.tick=q.win=q.final=0;q.focus=null}
  for(let j=0;j<4;j++)if(q['down'+j])q['down'+j]=null
  return
 }
 if(!q.eightfold||!q.round||!q.seed||q.win&&N-q.win>16){q.eightfold=true;$z(q.round += $adds(1));q.seed=1+Math.floor($random()*2147483646);for(let k of ['taken','wards','clean','until','win','start','spent','seal','final','rescues','event','tick','mode','next'])q[k]=0;q.iron=q.briefed=q.secret=q.lost=false;q.focus=null;for(let i=0;i<8;i++){q['bag'+i]=null;if(i<4)q['down'+i]=null}return}
 let team=[...$havingAt($s2, 'player','motion/move')].filter(b=>inside(b.at)),crew=[...$havingAt($s3, 'player','motion/move')].filter(b=>inside(b.at)||b.at.z>25&&b.at.z<=39.45&&Math.abs(b.at.x)<5)
 if(!q.briefed&&!q.final){
  if(q.seal){for(let d of $havingAt($s4, 'belldoor')){let $g1=$run.rule=$runs($run.thing=d);if(d.belldoor.pair)d.belldoor.open=true;};$run.rule=$r;$run.thing=$t;}
  q.seal=q.mode=q.start=q.tick=0;q.focus=null
  for(let j=0;j<4;j++)if(q['down'+j])q['down'+j]=null
  if(q.lost){q.win=0;q.lost=false}
 }
 if(q.win)return
 for(let j=0;j<8;j++)if(q.taken&1<<bells[j]&&!(q.clean&1<<bells[j])&&!q['bag'+j])q.taken&=~(1<<bells[j])
 if(q.briefed&&team.length&&!q.start)q.start=N
 if(q.briefed&&team.length&&!q.seal&&team.length===crew.length){q.seal=N;q.provoked=0;t.route=[];q.tick=N+9;q.enemy=[1,0,.14,53];q.next=N+32}
 for(let d of $havingAt($s5, 'belldoor')){let $g2=$run.rule=$runs($run.thing=d);if(locked(d)||q.seal&&!q.final&&d.belldoor.pair)d.belldoor.open=false;};$run.rule=$r;$run.thing=$t;
 if(q.seal&&!q.final&&!team.length){q.briefed=false;q.seal=0;q.start=0;q.mode=0}
 for(let j=0;j<8;j++)if(q['bag'+j]&&!team.some(b=>b.player===q['bag'+j])){q['bag'+j]=null;q.taken&=~(1<<bells[j])}
 for(let j=0;j<4;j++)if(q['down'+j]&&!team.some(b=>b.player===q['down'+j]))q['down'+j]=null
 if(q.seal&&!q.final){watch(t,team,dt,rank(q));if(team.length&&team.every(b=>down(q,b.player)>=0)){q.lost=true;q.win=N;return}}
 if(q.final){
 if(!team.length){q.win=N;return}
 if(N-q.final>75){q.lost=true;q.win=N;return}
 }
 for(let h of $havingAt($s6, 'petition','player')){const $h3=h;let $g3=$run.rule=$runs($run.thing=h);let a=h.petition;if(!a.seq||a.round!==q.round||a.seq===h.answered&&a.round===h.replyRound)continue;h.answered=a.seq;h.replyRound=a.round
 let b=team.find(b=>b.player===h.player);if(!b||down(q,b.player)>=0)continue
 let p=b.at,i=a.act,j=bells.indexOf(i)
 
 if(i===24){
  if(q.seal&&!q.final&&!q.provoked&&N>=q.until&&p.y< -1.95&&Math.abs(p.x+3.1)<1.45&&Math.abs(p.z-62.6)<1.1){
   q.provoked=N
   if(q.seed%2===1&&q.mode!==2){q.provoked=N+7;q.focus=b.player;t.route=[];t.strike=N+2}
  }
  continue
 }
 if(i===25){if(barred(q)&&!q.iron&&keyReach(p,q))q.iron=true;continue}
 if(i===26){if(barred(q)&&q.iron&&lockReach(p)&&!(q.wards&4)){
  q.wards|=4
  for(const d of $havingAt($s7, 'belldoor')){$run.thing=d;if(washDoor(d)&&Math.hypot(p.x-d.at.x,p.z-d.at.z)<3.5){
   d.belldoor.side=(p.x-d.at.x)*Math.sin(d.belldoor.base)+(p.z-d.at.z)*Math.cos(d.belldoor.base)>=0?1:-1;d.belldoor.open=true
  };};$run.thing=$h3;
 }continue}
 if(i===23&&a.target){let r=team.find(v=>v.player===a.target),k=down(q,a.target);if(r&&k>=0&&Math.hypot(p.x-r.at.x,p.y-r.at.y,p.z-r.at.z)<2.3){q['down'+k]=null;$z(q.rescues += $adds(1));q.until=N+3}continue}
 if(i===20&&q.spent&&N>=q.until){$z(q.spent -= $adds(1));q.until=N+9;continue}
 if(i===21||i===22){let k=i-20;if(q.taken&k)q.wards|=k;continue}
 if(i>15||!close(p,q,i))continue
 if(i===14){q.briefed=true;q.taken|=16384;continue}
 if(!q.seal&&i===9)continue
 if(i===15){q.secret=true;continue}
 if(i===9){let bag=mine(q,h.player);if(bag.length){q.clean|=1<<bag[0];q['bag'+bells.indexOf(bag[0])]=null;q.tick=N+.2;q.next=Math.min(q.next,N+4)}else if(rank(q)===8&&!q.final){q.final=N;q.mode=0;for(let d of $havingAt($s8, 'belldoor')){$run.thing=d;if(d.belldoor.pair||d.at.z===55)d.belldoor.open=true;};$run.thing=$h3;}continue}
 if(q.taken&1<<i)continue
 if(j>=0){if([2,3,10].includes(i)&&!(q.wards&1)||[4,5,11].includes(i)&&!(q.wards&2))continue;if(mine(q,h.player).length>=2)continue;q['bag'+j]=h.player}
 q.taken|=1<<i;if(i>=6&&i<=8)$z(q.spent += $adds(1))
 };$run.rule=$r;$run.thing=$t;
}finally{$run.rule=$r;$run.thing=$t}}
let objects=[],lights=[],hud,key='',prompt,book,salt,previous={},opened=false,held=0,holdSubject=-1,holdPlayer,holdRound=-1,tab,toast,dot
function ask(i,q,target=null){const $r=$run.rule,$t=$run.thing;try{for(let t of $havingAt($s9, 'player','petition')){let $g6=$run.rule=$runs($run.thing=t);{$run.rule=2;if(t.player===me){t.petition.act=i;t.petition.target=target;t.petition.round=q.round;t.petition.seq=t.petition.seq%4294967295+1};$run.rule=$g6;};};$run.rule=$r;$run.thing=$t;}finally{$run.rule=$r;$run.thing=$t}}
const css='position:absolute;color:#e7e6e3;font:14px Georgia,serif;text-shadow:0 1px 4px black;'
function notice(text){if(toast?.style)destroy(toast);toast=$spawnAt($s10, {text,ends:time.now+5,style:css+'top:31%;left:12%;width:76%;text-align:center;pointer-events:none;animation:pass 5s both;@keyframes pass{70%{opacity:1}100%{opacity:0}}'})}
function button(text,at){return $spawnAt($s11, {text,press:{},style:css+'padding:11px;background:#08090ac9;border:1px solid #ffffff36;white-space:nowrap;'+at})}
export function rites(p,h,dt){const $r=$run.rule,$t=$run.thing;try{let q=ledger();if(!q?.round&&!room.build)return false
 let a=p.at,N=time.now,n=rank(q),bag=mine(q,me),show=!room.build&&a.space===1&&a.z>19&&a.z<65&&(Math.abs(a.x)<15||inside(a)),near=-1,best=.91,target=null,fallen=!room.build&&q.briefed&&!q.win&&inside(a)&&down(q,me)>=0,txt='',hand
 $run.rule=2;passage(p,q,fallen)
 for(let t of $havingAt($s12, 'petition','player'))if(t.player===me)hand=t.petition
 if(!hand)return false
 overhead(p,q,hand,!room.build&&!me.god&&q.briefed&&!q.final&&!q.win&&!fallen,ask,h)
 if(room.build&&!tab&&!book&&!hud&&!prompt&&!salt&&!objects.some(Boolean))return false
 let goal=!q.briefed?'Hold E at the foyer ledger to begin':!q.seal?'Gather everyone inside':q.final?'Run for the front doors':n===8?'Banish the keeper at the censer':bag.length?'Carry the bells down the servants’ stairs':!(q.taken&16384)?'Read the family ledger in the foyer':'Search the wings and attic'
 if(q.final&&!q.win&&inside(a)&&Math.floor(N-q.final)!==previous.sec){let left=75-Math.floor(N-q.final);if(left%10===0||left<=5){notice('Escape   ·   '+left+' seconds');sound('cdn/sfx-deep-church-bell-resonant-single-strike.mp3',null,{gain:.6})}}
 if(show&&previous.round===q.round){if(q.seal&&!previous.seal){sound('cdn/sfx-heavy-wooden-door-slam-and-key-lock.mp3');notice('The doors are sealed.  ·  '+goal)}
 if(q.taken&&q.taken!==previous.taken){sound('cdn/sfx-single-antique-brass-door-latch-click.mp3');notice((q.taken^previous.taken)&16384?'“Eight bells for eight souls. Burn them below.”   ·   J':goal)}
 if(q.clean&&q.clean!==previous.clean){sound('cdn/sfx-deep-church-bell-resonant-single-strike.mp3');notice('Relic cleansed   ·   '+n+' / 8')}
 if(q.rescues!==previous.rescues){notice('Investigator recovered');page.moment('I went back for them',10,8)}
 if(q.final&&!previous.final){notice('The curse breaks. Run!');sound('cdn/sfx-building-collapsing-deep-rumbling-screaming-ghosts.mp3');page.moment('The eighth toll',10,8)}
 if(q.win&&!previous.win){if(!q.lost)page.moment('We got out of Bellgrave',10,8);let seconds=Math.floor(q.win-q.start);$spawnAt($s13, {text:`B E L L G R A V E\n\n${q.lost?'The house kept us':'The binding is broken'}\n\n${Math.floor(seconds/60)}:${String(seconds%60).padStart(2,'0')}     ·     ${n} / 8 cleansed     ·     ${q.rescues} rescued`,style:css+'inset:0;white-space:pre-line;display:grid;place-items:center;text-align:center;background:#04060ac9;pointer-events:none;line-height:1.7;font-size:clamp(15px,2vw,23px)',ends:N+10})}}
 previous={sec:Math.floor(N-q.final),round:q.round,seal:q.seal,taken:q.taken,clean:q.clean,rescues:q.rescues,final:q.final,win:q.win}
 let view=(x,y,z)=>{let dx=x-a.x,dy=y-a.y-.7+p.duckDrop,dz=z-a.z,c=Math.cos(h.look.tilt);return (dy*Math.sin(h.look.tilt)-c*(dx*Math.sin(h.look.turn)+dz*Math.cos(h.look.turn)))/Math.hypot(dx,dy,dz)}
 for(let i=0;i<16;i++){let [x,y,z]=locus(q,i),visible=show&&(i===14?!q.briefed:!(q.taken&1<<i))&&!(i===15&&q.secret)
 if(!visible){if(objects[i]){destroy(objects[i]);destroy(lights[i]);objects[i]=lights[i]=null}continue}
 if(!objects[i]){objects[i]=$spawnAt($s14, {relic:i,at:[1,x,y,z],passable:true});lights[i]=$spawnAt($s15, {riteGlow:true,at:[1,x,y+.5,z],passable:true,color:[.86,.11,i===9?51:i>=6&&i<9?215:bells.includes(i)?23:80],'light/lamp':{range:i===9?4:1.4,intensity:1,castShadow:false}})}
 let o=objects[i];o.at=[1,x,y,z];lights[i].at=[1,x,y+(i===9?1.38:.54),z];lights[i].light.lamp.intensity=(i===9?6:.68)*(1+.18*Math.sin(N*4+i))
 if(i===15&&a.y< -1.8&&Math.abs(a.x)<2&&Math.abs(a.z-z)<.48)p.at.z=z+(a.z<z?-.49:.49)
 if(i===13&&barred(q)&&!(q.wards&4))continue
 let v=view(x,y+(i===9||i===15?1:.19),z);if(close(a,q,i)&&v>best){best=v;near=i;txt=i===9&&!q.seal?'Start at the foyer ledger':i===9?(bag.length?'Cleanse '+names[bag[0]]:n===8?'Hold to banish':'Requires a relic'):i===15?'Slide the false wall':i===14?'Hold to begin investigation':i===9&&!q.seal?'Start at the foyer ledger':bells.includes(i)&&bag.length>=2?'Hands full':'Take '+names[i]}}
 if(laundry(q,p,view,show,notice)){near=25;txt='Take Daisy key'}
 for(let b of $havingAt($s16, 'player','motion/move')){$run.thing=b;if(b!==p&&down(q,b.player)>=0&&Math.hypot(a.x-b.at.x,a.y-b.at.y,a.z-b.at.z)<2.2&&view(b.at.x,b.at.y,b.at.z)>.8){near=23;target=b.player;txt='Hold to rescue '+target.name};};$run.thing=$t;
 if(show&&!tab){tab=button(pointer.touch?'Journal':'J  ·  Journal','right:calc(env(safe-area-inset-right) + 72px);top:14px;');dot=$spawnAt($s17, {style:css+'left:50%;top:50%;transform:translate(-50%,-50%);background:#fffd;width:3px;height:3px;border-radius:50%;box-shadow:0 0 3px black;pointer-events:none'})}
 if(!show&&tab){destroy(tab);destroy(dot);tab=null;opened=false}
 if(q.win||previous.round!==q.round){opened=false;held=0}
 if(show&&(hand.journal.pressed||tab.press.pressed||book?.press.pressed))opened=!opened
 if(book&&!opened){destroy(book);book=null}
 const journalState=opened?goal+'|'+washHint(q)+'|'+q.round+'|'+(q.taken&16384):''
 if(opened&&book&&book.journalState!==journalState){destroy(book);book=null}
 if(opened&&!book)book=button('FIELD NOTES   /   08\n\n'+goal+(washHint(q)?'\n\nWEST CELLAR  /  '+washHint(q):'')+'\n\n'+(q.taken&16384?'1891. The family bound Elizabeth here to keep death outside. Every bell takes another visitor in their place.\n\nBrass in the hall, silver on the landing. Four bells below the bedrooms, two upstairs, one under the rafters, one in the vault. Follow the crows.':'Three missing. Look for a leather book near the front steps.')+'\n\nBehind the main stairs: cellar below, attic above. Push the panel with the brass ring. Cleanse one at a time, then hold the censer.\n\nTap to close','z-index:110;left:50%;top:50%;transform:translate(-50%,-50%);width:min(370px,89vw);max-height:90vh;overflow:auto;line-height:1.45;white-space:pre-line;background:#0c0d10fa;')
 if(book)book.journalState=journalState
 let data=[`Relics cleansed    ${n} / 8`,...[0,1].filter(i=>q.taken&1<<i&&!(q.wards&1<<i)).map(i=>names[i]+'   × 1'),q.iron&&!(q.wards&4)?'Daisy key   × 1':'',...bag.map(i=>names[i]+'   × 1'),q.spent?'Salt   × '+q.spent:'',q.until>N?'Protected   '+Math.ceil(q.until-N)+'s':'',fallen?'Taken  ·  await rescue':''].filter(Boolean),next=show+data.join('|');if(key!==next){key=next;if(hud)destroy(hud);hud=null;if(show)hud=$spawnAt($s18, {style:css+'left:14px;top:14px;font-size:13px;background:linear-gradient(90deg,#07080abb,transparent);padding:5px 18px 5px 7px;pointer-events:none',children:data.map((text,i)=>$spawnAt($s19, {text,style:'line-height:21px;'+(i&&text.includes('×')?`padding-left:23px;background:url(${text.includes('key')?'brass':text.includes('Salt')?'vial':'toll'}.svg) left center/18px no-repeat`:'')}))})}
 if(q.spent&&q.until<=N&&show&&!fallen&&!q.win){if(!salt)salt=button(pointer.touch?'Cast salt':'Q  ·  Salt','right:24%;bottom:14%;');if(hand.salt.pressed||salt.press.pressed)ask(20,q)}else if(salt){destroy(salt);salt=null}
 if(near<0||fallen||!show||q.win||opened){if(prompt)destroy(prompt);prompt=null;held=0;return fallen||opened}
 if(holdSubject!==near||holdPlayer!==target||holdRound!==q.round){held=0;holdSubject=near;holdPlayer=target;holdRound=q.round}
 if(!prompt)prompt=button('','left:calc(50% - env(safe-area-inset-right) / 2);transform:translateX(-50%);bottom:23%;white-space:normal;max-width:calc(100vw - env(safe-area-inset-right) - 28px);width:max-content;overflow-wrap:anywhere;text-align:center;');let hold=near===14||near===23||near===9&&n===8,pressed=h.use.held||prompt.press.held
 held=hold&&pressed?held+dt:0;prompt.text=(pointer.touch?'':'E  ·  ')+txt+(held?'   '+Math.min(100,Math.round(held*50))+'%':'');if(hold?held>=2:h.use.pressed||prompt.press.pressed){ask(near,q,target);held=0}return true
}finally{$run.rule=$r;$run.thing=$t}}

;$run.rule=2;$module("requiem.js",$m,{"step":"each","game":true});
