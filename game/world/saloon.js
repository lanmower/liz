import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./saloon.js";$run.rule=3;import {build,material} from "./mesh/mesh.js"
export {attributes} from "./mesh/mesh.js"
export const schema='bool',local=true,bounds=6
export const surfaces={oldHide:'cdn/texture-leather.png.pbr.json',veneer:'cdn/texture-walnut.png.pbr.json'}
const pageArt=new OffscreenCanvas(512,512),ctx=pageArt.getContext('2d');ctx.translate(256,256);ctx.fillStyle='#0a0909';ctx.fillRect(-256,-256,512,512);ctx.textAlign='center';ctx.font='31px Georgia';ctx.fillStyle='#ffae55';ctx.fillText('M P H',0,108);ctx.rotate(-2.25);for(let i=0;i<=60;i++){ctx.fillRect(-2,-226,5,i%5?13:32);if(!(i%5))ctx.fillText(i*2,0,-150);ctx.rotate(.075)}ctx.rotate(-4.575);ctx.fillStyle='#fd5030';ctx.fillRect(-5,-190,10,220)
export const textures={rearView:{source:'cdn/value.fb9a5f44197137981cd8a64cfbeb5d01fd2f62e74aab03932959cd472dfc2d6b.png'},speedFace:{source:pageArt}}
export const shader=material(surfaces,textures,0,{vertex:`if(c.local.z< -1.18){let dent=smoothstep(28.98,29.19,roadFilm[0].y);c.at.y+=dent*.19*(.8+.2*sin(c.local.x*29.));}`,recolor:['oldHide','veneer'],fragment:`let viewDir=normalize(camera.at-c.at);let polish=pow(1.-abs(dot(viewDir,s.normal)),4.);
 let lightstrip=pow(max(0.,dot(reflect(-viewDir,s.normal),normalize(vec3f(.27,.84,-.42)))),14.);
 let visor=reflect(-viewDir,s.normal);
 let brushed=s.metalness;
 let broad=smoothstep(.45,.83,abs(visor.y))*(1.-smoothstep(.89,1.,abs(visor.y)));
 let worn=smoothstep(.08,.3,c.local.y)*max(0.,s.normal.y);
 let mottling=bellNoise(c.local.xz*92.+c.local.y*37.);
 s.roughness=max(.21,s.roughness+.11*worn*mottling);
 let gloss=1.-s.roughness;
 s.emissive+=vec3f(.16,.225,.32)*(.09*polish+lightstrip*(.052+.5*brushed)+broad*(.06*gloss+.47*brushed));
 s.color=mix(s.color,vec3f(.115,.095,.079),.12*mottling*worn*(1.-brushed));
 let seatD=length((c.local-vec3f(.38,.19,.135))*vec3f(3.2,2.5,5.));
 let contact=smoothstep(.22,1.28,seatD);
 let recess=smoothstep(.21,.36,c.local.y);
 let kneeShadow=smoothstep(.37,1.04,length((c.local-vec3f(.39,-.161,-.12))*vec3f(3.1,13.,3.5)));
 s.emissive*=(.48+.52*contact)*(.43+.57*kneeShadow);
 s.color*=mix(.52,1.,contact)*(.87+.13*recess);
 let marker=vec2f(abs(c.local.x)-.67,c.local.y+.04);
 let lens=(1.-smoothstep(.78,1.,length(marker*vec2f(6.4,18.))))*smoothstep(1.42,1.53,abs(c.local.z));
 s.emissive+=vec3f(3.6,.036,.008)*lens*relayGlow();let glow=exp(-5.*distance(c.local,vec3f(-.24,.16,-.55)));s.emissive+=s.color*(vec3f(.061,.088,.131)+vec3f(.77,.28,.067)*glow)*(.34+.58*abs(s.normal.y)+.29*abs(s.normal.x));if(c.local.z<-.606 && c.local.z>-.619 && c.local.y>.15 && c.local.x<-.12){s.emissive+=s.color*select(.27,.75,s.metalness<.2 && c.local.x> -.62);}`.replaceAll('<-','< -')})
export function mesh(m){build(m,g=>{
 const paint=(c,s=null)=>g.surface(s,s==='oldHide'?.31:.61).color(c).roughness(.39).metalness(0).emissive('#000',0),hide=()=>paint('#392827','oldHide'),black=()=>paint('#141419','oldHide'),chrome=()=>paint('#998676').metalness(.88).roughness(.24),wood=()=>paint('#512a14','veneer').roughness(.26),b=(x,y,z,w,h,d,r=.01)=>g.box([x-w/2,y-h/2,z-d/2],[x+w/2,y+h/2,z+d/2],Math.min(r,w*.32,h*.32,d*.32))
 black();b(0,-.51,0,1.8,.12,3);b(0,.73,.54,1.82,.09,2.13,.04);b(0,-.02,1.56,1.8,.87,.16);b(0,.12,-1.46,1.72,.18,.95,.05)
 for(let i of [-1,1]){let x=.89*i;black();b(x,-.1,.24,.09,.78,2.86);b(x,.48,.42,.073,.62,.107);b(x,.47,1.43,.105,.61,.32);g.tube([[x,.24,-1.02],[x,.7,-.48],[x,.7,1.54]],.052,10);chrome();b(x,.285,.29,.104,.014,2.55);wood();b(x*.94,.185,.29,.034,.114,2.51);hide();b(x*.94,.005,.28,.052,.234,2.46,.019);b(x*.889,-.028,-.08,.136,.098,.62,.03);chrome();b(x*.918,.18,-.29,.046,.034,.158);g.tube([[x*.92,.15,.1],[x*.86,.09,.1],[x*.86,.01,-.04]],.024,10)
 for(let j=0;j<2;j++){
 let a=i*.403,z=j*.96;hide();b(a,-.276,z,.65,.19,.692,.074);b(a,.051,z+.273,.64,.744,.163,.079);for(let k=-3;k<=3;k++){b(a+k*.069,.013,z+.19,.067,.52,.047,.019);b(a+k*.069,-.185,z-.095,.067,.054,.455,.02)}for(let k of [-1,1]){hide();b(a+.276*k,.031,z+.235,.11,.646,.198,.05);chrome();b(a+.111*k,.45,z+.27,.018,.17,.019)}hide();g.sphere([a,.522,z+.267],[.217,.109,.081],32);g.color("#251917").tube(Array.from({length:44},(_,q)=>[a+.217*Math.cos(q*6.283185/44),.522+.109*Math.sin(q*6.283185/44),z+.267]),.0035,7,true)} }
 
 for(let side of [-1,1]){
 let thigh=.39+.086*side,knee=thigh+.025*side,z=-.325+.028*side
 paint('#41424a','oldHide');g.roughness(.9)
 g.tube([[thigh,-.084,.125],[thigh,-.064,.026],[thigh,-.036,-.104],[knee,-.016,z+.05],[knee,-.024,z],[knee,-.091,z-.032],[knee,-.18,z-.065],[knee,-.309,z-.1]],[.096,.107,.098,.08,.078,.07,.068,.048],22)
 g.sphere([knee,-.022,z],[.079,.076,.078],20)
 for(let j=0;j<4;j++){let u=j*.019;paint(j%2?'#35373e':'#4a4951');g.tube([[knee-.066,-.014-u,z-.03],[knee-.036,.015-u,z-.067],[knee+.018,.025-u,z-.079],[knee+.06,.003-u,z-.046]],[.001,.005,.006,.001],7)}
 paint('#292223','oldHide');b(knee,-.373,z-.139,.121,.135,.19,.046);b(knee,-.397,z-.216,.133,.09,.163,.04)
 }
 black();b(0,.09,-.839,1.78,.38,.409,.06);b(0,.30,-.818,1.78,.06,.40,.024);b(-.382,.197,-.619,.548,.188,.019);for(let x of [.32,.62]){b(x,.216,-.606,.235,.087,.019);for(let i=0;i<6;i++)b(x,.185+i*.012,-.593,.222,.007,.019)};wood();b(0,.155,-.632,1.722,.21,.036);black();b(0,-.27,-.15,.266,.33,1.17,.05);wood();b(0,-.106,-.24,.249,.029,.54);chrome();g.cylinder([0,-.14,-.29],[0,.062,-.249],.012);hide();g.sphere([0,.066,-.243],.042)
 for(let x of [-.52,-.334,-.195]){let r=x===-.195?.047:.069;chrome();g.torus([x,.198,-.604],[0,0,1],r,.006,40);paint('#fff').texture('speedFace');g.quad([x-r,.198-r,-.607,0,1],[x+r,.198-r,-.607,1,1],[x+r,.198+r,-.607,1,0],[x-r,.198+r,-.607,0,0]);g.texture(null)}
 black();b(.05,.143,-.595,.31,.172,.039);for(let j=0;j<8;j++){chrome();b(-.058+j*.03,.098,-.569,.022,.022,.022);paint('#ee8232').emissive('#fd7e22',1.6);b(-.058+j*.03,.177,-.572,.021,.004,.007)}
 black();g.torus([-.395,.132,-.388],[0,.29,1],.187,.017,60);for(let v of [-1,1])g.tube([[-.39,.13,-.388],[-.395+v*.185,.157,-.396]],.024,12);b(-.395,.13,-.38,.137,.087,.076,.03);chrome();b(-.395,.13,-.34,.046,.017,.008);black();b(0,.581,-.6,.33,.103,.034);b(0,.65,-.626,.024,.111,.026);paint('#ffffff').texture('rearView');g.quad([-.155,.54,-.58,.743,.207],[.155,.54,-.58,.993,.207],[.155,.622,-.58,.993,.088],[-.155,.622,-.58,.743,.088]);g.texture(null)
 
 hide();b(0,.292,-.606,1.69,.014,.021,.006)
 paint('#a17d58');for(let k=-52;k<=52;k++)b(k*.016,.293,-.595,.009,.0018,.002,.0006)
 for(let x of [.32,.62]){black();b(x,.218,-.599,.233,.078,.018);for(let i=-3;i<=3;i++){chrome();b(x,.218+i*.01,-.588,.214,.002,.009)}black();b(x-.036,.216,-.58,.023,.011,.016)}
 for(let i of [-1,1]){let x=.05+i*.123;chrome();g.cylinder([x,.154,-.58],[x,.154,-.549],.023,.023,24);black();g.cylinder([x,.154,-.548],[x,.154,-.546],.019,.019,24);paint('#d1b494');b(x-.006,.163,-.545,.002,.008,.002)}
 paint('#e39252').emissive('#fd7e22',.64);for(let i=-18;i<=18;i++)b(.05+i*.005,.161,-.57,.001,i%3?.006:.012,.003)
 black();for(let i=-7;i<=7;i++)b(.05+i*.011,.265,-.61,.006,.019,.017)
})}

;$run.rule=2;$module("saloon.js",$m,{"game":true});
