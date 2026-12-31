import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./belldetails.js";$run.rule=3;import {material as scenePaint} from "./relief.js"
import {build,material} from "./stoneBudget.js"
import {kitOf,wood,lead,gold,edge,trim,cream} from "./bellart.js"
export {attributes} from "./mesh/mesh.js"
export const schema='bool'
export const surfaces={bw:'cdn/texture-walnut.png.pbr.json',bp:'cdn/texture-stone.png.pbr.json',bc:'cdn/texture-leather.png.pbr.json',bi:'cdn/texture-brass.png.pbr.json'}
export const textures={leafwork:{source:'cdn/value.bc18917fe298af4e4985dd3e4948a4a90dd0b0d61315487c117097bbbfbf855e.png',bumpScale:.007},ceilingRose:{source:'cdn/value.2b6f0fa430cc9773f2a88c0b71807df9d22af6d12c3827d50beb19efa03a8cbe.png',bumpScale:.014},elizabethNews:{source:'cdn/value.0060dcad7ff4ba4b1de631569c6a02643bc07ede74e32ab0d0eaa901727d5169.png'}}
export const shader=scenePaint(surfaces,textures,0,{recolor:Object.keys(surfaces),fragment:`
 let q=c.at.xz+c.at.y*vec2f(1.,.75);let patch=bellNoise(q*2.65)*.57+bellNoise(q*34.8)*.27+bellNoise(q*91.)*.16;
 let tarnish=smoothstep(.38,.74,patch);s.color*=1.12-.47*tarnish;s.roughness=clamp(s.roughness+.21*tarnish,.23,1.);
 if(c.at.y>7.9&&abs(c.normal.y)>.85){s.color*=.59+.41*smoothstep(.09,.42,abs(fract((c.at.z-40.)*.5)-.5));}
 `})
export function mesh(m){build(m,g=>{
 const {B,L,R,S,frame,line,r}=kitOf(g),sides=[-1,1],pi=Math.PI,dark='#31231e',tan='#7f5741',bronze='#926b3c'
 function brass(){S('bi',.47,.31,.69)}
 function carved(x,y,z,w,h,rich){let u=rich?.504:.007;S('bw',1.69,.45);B(x,y,z,w+.035,h+.033,.033,edge,.005);frame(x,y,z+.022,w+.025,h+.018,.021,.044,trim,.004);g.save().texture('leafwork').color(rich?'#f9d4a9':'#f0dddd').roughness(.54).quad([x-w/2,y-h/2,z+.021,0,u+.483],[x+w/2,y-h/2,z+.021,1,u+.483],[x+w/2,y+h/2,z+.021,1,u],[x-w/2,y+h/2,z+.021,0,u]);g.restore()}
 
 for(let k of sides)L(k*2.08,0,-7.22,-k*pi/2,()=>{for(let i=0;i<10;i++)carved((i-4.5)*1.063,4.033,.049,1.01,.177,false)})
 L(0,0,-1.973,pi,()=>{for(let j=-2;j<3;j++)carved(j*.862,4.016,.024,.817,.194,false)})
 for(let k of sides)L(k*4.6,0,-8,-k*pi/2,()=>{for(let y of [.12,4.22]){
 for(let x of [-4,4])carved(x,y+3.337,.166,1.23,.44,true)
 for(let x of [-2.21,2.21])L(x,y+2.23,.201,0,()=>{
 brass();B(0,0,0,.109,.43,.059,dark,.012);for(let d of sides){R([0,.18*d,.018],[0,.18*d,.038],bronze,.045,.035,12);R([0,.18*d,.038],[0,.18*d,.051],gold,.009)}
 R([0,0,.021],[0,0,.108],bronze,.109,.051,14)
 for(let s of sides){let X=.158*s;g.color(bronze).tube([[0,0,.096],[s*.04,-.079,.151],[s*.109,-.096,.182],[X,-.041,.228],[X,.088,.24]],.017,8);R([X,.067,.24],[X,.112,.24],gold,.028,.078,14);R([X,.111,.24],[X,.146,.24],bronze,.036,.039,12);let h=.206+.116*r();g.save().metalness(0).surface(null).roughness(.78);R([X,.145,.24],[X,h,.24],cream,.025,.023);R([X,h,.24],[X+.005,h+.015,.24],lead,.003);g.restore()}
 g.color(gold).lathe([[.002,-.36],[.024,-.302],[.014,-.27],[.036,-.247],[.019,-.212],[.021,-.137]],10)
 })
 }})
 
 function coffer(x,y,z,w,d){S('bp',2.2,.78);let a=x-w*.5,b=x+w*.5,c=z-d*.5,e=z+d*.5;g.save().texture('ceilingRose').color('#bca58f').quad([a,y,c,0,0],[b,y,c,1,0],[b,y,e,1,1],[a,y,e,0,1]);g.restore();for(let s of sides){B(x,y-.017,z+s*d*.5,w+.05,.051,.065,'#9c8269',.007);B(x+s*w*.5,y-.017,z,.068,.051,d,'#8e7965',.007)}}
 for(let j=0;j<7;j++)for(let s of sides){coffer(2.18*s,8.103,-2-2*j,4.24,1.716);coffer(8.23*s,8.103,-2-2*j,6.88,1.717)}
 for(let s of sides)for(let j=0;j<4;j++)coffer(s*8.23,4.003,-2-4*j,6.94,3.49)
 for(let s of sides)for(let j=0;j<6;j++)coffer(3.353*s,4.002,-1.38-2.44*j,1.874,2.35)
 
 for(let z of [-4.55,-11.91]){S('bp',1);R([0,8.064,z],[0,8.11,z],'#bda78b',.405,.494,28);brass();for(let h of [.095,.266,.356])g.color(bronze).torus([0,8.047,z],[0,1,0],h,.017,28);R([0,7.937,z],[0,8.062,z],bronze,.036,.135,18)}
 
 function trunk(w,h,d,c){S('bc',.63,.54);B(0,h*.435,0,w,h*.83,d,c,.023);B(0,h*.937,0,w+.006,h*.153,d+.009,c,.016);brass()
 for(let j of sides){B(0,h*.841,j*d/2,w,.023,.024,bronze,.004);B(0,.021,j*d/2,w,.032,.026,bronze,.005);for(let i of sides){B(i*(w/2-.021),h*.49,j*d/2,.043,h*.923,.024,bronze,.004);for(let k of [.058,h*.758,h*.912])R([i*(w/2-.021),k,j*d*.5],[i*(w/2-.021),k,j*(d*.5+.023)],gold,.008,.006)}}
 for(let i of sides){let x=.302*w*i;S('bc',.68,.41);B(x,h*1.017,0,.065,.014,d+.044,dark,.005);for(let j of sides)B(x,h*.52,j*(d*.5+.015),.065,h,.023,dark,.004);brass();frame(x,h*.736,d*.5+.029,.084,.079,.012,.014,gold,.003);B(x,h*.672,d*.5+.036,.007,.077,.011,gold);B(i*.097,h*.569,d*.5+.024,.049,.079,.039,gold,.007)}
 g.color(dark).tube([[-.102,h*.569,d/2+.035],[-.073,h*.566,d/2+.082],[.073,h*.566,d/2+.082],[.102,h*.569,d/2+.035]],.016,9)
 
 S('bc',.31,.59);B(-w*.135,h*.32,d*.5+.008,.13,.067,.009,tan,.003);brass();frame(-w*.135,h*.32,d*.5+.014,.141,.073,.008,.008,bronze,.002)
 for(let j=0;j<3;j++)B(-w*.135,h*.32+.014*(j-1),d*.5+.015,.086-j*.018,.004,.001,dark,.0003)
 for(let s of sides)for(let j=0;j<5;j++)R([s*.302*w,h*(.22+j*.069),d*.5+.023],[s*.302*w,h*(.22+j*.069),d*.5+.028],lead,.0038,.0038,8)
 B(0,h*.798,d*.5+.014,.078,.101,.021,bronze,.008);R([0,h*.79,d*.5+.021],[0,h*.79,d*.5+.031],lead,.009)}
 L(4.045,4.226,-13.714,-pi/2,()=>{trunk(1.154,.552,.588,'#68402b');L(.098,.563,.014,-.136,()=>trunk(.748,.244,.401,'#453728'))})
 L(-4.055,.125,-1.637,pi/2,()=>trunk(1.12,.63,.632,'#4c3527'))
 function news(x,y,z,a){L(x,y,z,a,()=>{g.save().texture('elizabethNews').metalness(0).color('#dac7ac').roughness(.91).parametric((u,v)=>[(u-.5)*.36,.018*Math.abs(u-.5)+.016*Math.pow(v,5)*Math.sin(u*5)+.002*Math.sin(u*36),(v-.5)*.387],14,5);g.restore()})}
 news(4.055,5.06,-13.59,-1.26);news(3.53,4.268,-13.096,-.47);news(-4.043,.79,-1.57,1.33);news(-.765,.166,-3.07,3.39)
})}

;$run.rule=2;$module("belldetails.js",$m,{"game":true});
