import{me,room}from"../../spawn/net/players.mjs";import{destroy,havingAt as $havingAt,module as $module,spawnAt as $spawnAt,time}from"../../spawn/core/world.mjs";import{gpu}from"../../spawn/draw/gpu.mjs";import{canvas,page,pointer}from"../../spawn/device/device.mjs";import{adds as $adds,run as $run,site as $site}from"../../spawn/core/run.mjs";import{runs as $runs}from"../../spawn/net/authority.mjs";import*as $m from"./driveFilm.js";$run.rule=3;const $z=(v)=>{$run.add=0;return v};const $s0=$site("driveFilm.js",20,0),$s1=$site("driveFilm.js",29,1),$s2=$site("driveFilm.js",30,2),$s3=$site("driveFilm.js",32,3),$s4=$site("driveFilm.js",71,4),$s5=$site("driveFilm.js",74,5),$s6=$site("driveFilm.js",75,6),$s7=$site("driveFilm.js",75,7),$s8=$site("driveFilm.js",75,8),$s9=$site("driveFilm.js",75,9),$s10=$site("driveFilm.js",78,10),$s11=$site("driveFilm.js",86,11),$s12=$site("driveFilm.js",89,12),$s13=$site("driveFilm.js",97,13),$s14=$site("driveFilm.js",97,14);import {resetHooks} from "./looseHook.js"
import {rewindClock} from "./missingBeat.js"
import {introLocks,catchGate} from "./invitation.js"
import {readFile,closeFile} from "./dossier.js"
import {rush as fastLane,strength} from "./rush.js"
import {captions} from "./signal.js"
import {pulse,bruised} from "./shock.js"
import {passenger} from "./maraSeat.js"
import {sound} from "./sound/sound.js"
let effort, scrape
function pullFree(i){
 const cries=['cdn/value.41d13a1ce65d6f58548ae2a5613ac4e32f34ea24dce42af0b18e203676eb3b27.mp3','cdn/value.fac1d3df6a5da9921cadfaebaea29148605de3f41398dd011d6ba65aeace0ba1.mp3','cdn/value.40993cbeb29d9e652cd0d0c86851520445a4761ad93eb755281b74b0a362c086.mp3']
 if(i%2===0){effort?.stop(.09);effort=sound(cries[i/2],null,{gain:[.72,.81,.61][i/2],group:'voice'})}
 scrape?.stop(.12)
 scrape=sound(i===0?'cdn/sfx-seatbelt-unbuckles-click.mp3':i===3?'cdn/sfx-broken-glass-tinkles-falls.mp3':'cdn/sfx-body-dragging-across-broken-glass-gravel.mp3',null,{gain:[.43,.32,.24,.19,.14][i],rate:[1,.84,1.08,.76,.92][i]})
}


function parkPassenger(){const $r=$run.rule,$t=$run.thing;try{
 for(const r of $havingAt($s0, 'maraSeat')){let $g0=$run.rule=$runs($run.thing=r);
  if(r.parkedInSaloon||!car?.at)continue
  r.at=[car,.407,.147,.065];r.rotation=[-.19,.24,.15];r.size=[.364,1.115,.364];r.parkedInSaloon=true
 };$run.rule=$r;$run.thing=$t;
}finally{$run.rule=$r;$run.thing=$t}}
let crawl=0,tap,hull,notice,stamp=0
import {resetEntry} from "./threshold.js"
function seatFriends(){const $r=$run.rule,$t=$run.thing;try{
 passenger(car,t)
 let seats=[];for(let other of $havingAt($s1, 'player','hand'))if(other.player&&other.player!==me&&seats.length<3)seats.push(other.player)
 let taken=new Set();for(let r of $havingAt($s2, 'riderSeat')){let $g1=$run.rule=$runs($run.thing=r);$run.rule=2;if(!seats.includes(r.who)||taken.has(r.who)){destroy(r);continue}taken.add(r.who);if(!r.sat){r.sat=true}let i=seats.indexOf(r.who),a=car.rotation.y,x=i===1?-.4:i===2?0:.4,z=1.016;r.at=[1,car.at.x+(x*Math.cos(car.rotation.z)+.38*Math.sin(car.rotation.z))*Math.cos(a)+z*Math.sin(a),car.at.y-.38*Math.cos(car.rotation.z)+x*Math.sin(car.rotation.z),car.at.z-(x*Math.cos(car.rotation.z)+.38*Math.sin(car.rotation.z))*Math.sin(a)+z*Math.cos(a)];r.rotation=[0,a,car.rotation.z];;$run.rule=$g1;};$run.rule=$r;$run.thing=$t;
 $run.rule=2;for(let [i,p] of seats.entries())if(!taken.has(p)){
 let r=$spawnAt($s3, {riderSeat:true,passable:true,avatar:{double:p,person:p.person||'',sheltered:true,grounded:true},at:[1,car.at.x,car.at.y,car.at.z],size:[.47,1.53,.47],rotation:[0,0,0]});r.who=p};$run.rule=$r;
}finally{$run.rule=$r;$run.thing=$t}}
export function avoidWreck(p,x,z){if(!done||p.at.space!==1)return;let a=p.at;if(a.x> -2.17&&a.x<.32&&a.z>4.65&&a.z<9.32){if(z>=9.32||z<=4.65)a.z=z;else a.x=x< -1?-2.18:.33}}
import {lane} from "./coachway.js"
import {mixRoad} from "./roadSound.js"
export const film=new Float32Array(8)
let car,glass,liz
let t=-1,sub,skip,done=false
function smooth(u){u=Math.min(1,Math.max(0,u));return u*u*(3-2*u)}


function station(t,pace){
 const edge=Math.min(1,Math.max(0,(t*.13-1.09)/.52))
 const drift=t*.13>=1.61?1.35:t*.13-.26*edge*edge
 const u=fastLane(t)+(1-pace)*drift*(1-smooth((t-10)/8))
 const d=u-11,w=Math.max(0,1-Math.abs(d)/1.4)
 return u+Math.abs(d)*.12095*w*w*w
}
export function rolling(body,h,eye,dt){const $r=$run.rule,$t=$run.thing;try{
 
 $run.rule=2;if(h.intro.pressed && !me.god && (room.build || me.builds)){
  mixRoad(0,0,true)
  if(!done && sub?.clear)sub.clear()
  if(skip?.press)destroy(skip)
  if(tap?.press)destroy(tap)
  if(notice?.text)destroy(notice)
  sub=skip=tap=notice=null
  effort?.stop(.12);scrape?.stop(.12);resetHooks(true);rewindClock();resetEntry();closeFile();film.fill(0);gpu.writeBuffer(film);t=-1;done=false
 }
 if(done){
  parkPassenger()
  const a=body.at,d=Math.hypot(a.x+.9,a.z-7.32)
  if(a.z>15.2&&notice?.text){destroy(notice);notice=null}
  t+=dt;film[0]=.25;film[1]=t;film[7]=1;gpu.writeBuffer(film)
  return false
 }
 if(t>=0&&!sub?.show){if(sub)destroy(sub);sub=captions()}
 if(t>=0&&(!car?.at||!glass?.at)){mixRoad(0,0,true);if(sub)sub.clear();if(skip)destroy(skip);if(tap)destroy(tap);t=-1}
 if(t<0){if(me.god){closeFile();return false}
 if(!sub&&car){for(let name of ['saloon','windscreen','gateVision','riderSeat','maraSeat','undercar']){for(let v of $havingAt($s4, name)){$run.thing=v;destroy(v);;};$run.thing=$t;}car=glass=liz=hull=null}
 if(readFile(dt,h.jump.pressed||h.skipFilm.pressed))return true
 introLocks()
 for(let name of ['saloon','windscreen','gateVision','riderSeat','maraSeat','undercar']){for(let v of $havingAt($s5, name)){$run.thing=v;destroy(v);};$run.thing=$t;}
 const part={at:[1,0,1,0],rotation:[0,0,0],passable:true};car=$spawnAt($s6, {...part,saloon:true});glass=$spawnAt($s7, {...part,windscreen:true});liz=$spawnAt($s8, {gateVision:true,passable:true,at:[1,0,-55,9.82],size:[1.02,1.53,1]});hull=$spawnAt($s9, {undercar:true,passable:true,at:[car,0,0,0]});crawl=0;stamp=0;tap=null
 h.look.turn=0;h.look.tilt=0
 sub=captions()
 skip=$spawnAt($s10, {press:{},text:pointer.touch||canvas.width<580?'Skip':'Space   ·   Skip',style:'position:absolute;right:5%;bottom:6%;padding:10px;color:#fff9;font:14px Georgia;text-shadow:0 1px 2px black'})}
 let last=t;t=t<0?0:t+Math.min(.11,dt)
 const jumpCut=last>=0&&t<43.4&&(skip?.press.pressed||h.skipFilm.pressed||h.jump.pressed||me.god)
 if(jumpCut)t=43.4
 const pace=strength(),u=station(t,pace)
 const speed=t<29?Math.max(0,(fastLane(t)-fastLane(t+.02))*50):0
 const load=(.75+.25*pace)*smooth(speed/5),force=load*(me.reduceMotion?.18:1)
 if(jumpCut)mixRoad(last,t,true);else if(t<43.4)mixRoad(last,t,false,load)
 if(t>=31&&last<31)for(let kind of ['riderSeat']){for(let r of $havingAt($s11, kind)){$run.thing=r;destroy(r);};$run.thing=$t;}
 if(t>=29&&last<29)catchGate()
 if(t>=43.4){
 if(!tap){resetEntry();destroy(skip);skip=null;tap=$spawnAt($s12, {press:{},style:'position:absolute'});h.look.turn=0;h.look.tilt=0;mixRoad(0,0,2)}
 const mobile=pointer.touch||canvas.width<580
 const prompt=mobile?'Hold to crawl out':'Hold W   ·   Crawl out'
 const offset=mobile?Math.min(canvas.height*.43,Math.max(174,canvas.height*.26)):canvas.height*.16
 const cue=`position:absolute;left:50%;bottom:${Math.round(offset)}px;transform:translateX(-50%);padding:15px 23px;background:linear-gradient(#eac28b,#eac28b) bottom left / ${Math.round(crawl*100)}% 2px no-repeat,#100e0ce0;color:#f9dfae;border:1px solid #ae8058;font:17px Georgia;white-space:nowrap;opacity:${crawl>.01?.82:1}`
 if(tap.style!==cue)tap.style=cue
 if(tap.text!==prompt)tap.text=prompt
 if(me.god)crawl=1; if(tap.press.held||h.crawlOut.held||h.move.forward>.15||h.use.held||me.god){crawl+=dt/3.8;if(!me.god&&crawl>[0,.16,.45,.63,.79][stamp])pullFree(stamp++)}
 if(crawl>=1){parkPassenger();resetHooks(false);bruised();done=true;sub.clear();destroy(tap);tap=null;film.set([.25,t,0,0,0,0,0,1]);gpu.writeBuffer(film);eye.rotation.z=0;body.at=[1,.67,.97,8.46];body.velocity=[0,0,0];body.motion.move.vy=0;h.look.turn=Math.PI;h.look.tilt=-.04;if(!liz?.at)liz=$spawnAt($s13, {gateVision:true,passable:true,at:[1,0,2,38],size:[1.02,1.53,1]});liz.at=[1,0,.94,38.16];liz.ends=time.now+2.4;sound('cdn/sfx-distant-heavy-wooden-door-slamming-with-echo.mp3',[1,0,2,39],{gain:.96});notice=$spawnAt($s14, {text:'Make your way to the house',ends:time.now+17,style:'position:absolute;bottom:30%;@media(orientation:portrait){bottom:auto;top:32%}pointer-events:none;left:50%;transform:translateX(-50%);white-space:nowrap;color:#fff2dc;text-shadow:0 1px 4px black,0 1px 9px black;font:clamp(16px,2.6vh,23px) Georgia;letter-spacing:.035em;padding:9px 25px;background:linear-gradient(90deg,transparent,#080604a8,transparent);animation:directHouse .8s ease-out;@keyframes directHouse{from{opacity:0}to{opacity:1}}'});page.moment('I crawled out of the wreck',9,6);return false}}
 if(t>=24.8&&(t<30.56||t>34.75))pulse(t<26?.4:t<29?1.56:t<36?1:.79,t<26?92:t<29?120+12*(t-26):t<36?158:139)
 if(!jumpCut&&last<29&&t>=29)page.moment('She flipped the whole car',10,9)
 if(liz?.at){liz.at=[1,.16,t>=25.85&&t<29.18?.847:-55,9.78];liz.size=[1.02,1.53,1]}
 sub.show(t)
 const j=Math.max(0,t-29),hit=t>=29?Math.exp(-j*4):0,skid=smooth((t-27)/2),out=smooth(crawl)
 let [x,z,k]=lane(u)

 const heave=force*(.011*Math.sin(u*2.9)+.006*Math.sin(u*6.1+.9)),swerve=pace*smooth((t-26.9)/1.3)*(1-smooth((t-28.7)/.75))
 const drift=.045*swerve*Math.sin((t-27)*2.73),side=drift/Math.hypot(k,1)
 x+=side;z+=k*side
 let yaw=Math.PI-Math.atan(k)+.17*skid-.08*hit+.023*swerve*Math.sin((t-27.45)*3.14),land=Math.max(0,j-1.52),kick=j>=1.52?Math.exp(-land*4):0
 let roll=.047*swerve*Math.sin((t-27)*3.4)+heave*.42+.017*Math.sin(Math.min(t,32)*.81)+.19*skid+2.91*smooth(j/1.52)+kick*.22*Math.sin(land*14)
 const grip=smooth((t-27.18)/.68)*(1-smooth((t-28.91)/1.37))
 
 roll+=grip*(-.19+.014*Math.sin(30*t)+.55*smooth((t-28.6)/.43))
 let y=.79+.98*grip+heave+1.17*Math.sin(Math.PI*Math.min(1,j/1.52))+.12*kick*Math.abs(Math.sin(land*12))+.009*Math.sin(Math.min(t,32)*11)
 x-=1.1*smooth(j/1.52);z+=.31*skid+.32*hit-.9*smooth(j/1.52)
 for(let o of [car,glass]){o.at=[1,x,y,z];o.rotation=[0,yaw,roll]}
 if(t<31)seatFriends();else passenger(car,t)
 
 const seek=smooth((t-15)/3.1)*(1-smooth((t-28.24)/.92)),lean=smooth((t-17)/4)*(1-smooth((t-28.42)/.7))
 const answer=smooth((t-1.18)/1.29)*(1-smooth((t-4.58)/1.19))
 let glance=-1.52*answer+seek*(Math.PI-yaw-Math.atan2(x+.39,11.35-z));let a=h.look.turn,b=Math.max(-.91,Math.min(.69,h.look.tilt));if(t>16.4&&t<29){const settle=t<18.6?2.4:t>24?4:0;a*=Math.exp(-dt*settle);b*=Math.exp(-dt*settle)}h.look.turn=a;h.look.tilt=b
 const fear=smooth((t-25.93)/.23)*(1-smooth((t-28.85)/.25))*(me.reduceMotion?0:1)
 let gasp=fear*(.027*Math.exp(-4*Math.abs(t-26.27))+.004*Math.sin(35*t)+.006*Math.sin(t*13.7))+smooth((t-32)/2)*(1-out)*(.009*Math.sin(t*3.8)+.003*Math.sin(t*7.6));let shock=hit*Math.sin(j*19)+kick*Math.sin(land*21),lx=-.395+.019*Math.sin(t*1.4),ly=.523+.009*Math.sin(t*2.1)-.112*shock,lz=.07-.16*shock-.074*lean+.046*force
 let dx=lx*Math.cos(roll)-ly*Math.sin(roll),dy=lx*Math.sin(roll)+ly*Math.cos(roll)
 let px=x+dx*Math.cos(yaw)+lz*Math.sin(yaw),pz=z-dx*Math.sin(yaw)+lz*Math.cos(yaw)
 const reach=smooth(crawl/.55),rise=smooth((crawl-.69)/.31),strain=Math.sin(crawl*32)
 eye.at=[1,px+(.67-px)*reach,y+dy+(.263-y-dy)*reach+1.427*rise+.037*strain,pz+(8.46-pz)*smooth((crawl-.43)/.57)]
 const lap=answer;eye.rotation=[-.126*lap-.101+.065*seek-.028*smooth((t-25)/1.4)*(1-smooth((t-28)/1))+gasp+b-.106*grip-.37*shock+heave*.54+.013*Math.sin(t*2)+.063*strain,yaw+a+glance-1.35*Math.sin(Math.PI*out), (roll+.105*shock)*(1-smooth(crawl/.78))];eye.camera=1.18-.122*lap+(me.reduceMotion?.025:.126)*pace*((t<29?smooth(speed/7):1-smooth(j/.3)))-.14*lean-.255*smooth((t-24.6)/1.65)*(1-smooth((t-28.43)/.63))+.094*shock
 
 const lock=smooth((t-25.18)/1.1)*(1-smooth((t-28.55)/.48))
 if(lock>0){
  $z(eye.at.y+=$adds(.156*grip))
  const sight=Math.atan2(1.09-eye.at.y,Math.hypot(.16-px,9.78-pz))
  $z(eye.rotation.x+=$adds((sight+.011+b+gasp-eye.rotation.x)*lock))
  $z(eye.rotation.y+=$adds((Math.PI-Math.atan2(px-.16,9.78-pz)+a-eye.rotation.y)*lock))
 }
 if(t>=31&&t<43.4){
 let turn=smooth((t-36.11)/2.34)*(1-smooth((t-41.65)/1.75))
 const leanIn=smooth((t-37.25)/3.14)*(1-smooth((t-41.6)/1.8))
 $z(eye.at.x-=$adds(.022*leanIn*Math.cos(yaw)));$z(eye.at.z+=$adds(.022*leanIn*Math.sin(yaw)))
 $z(eye.rotation.z-=$adds(.094*turn))
 eye.rotation.y=yaw+turn*(canvas.width<canvas.height?1.25:1.39)-.027*leanIn;eye.rotation.x=-.1-.14*(1-smooth((t-34.1)/2.7))+.218*turn-.046*Math.sin(turn*3.14)+.004*Math.sin(t*6);$z(eye.camera-=$adds(turn*.18+leanIn*.026))
 }
 
 if(rise>0){$z(eye.rotation.y+=$adds((Math.atan2(Math.sin(Math.PI-eye.rotation.y),Math.cos(Math.PI-eye.rotation.y)))*rise));$z(eye.rotation.x+=$adds((-.04-eye.rotation.x)*rise));$z(eye.camera+=$adds((1.15-eye.camera)*rise))}
 film.set([1,t,Math.sin(yaw),Math.cos(yaw),a,b,shock,out]);gpu.writeBuffer(film);return true
}finally{$run.rule=$r;$run.thing=$t}}

;$run.rule=2;$module("driveFilm.js",$m,{"game":true});
