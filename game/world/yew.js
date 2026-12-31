import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./yew.js";$run.rule=3;
import {build,material} from "./mesh/mesh.js"
import {rookSprays} from "./rookleaf.js"
export {attributes} from "./mesh/mesh.js"
export const schema='f32',bounds=[1.6,5,9]
export const surfaces={bedStone:'cdn/texture-stone.png.pbr.json',paling:'cdn/texture-iron.png.pbr.json'},textures={thornSpray:rookSprays}
export const shader=material(surfaces,textures,.45,{recolor:['bedStone','paling']})
export function mesh(m,lod,t){build(m,g=>{
 let L=t.yew,seed=1234+Math.floor(L*87),r=()=> (seed=seed*16807%2147483647)/2147483647
 function box(y,z,w,h,d,b=.006){g.box([-w/2,y,z-d/2],[w/2,y+h,z+d/2],b)}
 g.surface('bedStone',1.3).color('#423c34');box(-.05,0,.53,.49,L)
 for(let i=0;i<3;i++){
 let z=-L/2
 while(z<L/2-.04){let l=Math.min(.54+r()*.45,L/2-z);if(L/2-z-l<.25)l=L/2-z
 g.color(.42+.06*i+.065*r(),.023,79);box(i*.208-.045,z+l/2,i===2?.735:.595+r()*.04,i===2?.128:.207,l-.005,.013);z+=l}
 }
 g.surface('paling',.56).color('#353638').metalness(.66).roughness(.41)
 for(let y of [.59,1.49,1.685])box(y,0,.062,.049,L)
 let n=Math.round(L/.156),step=L/n
 for(let i=0;i<n;i++){
 let z=(i+.5)*step-L/2,post=i%9===0,h=post?1.985:1.81+.027*Math.sin(i*.57)
 g.color(post?'#423f38':'#323639');box(.5,z,post?.074:.032,h-.5,post?.074:.032,.004)
 if(post){for(let y of [.515,.58,1.47,1.73,h-.06])box(y,z,.108,.056,.108);g.sphere([0,h,z],.068,9)}
 else {box(h-.03,z,.055,.032,.055);g.hull([[0,h+.146,z],[0,h+.041,z-.042],[0,h+.041,z+.042],[.023,h+.04,z],[-.023,h+.04,z],[0,h-.01,z]])}
 if(i<n-1&&!post&&(i+1)%9!==0)g.torus([0,1.612,z+step*.5],[1,0,0],.071,.009,10)
 }
 for(let i=0;i<Math.ceil(L*1.55);i++){
 let z=(r()-.5)*(L-.5),H=.44+1.33*r(),lean=r()-.5
 for(let s of [-1,1]){
 let path=[];for(let k=0;k<8;k++)path.push([s*(.095+.25*(1-k/7)**4),.43+H*k/7,z+lean*k/7+.059*Math.sin(k*2)])
 g.surface(null).color('#503e28').tube(path,[.024,.019,.016,.014,.012,.009,.006,.002],5)
 for(let j=0;j<19;j++){
 let u=r(),a=3*r()-1.5,b=.24+r()*.39,y=.44+H*u,Z=z+lean*u+.05*Math.sin(u*14),x=s*(.09+.25*(1-u)**4),w=b*.46,dx=s*(r()*.26+.035)
 let pt=(v,f)=>[x+dx*f,y+b*f*Math.cos(a)-v*w*Math.sin(a),Z+b*f*Math.sin(a)+v*w*Math.cos(a),(v+1)/2,1-f]
 g.save().texture('thornSpray',Math.floor(r()*3)).color(.31+.23*r(),.075,108+r()*39).roughness(.51).quad(pt(-1,0),pt(1,0),pt(1,1),pt(-1,1));g.restore()
 }
 }
 }
})}

;$run.rule=2;$module("yew.js",$m,{"game":true});
