import{module as $module,time}from"../../spawn/core/world.mjs";import{run as $run}from"../../spawn/core/run.mjs";import*as $m from"./unkept.js";$run.rule=3;
import {build} from "./mesh/mesh.js"
import {houseCoat,textures} from "./bellart.js"
export {attributes} from "./mesh/mesh.js"
export {surfaces,textures} from "./bellart.js"
export const schema='u8',bounds=[7,4,7]
export const shader=houseCoat(textures,`
 if(p.x<0.){let soilFilm=bellNoise(p.xz*15.+p.y*6.);s.color*=mix(vec3f(.16,.12,.09),vec3f(.68,.73,.76),smoothstep(.08,.72,p.y+.42*soilFilm));s.roughness=.35+soilFilm*.27;}
 if(c.at.x>4.3 && abs(c.at.y-1.025)<.001 && distance(c.at.xz,vec2f(4.83,14.3))<.482){
 let uv=c.at.xz*4.;let drops=fract(camera.time*1.5+bellNoise(floor(uv)*53.));let ring=length(fract(uv)-.5)-drops*.48;
 let edge=1.-abs(normalize(camera.at-c.at).y);
 s.emissive+=vec3f(.063,.102,.139)*(.21+edge*edge+1.3*(1.-drops)*(1.-smoothstep(.0,.023,abs(ring))));s.roughness=.124;
 }
`)
export function step(t,dt=$run.dt){if(t.unkept===2)t.rotation.y=(time.now*.46+.27*Math.sin(time.now*1.48))%6.283185}
export function mesh(m,lod,t){build(m,g=>{
 let seed=451,r=()=> (seed=seed*16807%2147483647)/2147483647,pi=Math.PI
 const iron=()=>g.surface('bi',.54).color('#513a2c').metalness(.58).roughness(.41),wood=()=>g.surface('bo',.78).metalness(0).roughness(.56).color('#926542'),rock=()=>g.surface('bs',.7).color('#877c63').metalness(0).roughness(.67)
 function earth(x,z,w,d,h){rock().color('#312019').sphere([x,.049,z],[w,h,d],11);for(let i=0;i<24;i++){let a=6.28*r(),b=.6+r();g.color(.205+r()*.14,.034,52).sphere([x+w*b*Math.sin(a),.055,z+d*b*Math.cos(a)],.023+r()*.063,6)}}
 function shrub(x,z,h,rose){g.save().translate(x,.045,z).surface(null).metalness(0).roughness(.49)
 for(let j=0;j<6;j++){let a=j*2.4,L=h*(.46+.54*r());g.save().rotate(0,a,-.15-.73*r());g.color('#424521').cylinder([0,0,0],[0,L,0],.012,.004,5)
 for(let i=1;i<=9;i++){let s=i%2?-1:1,Y=L*i/10,A=.072+.103*r();g.color(.27+r()*.18,.065,98+40*r());for(let b of [-1,1])g.quad([0,Y,0],[A*s*.39,Y+.057,b*A*.31],[A*s,Y+.06,0],[A*s*.52,Y+.08,0])}
 if(rose&&j%2===0){g.translate(0,L,0);for(let k=0;k<15;k++){g.rotate(0,2.4,0);let f=k/15,w=.044-.024*f;g.color(.88-.19*f+.05*r(),.043,73).quad([0,0,0],[w,.036,.045],[w*.7,.058+.031*f,.065-.059*f],[-w,.052+.03*f,.044-.04*f])}}
 g.restore()}
 g.restore()}
 if(t.unkept===2){wood();g.torus([0,0,0],[0,1,0],.304,.034,32);for(let i=0;i<10;i++){g.rotate(0,pi/5,0);g.cylinder([0,0,0],[.301,0,0],.021,.013,7)}iron();g.cylinder([0,-.09,0],[0,.09,0],.073,.066,12);g.torus([0,0,0],[0,1,0],.336,.012,36);return}
 if(t.unkept===3){rock();g.lathe([[.399,.014],[.399,.126],[.352,.148],[.32,.219],[.23,.243],[.185,.318],[.132,.577],[.176,.638],[.177,.705],[.268,.751],[.439,.822],[.531,.941],[.557,1.038],[.544,1.078],[.484,1.082],[.456,.998],[.29,.902],[0,.899]],36)
 for(let i=0;i<16;i++){g.rotate(0,pi/8,0);g.color('#726f56').tube([[.18,.316,0],[.135,.565,0],[.171,.633,0]],.024,6);g.tube([[.21,.733,0],[.42,.818,0],[.513,.924,0]],[.018,.039,.016],7)}
 g.color('#34342a').tube([[-.486,1.085,0],[-.54,1.083,.012],[-.56,1.027,.016],[-.53,.965,-.02],[-.484,.883,.02]],.007,5)
 g.surface(null).color('#172629').cylinder([0,1.012,0],[0,1.025,0],.468,.478,40)
 for(let j=0;j<13;j++){let a=r()*6.28;shrub(.79*Math.sin(a),.76*Math.cos(a),.27+.31*r(),false)}
 for(let j=0;j<7;j++)shrub(1.78+.21*r(),-2.9+j*.86,.7+r()*.44,j%3===1);return}
 
 g.save().translate(0,.37,0).rotate(0,0,pi/2)
 for(let side of [-1,1]){wood();g.save().translate(.163*side,0,0).rotate(0,-side*.095,0);g.box([-.037,-.043,-1.55],[.037,.043,.978],.017);g.restore()
 wood().box([.24*side-.03,-.39,-.64],[.24*side+.03,0,-.57],.009)
 for(let i=0;i<3;i++){g.save().translate(side*(.243+i*.043),.159+i*.127,-.114).rotate(0,0,-side*.322);wood().color(i===1?'#785437':'#926945').box([-.021,-.065,-.541],[.021,.063,.541],.005);g.restore()}
 for(let z of [-.551,.319]){iron().tube([[side*.215,.04,z],[side*.375,.49,z]],.023,5);for(let j=0;j<3;j++)g.sphere([side*(.25+.044*j),.144+.128*j,z],.024,8)}}
 for(let z of [-.515,.271]){iron().box([-.234,.004,z-.025],[.234,.032,z+.025],.004);for(let i=-2;i<=2;i++)g.sphere([i*.09,0,z],.016,8)}
 for(let i=-2;i<=2;i++){wood().box([i*.092-.045,.033,-.65],[i*.092+.045,.094,.44],.008)}
 for(let z of [-.65,.414])for(let i=0;i<3;i++){let w=.249+i*.046;wood().box([-w,.097+i*.127,z],[w,.22+i*.127,z+.032],.005)}
 iron().cylinder([-.21,.34,.91],[.21,.34,.91],.027,.027,9);for(let s of [-1,1])g.tube([[s*.093,0,.57],[s*.113,.34,.91],[s*.085,.014,.956]],.024,7);g.restore()
 earth(-.71,0,.58,.62,.226);earth(-1.02,.58,.39,.26,.101)
 for(let j=0;j<6;j++){let z=-2.69+j*.81;earth(-1.69,z,.24,.283,.09);if(j<4)shrub(-1.69,z,.71+.34*r(),true)}
 for(let j=0;j<7;j++)shrub(.31+r()*.27,-1.33+r()*.84,.22+r()*.29,false)
 g.save().translate(-.75,.119,1.14).rotate(0,-.77,0);wood().cylinder([0,0,-.25],[0,0,.023],.037,.026,12);iron().cylinder([0,0,0],[0,0,.127],.026,.013,9);for(let j=-1;j<=1;j++)g.tube([[0,0,.107],[.064*j,0,.14],[.064*j,.015,.27],[.064*j,-.012,.32]],[.013,.012,.009,.003],6);g.restore()
})}

;$run.rule=2;$module("unkept.js",$m,{"step":"each","game":true});
