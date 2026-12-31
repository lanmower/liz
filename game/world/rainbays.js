import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./rainbays.js";$run.rule=3;import {kitOf} from "./bellart.js"


export function rainbays(g){
 const {B,L,R,S,line,r}=kitOf(g), sides=[-1,1]
 const stone=['#938578','#a49886','#b2a38c','#867a67','#978672']
 const oak=['#67584a','#776b57','#60594d','#575247','#74634f']
 const iron='#3d3831', rust='#785240'
 const pick=a=>a[Math.floor(r()*a.length)]
 function dress(upper){
  S('bs',1.38,.77)
  
  for(const s of sides){
   for(let i=0;i<5;i++){
    const w=.247+(i%2===0?.038:0)
    B(s*(.769+w/2),-.979+.491*i,.222,w,.483,.154+.024*r(),pick(stone))
   }
   B(s*.765,0,.221,.069,2.435,.106,'#827362',.012)
   B(s*.894,1.176,.25,.318,.146,.206,pick(stone),.014)
   B(s*.893,-1.159,.24,.316,.12,.18,'#746957')
   if(!upper) B(s*.68,-1.425,.315,.193,.208,.152,'#857868',.013)
  }
  B(0,-1.266,.335,2.125,.147,.202,pick(stone),.016)
  B(0,-1.349,.324,2.031,.052,.132,'#655f50')
  B(0,0,.202,.102,2.436,.107,'#928370',.018)
  B(0,.616,.207,1.546,.084,.111,'#9b8b77',.016)
  B(0,.573,.181,1.54,.028,.092,'#584d43')
  
  for(const s of sides) B(s*.59,1.352,.274,.907,.229,.247,pick(stone),.011)
  B(0,1.341,.308,.254,.294,.211,pick(stone),.017)
  const section=[[-.112,.332],[-.112,.408],[-.091,.43],[-.068,.429],[-.036,.464],[-.026,.495],[-.052,.501],[-.052,.529],[.022,.529],[.072,.386],[.072,.163]]
  for(let i=1;i<section.length;i++){
   const [a,z]=section[i-1],[b,Z]=section[i],u=1.122+a,v=1.122+b
   const y=1.558+a,Y=1.558+b
   g.color(i===6?'#504940':i===9?'#787364':'#aca08b')
   g.quad([-u,y,z],[u,y,z],[v,Y,Z],[-v,Y,Z])
   for(const s of sides) g.quad([s*u,y,z],[s*u,1.095,z],[s*v,1.095,Z],[s*v,Y,Z])
  }
  for(const s of sides){
   B(1.111*s,1.068,.334,.224,.096,.404,pick(stone),.011)
   B(1.111*s,1.001,.31,.16,.067,.292,'#776855')
  }
 }
 function light(x,y,hit,top){
  
  if(hit){
   const h=hit===2?1:hit===1?.93:.57,dx=(1-h)*(r()-.5)*.26,dy=(1-h)*(r()-.5)*.46
   const p=(a,b)=>[x+dx+.187*h*a,y+dy+.298*h*b,.087]
   const bite=()=>hit===2?1:.27+.6*r()
   const pts=[p(-1,-.94),p(-.62,-1),p(-.38,-bite()),p(.25,-1),p(.93,-.97),p(1,-.43),p(bite(),-.19),p(1,.09),p(.91,.94),p(.25,1),p(.08,bite()),p(-.32,.96),p(-.94,.91),p(-1,.38),p(-bite(),.17),p(-1,-.06)]
   const c=p(0,0)
   S(null,1,.96)
   for(let i=0;i<pts.length;i++){
    const a=pts[i],b=pts[(i+1)%pts.length]
    
    if(hit!==2 && (i===1||i===6||i===9||i===13)){
     const lip=[.92*a[0]+.08*c[0],.92*a[1]+.08*c[1],.099]
     g.color(i===9?'#72969b':'#a2bfc2').roughness(.23).tri(a,lip,b).roughness(.96)
    }
   }
  }
  
  if(top && hit!==2){
   S('bi',.51,.45,.31)
   for(const s of sides){
    const path=[[x+s*.184,y+.01,.103],[x+s*.123,y+.138,.103],[x,y+.276,.103]]
    if(hit===1)path.pop()
    g.color('#3c3934').tube(path,.012,4)
   }
  }
 }
 function rivet(x,y,z){R([x,y,z],[x,y,z+.018],rust,.022,.014,5)}
 function shutter(s,angle,sag){
  const pivot=1.041*s
  S('bi',.63,.46,.55)
  for(const h of [.826,-.857]){
   B(pivot,h,.282,.112,.118,.202,iron)
   R([pivot,h-.096,.385],[pivot,h+.096,.385],rust,.037,.037,6)
  }
  if(!angle)return
  
  L(pivot,.826,.385,-s*angle,()=>{
   S('bo',1.67,.76)
   for(let i=0;i<5;i++){
    const loss=(sag>.09 && i===3)?1.14:(i===4?.14:.04)*r()
    const x=s*(.092+.14*i)
    B(x,-.826+loss/2,0,.137,2.293-loss,.064,pick(oak))
    if(loss>.14) g.color('#967960').tri([x-.065,-1.963+loss,.031],[x+.054,-1.963+loss,.031],[x-.062,-2.22+loss,.03])
    if(i===0||i===4)B(x,-.826+loss/2,.047,.095,2.31-loss,.042,'#4e4439')
   }
   for(const h of [0,-1.683]){
    B(s*.37,h,.054,.684,.166,.056,'#584f42')
    S('bi',.58,.42,.57)
    B(.327*s,h,.092,.654,.056,.026,iron)
    B(.032*s,h,.048,.051,.054,.101,iron)
    for(const x of [.113,.352,.592])rivet(s*x,h,.104)
    S('bo',1.4,.73)
   }
   if(sag<.09)line(.132*s,-1.601,.602*s,-.08,.052,.083,.043,'#504336')
  },-s*sag)
 }
 function board(y,turn,w,color){
  L(0,y,.359,0,()=>{
   S('bo',1.39,.79)
   
   let W=w/2
   g.color(color).extrude([[-1.04,-W],[.982,-W],[1.064,-.67*W],[.876,-.5*W],[1.03,-.48*W],[1.014,.21*W],[.756,.32*W],[1.06,.41*W],[1.018,W],[-.991,W],[-1.06,.57*W],[-.79,.41*W],[-1.027,.36*W],[-1.035,-.3*W],[-.925,-.54*W],[-1.05,-.57*W]],.063,.002)
   for(let i=0;i<13;i++){
    let x=.69*Math.cos(i*7+y*5),v=W*(i/7-.86),len=.15+.18*Math.abs(Math.sin(i*5))
    g.color(i%3?'#483830':'#ba9873').tri([x-len,v,.034],[x+.02,v+.005,.034],[x+len,v-.004,.034])
   }
   for(const s of sides){
    for(let i=0;i<5;i++){
     const a=w*(i/5-.5)
     g.color(pick(oak)).tri([s*.985,a,.033],[s*1.007,a+w*.18,.029],[s*(1.016+r()*.081),a,.027])
    }
    for(let i=0;i<4;i++){
     const a=(r()-.5)*w*.88
     g.color(i?'#382d26':'#b19877').tri([s*1.008,a,.032],[s*1.008,a+.013,.032],[s*(.31+r()*.58),a+.005,.032])
    }
   }
   S('bi',.5,.51,.43)
   for(const s of sides)for(const k of sides){
    let x=s*.886/Math.cos(turn)+.023*k,h=w*.244*k
    R([x,h,.032],[x,h,.037],'#523022',.038,.033,9)
    R([x,h,.037],[x,h,.054],'#242124',.024,.021,7)
    B(x,h,.055,.024,.005,.003,'#a19279')
   }
  },turn)
 }
 function debris(x){
  S('bs',.8,.54)
  for(let i=0;i<17;i++){
   const slate=i<7,w=slate?.15+.156*r():.041+r()*.14,h=slate?.022:w*.64
   L(x+(r()-.5)*2.4,.006+h*.32,.65+r()*1.35,6*r(),()=>{
    g.rotate(.27*r(),0,.16*r())
    B(0,0,0,w,h,w*(.57+r()),slate?'#404856':pick(stone))
   })
  }
 }
 
 const bays=[
  [-10,0,'0201 3011 0022 3020',[.95,.025]],
  [-6.5,0,'1030 0221 1222 1210',null,[1.26,.19]],
  [6.5,0,'0021 3100 2000 1003',[.36,.014],[.56,.046]],
  [10,0,'1022 0122 0221 3210'],
  [-10,1,'0100 0221 3220 0100',null,[.57,.013]],
  [-6.5,1,'1020 2121 2222 1212',[1.03,.24]],
  [-1.565,1,'0301 0022 0012 0301'],
  [1.565,1,'1000 2103 2200 1000'],
  [6.5,1,'2021 2220 2210 1200'],
  [10,1,'0010 0121 0021 0003',[.28,.022],[1.22,.14]]
 ]
 g.save()
 for(const [x,f,pattern,left,right] of bays){
  L(x,2.19+4.1*f,0,0,()=>{
   dress(f)
   
   for(let s of sides){
    S('bo',.87,.51)
    B(s*.704,0,.174,.066,2.403,.142,'#554636',.008)
    B(s*.665,0,.157,.022,2.39,.042,'#948067')
    S('bs',.84,.67)
    B(s*.79,0,.307,.058,2.31,.064,'#a6967b',.011)
    B(s*.84,0,.302,.026,2.31,.026,'#574c40')
   }
   if(Math.abs(x)>4){shutter(-1,...(left||[0,0]));shutter(1,...(right||[0,0]))}
   if(!f&&x===-6.5){board(-.644,.306,.275,'#887462');board(.031,.119,.212,'#6b5d4d')}
   if(!f&&x===10){board(-.354,-.196,.324,'#84735e');board(.429,-.066,.21,'#645043')}
  })
  if(!f)debris(x)
 }
 g.restore()
}

;$run.rule=2;$module("rainbays.js",$m,{"game":true});
