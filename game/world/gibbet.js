import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./gibbet.js";$run.rule=3;import {material as scenePaint} from "./mesh/mesh.js"
import {build,material} from "./stoneBudget.js"
export {attributes} from "./mesh/mesh.js"
export const schema='bool'
export const surfaces={oakrot:'cdn/texture-bark.png.pbr.json',deathlinen:'cdn/texture-canvas.png.pbr.json',gaiter:'cdn/texture-leather.png.pbr.json'}

function stainMap(){
 const sheet=new OffscreenCanvas(512,768),ctx=sheet.getContext('2d');let seed=1287;const rnd=()=> (seed=seed*16807%2147483647)/2147483647
 ctx.fillStyle='black';ctx.fillRect(0,0,512,768);ctx.globalCompositeOperation='lighter'
 function dab(x,y,w,h,c,a=0){ctx.fillStyle=c;ctx.beginPath();ctx.ellipse(x,y,w,h,a,0,6.284);ctx.fill()}
 for(let [x,y,w,h] of [[199,172,53,73],[155,235,71,46],[187,292,48,85],[230,306,30,49],[146,341,22,43],[202,408,17,53],[119,274,31,27]]){
 for(let i=0;i<155;i++){let r=Math.sqrt(rnd()),a=rnd()*6.284,k=.06+rnd()*.31;dab(x+Math.sin(a)*r*w,y+Math.cos(a)*r*h,k*w,k*h,'rgb(43,27,6)',rnd()-.5)}
 }
 for(let i=0;i<42;i++){
 let x=115+rnd()*147,y=227+rnd()*101,w=.7+rnd()**3*7,l=39+rnd()**2*238;
 for(let j=0;j<l;j+=1.4){x+=rnd()*.97-.44;let r=w*(1-.64*j/l)*(.68+rnd()*.54);dab(x,y+j,r*1.68,3,'rgb(44,7,0)');dab(x,y+j,r,2,'rgb(92,84,39)')}
 dab(x,y+l,w*.63,w*1.17,'rgb(206,169,130)')}
 for(let i=0;i<290;i++){let a=rnd()*6.284,r=70+rnd()**2*131,k=.45+rnd()**5*3.8;dab(192+r*Math.sin(a),295+r*.95*Math.cos(a),k,k*(1+rnd()),'rgb(216,153,43)',a)}
 return sheet
}
export const textures={keeperDye:{source:stainMap()}}
export const shader=scenePaint(surfaces,textures,0,{recolor:Object.keys(surfaces),vertex:`
 if(distance(v.at.xz,vec2f(2.55,.19))<.68 && v.at.y>.35){let l=max(0.,3.66-v.at.y);c.at.x+=.018*l*sin(camera.time*1.95);c.at.z+=.009*l*cos(camera.time*1.95);}
`,fragment:`
 let p=c.local;let d=p.x-2.55;let n=bellNoise(p.xy*27.+p.z*15.);let q=bellNoise(p.xy*vec2f(94.,7.));
 if(abs(d)<.49&&p.y<2.86&&abs(p.z-.19)<.56){
 let grain=bellNoise(p.xy*471.+p.z*97.);
 let warp=vec2f(n-.5,q-.5)*.021+vec2f(grain-.5)*.006;
 let dye=keeperDye((vec2f(d+.32,2.68-p.y)+warp)/vec2f(.64,.96)).rgb*smoothstep(.19,.272,p.z)*(1.-smoothstep(2.373,2.449,p.y));
 let dry=smoothstep(.018,.59,dye.r);let dark=smoothstep(.035,.81,dye.g);
 let shade=1.-.73*exp(-pow(abs(p.y-2.35)*14.,2.)-pow(abs(d+.065)*7.,2.))-.42*exp(-pow(abs(p.y-1.83)*32.,2.));
 let occlusion=1.-.48*exp(-pow(abs(abs(d)-.192)*34.,2.))*smoothstep(1.66,1.88,p.y)*(1.-smoothstep(2.23,2.34,p.y));
 let linen=s.color*(.57+.42*n+.20*q);
 let rust=mix(linen,linen*vec3f(.73,.191,.08),dry);
 let pool=mix(vec3f(.085,.004,.002),vec3f(.018,.0008,.001),dye.b)*(.46+.63*grain+.41*n);
 s.color=mix(rust,pool,dark)*shade*occlusion;s.roughness=mix(.89,.49,dye.b);s.metalness=.000137;}
 else{s.color*=.68+.4*n;}
`})
export function mesh(m){build(m,g=>{
 let seed=38;const r=()=> (seed=seed*16807%2147483647)/2147483647, {sin,cos}=Math
 g.surface('oakrot',1.54).roughness(.71).color('#615141')
 function limb(p,w,n=9){g.tube(p,w,n)}
 limb([[0,-.4,0],[0,.32,0],[-.1,1.46,.1],[.1,2.48,0],[-.28,3.5,-.12],[-.51,4.55,.1],[-.23,5.68,-.25],[-.57,6.27,-.25],[-.48,7,-.28]],[1.4,1,.76,.72,.59,.45,.36,.25,.05],19)
 for(let j=0;j<19;j++){let a=j*2.4,x=cos(a),z=sin(a),l=1.7+r()*1.7;limb([[l*x,-.18,l*z],[1.55*x,.12,1.56*z],[x,.36,z],[.77*x,.91,.75*z],[.61*x-.09,1.8,.65*z],[.62*x+.09,2.52,.62*z],[.43*x-.26,3.48,.44*z]],[.038,.17,.285,.22,.146,.12,.038],7)}
 function branch(p,a,h,len,w,k){let path=[p],x=p[0],y=p[1],z=p[2];for(let i=1;i<=4;i++){x+=len*.25*(cos(a)+r()*.45-.22);z+=len*.25*(sin(a)+r()*.44-.22);y+=len*.25*(h+r()*.55-.2);path.push([x,y,z]);a+=r()*.56-.28}
 limb(path,[w,w*.86,w*.62,w*.39,k?w*.26:.003],k?7:4)
 if(k){branch(path[4],a+r()-.5,h*.75+.27,len*.69,w*.45,k-1);branch(path[2],a+(r()<.5?-1:1)*(.56+r()),r()*1.7-.38,len*.59,w*.4,k-1);if(k>1)branch(path[3],a+.92,r()*1.4-.23,len*.52,w*.36,k-1)}}
 for(let j=0;j<10;j++)branch([-.36,3.32+j*.29,-.1],j*2.4+3.2,.28+r()*.78,1.77+r()*1.52,.33-r()*.13,3)
 limb([[-.23,2.5,0],[.7,3.24,.04],[1.55,3.36,.16],[2.55,3.76,.19],[3.36,3.65,.26],[4.05,4.13,.13]],[.49,.365,.274,.213,.166,.11],13)
 branch([3.29,3.65,.25],.2,.22,1.92,.15,3);branch([1.35,3.35,.16],-.86,1.6,1.36,.19,3)
 g.save().translate(2.55,0,.19);g.surface('deathlinen',.31).color('#906740');for(let i=-2;i<=2;i++)g.torus([i*.033,3.76+i*.009,0],[1,-.27,0],.217,.018,18)
 limb([[0,3.69,0],[0,2.74,0],[.03,2.47,0]],[.023,.019,.023]);
 const shirt='#78664f', boot='#32241e', leather='#482f20',flesh='#947666'
 function orb(x,y,z,a,b,c,col){g.color(col).sphere([x,y,z],[a,b,c],16)}
 function cut(col,rows,wr=.006){g.color(col).parametric((u,v)=>{let a=u*6.283185,f=v*(rows.length-1),i=Math.min(rows.length-2,Math.floor(f)),[y,x,z,w,h]=rows[i].map((val,j)=>val+(rows[i+1][j]-val)*(f-i)),d=wr*(sin(a*11+y*5)+.52*sin(a*19-y*7)+.7*sin(y*68+a*3));return [x+(w+d)*sin(a),y+wr*sin(a*4+y*7)+.15*(x+w*sin(a))*Math.exp(-((y-2.32)**2)*38),z+(h+d)*cos(a),u*3,v*2]},48,rows.length*4)}
 g.surface('deathlinen',.6).roughness(.83)
 for(let s of [-1,1]){
 let x=.104*s,b=.91+.072*s,k=.093+.086*s
 cut('#423c34',[[b,x,-.022,.069,.075],[b+.12,x,-.018,.078,.08],[b+.14,x,-.009,.065,.072],[1.23,x,k*.66,.082,.093],[1.33,x*1.18,k,.074,.08],[1.39,x*1.16,k,.083,.09],[1.42,x,k,.079,.083],[1.61,x,.025,.094,.112],[1.79,x*.68,0,.09,.093],[1.89,x*.61,0,.076,.075]])
 g.save().translate(x,b,-.022).rotate(.68,s*.32,-s*.12).surface('gaiter',.4).roughness(.53)
 cut(boot,[[-.073,0,0,.066,.077],[.018,0,0,.065,.068],[.06,0,0,.072,.081],[.14,0,0,.079,.089],[.154,0,0,.082,.091]],.002)
 orb(0,-.05,.055,.071,.072,.145,boot);orb(0,-.065,.136,.073,.048,.071,'#403129');orb(0,-.108,.061,.077,.02,.156,'#151310');orb(0,-.12,-.029,.066,.023,.057,'#14120e')
 for(let j=0;j<6;j++)g.color('#6e5841').cylinder([-.034,j*.019,.084],[.034,j*.019+.017,.081],.003,.003,6)
 g.restore()
 let a=s*.239-.027,h=1.746+s*.051
 cut(shirt,[[h,a,.114,.053,.056],[h+.057,a,.106,.057,.061],[h+.065,a,.097,.068,.069],[h+.145,a,.067,.07,.068],[2.01,a,.028,.065,.073],[2.08,a,.01,.077,.085],[2.12,a,.013,.068,.078],[2.29+s*.034,a*.9,.045,.086,.097],[2.35+s*.03,a*.76,.064,.073,.083],[2.39+s*.024,a*.64,.068,.01,.015]],.004)
 g.save().surface(null).roughness(.73).translate(a,h,.118).rotate(-.21,s*.56,s*-.12)
 orb(0,-.038,0,.037,.079,.026,flesh)
 for(let j=0;j<4;j++){let l=.158-.008*Math.abs(j-1),u=(j-1.5)*.018;g.color(flesh).tube([[u,-.075,0],[u*1.12,-.117,.007],[u*1.03,-l,.022],[u*.96,-l-.009,.032]],[.011,.009,.008,.004],8)}
 g.tube([[-s*.02,-.018,.01],[-s*.046,-.061,.023],[-s*.043,-.088,.044]],[.018,.013,.009],8);g.restore()
 }
 cut(shirt,[[1.693,0,.013,.218,.149],[1.72,0,.014,.219,.151],[1.87,0,0,.17,.122],[1.96,-.008,.005,.183,.13],[1.99,-.009,.006,.176,.127],[2.19,-.015,.025,.211,.142],[2.31,-.023,.053,.226,.131],[2.36,-.023,.061,.195,.122],[2.406,-.023,.061,.082,.093]],.009)
 
 g.save().translate(.096,2.205,.157).rotate(-.12,.43,-.055).surface('deathlinen',.31)
 g.color('#645540').extrude([[-.05,.061],[.05,.061],[.049,-.042],[.003,-.067],[-.05,-.042]],.012,.002)
 g.color('#867258').box([-.051,.043,.011],[.051,.06,.019],.002)
 g.color('#af976e');for(let side of [-1,1])for(let j=0;j<10;j++){let y=-.041+.01*j;g.cylinder([side*.044,y,.013],[side*.044+.001,y+.006,.013],.0012,.0012,5)}
 for(let j=0;j<5;j++)g.cylinder([-.03+.006*j,-.023,.014],[-.024+.006*j,-.007,.014],.0016,.0015,6)
 g.restore()
 
 g.surface('deathlinen',.44)
 for(let sign of [-1,1]){
 let points=[[-.019,2.261,.18],[sign*.131-.02,2.329+.021*sign,.162],[sign*.10-.02,2.41,.12],[sign*.054-.022,2.37,.195]]
 g.color('#77664e').quad(...points);g.color('#a38e6e').tube(points,.003,6,true)
 }
 g.color('#705e49').tube([[.003,1.91,.141],[.008,2.01,.14],[-.006,2.155,.17],[-.014,2.281,.188]],.009,8)
 for(let i=0;i<3;i++)g.color('#6a5945').tube([[-.142,1.953+i*.042,.085],[-.063,1.936+i*.037,.132],[.02,1.928+i*.034,.139],[.127,1.951+i*.039,.097]],[.003,.011,.009,.001],7)
 g.surface('gaiter',.24);cut(leather,[[1.852,0,0,.188,.141],[1.91,0,0,.191,.144]],.001)
 g.color('#97794a').tube([[-.042,1.86,.147],[.032,1.86,.147],[.032,1.9,.147],[-.042,1.9,.147]],.006,8,true)
 for(let i=0;i<5;i++)orb(.018,1.97+i*.076,.153+i*.01,.011,.011,.008,'#392b1d')
 g.surface('deathlinen',.42);cut('#504234',[[2.334,-.022,.067,.132,.12],[2.412,-.02,.05,.114,.11],[2.445,-.01,.03,.084,.082],[2.52,-.023,.05,.075,.067]])
 g.save().translate(-.078,2.48,.155).rotate(.85,-.37,.47)
 cut('#99856c',[[-.172,0,0,.11,.105],[-.132,.005,.025,.096,.121],[-.075,0,.023,.101,.126],[.014,0,.004,.109,.136],[.082,0,0,.104,.112],[.123,0,-.016,.079,.076],[.144,0,-.017,.031,.043],[.151,0,-.018,0,0]],.003)
 g.color('#594933').tube([[0,-.14,.148],[0,-.055,.149],[0,.04,.135],[0,.107,.085],[0,.148,.003],[0,.11,-.094]],.0035,7);g.restore()
 g.color('#68503a').tube([[0,2.57,0],[.026,2.459,.002],[.062,2.433,.063],[-.01,2.414,.141],[-.109,2.45,.052],[-.076,2.47,-.016],[0,2.48,0]],.016,10)
 g.restore()
})}

;$run.rule=2;$module("gibbet.js",$m,{"game":true});
