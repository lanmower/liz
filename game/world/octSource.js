import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./octSource.js";$run.rule=3;

export function capture(source,clear=false){
 if(!source?.includes('fn vertex('))return source
 let start=source.indexOf('fn vertex('),stop=source.indexOf('fn fragment(',start),body=source.slice(start,stop),last=body.lastIndexOf('return c;')
 if(last<0||stop<0)return source
 let prefix=source.slice(0,start),suffix=source.slice(stop)
 
 body=body.replace(/(fn vertex\([^{}]+\{)/,`$1\n if(!isDepth_ && camera.fov>0. && octLive308(k)) {var empty:VertexOutput;return empty;}\n`)
 if(!clear)suffix=suffix.replace('fn fragment(', 'fn octPaint(')+`\nfn fragment(c:VertexOutput)->Painted_{return octPaint(c);}`
 return prefix+body+suffix+(clear?'':`
fn octPrint(c: VertexOutput) -> OctInk {
 let k=c.thing; let j=plate_job(k);if(j<.5){discard;}
 let pos=transpose(octFresh(k))*(c.at-toWorld(vec3f(),k))*(2./plate_width(k));
 let paint=octPaint(c);
 let n=normalize(paint.normal);let xyz=octFresh(k);
 let form=transpose(xyz)*n;
 let packed=octEncode(form);
 let finishCode=round(clamp(paint.roughness,0.,1.)*7.)+8.*round(clamp(paint.metalness,0.,1.)*7.)+64.*round(clamp(length(paint.emissive)/max(.001,length(paint.color)),0.,3.));
 return OctInk(vec4f(sqrt(max(vec3f(),paint.color)),1.),vec4f(packed,pos.z*.5+.5,finishCode/255.));
}`)
}

;$run.rule=2;$module("octSource.js",$m,{"game":true});
