import{createImageBitmap,files}from"../../../../spawn/device/device.mjs";import{caught as $caught,held as $held,run as $run,woke as $woke}from"../../../../spawn/core/run.mjs";import{module as $module}from"../../../../spawn/core/world.mjs";import*as $m from"./maps.js";$run.rule=3;
const tree=new Map(),images=new Map()
export function picture(path,i,cb){
 const key=path+'#'+i
 if(tree.has(key)){cb(tree.get(key));return}
 files.bytes(path).then(bytes=>{
  const u=new DataView(bytes.buffer,bytes.byteOffset,bytes.byteLength),n=u.getUint32(12,true),g=JSON.parse(new TextDecoder().decode(bytes.subarray(20,n+20)))
  const seen=new Set();let k=0
  for(const im of g.images||[]){const v=g.bufferViews?.[im.bufferView],id=v?[v.buffer,v.byteOffset||0,v.byteLength].join(':'):im.uri
   if(seen.has(id))continue;seen.add(id)
   if(k++!==i)continue
   if(!v||v.buffer||g.buffers?.[0]?.uri||!['image/png','image/jpeg','image/webp'].includes(im.mimeType))break
   const start=n+28+(v.byteOffset||0),end=start+v.byteLength
   if(end>bytes.length)break
   const blob=new Blob([bytes.slice(start,end)],{type:im.mimeType}),url=URL.createObjectURL(blob);images.set(url,blob)
   if(tree.size>=3){const first=tree.keys().next().value;images.delete(tree.get(first));URL.revokeObjectURL(tree.get(first));tree.delete(first)}
   tree.set(key,url);cb(url);return
  }
  cb('')
 }).catch(()=>cb(''))
}


export async function channel(url,key,after){const $r=$run.rule,$t=$run.thing;try{
 try{
  const asset=images.get(url);if(!asset)return after('')
  const bitmap=$woke($held(),await $caught( createImageBitmap(asset),$r,$t))
  if(bitmap.width*bitmap.height>16777216){bitmap.close();return after('')}
  const canvas=new OffscreenCanvas(bitmap.width,bitmap.height),ctx=canvas.getContext('2d');ctx.drawImage(bitmap,0,0);bitmap.close()
  const image=ctx.getImageData(0,0,canvas.width,canvas.height),data=image.data;if(!data.some(x=>x)){after('');return}const i='rgba'.indexOf(key)
  for(let p=0;p<data.length;p+=4){if(i>=0)data[p]=data[p+1]=data[p+2]=data[p+i];data[p+3]=255}
  if(!data.some(x=>x)){after('');return}
  ctx.putImageData(image,0,0);const blob=$woke($held(),await $caught( canvas.convertToBlob({type:'image/png'}),$r,$t));after(blob.size?URL.createObjectURL(blob):'')
 }catch(e){after('')}
}finally{$run.rule=$r;$run.thing=$t}}

;$run.rule=2;$module("mods/hotmesh/maps.js",$m,{"game":true});
