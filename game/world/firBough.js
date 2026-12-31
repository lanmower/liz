import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./firBough.js";$run.rule=3;
function needle(seed,old){
 const c=new OffscreenCanvas(512,512),g=c.getContext('2d'),r=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 const copper=['#9b5130','#bc703e','#d38f53','#f4b86d'],green=['#648769','#82ac89','#9dc493','#b7dba1','#dfedab']
 g.lineCap='round'
 function shoot(x,y,a,l,n,age){
  const bow=(r()-.5)*.19,bend=t=>l*t*t*bow
  g.save();g.translate(x,y);g.rotate(a)
  g.lineWidth=n===2?9:n?5:3;g.strokeStyle='#a17a53';g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(0,-l*.5,bend(1),-l);g.stroke()
  if(n)for(let j=0;j<(n===2?19:6);j++){
   const u=.064+(j+r()*.6)/(n===2?20:7.3),side=j%2?1:-1
   shoot(bend(u),-u*l,side*(.74+.61*r()-.32*u)+2*bow*u,(n===2?206:68)*(.72+.34*r())*(1-.51*u),n-1,age+.28-.55*u+.36*(r()-.5))
  }
  const dry=age>r()*.74+.21
  for(let i=0;i<l;i+=1.9){
   const t=i/l,s=i%3.8<1.9?1:-1,dead=dry&&t<.45+age*.48||t<.2&&r()<age
   const palette=dead?copper:green,b= Math.min(palette.length-1,Math.floor(2.95*r()+1.47*t)),w=(7+r()*12)*(1-.54*t*t)
   g.strokeStyle=palette[b];g.lineWidth=2+r()*1.45;g.beginPath();g.moveTo(bend(t),-i);g.lineTo(bend(t)+s*w,-i-5-r()*14-t*6);g.stroke()
  }
  g.restore()
 }
 shoot(256,514,r()*.08-.04,476,2,old?.56:.09);return c
}
export const firTips={source:[needle(38,true),needle(516,false)]}
export function firBough(g,r,height,spread,near,wild=false){
 const {sin,cos}=Math,h=height*11.7,base=a=>[.18*a/h+(wild?.42*(a/h)**2:0),a,.06*sin(a)],offset=(p,d,l,v)=>[p[0]+cos(d)*l,p[1]+v,p[2]+sin(d)*l]
 g.tube([-.13,.32,1.65,h*.4,h*.7,h].map(base),[.68,.45,.386,.268,.147,.009],near?14:12)
 let phase=r()*6.28
 for(let i=0;i<9;i++){
  const y=1.04+i*.32,d=phase+i*2.4,len=.52+.21*sin(i*7),P=base(y),M=offset(P,d,len,-.16),T=offset(M,d+.3,len*.43,.05)
  g.tube([P,M,T],[.089,.041,.014],6)
  if(i%3)g.tube([M,offset(M,d-.7,.19,.18)],[.032,.003],4)
 }
 for(let j=0;j<15;j++){
  phase+=1.62+r();let count=near?6:5
  for(let i=0;i<count;i++){
   const a=phase+i*6.283/count+r()*.55,t=j/15,y=(2.68+t*9.06+r()*.37)*height,L=(3.21-2.96*t)*spread*(.71+r()*.4),hang=(.12+r()*.24)*(1-t)-.19*t
   const p=base(y),m=offset(p,a,L*.48,-hang*L*.77),e=offset(m,a+.12,L*.35,-hang*L*.23),tip=offset(e,a,L*.17,.13+.17*t)
   g.tube([p,m,e,tip],[.048*L,.028*L,.013*L,.005],5)
   
   const n=wild?Math.max(6,Math.round(11+2*cos(a)-3*t)):near?10:9
   for(let k=0;k<n;k++){
    const lead=k===n-1,u=(k+1)/n,o=lead?e:u<.48?offset(p,a,L*u,-hang*L*.77*u/.48):offset(m,a+.12,L*(u-.48),-hang*L*.23*(u-.48)/.35)
    const D=lead?a:a+(k%2?1:-1)*(.65+r()*.77),S=(.99+r()*.68)*(1-.65*t),sag=lead?.23+t*.21:-(.21+r()*.55+.25*hang)*S,tilt=(r()-.5)*S*.52
    if(wild && !lead && k%3===0){
     const fork=offset(o,D,S*.44,sag*.48-.16*S)
     g.tube([o,fork,offset(fork,D+.14,S*.45,sag*.42+.11*S)],[.023*S,.013*S,.002],4)
     if(j<9 && r()<.29){
      let cone=offset(fork,D,.07,-.13)
      g.save().color('#765037').tube([fork,moveDown(.048),cone,moveDown(.18)],[.011,.032,.026,.005],6).restore()
      function moveDown(d){return offset(fork,D,d*.55,-d)}
     }
    }
    function v(f,s){const q=offset(o,D,S*f,sag*f-(f===.5?S*(lead?.085:.19):0));return [...offset(q,D+1.57,s*S*.49,s*tilt*(1.35-.83*f)-(wild?.24:.08)*S*Math.abs(s)),.5+s*.5,1-f]}
    const worn=r()<(.94-u)*(.52-.28*t),value=r(),hue=r()
    g.save().surface(null).texture('firTips',worn?0:1).roughness(.82)
    if(worn)g.color(.484+.088*value+.052*t,.048,88+41*hue)
    else g.color(.405+.094*u+.061*t+.117*value,.043,145+24*hue)
    if(wild){
     for(let f of [0,.5])for(let s of [-1,0])g.quad(v(f,s),v(f,s+1),v(f+.5,s+1),v(f+.5,s))
    }else for(let f of [0,.5])g.quad(v(f,-1),v(f,1),v(f+.5,1),v(f+.5,-1));g.restore()
   }
  }
 }
}

;$run.rule=2;$module("firBough.js",$m,{"game":true});
