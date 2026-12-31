import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./splitFork.js";$run.rule=3;
const {sin,cos,floor}=Math
export function splitFork(g,b,w,n,phase){
 g.tube(b,(t,a)=>{
  let i=t*(w.length-1),j=floor(i),v=w[j]+((w[j+1]??w[j])-w[j])*(i-j)
  let f=a+.41*sin(phase+3*t),d=v*(1+.098*sin(3*f+phase)+.077*cos(5*f-2*t)+.05*sin(8*f+phase))
  return [cos(a)*d,sin(a)*d*(.94+.057*sin(a*4+phase-t*7))]
 },n)
}
export function sapwood(g,p,a,s,step,r){
 let q=step(p,a,s*.94,.09),m=step(q,a+.17,s*.43,.12),e=step(m,a+.31,s*.45,.23)
 splitFork(g,[p,q,m,e],[s*.54,s*.51,s*.39,s*.31],10,a)
 g.save().surface('graveYew',.33).color('#b19872')
 g.cylinder(e,step(e,a,.012,.025),s*.27,s*.22,8)
 g.color('#715036').cylinder(step(e,a,.012,.025),step(e,a,.014,.03),s*.169,s*.157,9)
 g.color('#a47b54').cylinder(step(e,a,.014,.03),step(e,a,.016,.035),s*.112,s*.108,8)
 for(let j=0;j<8;j++){
 let u=j*.785,h=step(e,u,s*.24,-.05),l=s*(.25+r()*.79)
 g.color(j%3?'#a38762':'#694630').tube([h,step(h,a,.037,.07),step(h,a+.17,l*.52,l+.05)],[s*.113,s*.081,.002],4)
 }g.restore()
}

;$run.rule=2;$module("splitFork.js",$m,{"game":true});
