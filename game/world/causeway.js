import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./causeway.js";$run.rule=3;import {build,material} from "./mesh/mesh.js"
export {attributes} from "./mesh/mesh.js"
export const schema='bool'
export const surfaces={vesperStone:'cdn/texture-stone.png.pbr.json',vesperWood:'cdn/texture-walnut.png.pbr.json',vesperGilt:'cdn/texture-brass.png.pbr.json'}
export const shader=material(surfaces,{},0,{recolor:Object.keys(surfaces),fragment:`
 let p=c.local;let wall=max(abs(p.x)-2.66,abs(p.z)-3.66);
 if(p.y<.139){s.color*=.36+.64*smoothstep(-.04,.65,-wall);}
 else {s.color*=.52+.48*smoothstep(.15,1.,p.y);}
`})
export function mesh(m){build(m,g=>{
const {PI,sin,cos}=Math,rock='#78756b',dark='#282728',oak='#49332b',gold='#c89b50'
let seed=531,r=()=>(seed=seed*16807%2147483647)/2147483647
const B=(x,y,z,w,h,d,c,b=0)=>g.color(c).box([x-w/2,y-h/2,z-d/2],[x+w/2,y+h/2,z+d/2],b),stone=()=>g.surface('vesperStone',1.5).roughness(.81).metalness(0),wood=()=>g.surface('vesperWood',1.2).roughness(.58).metalness(0),gilt=()=>g.surface('vesperGilt',.5).roughness(.43).metalness(.62)
stone()

for(let i=-6;i<6;i++)for(let j=-8;j<8;j++){
 let x=i*.44,z=j*.46
 g.color((i+j)%2?.285+r()*.05:.59+r()*.09,.018,75).quad([x,.132,z],[x+.437,.132,z],[x+.437,.132,z+.457],[x,.132,z+.457])
}
for(let s of [-1,1]){
 B(s*.9,.134,0,.09,.002,7.35,'#74362c')
 
 for(let z of [-3.46,-1.26,1.26,3.43]){
 stone();B(s*2.62,1.96,z,.238,3.84,.28,'#57534d',.02);B(s*2.59,.3,z,.32,.42,.44,rock,.025);B(s*2.57,3.61,z,.36,.19,.43,rock,.022)
 wood();B(s*1.33,3.86,z,2.68,.25,.24,oak)
 g.color(oak).tube([[s*2.51,2.72,z],[s*2.29,3.08,z],[s*1.8,3.54,z],[s*1.12,3.8,z]],.12,4)
 g.save().translate(s*1.31,5.01,z).rotate(0,0,-s*.7854);B(0,0,0,3.82,.24,.24,oak);g.restore()
 if(s>0)B(0,5.1,z,.2,2.62,.2,oak)
 }
 B(s*2.58,.56,0,.13,.94,7.4,oak);B(s*2.54,1,0,.22,.085,7.38,'#684b33',.015)
 for(let i=-7;i<=7;i++)B(s*2.51,.54,i*.49,.076,.89,.062,dark)
 
 stone();for(let j=0;j<11;j++)for(let i=0;i<2;i++){
 let a=j%2?.6:.94,w=i?1.48-a:a
 B(s*(1.34+(i?a:0)+w/2),.18+j*.36,-4,w-.009,.35,.075+r()*.043,r()>.58?'#66625b':'#575550',.009)
 }
 B(s*2.06,.21,-4.06,1.51,.42,.23,'#423e39',.02);B(s*2.06,3.89,-4.07,1.52,.18,.2,rock,.02)
}

stone();g.color(rock).torus([0,4.96,-4.075],[0,0,1],.91,.113,26)
for(let j=0;j<10;j++){
 g.save().translate(0,4.96,-4.068).rotate(0,0,j*PI/5)
 g.surface(null).metalness(.35).roughness(.2).color(j%2?'#405f75':'#612d32').tri([0,0,0],[0,.725,0],[.426,.587,0]);g.rotate(0,0,-PI/10)
 gilt();g.color('#8d754d').torus([0,.45,-.03],[0,0,1],.13,.018,10);g.restore()
}
gilt();g.color(gold).cylinder([0,4.96,-4.13],[0,4.96,-4.18],.14,.12,10)


g.save();
for(let j=-2;j<=2;j++){
 const x=j*.91,H=3.09-Math.abs(j)*.18
 g.surface(null).metalness(.02).roughness(.23)
 for(let k=0;k<12;k++)for(let i=-2;i<=2;i++){
 let a=x+i*.148,y=.54+k*.221+(Math.abs(i)%2)*.1105
 if(y>H+.15-Math.abs(i)*.17)continue
 let C=Math.abs(i)==2?'#792f40':i==0&&k%3==0?'#da944e':['#174568','#32627a','#204160','#326573'][(k+2*i+8+j*j)%4]
 g.color(C).emissive(C,.38+.12*sin(k*14+i)).quad([a-.071,y,3.421],[a,y+.106,3.421],[a+.071,y,3.421],[a,y-.106,3.421])
 }
 let Y=H-.04
 g.emissive(null).color('#261d23').cylinder([x,Y,3.396],[x,Y,3.374],.285,.285,28)
 for(let k=0;k<8;k++){
 let t=PI*k/4,C=k%2?'#963344':'#3478a0'
 const pt=(u,l)=>[x+cos(t+u)*l,Y+sin(t+u)*l,3.368]
 g.color(C).emissive(C,.57).quad(pt(0,.035),pt(-.34,.157),pt(0,.256),pt(.34,.157))
 }
 g.emissive(null);gilt();g.color(gold).torus([x,Y,3.358],[0,0,1],.274,.014,24).sphere([x,Y,3.345],.048,8)
 for(let sign of [-1,1]){
 let a=x+sign*.366
 g.save();g.translate(a,.29,3.304);wood();g.color('#522f20').lathe([[.087,0],[.087,.23],[.064,.26],[.043,.31],[.041,H-.63],[.073,H-.57],[.082,H-.52]],8)
 gilt();for(let b of [.265,H-.6,H-.51])g.color('#b88347').torus([0,b,0],[0,1,0],.069,.012,10);g.restore()
 }
}
wood();B(0,.165,3.28,4.72,.15,.38,oak,.018);B(0,.304,3.29,4.65,.13,.24,'#563021',.02)
for(let s of [-1,1]){
 wood();B(s*.95,.55,1.91,.17,.87,.18,oak,.018)
 gilt();for(let y of [.186,.83])B(s*.95,y,1.89,.196,.068,.219,gold,.009)
 for(let y of [.285,.78])for(let k=0;k<11;k++)g.color('#bf9658').sphere([s*(.069+k*.071),y,1.884],.013,6)
 for(let x of [.31,.747])B(x*s,.53,1.884,.018,.56,.026,gold,.005)
}
g.restore()

wood();B(0,1.87,3.58,4.8,3.54,.16,oak)
for(let j=-2;j<=2;j++){
 let x=j*.91,h=3.09-Math.abs(j)*.18
 B(x,h/2+.12,3.48,.81,h,.06,dark)
 let arch=[[x-.39,.42,3.41],[x-.39,h-.19,3.41],[x-.31,h+.1,3.41],[x,h+.44,3.41],[x+.31,h+.1,3.41],[x+.39,h-.19,3.41],[x+.39,.42,3.41]]
 g.color('#815638').tube(arch,.061,6);g.color(gold).tube(arch.map(([a,b,c])=>[a,b,c-.055]),.012,4)
 for(let s of [-1,1])B(x+s*.318,h*.5+.19,3.435,.026,h-.54,.036,'#a9763e')
}
gilt();g.color(gold).torus([0,2.45,3.28],[0,0,1],.46,.028,28)
for(let i=0;i<48;i++){let t=i*PI/24,L=i%2?.73:.91;g.color(i%2?'#b9833e':gold).tri([.31*cos(t-.06),2.45+.31*sin(t-.06),3.3],[.31*cos(t+.06),2.45+.31*sin(t+.06),3.3],[L*cos(t),2.45+L*sin(t),3.3])}
B(0,.53,1.95,1.69,.625,.051,'#653629',.02);for(let s of [-1,1]){
 B(0,.53+s*.304,1.91,1.7,.041,.034,gold);B(.825*s,.53,1.91,.04,.62,.034,gold)
 B(s*.53,.53,1.915,.035,.41,.026,gold);B(s*.53,.59,1.915,.255,.035,.026,gold)
 for(let j=0;j<2;j++){
 let x=s*(.68+j*.235),y=1.1,z=2.29,h=j?.18:.31
 g.save().translate(x,y,z);g.color('#a27441').lathe([[.108,0],[.089,.06],[.026,.11],[.024,h],[.083,h+.035],[.078,h+.062],[0,h+.062]],9)
 g.surface(null).metalness(0).color('#d3baa0').cylinder([0,h+.06,0],[0,h+.27,0],.043,.042,9);B(0,h+.28,0,.011,.04,.012,dark);
 g.color('#fff2b8').emissive('#ffae42',4).lathe([[.002,h+.29],[.019,h+.31],[.014,h+.338],[.001,h+.385]],8);g.restore()
 }
}
g.color(gold).torus([0,.53,1.9],[0,0,1],.21,.026,20);B(0,.53,1.898,.042,.36,.022,gold);B(0,.58,1.898,.245,.043,.022,gold)
})}

;$run.rule=2;$module("causeway.js",$m,{"game":true});
