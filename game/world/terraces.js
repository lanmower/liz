import{destroy,drop as $drop,module as $module,spawnAt as $spawnAt}from"../../spawn/core/world.mjs";import{adds as $adds,run as $run,site as $site}from"../../spawn/core/run.mjs";import*as $m from"./terraces.js";$run.rule=3;const $z=(v)=>{$run.add=0;return v};const $s0=$site("terraces.js",7,0),$s1=$site("terraces.js",8,1);let tiles=new Map()
export function soil(doc,inks){
 let grid={...doc.soil};for(let k in doc.paint||{})if(!grid[k])grid[k]=.032
 for(let [k,t] of tiles)if(!grid[k]){destroy(t);tiles.delete(k)}
 for(let k in grid){let [x,z]=k.split(',').map(Number),h=grid[k]/4,t=tiles.get(k)
 let smooth=!!doc.ridge274?.[k]&&!!doc.soil?.[k];if(t&&!!t.ridge274!==smooth){destroy(t);t=null}
 if(smooth){let corner=(i,j)=>{let a=[h,grid[(x+i)+','+z]/4,grid[x+','+(z+j)]/4,grid[(x+i)+','+(z+j)]/4];return a.every(Boolean)?a.reduce((v,b)=>v+b,0)/4:0},v=[corner(-1,-1),corner(-1,1),corner(1,1),corner(1,-1),h],key=v.join();if(!t||t.heights274!==key){if(t)destroy(t);t=$spawnAt($s0, {preview:true,ridge274:{v},passable:false,at:[1,x,0,z]});t.heights274=key;tiles.set(k,t)}}else{
 if(!t){t=$spawnAt($s1, {preview:true,'shape/box':true,passable:false});tiles.set(k,t)}
 t.at=[1,x,h/2,z];t.size=[1,h,1]}let base=inks[doc.paint?.[k]??doc.ground],mix=doc.weights271?.[k];if(!mix)t.color=base;else{let [c,w]=mix,b=inks[c];t.color=base.map((v,i)=>v+w*(i===2?((b[i]-v+540)%360-180):b[i]-v))}}
}
export function stroke(doc,g,d,size,seen,height,color,step=1,soft=true,mix){if(!g)return
 let grid=doc.soil||(doc.soil={})
 for(let i=-size;i<=size;i++)for(let j=-size;j<=size;j++){
 if(i*i+j*j>size*size)continue
 let x=Math.round(g[0])+i,z=Math.round(g[1])+j,k=x+','+z
 if(Math.max(Math.abs(x),Math.abs(z))>23||seen.has(k))continue
 seen.add(k);if(d==='mask'){(doc.mask165??={})[k]=1;continue}if(d==='free'){if(doc.mask165)$drop(doc.mask165, k);continue}if(doc.mask165?.[k])continue
 if(d==='path')(doc.path165??={})[k]=1;if(d==='erase'&&doc.path165)$drop(doc.path165, k);let paint=doc.paint||(doc.paint={}),old=grid[k]||0
 if(d==='mix271'){if(!mix||!old)continue;let rise=Math.max(...[[1,0],[0,1],[-1,0],[0,-1]].map(([a,b])=>Math.abs(old-(grid[(x+a)+','+(z+b)]||0))/4)),angle=Math.atan(rise)*180/Math.PI;if(old/4>=mix.h&&angle>=mix.s){let weight=mix.amount/100;if(weight)(doc.weights271??={})[k]=[mix.c,weight];else if(doc.weights271)$drop(doc.weights271, k)}continue}
 if((d==='paint'||d==='erase'||!d)&&doc.weights271)$drop(doc.weights271, k);if(d==='paint'){paint[k]=color;continue}
 if(d==='ridge271'){(doc.ridge274??={})[k]=1;let value=Math.min(32,old+step*Math.max(.05,1-Math.hypot(x-g[0],z-g[1])/(size+1)));grid[k]=Math.round(value*100)/100;continue}if(d==='erase'){$drop(paint, k);continue}
 let v=d?Math.min(32,old+d*step):0
 if(d==='blend')v=Math.round(old+(height-old)*step/8*(soft?1-Math.hypot(i,j)/(size+1):1));if(d==='stamp')v=height
 if(d==='smooth'){let src=seen.src||(seen.src={...grid});v=Math.round((old*2+[[1,0],[-1,0],[0,1],[0,-1]].reduce((a,[u,w])=>a+(src[(x+u)+','+(z+w)]||0),0))/6)}
 if(d==='erode')v=old-step*Math.max(1,size+1-Math.round(Math.hypot(i,j)))
 if(d==='path'){v=Math.max(0,old-step);paint[k]=color}
 if(d==='water'){v=height;paint[k]=5}
 if(doc.ridge274)$drop(doc.ridge274, k);if(v>0)grid[k]=v;else $drop(grid, k)}}
export function advance(doc,objs,time,dt){doc.list.forEach((p,i)=>{let o=objs[i],m=p.motion;if(!o||!m)return
 let curve=t=>{let u=t/m.period%1,v=1-Math.abs(u*2-1);if(p.ease31){let a=p.ease31/4;return 3*(1-v)*(1-v)*v*a+3*(1-v)*v*v*(1-a)+v*v*v}return m.curve===1?v:m.curve===2?Math.floor(v*4)/4:(1-Math.cos(6.283185*u))*.5},delta=(curve(time+dt)-curve(time))*m.amount*(p.mix31??1)
 if(m.axis===3)$z(o.rotation.y+=$adds(delta*1.570796));else if(m.axis===1)$z(o.at.y+=$adds(delta));else if(m.axis===0)$z(o.at.x+=$adds(delta));else $z(o.at.z+=$adds(delta))})}

;$run.rule=2;$module("terraces.js",$m,{"game":true});
