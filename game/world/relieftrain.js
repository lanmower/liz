import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./relieftrain.js";$run.rule=3;
import {build,material} from "./mesh/mesh.js"
export {attributes} from "./mesh/mesh.js"
export const schema='bool'
export const shader=material({}, {},0,{fragment:`
 let p=c.local; let grit=bellNoise(vec2f(p.x+.6*p.z,p.y*.17)*49.);
 let wet=bellNoise(vec2f(p.x+p.z,p.y*.44)*4.7);
 s.color*=.61+.24*grit+.35*wet;
 s.roughness=clamp(s.roughness+.11*grit-.15*wet,.13,.78);
 if(length(s.emissive)>.001 && p.x>10.){
   let blind=smoothstep(.36,.64,bellNoise(p.xy*vec2f(4.,1.4)));
   s.emissive*=.34+.58*blind+.23*grit;
 }
 let stripe=pow(max(0.,dot(s.normal,normalize(vec3f(0.,.63,.78)))),34.);
 if(p.x<5. && p.y>2.){s.emissive+=stripe*vec3f(.052,.081,.11)*(.4+wet);}
 let rim=1.-abs(dot(normalize(camera.at-c.at),s.normal));
 s.emissive+=(.012+.05*rim*rim)*vec3f(.46,.66,1.)*max(0.,s.normal.y+.2);
`})
export function mesh(m){build(m,g=>{
 const iron='#292e30',black='#15191d',steel='#a1a6a6',red='#9f281d',gold='#d3a056',cream='#e5d6b6',lake='#652326'
 const paint=(c,e=0)=>{g.color(c).roughness(c===steel?.2:.33).metalness(c===gold||c===steel?.76:.29).emissive(e?c:null,e)}
 function box(c,x,y,z,w,h,d,b=0,e=0){paint(c,e);g.box([x-w/2,y-h/2,z-d/2],[x+w/2,y+h/2,z+d/2],b)}
 function axle(c,x,y,z,r,l,n=12,e=0){paint(c,e);g.cylinder([x,y,z-l/2],[x,y,z+l/2],r,r,n)}
 function drum(c,x,y,z,r,l,n=22,e=0){paint(c,e);g.cylinder([x-l/2,y,z],[x+l/2,y,z],r,r,n)}
 function spin(c,x,y,points,n=14){paint(c);g.save().translate(x,y,0);g.lathe(points,n);g.restore()}
 function pipe(c,path,r){paint(c);g.tube(path,r,6)}
 const sides=[-1,1]
 function buffers(x,a){box(red,x,1.24,0,.16,.32,2.67,.025);for(let s of sides){drum(black,x+.18*a,1.24,s*.865,.106,.31,9);drum(iron,x+.34*a,1.24,s*.865,.203,.05,12)}drum(iron,x+.29*a,1.24,0,.093,.52,8)}
 function truck(x){for(const z of sides){for(const t of [-1,1])axle(black,x+t*.96,.66,z*.753,.45,.16);box(iron,x,.74,z*.896,3.02,.31,.16);box(black,x,.98,z*.89,2.14,.09,.19);for(const t of [-1,1])box(iron,x+t*.96,.66,z*1,.32,.36,.21)}}
 
 box(black,0,1.38,0,10,.68,1.29);box(iron,.02,1.98,0,10.45,.15,2.59,.026);buffers(-5.18,-1);truck(-3.45)
 drum(iron,-.54,2.884,0,.91,7.16,32);drum(black,-3.7,2.884,0,.946,1.84,32)
 drum(iron,-4.654,2.884,0,.81,.15,28);drum(black,-4.73,2.884,0,.716,.13,24);drum(steel,-4.84,2.884,0,.1,.16)
 for(let i=0;i<8;i++){let a=i*.7854;drum(steel,-4.766,2.884+.717*Math.cos(a),.717*Math.sin(a),.04,.107,6)}
 for(let x of [-4.54,-2.77,-1.55,-.27,1.01,2.27])drum(x===-4.54?iron:'#726348',x,2.884,0,x===-4.54?.964:.926,.04,28)
 spin(black,-3.93,3.74,[[.49,0],[.29,.11],[.24,.45],[.32,.61],[.32,.685],[.196,.69],[.18,.46]],20)
 spin(gold,-3.93,4.34,[[.33,0],[.33,.067]],20)
 spin(iron,-1,3.68,[[.59,0],[.4,.15],[.39,.39],[.3,.5],[.12,.54],[0,.55]])
 spin(gold,1.35,3.73,[[.34,0],[.24,.1],[.24,.34],[.28,.38],[.28,.41],[0,.42]])
 box(iron,3.96,2.1,0,2.26,1.46,2.57,.04);box(black,4,4.04,0,2.64,.17,2.79,.06);box(iron,3,3.48,0,.11,.99,2.59)
 for(const s of sides){
  box(red,.01,1.953,s*1.298,10.39,.042,.021)
  box(iron,3.96,3.4,1.26*s,2.26,1.19,.08);box('#ff9b45',3.82,3.441,s*1.307,1.47,.84,.02,0,.97);box(black,3.96,3.432,s*1.32,.109,.93,.04)
  box(gold,3.9,2.45,s*1.305,.92,.27,.04);box(red,3.9,2.45,s*1.33,.845,.219,.03)
  for(let i=0;i<3;i++)box(iron,4.84,1.48-i*.32,s*1.205,.61,.07,.27)
  drum(steel,-.8,3.09,s*.989,.03,7.48,7);for(let x=-4.31;x<3;x+=1.14)axle(gold,x,3.09,s*.936,.048,.17,6)
  pipe('#9b6843',[[-3.15,2.08,s*.95],[-2.91,2.43,s*.956],[2.4,2.43,s*.956],[2.91,2.19,s*1.071]],.052)
  drum(iron,-3.24,1.29,s*1.056,.314,1.08,14);drum(steel,-3.75,1.29,s*1.056,.333,.05,14)
  for(let x of [-1.85,.01,1.87]){
   let z=.75*s;paint(steel);g.save().translate(x,1.083,z).rotate(Math.PI/2,0,0);g.lathe([[.795,-.074],[.873,-.074],[.873,.074],[.795,.074],[.795,-.074]],26);g.restore()
   for(let i=0;i<8;i++){g.save().translate(x,1.083,z).rotate(0,0,i*Math.PI/8);box(iron,0,0,0,1.61,.058,.113);g.restore()}
   axle(iron,x,1.083,z,.218,.25);axle(steel,x,1.083,s*.895,.125,.052);axle(iron,x-.19,.84,s*.94,.196,.34)
   axle(steel,x-.19,.84,s*1.16,.093,.12,9)
  }
  box(steel,-.18,.84,s*1.114,3.91,.127,.081);pipe(steel,[[-2.9,1.258,s*1.25],[-2.23,1.258,s*1.25],[-.18,.84,s*1.25]],.083)
  drum(iron,-5,1.74,s*.83,.153,.26,12);drum('#ffdb97',-5.15,1.74,s*.83,.119,.054,12,4)
 }
 
 box(iron,7.88,2.274,0,4.82,2.12,2.63,.09);box(black,7.88,3.34,0,4.97,.122,2.76,.031)
 for(const s of sides){for(let x of [6.28,7.88,9.48])axle(black,x,.74,s*.75,.53,.17);box(iron,7.88,.96,s*.9,4.38,.36,.19);for(let y of [1.59,3.12])box(gold,7.88,y,s*1.32,4.5,.027,.015);axle(gold,7.88,2.42,s*1.33,.406,.043,16);axle(lake,7.88,2.42,s*1.37,.343,.047,16)}
 paint(black);g.flat();for(let i=0;i<18;i++)g.sphere([6.11+i%6*.69,3.298,Math.floor(i/6)*.77-.77],[.72,.416+.14*Math.sin(i*17),.532],6)
 buffers(10.35,1)
 for(let j=0;j<2;j++){
  let X=19.19+17.05*j;g.save().translate(X,0,0)
  truck(-5.78);truck(5.78);box(black,0,1.3,0,16.26,.25,2.74);box(lake,0,2.536,0,16.12,2.284,2.8,.055)
  paint(iron);g.parametric((u,v)=>[16.43*(v-.5),3.653+.399*Math.sin(Math.PI*u),2.98*(u-.5)],10,1)
  for(let s of sides){
   box(black,8.265*s,2.39,0,.46,2.19,1.39);box(cream,0,2.906,s*1.41,15.96,1.275,.036)
   for(let y of [1.571,2.194,3.586])box(gold,0,y,s*1.422,15.95,.04,.043)
   box(black,0,1.296,s*1.491,15.76,.093,.25)
   for(let i=-5;i<=5;i++){
    let x=i*1.348;if(!i)continue
    box(black,x,2.927,s*1.439,1.175,1.058,.048,.036);box('#ffba70',x,2.917,s*1.47,1.04,.923,.02,0,i===3-j?.028:.61+.34*Math.cos(i*133+j));box(black,x,3.183,s*1.492,1.139,.053,.036)
    if((i+j)%3===0){box('#463124',x+.17,2.688,s*1.49,.27,.468,.017);axle('#463124',x+.17,2.98,s*1.49,.134,.02,9)}
   }
   box(cream,0,2.689,s*1.44,1.39,1.656,.058,0,.28);for(let a of sides)box('#cd221e',0,2.669,s*(1.478+a*.003),a===1?1.131:.362,a===1?.362:1.131,.013,0,.64)
   if(s===1)for(let i=-4;i<=4;i++){box(black,i*1.78,4.065,0,.25,.146,.377)}
  }
  if(j)for(let z of sides){drum(iron,8.093,2,z, .167,.24);drum('#ff2216',8.23,2,z,.129,.052,10,4)}
  g.restore()
 }
})}

;$run.rule=2;$module("relieftrain.js",$m,{"game":true});
