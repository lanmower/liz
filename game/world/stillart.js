import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./stillart.js";$run.rule=3;import {surfaces as old} from "./stuff.js"
export const surfaces={stCast:old.plaster,stStone:old.stone,stIron:'cdn/texture-iron.png.pbr.json',stOak:old.walnut}
function plate(word){let a=new OffscreenCanvas(768,192),c=a.getContext('2d');c.fillStyle='#17282c';c.fillRect(0,0,768,192);c.fillStyle=c.strokeStyle='#ffdda0';c.lineWidth=6;c.strokeRect(9,9,750,174);c.font='bold 104px Georgia';c.textAlign='center';c.fillText(word,384,132,676);for(let i=0;i<2000;i++){let x=(i*2981.23)%768,y=(i*i*13.231)%192;c.fillStyle='#0f171c66';c.fillRect(x,y,2+i%11,1+i%4)}return a}
export const textures={stSigns:{source:['I   /   CASTS','II   /   MOLDS','III   /   LIFT','POWER','STILLROOM'].map(plate)}}
export const palette={recolor:Object.keys(surfaces)}
export const ink='#122228',rust='#9d412a',brass='#c48b50',paper='#cac2a4'
export function kit(g){
 function box(x,y,z,w,h,d,c,b=.005){g.color(c).box([x-w*.5,y-h*.5,z-d*.5],[x+w*.5,y+h*.5,z+d*.5],b)}
 function pipe(a,b,r,c){g.color(c).cylinder(a,b,r,r,10)}
 function sign(x,y,z,w,n){let h=w/4;g.save().surface(null).texture('stSigns',n).roughness(.54).metalness(0).color('#fff').emissive('#ffdca1',.035).quad([x-w/2,y-h/2,z,0,1],[x+w/2,y-h/2,z,1,1],[x+w/2,y+h/2,z,1,0],[x-w/2,y+h/2,z,0,0]);g.restore()}
 return {box,pipe,sign}
}
export const sid=i=>i===1?-1:1
export const blocks=[ [[-3,-2,2.4,1.25],[2,2,1.4,1.1]], [[.2,-1,3.75,1.55],[-3.8,2,1.35,2.4],[3.8,-3.6,1.45,1.25]], [[-2,1.8,3.5,1.1],[2,-1.9,3.5,1.1],[-4,-3.6,1.25,1.25]] ]

;$run.rule=2;$module("stillart.js",$m,{"game":true});
