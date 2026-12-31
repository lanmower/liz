import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./oracleDoll.js";$run.rule=3;import {build,material} from "./mesh/mesh.js"
export {attributes} from "./mesh/mesh.js"
export const schema='bool',local=true
export const shader=material({}, {},0,{fragment:`let p=c.local.xy;let n=bellNoise(p*78.);let age=smoothstep(.54,.72,n*.42+.58*bellNoise(p*20.));s.color*=(.57+.42*n)*mix(vec3f(1.),vec3f(.52,.32,.19),age);s.emissive+=.076*s.color;s.roughness=.31+.14*n;`})
export function mesh(m){build(m,g=>{
 const bone='#ebc7a1',rouge='#8f1522',hair='#30171a',hole='#130811',gold='#cf9741'
 function o(c,x,y,z,w,h=w,d=w,e=0,n=14){g.color(c).emissive(c,e).sphere([x,y,z],[w,h,d],n)}
 function line(c,path,r){g.color(c).emissive(c,0).tube(path,r,7)}
 o(hair,0,.072,-.06,.364,.424,.29,0,24)
 o(bone,0,0,.005,.293,.345,.264,0,36)
 o(hole,0,-.163,.229,.122,.099,.044)
 for(let s of [-1,1]){
  for(let i=0;i<7;i++){let a=i*.24;o(i%2?hair:'#4e2422',s*(.33*Math.cos(a)+.015),.36*Math.sin(a)+.09,.115,.098,.119,.097);o(hair,s*(.32+.032*Math.sin(i*1.7)),.07-.072*i,.015,.081,.092,.104)}
  o(gold,s*.31,-.189,.11,.031,.077,.03)
  g.save().translate(s*.116,.046,.242).rotate(0,.34*s,0)
  o('#482026',0,0,0,.1,.096,.034);o('#a9865a',0,-.003,.015,.072,.068,.058);o(hole,-s*.009,-.004,.058,.051,.054,.025);o('#fff0bf',-.012,.01,.082,.009,.009,.008,5)
  line(hair,[[-.096*s,.085,.009],[-.03*s,.129,.026],[.025*s,.132,.017],[.09*s,.108,.003]],[.006,.016,.013,.003]);line('#49161a',[[0,-.064,.027],[.014,-.1,.014],[.01,-.158,-.014]],[.014,.01,.002]);g.restore()
  o('#ae5042',s*.182,-.081,.194,.046,.04,.017)
  line(rouge,[[0,-.102,.266],[s*.052,-.088,.258],[s*.103,-.111,.245],[s*.165,-.138,.185]],[.015,.018,.014,.003]);line(rouge,[[0,-.253,.233],[s*.072,-.224,.242],[s*.115,-.152,.238]],.014)
  for(let i=0;i<4;i++){let x=s*(.014+i*.026);o(bone,x,-.119,.273-i*.007,.013,.02,.01);if(i!==1)o(bone,x,-.227+i*.009,.257-i*.004,.012,.019,.01)}
 }
 o(bone,0,-.031,.264,.038,.059,.039);o('#772926',0,-.049,.291,.018,.008,.006)
 line('#562727',[[.07,.302,.125],[.02,.199,.22],[.064,.16,.234],[.044,.122,.247]],.003)
 o('#711327',0,.365,-.031,.365,.192,.298,0,22);o(gold,0,.331,.264,.07,.093,.03);o('#124f56',0,.331,.29,.045,.063,.023)
})}

;$run.rule=2;$module("oracleDoll.js",$m,{"game":true});
