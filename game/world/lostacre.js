import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./lostacre.js";$run.rule=3;import {material as scenePaint} from "./relief.js"

import {build,material} from "./mesh/mesh.js"
export {attributes} from "./mesh/mesh.js"
export const schema='u8'
export const surfaces={acreOak:'cdn/texture-oak.png.pbr.json',acreFe:'cdn/texture-iron.png.pbr.json',acreStone:'cdn/texture-stone.png.pbr.json',acreVeil:'cdn/texture-canvas.png.pbr.json',acreSeat:'cdn/texture-leather.png.pbr.json'}
export const shader=scenePaint(surfaces,{},0,{recolor:Object.keys(surfaces),vertex:`
 if(lostacre(k)==3. && abs(v.at.x)<3.05){let q=v.at;let air=sin(q.x*2.65+camera.time*2.2+at_z(k))+.34*sin(q.x*6.23-camera.time*3.1+q.y);c.at+=rotate(vec3f(.07*air,.082*abs(air),.36*air+.18),k)*(1.-smoothstep(.1,2.94,q.y));}
 if(lostacre(k)==0.){let move=sin(camera.time*3.1+at_x(k))*smoothstep(.19,1.32,v.at.y);c.at+=rotate(vec3f(0.,-.02*v.at.z,.037)*move,k);}
`,fragment:`
 let uvw=c.at;let fp=vec2f(uvw.x+uvw.z*.72,uvw.y*.28-uvw.z*.19);let dirt=bellNoise(fp*5.2);let scab=bellNoise(fp*49.);let soil=1.-smoothstep(.025,.81,uvw.y);
 s.color*=mix(vec3f(.55+.54*dirt+.31*scab),vec3f(.27,.32,.16),.67*soil);s.roughness=mix(s.roughness,.27,smoothstep(.69,.97,dirt+.17*scab)*.65);
 if(lostacre(c.thing)==3. && abs(c.local.x)<3.05 && c.local.y<2.97){let p=c.local;let seam=abs(fract((p.x+2.8)*.57)-.5);let rust=smoothstep(.44,.64,dirt*.4+scab*.12+.43*soil+.24*seam);s.color*=mix(vec3f(1.),vec3f(.28,.128,.084),rust);}
`})
export function mesh(m,l,t){build(m,g=>{
 const k=t.lostacre,{cos,sin,PI}=Math,close=g.lod<=1,TAU=PI*2
 let seed=503+k,r=()=>(seed=seed*16807%2147483647)/2147483647
 const box=(x,y,z,w,h,d,e=.01)=>g.box([x-w/2,y-h/2,z-d/2],[x+w/2,y+h/2,z+d/2],e),rod=(a,b,w)=>g.cylinder(a,b,w,w,close?8:5),iron=(c='#453d35')=>g.surface('acreFe',.54).color(c).roughness(.43).metalness(.65),wood=(c='#553c2c')=>g.surface('acreOak',1.1).color(c).roughness(.61).metalness(0),rock=(c='#776f61')=>g.surface('acreStone',1.1).color(c).roughness(.79).metalness(0),fabric=(c='#c6baa3')=>g.surface('acreVeil',.63).color(c).metalness(0).roughness(.77),gilt=()=>iron('#b38648'),sides=[-1,1]
 function candles(x,y,z,n){for(let j=0;j<n;j++){let u=x+j*.124,h=.068+.24*r();g.save().translate(u,y,z+r()*.081).surface(null).color('#e1bc8a').metalness(0).lathe([[0,.001],[.051,0],[.042,h],[.027,h-.022],[0,h-.016]],9);g.color('#ffdd92').emissive('#ff962f',4).sphere([0,h+.029,0],[.014,.047,.014],7);g.restore()}}
 if(k===0){ 
  for(let s of sides){iron();rod([-.44,.304,.43*s],[.44,.304,.43*s],.026)
   for(let b of sides){let x=b*.398,z=.43*s;iron('#2c2622');g.torus([x,.304,z],[1,0,0],.285,.022,24);gilt();g.torus([x,.304,z],[1,0,0],.259,.009,20);for(let j=0;j<16;j++){let a=TAU*j/16;rod([x+.019*(j%2),.304,z],[x,.304+.258*cos(a),z+.258*sin(a)],.0048)}rod([x-.045,.304,z],[x+.045,.304,z],.041)}
   iron();g.tube([[s*.32,.304,-.44],[s*.32,.441,-.23],[s*.32,.48,.01],[s*.32,.44,.28],[s*.32,.304,.45]],.027,7);g.tube([[s*.33,.56,.22],[s*.34,.76,-.58],[s*.34,1.095,-.814],[s*.34,1.12,-.96]],.019,7)
  }
  wood();rod([-.376,1.12,-.96],[.376,1.12,-.96],.034)
  g.save().scale(.68,1,1.29).surface('acreSeat',.47).color('#452529').lathe([[0,.478],[.38,.478],[.46,.577],[.52,.85],[.514,.926],[.47,.913],[.425,.66],[0,.66]],28);gilt().lathe([[.52,.88],[.534,.894],[.528,.923],[.48,.928]],28);g.restore()
  fabric('#d3c5a6');g.sphere([0,.814,0],[.294,.087,.53],15)
  fabric('#2e2429');g.parametric((u,v)=>{let a=u*PI,b=v*1.84,R=.384-.019*sin(b*22);return [cos(a)*R,.89+sin(a)*R*sin(b)*1.32,.198+.489*cos(b)]},20,20)
  for(let j=0;j<6;j++){let b=j*.368;gilt();g.tube(Array.from({length:17},(_,i)=>[.39*cos(PI*i/16),.89+.523*sin(PI*i/16)*sin(b),.198+.492*cos(b)]),.009,5)}return
 }
 if(k===1){ 
  for(let j=0;j<5;j++)for(let i=0;i<16;i++){g.save().rotate(0,(i+(j%2)*.5)*TAU/16,0);rock(r()>.5?'#6e6d61':'#807868');box(0,j*.202+.094,.945,j===4?.419:.392,.202,j===4?.45:.344,.026);g.restore()}
  iron('#10171b').roughness(.087).cylinder([0,.21,0],[0,.28,0],.86,.86,32)
  for(let s of sides){wood();box(1.28*s,1.45,0,.195,3,.214);g.save().translate(.752*s,3.15,0).rotate(0,0,-s*.399);for(let j=0;j<9;j++){wood(j%2?'#433327':'#584233');box(0,0,.265*(j-4),1.743,.129,.26)}g.restore();iron();for(let h of [.24,1.89,2.55])box(1.28*s,h,0,.214,.131,.242)}
  wood();rod([-1.74,1.91,0],[1.54,1.91,0],.088);rod([-.62,1.91,0],[.62,1.91,0],.177);iron();rod([-1.7,1.91,0],[-1.7,1.51,0],.035);wood();rod([-1.7,1.51,0],[-2,1.51,0],.041)
  fabric('#967655');for(let i=-7;i<=7;i++)g.torus([i*.044,1.91,0],[1,0,0],.19,.023,15);rod([-.29,1.91,-.19],[-.29,.25,-.19],.018);candles(-.21,1.003,-1.02,4);return
 }
 if(k===2){ 
  for(let j=0;j<3;j++){rock();box(0,j*.167+.078,0,2.38-.224*j,.17,1.86-.21*j,.029)}
  rock('#55554f');box(0,1.91,.51,1.78,2.92,.36,.032);fabric('#511c1b');box(0,1.94,.303,1.48,2.88,.062)
  for(let s of sides){rock();box(.84*s,1.84,-.32,.266,2.91,.292,.023);for(let y of [.56,2.9,3.19])box(.84*s,y,-.32,.398,.142,.422,.022);g.cylinder([.84*s,3.16,-.32],[.84*s,3.98,-.32],.199,.011,6);g.save().translate(s*.482,3.609,.017).rotate(0,0,-s*.74);box(0,0,0,1.59,.214,1.646,.026);g.restore();candles(.79*s-.243,.496,-.611,4)}
  gilt();g.torus([0,2.37,.229],[0,0,1],.487,.028,27);for(let j=0;j<19;j++){let a=j*.3307;rod([.503*sin(a),2.37+.503*cos(a),.221],[.632*sin(a),2.37+.632*cos(a),.221],.009)}
  iron();box(0,4.43,0,.09,.94,.104);box(0,4.614,0,.52,.093,.104);return
 }
 if(k===3){
  for(let s of sides){wood();box(3.28*s,1.63,0,.131,3.4,.136);box(3.28*s,3.09,0,.167,.13,.77);iron();for(let y of [3.217,.16])box(3.28*s,y,0,.146,.117,.156)}
  wood();rod([-3.28,3.08,0],[3.28,3.08,0],.019)
  for(let j=-1;j<=1;j++){
   let q=j*1.95,w=.86-.092*r(),h=2.17+.57*r();fabric(j===1?'#a89e94':'#cfc3ab');g.parametric((u,v)=>[q+(u-.5)*2*w+.065*v*sin(v*7+j),3.1-h*v-.092*sin(PI*u)+.07*v*v*sin(u*25),(.035+.086*v)*sin(33*u+j+v)+.16*v*v],28,9)
   wood('#b89a76');for(let s of sides)box(q+s*w*.94,3.086,-.043,.048,.158,.048,.003)
  }return
 }
 if(k===4){ 
  for(let s of sides){iron('#8c8a77');for(let b of sides){rod([b*.58,.094,s*1.13],[b*.58,1.28,s*1.13],.034);g.sphere([b*.58,1.301,s*1.13],.062,9);g.torus([b*.58,.071,s*1.13],[1,0,0],.053,.018,11)}
   for(let y of [.44,1.18])rod([-.58,y,s*1.13],[.58,y,s*1.13],.031);for(let j=-4;j<=4;j++)rod([j*.113,.5,s*1.13],[j*.113,1.18,s*1.13],.014)
   rod([s*.58,.451,-1.13],[s*.58,.451,1.13],.041)
  }
  fabric();box(0,.557,0,1.141,.223,2.18,.079);g.sphere([0,.687,.761],[.48,.126,.277],16);fabric('#685244');g.parametric((u,v)=>[.576*Math.sin((u-.5)*PI*1.31),.679-.37*Math.pow(2*u-1,8)+.022*sin(u*29+v*4),-1.055+1.382*v+.054*sin(u*14)],28,13);return
 }
 if(k===5){ 
  for(let s of sides){wood();box(s*1.102,2.25,0,.282,4.61,.31);for(let b of sides){g.save().translate(s*1.102,1.012,b*.588).rotate(.536*-b,0,0);box(0,0,0,.133,2.51,.194);g.restore()}
   iron();for(let h of [.16,.57,3.41,4.07,4.51])box(1.102*s,h,0,.303,.14,.341);rock();box(s*1.102,.17,0,.51,.37,2.754,.032);candles(s*1.102-.119,.36,-.522,3)}
  wood();box(0,4.321,0,2.944,.362,.35);iron();rod([-1.65,3.67,0],[1.54,3.67,0],.083);g.torus([-1.401,3.67,0],[1,0,0],.81,.044,24);for(let j=0;j<8;j++)rod([-1.401,3.67,0],[-1.401,3.67+.81*cos(j*.785),.81*sin(j*.785)],.021);fabric('#9b8265');rod([-1.401,3.67,-.81],[-1.401,.17,-.81],.021);return
 }
 if(k===6){ 
  wood();for(let s of sides){box(.782*s,1.44,0,.221,2.93,.29);rock();box(.782*s,.137,0,.361,.332,.52);iron();for(let h of [.47,2.46])box(.77*s,h,0,.242,.103,.33)}
  wood('#60432a');box(0,2.83,0,1.99,.222,.434);box(0,2.99,0,2.13,.12,.52);box(0,1.328,.01,1.326,2.67,.111);for(let s of sides)for(let b of sides)for(let j=0;j<2;j++){wood('#3b2924');box(s*.32,.678+1.22*j,.081*b,.514,1.044,.079);wood('#654230');box(s*.32,.678+1.22*j,.131*b,.424,.936,.06)}
  gilt();for(let b of sides){box(.54,1.26,b*.145,.138,.328,.087);g.sphere([.54,1.32,b*.224],.069,10);g.torus([0,1.79,b*.159],[0,0,1],.13,.022,17)}candles(-.5,.01,-.39,4);return
 }
 
 for(let j=0;j<(close?63:32);j++){
  let a=r()*TAU,d=1.05+r()**2*4,x=d*cos(a),z=.71*d*sin(a),H=.15+r()**2*.76
  for(let i=0;i<7;i++){let b=a+i*2.4,h=H*(.39+r()),u=.62*h*cos(b),v=.62*h*sin(b),w=.027+r()*.018;g.surface(null).color(.254+r()*.145,.054,72+r()*54);let L=[x-w*sin(b),0,z+w*cos(b)],R=[x+w*sin(b),0,z-w*cos(b)],C=[x+.35*u,.68*h,z+.35*v],E=[x+u,h,z+v];g.tri(L,C,R).tri(C,[C[0]+w*sin(b),C[1]-.035,C[2]-w*cos(b)],E)}
  if(j%5===0){fabric('#706344');rod([x,0,z],[x+.176,H*1.49,z],.007);g.color('#a28c68').sphere([x+.176,H*1.49,z],[.103,.037,.066],5)}
 }
})}

;$run.rule=2;$module("lostacre.js",$m,{"game":true});
