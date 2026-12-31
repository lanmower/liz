import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./cellarKey.js";$run.rule=3;
import {build,material} from "./mesh/mesh.js"
export {attributes} from "./mesh/mesh.js"
export const schema='u8',local=true
export const shader=material({}, {},0)
export function mesh(m,l,t){build(m,g=>{
 const door=t.cellarKey===1,brass='#c69b57',gold='#edd49a',dark='#4b3422'
 const metal=c=>g.color(c).metalness(.59).roughness(.33)
 const rod=(a,b,r,c)=>metal(c).cylinder(a,b,r,r,14)
 const disk=(h,r,c)=>rod([0,0,h],[0,0,h+.007],r,c)
 function flower(){
  disk(.0,.065,dark);disk(.007,.059,brass);disk(.014,.049,'#254341')
  metal(gold).torus([0,0,.021],[0,0,1],.052,.0035,28)
  for(let i=0;i<6;i++){
   g.save().rotate(0,0,i*Math.PI/3)
   g.color('#f9e8bc').metalness(.08).roughness(.44).sphere([0,.023,.022],[.009,.017,.004],10);g.restore()
  }
  metal(brass).sphere([0,0,.026],.01,10)
 }
 if(door){
  for(let s of [-1,1]){
   g.save().rotate(0,s===1?0:Math.PI,0).translate(0,0,.053)
   metal(dark).box([-.083,-.171,0],[.083,.126,.016],.008)
   metal(brass).box([-.075,-.165,.016],[.075,.117,.024],.004)
   g.translate(0,.03,.024);flower()
   for(let k of [-1,1])rod([k*.053,-.16,.001],[k*.053,-.16,.006],.008,dark)
   g.color('#211815').box([-.023,-.132,.001],[.023,-.075,.009],.004)
   g.restore()
  }
  return
 }
 
 g.color('#402820').roughness(.61).box([-.204,0,-.108],[.195,.026,.101],.006)
 for(const x of [-.169,.147]){
  rod([x,.019,.083],[x,.149,.025],.009,brass)
  rod([x-.017,.022,-.091],[x+.019,.022,-.091],.014,dark)
 }
 g.translate(0,.094,-.028).rotate(-.95,0,0)
 g.color('#7b4734').roughness(.84).box([-.21,0,-.107],[.195,.014,.102],.006)
 g.color('#e6d4af').box([-.203,.013,-.098],[.19,.018,.098],.002)
 for(let s of [-1,1])g.color('#974139').box([-.203,.018,.079*s-.004],[.19,.019,.079*s+.004])
 g.save().translate(-.124,.023,0).rotate(-Math.PI/2,0,0).scale(.83,.83,.83);flower();g.restore()
 metal(brass).torus([-.024,.034,.0],[0,1,0],.048,.009,22)
 rod([.023,.034,0],[.171,.034,0],.011,'#b9b4a6')
 for(let x of [.019,.043,.155,.174])rod([x,.034,0],[x+.006,.034,0],.016,brass)
 for(let x of [.119,.134,.149])metal('#f5cc7c').box([x,.026,.006],[x+.011,.042,x===.134?.028:.044],.002)
 for(let s of [-1,1])g.color('#a42a1d').roughness(.93).metalness(0).tube([[-.052,.037,.022],[-.081,.041,.044],[-.073+.016*s,.024,.062],[-.105+.041*s,.022,.093],[-.109+.043*s,.01,.114]],.005,7)
})}

;$run.rule=2;$module("cellarKey.js",$m,{"game":true});
