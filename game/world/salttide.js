import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./salttide.js";$run.rule=3;import {material as scenePaint} from "./mesh/mesh.js"
import {build,material} from "./mesh/mesh.js"
export {attributes} from "./mesh/mesh.js"
export const schema='u8'
export const surfaces={tideoak:'cdn/texture-oak.png.pbr.json',tideiron:'cdn/texture-iron.png.pbr.json',tidestone:'cdn/texture-stone.png.pbr.json'}
export const shader=scenePaint(surfaces,{},0,{recolor:Object.keys(surfaces),fragment:`{
let q=c.at.xy+c.at.z*vec2f(.68,.13);let crust=bellNoise(q*38.)*.45+bellNoise(q*4.)*.55;
s.color=mix(s.color,vec3f(.095,.056,.033),smoothstep(.58,.78,crust)*.78)*(.56+.48*smoothstep(.03,.54,c.at.y+crust*.29));s.roughness=.26+.45*crust;
}`})
export function mesh(m,lod,t){build(m,g=>{
 const k=t.salttide,f=m.lod===1,N=f?24:12,S=[-1,1],wood=(c='#886245')=>g.surface('tideoak',1.45).color(c),iron=()=>g.surface('tideiron',.76).color('#57453b'),rope=()=>wood('#a48b67'),line=(p,r,n=6)=>g.tube(p,r,n),seq=(n,fn)=>Array.from({length:n+1},(_,i)=>fn(i/n)),rod=(a,b,r)=>g.cylinder(a,b,r,r,8)
 if(!k){
 g.rotate(0,0,.14)
 for(let s of S){
 const point=(u,h,d=0)=>{let a=u*2-1;return [s*((.32+.98*h-.51*h*h)*(1-a*a)*(.99+.08*a)+d),-.1+h*.82+a*a*.23,2.56*a]}
 for(let j=0;j<7;j++){
 wood(['#562923','#813530','#732924','#204842','#2c5850','#c5b287','#1d403e'][j]);let P=(i,h)=>point(i/N,(j+h)/7,h?.012:0)
 for(let i=0;i<N;i++){
 g.quad(P(i,0),P(i,1),P(i+1,1),P(i+1,0));if(j<6)g.quad(P(i,1),P(i+1,1),point((i+1)/N,(j+1)/7),point(i/N,(j+1)/7))
 }}
 wood('#583623');line(seq(N,u=>point(u,1)),.053,8)
 for(let i=1;i<12;i++)line(seq(5,h=>point(i/12,h,-.02)),.029,5)
 iron();rod([0,.04,s*2.56],[0,1.09,s*2.56],.048)
 }
 wood('#755339');for(let i=-1;i<=1;i++){let z=i*1.13,w=i?.576:.72;g.box([-w,.49,z-.16],[w,.56,z+.16],.012)}
 wood('#36241c');g.box([-.32,.026,-1.86],[.32,.09,1.86],.02)
 wood('#b38958');rod([.42,.61,-1.48],[-.23,.59,.93],.032);g.save();g.translate(-.31,.6,1.19);g.rotate(0,-.26,0);g.box([-.095,-.026,-.33],[.095,.026,.33],.021);g.restore()
 rope();for(let j=0;j<4;j++)g.torus([.23,.58+j*.026,0],[0,1,0],.119,.016,16)
 }else if(k===1){
 for(let s of S){wood('#564437');g.cylinder([s*3,-.18,0],[s*3,4.72+.27*s,0],.17,.092,10);iron();for(let y of [.41,3.77,4.18])rod([s*3,y,0],[s*3,y+.1,0],y<1?.179:.131);rope();for(let i=0;i<5;i++)g.torus([s*3,3.9+i*.046,0],[0,1,0],.13,.025,10)}
 let net=(x,y)=>[x,4-(1-x*x/9)*.81-y*(2.8+.31*Math.sin(3*x)),.18*y*Math.sin(x*2)]
 rope();line(seq(24,u=>net(6*u-3,0)),.036)
 for(let i=1;i<16;i++)g.sphere(net(i*.375-3,0),[.071,.112,.071],7)
 wood('#776951');for(let s of S)for(let i=-3;i<7;i+=f?.25:.5){let a=Math.max(0,(-3-i)/3),b=Math.min(1,(3-i)/3);if(b>a)line(seq(8,u=>{let y=a+u*(b-a);return net((i+3*y)*s,y)}),f?.009:.015,3)}
 iron();rod([3,4,0],[3,4,1],.052);rod([3,3.28,0],[3,4,.8],.039);g.translate(3,2.84,.91);rod([0,.49,0],[0,1.16,0],.013);g.lathe([[0,0],[.185,.04],[.16,.13],[.14,.14]],10);g.lathe([[.22,.45],[.084,.57],[.084,.69],[0,.69]],10)
 for(let x of S)for(let z of S)rod([x*.11,.11,z*.11],[x*.12,.46,z*.12],.014)
 g.surface(null).color('#ffcc83').emissive('#ffae44',3);rod([0,.13,0],[0,.46,0],.135)
 }else if(k===2){iron();g.rotate(.16,0,0);rod([0,.15,-1],[0,.15,1],.084);g.torus([0,.15,-1.13],[0,1,0],.169,.039,14);wood();rod([-.82,.15,-.66],[.82,.15,-.66],.09);iron();for(let s of S){line([[0,.15,.94],[s*.41,.15,.82],[s*.8,.15,.32]],.078);g.hull([[s*.8,.15,.57],[s*.93,.13,.26],[s*.56,.16,.31],[s*.78,.16,.06],[s*.8,.24,.32]])}}
 else {g.surface('tidestone',1.8);for(let i=0;i<13;i++){g.color(i%2?'#5a5148':'#484647');let r=1.26/(1+i*.41);g.hull(seq(19,u=>[Math.sin(u*49)*r+Math.cos(i*7)*1.7,Math.cos(u*99)*r*.64,Math.cos(u*47)*r*.77+Math.sin(i*7)*1.7]))}}
})}

;$run.rule=2;$module("salttide.js",$m,{"game":true});
