import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./greygrid.js";$run.rule=3;
import {material,build} from "./mesh/mesh.js"
import {wet,surfaces as highway} from "./greyroute.js"
export {attributes} from "./mesh/mesh.js"
export const schema='u8'
export const surfaces={...highway,greyFlag:'cdn/texture-stone.png.pbr.json'}
export const shader=material(surfaces,{},0,{recolor:Object.keys(surfaces),fragment:wet+`
if(p.y>.038 && p.y<.24 && c.normal.y>.45){
 let view=normalize(camera.at-p);let dist=distance(camera.at,p);
 let cell=fract((p.xz-vec2f(-4536.,14.))/72.+.5)*72.-36.;
 let q=abs(cell);let paving=p.y>.1;
 let drip=bellNoise(p.xz*vec2f(23.,27.));let ripple=.53*grain+.47*drip-.5;
 let puddle=smoothstep(.28,.72,.71*v+.29*grain);
 let smoothWater=mix(.19,1.,puddle)*(.68+.55*drip);
 let far=smoothstep(14.,57.,dist);
 let seam=abs(fract(p.xz*vec2f(.8,1.25))-.5);
 let crack=select(0.,smoothstep(.465,.497,max(seam.x,seam.y)),paving);
 if(paving){s.color*=.79-.39*crack-.21*puddle;s.roughness=.63-.43*puddle+.18*crack;}
 s.roughness=max(s.roughness,.13+.24*far);
 let source=select(vec2f(-7.62,7.62),vec2f(7.62,-7.62),cell.x>cell.y);
 let rel=cell-source;let stand=length(rel);
 let bulb=source-sign(source)*1.63;
 let reach=length(cell-bulb);
 let facet=select(vec3f(.78,.074,.018),vec3f(.024,1.,.69),abs(view.z)>abs(view.x));
 let ray=view.xz/max(view.y,.028);
 let r=rel-ray*(select(3.98,3.14,abs(view.z)>abs(view.x))-p.y);
 let across=normalize(vec2f(view.z,-view.x)+vec2f(.0001));
 let lateral=dot(across,r)+ripple*.89;
 let beam=exp(-7.*lateral*lateral-.138*dot(r,r));
 let gold=vec3f(1.,.545,.208);
 let amber=cell-bulb-ray*(5.14-p.y);
 let stripe=dot(across,amber)+ripple;
 var reflected=facet*beam*.62+gold*.65*exp(-3.*stripe*stripe-.061*dot(amber,amber));
 // Intersect the mirrored eye ray with the two nearest shop planes, then break the reflection on rain and joints.
 let dir=-view.xz;
 let travel=(sign(dir)*11.-cell)*sign(dir)/max(abs(dir),vec2f(.001));
 let run=min(travel.x,travel.y);
 let hit=cell+dir*run;
 let along=max(abs(hit.x),abs(hit.y));
 let bay=fract((along-11.+ripple*.73)/6.25);
 let height=run*view.y+p.y+ripple*1.7;
 let pane=smoothstep(.11,.23,abs(bay-.5))*(1.-smoothstep(.43,.5,abs(bay-.5)));
 let glass=smoothstep(.25,.86,height)*(1.-smoothstep(2.42,3.32,height));
 reflected+=gold*glass*(.058+.32*pane)*smoothstep(10.6,11.5,along)*(1.-smoothstep(27.,39.,run));
 let edge=min(q.x,q.y);let block=max(q.x,q.y);
 let pools=gold*(.072*exp(-.103*reach*reach)+.094*smoothstep(5.5,11.,edge)*smoothstep(10.,12.,block)*(.6+.34*cos(block*2.)))+facet*.033*exp(-.47*stand*stand);
 s.emissive+=(pools+reflected*smoothWater*(1.-far))*(1.-.86*crack)*smoothstep(.26,.55,stand);
}`})
export function mesh(m,lod,t){build(m,g=>{
 const type=t.greygrid, box=(x,y,z,w,h,d,b=0)=>g.box([x-w*.5,y-h*.5,z-d*.5],[x+w*.5,y+h*.5,z+d*.5],b)
 if(type===2){g.surface('basalt',2).color('#303439');box(0,-.12,0,1100,.24,950);return}
 g.surface('basalt',1.75).color('#3c4042');box(0,.031,0,72,.062,72)
 g.surface(null).color('#c2bb9d').roughness(.55)
 for(let k=0;k<4;k++){
  g.save().rotate(0,Math.PI*.5*k,0)
  for(let x=12;x<36;x+=6)box(x,.069,0,3,.008,.13)
  for(let z=-5.6;z<6;z+=1.13)box(9,.071,z,2.34,.006,.54)
  box(11,.07,-3.24,.36,.009,5.95);box(22,.071,6.57,28,.006,.078);box(22,.071,6.34,28,.006,.056)
  g.surface('greyFlag',2.42).color('#867d72');box(21.5,.124,21.5,29,.152,29,.042)
  g.color('#ab9d88');box(21.55,.147,7.18,28.8,.164,.32,.027);box(7.18,.147,21.55,.32,.164,28.8,.027)
  g.surface('saltIron',.85).color('#413f39').metalness(.8);box(13,.075,6.13,.71,.012,.53);for(let j=0;j<6;j++)g.color('#111615').box(12.71+.115*j,.084,6.13,.053,.007,.423)
  g.restore()
 }
 if(type===1){for(let a of [-1,1])for(let w of [-.74,.74]){g.color('#101315');box(0,.075,a*3.1+w,72,.012,.183);g.color('#776e68').metalness(.87).roughness(.21);box(0,.082,a*3.1+w,72,.007,.085)}}
})}

;$run.rule=2;$module("greygrid.js",$m,{"game":true});
