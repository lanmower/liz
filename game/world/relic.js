import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./relic.js";$run.rule=3;import {build,material} from "./mesh/mesh.js"
export {attributes} from "./mesh/mesh.js"
export const local=true
export const schema='u8'
export const shader=material({}, {},0)
export function mesh(m,l,t){build(m,g=>{
 let i=t.relic
 const brass=()=>g.color('#b48a52').metalness(.76).roughness(.34).emissive('#f8b664',.09)
 const ring=(r,y)=>brass().torus([0,y,0],[0,1,0],r,.006,24)
 if(i===15){
 for(let j=-10;j<=10;j++){let x=.188*j;g.color(j%2?'#3d2920':'#48352a').box([x-.093,0,-.08],[x+.093,3.62,.08],.009)}
 for(let y of [.14,1,2.65,3.4])g.color('#271d18').box([-2,y,-.11],[2,y+.12,.11],.014)
 for(let j of [-1,1]){brass().torus([0,1.25,j*.14],[0,0,1],.112,.019,24);g.sphere([0,1.36,j*.11],.05,10);for(let k of [-1,1])g.tube([[k*.12,1.55,j*.09],[0,1.48,j*.09],[k*.22,1.69,j*.09]],.011,6)}return}
 if(i===9){
 
 const tau=Math.PI*2,bronze=()=>g.color('#674336').metalness(.56).roughness(.46).emissive('#e27736',.045)
 const bead=(r,y,w)=>brass().torus([0,y,0],[0,1,0],r,w,40)
 bronze().lathe([[0,0],[.33,0],[.367,.02],[.367,.045],[.337,.062],[.334,.084],[.264,.11],[.217,.15],[.17,.197],[.158,.239],[.117,.29],[.10,.584],[.132,.627],[.173,.648],[.184,.687],[.153,.726],[.18,.782],[.235,.832],[.259,.864],[.254,.895],[0,.895]],40)
 for(let [y,d] of [[.051,.349],[.092,.308],[.21,.169],[.25,.148],[.623,.135],[.672,.182],[.746,.164],[.875,.257]])bead(d,y,.009)
 for(let j=0;j<14;j++){
 g.save().rotate(0,tau*j/14,0)
 brass().cylinder([0,.259,.133],[0,.625,.112],.013,.009,7)
 g.color('#a0703e').sphere([0,.132,.238],[.039,.021,.085],10)
 g.restore()}
 
 bronze().lathe([[.124,.89],[.184,.914],[.237,.955],[.264,1.005],[.275,1.089],[.253,1.089],[.233,1.018],[.18,.969],[0,.952]],48)
 for(let [r,y,w] of [[.271,1.09,.013],[.266,1.022,.007],[.234,.958,.009]])bead(r,y,w)
 for(let j=0;j<36;j++){
 g.save().rotate(0,tau*j/36,0).translate(0,1.055,.269).rotate(.13,0,0)
 brass().color(j%3?'#9e733b':'#855832').sphere([0,0,0],[.018,.026,.007],8);g.restore()}
 
 g.color('#ad4724').emissive('#ff6315',2.1).metalness(0).lathe([[0,.987],[.225,.987],[.235,1.022],[0,1.022]],32)
 for(let j=0;j<56;j++){
 let a=j*2.4,r=.026*Math.sqrt(j),h=1.048-r*.136+.012*Math.sin(j*19)
 g.save().translate(Math.sin(a)*r,h,Math.cos(a)*r).rotate(j*.7,a,j)
 g.color(j%4?'#502a24':'#87736a').roughness(.94).emissive('#ff6519',j%5===2?1.64:.055+.23*(1+Math.cos(j*3))).sphere([0,0,0],[.033,.025,.041],6);g.restore()}
 for(let j=0;j<7;j++){
 g.save().rotate(0,tau*j/7,0)
 bronze().tube([[0,.73,.14],[0,.749,.202],[0,.812,.316],[0,.861,.367],[0,.909,.367]], [.018,.023,.016,.012,.022],9)
 brass().tube([[0,.809,.314],[0,.765,.323],[0,.739,.364],[0,.76,.386],[0,.779,.37]],.007,7)
 g.translate(0,.91,.367)
 brass().lathe([[0,-.022],[.031,-.015],[.06,.005],[.063,.018],[.058,.017],[.035,.006],[0,.006]],20)
 bead(.061,.017,.004)
 let H=.092+.097*Math.sin(j*4+.7)**2
 const wax=()=>g.color('#edd5a5').metalness(0).roughness(.65).emissive('#ffad50',.24)
 wax().lathe([[0,.006],[.034,.006],[.031,H-.017],[.029,H],[.024,H+.003],[.017,H-.006],[0,H-.008]],18)
 for(let k=0;k<6;k++){
 let a=k*1.04+j,x=.029*Math.sin(a),z=.029*Math.cos(a),b=H*(.24+.64*Math.sin(k*11+j)**2)
 wax().tube([[x,H,z],[x*.98,H-.012,z*.99],[x*1.07,b,z*1.07]],[.004,.006,.003],6).sphere([x*1.07,b,z*1.07],[.004,.008,.004],6)}
 g.color('#2b1a11').emissive(null).cylinder([0,H-.01,0],[0,H+.014,0],.002,.001,5)
 g.color('#ffdd9e').emissive('#ffb23a',5).tube([[0,H+.005,0],[0,H+.023,0],[.003,H+.04,0],[.012*Math.cos(j),H+.064,0]],[.003,.012,.008,.0005],9)
 g.restore()}
 return}
 g.color('#392c27').roughness(.86).box([-.19,0,-.175],[.19,.055,.175],.012);g.color('#a18b68').box([-.17,.01,-.176],[.17,.045,.173]);
 if(i===14){g.color('#682526').box([-.2,.05,-.18],[.2,.067,.18],.008);brass().box([-.16,.067,-.12],[.16,.07,.12]);g.color('#471d19').box([-.154,.07,-.11],[.154,.072,.11]);ring(.066,.075);return}
 if(i<2){brass().torus([0,.32,0],[0,0,1],.068,.014,24);g.cylinder([0,.06,0],[0,.26,0],.013,.016,12);for(let y of [.09,.13,.24])g.box([0,y,-.01],[.054,y+.02,.01],.005);g.color(i?'#bbc5ca':'#ffd595').sphere([0,.32,0],.023,10)}
 else if(i<6||i>9){brass().lathe([[.138,.06],[.139,.078],[.108,.1],[.084,.195],[.065,.226],[.022,.246],[.019,.29],[0,.29]],24);ring(.107,.11);ring(.09,.18);g.torus([0,.31,0],[0,0,1],.04,.009,16);g.color('#541522').emissive('#a11919',.45).lathe([[.1,.13],[.094,.16]],24)}
 else{g.color('#a5babb').roughness(.24).emissive('#a7e6ff',.26).lathe([[.057,.055],[.068,.07],[.068,.19],[.03,.224],[.03,.26],[0,.26]],12);brass().cylinder([0,.244,0],[0,.29,0],.035,.032,12);ring(.07,.105)}
})}

;$run.rule=2;$module("relic.js",$m,{"game":true});
