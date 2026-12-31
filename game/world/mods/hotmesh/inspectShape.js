import{run as $run}from"../../../../spawn/core/run.mjs";import{module as $module}from"../../../../spawn/core/world.mjs";import*as $m from"./inspectShape.js";$run.rule=3;export function mul(a, b) { const o = new Array(16); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { let s = 0; for (let k = 0; k < 4; k++) s += a[k * 4 + j] * b[i * 4 + k]; o[i * 4 + j] = s; } return o; }
export function trs(n) {
  if (n.matrix) return n.matrix;
  const [x, y, z, w] = n.rotation || [0, 0, 0, 1], [sx, sy, sz] = n.scale || [1, 1, 1], [tx, ty, tz] = n.translation || [0, 0, 0];
  return [(1 - 2 * (y * y + z * z)) * sx, 2 * (x * y + z * w) * sx, 2 * (x * z - y * w) * sx, 0,
    2 * (x * y - z * w) * sy, (1 - 2 * (x * x + z * z)) * sy, 2 * (y * z + x * w) * sy, 0,
    2 * (x * z + y * w) * sz, 2 * (y * z - x * w) * sz, (1 - 2 * (x * x + y * y)) * sz, 0, tx, ty, tz, 1];
}


export function measureShape(bytes){
 const dv=new DataView(bytes.buffer,bytes.byteOffset,bytes.byteLength)
 const len=dv.getUint32(12,true)
 if(dv.getUint32(0,true)!==0x46546c67||dv.getUint32(4,true)!==2||dv.getUint32(8,true)!==bytes.byteLength||dv.getUint32(16,true)!==0x4e4f534a||len>bytes.byteLength-20)throw Error('header')
 const g=JSON.parse(new TextDecoder().decode(bytes.subarray(20,20+len)))
 const lo=[Infinity,Infinity,Infinity],hi=[-Infinity,-Infinity,-Infinity],seen=new Set(),sides=[]
 const visit=(i,m)=>{
  if(seen.has(i))throw Error('tree')
  seen.add(i)
  const n=g.nodes[i],w=mul(m,trs(n))
  if(g.skins?.length && /(left|right)(shoulder|arm|upperarm)$/i.test(n.name||''))sides[/left/i.test(n.name)?0:1]=[w[12],w[14]]
  if(n.mesh!==undefined)for(const p of g.meshes[n.mesh].primitives){
   const a=g.accessors[p.attributes.POSITION]
   if(!a?.count||!a.min||!a.max)continue
   for(let k=0;k<3;k++){
    let low=w[12+k],high=low
    for(let j=0;j<3;j++){
     const v=w[j*4+k],u=v*a.min[j],z=v*a.max[j]
     low+=Math.min(u,z);high+=Math.max(u,z)
    }
    lo[k]=Math.min(lo[k],low);hi[k]=Math.max(hi[k],high)
   }
  }
  for(const c of n.children||[])visit(c,w)
 }
 const I=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]
 for(const n of g.scenes[g.scene||0].nodes)visit(n,I)
 const [x,y,z]=hi.map((v,i)=>v-lo[i])
 if(!(y>0)||!Number.isFinite(Math.hypot(x,y,z)))throw Error('bounds')
 const flat=y<.35*Math.max(x,z),endOn=z>1.45*Math.max(x,y)
 const tilt=flat?.62:endOn?.25:.12,angle=Math.PI-(endOn?1.06:flat?.52:.24)
 const across=Math.hypot(x,z),tall=y*Math.cos(tilt)+across*Math.sin(tilt)
 const span=Math.max(tall,across),fit=.84*y/span
 
 const axis=sides[0]&&sides[1]?Math.atan2(sides[1][1]-sides[0][1],sides[0][0]-sides[1][0]):0
 const origin=lo.map((v,i)=>-(v+hi[i])/(2*y)),ax=Math.round(Math.sin(axis)),az=Math.round(Math.cos(axis))
 const basis=Math.abs(ax)===1&&az===0?ax:0
 if(basis)[origin[0],origin[2]]=[-basis*origin[2],basis*origin[0]]
 return {fit,angle,tilt,y,axis:basis,origin,rig:!!g.skins?.length,clips:g.animations?.length||0}
}

;$run.rule=2;$module("mods/hotmesh/inspectShape.js",$m,{"game":true});
