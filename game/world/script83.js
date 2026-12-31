import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./script83.js";$run.rule=3;
export function run83(src,o,s,n){if(!src?.length)return ''
 let line=0,fail=m=>{throw Error(m)},names=new Map(s.names83||[]),calls=[],pc=0,trail=[],left=512,result=0,last='Ready'
 for(let [k,v] of [['COUNT',s.counter||0],['TIME',s.time||0],['SCORE',n],['X',o.at.x],['Y',o.at.y],['Z',o.at.z],['TURN',o.rotation.y*180/Math.PI]])names.set(k,v)
 try{
 if(src.length>64)fail('64 lines max')
 let params=new Map();let rows=src.map((raw,j)=>{line=j+1;if(typeof raw!=='string'||raw.length>64)fail('Line too long');let t=raw.trim().split(/(<=|>=|!=|==|[()+*/%=<>-]| +)/).filter(x=>x.trim()),i=0,next=()=>t[i++],need=x=>{if(next()!==x)fail('Expected '+x)},id=x=>typeof x==='string'&&/^[A-Z][A-Z0-9]*$/.test(x)
 function expr(min=0){let k=next(),a;if(k==='('){a=expr();need(')')}else if(k==='-'){let b=expr(4);a=()=>-b()}else if(id(k))a=()=>names.get(k)||0;else if(k&&/^([0-9]+\.?[0-9]*|\.[0-9]+)$/.test(k))a=()=>Number(k);else fail('Expected value')
 while(i<t.length){let op=t[i],p=['==','!=','<','>','<=','>='].includes(op)?1:['+','-'].includes(op)?2:['*','/','%'].includes(op)?3:0;if(p<=min)break;i++;let b=expr(p),l=a;a=()=>{let x=l(),y=b();if(!y&&(op==='/'||op==='%'))fail('Zero divisor');return op==='+'?x+y:op==='-'?x-y:op==='*'?x*y:op==='/'?x/y:op==='%'?x%y:Number(op==='=='?x===y:op==='!='?x!==y:op==='<'?x<y:op==='>'?x>y:op==='<='?x<=y:x>=y)}}return a}
 let k=next(),test=()=>1,doit=()=>{};if(k==='IF'){test=expr();k=next();if(!k)fail('Missing action')}
 if(['INT','NUM','BOOL'].includes(k)&&t[i]!=='='){let key=next();if(!id(key)||params.has(key)||['COUNT','TIME','SCORE','X','Y','Z','TURN'].includes(key))fail('Parameter name');need('=');let sign=t[i]==='-'?(next(),-1):1,v=Number(next())*sign;if(!Number.isFinite(v)||Math.abs(v)>9999||k==='INT'&&!Number.isInteger(v)||k==='BOOL'&&v!==0&&v!==1)fail('Invalid '+k);params.set(key,v);names.set(key,v);doit=()=>{last=key+' = '+v}}
 else if(k==='GOTO'||k==='CALL'){let dest=Number(next());if(!Number.isInteger(dest)||dest<1||dest>src.length)fail('Bad line');doit=()=>{if(k==='CALL')calls.push(pc);pc=dest-1}}
 else if(k==='RETURN')doit=()=>{if(!calls.length)fail('No caller');pc=calls.pop()}
 else if(['WIN','LOSE','STOP'].includes(k))doit=()=>{result=k==='WIN'?10:k==='LOSE'?11:0;pc=src.length;last=k}
 else if(k){if(!id(k)||params.has(k)||['SCORE','TIME'].includes(k))fail('Bad name');need('=');let read=expr();doit=()=>{let v=read();if(!Number.isFinite(v)||Math.abs(v)>9999)fail('Out of range');names.set(k,v);last=k+' = '+Math.round(v*1000)/1000}}
 if(i!==t.length)fail('Unexpected '+t[i]);return ()=>{if(test())doit()}})
 while(pc<rows.length){line=pc+1;if(!left--)fail('Loop limit');s.steps294?.push({line,depth:calls.length,last,count:names.get('COUNT')});trail.push(line);if(trail.length>4)trail.shift();rows[pc++]()}
 s.names83=names;s.counter=names.get('COUNT');for(let k of ['X','Y','Z'])o.at[k.toLowerCase()]=names.get(k);o.rotation.y=names.get('TURN')*Math.PI/180;if(result&&!s.result51)s.result51=result;s.last=last;return ''
 }catch(e){let trace=calls.length?calls.slice(-3).concat(line):trail;return s.last='L'+line+' · '+e.message+(trace.length>1?' · '+trace.join('→'):'')}}
export function dry83(src,p,steps294){let sim={steps294},err=run83(src,{at:{x:p?.x||0,y:(p?.y||0)+(p?.h||0)/2,z:p?.z||0},rotation:{y:(p?.r||0)*Math.PI/180}},sim,0);return [err,sim.last]}

;$run.rule=2;$module("script83.js",$m,{"game":true});
