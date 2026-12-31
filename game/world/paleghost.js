import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./paleghost.js";$run.rule=3;
import {build,material} from "./mesh/mesh.js"
export {attributes} from "./mesh/mesh.js"
export const schema='u8',local=true
export const surfaces={pall:'cdn/texture-canvas.png.pbr.json',glassEye:'cdn/texture-stone.png.pbr.json'}
export const shader=material(surfaces,{},0,{recolor:Object.keys(surfaces),vertex:`
 if(paleghost(k)>0. && v.at.y<.2){let power=clamp(.19-v.at.y,0.,1.);c.local.x+=.23*power*sin(v.at.y*5.+camera.time*5.8+v.at.z*4.);c.local.z+=.23*power*cos(v.at.x*4.+camera.time*3.);}
`,fragment:`let q=c.local;let bleed=bellNoise(vec2f(q.x*9.+q.z*5.,q.y*1.39));s.color*=.52+.58*bleed;s.emissive+=s.color*.12;`})
export function mesh(m,l,t){build(m,g=>{
 const pi=Math.PI,red='#8e1f2c',cream='#eee2c1',black='#180f17'
 function orb(c,p,d){g.color(c).sphere(p,d,16)}
 if(t.paleghost===0){g.surface('glassEye',1.34).roughness(.2);orb(cream,[0,0,0],[1.04,1,.87]);g.surface(null).emissive('#ff1446',2.22);orb(red,[0,0,.717],[.65,.65,.23]);g.emissive('#ff1453',6).color(cream).torus([0,0,.755],[0,0,1],.594,.043,21);g.emissive('#060208',.01);orb(black,[0,0,.91],[.173,.49,.079]);g.emissive('#fff5ea',3);orb(cream,[.119,.249,.975],.067);g.emissive('#df0d35',1);for(let j=0;j<12;j++){let u=j*pi/6,x=Math.cos(u),y=Math.sin(u);g.tube([[x*.57,y*.57,.76],[x*.73-y*.075,y*.73+x*.075,.61],[x*.88,y*.88,.44],[x,y,.2]],.011,4)}return}
 g.surface('pall',1.5).color('#aba294');g.parametric((u,v)=>{let a=u*pi*2,r=.28+v*.39+.11*Math.cos(a*9)*v;return [r*Math.cos(a),.46-v*(1.84+.18*Math.cos(13*a)),r*Math.sin(a)]},40,6)
 g.surface('glassEye',.88);orb(cream,[0,.64,0],[.429,.591,.4]);orb(black,[0,.475,.352],[.136,.247,.083]);for(let s of [-1,1]){orb(black,[s*.19,.81,.33],[.135,.127,.09]);g.save().surface(null).emissive('#ff5026',5);orb(red,[s*.19,.803,.405],.036);g.restore();g.surface('pall',1).color(cream).tube([[s*.19,.26,0],[s*.56,.14,.13],[s*.48,.35,.63],[s*.5,.47,.96]],[.14,.13,.092,.063],8);for(let j=0;j<4;j++){let a=j*.042;g.color('#cec2a3').tube([[s*.5,.47,.96],[s*(.46+a),.56+a,1.12],[s*(.43+a),.54+a,1.24]],.018,5)}}
})}

;$run.rule=2;$module("paleghost.js",$m,{"game":true});
