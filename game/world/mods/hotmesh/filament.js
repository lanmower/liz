import{gpu}from"../../../../spawn/draw/gpu.mjs";import{run as $run}from"../../../../spawn/core/run.mjs";import{module as $module}from"../../../../spawn/core/world.mjs";import*as $m from"./filament.js";$run.rule=3;

export const local=true
export const schema={count:'u32'}
export const vertexCount=6
export const instances='mods_hotmesh_filament_count'
export const pointerEvents='none'
export const bounds=12
const cap=36000,edges=new Float32Array(cap*8)
export const buffers={hmWires:edges}
let written=0
export function wireOff(){written=0}
export function wireOn({P,T},axis){
 let lo=Infinity,hi=-Infinity
 for(let i=1;i<P.length;i+=3){lo=Math.min(P[i],lo);hi=Math.max(P[i],hi)}
 let x1=Infinity,x2=-Infinity,z1=Infinity,z2=-Infinity
 for(let i=0;i<P.length;i+=3){x1=Math.min(x1,P[i]);x2=Math.max(x2,P[i]);z1=Math.min(z1,P[i+2]);z2=Math.max(z2,P[i+2])}
 const mx=(x1+x2)/2,mz=(z1+z2)/2
 if(!(hi>lo))throw Error('height')
 const inv=1/(hi-lo),mid=(lo+hi)*.5,known=new Set(),vertices=P.length/3
 const vertex=j=>{edges[written++]=(axis?axis*(P[j*3+2]-mz):mx-P[j*3])*inv;edges[written++]=(P[j*3+1]-mid)*inv;edges[written++]=(axis?-axis*(P[j*3]-mx):mz-P[j*3+2])*inv;edges[written++]=1}
 written=0
 for(let i=0;i<T.length;i+=3)for(let n=0;n<3;n++){
  const a=T[i+n],b=T[i+(n+1)%3],id=Math.min(a,b)*vertices+Math.max(a,b)
  if(known.has(id))continue
  if(written>=edges.length||!(a<vertices&&b<vertices))throw Error('limit')
  vertex(a);vertex(b);known.add(id)
 }
 if(written)gpu.writeBuffer(edges,0,written*4)
 return written/8
}
export const shader=`
var<storage,read> hmWires:array<vec4f>;
struct VertexOutput { at:vec3f }
fn vertex(v:VertexInput,k:Thing,i:u32)->VertexOutput{
 let p=toWorld(hmWires[2u*i].xyz,k);let q=toWorld(hmWires[2u*i+1u].xyz,k);
 let j=v.vertexIndex%6u;
 let end=select(p,q,j==1u||j==2u||j==4u);
 let side=select(-1.,1.,j==2u||j==4u||j==5u);
 let sight=camera.at-end;
 let across=cross(q-p,sight);
 let stroke=across/max(length(across),1e-9)*side*length(sight)*.00042;
 return VertexOutput(end+stroke+sight*.00066);
}
fn fragment(c:VertexOutput)->vec4f{return vec4f(.1,.93,.65,1.);}
fn castShadow(c:VertexOutput)->bool{return false;}
`

;$run.rule=2;$module("mods/hotmesh/filament.js",$m,{"game":true});
