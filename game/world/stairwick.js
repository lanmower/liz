import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./stairwick.js";$run.rule=3;import {build,material} from "./stoneBudget.js"
export {attributes} from "./mesh/mesh.js"
export const schema='bool'
const plate=new OffscreenCanvas(768,192),c=plate.getContext('2d')
c.fillStyle='#293c37';c.fillRect(0,0,768,192);c.strokeStyle=c.fillStyle='#ebd9ae';c.lineWidth=3;c.strokeRect(24,22,720,148)
c.font='bold 85px Georgia,serif';c.textAlign='center'
for(let i=0;i<6;i++){c.save();c.translate(136+i*70,125+Math.sin(i*4)*2);c.rotate(.022*Math.cos(i*5));c.fillText('CELLAR'[i],0,0);c.restore()}
c.lineCap='round';c.lineJoin='round';c.lineWidth=10;c.stroke(new Path2D('M555 97 Q617 93 670 96 M637 71 L673 96 L636 119'))
for(let i=0;i<1100;i++){c.fillStyle='#452c1a33';c.fillRect((i*191.7)%768,96+94*Math.sin(i*2.34),2+i%5,1)}
export const textures={cellarPlate:{source:plate}}
import {material as scenePaint} from "./mesh/mesh.js"
export const shader=scenePaint({},textures,0)
export function mesh(m){build(m,g=>{
 const brass='#946e42',iron='#39281c'
 g.scale(.88,.88,.76)
 g.color(brass).metalness(.59).roughness(.36).box([-.59,-.16,0],[.59,.16,.044],.017)
 g.save().texture('cellarPlate').color('#fff').metalness(.13).quad([-.57,-.143,.045,0,1],[.57,-.143,.045,1,1],[.57,.143,.045,1,0],[-.57,.143,.045,0,0]);g.restore()
 for(let i of [-1,1]){
 g.color(brass).cylinder([i*.543,0,.043],[i*.543,0,.051],.016,.013,10)
 g.color(iron).box([i*.543-.01,-.002,.051],[i*.543+.01,.002,.052])
 }
})}

;$run.rule=2;$module("stairwick.js",$m,{"game":true});
