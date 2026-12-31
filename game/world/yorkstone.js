import{pointer}from"../../spawn/device/device.mjs";import{gpu}from"../../spawn/draw/gpu.mjs";import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./yorkstone.js";$run.rule=3;
export const washStone=`
 let pos=c.at.xz;
 let hollow=bellNoise(pos*1.51);
 let flecks=bellNoise(pos*19.3);
 let streak=bellNoise(pos*vec2f(5.6,3.3)+.31*hollow);
 let patina=smoothstep(.45,.82,.55*hollow+.27*streak+.18*flecks);
 let film=smoothstep(.54,.73,.51*hollow+.32*streak+.17*flecks);
 let faceY=smoothstep(.48,.97,c.normal.y);
 let rim=1.-faceY;
 s.color*=mix(vec3f(.99,.97,.92),vec3f(.46,.51,.32),patina)*(.66+.47*flecks+.24*streak)*(.5+.5*faceY);
 s.roughness=.64-.45*film;
 s.normal=normalize(mix(s.normal,c.normal,.26+.52*film));
 let grazing=1.-saturate(dot(s.normal,normalize(camera.at-c.at)));
 s.emissive+=vec3f(.041,.062,.098)*film*faceY*(.093+.76*grazing*grazing);
`
export function pave(g,seed,w,len,h,main=false){
 const r=()=> (seed=seed*16807%2147483647)/2147483647
 const hues=['#72685a','#726a5d','#645e54','#656360','#827562','#5b5651','#776f62','#625d51']
 function flag(x,z,X,Z,side){const $r=$run.rule,$t=$run.thing;try{
  const H=h+.007*r()-.009*(Math.abs((x+X)/w)**2),tilt=(r()-.5)*.013,fall=(r()-.5)*.012
  let d=.006+r()*.006;x+=d;z+=d;X-=d;Z-=d
  const bite=()=>.011+r()**4*(side?.024:.067)
  let pts=[[x+bite(),z],[X-bite(),z],[X,z+bite()],[X,Z-bite()],[X-bite(),Z],[x+bite(),Z],[x,Z-bite()],[x,z+bite()]]
  const light=pointer.touch||gpu.benchmark>3||side
  if(light)pts=[[x,z],[X,z],[X,Z],[x,Z]]
  let center=[(x+X)*.5,H+.003,(z+Z)*.5],top=[],edge=[],foot=[]
  const paint=hues[Math.floor(r()*hues.length)],b=.009+.009*r()
  for(let [a,c] of pts){let y=H+tilt*(a-center[0])+fall*(c-center[2])-.003*r();top.push([a+Math.sign(center[0]-a)*b,y,c+Math.sign(center[2]-c)*b]);edge.push([a,main?.056:.0002,c]);foot.push([a,-.027,c])}
  g.color(side?'#514b42':paint).roughness(.52).flat()
  $run.rule=2;if(light)g.quad(top[3],top[2],top[1],top[0]);
  for(let i=0;i<pts.length;i++){let j=(i+1)%pts.length;if(!light)g.tri(center,top[j],top[i]);g.quad(top[i],top[j],edge[j],edge[i])};$run.rule=$r;
 }finally{$run.rule=$r;$run.thing=$t}}
 g.save();const half=w*.5, margin=main?.205:.015
 let z=0,row=0
 while(z<len-.001){let Z=z+.39+r()*.23;if(len-Z<.31)Z=len
 let x=-half+margin
 while(x<half-margin-.001){let X=x+.51+.5*r();if(x===-half+margin&&row%2)X=x+.32+r()*.15;if(half-margin-X<.36)X=half-margin
 flag(x,z,X,Z,false);x=X}
 row++;z=Z}
 if(main)for(let s of [-1,1]){const x=s<0?-half:half-margin;let n=Math.ceil(len/.34);for(let i=0;i<n;i++)flag(x,len*i/n,x+margin,len*(i+1)/n,true)}
 g.restore()
}

;$run.rule=2;$module("yorkstone.js",$m,{"game":true});
