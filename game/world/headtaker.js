import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./headtaker.js";$run.rule=3;
import {material,build} from "./mesh/mesh.js"
export {attributes} from "./mesh/mesh.js"
export const schema='bool'
export const local=true
export const surfaces={grinClay:'cdn/texture-stone.png.pbr.json',grinBrass:'cdn/texture-brass.png.pbr.json'}
export const shader=material(surfaces,{},0,{recolor:Object.keys(surfaces),vertex:`if(v.at.y<-.66){let a=sin(camera.time*15.2);c.local.y-=.14+.126*a;}`,fragment:`let crack=bellNoise(c.local.xy*22.)*.36+bellNoise(c.local.zy*4.7)*.6; s.color*=.38+.87*crack; s.emissive+=s.color*.13;`})
export function mesh(m){build(m,g=>{
 let chalk='#d7c3a6',red='#98170e',black='#160910',gold='#bb8634',gum='#390f12'
 function orb(c,x,y,z,w,h,d,n=18){g.color(c).sphere([x,y,z],[w,h,d],n)}
 g.surface('grinClay',.9).roughness(.51);orb(chalk,0,.21,0,1.33,1.43,1.03,32);orb(black,0,-.52,-.51,1.055,.774,.57,26)
 for(let a of [-1,1]){
 for(let i=0;i<14;i++){let t=i*.18;orb(i%2?'#7a2115':'#50281b',a*(1.05+.42*Math.sin(t)),.32+Math.cos(t)*.68,.1+.16*Math.sin(21*t),.28,.25,.4,8)}
 orb(chalk,a*.829,-.12,-.58,.424,.51,.347);orb(red,a*.94,-.055,-.9,.21,.189,.053)
 orb(black,a*.514,.496,-.87,.438,.496,.224);g.color(black).tri([a*.31,.57,-1.09],[a*.69,.57,-1.09],[a*.66,1.29,-.71]);
 g.save().surface(null).emissive('#ff9e43',3.8);orb('#ffb64e',a*.484,.46,-1.081,.158,.15,.083);g.restore();orb(black,a*.45,.46,-1.159,.049,.12,.014)
 g.surface('grinBrass',.44).color(gold).cylinder([1.16*a,-.11,-.31],[1.29*a,-.11,-.31],.21,.235,14);g.surface('grinClay',.92)
 }
 orb(red,0,.11,-1.12,.258,.22,.21);orb(chalk,0,-1.06,-.48,.93,.425,.623);orb(gum,0,-.71,-.57,.854,.27,.53)
 for(let row of [-1,1]){let lip=[];for(let j=-8;j<=8;j++){
 let u=j/9,z=-1.127+u*u*.287,y=-.561+.334*row+u*u*.267;lip.push([u,y,z]);g.save().translate(u,y-row*.09,z).rotate(row*.18,-u*.67,u*.46);g.color(j===-3?gold:chalk);g.box([-.062,-.117,-.049],[.062,.119,.055],.027);g.restore()}
 g.color(red).tube(lip,.072,8)}
 g.save().translate(.21,1.29,0).rotate(0,0,-.29).color('#261923').lathe([[0,0],[1.17,0],[1.2,.08],[.77,.13],[.81,.8],[.9,1],[0,1]],28);g.color(red).lathe([[.79,.17],[.81,.38]],22);g.surface('grinBrass',.46).color(gold).torus([0,.36,0],[0,1,0],.819,.036,24);g.restore()
})}

;$run.rule=2;$module("headtaker.js",$m,{"game":true});
