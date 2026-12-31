import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./bellforge.js";$run.rule=3;import {kitOf,lead,gold} from "./bellart.js"

export function shade(g,x,y,z,top,cool=false,k=.235){
 const {L,S,R}=kitOf(g)
 L(x,y,z,0,()=>{
 S('bi',.62,.39,.59);R([0,.08,0],[0,top-y,0],lead,.018);R([0,.067,0],[0,.2,0],gold,.044);g.color('#34403c').lathe([[.012,.19],[.059,.18],[.082,.108],[k,.044],[k,.026],[k-.012,.026],[.048,.09]],18)
 for(let h of [.028,-.081])g.color(gold).torus([0,h,0],[0,1,0],h>0?k:.069,.008,16)
 for(let i=0;i<6;i++){let a=i*1.0472;R([.076*Math.sin(a),.067,.076*Math.cos(a)],[.066*Math.sin(a),-.083,.066*Math.cos(a)],lead,.005,.005,5)}
 g.save().emissive(null).color('#9b958a').sphere([0,0,0],[.059,.088,.059],12);g.restore()
 })
}

;$run.rule=2;$module("bellforge.js",$m,{"game":true});
