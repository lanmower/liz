import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./laundryKit.js";$run.rule=3;import {kitOf,wood,edge,lead,cream,gold} from "./bellart.js"
export function dress(g){
 const {B,L,R,S,r}=kitOf(g),sides=[-1,1],zinc='#78807c',green='#28534b'
 S('bo',1.41);B(0,.756,0,4.1,.108,.92,wood,.012)
 for(let x of [-1.86,0,1.86]){for(let z of [-.33,.33])B(x,.36,z,.122,.72,.12,edge,.006);B(x,.21,0,.105,.115,.82,wood)}
 B(0,.213,0,3.72,.082,.08,wood)
 S('bi',.7,.44,.5)
 L(-1.31,.81,0,0,()=>{
  g.save().scale(1.47,1,1).color(zinc).lathe([[0,0],[.354,0],[.372,.031],[.38,.062],[.419,.36],[.435,.37],[.434,.388],[.404,.39],[.349,.036],[0,.036]],24);g.restore()
  for(let t of sides){R([t*.53,.31,0],[t*.68,.31,0],lead,.023);g.color(lead).torus([t*.672,.233,0],[1,0,0],.084,.012,12)}
  S('bv');for(let i=0;i<6;i++)g.color(i%2?'#98897b':'#b5ab98').sphere([.24*Math.sin(2*i),.29+.059*r(),.19*Math.cos(i*2)],[.245,.132,.167],10)
 })
 L(.17,.81,0,0,()=>{
  S('bi',.46,.4,.32);for(let t of sides){let x=t*.492;B(x,.368,0,.081,.737,.18,green,.012);B(x,.037,0,.156,.073,.42,green,.011);R([x,.736,0],[x,.866,0],lead,.025);R([x-.079,.831,0],[x+.079,.831,0],lead,.016)}
  B(0,.697,0,1.125,.079,.192,green,.016)
  for(let h of [.313,.506]){S('bo');R([-.454,h,0],[.454,h,0],'#b39877',.095,.095,16);S('bi');R([-.558,h,0],[.565,h,0],lead,.028)}
  R([.562,.317,0],[.562,.109,.21],lead,.021);R([.562,.109,.21],[.717,.109,.21],wood,.031)
  S('bv');g.color('#beb6a3').parametric((u,v)=>[(u-.5)*.68,.41-.87*Math.pow(v,3)+.015*Math.sin(u*19)*v,.52*(1-(1-v)**3)+Math.sin(26*u)*v*.016],22,14)
 })
 S('bv');for(let j=0;j<6;j++)B(1.58,.87+j*.122,0,.733,.123,.68,j%3?'#bab2a1':'#696c70',.042)
 S('bo');B(0,1.956,-.343,3.99,.064,.343,wood,.011);for(let t of sides)B(t*1.56,1.843,-.39,.081,.203,.183,edge,.01)
 S('bi');for(let i=0;i<8;i++){let x=-1.7+.233*i,h=2.2+r()*.18;R([x,1.986,-.339],[x,h,-.339],green,.08);R([x,h,-.339],[x,h+.082,-.339],lead,.041);R([x,2.041,-.339],[x,2.158,-.339],cream,.082)}
}

;$run.rule=2;$module("laundryKit.js",$m,{"game":true});
