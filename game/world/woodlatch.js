import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./woodlatch.js";$run.rule=3;
import {build} from "./mesh/mesh.js"
export {attributes} from "./mesh/mesh.js"
export {surfaces,textures,coat as shader} from "./bellart.js"
export const schema={open:'bool',swing:'f32',blocked:'bool',fromOpen:'bool',hitAt:'time',moving:'bool'},bounds=[5,6,5]
export function mesh(m){build(m,g=>{
 const bar=(x,y,w,h,d,z=0)=>g.box([x-w/2,y-h/2,z-d/2],[x+w/2,y+h/2,z+d/2],.005)
 const iron=()=>g.surface('bi',.56).color('#343335').metalness(.67).roughness(.36),gold=()=>g.surface('bi',.33).color('#ac8148').metalness(.72).roughness(.32)
 const H=x=>1.472+.52*(1-Math.cos(Math.PI*x/2.17))*.5
 iron();for(let y of [.18,.39,1.03])bar(1.087,y,2.174,.059,.067)
 for(let h of [0,-.192])g.tube(Array.from({length:35},(_,i)=>[i*2.158/34,H(i*2.158/34)+h,0]),.034,9)
 for(let i=0;i<=12;i++){
 let x=.028+i*.176,y=H(x),post=!i||i===12
 iron();bar(x,(y+.23)/2,post?.068:.029,y-.07,post?.074:.033)
 if(i<12){for(let h of [.285,H(x+.088)-.096])g.torus([x+.088,h,0],[0,0,1],.076,.011,12)}
 gold();bar(x,y+.088,.062,.037,.061);g.sphere([x,y+.134,0],.035,9)
 if(!post)iron();let w=post?.078:.05;g.hull([[x,y+.135,0],[x-w,y+.212,0],[x+w,y+.212,0],[x,y+.199,-.032],[x,y+.199,.032],[x,y+(post?.423:.34),0]])
 for(let s of [-1,1])g.sphere([x,1.03,.034*s],.017,7)
 }
 for(let y of [.215,1.235]){iron();bar(-.06,y,.18,.086,.092);g.cylinder([0,y-.107,0],[0,y+.107,0],.061,.061,12);gold();for(let h of [-.08,.08])g.torus([0,y+h,0],[0,1,0],.061,.01,12)}
 for(let s of [-1,1]){
 iron();for(let i=0;i<4;i++)for(let d of [-1,1]){
 let x=.292+i*.528,path=[[x,.422,s*.04],[x+d*.024,.536,s*.04],[x+d*.128,.638,s*.04]]
 for(let k=0;k<23;k++){let a=k*.294,r=.126-.004*k;path.push([x+d*(.124+Math.sin(a)*r),.8-Math.cos(a)*r,s*.04])}g.tube(path,.015,6)
 }
 bar(2.061,1.03,.222,.32,.046,s*.055);gold();g.torus([2.05,1.017,s*.119],[0,0,1],.087,.016,18);g.sphere([2.05,1.103,s*.095],.04,10)
 for(let j=0;j<8;j++){let a=j*.7854;g.sphere([1.084+.14*Math.cos(a),1.04+.14*Math.sin(a),s*.065],.021,8)}
 iron();g.cylinder([1.084,1.04,0],[1.084,1.04,s*.063],.164,.164,24);gold();g.torus([1.084,1.04,s*.064],[0,0,1],.157,.01,24);g.save().translate(1.084,1.04,s*.068).rotate(0,0,.7854);bar(0,0,.141,.141,.023);g.restore()
 }
})}

;$run.rule=2;$module("woodlatch.js",$m,{"game":true});
