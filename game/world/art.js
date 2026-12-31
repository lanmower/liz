import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./art.js";$run.rule=3;function paint(blood){
 const c=new OffscreenCanvas(1024,1024),p=c.getContext('2d');let s=483;const r=()=> (s=s*16807%2147483647)/2147483647
 if(!blood){p.fillStyle='#aea78e';p.fillRect(0,0,1024,1024);for(let i=0;i<24000;i++){let x=r()*1024,y=r()*1024,l=r()**8*22;p.fillStyle=`rgba(39,32,18,${r()*.25})`;p.fillRect(x,y,1+l,1+l*r());if(i<900)p.fillRect(x,y,1+r()*7,r()*230)}}
 else {function spot(x,y,w,h,a=0){p.beginPath();p.ellipse(x,y,w,h,a,0,7);p.fill()}
 p.fillStyle='#490605ed';for(let i=0;i<87;i++)spot(425+r()*190,490+r()*154,12+r()*83,10+r()*82,r()*3);for(let j=0;j<5;j++){let x=330+j*92,y=[480,338,294,314,383][j];for(let i=0;i<30;i++)spot(x+r()*29,y+r()*115,5+r()*23,18+r()*60,(j-2)*.19)}
 for(let i=0;i<1800;i++){let a=r()*6.28,d=r()*420;spot(520+Math.cos(a)*d,530+Math.sin(a)*d,1+r()**5*15,1+r()*5,a)}
 for(let i=0;i<14;i++)spot(360+r()*360,640,1+r()*4,70+r()*280,.02)}return c
}
export const rot=paint(false), gore=paint(true)

;$run.rule=2;$module("art.js",$m,{"game":true});
