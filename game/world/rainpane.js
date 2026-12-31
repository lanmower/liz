import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./rainpane.js";$run.rule=3;export const schema='bool'
export const pipeline={blend:true,depthWriteEnabled:false}
export const pointerEvents='none'
export function mesh(m){for(let s of [-1,1])for(let i=0;i<3;i++)for(let [a,b] of [[0,0],[1,0],[1,1],[1,1],[0,1],[0,0]])m.vertex(s*1.245,.86+b*1.72,6.66+i*1.8+a*1.68)}
export const shader=`
fn castShadow(c:VertexOutput)->bool{return false;}
fn fragment(c:VertexOutput)->vec4f{
 let p=c.at.zy+vec2f(sign(c.at.x)*12.,0.);let d=normalize(c.at-camera.at);let g=pow(1.-abs(d.x),3.);
 let mist=bellNoise(p*3.)*.47+.33*bellNoise(p*12.)+.2*bellNoise(p*52.);
 let rim=1.-smoothstep(.0,.14,min(min(abs(p.y-.88),abs(p.y-2.56)),abs(fract((c.at.z-6.6)/1.8)-.5)*-1.8+.9));
 let trail=smoothstep(.59,.92,bellNoise(p*vec2f(118.,2.6)+vec2f(mist*.48,0.)));
 let tile=p*vec2f(63.,39.);let k=bellHash(floor(tile));let dotp=fract(tile)-vec2f(.16+.68*bellHash(floor(tile)+13.),.15+.7*bellHash(floor(tile)-24.));let bead=(1.-smoothstep(.018,.073+.092*bellHash(floor(tile)+27.),length(dotp)))*step(.66+.22*(mist-.5),k);
 let q=p+d.zy*1.23/max(.1,abs(d.x));let glow=exp(-10.*abs(q.y-2.84)-6.*abs(fract((q.x-sign(c.at.x)*12.-7.3)/1.8+.5)-.5));
 return vec4f(vec3f(.052,.103,.124)+vec3f(.42,.53,.59)*(bead+.22*trail)+vec3f(1.,.79,.42)*glow,.045+.14*mist+.16*rim+.24*g+.14*trail+.37*bead+.53*glow);}`

;$run.rule=2;$module("rainpane.js",$m,{"game":true});
