import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./rookleaf.js";$run.rule=3;
function spray(seed){
 const c=new OffscreenCanvas(512,512),g=c.getContext('2d'),r=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 function line(x,y,X,Y,w,s){g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.strokeStyle=s;g.lineWidth=w;g.stroke()}
 function leaf(x,y,a){
 g.save();g.translate(x,y);g.rotate(a);let l=.63+r()*.42;g.scale(l*(.64+r()*.56),l)
 let grad=g.createLinearGradient(-21,0,21,0);grad.addColorStop(0,'#b59e67');grad.addColorStop(.48,'#e7ebbd');grad.addColorStop(.52,'#989c80');grad.addColorStop(1,'#cbceac');g.fillStyle=grad;g.beginPath();g.moveTo(0,0)
 for(let j=1;j<=40;j++){let t=j/40;g.lineTo(Math.sin(t*6.283)*(j%2?18:21)+6*Math.sin(t*3.142),-72*Math.sin(t*3.142)**2)}g.fill();line(0,2,6,-67,1.6,'#f4e5ad');for(let i=1;i<5;i++)for(let s of [-1,1])line(i,-i*11,i+s*13,-i*11-12,1,'#eee5b77c');g.restore()
 }
 let bend=(r()-.5)*118
 for(let j=0;j<10;j++){
 let x=256+bend*j/10,y=510-j*41;line(x,y+2,x+bend/10,y-42,7-j*.48,'#aa8661');let s=j%2?-1:1,L=(.73+r()*.27)*(181-j*9),dy=52+r()*48
 for(let i=1;i<=5;i++){let u=i/5,X=x+s*L*u,Y=y-dy*u*u;line(x+s*L*(u-.2),y-dy*(u-.2)**2,X,Y,4-i*.47,'#b19474');leaf(X,Y,s*(i%2?.31+r()*.53:1.44+r()*.61))}
 }leaf(256+bend,100,.25);return c
}
export const rookSprays={source:[spray(81),spray(364),spray(901)]}



export function tallAsh(g,r,crown,near,hue){
 const {sin,cos}=Math,H=crown[4][1],W=crown[1][0],wind=r()*6.283
 const step=(p,a,w,h)=>[p[0]+cos(a)*w,p[1]+h,p[2]+sin(a)*w]
 const stem=(u)=>step([0,H*u,0],wind+.48*sin(13*u),u*.72+.085*sin(17*u),0)
 const levels=[[-.014,.73],[.031,.463],[.15,.395],[.29,.345],[.331,.363],[.38,.29],[.463,.243],[.54,.167],[.617,.132],[.69,.078],[.764,.016]]
 let prev,n=near?16:10
 for(let [u,R] of levels){let ring=[];for(let i=0;i<n;i++){
 let a=i*6.283/n;ring.push(step(stem(u),a,R*(1+.094*cos(5*a+u*9)+.045*sin(a*3+u*11)+.12*cos(7*a)*Math.max(0,1-u*9)),0))}
 if(prev)for(let i=0;i<n;i++){let j=(i+1)%n;g.quad(prev[i],prev[j],ring[j],ring[i])}prev=ring}
 function fan(p,a,S){
 let rise=S*(r()*1.26-.76),roll=r()-.5
 function v(t,s){return [...step(step(p,a,S*t,rise*t+.19*sin(t*3.14)),a+1.57,s*S*.48,s*roll*S*.64),.5+s*.5,1-t]}
 g.save().surface(null).texture('rookSprays',Math.floor(r()*3)).roughness(.8).color(.46+.19*r(),.066+.05*r(),hue+4+27*r())
 for(let h of [0,.5])g.quad(v(h,-1),v(h,1),v(h+.5,1),v(h+.5,-1));g.restore()
 }
 for(let i=0;i<9;i++){
 let a=wind+i*2.4+r()*.27,p=stem(levels[i+2][0]),L=W*(.73+r()*.6)*(i===0 ? .46 : 1),rise=(H-p[1])*(.35+r()*.43),b=levels[i+2][1]*(i===8 ? .98 : .54),q=step(p,a-.14,L*.26,rise*.18),m=step(q,a+.31,L*.43,rise*.31),end=step(m,a-.22,L*.31,rise*.51)
 if(i===0){g.tube([p,q],[b*.81,b*.61],8);for(let j=0;j<5;j++){let t=step(q,j*1.26,b*.41,0);g.tube([t,step(t,a,.07+r()*.17,.05+r()*.24)],[b*.19,.004],4)}continue}
 g.tube([p,q,m,step(m,a-.4,L*.22,rise*.18),end],[b*1.2,b*.78,b*.53,b*.28,.009],near?8:6)
 for(let j=0;j<(near?6:4);j++){
 let base=[end,m,q,m,end,m][j],d=a+(j%2?-1:1)*(.38+r()*1.02),l=.52+r()*.77,el=step(base,d,l*.52,l*(r()*.61-.16)),tip=step(el,d+.42,l*.56,.19+r()*.6),fork=step(el,d-.76,l*.59,.03+r()*.42),w=base===end ? .017 : b*.31
 g.tube([base,el,tip],[w,w*.56,.004],5);g.tube([el,fork],[w*.49,.003],4)
 for(let k=0;k<5;k++)fan(k<2?fork:tip,d+(k<2?-1.36:.1)+k*2.38,.71+r()*.62)
 }
 }
}

export function crownFork(g,r,crown,near,high,hue){
 if(high)return tallAsh(g,r,crown,near,hue)
 const {cos,sin}=Math,top=crown[crown.length-1][1],a=r()*6.28
 const offset=(p,d,L,y)=>[p[0]+cos(d)*L,p[1]+y,p[2]+sin(d)*L],spine=y=>offset([0,y,0],a,.55*y/top+.065*sin(y*1.7),0)
 g.tube([-.14,.35,1.6,3,top*.54,top*.76,top].map(spine),[.71,.46,.396,.334,.254,.124,.013],near?13:8)
 const n=near?19:14
 for(let i=0;i<n;i++){
 let u=(i+r()*.64)/n*(crown.length-1),j=Math.floor(u),[w,y]=crown[j],f=u-j;w+=(crown[j+1][0]-w)*f;y+=(crown[j+1][1]-y)*f
 let d=a+i*2.4+r()*.61,L=w*(.68+.34*r()),H=L*(high?.9:.35)+.28,p=spine(y-H),q=offset(p,d-.24,L*.32,H*.51),m=offset(q,d+.22,L*.34,H*.13),end=offset(m,d-.13,L*.34,H*.36),b=Math.min(.16,L*.062,(top-y+.5)*.08)
 g.tube([p,q,m,end],[b*1.25,b*.82,b*.55,.009],near?7:5)
 for(let k=0;k<4;k++){
 let root=[q,m,m,end][k],ang=d+(k%2?1:-1)*(.38+r()),l=(.3+L*.19)*(.6+r()*.5),el=offset(root,ang,l*.58,.21*r()-.1),tip=offset(el,ang-.35,l*.47,.11+r()*.36)
 g.tube([root,el,tip],[b*.35,b*.19,.004],4)
 for(let z=0;z<5;z++){
 if(z===0||z===1&&k===0)continue;let o=z<2?el:tip,D=ang+z*2.41,S=(.51+r()*.59)*(high?.83:1),lift=(r()*1.28-.61)*S,B=S*.48,T=(r()-.5)*B
 function v(t,s){let h=offset(o,D,t*S,t*lift+.13*sin(t*3.14));return [...offset(h,D+1.57,s*B,T*s),.5+s*.5,1-t]}
 g.save().surface(null).texture('rookSprays',Math.floor(r()*3)).roughness(.79).color(.44+r()*.2,.07+r()*.038,hue-18+r()*25)
 for(let h of [0,.5])g.quad(v(h,-1),v(h,1),v(h+.5,1),v(h+.5,-1));g.restore()
 }
 }
 }
}

;$run.rule=2;$module("rookleaf.js",$m,{"game":true});
