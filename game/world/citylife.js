import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./citylife.js";$run.rule=3;

import {build,material} from "./mesh/mesh.js"
export {attributes} from "./mesh/mesh.js"
export const schema=['telephone','stop','gazette','post','cargo','seat','guard','street']
function press(){
 const a=new OffscreenCanvas(1024,1024),p=a.getContext('2d');let seed=1707,r=()=> (seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296
 const cream='#ffe4ab',ink='#211b1a',teal='#185663',rust='#b63c1e'
 function b(c,x,y,w,h){p.fillStyle=c;p.fillRect(x,y,w,h)}
 function circ(c,x,y,R){p.fillStyle=c;p.beginPath();p.arc(x,y,R,0,6.284);p.fill()}
 function t(s,x,y,w,h,c=ink,f='serif'){p.save();p.translate(x,y);p.font='bold 100px '+f;p.textAlign='center';p.fillStyle=c;p.scale(w/p.measureText(s).width,h/72);p.fillText(s,0,0);p.restore()}
 
 for(let [i,s,c,d] of [[0,'TELEPHONE',cream,ink],[1,'GREYHAVEN  •  TRAMS',teal,cream],[2,'THE   EVENING   MAIL',rust,cream],[3,'KING’S  QUAY',ink,cream]]){let y=64*i;b(c,0,y,512,64);b(d,4,y+4,504,2);b(d,4,y+58,504,2);t(s,256,y+49,463,34,d,i===0?'sans-serif':'serif')}
 
 for(let j=0;j<2;j++){
 p.save();p.translate(256*j,256);b(j?'#cabba0':'#e5d3af',0,0,256,256);t(j?'Port Record':'Evening Mail',128,39,232,32);b(ink,10,45,236,3);t(j?'STORM WARNING':'LINER MISSING',128,80,235,27);b(ink,11,89,153,92);circ(cream,67,120,26);b('#807367',12,153,151,23);b(cream,47,138,85,6);for(let k=0;k<3;k++)b('#92846a',62+k*23,118,10,20)
 for(let i=0;i<55;i++)b(cream,12+r()*144,156+r()*18,7,1)
 for(let x=12;x<220;x+=79)for(let y=x>144?90:188;y<246;y+=4)b('#564637',x,y,72-r()*12,2);p.restore()}
 
 b(teal,0,512,512,512);circ('#e49641',240,718,164);circ(cream,240,718,124);b('#213540',0,840,512,184)
 p.save();p.translate(125,707);p.rotate(-.41);b(ink,-184,-36,440,139);b(rust,-184,60,440,16);b(ink,142,-126,62,110);b(ink,128,-135,89,22);circ('#463c36',251,32,78);circ(ink,251,32,69);circ(cream,267,25,28);for(let i=-2;i<=3;i++){circ(ink,58*i,106,35);circ('#866043',58*i,106,27);circ(ink,58*i,106,21)}p.restore();t('NORTH BY RAIL',256,949,453,77,cream,'sans-serif');t('FROM GREYHAVEN CENTRAL',256,997,449,27,'#e7a453')
 
 b(rust,512,512,512,512);circ('#f8b347',768,732,201);t('DOCKERS’',768,625,438,78,ink);circ(cream,886,733,66);circ('#efad49',886,733,46);circ(cream,758,697,143);b('#f8b347',610,639,296,63);b(cream,588,832,344,18);b(cream,709,814,99,26);p.save();p.translate(758,700);p.scale(1,.17);circ(cream,0,0,143);circ('#783611',0,12,134);p.restore();t('T E A',768,975,394,99,cream)
 
 const g=p.createLinearGradient(0,0,0,512);g.addColorStop(0,'#ffdfa0');g.addColorStop(.5,'#c47a39');g.addColorStop(1,'#59331d');b(g,512,0,512,512);b('#473430',606,152,313,193);b(ink,667,197,168,131);circ('#a3967e',750,265,58);circ(ink,750,265,31);for(let i=0;i<10;i++)circ(ink,750+45*Math.sin(.61*i),265+45*Math.cos(.61*i),9);b(ink,614,173,265,24);for(let x of [644,851])circ(ink,x,198,35);b('#ac8959',651,351,249,6)
 for(let i=0;i<47000;i++){let x=r()*1024,y=r()*1024;b(r()<.5?'#31150733':'#fff6cd33',x,y,r()*3,r()**14*39+1)}
 for(let i=0;i<900;i++){let x=512+r()*510,y=r()*512;b('#ffdd9944',x,y,2,23+r()*100);b('#46230377',x,y,3,2)}return a
}
export const textures={quayPrint:{source:press()}}
export const shader=material({},textures,0,{fragment:`
 let qp=c.local;let qc=vec2f(qp.x+qp.z,qp.y);
 let rainRun=bellNoise(qc*vec2f(96.,5.));let chip=bellNoise(qc*66.);
 let bloom=.76+.26*rainRun-.34*smoothstep(.69,.87,chip);
 s.color*=bloom;
 s.roughness=clamp(s.roughness+.19*chip-.1*rainRun,.12,.65);
 s.emissive=(s.emissive+vec3f(.113,.1,.083))*s.color*(.42+.58*smoothstep(0.,.32,qp.y));
`})
export function mesh(m,lod,o){build(m,g=>{
 const iron='#354440',red='#d1281b',lip='#922318',gold='#cc9952',oak='#875034',ash='#564331',black='#1c2226',mint='#476f66',both=[-1,1]
 const mat=(c,e=0)=>g.color(c).roughness(c===oak?.41:.24).metalness(c===gold?.6:.11).emissive('#ffda9f',e)
 const B=(c,x,y,z,w,h,d,v=0,e=0)=>mat(c,e).box([x-w/2,y-h/2,z-d/2],[x+w/2,y+h/2,z+d/2],v)
 const R=(c,x,z,pr,n=10)=>{g.save().translate(x,0,z);mat(c).lathe(pr,n);g.restore()}
 const at=(x,y,z,a,f)=>{g.save().translate(x,y,z).rotate(0,a,0);f();g.restore()}
 function ad(i,x,y,z,w,h,e=.5){let [u,v,U,V]=i<4?[0,i*64,512,64]:[[0,512,512,512],[512,512,512,512],[512,0,512,512],[0,256,256,256],[256,256,256,256]][i-4];let pt=(a,b)=>[x+(a-.5)*w,y+(.5-b)*h,z,(u+2+a*(U-4))/1024,(v+2+b*(V-4))/1024];g.save();mat('#ffffff',e).texture('quayPrint').quad(pt(0,1),pt(1,1),pt(1,0),pt(0,0));g.restore()}
 function bench(){for(let s of both){let x=.78*s;for(let z of [-.18,.18])R(iron,x,z,[[.066,0],[.066,.05],[.031,.08],[.024,.42]],7);B(iron,x,.4,0,.068,.064,.51);g.save().translate(x,.65,-.26).rotate(-.17,0,0);B(iron,0,0,0,.056,.58,.055);g.restore();mat(iron).tube([[x,.48,.17],[x,.62,.17],[x,.67,.12],[x,.67,-.24]],.025,7)}
 for(let i=0;i<5;i++)B(oak,0,.453,(i-2)*.098,1.97,.045,.092,.006);for(let i=0;i<3;i++)B(i===1?ash:oak,0,.62+i*.126,-.2-i*.022,1.97,.114,.043,.006)}
 function drain(x,z,h){mat(iron).tube([[x,.065,z+.18],[x,.104,z+.03],[x,.16,z],[x,h-.22,z],[x,h,z+.09]],.05,9);for(let y of [.17,h-.25])R(gold,x,z,[[.059,y],[.061,y+.034],[.049,y+.049]],9)}
 switch(o.citylife){
 case 'telephone':{
 B(black,0,.069,0,.94,.15,.94,.017);B(lip,0,.25,0,.874,.22,.874,.013);B(red,0,2.145,0,.91,.213,.91,.01);B(lip,0,2.27,0,.949,.045,.949,.01)
 for(let i=0;i<4;i++)at(0,0,0,i*Math.PI/2,()=>{
 B(red,.397,1.096,.397,.112,1.91,.112,.009,.21);B(red,0,.344,.42,.71,.049,.064);B(red,0,2.023,.42,.72,.047,.068)
 ad(6,0,1.18,.393,.694,1.67,i===2?.34:1.04);ad(0,0,2.145,.459,.735,.14,2.18)
 for(let x of [-.169,.169])B(red,x,1.18,.42,.026,1.66,.052,0,.2);for(let j=1;j<=8;j++)B(red,0,.347+j*.186,.422,.707,.024,.056,0,.27)
 if(!i){B(gold,-.296,1.11,.474,.026,.206,.06,.009);for(let y of [.56,1.76])B(lip,.36,y,.461,.03,.119,.024)}
 let P=(a,b)=>[(a-.5)*.95,2.28+.17*(1-4*(a-.5)**2)+.17*(1-b*b),.475*b];if(i%2===0)mat(red,.195).parametric(P,10,5)
 for(let k=0;k<8;k++){let p=j=>P(j/8,1),q=j=>[p(j)[0],2.28,.475];let h=j=>[p(j)[0],2.28+.17*(1-4*(j/8-.5)**2),.475];mat(red).quad(q(k),q(k+1),h(k+1),h(k))}
 for(let j=-2;j<=2;j++)B(gold,j*.036,2.345,.478,.025,j===0?.104:.072,.01)
 });break}
 case 'stop':{
 at(0,0,-.214,0,bench);B(iron,0,1.134,-.711,4.16,2.27,.097);for(let i=-3;i<=3;i++){B(mint,i*.593,1.117,-.648,.56,2.16,.05);B(gold,i*.593,1.02,-.613,.506,.018,.022)}
 for(let s of both){let x=s*2;drain(x,-.84,2.34);for(let z of [-.65,.71]){R(iron,x,z,[[.103,0],[.103,.11],[.067,.15],[.067,.53],[.046,.57],[.046,2.04],[.084,2.1],[.084,2.25]],10);mat(gold).tube([[x,1.77,z],[x-.13*s,2.02,z],[x-.45*s,2.23,z]],.023,6)}
 B(iron,x,1.15,0,.098,2.23,1.37,.012);at(x*s*s+s*.055,1.311,0,s*1.570796,()=>ad(s>0?4:5,0,0,0,1.13,1.48,1.1));ad(s>0?5:4,s*1.3,1.34,-.601,1.052,1.56,.68)}
 B(iron,0,2.306,0,4.6,.167,1.96,.024);B(mint,0,2.407,0,4.38,.094,1.77,.03);B(gold,0,2.35,.981,4.56,.019,.022);B(iron,0,2.243,.959,2.29,.31,.071);ad(1,0,2.246,1,2.208,.258,1.51);B('#fff1ba',0,2.21,.04,1.25,.069,.18,.012,2.2);ad(8,0,1.53,-.595,.693,.911,.8);break}
 case 'gazette':{
 B(iron,0,1.14,-.616,2.45,2.28,.111);B(ash,0,.49,.04,2.45,.98,1.4);B(oak,0,.998,.02,2.64,.074,1.57,.013);for(let s of both){B(iron,s*1.18,1.17,0,.106,2.3,1.37);B(mint,s*1.18,1.49,.71,.086,1,.08);at(s*1.236,1.302,0,s*1.5708,()=>ad(4,0,0,0,1.09,1.57,.48));ad(5,s*.56,1.61,-.55,.83,1.14);B(oak,s*.875,.49,.75,.06,.94,.056)}
 for(let i=-2;i<=2;i++){let x=i*.41,h=.112+.073*Math.sin(i*13);B('#beaa89',x,1.03+h/2,.32,.389,h,.468);for(let j=0;j<4;j++)B(ash,x,1.042+h*j/4,.556,.39,.006,.013);ad(7+Math.abs(i%2),x,.531,.755,.393,.621,.63);B('#af9672',x,1.31,-.27,.399,.549,.07);ad(8-Math.abs(i%2),x,1.31,-.229,.383,.532,.8)}
 g.save().translate(0,2.276,0).rotate(.18,0,0);for(let i=-9;i<=9;i++){let c=i%2?lip:'#ddbd89';B(c,i*.154,0,.152,.154,.079,1.938);B(c,i*.154,-.097,1.108,.154,.164,.049)}g.restore();B(black,0,2.458,.031,2.6,.39,.17,.029);ad(2,0,2.458,.124,2.45,.316,1.45);B('#ffd294',0,2.134,.346,1.65,.056,.196,0,2);break}
 case 'post':R(black,0,0,[[.244,0],[.244,.254],[.214,.295]],18);R(red,0,0,[[.215,.289],[.221,.325],[.211,.344],[.211,1.139],[.241,1.188],[.27,1.196],[.27,1.245],[.239,1.276],[.103,1.314],[0,1.318]],20);B(lip,0,1,.213,.31,.182,.06,.017);B(black,0,1,.246,.267,.055,.01);B(red,0,1.067,.253,.331,.036,.081,.009);B(gold,0,.752,.211,.182,.237,.041);ad(8,0,.75,.235,.159,.212);for(let i=-2;i<=2;i++)B(gold,i*.032,.518,.213,.017,i===0?.095:.059,.018);break
 case 'cargo':for(let i=0;i<3;i++)at(i===0?-.44:i===1?.44:.312,i===2?.6:0,i===2?-.011:0,[.13,-.08,.35][i],()=>{B(ash,0,.3,0,.742,.6,.632);for(let j=0;j<4;j++)at(0,0,0,j*1.5708,()=>{let z=j%2?.386:.33,w=j%2?.64:.75;for(let k=0;k<4;k++)B(k%2?oak:'#a4764f',0,.082+k*.146,z,w,.138,.041);for(let s of both)B(ash,s*(w/2-.045),.3,z+.028,.074,.59,.04);g.save().translate(0,.3,z+.03).rotate(0,0,.71);B(oak,0,0,0,.71,.092,.035);g.restore()})});break
 case 'seat':bench();break
 case 'guard':for(let i=-1;i<=1;i++){let x=i*1.65;R(black,x,0,[[.104,0],[.104,.076],[.067,.12],[.053,.728],[.073,.756],[.081,.809],[.063,.858],[0,.886]],10);R('#d7cba7',x,0,[[.064,.567],[.063,.684]],10)}break
 case 'street':R(iron,0,0,[[.084,0],[.076,.16],[.044,.22],[.036,2.62],[.069,2.696],[0,2.772]]);B(gold,.39,2.42,0,1.125,.232,.072,.011);for(let s of both)at(.39,2.42,.042*s,s>0?0:3.14159,()=>ad(3,0,0,0,1.079,.185,.79));break
 }
})}

;$run.rule=2;$module("citylife.js",$m,{"game":true});
