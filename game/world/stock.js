import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./stock.js";$run.rule=3;import {material,build} from "./mesh/mesh.js"
export {attributes} from "./mesh/mesh.js"
export const schema={breed:'u8',speed:'f32',phase:'f32'}
export const bounds=5
export const pipeline={depthWriteEnabled:true}
export const surfaces={stockHide:'cdn/texture-leather.png.pbr.json'}
export const shader=material(surfaces,{},0,{recolor:['stockHide'],vertex:`
let tag=round(v.color.a*16.);c.color.a=1.;var p=v.at;
let b=stock_breed(k);let h=select(select(.91,1.34,b==1.),.99,b==2.);
let t=camera.time;let offset=stock_phase(k);let gait=smoothstep(0.,6.,stock_speed(k));
let phase=t*select(16.,19.,b!=1.)+offset;
let rise=.012*sin(2.7*t+offset)+gait*(.052+.053*sin(phase*2.));
if(tag!=6.){
 p.y+=rise*smoothstep(.04,h*.56,p.y);
 if(tag==2.||tag==3.){
 let hind=select(-1.,1.,p.z>0.);let a=phase+.46*sign(p.x)+hind*1.31;
 let reach=clamp(1.-v.at.y/(h*.64),0.,1.);let lift=max(0.,cos(a));
 p.z+=h*gait*(reach*.39*sin(a)+hind*.082*lift*sin(reach*3.14));
 p.y+=h*reach*gait*(.22*lift+.095*sin(a)*sin(a));
 }
 if(tag==4.){p.y+=.045*sin(9.*t+offset+sign(p.x))*pow(max(0.,sin(t*2.+offset)),6.)*smoothstep(.12,.32,abs(p.x));}
 if(tag==5.){p.x+=.072*sin(5.*t+offset)*smoothstep(.59,1.,p.z/h);}
 p.y+=smoothstep(.58,1.2,-v.at.z/h)*(.019*sin(t*2.2+offset)+gait*.06*cos(phase));
}
c.at=toWorld(p,k);
`,fragment:`
let tag=select(10.,1.,s.roughness>.52);s.alpha=1.;let b=stock_breed(c.thing);let p=c.local;
let u=p.zy+p.x*vec2f(.55,.23);let hair=bellNoise(u*vec2f(125.,65.));
if(tag<=2.&&p.y>.13){
 let spot=bellNoise(u*4.+b)+.22*bellNoise(u*15.)+.08*hair;
 let dark=smoothstep(.61,.65,spot)*select(.94,.43,b==2.);
 s.color*=mix(vec3f(1.),vec3f(.044,.028,.025),dark)*(.81+hair*.32);
}
let stain=bellNoise(u*14.)*.54+bellNoise(u*49.)*.31+hair*.24;
if(s.metalness>.45){
 let rust=smoothstep(.37,.59,stain);
 s.color=mix(s.color,vec3f(.174,.055,.013)*(.34+hair),rust);
 s.metalness*=1.-rust*.86;s.roughness+=rust*.46;
}else if(s.roughness>.24 && p.y>.075){
 let height=select(select(.91,1.34,b==1.),.99,b==2.);
 let mud=smoothstep(.41,.67,stain+.28-p.y*.58/height);
 s.color=mix(s.color,vec3f(.041,.023,.012)*(.55+hair),mud*.84);
 if(abs(p.z)<.27 && p.y>height*.54){
 let scuff=smoothstep(.62,.75,stain);
 s.color=mix(s.color*(.34+stain),vec3f(.37,.19,.082),scuff*.71);
 s.roughness=mix(.27,.8,scuff);
 }
}
let rim=1.-max(0.,dot(normalize(camera.at-s.at),s.normal));
if(tag!=6.){s.emissive+=s.color*.104+vec3f(.043,.055,.077)*rim*rim*max(0.,s.normal.y+.42);}
`})
export function mesh(m,lod,t){build(m,g=>{
 const b=t.stock.breed,C=b===1,G=b===2,P=!C&&!G,H=[.91,1.34,.99][b],w=[.35,.38,.23][b],r=[.33,.41,.31][b],d=[.46,.62,.39][b],y=H-r-.064
 const skin=['#f2a39a','#f5e8cb','#8f6c51'][b],nose=P?'#c95c61':'#38282a',eb='#180f12',horn='#d0ab77',gold='#d9a24f',leather='#652d24'
 const fine=lod<=2,N=lod===1?18:fine?12:8
 function mat(col,id=10,rough=.54){g.surface(null).color(col).roughness(rough).metalness(col===gold?.81:0).opacity(id/16).emissive('#000',0)}
 function ball(x,a,z,i,j,k,n=10){g.sphere([x,a,z],[i,j,k],fine?n:6)}
 function tube(path,rad,n=7){g.tube(path,rad,fine?n:5)}
 
 function loft(rows,x=0,leg=false,n=N){let last
 for(let [z,a,i,j] of rows){let ring=[];for(let k=0;k<n;k++){let A=k*6.2831853/n,X=x+Math.sin(A)*i,D=Math.cos(A)*j;ring.push(leg?[X,a,z+D]:[X,a+D,z])}
 if(last)for(let k=0;k<n;k++){let l=(k+1)%n;g.quad(last[k],ring[k],ring[l],last[l])}last=ring}}
 mat(skin,1);loft([[d+.32,y+.04,0,0],[d+.275,y+.015,w*.6,r*.65],[d+.18,y,w*.87,r*.91],[d,y,w,r],[d*.52,y,w*.94,r*.98],[0,y,w,r],[-.45*d,y,w,r],[-d,y+.014,w*.94,r],[-d-.13,y+.047,w*.8,r*.9],[-d-.23,y+.09,w*.46,r*.59],[-d-.27,y+.14,0,0]])
 const Y=P?.68:C?1.37:1.22,Z=P?-.81:C?-1.15:-.8,W=P?.221:C?.192:.132
 mat(skin,1);tube([[0,y,-d*.76],[0,(y+Y)*.5,-d-.11],[0,Y-.043,Z+.06]],[w*.79,w*.73,W*.76],N)
 mat(P?skin:C?'#ede1c7':'#79513b',9)
 const M=P?.47:C?1.005:.978,F=Z-(P?.29:C?.33:.24),R=P?.126:C?.151:.082
 loft([[Z+.23,Y,0,0],[Z+.18,Y-.03,W*.81,W*.94],[Z+.06,Y-.04,W,W*1.26],[Z-.057,Y-.053,W*.96,W*1.2],[Z-.116,Y-.085,W*.79,W*.99],[F+.084,M+.063,R,R*.94],[F,M+.021,R*.9,R*.71],[F-.03,M,0,0]])
 mat(nose,9,.29);ball(0,M,F,R,R*.73,R*.58,16)
 mat(eb);tube([[-R*.84,M-.036,F-.012],[0,M-R*.61,F-.06],[R*.84,M-.036,F-.012]],.008)
 if(C){mat('#db9380');ball(0,.476,.435,.195,.168,.205,14)}
 for(let s of [-1,1]){
 mat(eb,9,.31);ball(s*R*.442,M+.012,F-R*.515,R*.181,R*.238,.013)
 let X=s*W*.835,A=Z-.091
 mat(P?'#b96459':'#48302a');ball(X,Y,A,.044,.047,.057)
 mat(eb,9,.11);ball(X+s*.014,Y,A-.012,.037,.035,.043,14)
 mat('#b56b2e',9,.18);ball(X+s*.035,Y,A-.036,.021,.024,.02)
 mat('#100907',9,.09);ball(X+s*.042,Y,A-.043,.018,G?.007:.022,.017)
 mat('#fff8d9');g.emissive('#fff4cb',1.3);ball(X+s*.051,Y+.012,A-.051,.005,.005,.005,6)
 mat(P?skin:'#543829');tube([[s*W*.53,Y+.033,A-.047],[X,Y+.046,A],[X+s*.021,Y+.026,A+.042]],[.01,.024,.011])
 
 const U=Y+W*.55,L=W+.206,T=U+(P?.191:G?-.074:.052)
 mat(P?skin:'#593626',4);tube([[s*.095,U-.042,Z],[s*(W+.053),U+.04,Z+.04],[s*(L-.055),T+.035,Z+.029],[s*L,T,Z]],[.025,.079,.046,.003],10)
 mat(P?'#d5756c':'#b07562',4);tube([[s*W,U+.02,Z-.028],[s*(W+.065),U+.043,Z-.022],[s*(L-.024),T+.02,Z-.017]],[.009,.042,.003])
 if(!P){mat(horn);tube(C?[[s*.117,Y+.097,Z],[s*.216,Y+.166,Z],[s*.329,Y+.184,Z],[s*.413,Y+.243,Z-.019],[s*.444,Y+.339,Z-.089]]:[[s*.062,Y+.063,Z],[s*.098,Y+.212,Z+.032],[s*.159,Y+.326,Z+.17],[s*.221,Y+.325,Z+.37],[s*.259,Y+.21,Z+.569]],[.071,.06,.049,.031,.002],11)}
 for(let v of [-1,1]){
 let q=v*d,x=s*w*.626,h=.58*H,K=q+(v>0?.083:-.021),B=C?1.12:G?.76:1
 mat(skin,2);loft([[q,h+.193,0,0],[q,h+.102,w*.35,.148*B],[q,h-.028,w*.426,.171*B],[q-.042,h*.8,.098*B,.122*B],[K,h*.49,.059*B,.076*B],[K,h*.421,.063*B,.066*B],[q+.01,.133,.04*B,.049*B],[q,.093,.059*B,.058*B],[q-.018,.055,.052*B,.045*B],[q-.023,.04,0,0]],x,true,10)
 mat('#352523',3,.33);for(let a of [-1,1])g.box([x+a*.031*B-.029*B,.002,q-.113*B],[x+a*.031*B+.029*B,.091,q+.021*B],.019)
 if(C){mat('#bb7767');g.cylinder([s*.065,.36,.44+.065*v],[s*.076,.238,.44+.072*v],.027,.019,7)}
 }
 if(G){for(let i=0;i<(fine?41:11);i++){
 let a=i*.55,j=i%4*.02,zz=-.59+i*.029,yy=.563+.094*Math.cos(a*4)
 mat(i%3?'#71503c':'#a78962');tube([[s*.128,yy+.17,zz],[s*(.213+j),yy,zz+.04],[s*(.184+j),yy-.172,zz+.095]],[.058,.042,.001],5)
 if(i<11){mat('#322421');tube([[s*.036,M-.019,F+.074],[s*(.042+.023*Math.cos(a)),M-.15,F+.094],[s*.027,M-.292+j,F+.041+j]],[.036,.026,.001],5)}
 }}
 }
 mat(P?skin:'#503729',5)
 if(P){let a=[];for(let k=0;k<=24;k++)a.push([.054*Math.sin(k*.5),.705-.054*Math.cos(k*.5),.717+.01*k]);tube(a,.016)}
 else if(G)tube([[0,.75,.59],[0,.953,.723],[0,1.031,.8]],[.081,.061,.005]);else{tube([[0,1.14,.838],[0,.91,.963],[0,.36,.994]],[.041,.026,.018]);tube([[0,.49,.99],[0,.305,.986],[0,.17,1.05]],[.025,.059,.002])}
 
 function arc(radius,a,z){return [Math.sin(a)*(w+radius),y+Math.cos(a)*(r+radius),z]}
 mat(leather);g.surface('stockHide',.32);let belt=[];for(let i=0;i<30;i++)belt.push(arc(.005,i*.22,-.105));tube(belt,.022)
 for(let i=0;i<2;i++){
 let a=i?.91:1.27,l=i?.204:.251
 mat(i?leather:'#235258',10,.37);g.surface('stockHide',.31);g.parametric((u,v)=>arc(i?.054:.029,(u*2-1)*a,(2*v-1)*l),16,4)
 mat(i?'#421e16':'#e2b365');for(let s of [-1,1]){let edge=[];for(let j=-8;j<=8;j++)edge.push(arc(i?.052:.03,a*j/8,l*s));tube(edge,i?.026:.011)}
 }
 for(let s of [-1,1]){
 if(fine){
 
 for(let j=0;j<18;j++){
 if(j===4||j===9)continue
 let z=.027*j-.226,a=arc(.029,1.258*s,z),l=.041+.031*Math.sin(j*7.9)+j*.002
 mat(j%4?'#284446':'#9c7049',10,.47)
 tube([a,[a[0]+s*.018,a[1]-.031,z+.004],[a[0]+s*.021,a[1]-l,z+.009]],[.013,.011,.001],4)
 }
 }
 mat(leather);tube([arc(.066,.66*s,-.068),arc(.057,1.25*s,-.058),[s*(w+.047),y-.082-.031*s,-.045]],.014)
 mat(gold,10,.26);g.torus([s*(w+.047),y-.145-.031*s,-.045],[1,0,0],.068,.011,12);ball(...arc(.067,.79*s,.116),.022,.022,.022)}
 mat('#1b1511',6);ball(0,.004,0,w*.72,.003,d+.03,14)
})}

;$run.rule=2;$module("stock.js",$m,{"game":true});
