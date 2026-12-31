import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./whirligig.js";$run.rule=3;
import {build,material} from "./mesh/mesh.js"
import {rnd,beam} from "./stuff.js"
export {attributes} from "./mesh/mesh.js"
export const schema='u8', bounds=39,pointerEvents='none'
const {sin,cos,PI}=Math,D=PI/8,blue='#226064',red='#a43528',ivory='#ffe1ac',gold='#efb952',iron='#392e2b'
export const surfaces={wigWood:'cdn/texture-oak.png.pbr.json',wigMetal:'cdn/texture-iron.png.pbr.json',wigDuck:'cdn/texture-canvas.png.pbr.json'}
function angel(){let c=new OffscreenCanvas(768,320),p=c.getContext('2d');p.translate(384,160)
 function oval(x,y,a,b,col,r=0){p.beginPath();p.ellipse(x,y,a,b,r,0,PI*2);p.fillStyle=col;p.fill();p.strokeStyle='#552821';p.lineWidth=3;p.stroke()}
 p.fillStyle='#193e44';p.fillRect(-384,-160,768,320);oval(0,0,369,149,gold);oval(0,0,358,141,'#792432');oval(0,0,331,130,'#33575b')
 for(let i=0;i<48;i++){p.rotate(PI/24);oval(76,0,54,2,'#f4c77e')}
 for(let s of [-1,1]){p.save();p.scale(s,1);for(let i=0;i<10;i++)oval(158-i*5,-30+i*11,155-10*i,15,ivory,-.43+i*.066);for(let i=0;i<7;i++)oval(92,-32+i*14,55,14,gold,-.45+i*.12);p.restore()}
 oval(0,-14,98,100,gold);for(let i=0;i<15;i++)oval(66*cos(i*.42),72*sin(i*.42)-5,31,29,'#602f23');oval(0,9,59,72,'#f2bb87');for(let s of [-1,1]){oval(25*s,3,18,13,'#261818',s*.21);oval(23*s,3,4,4,ivory);oval(29*s,32,11,7,'#ce6853')};oval(0,45,14,20,'#3c1712');for(let i=0;i<9500;i++){p.fillStyle=i%2?'#27100760':'#e1b36544';p.fillRect(rnd(i)*768-384,rnd(i+42)*320-160,rnd(i*8)*5,i%27?4:83)}return c}
export const textures={wingBill:{source:angel(),surface:'wigWood',meters:1.5}}
export const shader=material(surfaces,textures,0,{recolor:Object.keys(surfaces),wear:.32,vertex:`
let t=camera.time;let mode=whirligig(k);let a=t*.34906585+.024*sin(t*2.094395);let r=mat2x2f(cos(a),-sin(a),sin(a),cos(a));
if(mode>0.){var p=c.local;let crank=round(v.color.a*16.);c.color.a=1.;
if(crank<15.){p.y+=.46*sin(t*3.14159265+crank*1.570796);}
let v2=r*p.xz;let n2=r*c.normal.xz;c.at=toWorld(vec3f(v2.x,p.y,v2.y),k);c.normal=vec3f(n2.x,c.normal.y,n2.y);}
`,fragment:`
let q=vec2f(c.local.x+c.local.z*.86,c.local.y+c.local.z*.59-c.local.x*.21);
let mud=bellNoise(q*vec2f(5.,1.4))*.5+bellNoise(q*27.)*.35+bellNoise(q*93.)*.22;
let flake=smoothstep(.57,.72,mud);s.color=mix(s.color,vec3f(.075,.023,.011),flake*.91)*(.6+.36*smoothstep(.1,1.,c.local.y));
s.roughness+=flake*.32;
if(s.emissive.r>1.){let fuse=floor(q.x*1.4);let loose=sin(camera.time*7.+fuse)+cos(camera.time*12.3+fuse*.74);s.emissive*=select(.024,.96,loose> -1.53);}
else{s.emissive+=s.color*vec3f(.25,.14,.079)*(.53+.47*smoothstep(.5,6.,c.local.y));}
`})
export function mesh(m,lod,o){build(m,g=>{
 const paint=(c,k=0)=>{g.texture(null);g.surface(['wigWood','wigMetal','wigDuck'][k],1.75);g.metalness(k===1?.51:.03);g.roughness(k===2?.88:.33);g.color(c);g.emissive(null)}
 const rod=(u,v,r)=>beam(g,u,v,r,r,0),orb=(p,r,n=8)=>g.sphere(p,r,n)
 function lamp(x,y,z,r=.109,c='#ffb355'){g.texture(null);g.surface(null);g.color(ivory);g.emissive(c,11);let a=[x-r,y,z],b=[x+r,y,z],v=[[x,y-r,z],[x,y,z+r],[x,y+r,z],[x,y,z-r]];for(let i=0;i<4;i++){g.tri(a,v[i],v[(i+1)%4]);g.tri(b,v[i],v[(i+1)%4])}}
 const band=(r,y,h,c,k=1)=>{paint(c,k);g.lathe([[r,y],[r,y+h]],64)}
 if(!o.whirligig){band(15.56,-.13,.54,iron);band(15.59,.28,.1,blue);return}
 if(o.whirligig===1){paint('#886145');g.lathe([[15.38,.43],[15.38,1],[0,1]],64);band(15.42,.48,.37,red,0);band(15.45,.89,.086,gold);band(15.43,.43,.056,gold);band(5.38,.99,5.74,blue,0);paint(iron);g.lathe([[5.37,6.7],[1.21,7],[1.21,11.9],[3.25,11.9]],24);band(5.48,1,.46,red);band(5.51,1.4,.14,gold);band(5.51,5.95,.14,gold);band(15.2,6.11,1.36,red,0);band(15.27,6.09,.14,gold);band(15.27,7.42,.14,gold)
 paint(blue,1);g.lathe([[3.25,11.6],[3.25,12.7],[3.58,12.9],[2,13.66],[.42,15.2],[0,15.2]],32);band(3.31,12.55,.17,gold);paint(gold,1);orb([0,15.17,0],.54,14);rod([0,15,0],[0,17.9,0],.11);lamp(0,17.95,0,.23);paint(red,2);for(let j=0;j<15;j++){let P=(x,b)=>[x*.3,17.66-.06*x-b*(1.23-.07*x+rnd(x)*.43),.35*sin(x*.84)];g.quad(P(j,0),P(j,1),P(j+1,1),P(j+1,0))}
 }
 for(let i=0;i<16;i++){
 g.save();g.rotate(0,D*i,0);let R=j=>rnd(i*92+j)
 if(o.whirligig===1){
 
 let P=(j,h)=>{let a=(j/8-.5)*D,r=15.2-h*3;return [sin(a)*r,7.55+h*.81+h*h*.07-.43*sin(j*PI/8)*sin(h*PI/4)-.12*R(j+h),cos(a)*r]}
 for(let j=0;j<8;j++){paint(i%2?ivory:red,2);for(let h=0;h<4;h++)if(R(j*7+h)>.046)g.quad(P(j,h),P(j+1,h),P(j+1,h+1),P(j,h+1))}
 paint(iron,1);rod([0,6.44,4.5],[0,6.44,15.3],.29);rod([0,3.96,5.2],[0,6.41,9],.21);paint(gold,1);rod(P(0,0),P(0,4),.085)
 
 for(let j=0;j<36;j++){let V=(j,b)=>{let a=(j/36-.5)*D,r=15.22+b*.23;return [sin(a)*r,6.13-b*(.21+.44*Math.abs(sin(j*PI/12))+R(j)*.19+(R(j+120)>.87?R(j)*1.65:0)),cos(a)*r]};paint(j%12<6?red:ivory,2);if(R(72+j)>.13)g.quad(V(j,0),V(j+1,0),V(j+1,1),V(j,1))}
 paint(blue);g.box([-2.87,6.34,15.05],[2.87,7.35,15.26]);paint(gold,1);orb([0,6.86,15.34],[2.01,1.08,.18],18);paint(ivory);g.texture('wingBill');g.quad([-1.76,6.13,15.54,0,1],[1.76,6.13,15.54,1,1],[1.76,7.59,15.54,1,0],[-1.76,7.59,15.54,0,0]);
 for(let j=0;j<18;j++){let a=j*PI/9;if(R(j+49)>.13&&i!==9)lamp(1.94*cos(a),6.85+1.01*sin(a),15.58,.106);if(R(j+26)>.29){let t=(j/18-.5)*D;lamp(15.48*sin(t),.682,15.48*cos(t),.076)}}
 for(let s of [-1,1]){paint(gold,1);let chain=[];for(let j=0;j<10;j++)chain.push([s*(1.83+.113*j),6.79+.49*sin(.57*j),15.36]);g.tube(chain,.066,5);lamp(2.83*s,6.79,15.36,.149)}
 
 paint(gold,1);orb([0,3.67,5.4],[.99,2.15,.26],12);g.surface(null);g.color('#b5ccc7');g.roughness(.073);g.metalness(.91);orb([0,3.67,5.49],[.887,1.99,.21],12)
 paint(red);g.cylinder([1,1,5.38],[1,6.38,5.38],.145,.145,8);paint(gold,1);for(let y of [1.7,5.53])g.cylinder([1,y,5.38],[1,y+.32,5.38],.203,.203,8)
 for(let j=0;j<10;j++)if(R(j+25)>.15)lamp(0,6.27,6+j*.91,.097);for(let j=0;j<5;j++)if(R(j)>.24)lamp(1,1.99+j*.76,5.53,.09)
 for(let j=0;j<7;j++)if(R(j+11)>.23)lamp(3.27*sin(j*D/7),12.24,3.27*cos(j*D/7),.117)
 for(let j=0;j<10;j++)if(R(j+61)>.2){let h=j*.4;let p=P(0,h);lamp(p[0],p[1]+.16,p[2],.107,'#ff6925')}
 }else{
 const outer=o.whirligig===2,goat=i%3===0,z=outer?13.35:9.47
 g.translate(0,0,z);paint(gold,1);g.cylinder([0,.99,0],[0,6.4,0],.073,.073,9);paint(blue,1);for(let y of [1,5.83])g.cylinder([0,y,0],[0,y+.45,0],.173,.104,9)
 if(i!==(outer?7:3)){
 g.opacity((1+(i+(outer?0:2))%4)/16);g.translate(0,2.998,0);if(!outer)g.scale(.82,.82,.82)
 const coat=[ivory,'#524844','#ca7844',ivory,blue][i%5];paint(coat);orb([0,0,0],[1.09,.474,.394],10);orb([-.71,.038,0],[.493,.495,.418]);g.tube([[.52,-.08,0],[.86,.27,0],[1.02,.86,0],[1.22,1.1,0]],[.48,.41,.29,.26],8);g.tube([[1.08,1.11,0],[1.45,.99,0],[1.766,.7,0]],[.255,.263,.164],8);orb([1.74,.687,0],[.21,.195,.193]);paint(iron);g.tube([[-.89,.2,0],[-1.34,.22,0],[-1.57,-.1,0],[-1.92,-.41,0],[-2.03,-.24,0]],[.12,.235,.197,.113,.014],6)
 for(let j=0;j<6;j++){paint(j%2?red:iron);let x=.465+j*.099,y=.23+j*.17;g.cylinder([x,y,0],[x-.39,y+.262,0],.175,.012,6)}
 for(let s of [-1,1]){
 let Z=s*.212;paint(coat);g.cylinder([1.14,1.2,Z*.56],[1.01,1.605,Z],.128,.018,6);if(goat){paint(gold,1);g.tube([[1.33,1.22,Z],[1.34,1.6,Z*1.6],[1.08,1.8,Z*1.75],[.8,1.67,Z*1.83],[.86,1.48,Z*1.8]],[.134,.11,.088,.044,.01],6)}
 paint(iron);orb([1.42,1.03,Z],[.127,.135,.072],6);lamp(1.46,1.025,s*.288,.069,'#ff2d0b');paint(red);rod([1.19,1.26,Z],[1.365,.68,Z],.073);rod([1.562,.623,Z],[1.77,.91,Z],.077);paint(gold,1);orb([1.56,.63,Z],.086,5);
 for(let f of [-1,1]){let p=f>0?[[.66,.01,Z],[1.27,-.31,Z],[1.52+s*.35,-.71+s*.24,Z],[1.55+s*.43,-.89+s*.24,Z]]:[[-.66,.02,Z],[-.85,-.44,Z],[-1.28+s*.22,-.73,Z],[-1.52+s*.38,-1.15,Z]];paint(coat);g.tube(p,[.255,.167,.09,.113],6);paint(iron,1);g.cylinder(p[3],[p[3][0]+.032,p[3][1]-.19,Z],.12,.154,6);paint(gold,1);orb(p[2],.113,5)}
 paint(red);g.tri([-.71,.17,s*.435],[.37,.22,s*.435],[-.206,-.572,s*.432]);paint(gold,1);rod([-.71,.17,s*.438],[-.206,-.572,s*.438],.054);rod([.37,.22,s*.438],[-.206,-.572,s*.438],.054);orb([-.19,-.053,s*.446],.105,6)
 }
 paint(red);orb([-.19,.39,0],[.56,.153,.455]);paint(iron);orb([-.19,.497,0],[.474,.13,.393]);g.opacity(1)
 }}g.restore()
 }
})}

;$run.rule=2;$module("whirligig.js",$m,{"game":true});
