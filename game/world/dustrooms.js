import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./dustrooms.js";$run.rule=3;import {kitOf,wood,trim,edge} from "./bellart.js"


export function dustrooms(g){
 const {L,B,S,r}=kitOf(g), pi=Math.PI
 const rubbed='#986740',wax='#6f4731',old='#463124',recess='#2e231e',dust='#94816a'
 
 
 function run(section,a,b,upright=false,side=1,split=0){
   const point=(u,t,d)=>upright?[side*u,t,d]:[t,u,d]
   let A,D,C
   for(const [u,d,c] of section){
     const l=point(u,a+(split<0?r()*.064:0),d),h=point(u,b-(split>0?r()*.064:0),d)
     if(A){
       g.color(C).quad(A,D,h,l)
       if(split){let p=split>0?D:A,q=split>0?h:l
         g.color(r()<.5?'#815d41':'#5e4430').quad(p,q,[q[0],q[1],.152],[p[0],p[1],.152])}
     }
     A=l;D=h;C=c
   }
 }
 
 function eye(x){
   B(x,2.718,.219,.229,.218,.069,old)
   B(x,2.718,.253,.194,.188,.015,wax)
   let prev
   for(const [radius,z,c] of [[.088,.26,wood],[.076,.278,trim],[.063,.278,recess],[.054,.264,edge],[.035,.264,wax],[.024,.286,rubbed]]){
     const loop=[]
     for(let i=0;i<8;i++){
       let a=i*.25*pi
       loop.push([x+radius*Math.sin(a),2.718+radius*Math.cos(a),z])
     }
     for(let i=0;i<8;i++){
       const j=(i+1)%8
       if(prev)g.color(c).quad(prev[i],prev[j],loop[j],loop[i])
       if(radius===.024)g.color('#ab8151').tri(loop[i],loop[j],[x,2.718,.293])
     }
     prev=loop
   }
 }
 function casing(){
   S('bw',1.7,.43)
   for(let s of [-1,1]){
     
     const post=[[.801,.19,old],[.801,.216,rubbed],[.814,.23,trim],[.827,.232,wax],[.84,.221,edge],[.849,.221,trim],[.86,.23,wood],[.871,.215,old],[.884,.215,trim],[.897,.23,wood],[.911,.215,old],[.924,.215,trim],[.936,.23,recess],[.949,.216,old],[.963,.218,wax],[.978,.239,rubbed],[.994,.239,wood],[1.005,.227,edge],[1.005,.125]]
     run(post,.281,2.62,true,s)
     B(.91*s,.14,.185,.231,.28,.113,old)
     B(.91*s,.288,.208,.24,.037,.09,trim)
     B(.91*s,2.59,.22,.222,.047,.061,trim)
     eye(.91*s)
   }
   
   run([[2.621,.218,edge],[2.621,.237,trim],[2.639,.247,wax],[2.647,.24,old],[2.664,.228,wax],[2.761,.228,edge],[2.78,.23,trim],[2.79,.247,wood],[2.811,.247,recess],[2.825,.222]],-.804,.804)
   B(0,2.844,.237,2.078,.039,.076,edge)
   B(0,2.914,.236,2.158,.032,.104,wax)
   S('bo',1.23,.86);B(0,2.933,.223,2.142,.007,.125,dust)
   S('bw',1.63,.45)
   
   B(0,3.33,.126,1.273,.508,.015,edge)
   run([[3.094,.133,old],[3.12,.156,trim],[3.134,.162,wood],[3.52,.162,wax],[3.542,.154,old],[3.565,.133]],-.595,.595)
   for(let s of [-1,1])g.color(old).quad([.595*s,3.134,.162],[.636*s,3.094,.133],[.636*s,3.565,.133],[.595*s,3.52,.162])
 }
 
 
 function seep(x){
   S('bo',1.97,.79)
   const w=.3+r()*.33,h=.62+r()*.93,pitch=2.69/12
   let last=0
   for(let i=0;i<=15;i++){
     const t=i/15, end=Math.pow(Math.sin(pi*t),.6)*h*(.38+.6*r()),left=x+w*(t-1/15-.5),right=x+w*(t-.5)
     if(i)for(let j=1;j<=9;j++){
       const top=3.91-j*pitch-.006,bottom=top-pitch+.012
       const a=Math.max(bottom,3.67-last),b=Math.max(bottom,3.67-end)
       if(Math.min(a,b)>=top)break
       g.color(i%3?'#62442f':'#684934').quad([left,top,.1305],[right,top,.1305],[right,Math.min(top,b),.1305],[left,Math.min(top,a),.1305])
       if(a>bottom&&a<top-.015)g.color('#513b29').tri([left,a,.131],[right,Math.min(top,b),.131],[left,a+.014,.131])
     }
     last=end
   }
 }
 function partition(span){
   casing()
   
   
   const cove=[[3.592,.127,old],[3.592,.185,trim],[3.609,.201,wood],[3.626,.199,recess],[3.654,.192,wax],[3.68,.212,trim],[3.705,.221,old],[3.738,.24,wax],[3.757,.276,trim],[3.76,.317,wood],[3.779,.331,edge],[3.796,.331,trim],[3.816,.361,dust],[3.837,.361]]
   const s=r()<.5?-1:1,x=s*(1.51+r()*.91),cut=.056+r()**2*.61
   S('bw',2.07,.57)
   run(cove,-span+.17,x-cut*.5,false,1,1)
   run(cove,x+cut*.5,span-.17,false,1,-1)
   seep(x)
   
   S('bw',1.44,.56)
   B(0,3.849,.327,2*span-.52,.049,.128,old)
   for(let j=-5;j<=5;j++){
     let k=j*(span-.47)/5
     if(Math.abs(k-x)<cut*.5+.1||r()<.048)continue
     run([[3.512,.12,edge],[3.512,.15,wood],[3.584,.195,old],[3.606,.195]],k-.037,k+.037)
     for(let a of [k-.037,k+.037])g.color(old).quad([a,3.512,.124],[a,3.512,.15],[a,3.59,.195],[a,3.59,.124])
   }
 }
 g.save()
 for(let y of [.12,4.22])for(let side of [-1,1])for(let end of [-1,1]){
   const z=-8+4*end
   L(4.6*side,y,z,side*pi/2,()=>partition(4))
   L(8.3*side,y,-8,end===1?0:pi,()=>partition(3.7))
   
   
   for(let k of [-1,1])L((8.3+2.18*k)*side,y,z,pi/2,()=>{
     S('bw',2.31,.58)
     B(0,3.826,0,7.67,.144,.151,old)
     for(let s of [-1,1])B(0,3.759,s*.073,7.65,.03,.033,wax)
   })
 }
 g.restore()
}

;$run.rule=2;$module("dustrooms.js",$m,{"game":true});
