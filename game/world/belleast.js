import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./belleast.js";$run.rule=3;import {service,daisyBand} from "./teastory.js"
import {material as scenePaint} from "./relief.js"
import {build,material} from "./stoneBudget.js"
export {attributes} from "./mesh/mesh.js"
export const schema={room:'u8'}
export const surfaces={belleastWood:'cdn/texture-walnut.png.pbr.json',belleastMetal:'cdn/texture-iron.png.pbr.json',belleastFabric:'cdn/texture-canvas.png.pbr.json',belleastRock:'cdn/texture-stone.png.pbr.json'}
function transfers(){
 const a=new OffscreenCanvas(1024,1024),c=a.getContext('2d')
 for(let i=0;i<16;i++){
 c.save();c.translate(128+i%4*256,128+Math.floor(i/4)*256);c.fillStyle='#ceb083';c.fillRect(-128,-128,256,256);c.strokeStyle=c.fillStyle=['#572322','#293438','#44311d'][i%3];c.textAlign='center';
 for(let d of [109,101])c.strokeRect(-d,-d,d*2,d*2)
 if(i<12){c.font='bold 193px Georgia,serif';c.fillText('BELLGRAVEKTS'[i],0,66)}else{
 c.font='bold 25px serif';c.fillText('E. BELL & Co.',0,-63);c.font='italic 39px serif';c.fillText(['Cloves','Anise','Laurel','Tonique'][i-12],0,40);c.font='19px serif';c.fillText('•   YORK   •',0,81);for(let j=-3;j<=3;j++){c.beginPath();c.ellipse(j*7,-29,5,22,j*.35,0,7);c.stroke()}}
 c.restore()}
 return a
}
function ink(n){let a=new OffscreenCanvas(768,768),c=a.getContext('2d');let s=42,r=()=> (s=s*16807%2147483647)/2147483647
function rect(x,y,w,h,t){c.fillStyle=t;c.fillRect(x,y,w,h)}
let bone='#cab386'
if(n!==2){rect(0,0,768,768,bone);c.fillStyle='#37271e';c.font='italic 52px serif';c.fillText(n?'Requiem':'II.   Lacrimosa',250,82);for(let y=135;y<720;y+=94){for(let i=0;i<5;i++)rect(50,y+10*i,662,2,'#462c22');for(let x=60;x<700;x+=17+r()*26){let v=y+Math.floor(r()*10)*5;rect(x,v,10,7,'#37271e');rect(x+9,v-27,2,30,'#37271e')}}}
else{rect(0,0,768,768,'#baa67d');c.translate(384,384);c.fillStyle='#241a18';c.textAlign='center';c.font='bold 76px serif';for(let i=0;i<12;i++){c.rotate(Math.PI/6);c.fillText(['I','II','III','IV','V','VI','VII','VIII','IX','X','XI','XII'][i],0,-237)}for(let i=0;i<60;i++){c.rotate(Math.PI/30);rect(-2,-363,4,i%5?13:27,'#413325')}c.font='25px serif';c.fillText('BELLGRAVE',0,119);c.rotate(.3);rect(-10,-204,20,251,'#231713');c.rotate(-.84);rect(-6,-308,12,348,'#231713');c.resetTransform()}
for(let i=0;i<18000;i++)rect(768*r(),768*r(),r()*6,r()*4,i%2?'#2416093a':'#caba941b');return a}
export const textures={eastDaisy:{source:daisyBand()},keepsakeEast:{source:'cdn/value.58816f526d0973275c7cc4154e45ee48b21ee6cb1116091713a95ed52e70c539.png'},belleastTransfers:{source:transfers()},belleastRug:{source:'cdn/value.95f3e1f30e883479a243db6e22deb787549b94304a37ed92df4bc6a124dee3b7.png',surface:'belleastFabric',meters:.6},belleastMusic:{source:ink(1)},belleastNext:{source:ink(0)},belleastDial:{source:ink(2)}}
export const shader=scenePaint(surfaces,textures,0,{recolor:Object.keys(surfaces),wear:.23,fragment:`
 let p=c.at;
 let uv=vec2f(p.x+.31*p.y,p.z+.79*p.y);
 let tarnish=bellNoise(uv*13.)*.62+bellNoise(uv*vec2f(147.,61.))*.38;
 let stain=smoothstep(.52,.77,tarnish);
 s.color*=1.-.43*stain-.26*(1.-smoothstep(.0,.27,p.y));
 s.roughness=clamp(s.roughness+.21*stain,.14,1.);
 `})
export function mesh(m,lod,t){build(m,g=>{
const id=t.belleast.room,P=Math.PI,H=P/2,D='#2b1915',W='#573222',G='#c0934e',C='#cabda2',I='#393632',R='#672329',V='#435750',K='#211c1c',M='#947042',U='#977354',A='#956048',L='#b29874',F='#574336'
let seed=id+780,r=()=> (seed=seed*16807%2147483647)/2147483647
function at(x,y,z,a,f,b=0,k=0){g.save().translate(x,y,z).rotate(b,a,k);f();g.restore()}
function mat(c){if(c===C||c===K||c==='#81332b'||c==='#c19042')return g.surface(null).color(c).roughness(c===K?.19:.41).metalness(.05);let metal=[I,G,M,A].includes(c),cloth=[V,R,F].includes(c);return g.color(c).surface(metal?'belleastMetal':cloth?'belleastFabric':c===L?'belleastRock':'belleastWood',metal?.53:1).roughness(metal?.27:cloth?.92:c===K?.23:.54).metalness(metal?.77:0)}
function B(x,y,z,w,h,d,c,b=0){mat(c).box([x-w/2,y-h/2,z-d/2],[x+w/2,y+h/2,z+d/2],b)}
function rod(a,b,d,c,e=d,n=8){mat(c).cylinder(a,b,d,e,n)}
function ball(x,y,z,d,c,n=8){mat(c).sphere([x,y,z],d,n)}
function ring(x,y,z,d,e,c,a=[0,0,1]){mat(c).torus([x,y,z],a,d,e,16)}
function turn(x,y,z,p,c,n=10){at(x,y,z,0,()=>mat(c).lathe(p,n))}
function art(x,y,z,w,h,tex,col='#fff'){g.save().color(col).texture('belleast'+tex).roughness(.85).metalness(0).quad([x-w/2,y-h/2,z,0,1],[x+w/2,y-h/2,z,1,1],[x+w/2,y+h/2,z,1,0],[x-w/2,y+h/2,z,0,0]);g.restore()}
function rug(x,z,w,d,col){at(x,.014,z,0,()=>art(0,0,0,w,d,'Rug',col),-H);for(let i of [-1,1])for(let j=0;j<58;j++)B(x+w*(j/58-.49),.008,z+i*(d/2+.02),w/88,.008,.035+.05*r(),U)}
function leg(x,z,h,c){turn(x,0,z,[[0,0],[.042,.01],[.05,.05],[.03,.1],[.045,h*.62],[.064,h*.69],[.042,h*.82],[.06,h]],c,8);rod([x,.046,z],[x,.075,z],.043,M)}
function table(x,z,w,d,h,c=W){at(x,0,z,0,()=>{for(let i of [-1,1])for(let j of [-1,1])leg(i*(w/2-.11),j*(d/2-.11),h-.06,c);for(let i of [-1,1]){B(0,h-.171,i*(d/2-.065),w-.24,.017,.018,D,.004);B(i*(w/2-.072),h-.17,0,.018,.018,d-.23,D,.005)}B(0,h-.13,0,w-.15,.17,d-.13,c,.015);B(0,h-.037,0,w,.074,d,c,.013);for(let i of [-1,1])B(i*(w/2-.11),.205,0,.052,.055,d-.21,c,.005);B(0,.205,0,w-.21,.04,.06,c,.005)})}
function stamp(x,y,z,d,i){
 let u=i%4*.25+.125,v=Math.floor(i/4)*.25+.125
 g.save().surface(null).texture('belleastTransfers').color('#f2e7da').metalness(0).roughness(.78)
 function pt(j,b){let a=(j-1.5)*.43;return [x+(d?.071*Math.sin(a):.029*(j-1.5)),y+b*.043,z+(d?.071*Math.cos(a):0),u+.08*(j-1.5),v-b*.12]}
 for(let j=0;j<3;j++)g.quad(pt(j,-1),pt(j+1,-1),pt(j+1,1),pt(j,1));g.restore()
}
function bottle(x,y,z,c=A,s=1){at(x,y,z,(z>-14&&z<-10?-H:0)+r()*.8-.4,()=>{g.scale(s,s,s);turn(0,0,0,[[.059,0],[.064,.024],[.064,.158],[.029,.205],[.027,.273],[.034,.277],[.034,.29],[0,.29]],c===V?K:c,16);rod([0,.29,0],[0,.313,0],.024,U);rod([0,.049,0],[0,.14,0],.065,C,.065,16);for(let y of [.056,.13])rod([0,y,0],[0,y+.005,0],.0667,R,.0667,16);stamp(0,.094,0,true,12+Math.floor(r()*4));rod([0,.24,0],[0,.272,0],.028,M)})}
function chest(x,z,a,w,c=W,h=1.02){at(x,0,z,a,()=>{for(let i of [-1,1])for(let j of [-1,1])turn(i*(w/2-.106),0,.213*j,[[.06,0],[.073,.039],[.059,.079]],D)
 B(0,h/2,-.062,w-.07,h-.18,.394,c,.024);for(let j of [-1,1])B(j*(w/2-.057),h/2,.184,.044,h-.169,.139,c,.007);for(let y of [.102,h-.04])B(0,y,0,w,.08,.6,c,.018);for(let i=0;i<4;i++){let y=.15+(i+.5)*(h-.25)/4,p=i===(id%4)&&a!==H?.094:0;
 B(0,y-.078,.18+p,w-.157,.021,.184,D);for(let j of [-1,1])B(j*(w/2-.103),y,.18+p,.034,.177,.182,W);
 B(0,y,.267+p,w-.155,(h-.27)/4,.046,c,.011);B(0,y,.3+p,w-.224,(h-.48)/4,.025,c,.008);for(let j of [-1,1]){ball(j*w*.27,y,.33+p,.026,G);ring(j*w*.27,y-.025,.343+p,.034,.006,M)}}for(let s of [-1,1])B(s*(w/2-.07),h/2,.257,.054,h-.15,.059,D,.006)})}
function seat(x,z,a,w,c,bench=false){at(x,0,z,a,()=>{for(let i of [-1,1])for(let j of [-1,1])leg(i*(w/2-.094),j*(bench?.12:.27),.38,D);B(0,.345,0,w,.095,bench?.42:.74,D,.02);B(0,.46,0,w,.17,bench?.42:.72,c,.069);let d=bench?.21:.36;for(let i of [-1,1]){rod([-w/2+.055,.45,i*d],[w/2-.055,.45,i*d],.006,F);bead(0,.35,i*d,w-.09);for(let j=-2;j<=2;j++)ball((w-.18)*j/5,.545,d*i*.36,[.016,.005,.016],F)}if(bench)return;B(0,.78,-.32,w,.81,.17,D,.072);B(0,.85,-.217,w-.1,.66,.2,c,.095);for(let s of [-1,1]){let x=s*(w/2-.09);B(x,.626,0,.16,.32,.7,c,.063);rod([x,.782,-.27],[x,.782,.32],.104,c);ball(x,.782,.33,.093,D)}for(let i=1;i<w*6-1;i++)for(let j=0;j<3;j++)ball(i/6-w/2,.68+.17*j,-.118,.015,M,6)})}
function glow(x,y,z,s){g.save().color('#938779').emissive(null).sphere([x,y,z],s,12);g.restore()}

function lamp(x,z){at(x,0,z,0,()=>{rod([0,2.81,0],[0,3.9,0],.019,M);turn(0,3.68,0,[[.027,0],[.063,.084],[.19,.156],[.19,.18],[.23,.182],[.23,.218]],M,16);turn(0,2.59,0,[[0,0],[.065,.1],[.052,.164],[.123,.218],[.129,.314],[.066,.372],[.043,.552]],I);for(let y of [2.8,2.9,3.14])rod([0,y,0],[0,y+.022,0],y>3?.061:.129,G);for(let i=0;i<4;i++)at(0,0,0,i*H,()=>{mat(M).tube([[0,2.84,0],[.22,2.736,0],[.345,2.74,0],[.4,2.81,0],[.4,2.91,0]],.018,7);rod([.4,2.865,0],[.4,2.947,0],.047,G,.101);glow(.4,3.037,0,[.121,.136,.121]);ring(.4,3.14,0,.082,.008,M,[0,1,0])})})}
function clock(x,y,z,s){at(x,y,z,0,()=>{g.scale(s,s,s);rod([0,0,-.139],[0,0,0],.397,D,.39,40);at(0,0,0,0,()=>{turn(0,0,0,[[.395,-.057],[.414,-.041],[.414,-.021],[.38,.01],[.364,.022],[.353,.044],[.343,.042],[.332,.014],[.33,0]],M,48)},H);
 g.save().texture('belleastDial').roughness(.48).metalness(0).color('#fff');let point=a=>[.339*Math.cos(a),.339*Math.sin(a),.007,.5+.49*Math.cos(a),.5-.49*Math.sin(a)];for(let j=0;j<40;j++)g.tri([0,0,.007,.5,.5],point(j*P/20),point((j+1)*P/20));g.restore();ball(0,0,.019,.022,M);for(let j of [-1,1]){ball(.118*j,-.118,.01,.019,M);ball(.118*j,-.118,.021,.011,I)}})}
function bead(x,y,z,w){for(let i=-5;i<=5;i++)ball(x+w*i*.09,y,z,.009,M,6)}
function scroll(x,y,z,w,h){for(let i of [-1,1])mat(G).tube(Array.from({length:20},(_,j)=>{let u=j/19;return [x+i*w*(u+.26*Math.sin(u*P*2)),y+h*Math.sin(u*P*2),z]}),.003,5);ball(x,y,z,[.01,.019,.006],G)}
if(id===0){lamp(8.04,-3.69);rug(8.3,-3.54,4.72,4.89,'#ffdfc4');seat(5.38,-1.69,H,2,R);seat(6,-6.81,.62,1,R);table(5.46,-5.75,.68,.67,.61);bottle(5.44,.61,-5.8,K)
 at(5.63,.61,-5.625,.61,()=>{const old=g.across;g.across=Infinity;service(g,false);g.across=old})

at(9.12,0,-2.69,0,()=>{
for(let [x,z] of [[-.63,.12],[.63,.12],[-.36,-1.71]]){leg(x,z,.66,K);ball(x,.048,z,.053,G)}
let outline=[[-.791,.095],[-.791,-1.78],[-.746,-2],[-.566,-2.16],[-.34,-2.21],[-.12,-2.17],[.02,-2.04],[.16,-1.61],[.28,-1.42],[.6,-1.19],[.76,-1],[.79,-.78],[.79,.095]]
function lid(y,d,c){for(let j=0;j<outline.length;j++){let [x,z]=outline[j],[u,v]=outline[(j+1)%outline.length];mat(c).quad([x,y,z],[u,y,v],[u,y+d,v],[x,y+d,z]);if(y===0){
 
 const veneer=(x,z)=>[x,d,z,.25+.31*x,.454+.201*z]
 g.save().surface(null).texture('keepsakeEast').color('#efeff8').metalness(.08).roughness(.29).tri(veneer(0,-.84),veneer(x,z),veneer(u,v));g.restore()
}else mat(c).tri([0,y+d,-.84],[x,y+d,z],[u,y+d,v]);mat(c).tri([0,y,-.84],[x,y,z],[u,y,v])}}
B(0,.787,.106,1.436,.131,.035,K,.009);for(let y of [.808,.846])B(0,y,.127,1.426,.004,.004,G);scroll(0,.827,.128,.116,.012);
for(let x of [-.68,.68]){B(x,.861,.102,.122,.011,.06,M);ball(x,.865,.127,.009,G)}
lid(.633,.242,K);lid(.875,.013,M);for(let j=0;j<12;j++){let [x,z]=outline[j],[u,v]=outline[j+1];rod([x,.939,z],[u,.939,v],.055,K)}
for(let j=0;j<35;j++){let x=-.69+.039*j;rod([x,.9,-.27],[x,.9,x<0?-1.94:-1.58+1.06*x],.004,G,.004,4)}
at(-.79,1,0,0,()=>at(.79,0,0,0,()=>{lid(0,.043,K);B(0,.061,.094,1.584,.044,.05,K,.01);for(let x of [-.641,0,.641]){B(x,.086,.073,.123,.006,.081,M,.002);rod([x-.065,.09,.094],[x+.065,.09,.094],.008,G)}}),0,.51);rod([.626,.91,-1],[.44,1.697,-1.03],.017,D)
B(0,.678,.205,1.58,.099,.32,K,.014);for(let s of [-.758,.758])B(s,.78,.2,.067,.22,.35,K,.014)
for(let j=0;j<52;j++){let x=(j-25.5)*.0277;B(x,.744,.222,.0267,.04,.232,j===14||j===32?L:C);if(![0,3].includes(j%7)&&j<51)B(x+.014,.772,.179,.017,.031,.136,K)}
for(let i of [-1,1]){rod([.078*i,.167,0],[.078*i,.636,0],.021,K);rod([.077*i,.175,0],[.28*i,.634,-.26],.012,M);ball(i*.053,.09,.207,[.024,.015,.065],G)}B(0,.173,0,.24,.066,.112,K,.016);for(let i of [-1,0,1])rod([i*.053,.18,0],[i*.053,.09,.21],.018,G)
for(let i of [-1,1])B(.32*i,.927,-.108,.023,.084,.045,D);at(0,.93,-.113,0,()=>{B(0,.14,0,.73,.316,.03,K,.009);B(0,.022,.045,.749,.031,.092,D,.007);for(let i of [-1,1]){B(i*.348,.145,.016,.01,.281,.006,M);at(.276*i,.148,.02,0,()=>scroll(0,0,0,.085,.024),0,H)}for(let i of [-1,1])art(i*.102,.161,.018,.2,.266,i<0?'Music':'Next')},-.28)
});seat(9.12,-1.85,0,.887,R,true)

at(11.67,0,-4,-H,()=>{B(0,.04,.36,1.96,.077,.83,F,.019);B(0,.652,.1,1.84,1.23,.18,L,.014);B(0,.548,.209,1.18,.978,.045,K);for(let s of [-1,1]){B(.746*s,.63,.262,.31,1.17,.353,L,.02);turn(.746*s,.117,.43,[[.114,0],[.114,.203],[.078,.267],[.082,.908],[.123,1],[.123,1.054]],L)}for(let [y,w,c] of [[1.114,1.75,L],[1.221,1.85,D],[1.311,1.98,W]])B(0,y,.245,w,.104,.562,c,.014);for(let i=-5;i<=5;i++)rod([i*.092,.12,.575],[i*.092,.411,.575],.015,I);for(let y of [.15,.34])rod([-.51,y,.575],[.51,y,.575],.019,I);for(let i=0;i<23;i++){g.save().color('#662514').emissive('#f52d07',r()*.12).sphere([r()*.88-.44,.137+r()*.124,.32+r()*.18],.089,7);g.restore()}for(let i of [-1,1]){let x=.746*i;for(let y of [.127,.307,1.057])rod([x,y,.43],[x,y+.042,.43],.119,M,.126,16);for(let j=-3;j<=3;j++){let a=j*.42;rod([x+.08*Math.sin(a),.37,.43+.08*Math.cos(a)],[x+.08*Math.sin(a),1,.43+.08*Math.cos(a)],.009,C)}}for(let j=-10;j<=10;j++)B(j*.085,1.197,.515,.046,.064,.038,M,.004);at(0,2.18,0,0,()=>clock(0,0,.007,1.23));for(let s of [-1,1])bottle(s*.74,1.37,.311,M,1.2)})
for(let i=0;i<6;i++)at(7.5+r()*1.1,.018+i*.001,-2+r(),r()*5,()=>art(0,0,0,.204,.28,'Music'),-H)
}
if(id===1){
 
 const pair=[-1,1],jade='#204645'
 function enamel(x,y,z,w,h,d,c=jade){g.save().surface(null).color(c).metalness(.13).roughness(.24).box([x-w/2,y-h/2,z-d/2],[x+w/2,y+h/2,z+d/2],.006);g.restore()}
 function pan(x,y,z,d){at(x,y,z,0,()=>{turn(0,0,0,[[0,0],[d*.84,0],[d,.036],[d,d],[d+.008,d+.011],[d-.01,d+.02],[d-.014,.026],[0,.02]],A,24);ring(0,d,0,d,.008,G,[0,1,0]);for(let s of pair)mat(M).tube([[s*d,d*.8,-.044],[s*(d+.055),d*.91,-.035],[s*(d+.055),d*.91,.035],[s*d,d*.8,.044]],.012,8)})}
 function kitchenHearth(){
 B(0,1.85,-.37,2.03,3.7,.16,I);for(let i=-5;i<=5;i++)for(let j=0;j<7;j++)enamel(i*.167,1.04+j*.167,-.273,.161,.161,.037,j===5?jade:'#b4aa8d')
 for(let s of pair){B(s*.992,1.13,0,.174,2.26,.89,L,.017);for(let j=0;j<9;j++)B(s*.995,.124+j*.248,.449,.19,.24,.068,L,.01)}
 B(0,.47,0,1.8,.88,.81,I,.03);B(0,.929,0,1.86,.094,.93,K,.015)
 for(let s of pair){let x=s*.445;enamel(x,.504,.422,.844,.732,.06);B(x,.503,.467,.724,.493,.049,I,.024);B(x,.5,.5,.63,.39,.032,K,.015);for(let i=-3;i<=3;i++){g.save().emissive('#ff6018',s>0?.84:.1);B(x+i*.072,.47,.52,.031,.155,.014,A);g.restore()}
 for(let a of pair)rod([x+a*.265,.782,.45],[x+a*.265,.782,.552],.02,M);rod([x-.32,.782,.55],[x+.32,.782,.55],.021,G);ring(x,.625,.526,.045,.008,M);ring(x,.982,.14,.222,.016,I,[0,1,0]);pan(x,.99,.14,s>0?.186:.14)}
 g.save().translate(0,0,.027).scale(1,1,.53);mat(A).lathe([[1.16,2.162],[1.16,2.26],[1.09,2.31],[.98,2.35],[.52,2.84],[.358,3.14],[.31,3.23],[.31,3.99]],32);for(let y of [2.183,2.249])ring(0,y,0,1.16,.024,G,[0,1,0]);g.restore()
 B(0,2.12,.05,2.34,.116,1.04,D,.017);rod([-1.04,2.035,.27],[1.04,2.035,.27],.021,M)
 for(let i=-2;i<=2;i++){let x=i*.364,y=1.5+.084*Math.sin(4*i),d=.127+(i+2)%3*.018;ring(x,2.035,.27,.043,.009,G);rod([x,y,.27],[x,2.01,.27],.018,I);rod([x,y,.223],[x,y,.32],d,A,d,24);ring(x,y,.323,d,.008,G);ball(x,y,.319,[d*.84,d*.84,.026],A,18)}
 }
 at(11.29,0,-12,-H,kitchenHearth)
 
 at(8.78,0,-12.28,-H,()=>{
 for(let x of [-1.08,1.08])for(let s of pair){B(x,.415,s*.545,.127,.83,.127,D,.01);B(x,.103,s*.545,.156,.129,.154,M,.006)}
 B(0,.19,0,2.27,.067,1.17,W,.009);B(0,.677,0,2.33,.33,1.166,W);B(0,.86,0,2.51,.106,1.45,L,.022)
 for(let i=-1;i<=1;i++){let x=i*.753;enamel(x,.68,.59,.738,.25,.041);B(x,.682,.616,.66,.185,.022,W,.008);ball(x,.7,.645,[.08,.032,.039],G,12);for(let j=0;j<5;j++)turn(x,.225+.035*j,.327,[[0,0],[.1,0],[.176,.04],[.18,.051],[.155,.047],[0,.015]],C,20)}
 for(let i=0;i<7;i++)mat(i===1||i===5?R:C).parametric((u,v)=>{let t=v*1.32;return [.747+.077*(i+u),.922-Math.max(0,t-.84)+.006*Math.sin(u*3.14+i*3.14),-.104+Math.min(.84,t)+.019*Math.sin((i+u)*3.14)*Math.max(0,t-.83)*2]},5,22)
 B(-.155,.947,.146,.91,.064,.611,U,.021);ball(-.279,1.092,.12,[.268,.129,.155],'#c19042',20);for(let j=0;j<3;j++)ball(.061+.057*j,1.01,.146,[.025,.031,.139],C,14)
 at(-.124,.99,.361,.135,()=>{B(0,0,0,.295,.009,.044,I,.003);B(.228,.005,0,.178,.022,.038,K,.009)})
 turn(-.827,.913,.054,[[0,0],[.113,0],[.216,.13],[.216,.16],[.201,.166],[.103,.028],[0,.027]],C,24);for(let j=0;j<6;j++)ball(-.827+.11*Math.sin(j*1.26),1.057+(j===5?.098:0),.054+.107*Math.cos(j*1.26),.071,j%3?'#81332b':'#c19042',12)
 pan(.512,.913,-.346,.126);bottle(-.769,.913,-.422,K,1.3)
 at(.456,.913,.449,.43,()=>{const old=g.across;g.across=Infinity;service(g,true);g.across=old})
 })
 
 at(8.46,0,-11.61,0,()=>{rod([0,2.47,0],[0,4,0],.016,I);turn(0,2.37,0,[[.369,0],[.379,.021],[.186,.103],[.12,.19],[.069,.21],[.048,.32]],V,32);ring(0,2.378,0,.371,.013,G,[0,1,0]);g.save().emissive('#ffbd72',2.6);ball(0,2.351,0,[.113,.116,.113],C,16);g.restore()})
 chest(6.13,-15.291,0,2.27,W);chest(8.59,-15.291,0,2.625,W);clock(8.25,2.28,-15.625,1.15)
 for(let i=0;i<7;i++)bottle(5.23+i*.174,1.02,-15.26+r()*.07,i%2?K:V,.79+r()*.48)
 at(8.74,1.02,-15.25,0,()=>{for(let s of pair){enamel(s*.452,.107,0,.057,.214,.497,C);enamel(0,.107,s*.241,.903,.214,.042,C)}enamel(0,.018,0,.87,.035,.46,C);mat(M).tube([[0,0,-.297],[0,.447,-.297],[0,.493,-.25],[0,.493,-.074],[0,.44,-.04]],.021,10)})
 chest(6.11,-9.06,P,1.9);for(let j=0;j<4;j++)pan(5.48+.413*j,1.02,-9.04,.109+.017*j)
}
if(id===2){lamp(8.18,-4.15);rug(8.31,-3.71,4.16,4.26,'#95cad0');chest(6.24,-7.32,0,1.89,C);seat(5.59,-1.44,2.36,1.02,V)
at(10.37,0,-3.89,0,()=>{for(let i of [-1,1]){for(let j of [-1,1]){rod([.601*i,0,j*1.14],[.601*i,1.46,j*1.14],.042,M);turn(.601*i,0,j*1.14,[[.064,0],[.064,.083],[.055,.095],[.055,.394],[.071,.408],[.071,.455],[.043,.467],[.043,1.345],[.065,1.373],[.065,1.416],[.043,1.432],[.079,1.497],[.068,1.538],[.024,1.563],[.019,1.595],[0,1.609]],G,14)}for(let y of [.42,1.16])rod([.6*i,y,-1.14],[.6*i,y,1.14],.033,C);for(let j=-8;j<=8;j++)rod([.6*i,.42,j*.129],[.6*i,1.16,j*.129],.014,C);rod([-.6,.42,i*1.14],[.6,.42,i*1.14],.032,G);for(let j=-4;j<=4;j++)rod([j*.124,.42,i*1.14],[j*.124,1.38,i*1.14],.018,C);rod([-.6,1.38,i*1.14],[.6,1.38,i*1.14],.037,G)}B(0,.514,0,1.15,.208,2.237,F,.071);mat(C).parametric((u,v)=>{let a=u*P*2,d=Math.sin(v*P)**.45;return [.472*d*Math.sign(Math.cos(a))*Math.abs(Math.cos(a))**.45,.717+.115*Math.cos(v*P)+d*.011*Math.sin(14*a),-.718+.282*d*Math.sign(Math.sin(a))*Math.abs(Math.sin(a))**.45]},32,10);
 B(0,.641,.47,1.157,.068,1.249,C,.032);
 function quilt(u,v){let f=Math.sin(P*6*u)*Math.sin(P*7*v),d=Math.max(0,1-v*4)
 return [1.149*(u-.5),.696+.033*Math.sqrt(Math.abs(f))+.012*Math.sin(v*14+u*8)+.03*d*Math.sin(14*u),1.35*v-.26+.085*d*Math.cos(u*6),.506+.489*u,.002+.473*v]}
 g.save().surface(null).texture('keepsakeEast').color('#f2e3ca').metalness(0).roughness(.96).parametric(quilt,36,42);g.restore()
 mat(C).parametric((u,v)=>{let [x,y,z]=quilt(u,0);return [x,y*(1-v)+.615*v,z+.008*v]},36,1)
 mat(C).tube(Array.from({length:37},(_,i)=>quilt(i/36,0).slice(0,3)),.013,6);
 for(let i of [-1,1])for(let j=-3;j<=3;j++){let z=j*.258;for(let y of [.486,1.089])rod([.6*i,y-.024,z],[.6*i,y+.024,z],.025,M)}

rod([-.46,3.79,-.71],[.46,3.79,-.71],.016,M);for(let j=-2;j<=2;j++){let x=.198*j,y=2.01+.28*r();rod([x,y,-.71],[x,j===0?3.95:3.79,-.71],.003,F,.003,4);ring(x,y,-.71,.039,.009,M);ring(x,y+.026,-.71,.018,.006,G);B(x+.023,y-.128,-.71,.022+j*.006,.016,.02,M);B(x,y-.115,-.71,.022,.176,.021,M);B(x+.024,y-.176,-.71,.047,.031,.022,M)}})

at(7.36,0,-2.39,.49,()=>{for(let i of [-1,1]){mat(W).tube(Array.from({length:13},(_,j)=>[(j-6)*.14,.041+.006*(j-6)**2,i*.213]),.04,8);for(let j of [-1,1])rod([i*.49,.133,j*.211],[i*.31,.666,j*.116],.046,C,.093)}ball(0,.636,0,[.526,.223,.187],C,16);ball(.41,.903,0,[.157,.35,.135],C,12);ball(.528,1.148,0,[.247,.127,.12],C,14);for(let i of [-1,1]){ball(.513,1.18,i*.112,.023,K);rod([.397,1.219,.068*i],[.37,1.364,.08*i],.051,W,.004)}rod([.4,1.029,-.269],[.4,1.029,.269],.026,D);for(let i of [-1,1]){mat(D).tube([[.64,1.072,.085*i],[.584,1.15,.125*i],[.612,1.231,.074*i]],.012,6);mat(W).tube([[.584,1.15,.125*i],[.406,1.033,.249*i],[.277,.784,.138*i]],.011,6);ring(.398,1.038,.24*i,.039,.007,M)}for(let j=0;j<8;j++)ball(.291-.014*j,1.184-.05*j,0,[.076,.082,.099],D);B(-.051,.827,0,.491,.116,.394,R,.044);mat(D).tube([[-.45,.68,0],[-.58,.7,0],[-.676,.499,0],[-.722,.308,0]],[.042,.067,.075,.019],8)})
function block(i){B(0,0,0,.114,.114,.114,[R,V,U,W][i%4],.008);stamp(0,0,.058,false,i%12);at(0,.058,0,0,()=>stamp(0,0,0,false,(i+3)%12),-H)}
 for(let i=0;i<17;i++)at(6.57+i%5*.526+r()*.32,.072,-5.32+Math.floor(i/5)*.46+r()*.21,r()*5,()=>block(i));
 for(let i=0;i<4;i++)at(5.87+i*.125,1.077,-7.24,.04*r(),()=>block(i))
 
 at(8.94,.015,-5.62,.32,()=>{B(0,.129,0,.37,.117,.244,R,.013);B(0,.188,0,.337,.003,.204,D);for(let i of [-1,1]){rod([i*.126,.072,-.151],[i*.126,.072,.151],.015,M);for(let j of [-1,1]){rod([i*.126,.072,j*.126],[i*.126,.072,j*.157],.072,V,.072,16);ball(i*.126,.072,j*.158,.019,M)}}mat(C).tube([[-.18,.124,0],[-.31,.007,.059],[-.484,.006,-.041],[-.662,.006,.088]],.005,5);ball(-.662,.015,.088,.019,R);at(.007,.243,.016,.17,()=>block(7))})
}
if(id===3){lamp(8.74,-12.41);chest(5.34,-14.33,H,2.49);chest(5.34,-9.851,H,2.337)}
})}

;$run.rule=2;$module("belleast.js",$m,{"game":true});
