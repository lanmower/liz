import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./recipe352.js";$run.rule=3;
export const paint352=['#ecd5ac','#ed604a','#12ae89','#aa63de','#ffc43f','#60abf4','#475776','#f4f8ff']
export function recipe352(k,steps=8,low=false){
 let parts=[], cream='#fff1cd', n=low?10:24
 function part(name,op,pivot,data,ink=null,angle=0){parts.push({name,op,pivot,data,ink,angle})}
 function box(name,x,y,z,w,h,d,c=null,r=0){part(name,'box',[x,y,z],[w,h,d,k===3?.005:low?0:.022],c,r)}
 function cone(name,x,z,y,to,r,R,N,c){part(name,'cylinder',[x,(y+to)/2,z],[to-y,r,R,N],c)}
 if(k===0)box('Body',0,0,0,1,1,1)
 if(k===1){for(let s of [-1,1]){let side=s<0?'Left ':'Right ';box(side+'post',.39*s,-.08,0,.22,.84,1);for(let y of [-.45,.22])box(side+(y<0?'foot':'collar'),.39*s,y,0,.28,.09,1.08,cream)}box('Lintel',0,.37,0,1,.26,1);box('Coping',0,.48,0,1.06,.06,1.1,cream);box('Keystone',0,.34,0,.13,.22,1.08,'#ffbb54')}
 if(k===2){part('Shaft','lathe',[0,0,0],[[[.48,-.5],[.43,-.45],[.37,.23],[.47,.26],[.47,.31],[0,.31]],12]);cone('Roof',0,0,.31,.5,.5,.025,low?7:12,'#c24d52');for(let i=0;i<6;i++){let r=i*Math.PI/3;box('Window '+(i+1),.39*Math.sin(r),.08,.39*Math.cos(r),.08,.12,.035,'#28445c',r)}}
 if(k===3){let count=Math.min(255,Math.max(1,Math.round(steps)||8));for(let i=0;i<count;i++)box('Tread '+(i+1),0,-.5+(i+1)/(2*count),.5-(i+.5)/count,1,(i+1)/count,1/count)}
 if(k===4){cone('Trunk',0,0,-.5,.2,.1,.07,8,'#814338');for(let i=0;i<3;i++)cone(['Base','Middle','Crown'][i],0,0,-.27+i*.19,.2+i*.15,.49-i*.1,.035,9)}
 if(k===5)part('Crystal','lathe',[0,0,0],[[[0,-.48],[.46,.09],[.31,.39],[0,.43]],6])
 if(k===6){cone('Pad',0,0,-.5,0,.5,.5,32);part('Rim','torus',[0,0,0],[.4,.03,32],cream);part('Direction','triangle',[0,0,0],[[0,.05,-.25],[-.2,.05,.15],[.2,.05,.15]],cream)}
 if(k===7)for(let x of [-.32,0,.32])for(let z of [-.32,0,.32])cone('Spike '+(parts.length+1),x,z,-.5,.5,.16,.01,6)
 if(k===8)part('Ball','sphere',[0,0,0],[.5,n]);if(k===9)cone('Column',0,0,-.5,.5,.5,.5,n)
 return parts
}
export function cook352(g,k,steps,low,solid,tweaks=[],solo=0,explode=0){
 let parts=recipe352(k,steps,low)
 parts.forEach(({op,pivot,data,ink,angle},i)=>{
  let j=i*9;if(solo?solo!==i+1:tweaks[j+8])return
  let off=a=>Number.isFinite(tweaks[j+a])?Math.max(-100,Math.min(100,tweaks[j+a])):0
  let xyz=pivot.map((v,a)=>v*(explode?1.7:1)+off(a)*.01+(a===1&&explode?.38*(i/parts.length-.5):0))
  let c=paint352[off(7)-1]||ink
  if(solid)c=k===2&&i===1?'#8390a6':k===4&&!i?'#676970':null
  g.save().translate(...xyz).rotate(0,angle+off(6)*Math.PI/50,0).scale(...[3,4,5].map(a=>Math.max(.05,1+off(a)*.01))).color(c)
  if(k===5)g.emissive(solid?'#96adce':'#ff9c26',.45)
  let [w,h,d,b]=data
  if(op==='box')g.box([-w/2,-h/2,-d/2],[w/2,h/2,d/2],b)
  if(op==='cylinder')g.cylinder([0,-w/2,0],[0,w/2,0],h,d,b)
  if(op==='sphere')g.sphere([0,0,0],w,h)
  if(op==='lathe')g.lathe(w,h)
  if(op==='triangle')g.tri(...data)
  if(op==='torus')g.torus([0,0,0],[0,1,0],w,h,d)
  g.restore()
 })
}

;$run.rule=2;$module("recipe352.js",$m,{"game":true});
