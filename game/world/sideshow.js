import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./sideshow.js";$run.rule=3;
import {build,material} from "./mesh/mesh.js"
export {attributes} from "./mesh/mesh.js"
export const schema='bool'
export const wear=`
let p=c.local;let uv=vec2f(p.x+p.z,p.y);
let streak=bellNoise(uv*vec2f(27.,1.8));let rot=bellNoise(uv*vec2f(2.4,.61));let chip=bellNoise(uv*72.);
let stain=smoothstep(.55,.84,rot*.64+streak*.36);
s.color*=mix(vec3f(.74+.34*chip),vec3f(.34,.16,.095),stain)*(.4+.6*smoothstep(.0,.65,p.y));
s.roughness=clamp(.31+.24*chip-.19*streak,.12,.66);
s.emissive=(s.emissive+vec3f(.147,.112,.088))*s.color;
`
export const shader=material({}, {},0,{fragment:wear+`if(p.z>19.45 && p.y<5.4 && max(s.color.r,s.color.g)<.023){s.roughness=1.;s.metalness=1.;s.color*=.03;}`})
export function mesh(m){build(m,g=>{
 const red='#b12122',bone='#ffdb99',ink='#180e13',brass='#c78337',lip='#7a1015',tau=6.2831853
 let seed=712,r=()=> (seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296
 const dye=(c,e=0)=>g.color(c).metalness(c===brass?.62:0).emissive('#ffb45a',e)
 function ball(c,x,y,z,w,h=w,d=w,e=0,n=12){dye(c,e).sphere([x,y,z],[w,h,d],n)}
 function cord(c,path,w){dye(c).tube(path,w,6)}
 function polar(a,y,R){return [Math.sin(a)*R,y,Math.cos(a)*R]}
 for(let i=0;i<32;i++){
 let P=(u,y,R)=>polar(tau*(i+u)/32,y,R),c=i%2?red:bone
 let roof=(u,v)=>P(u,6.7+22.5*v**2.23+(.34+.35*Math.sin(v*3.14))*Math.cos(u*tau)*(1-v),18.4-17.9*v+.09*Math.sin(u*12.566)*Math.sin(v*3.14))
 dye(c,.18).parametric(roof,6,14)
 cord('#926341',Array.from({length:15},(_,j)=>roof(0,j/14)),.051)
 dye(c).parametric((u,v)=>P(u,7*v-.08,17.61+.36*Math.sin(u*3.14)+.11*Math.sin(u*19+v*2)-.22*Math.sin(v*3.14)),10,5)
 let last=P(0,6.15,18.48)
 for(let k=1;k<=12;k++){
 let u=k/12,b=P(u,6.15-.75*Math.abs(Math.sin(u*tau))-(r()<.11?r()*1.27:r()*.12),18.48)
 dye(c).quad(last,b,roof(u,0),roof(u-1/12,0));last=b
 if(k%3===0)ball(bone,...P(u,6.61+.34*Math.cos(u*tau),18.55),.104,.124,.104,r()<.13?0:5,6)
 }
 if(i>2&&i<30){cord('#502f1b',[P(0,-.1,18.2),roof(0,0)],.099);cord('#af8f5b',[roof(0,0),P(0,2.4,20.46),P(0,.21,21.7)],.035);cord(ink,[P(0,-.1,21.8),P(0,.57,21.59)],.098)}
 if(i%4===0){let path=[];for(let j=0;j<=24;j++){let v=j/24,a=P(0,7+22.3*v-3*Math.sin(v*3.14),18.4-18*v);path.push(a);if(j%2)ball(bone,...a,.115,.115,.115,4,6)}cord(ink,path,.033)}
 }
 function flag(x,y,z,w){cord(brass,[[x,y-4,z],[x,y+.15,z]],.085);ball(brass,x,y+.17,z,.165);for(let k=0;k<3;k++)dye(k===1?bone:red,.22).parametric((u,v)=>[x+w*u,y-w*(.13*u+.33*(k+v)/3*(1-u)+.033*Math.sin(u*7)),z+.42*Math.sin(u*10)],14,1)}
 flag(0,33,0,7);for(let s of [-1,1]){cord('#553326',[[s*6,.01,18],[s*6,14,18]],.17);flag(s*6,14,18,3.6)}
 
 ball('#8e1d17',0,6,17.43,6,6.21,1.65,0,36);ball(bone,0,6,18,5.64,6,1.72,.18,36)
 for(let s of [-1,1]){
 for(let k=0;k<9;k++)ball(k%2?lip:red,s*(5+.32*Math.sin(k)),5.6+k*.56,17.9,.85+r()*.46,.88,1)
 ball(red,s*3.94,5.43,19.26,1.04,.81,.43)
 g.save().translate(2*s,7.54,19.42).rotate(0,0,s*.26)
 ball(ink,0,0,0,1.15,1.46,.4);ball('#e5ab63',-.19*s,-.12,.24,.69,.86,.32)
 ball(ink,-.31*s,-.29,.5,.39,.58,.22);ball(bone,-.32*s,-.34,.72,.122,.122,.12,12)
 dye(ink).tri([-1,1,0],[1,1,0],[.16*s,3.23,-.6]);cord(ink,[[-1.24*s,1.03,.32],[.12*s,1.71,.26],[1.53*s,1.4,-.16]],.19);g.restore()
 }
 let mouth=(u,v)=>[u*4.35,.15+4.79*u*u+v*(1-u*u)*4.12,19.95-.38*u*u+.11*Math.sin(v*3)]
 dye(ink).parametric((u,v)=>mouth(2*u-1,v),30,6)
 for(let v of [0,1]){cord(red,Array.from({length:29},(_,j)=>mouth(j/14-1,v)),.29)
 for(let j=-8;j<=8;j++){if(!v&&Math.abs(j)<4)continue;let u=j/9.5,[x,y,z]=mouth(u,v),h=(1-u*u)*(.58+r()*.72)
 g.save().translate(x,y,z+.04).rotate(0,0,(v?.21:1.17)*u+r()*.23-.12);dye(bone,.32).box([-.219,v?-h:0,-.15],[.219,v?0:h,.21],.079);g.restore()}}
 ball(red,0,5.95,19.93,1.19,1.04,1.14,.36,22)
 for(let j=0;j<44;j++){let a=tau*j/44;ball(bone,5.85*Math.sin(a),6+6.04*Math.cos(a),18.65,.16,.16,.16,j%7?6:0,8)}
})}

;$run.rule=2;$module("sideshow.js",$m,{"game":true});
