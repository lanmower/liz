import{module as $module,spawnAt as $spawnAt}from"../../spawn/core/world.mjs";import{run as $run,site as $site}from"../../spawn/core/run.mjs";import*as $m from"./maraSeat.js";$run.rule=3;const $s0=$site("maraSeat.js",15,0);
import {act} from "./avatar/acts.js"
export const schema='bool',local=true
const person=JSON.stringify({name:'Mara',body:{wide:.92,bulk:.91,waist:.59},move:{style:'feminine'},face:{kind:'woman',age:29,shape:'sharp',eyes:{shape:'almond'},freckles:.19,blush:.18,makeup:{shade:.34,liner:.24,tone:'#61433a'}},skin:{tone:'#c19480'},hair:{like:'choppy bob',tone:'#281e1c'},wear:[{kind:'legs',tone:'#24262a'},{kind:'top',sleeve:'long',tone:'#807568'},{kind:'top',like:'crane bomber',tone:'#35433f',trim:'#252524',tone2:'#262928',straps:['sash']},{kind:'shoes',like:'work boot',tone:'#322724'}]})
const casualty=JSON.parse(person)
casualty.face.paint={look:'bloody',tone:'#710e0b',tone2:'#3f0806',much:.94}
casualty.face.mouth={curve:-.72,open:.21}
const injured=JSON.stringify(casualty)
const beats=[2.62,2.98,3.54,3.89,4.19,4.46,4.79,5.01,6.56,6.8,7.12,7.38,7.7,8.1,8.41,8.62,8.84,9.19,9.46,9.98,10.21,10.53,10.89,11.12,15.14,15.62,15.91,16.24,16.67,17.04,17.4,17.87,26.33,26.76,27.62,28.06]
const blinks=[1.91,4.89,5.21,8.5,11.37,15.29,18.81,21.35,24.2,28.84]
function peak(t,c,w){return Math.exp(-(((t-c)/w)**2))}
let rider
function ease(x){x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)}
export function passenger(car,t){
 if(!rider?.at||t===0){rider=$spawnAt($s0, {maraSeat:true,passable:true,at:[car,.395,-.15,.09],rotation:[0,0,0],size:[.48,1.55,.48],avatar:{person:t>=29.6?injured:person,grounded:true,sheltered:true},'avatar/mood':{on:3}});return}
 if(!rider.skeleton)return
 let dead=t>=29.6,turn=ease((t-1.9)/1.26)*(1-ease((t-5.7)/1.45))+.68*ease((t-10.7)/.9)*(1-ease((t-15)/1.2))
 if(!rider.seated||dead!==rider.stillPose){rider.seated=true;rider.stillPose=dead;if(dead&&rider.avatar.person!==injured)rider.avatar.person=injured;act(rider,dead?'0 sit, slump, head tilt right, look down, hands down limp | 120 sit, slump, head tilt right, look down, hands down limp':'0 lean back a little, hands low, look ahead | 1.24 look left a little, head tilt right a little | 2.12 look left, lean left a little | 3.92 head tilt left a little, look left | 5.55 look ahead, lean back a little | 9.66 look left a little | 11 look down a little | 13 look ahead | 20.91 look down, hunch a little | 23.5 look ahead, lean ahead a little | 25.97 lean back fast, shrug, look ahead | 27 hunch, hands guard | 28.7 look down, hunch fast',{here:true})}
 let m=rider['avatar/mood'];m.on=3
 if(dead){m.n[7]=1;m.n[0]=.19;m.n[1]=-.2;m.n[5]=0;m.n[4]=0;m.n[2]=0;m.eyes[0]=0;m.eyes[1]=0;rider.rotation=[-.24,.93,.62];rider.at=[car,.59,-.12,.09];return}
 let jaw=0,blink=0
 for(let c of beats)if(Math.abs(t-c)<.48)jaw+=peak(t,c,t>26?.175:.096)*(.34+.1*Math.sin(c*11))
 for(let c of blinks)blink=Math.max(blink,peak(t,c,.073))
 let scare=ease((t-25.8)/.26),brace=ease((t-28.6)/.5),air=Math.sin(1.81*t+.4*Math.sin(t*1.4)),dip=peak(t,4.95,.44)+peak(t,3.41,.23)*.46
 m.n[7]=blink-.43*scare+brace;m.n[0]=.025+jaw*(1+.68*scare)+.1*scare;m.n[1]=-.24-.24*scare;m.n[2]=jaw*Math.cos(t*7);m.n[5]=.29+.3*turn+.24*scare;m.n[4]=.31*peak(t,3.25,.6)+.74*scare-.17*dip
 m.eyes[0]=.45*turn-.36*dip+.12*Math.sin(t*3);m.eyes[1]=dip*.51;m.eyes[2]=1
 let pose=[.037-.058*dip+.016*air+.087*scare-.23*brace,.056+.42*turn+.041*Math.sin(2.21*t),.014*air+.05*turn-.033*dip+.15*brace]
 rider.at=[car,.39-.018*turn,-.205+.006*air+.012*scare,.068-.017*turn+.012*scare]
 rider.rotation=pose
}

;$run.rule=2;$module("maraSeat.js",$m,{"game":true});
