import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./firBough.js";$run.rule=3;
function needle(seed,old){
 const c=new OffscreenCanvas(512,512),g=c.getContext('2d'),r=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 function lance(x,y,a,l,w,base,lit){
  const dx=Math.sin(a),dy=-Math.cos(a),X=x+l*dx,Y=y+l*dy
  g.fillStyle=base;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+l*.3*dx-w*dy,y+l*.3*dy+w*dx,X,Y);g.quadraticCurveTo(x+l*.56*dx+w*dy,y+l*.56*dy-w*dx,x,y);g.fill()
  g.strokeStyle=lit;g.lineWidth=.76;g.beginPath();g.moveTo(x+dx*l*.35,y+dy*l*.35);g.lineTo(X,Y);g.stroke()
 }
 function shoot(x,y,a,l,n,age){
  const bow=(r()-.5)*.135,bend=t=>l*t*t*bow,w=[1.45,2.7,5][n]
  g.save();g.translate(x,y);g.rotate(a)
  for(let j=0;j<12;j++){
   let u=j/12,v=(j+1)/12
   for(let k=0;k<2;k++){g.lineWidth=w*(2-k*1.47)*(1-.66*u);g.strokeStyle=k?'#d49c65':'#71432e';g.beginPath();g.moveTo(bend(u)-k*w*.4,-l*u);g.lineTo(bend(v)-k*w*.4,-l*v);g.stroke()}
  }
  let count=n===2?13:n?Math.floor(l/40):0
  for(let j=0;j<count;j++){
   const t=.092+(j+.45*r())*.83/count,side=j%2?1:-1
   shoot(bend(t),-t*l,side*(.81+.49*r()-.39*t)+2*bow*t,(n===2?211:51)*(.71+.32*r())*(1-.5*t),n-1,age+.15-.3*t+.21*r())
  }
  const dry=age>.62+r()*.34
  for(let i=l*(n===2?.62:.14);i<l;i+=2.5+r()*1.7){
   const t=i/l
   for(let sign of [-1,1]){
    if(r()<(n===2?.49:.09))continue
    const faded=dry&&t<.76,shine=r()+t*.47
    lance(bend(t),-i,2*bow*t+sign*(.6+r()*.87-.42*t),(.86+r()*.7)*(n===2?11:18)*(1-.4*t*t),1.7+r()*1.85,faded?'#ad703c':shine>.99?'#a5c5af':shine>.55?'#73988c':'#43645d',faded?'#ffbe73':shine>.89?'#e2efe0':'#a7c9be')
   }
  }
  lance(bend(1),-l,2*bow,8,4,'#ab6334','#fcc38c');g.restore()
 }
 shoot(256,512,0,480,2,old?.58:.06);return c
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
    const camber=lead?.075:.13+.047*sin(k*73+a),twist=.13*cos(k*83+a)*S
    function v(f,s){
     const q=offset(o,D,S*f,sag*f-4*f*(1-f)*S*camber)
     return [...offset(q,D+1.57,s*S*.395,s*(tilt*(1.13-.79*f)+twist*f)-(wild?.19:.085)*S*Math.abs(s)),.5+s*.5,1-f]
    }
    const worn=r()<(.94-u)*(.52-.28*t),value=r(),hue=r()
    g.save().surface(null).texture('firTips',worn?0:1).roughness(.54+.13*hue)
    if(worn)g.color(.484+.088*value+.052*t,.048,88+41*hue)
    else g.color(.405+.094*u+.061*t+.117*value,.024,137+32*hue)
    if(wild||j<3){
     for(let f of [0,.5])for(let s of [-1,0])g.quad(v(f,s),v(f,s+1),v(f+.5,s+1),v(f+.5,s))
    }else for(let f of [0,.5])g.quad(v(f,-1),v(f,1),v(f+.5,1),v(f+.5,-1));g.restore()
   }
  }
 }
}

;$run.rule=2;$module("firBough.js",$m,{"game":true});
