import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./relief.js";$run.rule=3;
import {material as base} from "./mesh/mesh.js"
function profile(k,url){
 if(k==='walkPea'||k==='bellEarth'||k==='bellGravel')return [0,0]
 let n=k+' '+(typeof url==='string'?url:'')
 if(/iron|metal|brass|tin|wrought|patina|^bi /i.test(n))return [0,0]
 if(/brick|^bb /i.test(n))return [.058,.026]
 if(/stone|slab|rock|graveAsh|^bs |gravel|shale|bark/i.test(n))return [.038,.019]
 if(/cloth|velvet|veil|fabric|canvas|^bv /i.test(n))return [.011,0]
 return [/wood|oak|walnut|^b[ow] /i.test(n)?.014:.008,0]
}
export function material(s={},t={},a,e={}){
 const list=Object.entries(s).map(([k,u])=>profile(k,u))
 if(!list.length)return base(s,t,a,e)
 const depth=list.map(([r],i)=>`case ${i+1}:{reachR=${r}.0f;}`.replace(/(\.\d+)\.0f/,'$1f')).join(' ')
 const shell=list.map(([,r],i)=>r?`case ${i+1}:{edgeR=${r}f;}`:'').join(' ')
 const run=`var hitR=c;var cavityR=1.;var reachR=0.;var depthR=0.;
 switch(${Object.values(t||{}).some(v=>v.surface)?'coat_':'raw_'}){${depth}default:{}}
 let viewR=camera.at-c.at;let distR=length(viewR);let rayR=viewR/max(.001,distR);let slopeR=abs(dot(rayR,normal));
 let motionBudget=1.-smoothstep(.08,.53,camera.detail);
 let traceQuality=select(.42,.04,gpuBenchmark>3.);
 let fadeR=(1.-smoothstep(1.7+2.3*traceQuality-.45*motionBudget,4.+10.*traceQuality-1.25*motionBudget,distR))*smoothstep(.065,.34,slopeR)*(.58+.42*traceQuality);
 let spanR=min(reachR,.048*tileR)*reliefGain.x*fadeR;
 if(phonePath.x<.5 && wears_ && spanR>.00012 && spanR*pixels(1.,c.at)>.32+.27*motionBudget){
 let dirR=select(rayR,rayR*c.axes,has(c.thing));var seenR=c;seenR.normal=normal;
 let surfR=surfaceAt(seenR);let nnR=surfR.normal;
 let frameR=surfacePlane_(nnR);let pushR=(nnR*dot(dirR,nnR)-dirR)*spanR/max(.34,slopeR);
 let layerR=meshFirst_()+worn-1;
 let uvR=vec2f(dot(c.local,frameR.x),dot(c.local,frameR.y))/tileR+surfaceWarp_(layerR,surfR,c.local,tileR);
 let dvR=vec2f(dot(pushR,frameR.x),dot(pushR,frameR.y))/tileR;
 let lodR=max(1.55,log2(max(1.,f32(textureDimensions(surfaces_color).x)/max(1.,pixels(tileR,c.at)*max(.32,slopeR))))+.45);
 let stepsR=select(2.,6.,traceQuality>.45);var loR=0.;var hiR=1.;var aboveR=1.;var belowR=0.;
 for(var jR=0;jR<=i32(stepsR);jR++){
 let fR=f32(jR)/stepsR;let hR=textureSampleLevel(surfaces_color,repeatSampler,uvR+dvR*fR,layerR,lodR).a;
 let gapR=1.-smoothstep(.12,.88,hR)-fR;
 if(gapR<=0.){hiR=fR;belowR=gapR;break;}loR=fR;aboveR=gapR;}
 for(var refineR=0;refineR<select(0,2,traceQuality>.45);refineR++){
 let midR=.5*(loR+hiR);let gR=1.-smoothstep(.12,.88,textureSampleLevel(surfaces_color,repeatSampler,uvR+dvR*midR,layerR,lodR).a)-midR;
 if(gR>0.){loR=midR;aboveR=gR;}else{hiR=midR;belowR=gR;}}
 let hitT=mix(loR,hiR,aboveR/max(.0001,aboveR-belowR));
 hitR.local+=pushR*hitT;depthR=min(.017,spanR*hitT/max(.34,slopeR));
 cavityR=1.-min(.62,spanR*21.)*hitT*hitT;
 }`
 let out=base(s,t,a,{...e,fragment:(e.fragment||'')+'\n s.color*=cavityR;s.roughness=min(1.,s.roughness+depthR*2.);'})
 let pos=out.indexOf('if (wears_) { let s = surface');if(pos<0)return out
 let chunk=out.slice(pos), tile=chunk.split('worn - 1, c, ')[1].split(');')[0].replace(/, [0-9.]+f(?:, c\.fiber_)?$/,'')
 out=out.slice(0,pos)+`let tileR=${tile};`+run+chunk.replace('worn - 1, c, ','worn - 1, hitR, ')
 
 if(shell.trim())out=out.replace('c.material = v.material;',`c.material = v.material;
 let idR=i32(round(v.material.z*255.));var edgeR=0.;switch(idR){${shell} default:{}}
 let shellR=edgeR*reliefGain.x*smoothstep(.08,.41,camera.detail);
 if(phonePath.x<.5 && shellR>.00005){
 let indexR=meshFirst_()+idR-1;let mapR=surfaceFours_[indexR>>2u][indexR&3];
 let qR=select(c.at,v.at*rowSize_(),has(k));
 let aR=textureSampleLevel(surfaces_color,repeatSampler,qR.zy*.79,mapR,2.5).a;
 let bR=textureSampleLevel(surfaces_color,repeatSampler,qR.xz*.79,mapR,2.5).a;
 let dR=textureSampleLevel(surfaces_color,repeatSampler,qR.xy*.79,mapR,2.5).a;
 let deltaR=(smoothstep(vec3f(.17),vec3f(.83),vec3f(aR,bR,dR))-.5)*shellR;
 c.at+=select(deltaR,rotate(deltaR,k),has(k));}`)
 return out
}

;$run.rule=2;$module("relief.js",$m,{"game":true});
