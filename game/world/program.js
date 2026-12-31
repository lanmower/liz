import{adds as $adds,run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./program.js";$run.rule=3;const $z=(v)=>{$run.add=0;return v};
export const ops=['Set','Add','Multiply','Read score','If ≥ skip','If < skip','Jump to','Lift by','Turn by','Stop','Subtract','Divide','Modulo','Read time','Move X','Move Z','Win if ≥','Lose if ≤','Read X','Read Y','Read Z','Add slot','Read slot','Call','Return','Repeat','End repeat','Push','Pop','Multiply slot','Subtract slot','Read clock','Sine','Cosine']
export function execute(code,o,s,n){if(!code?.length)return
 let a=s.reg||(s.reg=Array(8).fill(0)),pc=0,budget=512,calls=[],loops=[],values=[]
 while(pc<code.length){if(!budget--){s.last='Loop limit';return}
 let [op,k,v]=code[pc++],x=k===2?s.counter:a[k],slot=Math.max(0,Math.min(7,Math.floor(v)-1)),b=slot===2?s.counter:a[slot]
 switch(op){case 0:x=v;break;case 1:x+=v;break;case 2:x*=v;break;case 3:x=n;break;case 4:if(x>=v)pc++;break;case 5:if(x<v)pc++;break;case 6:pc=Math.max(0,v-1);break;case 7:$z(o.at.y+=$adds(x));break;case 8:$z(o.rotation.y+=$adds(x*Math.PI/180));break;case 9:return
 case 10:x-=v;break;case 11:case 12:if(!v){s.last='Zero divisor';return}x=op===11?x/v:x%v;break;case 13:x=s.time;break;case 14:$z(o.at.x+=$adds(x));break;case 15:$z(o.at.z+=$adds(x));break;case 16:if(x>=v&&!s.result51)s.result51=10;break;case 17:if(x<=v&&!s.result51)s.result51=11;break;case 18:x=o.at.x;break;case 19:x=o.at.y;break;case 20:x=o.at.z;break;case 21:x+=b;break;case 22:x=b;break
 case 23:if(!Number.isInteger(v)||v<1||v>code.length){s.last='Invalid call';return}calls.push([pc,loops.length]);pc=v-1;break
 case 24:if(!calls.length){s.last='No caller';return}{let frame=calls.pop();pc=frame[0];loops.length=frame[1]}break
 case 25:if(v<1){s.last='Invalid repeat';return}loops.push({pc,left:Math.floor(v)});break
 case 26:if(loops.length<=(calls.at(-1)?.[1]||0)){s.last='No repeat';return}if($z(loops.at(-1).left -= $adds(1))>0)pc=loops.at(-1).pc;else loops.pop();break
 case 27:values.push(x);break;case 28:if(!values.length){s.last='Empty stack';return}x=values.pop();break
 case 29:x*=b;break;case 30:x-=b;break;case 31:x=s.left34||0;break;case 32:x=Math.sin(x*Math.PI/180);break;case 33:x=Math.cos(x*Math.PI/180);break}
 x=Math.max(-9999,Math.min(9999,x));if(k===2)s.counter=x;else a[k]=x;s.last=['A','B','Count','C','D','E','F','G'][k]+' = '+Math.round(x*100)/100
 }}

;$run.rule=2;$module("program.js",$m,{"game":true});
