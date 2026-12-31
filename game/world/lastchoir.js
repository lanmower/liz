import{mainCamera}from"../../spawn/draw/gpu.mjs";import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./lastchoir.js";$run.rule=3;
import {build,material} from "./mesh/mesh.js"
import {sound} from "./sound/sound.js"
export {attributes} from "./mesh/mesh.js"
export const schema='u8',pointerEvents='none'
export const surfaces={lateWood:'cdn/texture-oak.png.pbr.json',lateBell:'cdn/texture-brass.png.pbr.json',lateSheet:'cdn/texture-canvas.png.pbr.json',lateRock:'cdn/texture-stone.png.pbr.json'}
function bill(){let o=new OffscreenCanvas(512,144),p=o.getContext('2d');p.fillStyle='#701923';p.fillRect(0,0,512,144);p.strokeStyle='#ffbf53';for(let i of [5,10])p.strokeRect(i,i,512-2*i,144-2*i);p.textAlign='center';p.fillStyle='#ffe2a6';p.font='bold 53px Georgia,serif';p.fillText('THE LATE CHOIR',256,74,465);p.font='bold 24px Georgia,serif';p.fillText('ALL DEAD   •   ALL LIVE',256,115);for(let i=0;i<1700;i++){p.fillStyle=i%2?'#230e0870':'#dec19840';p.fillRect(i*347%512,(i*i*13+i)%139,2,i%6)}return o}
export const textures={lateBill:{source:bill()}}
export const shader=material(surfaces,textures,0,{recolor:Object.keys(surfaces),vertex:`
 if(lastchoir(k)==1.){
 let d=mainCamera.at-toWorld(vec3f(0.),k); let dir=normalize(d.xz+vec2f(.001));let t=camera.time*2.7+at_x(k)*7.;
 let p=c.local; let x=p.x+.07*sin(t+p.y*1.6)*p.y+.065*sin(t*3.+p.z*12.)*(1.-smoothstep(.1,.65,p.y));
 c.at=toWorld(vec3f(dir.y*x+dir.x*p.z,p.y+.11*sin(t)+.06*cos(t*2.),dir.y*p.z-dir.x*x),k);
 }`,fragment:`
 let p=c.local;let kind=lastchoir(c.thing); let stain=bellNoise(p.xz*8.+p.y*.7)*.68+bellNoise(p.xy*39.)*.32;
 s.color*=.51+.75*stain;
 if(kind==1.){
 let t=camera.time*5.4+at_x(c.thing)*14.;let note=.5+.5*sin(t+.7*sin(t*2.));
 s.color*=mix(vec3f(.21,.088,.057),vec3f(1.),smoothstep(.12,.91,p.y+.41*stain));
 s.emissive=s.color*vec3f(.24,.39,.4)*(.36+.39*abs(c.normal.y)+.38*stain);
 if(p.z>.09){let eye=vec2f(abs(p.x)-.104,p.y-2.43);let mouth=length(vec2f(p.x/.103,(p.y-2.157)/(.1+.147*note)));let hole=min(length(eye*vec2f(10.,14.)),mouth)+stain*.21;
 let mask=smoothstep(.87,1.38,hole);s.color*=mask;s.emissive*=mask;s.emissive+=vec3f(3.,.92,.29)*(1.-smoothstep(.009,.025,length(eye)));}
 }else if(kind==0.){s.emissive+=s.color*.115;}
 else{s.emissive+=s.color*vec3f(.06,.1,.11);}
`})
export function mesh(m,l,t){build(m,g=>{
 const {sin,cos,PI}=Math,far=l>1,box=(x,y,z,w,h,d,b=0)=>g.box([x-w/2,y-h/2,z-d/2],[x+w/2,y+h/2,z+d/2],far?0:b),paint=(key,c,r=.64,metal=0)=>g.surface(key,1.12).color(c).roughness(r).metalness(metal),gold=()=>paint('lateBell','#efaf4e',.31,.62),wood=c=>paint('lateWood',c),lamp=(v,r,c='#ffb64b')=>{g.save().surface(null).color(c).emissive(c,6);let [x,y,z]=v;if(!far&&r>.08){g.sphere(v,r,7);g.restore();return}for(let i=0;i<4;i++){let a=i*PI/2,b=a+PI/2;g.quad([x,y+r,z],[x+r*cos(a),y,z+r*sin(a)],[x,y-r,z],[x+r*cos(b),y,z+r*sin(b)])}g.restore()}
 if(t.lastchoir===1){paint('lateSheet','#c8c4af');let profile=[[.56,.29],[.51,.62],[.393,1.52],[.47,1.79],[.42,1.93],[.31,2.08],[.29,2.44],[.25,2.61],[.17,2.71],[0,2.75]];
 const cloth=(i,j)=>{let a=2*PI*i/(far?12:32),[r,y]=profile[j],w=Math.max(0,1-y/2.3);r*=1+(.032+w*.29)*sin(8*a+y*.49)+.073*w*cos(13*a);return [sin(a)*r,y+(j===0?.13*sin(a*5)+.048*cos(a*13):0)-.1*w*Math.abs(sin(a)),cos(a)*r*.89+.057*y]};for(let i=0;i<(far?12:32);i++)for(let j=0;j<9;j++)g.quad(cloth(i,j),cloth(i+1,j),cloth(i+1,j+1),cloth(i,j+1));return}
 if(t.lastchoir>=2){paint('lateRock','#74756c');box(0,.11,0,1.18,.29,.61,.04);g.translate(0,.19,0).rotate(0,0,t.lastchoir===2?.116:-.18);if(t.lastchoir===2){box(0,.58,0,.87,1.27,.28,.063);g.cylinder([0,1.14,-.135],[0,1.14,.135],.43,.43,14);paint('lateRock','#2a2420');box(0,1.1,.145,.054,.53,.022);box(0,1.19,.145,.35,.055,.022);for(let j=0;j<4;j++)box(0,.63-.094*j,.143,.56-.08*j,.031,.017)}else{box(0,.89,0,.28,1.89,.26,.029);box(0,1.39,0,1.06,.26,.25,.021)}lamp([0,.24,.27],.07);return}
 wood('#184348');box(0,1,0,4.1,2.07,3.82,.07);for(let y of [.14,1.86,2.06]){wood('#781920');box(0,y,0,4.42,.19,4.1,.045);gold();box(0,y+.067,0,4.45,.041,4.15)}
 for(let i of [-1,1]){gold();for(let j of [-1,1])g.cylinder([i*2,.24,j*1.84],[i*2,1.77,j*1.84],.123,.123,8);g.save().surface(null).texture('lateBill').color('#ffffff').emissive('#ffae61',.093).metalness(0);g.quad([-1.83*i,.49,1.93*i,0,1],[1.83*i,.49,1.93*i,1,1],[1.83*i,1.52,1.93*i,1,0],[-1.83*i,1.52,1.93*i,0,0]);g.restore();if(!far)for(let j=-6;j<=6;j++)lamp([j*.31,1.79,i*2.09],.069)}
 paint(null,'#151112',.19);g.cylinder([0,2.159,.35],[0,2.287,.35],1.53,1.53,24);gold();g.cylinder([0,2.29,.35],[0,2.35,.35],.44,.44,16);
 g.tube([[0,2.05,-1.39],[0,2.85,-1.73],[0,4.97,-2.25],[0,5.52,-2.26],[0,6.01,-1.88],[0,6.17,-1.42],[0,6.12,-.85]],[.21,.26,.34,.39,.42,.44,.52],12);
 g.translate(0,6.12,-.86).rotate(.113,0,0);let rings=[[.49,0],[.59,.75],[.89,1.58],[1.28,2.16],[1.93,2.76],[2.68,3.18],[3.28,3.38],[3.36,3.47],[3.32,3.55]],N=far?24:48;
 function bell(i,j){let [r,z]=rings[j],a=i*2*PI/N;r*=1+.052*cos(12*a)*j/8;return [r*sin(a),r*cos(a),z+.14*sin(12*a)*j/8]}
 for(let i=0;i<N;i++){for(let j=0;j<8;j++){gold();if(j>5)g.color(j===6?'#84361a':'#ffd774');g.quad(bell(i,j),bell(i+1,j),bell(i+1,j+1),bell(i,j+1))}if(i%(N/12)===0){lamp(bell(i,8),.137);if(!far)g.tube([2,3,4,5,6,7].map(j=>bell(i,j)),.047,5)}}
 paint(null,'#290f0a');g.cylinder([0,0,.57],[0,0,.61],.57,.57,16);lamp([0,0,.71],.29,'#ff3914')
})}
export function step(t,dt=$run.dt){const $r=$run.rule,$t=$run.thing;try{if(t.lastchoir!==0||!mainCamera)return;let a=mainCamera.at,d=Math.hypot(a.x-t.at.x,a.y-t.at.y,a.z-t.at.z);$run.rule=2;if(d>=23){if(t.lament){t.lament.stop(.17);t.lament=null}return}if(!t.lament)t.lament=sound('cdn/sfx-eerie-haunted-wordless-choir-singing-out-of-tune-crackling-gramophone-loop.mp3',t,{loop:true,gain:.001});t.lament.gain=.64*Math.min(1,(23-d)/13);$run.rule=$r;}finally{$run.rule=$r;$run.thing=$t}}

;$run.rule=2;$module("lastchoir.js",$m,{"step":"each","game":true});
