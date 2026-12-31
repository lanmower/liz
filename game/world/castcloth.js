import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./castcloth.js";$run.rule=3;
function paint(kind){
 const a=new OffscreenCanvas(512,512),c=a.getContext('2d');let seed=139+kind*30
 const r=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 function wash(x,y,w,h,color){c.save();c.translate(x,y);c.scale(w,h);let m=c.createRadialGradient(0,0,0,0,0,1);m.addColorStop(0,color);m.addColorStop(1,'#51341d00');c.fillStyle=m;c.fillRect(-1,-1,2,2);c.restore()}
 c.fillStyle=['#efe2c8','#ded2b6','#dcc5a2'][kind];c.fillRect(0,0,512,512)
 for(let i=0;i<220;i++){let s=2+50*r()**3;wash(r()*512,r()*512,s,s*(kind===1?2:1),['#704e302b','#6154453a','#59331437'][kind])}
 for(let i=0;i<94;i++)wash(r()*512,r()<.5?5:511,r()*73+5,r()*(kind===1?120:53)+6,'#3b21134a')
 if(kind){
 for(let i=0;i<157;i++){let x=r()*512,h=r()*(kind===1?106:42);wash(x,506,r()*42+4,h+6,'#4e301657');wash(x,10,r()*13+3,h*.56,'#3f211956')}
 for(let j=0;j<8;j++){let x=r()*512,y=r()*512;for(let i=0;i<50;i++)wash(x+r()*36,y+r()*26,r()*8,r()*12,'#522a1258')}
 for(let i=0;i<512;i+=3){c.fillStyle=i%2?'#624a3820':'#61452412';c.fillRect(0,i,512,1);c.fillRect(i,0,1,512)}
 if(kind===1){for(let i=0;i<512;i+=16){c.fillStyle='#53666641';c.fillRect(i,0,2,512)}for(let i=0;i<32;i++)wash(256+90*(r()-.5),r()**2*155,8+r()*34,18+48*r(),'#68401b4d')}
 }else{
 function split(x,y,angle,n,w){let p=new Path2D;p.moveTo(x,y);for(let j=0;j<n;j++){let s=r()*8+1;angle+=.92*(r()-.5);x+=s*Math.cos(angle);y+=s*Math.sin(angle);p.lineTo(x,y);if(w>1&&r()<.12)split(x,y,angle+1.1,6+9*r(),w*.53)}c.strokeStyle='#fffceca1';c.lineWidth=w*1.52;c.translate(1.3,1.3);c.stroke(p);c.translate(-1.3,-1.3);c.lineWidth=w;c.strokeStyle='#321e14ba';c.stroke(p)}
 for(let j=0;j<17;j++)split(r()*512,512*r(),6*r(),10+26*r(),.8+r()*1.6)
 for(let i=0;i<13;i++)wash(212+r()*86,160+245*r(),22,42,'#7947292d')
 }
 for(let j=0;j<39000;j++){c.fillStyle=j%2?'#532d152b':'#fff7cd42';c.fillRect(r()*512,r()*512,.5+r()*1.5,.5+r())}
 for(let j=0;j<210;j++){let s=.45+2*r()**4;c.fillStyle='#442c1970';c.fillRect(512*r(),512*r(),s,s*r()*2)}
 return a
}
export const textures={castIvory:{source:paint(0),bumpScale:.002},castSmock:{source:paint(1),bumpScale:.0016},castGauze:{source:paint(2),bumpScale:.0014}}

;$run.rule=2;$module("castcloth.js",$m,{"game":true});
