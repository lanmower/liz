import{gpu}from"../../spawn/draw/gpu.mjs";import{havingAt as $havingAt,module as $module}from"../../spawn/core/world.mjs";import{run as $run,site as $site}from"../../spawn/core/run.mjs";import*as $m from"./plate.js";$run.rule=3;const $s0=$site("plate.js",11,0);

export const schema={index308:'u16',family308:'u32',slot:'u8',show:'u8',job:'u8',fresh:'vec3f',tangent:'vec3f',width:'f32',cells:'u16',side:'u16',mip:'u8',fade302:'u8',span:'f32',axis:'vec3f',right:'vec3f',token:'u32'}
export const local=true
export const bounds=4
export const vertexCount=6,instances='plate_cells'
export const capacity=64,edge=128,levels=8,batch=1
const stride=21845
let due=0,framing
const queue=new Uint32Array(batch*2),titles=new Uint32Array(capacity)
export const views308=$havingAt($s0, 'plate','at')
const entries308=new Float32Array(capacity*8)
export function record308(e){entries308.set([...e.cell.axis,e.group308,...e.localRight,e.token],e.slot*8);gpu.writeBuffer(entries308)}
export const buffers={octEntries308:entries308,octPick308:()=>1024*8,octQueue:queue,octTitles:titles,octStore:()=>capacity*stride*8}
export function submit(jobs){due=jobs.length;if(due){framing=jobs[0].frame;jobs.forEach(({slot,token},j)=>queue.set([slot,token],j*2));gpu.writeBuffer(queue)}}
export const textures={octTone:{format:'rgba8unorm',size:[128,128]},octForm:{format:'rgba8unorm',size:[128,128]},octZ:{format:'depth32float',size:[128,128]}}
function shoot(view,out){
 const [x,y,z,pitch,yaw,w]=framing||[0,0,3,0,0,3];out.at.space=1;out.at.x=x;out.at.y=y;out.at.z=z;out.rotation.x=pitch;out.rotation.y=yaw;out.rotation.z=0;out.fov=-1;out.size.x=out.size.y=w;out.size.z=4*w;out.resolution.x=out.resolution.y=128
}
const sizes=Array.from({length:levels},(_,i)=>edge>>i)
export const passes=[{label:'Held views',shader:'octPrint',camera:shoot,target:['octTone','octForm','octZ'],times:()=>+(due>0)},...sizes.map((n,i)=>({label:'Plate '+n,shader:'octReduce'+i,count:()=>due*n*n})),{label:'Publish plates',shader:'octPublish',count:()=>due},{label:'Current camera sides',shader:'octSelect308',count:()=>1024}]
export function ready(){return passes.every(p=>p.ran)}
export const shader=`
struct OctInk { @location(0) tone:vec4f, @location(1) form:vec4f }
var<storage,read> octQueue:array<vec2u>;
var<storage,read_write> octTitles:array<u32>;
var<storage,read_write> octStore:array<vec2u>;
struct OctView308 {axis:vec4f,right:vec4f}
var<storage,read> octEntries308:array<OctView308>;
var<storage,read_write> octPick308:array<vec2u>;
fn octSelect308(i:u32){
 if(i>=views308_count()){return;}
 let k=views308_k(i);let ix=u32(plate_index308(k));
 if(ix==0u||ix>=1024u||plate_show(k)<.5){return;}
 let eye=normalize(camera.at-toWorld(vec3f(),k));let family=plate_family308(k);
 var best=.993;var pick=vec2u(64u,0u);
 for(var j=0u;j<64u;j++){
  let data=octEntries308[j];if(data.axis.w!=family||family==0.){continue;}
  let token=u32(data.right.w);if(octTitles[j]!=token){continue;}
  let score=dot(rotate(data.axis.xyz,k),eye);
  if(score>best||(score==best&&token>pick.y)){pick=vec2u(j,token);best=score;}
 }
 octPick308[ix]=pick;
}
fn octLive308(k:Thing)->bool{
 let ix=u32(plate_index308(k));if(ix==0u||ix>=1024u||plate_show(k)<.5){return false;}
 let pick=octPick308[ix];if(pick.x>=64u){return false;}
 let data=octEntries308[pick.x];
 return pick.y==octTitles[pick.x]&&pick.y==u32(data.right.w)&&data.axis.w==plate_family308(k)&&dot(rotate(data.axis.xyz,k),normalize(camera.at-toWorld(vec3f(),k)))>.993;
}
fn octSlot308(k:Thing)->u32{return octPick308[u32(plate_index308(k))].x;}
fn octFrame(k:Thing)->mat3x3f{
 let data=octEntries308[octSlot308(k)];let d=rotate(data.axis.xyz,k);let r=rotate(data.right.xyz,k);return mat3x3f(r,cross(d,r),d);
}
fn octFresh(k:Thing)->mat3x3f{let d=plate_fresh(k);let r=plate_tangent(k);return mat3x3f(r,cross(d,r),d);}
fn octEncode(n:vec3f)->vec2f{let p=n/(abs(n.x)+abs(n.y)+abs(n.z)+.000001);return .5+.5*select(p.xy,(1.-abs(p.yx))*select(vec2f(-1),vec2f(1),p.xy>=vec2f()),p.z<0.);}
fn octNormal(uv:vec2f)->vec3f{let p=2.*uv-1.;let z=1.-abs(p.x)-abs(p.y);return normalize(vec3f(p-clamp(-z,0.,1.)*select(vec2f(-1),vec2f(1),p>=vec2f()),z));}
fn octBase(s:u32,n:u32)->u32{return s*${stride}u+(${edge*edge}u-n*n)*4u/3u;}
fn octReduce(i:u32,n:u32){
 let j=i/(n*n);let slot=octQueue[j].x;let q=i%(n*n);let xy=vec2u(q%n,q/n);let dest=octBase(slot,n)+q;
 if(n==${edge}u){let p=vec2i(xy);octStore[dest]=vec2u(pack4x8unorm(textureLoad(octTone,p,0)),pack4x8unorm(textureLoad(octForm,p,0)));return;}
 let at=octBase(slot,n*2u)+xy.x*2u+xy.y*4u*n;
 var rgb=vec3f();var coverage=0.;var weight=0.;var pivot=vec4f();var norm=vec3f();var z=0.;var total=0.;
 for(var t=0u;t<4u;t++){
  let a=octStore[at+t%2u+t/2u*2u*n];let p=unpack4x8unorm(a.x);let f=unpack4x8unorm(a.y);
  if(p.a>weight || (p.a==weight && f.z>pivot.z)){pivot=f;weight=p.a;}
  rgb+=p.rgb*p.rgb*p.a;coverage+=p.a;
 }
 if(coverage<.001){octStore[dest]=vec2u();return;}
 // Do not average the far wall of a hole onto the near rim.
 for(var t=0u;t<4u;t++){
  let a=octStore[at+t%2u+t/2u*2u*n];let f=unpack4x8unorm(a.y);
  let w=unpack4x8unorm(a.x).a*step(abs(f.z-pivot.z),min(.09,1.5/f32(n)));
  z+=w*f.z;norm+=w*octNormal(f.xy);total+=w;
 }
 let normal=select(octNormal(pivot.xy),normalize(norm),length(norm)>.001);
 octStore[dest]=vec2u(pack4x8unorm(vec4f(sqrt(rgb/coverage),max(.004,coverage*.25))),pack4x8unorm(vec4f(octEncode(normal),z/max(.001,total),pivot.w)));
}
${sizes.map((n,i)=>`fn octReduce${i}(i:u32){octReduce(i,${n}u);}`).join('\n')}
fn octPublish(j:u32){let q=octQueue[j];let top=octStore[octBase(q.x,1u)].x;
 // The last mip must carry both coverage and the paired form (depth + normal).
 let form306=octStore[octBase(q.x,1u)].y;
 octTitles[q.x]=select(2147483648u|q.y,q.y,(top>>24u)>0u && form306!=0u);}
// Four taps stay within this mip of this slot. Accumulate linear light
// with coverage before dividing, so empty texels never paint a black rim.
struct OctTap302 {rgb:vec3f,alpha:f32,normal:vec3f,z:f32,material:vec3f}
fn octTaps302(k:Thing,slot305:u32,uv:vec2f,n:u32,mode:u32)->OctTap302{
 let p=uv*f32(n)-.5;let lo=floor(p);let f=fract(p);let start=octBase(slot305,n);
 var t:OctTap302;
 for(var i=0u;i<4u;i++){
  let d=vec2f(vec2u(i%2u,i/2u));let xy=vec2u(clamp(lo+d,vec2f(),vec2f(f32(n)-1.)));
  let addr=start+xy.x+n*xy.y;let raw=unpack4x8unorm(octStore[addr].x);
  let b=1.-abs(d-f);let w=b.x*b.y*raw.a;t.alpha+=w;
  if(mode!=0u){t.rgb+=raw.rgb*raw.rgb*w;}
  if(mode!=2u && w>0.){
   let a=unpack4x8unorm(octStore[addr].y);t.z+=(a.z-.5)*w;
   if(mode==1u){let m=u32(round(a.w*255.));t.normal+=octNormal(a.xy)*w;
    t.material+=vec3f(f32(m&7u)/7.,f32((m>>3u)&7u)/7.,f32(m>>6u))*w;}
  }
 }
 return t;
}
fn octSample302(k:Thing,slot305:u32,uv:vec2f,mode:u32)->OctTap302{
 let n=u32(plate_side(k));let f=plate_fade302(k)/255.;let a=octTaps302(k,slot305,uv,n,mode);
 if(f<=0.||n<=1u){return a;}
 let b=octTaps302(k,slot305,uv,n/2u,mode);
 return OctTap302(mix(a.rgb,b.rgb,f),mix(a.alpha,b.alpha,f),mix(a.normal,b.normal,f),mix(a.z,b.z,f),mix(a.material,b.material,f));
}
fn octDepth(k:Thing,slot305:u32,uv:vec2f)->f32{let t=octSample302(k,slot305,uv,0u);return t.z/max(.001,t.alpha);}
const octDefault297 = vec3f(.82,.82,.82); // fixed diffuse studio fill, independent of sun and view
struct VertexOutput {at:vec3f,uv:vec2f,light:vec3f}
fn vertex(v:VertexInput,k:Thing,j:u32)->VertexOutput{
 var c:VertexOutput;if(isDepth_||camera.fov<0.||!octLive308(k)){return c;}
 let n=u32(sqrt(plate_cells(k))+.5);let slot305=octSlot308(k);
 c.uv=(vec2f(vec2u(j%n,j/n))+quad(v.vertexIndex%6u))/f32(n);
 // Project each lattice point from its actual capture depth. Extend depth
 // at silhouette vertices where the central sample hits clear background.
 var z=octDepth(k,slot305,c.uv);
 if(z==0.){let h=.53/f32(n);var w=0.;var sum=0.;
  for(var i=0u;i<4u;i++){
   let uv=c.uv+(vec2f(vec2u(i%2u,i/2u))*2.-1.)*h;
   let level=u32(plate_side(k));let p=vec2u(clamp(uv*f32(level),vec2f(),vec2f(f32(level-1u))));
   let a=octStore[octBase(slot305,level)+p.y*level+p.x];
   let alpha=unpack4x8unorm(a.x).a;w+=alpha;sum+=(unpack4x8unorm(a.y).z-.5)*alpha;
  }z=sum/max(.001,w);
 }
 c.at=toWorld(vec3f(),k)+octFrame(k)*vec3f(c.uv.x-.5,.5-c.uv.y,z)*plate_span(k);
 if(plate_show(k)>2.5){c.light=octDefault297;}return c;
}
fn castShadow(c:VertexOutput)->bool{return false;}
fn fragment(c:VertexOutput)->vec4f{
 let k=c.thing;let fixedLight=plate_show(k)>2.5;
 // Stable interleaved gradient noise. One bilinear level per distant pixel,
 // chosen in proportion to fractional LOD. No changing frame seed.
 let pixel302=floor(vec2f(c.pixel.xy));
 let xi=fract(52.9829189*fract(dot(pixel302,vec2f(.06711056,.00583715))));
 let eta=fract(52.9829189*fract(dot(pixel302.yx+17.,vec2f(.06711056,.00583715))));
 let slot305=octSlot308(k);let axes=octFrame(k);
 let center=toWorld(vec3f(),k);let scale307=max(.001,plate_span(k));
 let pt=transpose(axes)*(c.at-center)/scale307;
 let ray=transpose(axes)*(camera.at-c.at)/scale307;
 let slope=vec2f(ray.x,-ray.y)/max(.001,ray.z);
 var uv=c.uv;let n=u32(plate_side(k));
 // Refine the coarse triangle intersection along this pixel's actual eye ray.
 // Reject disocclusion leaps instead of pulling a far wall across a rim.
 for(var i=0u;i<select(2u,1u,fixedLight);i++){
  let p=vec2u(clamp(uv*f32(n),vec2f(),vec2f(f32(n-1u))));
  let a=octStore[octBase(slot305,n)+p.y*n+p.x];if((a.x>>24u)==0u){break;}
  let z=unpack4x8unorm(a.y).z-.5;
  let offset=slope*(z-pt.z);if(dot(offset,offset)>.0036){break;}
  uv=c.uv+offset;
 }
 if(any(uv<vec2f())||any(uv>vec2f(1.))){discard;}
 var t:OctTap302;
 if(fixedLight){let m=select(n,max(1u,n/2u),xi<plate_fade302(k)/255.);t=octTaps302(k,slot305,uv,m,2u);}
 else{t=octSample302(k,slot305,uv,1u);}
 let side=plate_side(k);let threshold=mix(min(.38,side*.03),min(.38,max(1.,side*.5)*.03),plate_fade302(k)/255.);
 if(t.alpha<threshold*(.91+.18*eta)){discard;}
 let color=t.rgb/t.alpha;
 if(fixedLight){return vec4f(fogged(color*c.light,c.at),1.);}
 let normal=axes*select(vec3f(0,0,1),normalize(t.normal),dot(t.normal,t.normal)>.000001);
 let m=t.material/t.alpha;
 // Refine the receiver beyond the triangle lattice.
 // Recover the original orthographic surface in the capture frame instead.
 let span304=plate_span(k);let center304=toWorld(vec3f(),k);
 let pos304=center304+axes*vec3f(uv.x-.5,.5-uv.y,t.z/t.alpha)*span304;
 // Half a depth bin plus a small continuous footprint allowance.
 let tex304=exp2(plate_fade302(k)/255.)/side;
 let bias304=span304*(.0022+min(.014,.45*tex304));
 let receiver304=pos304+normal*bias304;
 return vec4f(pbr(color,receiver304,normal,max(.05,m.x),m.y,color*m.z),1.);
}`

;$run.rule=2;$module("plate.js",$m,{"game":true});
