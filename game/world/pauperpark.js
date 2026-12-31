import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./pauperpark.js";$run.rule=3;import {material as scenePaint} from "./relief.js"

import {build,material} from "./stoneBudget.js"
export {attributes} from "./mesh/mesh.js"
export const schema='bool'
export const surfaces={pauperLime:'cdn/texture-stone.png.pbr.json',pauperRust:'cdn/texture-iron.png.pbr.json',pauperMud:'cdn/texture-gravel.png.pbr.json'}
export const shader=scenePaint(surfaces,{},0,{recolor:Object.keys(surfaces),normalScale:1.13,fragment:`
 let p=c.at;let n=c.normal;let q=p.xz+p.y*vec2f(.37,.82);let a=bellNoise(q*1.73);let b=bellNoise(q*8.1);let grit=bellNoise(q*63.);
 if(p.y<.010 && n.y>.94){
 let bend=-25.-3.*smoothstep(2.,10.4,p.z);
 let dist=length(vec2f(p.x-bend,min(0.,p.z-2.)));
 let bed=1.-smoothstep(.74,1.67,dist+.79*(a-.5)+.42*(b-.5));
 let pool=smoothstep(.65,.93,a+.28*b+.095*grit)*bed;
 s.color*=mix(vec3f(.26,.32,.155),vec3f(1.,.94,.86),bed)*(.41+.48*b+.43*grit)*(1.-.53*pool);
 s.normal=normalize(mix(s.normal,n,.16+.83*pool));s.roughness=mix(.79-.25*bed,.105,pool);
 }else{
 let soil=1.-smoothstep(.04,.72,p.y);let run=bellNoise(vec2f((p.x+p.z)*13.,p.y*1.34));
 let moss=smoothstep(.57,.87,.43*a+.2*b+.16*grit+.24*run+.32*soil+.3*n.y);
 s.color*=mix(vec3f(1.),vec3f(.33,.45,.15),moss)*(.45+.35*b+.28*run+.28*grit)*(1.-.47*soil);
 s.roughness=mix(s.roughness*.76,.84,moss);
 }`})
export function mesh(m){build(m,g=>{
 let seed=7217;const r=()=>(seed=seed*16807%2147483647)/2147483647,{sin,cos,PI}=Math
 const stone=(c=.61)=>g.color(c+.079*r(),.02,84).surface('pauperLime',1.17).roughness(.83).metalness(0),iron=()=>g.color('#393333').surface('pauperRust',.48).roughness(.59).metalness(.62)
 const box=(x,y,z,w,h,d,b=.017)=>g.box([x-w/2,y,z-d/2],[x+w/2,y+h,z+d/2],b)
 g.color('#867c6c').surface('pauperMud',1.61);g.quad([-30,.009,10.4],[-16,.009,10.4],[-16,.009,-8],[-30,.009,-8])
 
 function ivy(x,y,z,h){g.save();g.surface(null).metalness(0).roughness(.84)
 for(let j=0;j<6;j++){
 let u=x+r()*.68-.34,v=y,w=z+r()*.065,L=Math.ceil(h*(.26+r()*.74)*10),path=[[u,v,w]]
 for(let k=1;k<=L;k++){
 u+=.077*sin(k*.72+j);v-=.103;path.push([u,v,w]);let d=k%2?-1:1,s=.073+r()*.087
 g.color(.28+.22*r(),.063,108+r()*35)
 const A=[u,v,w],B=[u+s*d,v-s,w+s*.54],C=[u+s*d*.11,v-s*.9,w+.03],D=[u+d*s*.97,v+.022,w+.02];g.tri(A,C,B);g.tri(A,B,D)
 }g.color('#483931').tube(path,.009,4)
 }g.restore()}
 function rail(x,y,z,l){iron();for(let h of [.11,.79])box(x,y+h,z,l,.045,.056,.005)
 let N=Math.floor(l/.176);for(let i=1;i<N;i++){
 let u=x-l/2+i*l/N,H=r()<.09?.53:1.02+r()*.08
 box(u,y,z,.028,H,.033,0);g.cylinder([u,y+H-.05,z],[u,y+H+.137,z],.059,.002,4)
 if(i%2===0&&H>1)g.torus([u,y+.633,z],[0,0,1],.149,.012,11)
 }}
 
 function wall(x,z,turn,l,N){g.save();g.translate(x,0,z);g.rotate(0,turn,0)
 for(let j=0;j<N;j++){
 let d=l/N,c=d*j+d/2;stone(.41);box(c,-.12,0,d,.93,.45)
 for(let k=0;k<3;k++)for(let i=0;i<4;i++){stone(.5);box(c+d*((i+.5)/4-.5),k*.27,0,d/4-.007,.266,.51+r()*.05)}
 stone();box(c,.8,0,d-.007,.112,.61);rail(c,.88,0,d)
 if(j>0||turn!==0){stone(.53);box(d*j,0,0,.49,1.96,.61);stone();box(d*j,1.91,0,.61,.16,.7);box(d*j,2.05,0,.46,.095,.51);if(j%2)ivy(d*j,2.13,.35,1.87)}
 }g.restore()}
 wall(-30,-8,0,14,5);wall(-30,10.12,PI/2,18.12,6);wall(-16,-8,-PI/2,18.12,6);stone();box(-16,0,10, .54,1.91,.6);box(-16,1.9,10,.62,.16,.68)
 
 const Z=-7.26
 function rib(x,y,z,w,h,t,d,side,end){const p=[]
 for(let i=0;i<=end;i++){let a=i*.105;let u=x+side*w*(2*cos(a)-1),v=y+h*sin(a);p.push([u,v,z])}
 g.tube(p,[[-t,-d],[t,-d],[t,d],[t*.74,d*1.13],[-t*.8,d*1.13],[-t,d]])
 if(t>.12){stone(.72);g.tube(p.map(([u,v])=>[u,v,z+d]),.072,7)} }
 for(let j=0;j<4;j++){
 let x=-29+4*j,H=[3.7,4.41,3.7,2.31][j];stone(.5);box(x,0,Z,.97,.52,1.02)
 for(let k=0;k<Math.ceil(H/.46);k++){stone(.57);box(x,k*.46,Z,.693+r()*.03,.457,.78)}
 for(let d of [-1,0,1]){stone();g.cylinder([x+d*.21,.45,Z+.39],[x+d*.21,H,Z+.39],d?.099:.145,d?.099:.145,9)}
 for(let k=0;k<3;k++){stone();box(x,H-.28+k*.109,Z,.77+k*.1,.11,.99+k*.1)}
 if(j===1){stone();box(x,4.4,Z,.55,1.41,.65);g.cylinder([x,5.77,Z],[x,6.57,Z],.43,.039,4)}
 ivy(x,H+.05,Z+.61,2.56)
 }
 for(let i=0;i<3;i++)for(let side of [-1,1]){
 if(i===2&&side===1)continue;let x=-27+4*i;stone();rib(x,3.52,Z,2,3.16,.23,.32,side,i===0?10:i===1?(side===1?4:7):(side===1?1:3))
 if(i===0){for(let dx of [-1,1]){stone();rib(x+dx,3.39,Z,1,1.4,.093,.139,side,10)}
 stone();g.cylinder([x,.91,Z],[x,3.44,Z],.136,.136,9);g.torus([x,5.08,Z],[0,0,1],.567,.091,24);for(let k=0;k<3;k++)g.torus([x+.29*cos(k*2.094),5.08+.29*sin(k*2.094),Z],[0,0,1],.243,.047,12)
 }}
 ivy(-26.57,6.03,Z+.37,1.47);ivy(-24.48,5.03,Z+.36,2.29)
 
 for(let [x,z,a] of [[-23.72,6.36,-.137],[-18.1,-3.68,.084]]){
 g.save();g.translate(x,0,z);g.rotate(.064,-.32,a);stone(.45);box(0,-.16,0,1,.36,.81);stone();box(0,.17,0,.83,.21,.69);box(0,.36,0,.61,.32,.53);box(0,.66,0,.7,.115,.58);box(0,.75,0,.237,1.73,.218);box(0,1.788,0,1.27,.24,.201);g.torus([0,1.91,0],[0,0,1],.408,.073,22);stone(.75);g.cylinder([0,1.91,.093],[0,1.91,.145],.157,.135,10);ivy(0,.775,.298,.57);g.restore()
 }
 g.surface(null).metalness(0)
 for(let i=0;i<1120;i++){
 let z=-7.5+r()*17.4,x=-29.7+r()*13.4;if(x< -21.8&&x> -28.7&&z>=-4&&z<=3)continue
 let clear=Math.abs(x+25+3*Math.max(0,Math.min(1,(z-2)/8.4)))<1.55&&z>1
 if(i%3===1||clear){let s=.03+r()*.051;g.color(.32+r()*.2,.066,52+r()*42);g.quad([x-s,.011,z],[x,.013,z-s],[x+s,.026,z+s],[x,.012,z+s]);continue}
 for(let j=0;j<9;j++){let h=.045+r()*.31,t=j*2.4,w=.017*r()+.009;g.color(.22+r()*.32,.054,76+51*r());g.tri([x-w,.005,z],[x+w,.005,z+.011],[x+h*cos(t),h,z+h*sin(t)])}
 }
})}

;$run.rule=2;$module("pauperpark.js",$m,{"game":true});
