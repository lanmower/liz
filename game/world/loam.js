import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./loam.js";$run.rule=3;
export const loam=`
 let q=c.at.xz;
 let fade=1.-smoothstep(6.,22.,distance(c.at,camera.at));
 let bed=bellNoise(q*.83);
 let wash=bellNoise(q*vec2f(2.8,3.36)+bed*.73);
 let gravel=bellNoise(q*12.9+wash*.5);
 let chip=mix(.47,bellNoise(q*39.+gravel*.26),fade);
 let cuts=.36*bed+.34*wash+.2*gravel+.1*chip;
 let grit=smoothstep(.44,.71,cuts);
 let verge=smoothstep(.47,.72,.59*bed+.28*(1.-wash)+.13*chip);
 let fine=smoothstep(.5,.83,.48*chip+.36*gravel+.16*wash);
 let pore=clamp(.68+.53*s.normal.x-.47*s.normal.z+.76*(chip-.46),.17,1.35);
 let dust=mix(vec3f(.129,.071,.032),vec3f(.195,.124,.067),grit);
 let clay=mix(dust,vec3f(.062,.066,.031),verge);
 let wet=smoothstep(.54,.655,1.-cuts+.05*(wash-.5));
 let pool=wet*fade;
 let cell=q*3.4;let phase=fract(camera.time*1.04+bellHash(floor(cell)));
 let ripple=fract(cell)-.5;let ring=exp(-abs(length(ripple)-phase*.45)*83.)*(1.-phase)*pool;
 let n=normalize(mix(s.normal,vec3f(0.,1.,0.),.35)+vec3f(.29*(gravel-.5),.11,.29*(chip-.5)));
 s.normal=normalize(mix(n,vec3f(ring*ripple.x,1.,ring*ripple.y),wet*.93));
 let bank=smoothstep(1.1,2.65,abs(q.x)+wash*.68-.3)*(1.-smoothstep(17.,19.,q.y));
 let leafBed=mix(vec3f(.098,.065,.037),vec3f(.049,.054,.026),bank);
 let fleck=smoothstep(.42,.81,chip*.61+gravel*.39);
 s.color=(mix(clay,leafBed,.34+.54*bank)*(.11+.41*pore)+s.color*vec3f(1.,.83,.63)*(.66+.54*grit)/(1.+s.color*4.8)+vec3f(.067,.051,.032)*fleck)*(.51+.79*wash)*(1.-.73*wet);
 s.roughness=mix(.81-.18*gravel,.185,wet);
 let eye=normalize(camera.at-c.at);let glint=pow(1.-saturate(dot(eye,s.normal)),3.);
 s.emissive+=vec3f(.033,.024,.016)*(.33+.73*pore+1.13*fine)*(.37+.73*wash)*(1.-.65*wet)+vec3f(.048,.072,.107)*(pool*(.24+1.1*glint)+ring*.47);
 `

export function litter(g,seed,w,l,base){
 const r=()=> (seed=seed*16807%2147483647)/2147483647
 g.save().surface(null).roughness(.56)
 for(let i=0;i<l*1.6;i++){
  const x=(i%2?-1:1)*w*(.47-.098*r()**3),z=r()*l
  for(let j=0;j<1+r()*4;j++){
   const X=x+.38*(r()-.5),Z=z+.5*(r()-.5),a=r()*6.28,b=.027+.044*r(),u=b*Math.sin(a),v=b*Math.cos(a),h=base(X,Z)
   const p=(t,d,y)=>[X+t*u+d*v,h+y*b,Z+t*v-d*u]
   const A=p(-1,0,.06),B=p(-.18,0,.018),C=p(1,0,.15)
   g.color(['#86613a','#775036','#574129','#8c743e','#483b2c'][Math.floor(5*r())]);
   for(let s of [-1,1]){const D=p(-.44,.43*s,.14),E=p(.31,.29*s,.24*r());g.tri(A,D,B);g.quad(B,D,E,C)}
  }
 }
 g.restore()
}

;$run.rule=2;$module("loam.js",$m,{"game":true});
