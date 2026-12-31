import{gpu,mainCamera}from"../../spawn/draw/gpu.mjs";import{destroy,drop as $drop,havingAt as $havingAt,later as $later,module as $module,spawnAt as $spawnAt,time}from"../../spawn/core/world.mjs";import{me}from"../../spawn/net/players.mjs";import{canvas}from"../../spawn/device/device.mjs";import{run as $run,site as $site}from"../../spawn/core/run.mjs";import*as $m from"./veil.js";$run.rule=3;const $s0=$site("veil.js",339,0),$s1=$site("veil.js",343,1),$s2=$site("veil.js",346,2),$s3=$site("veil.js",358,3),$s4=$site("veil.js",381,4),$s5=$site("veil.js",387,5);import {hush as entryHush} from "./threshold.js"
let balance,requesting=false
function leanStart(){
 if(requesting||balance)return
 requesting=true
 $later("ww/balance.js", () => import("./ww/balance.js")).then(net=>{balance=net.balance},()=>{requesting=false})
}
export const local=true
export const schema = 'bool'
import {packed,names,parents,pivots} from "./veilData.js"
export const textures={starePlate:{source:"cdn/value.f03a9d93989913dc5daa0ae7a5e80a3a1a8375d23bb00d45c40888b7e1407ef3.png"},dermalScan:{source:"cdn/value.80347663dededf9b1676ce80743da96630bee89e18af1fe52c06553527c23800.png"},quietFace:{source:"cdn/image-u61upy6zv.webp"},cryFace:{source:"cdn/image-u1hxot8he.webp"},veilColor:{source:'cdn/value.903567e3c593323d9f0fb98c9571c87bfb8ee72b2e90824eaebd90bac98e2e30.png'}}
export const attributes={uv:'float32x2',joint:'uint8x4',mass:'unorm8x4',velvetN:'float32x3'}
export const bounds=4
const mats=new Float32Array(65*16)
const stare=new Float32Array(4)
const possession=new Float32Array(4)
export const buffers={possession,veilSkin:mats,veilStare:stare}

function notice(t,dt){
 const c=mainCamera;if(!c?.at)return
 const a=t.rotation.y,C=Math.cos(a),S=Math.sin(a),dx=c.at.x-t.at.x,dz=c.at.z-t.at.z,j=39*16
 const x=C*dx-S*dz-mats[j+12],y=c.at.y-t.at.y-mats[j+13],z=S*dx+C*dz-mats[j+14]
 const dot=i=>x*mats[j+i]+y*mats[j+i+1]+z*mats[j+i+2]
 const u=dot(0),v=dot(4)-1.572,w=-dot(8)-.14,d=Math.hypot(u,v,w)||.01
 const watching=d<3.6 && w/d>.31 && c.at.space===t.at.space
 const damp=(i,v,r)=>stare[i]+=(v-stare[i])*(1-Math.exp(-r*dt))
 damp(0,Math.max(-.88,Math.min(.88,-u/d*1.7)),16);damp(1,Math.max(-.46,Math.min(.46,-v/d*1.45)),16)
 damp(3,watching?1:0,watching?2.1:1.1)
 damp(2,stare[3]>.68?1:0,watching?1.36:2.5)
 t.recognition=stare[2];gpu.writeBuffer(stare)
}

function bindHem(u,f,N){
 const mask=atob("VVgAAAAAAAKqUAAAAAAABVQAAABYAAAAAAAAJAAAAAAloAAAAAAAAAACQAAAAAAAIAAAAAAAAACWgAAAAAAKgAAAAAClaAAAAAAKlVVQAAAAAAAAAAAAqWlAAAAAAAAAqpQAAAAAAAAAACqmQAAAAAAAAAqqAAAAAAAAKVVoAAAAAAAAAABAAAAAAAAAAApVVAAAAAAAAAAAAAAAJqgAAAAAAAAAAAAAABaWgAAAAAAAAABVAAAAAAAmAAAAAAAAAAAAAqqVgAAAAAAAAqlAAAAAAAAAACqagAAAAAAAApgAAAAAAAAAACqgAAAAAAAAAaAAAAAAAAABAAAAAAAAAAACQAAAAAAAllAAAAAAAAACWpAAAAAAAAKoAAAAAAAlgAAAAAACqAAAAAAAAaAAAAAABWqAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAAAAAAAkAAAAAAAAAABqoAAAAAAAAAKqAAAAAAAAAAAAAAAAKAAAAAAAAAABVWAAAAAAAAAAoAAAAAAAAAAAqAAAAAAAAAAABAAAAAAAAAAAAAACgAAAAAAAAAAAACYAAAAAAAAAAAAKVAAAAAAAAAAAAAAAAAAAJAAAAAAAAAAACUAAAAAAAAAABWoAAAAAAAAAAAACaAAAAAAAAAAAAKlWqAAAAAAAAAAACAAAAAAAAAAKWAAAAAAAAAAAAAoAAAAAKloAAAAAKqlAAAAAgAAAAJgAAAAAACYAAAAAAAAAAGgAAAAAAmAAAACkAAABgAAAAAAAZAAAAJUAAAACVqAAAAAAAAAAAlUAAAAAAFAAAKpVWqUAAAAAAFVAAAAAAApUAAAAAAKVAAAABVQAAAFVVAAAJVWBVVaAAABVVAAAAAAAApVVaAAAAAAJVagAAAAAAFQAAACpQFQAAAACqAAAAAKQAAAACVAAAAKoAAKqpAAAAAAAAAEAAAABoAABoAAACoAAACmgAAAAQAAAAAAABQAAAAAAkAAAAAAAABQAAAAKQAAAACVQAAAAAAAAAAJVAAAACVQAAAAAAAApVAAAAAAAAAAAAlVVaAAAAAAAApVVQAAAAAAAAVQAAAAAAJVVQAAAAAAAApUAAAAAAAAqVVQAAAAAAAAAAAClVQAAAAAAAAqlVVUAAAAAAAAAAAAqlVQAAAAAAAAAAACpAAAAAlQAAAAAAAAAACoAAAAAqqAAAAAAAAAqoAAAAAAAAAAAQAAAAAAAAAEAAAAAAAAAAAAAAAAAAAAKlAAAAAAAAAAAAIAAAAAAAAAAAJUAAAAAAAAAAACgAAAAAAAAAAAAAAAAAAFQAAAAAAAAAAKQAAAAAAAAAAAAAAAAKqgAAAAAAAAAAAAAAAAAAAAAAAoAAAAAAAAAlQAAAAAAAkAAAAAAAqkAAAAAAAAAACkAAAAAAKVQAAAAAAAAAAKqVAAAAAAAAAAAAAAAAAAACqVAAAAAAAAAAAAqqlVAAAAAAAAAAAAAAAAAAAACqlVQAAAAAAAAACqqgAAAAAAAAAAAqqqlVVQAAAAAAAAAAAAAAAAAqqqQAAAAAAAAAAAAAAAACqqqpVQAAAAAAAAAAAAAAAAAAAACqqqqUAAAAAAAAAAAAAAAAAAAAAFVAAAAAAAAAAAAAAAAAAAAAqqpVAAAAAAAAAAAAAAAAAAAKqpUAAAAAAAAAAAAAAAAAAAAAAAAKqqqUAAAAAAAAAAAAAAAAAKqqqkAAAAAAAAAAAAAACqqqVVQAAAAAAAAAAAAAAqqqAAAAAAAAAAAAAAAAAKqqpVAAAAAAAAAAAAAqqVVQAAAAAAAAAAAAAAAAACqqqVUAAAAAAAAAAAAAAAAAAqqqpUAAAAAAAAAACqqlVUAAAAAAAAAAqqqpVQAAAAAAAAAAAAKqqqpVUAAAAACqqqqVVQAAAAAAAAKqqqqpVVUAAAAAAAAAAAqqVUAAAAAAAAAAAAAAqpVAAAAAAAAAAAAqqqqqpVVUAAAAAAAAAAAAAAAAqqqqqpVVQAAAAAAAAAAAAAqqqqVVQAAAAAAAAAKqpVQAAAAAAAAAAAAqqqVVVAAAAAAAAAAAAACqpVUAAAAAAAAAAAAqqqqVVVAAAAAAAAAqqlVUAAAAAAAAAqqqqqVAAAAAACqqlVVVQAAAACqqqqqqpVVQAAAAAAKqqqqVVVUAAAAAAAACqqqVVAAAAAAAAAAACqqpVVQAAAKqVUAAAAAACqlQAAAAAAAAAqqpVUAAAAAAAAAACqlQAAAAAAAAAAqQAAAAACqpUAAAAAAAqqqUAAAAAAAAAAAACqqVAAAAAAAAAAAKqqqVQAAAAAAAAKqUAAAAAAAACqqqqAAAAAAACqqqAAAAAqqpQAAAqqpUAAAAAqqqqUAAAqpVQAAACqQAAAAKqpAAACkAKVAAAAAqoAAACpUAAAAACqQAAAAAqqpVAAAACqqpVAAAAACqqpQAAAAAAACqqVAAAAAAAAAKqpUAAAAAAAAKVAAAAAAAAKlVAAAAAAAAAAApQAAAAAFVQAAAAAAAAACpVAAAAAAAAAJQAAKQAAAACqqlUAAACqlVUAAAAACkAAAAAClVAAAABAAAAAAAAACVVAAAAKpUAAAFQAAVAAAQAAAEAAAUAAAAAAAAAAAAUAAAClVQAAAAAAABVqAAAAAAABAAAAAAkAAAAAAAAAAAAAAAlYAAAAAAAAAAAAAAAAAAVAAAAAgAAAAAAAAAlAAAAAkAAAAAAACkAAAAAAAABYAAAAAAAAKWAAAAAAAAAClaAAAAAKgAAAAAAAAAAAAgAAAAAAACgAAAAAAAABWgAAAAAAAAAAAKVaAAAAAAACpYAAAAAAKpVoAAAAAAAACqaAAAAAAAAAAAqAAAAAAAAAlpYAAAACAAAAAAJUAAAAAKQAAAAAAAAAAAAAFUAAAAAAAJAAAAAAClVAAAAAIAAAAAAAAIAAAAACWoAAAAAApAAAAAAACqlqAAAAAAAAAAlVAAAAAAApVAAAAAAAJAAAAAAAAAClaoAAAAACaAAAAAAAqgAAAAAAVVUAAAAAAAAAACVAAAAAAAAAKQAAAAAAAAKUAAAAAApqAAAAAAAACqVoAAAAAAAAACpYAAAAAAAVoAAAAAAAAAkAAAAAKmAAAAAAAAAAVkAAAAAAAAAKAAAAAAAAAAAAAAJUAAAAAACgAAAAAAAgAAAAqpUAAACaZAAAAAAACkAAAACgAAACmlaoAAAAAAApQAKpUAAKlQAAAKUACpVWAAACVVQAACqVUAAKVVAACVQAAAAAKlVUAAAACqqVAAAAqqpVVAAAAJVQAJVAAAAACqlUAAAAqVAAAAqqQAAABVVAAAKVVQAACgAABagAAAAClpAAAAAUAAAKqUAAApUAAAAAACqoAAAAgAAFgAAqUAAAAAAAAAAAAAAAAAAAAAAAAAAFQAABAAAAAAAFAAAAAAAAAAAAAAAAAAAABAAAAAAAAAQAAAAAAABQAAAAAAABAAAAAAAFAAAABAAAAAAAAAAAAAAAAFAAAAQAAAAQAAUAAAUAAAAAAAAAAAAAAAAAUAAAAAAAFQAAAAAAAAAAAAAAAAAAAAAAAAAABUAAAAAAAAAAAAAAAAAAAABAAAAAAAQAAAAAFAAAAAAAQAAAAAAAAAAUAAAAAAABUAAAAAEAAAABAAAAAFAAAABQAAVQAAAAAAFVUAAAAAAAAVVQAAAFVUAAFVQAAAAAAAVAAAAAAAAAAAAVUAAAAAAAAAAAAAAFUAAAAQAAAAAAAVQAAAAAAABVQAAAAAFAAAAAAAAUAAAAAAAAAAAAAAAFAAAAAAUABVAABVQAAFBVQAAAAUAAAAAAFABVQAAABUAABVVAAAAVVVAAAVQAAABVUAABQAAAAVQAAAAFVQAFVVVAAAAAAAAVQBAAAAFUABVQVUBQFQQVRFVUBVRVBVVRUAVVUVVFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVA==")
 const smooth=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)}
 for(let i=0;i<N;i++){
   const region=(mask.charCodeAt(i>>2)>>(6-2*(i%4)))&3
   if(!region)continue
   const y=f[i*3+1],x=f[i*3+2],j=N*20+i*4,w=j+4*N
   let bones,blend
   if(region===2){
     const a=x<0?1:6,knee=smooth((y-.404)/.165),foot=1-smooth((y-.055)/.104)
     bones=[a,a+1,a+2,0];blend=[knee,1-foot-knee,foot,0]
   }else{
     
     const side=.07+.86*smooth(.5+x/.42),bend=.68*(1-smooth((y-.21)/.36))
     bones=[1,2,6,7];blend=[(1-side)*(1-bend),(1-side)*bend,side*(1-bend),side*bend]
   }
   u.set(bones,j);let sum=0
   for(let k=0;k<4;k++){const weight=Math.round(255*blend[k]);u[w+k]=weight;sum+=weight}
   u[w+blend.indexOf(Math.max(...blend))]+=255-sum
 }
}
export function mesh(m){const raw=atob(packed),u=new Uint8Array(raw.length);for(let i=0;i<u.length;i++)u[i]=raw.charCodeAt(i);let f=new Float32Array(u.buffer,0,11895*5),N=11895
bindHem(u,f,N)
porcelain(m,u,f,N)}
import {porcelain} from "./porcelain.js"
export const shader=`var<uniform> veilStare:vec4f;
// Lift the cheek and pull on the mouth corner, leaving the nose fixed.
fn rictus(p:vec3f,uv:vec2f)->vec3f{
 let a=abs(p.x);let r=vec2f((a-.027)/.023,(p.y-1.514)/.021);
 let strength=select(0.,veilStare.z*exp(-dot(r,r)),uv.x>2.);
 return p+strength*vec3f(p.x*.086,.003-.0026*sign(p.x),-.001);
}

var<uniform> possession:vec4f;
var<storage,read> veilSkin:array<mat4x4f>;
struct VertexOutput{at:vec3f,uv:vec2f,bindPt:vec3f,softN:vec3f}
fn vertex(v:VertexInput,k:Thing)->VertexOutput{
 let j=v.joint;let w=v.mass;let M=veilSkin[j.x]*w.x+veilSkin[j.y]*w.y+veilSkin[j.z]*w.z+veilSkin[j.w]*w.w;
 var pose=rictus(v.at,v.uv);
 // Rest-space puckering follows the skinned hem, including its shadow.
 let hem=smoothstep(.17,.32,v.at.y)*(1.-smoothstep(.73,.94,v.at.y))*(1.-smoothstep(.32,.38,abs(v.at.x)));
 let fold=sin(v.at.x*78.+v.at.z*54.+sin(v.at.y*17.));
 pose+=vec3f(v.at.x,0.,v.at.z)*(.039*fold*hem*reliefGain.x);
 let q=M*vec4f(pose,1.);return VertexOutput(toWorld(q.xyz/max(.01,q.w)/vec3f(size_x(k),size_y(k),size_z(k)),k),v.uv,v.at,rotate((M*vec4f(v.velvetN,0.)).xyz,k));}
fn uncovered(p:vec3f)->bool{
 let r=length((p.xy-vec2f(0.,1.552))/vec2f(.081,.115));
 let throat=length((p.xy-vec2f(0.,1.474))/vec2f(.043,.059)); return (r>1. || p.z>-.075) && (throat>1. || p.z>-.035);
}
fn keep(c:VertexOutput)->bool{return c.uv.x< -3. || c.uv.x>2. || uncovered(c.bindPt);}
fn sablePortrait(p:vec3f,uv:vec2f,cry:f32)->vec4f{
 let cloth=select(veilColor(uv).rgb,vec3f(.13,.11,.10),uv.x>2.);
 let grey=dot(cloth,vec3f(.34,.52,.14));
 let crown=smoothstep(1.32,1.48,p.y);
 let gown=mix(cloth,.93*vec3f(1.,.967,.87)*pow(grey,.83),.94);
 let wet=smoothstep(.16,.51,p.y);
 let base=mix(gown*mix(vec3f(.24,.20,.195),vec3f(.48,.47,.46),wet),vec3f(.17,.19,.23)*grey,crown);

 // Dorsal skin and keratin stay on the solved hand in both forms.
 let st=vec2f(-p.x/.206,(1.572-p.y)/.249);
 let a=quietFace((vec2f(266.,132.)+st*vec2f(133.,220.))/vec2f(512.,287.)).rgb;
 let b=cryFace((vec2f(666.,217.)+st*vec2f(198.,274.))/vec2f(1344.,756.)).rgb;
 let mask=select(0.,1.-smoothstep(.328,.478,length(st-vec2f(0.,.006))),uv.x>2.);
 // Use the sharper reference for nostrils and tear trails. Shared jaw in every state.
 let noseUV=vec2f(667.,217.)+vec2f(st.x*243.,st.y*285.);
 let fine=cryFace(noseUV/vec2f(1344.,756.)).rgb;
 let chin=smoothstep(.158,.192,st.y);
 let cheek=abs(st.x);
 let foundation=mix(min(vec3f(.7),a*2.55),fine*.55,smoothstep(.018,.102,st.y)*(1.-smoothstep(.15,.197,st.y)));
 let pallor=vec3f(.26,.213,.207)*(.96-.64*smoothstep(.08,.36,cheek)-.34*smoothstep(.28,.39,st.y));
 let oldSkin=mix(foundation,pallor,chin*(1.-smoothstep(.245,.32,cheek)));
 let sy=st.y;
 let photoY=.378+sy*1.76+.036*smoothstep(.145,.236,sy)-.86*max(0.,sy-.246);
 let photoX=.5+st.x*mix(1.145,1.073,smoothstep(.04,.18,sy));
 let scan=dermalScan(vec2f(photoX,photoY)).rgb;
 let scanMask=(1.-smoothstep(.32,.393,cheek))*(1.-smoothstep(.281,.35,sy));
 let bottom=mix(oldSkin,scan*vec3f(.59,.64,.69),scanMask*.93);
 let lipX=cheek/.136;
 let seam=st.y-.236+.012*lipX*lipX+.005*exp(-pow(abs(lipX-.28)*6.,2.));
 let taper=1.-smoothstep(.62,1.09,lipX);
 let mouth=mix(bottom,vec3f(.097,.054,.057),taper*(1.-smoothstep(.011,.032,abs(seam))));
 let crease=taper*(1.-smoothstep(.002,.008,abs(seam)));
 let resting=mix(mouth,vec3f(.008,.004,.006),crease)+vec3f(.066,.044,.04)*taper*exp(-pow(abs(seam-.014)*160.,2.));
 let portrait=mix(bottom,mix(b*.73,bottom,.48),cry);
 let eye=length(vec2f((abs(st.x)-.18)*.91,st.y*1.55));
 let tick=fract(camera.time*.395+.045*sin(camera.time*1.47));
 let pulse=exp(-950.*(tick-.28)*(tick-.28))+.63*exp(-410.*(tick-.41)*(tick-.41));
 // A narrow opening between two lids, not a luminous socket.
 let ex=(abs(st.x)-.166)/.053;
 let ey=(st.y+.004*ex)/.018;
 let lid=ex*ex+abs(ey+.06)*1.17+.12*ey;
 let gap=1.-smoothstep(.85,1.14,lid-veilStare.z*(.09+.055*sign(st.x)));
 let focus=vec2f(ex*2.03,ey*.84)-vec2f(veilStare.x*sign(st.x),veilStare.y)*(1.-cry);
 let radius=length(focus);
 let iris=1.-smoothstep(.80,1.,radius);
 let pupil=1.-smoothstep(.24,.44,radius*(.86+veilStare.z*.21));
 let glint=1.-smoothstep(.04,.24,length(focus+vec2f(.26*sign(st.x),.34)));
 let rayAngle=atan2(focus.y,focus.x+.00001);
 let fibers=.78+.11*sin(rayAngle*37.+radius*4.)+.11*sin(rayAngle*55.-radius*8.);
 let fire=mask*gap*fibers*(.036+iris*(.65+.41*pulse)*(1.-pupil)+glint*1.8);
 let soot=exp(-104.*eye*eye);
 let orbit=mix(portrait*(1.-.43*soot),vec3f(.013,.009,.012),1.-smoothstep(.061,.097,eye));
 let eyeWhite=mix(vec3f(.15,.14,.14),vec3f(.13,.16,.17),iris)*(1.-.98*pupil);
 let lowerLid=exp(-pow(abs(lid-1.29)*3.,2.))*smoothstep(.0,.6,ey);
 // Bind-space complexion: transparent bruising under the eyes, warmer nose, broken capillaries.
 let point=p.xy+vec2f(.003*sin(p.y*170.),.001*sin(p.x*260.));
 let mottled=bellNoise(point*83.)-.5;
 let pore=(bellNoise(p.xy*940.)-.5)*(1.-smoothstep(.0006,.002,fwidth(p.y)));
 let trough=exp(-dot((vec2f(cheek,st.y)-vec2f(.18,.068))*vec2f(10.,19.),(vec2f(cheek,st.y)-vec2f(.18,.068))*vec2f(10.,19.)));
 let red=exp(-pow(abs(st.y-.137)*19.,2.))*(1.-smoothstep(.035,.117,cheek));
 let vein=(1.-smoothstep(.01,.039,abs(bellNoise(point*112.)-.48)))*smoothstep(.14,.27,cheek);
 let complexion=orbit*(vec3f(.96,.92,.89)+vec3f(.18,.075,.06)*mottled+vec3f(.16)*pore-vec3f(.27,.43,.24)*trough+vec3f(.13,-.03,-.05)*red-vec3f(.16,.105,.07)*vein);
 let lidFold=exp(-pow(abs(ey+1.54-.7*ex*ex)*3.,2.))*(1.-smoothstep(.81,1.34,abs(ex)));
 let channel=cheek-.082-.065*smoothstep(.13,.26,st.y)+.003*mottled;
 let tension=smoothstep(.12,.18,st.y)*(1.-smoothstep(.21,.28,st.y))*(.45+.55*veilStare.z);
 let creaseShade=1.-.38*lidFold-.38*tension*exp(-pow(abs(channel)*92.,2.))+.13*tension*exp(-pow(abs(channel-.015)*64.,2.));
 let skin=mix(base,.6*mix(complexion*creaseShade+vec3f(.047,.029,.03)*lowerLid,eyeWhite,gap),mask);
 let X=abs(p.x);
 let palm=smoothstep(.355,.402,X)*(1.-smoothstep(.952,.982,p.y));
 let patch=bellNoise(p.yz*91.+p.x*45.);
 let vessel=1.-smoothstep(.008,.054,abs(patch-.47));
 let blood=1.-smoothstep(.80,.935,p.y);
 let dermis=mix(vec3f(.179,.126,.103),vec3f(.102,.054,.051),blood)*(.89+.2*patch)-vec3f(.028,.011,.006)*vessel;
 let nail=mix(vec3f(.124,.077,.068),vec3f(.22,.175,.139),smoothstep(.54,.82,uv.y));
 let materialHand=select(dermis,nail,uv.x< -1.);
 var paint=select(mix(skin,materialHand,palm),vec3f(.004,.005,.007),uv.x< -3.);
 let mx=(p.x+.001)/.035;
 let my=(p.y-1.479-.008*mx*mx)/.042;
 let mouthR=length(vec2f(mx,my));
 let ridge=exp(-pow(abs(mouthR-1.046)*23.,2.));
 let topRow=my>0.;
 let lipColor=vec3f(.046,.009,.012)*(1.+mottled)+vec3f(.051,.022,.018)*ridge;
 let tongue=vec3f(.039,.004,.006)*exp(-10.*mx*mx-48.*(my+.62)*(my+.62));
 let throat=mix(vec3f(.0003,.00012,.0003)+tongue,lipColor,smoothstep(.84,1.,mouthR));
 let fibre=uv.x*53.+p.x*430.+sin(uv.y*15.+p.x*78.);
 let wetInk=vec3f(.006,.0066,.0088)*(.96+.31*sin(fibre)+.21*sin(fibre*2.39));
 let px=165.+st.x*mix(365.,302.,smoothstep(.17,.30,st.y));
 let py=131.+min(st.y,.16)*470.+max(st.y-.16,0.)*392.;
 let sourceFace=starePlate(vec2f(px,py)/330.).rgb;
 let portraitBlend=select(0.,(1.-smoothstep(.30,.41,cheek))*(1.-smoothstep(.438,.495,st.y))*smoothstep(-.263,-.145,st.y),uv.x>2.);
 let transfer=sourceFace*vec3f(.32,.345,.357)*(.96+.16*mottled+.17*pore);
 // Sallow: retain the photograph's freckles without painting over the eye and lip relief.
 let alar=length(vec2f((abs(p.x)-.009)/.0046,(p.y-1.531-.18*(abs(p.x)-.009))/.0023));
 let lash=exp(-pow(abs(lid-1.05)*4.,2.))*(1.-smoothstep(-.2,.35,ey));
 let bags=ey-1.73+.46*ex*ex+.14*mottled;
 let fatigue=exp(-pow(abs(bags)*2.7,2.))*(1.-smoothstep(.7,1.45,abs(ex)));
 let furrow=exp(-pow(abs(channel)*121.,2.))*tension;
 let mapped=transfer*(vec3f(.99,.954,.982)+vec3f(.16,.21,.16)*mottled+vec3f(.17)*pore-vec3f(.16,.37,.22)*trough-vec3f(.05,.18,.15)*vein)*(1.-.46*lidFold-.49*fatigue-.32*furrow-.65*lash);
 let socket=mix(mapped,vec3f(.011,.005,.007),.88*(1.-smoothstep(.52,1.22,alar)));
 let waterline=vec3f(.058,.036,.031)*lowerLid*(.76+.38*mottled);
 let cloudy=mix(vec3f(.148,.138,.121),vec3f(.042,.049,.048)*fibers,iris)*(1.-.96*pupil)+vec3f(.32)*glint;
 let detailed=mix(socket+waterline,cloudy,gap*.92);
 let cracked=sin(atan2(my,mx+.000001)*74.+mottled*4.);
 let vermilion=vec3f(.045,.014,.014)*ridge*(.66+.34*cracked)*select(1.,.43,topRow);
 let anger=smoothstep(.02,.81,cry);
 let blush=exp(-pow(abs(abs(p.x)-.046)*52.,2.)-pow(abs(p.y-1.537)*69.,2.));
 let tender=vec3f(.225,.153,.126)*(.95+.13*mottled+.14*pore)+blush*vec3f(.048,.004,.006);
 let lower=mix(detailed,tender,(1.-smoothstep(1.516,1.536,p.y))*.99);
 let clear=mix(lower,tender,.43*(1.-gap)*smoothstep(1.52,1.56,p.y)*(1.-.87*lash));
 let surfaceSkin=mix(paint,mix(clear,detailed,anger),portraitBlend*.98);
 let inked=mix(surfaceSkin,throat+vermilion,select(0.,1.-smoothstep(1.07,1.24,mouthR),uv.x>2.));
 let whiteGlint=gap*(.23+.39*iris+.23*glint)*mask;
 return select(vec4f(inked,(.052*fire+.122*whiteGlint)*mix(.63,1.,anger)),vec4f(wetInk,0.),uv.x< -3.);
}
fn veilFinish(p:vec3f,rgb:vec3f,n:vec3f,at:vec3f)->vec4f{
 let dark=1.-smoothstep(.008,.07,dot(rgb,vec3f(.3,.6,.1)));
 let locks=dark*smoothstep(.92,1.39,p.y);
 let flesh=max(smoothstep(1.37,1.53,p.y),1.-smoothstep(.11,.18,p.y));
 let edge=pow(clamp(1.-abs(dot(normalize(camera.at-at),n)),0.,1.),3.);
 let grain=sin(p.y*1710.)*sin((p.x+p.z)*1310.);
 let filament=sin(1684.*p.x+980.*p.z+3.*sin(p.y*27.)+2.*sin(p.y*64.+p.z*142.));
 let pleat=sin(p.x*78.+p.z*54.+sin(p.y*17.));let weave=.58*pleat+grain*(1.-smoothstep(.001,.005,fwidth(p.y)));
 let tendril=sin(416.*p.z+267.*p.x+3.*sin(p.y*22.+p.z*15.));
 let sheen=vec3f(.008,.012,.019)*edge*(.3-.19*locks)*(.65+.35*tendril);
 let handSkin=smoothstep(.355,.405,abs(p.x))*(1.-smoothstep(.952,.982,p.y));
 let clothMask=(1.-max(flesh,handSkin))*(1.-locks)*smoothstep(.16,.23,p.y);
 let angle=atan2(p.x,-p.z+.00001);
 let bias=p.y+.005*sin(4.*angle)+.002*sin(13.*angle);
 let band=abs(bias-1.054);
 let edging=min(abs(band-.018),abs(abs(bias-.324)-.009));
 let seam=(1.-smoothstep(.001,.004,edging))*(1.-smoothstep(.266,.34,abs(p.x)));
 let thread=smoothstep(-.4,.2,sin(183.*angle))*(1.-smoothstep(.0,.0016,edging));
 let gather=angle*17.+1.45*sin(5.*angle+2.*p.y)+.44*sin(21.*p.y+angle*4.);
 let fold=.77+.19*sin(gather)+.055*sin(3.*gather+1.);
 let linen=mix(rgb,vec3f(.18,.158,.132)*(.63+.44*bellNoise(p.xy*12.+p.z*11.)),.47*(1.-smoothstep(1.02,1.24,p.y)));
 let cotton=linen*mix(fold,.86,smoothstep(1.03,1.11,p.y))*(1.-.48*seam+.55*thread*seam-.25*(1.-smoothstep(.016,.02,band)))*mix(vec3f(.32,.235,.19),vec3f(1.),smoothstep(.19,.48,p.y+.085*bellNoise(p.xz*21.)));
 let surfaceRGB=mix(rgb,cotton,clothMask);
 return vec4f(surfaceRGB*(1.+.17*weave*clothMask+locks*(.21*filament+.29*tendril))+sheen*(.61+.39*filament),mix(mix(.87,.55,max(handSkin,flesh)),.88+.06*tendril,locks));
}
fn fragment(c:VertexOutput)->Lit{
 let nv=normalize(c.softN+vec3f(.000001));
 let nSoft=normalize(mix(c.normal,select(-nv,nv,dot(nv,c.normal)>0.),select(.79,1.,c.uv.x>2.)));
 // Project the view into the moving dress via the bind-space screen Jacobian.
 let dxR=dpdx(c.at);let dyR=dpdy(c.at);let bxR=dpdx(c.bindPt);let byR=dpdy(c.bindPt);
 let viewR=normalize(camera.at-c.at);let slantR=abs(dot(nSoft,viewR));
 let cutR=smoothstep(.21,.33,c.bindPt.y)*(1.-smoothstep(.98,1.22,c.bindPt.y))*(1.-smoothstep(.285,.35,abs(c.bindPt.x)));
 let ampR=reliefGain.x*.009*cutR*smoothstep(.14,.52,slantR)*(1.-smoothstep(1.9,6.,distance(camera.at,c.at)));
 var dressR=c.bindPt;var gatherHit=0.;var clothN=nSoft;
 if(ampR>.0001 && c.uv.x>=0. && c.uv.x<=1.01){
 let gnR=normalize(cross(dxR,dyR)+vec3f(1e-12));let areaR=max(1e-10,dot(cross(dxR,dyR),gnR));
 let vecR=(bxR*dot(cross(viewR,dyR),gnR)+byR*dot(cross(dxR,viewR),gnR))/areaR;
 let stepR=-vecR*(ampR/max(max(.44,slantR),length(vecR)));
 var priorR=1.;for(var ii=0;ii<=6;ii++){
 let uR=f32(ii)/6.;let ptR=c.bindPt+stepR*uR;
 let gapR=.5-.38*sin(ptR.x*78.+ptR.z*54.+sin(ptR.y*17.))-uR;
 if(gapR<=0.){gatherHit=uR+gapR/(6.*max(.001,priorR-gapR));break;}priorR=gapR;}
 dressR+=stepR*gatherHit;
 let gradR=vec3f(78.,17.*cos(dressR.y*17.),54.)*.38*cos(dressR.x*78.+dressR.z*54.+sin(dressR.y*17.));
 let bumpR=(cross(dyR,gnR)*dot(gradR,bxR)+cross(gnR,dxR)*dot(gradR,byR))/areaR;
 clothN=normalize(nSoft-clamp(bumpR*ampR,vec3f(-.32),vec3f(.32)));}
 let face=sablePortrait(c.bindPt,c.uv,possession.x);let m=veilFinish(dressR,face.rgb,clothN,c.at);
 if(c.uv.x>3.5){
 let ivory=vec3f(.32,.247,.165)*(.19+.81*smoothstep(.04,.64,c.uv.y))*(.83+.17*sin(c.bindPt.x*3141.));
 return Lit(ivory,c.at,nSoft,.29,0.,ivory*.013);}
 // Both the undercoat of the scan and every combed lock use this single fibre finish.
 let p=c.bindPt;
 let undercoat=c.uv.x>=0. && c.uv.x<=1.01 && p.y>1.462 && abs(p.x)<.145 && (p.y>1.593 || p.z>-.078 || abs(p.x)>.066);
 if(c.uv.x< -3. || undercoat){
 let strand=select(c.uv.x*14.,(p.z+.035)*310.+p.x*183.,undercoat);
 let thread=bellNoise(vec2f(strand,p.y*9.));
 let groove=bellNoise(vec2f(strand*3.8,p.y*18.));
 let pigment=vec3f(.004,.0045,.0056)*(.42+.84*thread+.36*groove)*select(1.,.7,undercoat);
 return Lit(pigment,c.at,nSoft,.965,.000138,vec3f(0.));}
 let rootFade=smoothstep(1.615,1.67,c.bindPt.y)*(1.-smoothstep(.064,.11,abs(c.bindPt.x)));
 let enamel=select(0.,smoothstep(.25,.52,face.r)*veilStare.z,c.uv.x>2. && abs(c.bindPt.x)<.034 && abs(c.bindPt.y-1.513)<.014);
 let proximity=1.-smoothstep(.45,1.8,distance(camera.at,c.at));
 let closeSkin=select(0.,proximity*bellLens[0].w,c.uv.x>2.);
 let cornea=select(0.,1.-smoothstep(.76,1.13,length((vec2f(abs(c.bindPt.x),c.bindPt.y)-vec2f(.0342,1.572))/vec2f(.011,.0042))),c.uv.x>2.);
 let st=c.bindPt;let curse=possession.x;
 let socket=length((vec2f(abs(st.x),st.y)-vec2f(.0342,1.572))/vec2f(.03,.023));
 let tear=abs(abs(st.x)-.035-.004*sin(st.y*127.));
 let black=curse*max(1.-smoothstep(.34,1.44,socket),(1.-smoothstep(.001,.006,tear))*smoothstep(1.478,1.56,st.y)*(1.-smoothstep(1.565,1.57,st.y)));
 return Lit(m.rgb*(1.-.26*gatherHit*gatherHit*min(1.,ampR*120.))*mix(.61,1.,smoothstep(1.375,1.49,st.y))*mix(vec3f(1.),vec3f(.61,.51,.47),curse)*(1.-.9*black)*(1.-.72*closeSkin)*(1.-.74*rootFade),c.at,clothN,mix(m.a+.14*closeSkin,.28,cornea),.000137,vec3f(.022,.024,.023)*enamel+mix(vec3f(.49,.8,1.),vec3f(1.,.77,.46),curse)*face.a*(2.75+curse*4.)+m.rgb*.009);}`


function soles(t,footFrames){
 const C=Math.cos(t.rotation.y),S=Math.sin(t.rotation.y)
 for(let side=0;side<2;side++){
   const f=footFrames[side],idx=3+5*side,o=16*idx
   const local=(x,y,z)=>[C*x-S*z,y,S*x+C*z]
   const at=local(f[0]-t.at.x,f[1]-t.at.y,f[2]-t.at.z)
   let [forward,height,right]=pivots[idx]
   const ankle=[right,height,-forward],center=[right,.032,-forward-.06]
   const old=ankle.map((_,h)=>mats[o+12+h]+ankle.reduce((s,v,j)=>s+v*mats[o+h+j*4],0))
   const basis=[]
   for(let j=0;j<3;j++){
     let col=local(...f.slice(3+j*3,6+j*3))
     for(let prior of basis){let dot=prior.reduce((sum,v,h)=>sum+v*col[h],0);col=col.map((v,h)=>v-dot*prior[h])}
     let len=Math.hypot(...col)||1;col=col.map(v=>v/len);basis.push(col);mats.set(col,o+j*4)
   }
   for(let h=0;h<3;h++){
     const project=v=>v.reduce((s,x,j)=>s+x*mats[o+h+4*j],0)
     mats[o+h+12]=at[h]-project(center)
   }
   
   
   const shin=o-16,[kz,ky,kx]=pivots[idx-1],joint=[kx,ky,-kz]
   const knee=joint.map((_,h)=>mats[shin+h+12]+joint.reduce((s,v,j)=>s+v*mats[shin+h+4*j],0))
   const dir=p=>{let d=p.map((v,i)=>v-knee[i]),l=Math.hypot(...d)||1;return d.map(v=>v/l)}
   const u=dir(old),v=dir(ankle.map((_,h)=>mats[o+12+h]+ankle.reduce((s,x,j)=>s+x*mats[o+h+j*4],0)))
   const cross=([a,b,c],[x,y,z])=>[b*z-c*y,c*x-a*z,a*y-b*x]
   const axis=cross(u,v),den=1+u.reduce((s,x,i)=>s+x*v[i],0)
   function rigidShin(vec){const t=cross(axis,vec),q=cross(axis,t);return den<1e-6?vec:vec.map((x,i)=>x+t[i]+q[i]/den)}
   for(let j=0;j<3;j++){let i=shin+4*j;mats.set(rigidShin(mats.subarray(i,i+3)),i)}
   for(let h=0;h<3;h++)mats[shin+12+h]=knee[h]-joint.reduce((s,x,j)=>s+x*mats[shin+h+4*j],0)
   mats.copyWithin(o+16,o,o+16);mats.copyWithin(o+32,o,o+16)
 }
}

const jointPt=pivots.map(([z,y,x])=>[x,y,-z])
function unit(v){let d=Math.hypot(...v)||1;return v.map(x=>x/d)}
function cross3(a,b){return [a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]]}
function mul3(a,v){return a[0].map((_,h)=>a[0][h]*v[0]+a[1][h]*v[1]+a[2][h]*v[2])}
const rests={}
for(const i of [1,2,6,7,15,16,42,43]){
 const up=unit(jointPt[i].map((x,h)=>x-jointPt[i+1][h])),right=unit(cross3(up,[0,0,1])),back=cross3(right,up)
 rests[i]=right.map((_,h)=>[right[h],up[h],back[h]])
}
function skin(t){
 const C=Math.cos(t.rotation.y),S=Math.sin(t.rotation.y),R=t.lane.frames
 const local=(x,y,z)=>[C*x-S*z,y,S*x+C*z]
 function ortho(a,b){const x=unit(a),z=unit(cross3(x,b));return [x,cross3(z,x),z]}
 function frame(i){let k=i*9;return ortho(local(R[k+8],R[k+5],-R[k+2]),local(R[k+7],R[k+4],-R[k+1]))}
 const hip=frame(11),chest=frame(0),frames={0:hip,11:hip,12:ortho(...hip.map((v,i)=>v.map((x,h)=>x+chest[i][h]))),13:chest}
 for(const [b,i] of [[1,1],[2,2],[4,6],[5,7],[7,15],[8,16],[9,42],[10,43]]){
   const f=frame(b);frames[i]=rests[i].map(v=>mul3(f,v))
 }
 for(let i=0;i<65;i++){
   const o=i*16,j=parents[i]*16,F=frames[i],pt=jointPt[i]
   if(!F){mats.copyWithin(o,j,j+16);continue}
   for(let k=0;k<3;k++)mats.set(F[k],o+4*k)
   for(let h=0;h<3;h++)mats[o+12+h]=(i?mats[j+12+h]:0)+pt.reduce((s,x,k)=>s+x*((i?mats[j+4*k+h]:+(k===h))-F[k][h]),0)
   mats[o+15]=1
 }
 soles(t,t.lane.footFrames);gpu.writeBuffer(mats)
}
import {lead} from "./guide.js"
import {ledger} from "./requiem.js"
import {film} from "./driveFilm.js"

function witnessOnly(){return {at:{space:1,x:.78,y:.14,z:37.25},rotation:{y:0},guide:{active:true,speed:0,turn:0,rate:0,phase:0},gait:{active:true,speed:0,turn:0,rate:0,phase:0,reach:1,skew:0,drive:0},state:'waiting',awake:0,route:[]}}
function absent(t){if(t.image?.at)destroy(t.image);t.image=null;if(t.lane)t.lane=null;if(t.at.y>-50)t.at=[1,0,-80,0];t.witness=null}

import {sound} from "./sound/sound.js"
export function step(t,dt=$run.dt){const $r=$run.rule,$t=$run.thing;try{

 if(t["camera/inside"]!==undefined)$drop(t, "camera/inside")
 let b;for(const a of $havingAt($s0, 'player','motion/move'))if(a.player===me&&!a.physics?.body)b=a
 if(!b)return
 let n=t.veilDriver
 $run.rule=2;if(!t.checkedGuide||!n?.guide||n.guide.owner!==b){
   for(const stale of $havingAt($s1, 'guide')){$run.thing=stale;if(stale!==n)destroy(stale);};$run.thing=$t;
   t.checkedGuide=true;if(n?.guide)n.guide.owner=b
 }
 if(!n?.guide){t.veilDriver=$spawnAt($s2, {guide:{owner:b},at:[1,0,.015,-4.14],rotation:[0,Math.PI,0],passable:true});return}
 const q=ledger(),a=b.at,ritual=q?.seal&&!q.win&&!q.final&&q.enemy.space===1
 const outsideFilm=film[0]===.25
 if(!outsideFilm||!ritual){if(t.shade?.at)destroy(t.shade);t.shade=null}
 if(!outsideFilm){t.seenDoor=false;n.routeEpoch=0;absent(t);return}
 n.waitForDoll=false;n.trailing=0;n.fury=t.fury;lead(n,b,Math.min(dt,.035))
 
 if(n.stepSound){n.stepSound=false;if(!entryHush()&&n.guide.active)sound('cdn/sfx-soft-barefoot-step-on-cold-stone.mp3',n,{gain:.24,rate:.95+.08*Math.sin(n.guide.phase*.5)})}
 if(ritual){
  absent(t);t.seenDoor=true
  
  const e=q.enemy
  if(!t.shade?.at)t.shade=$spawnAt($s3, {gateVision:true,at:[1,e.x,e.y+.83,e.z],size:[1.04,1.64,1],rotation:[0,0,0],passable:true})
  t.shade.at=[1,e.x,e.y+.83,e.z];t.shade.rotation.y=Math.atan2(e.x-a.x,e.z-a.z);return
 }
 if(me.god||t.seenDoor||a.space!==1||a.z<19||a.z>34.8||Math.abs(a.x)>5||a.y>3){if(t.witness)t.seenDoor=true;absent(t);return}
 if(!balance)leanStart()
 if(!balance||(!t.witness&&(a.z<24.5||entryHush()&&a.z<26)))return
 
 
 const c=mainCamera
 if(!c?.at||c.at.space!==1||!c.camera)return
 const w=t.witness||witnessOnly(),dx=w.at.x-c.at.x,dz=w.at.z-c.at.z,dy=w.at.y+.82-c.at.y
 const yaw=c.rotation.y,pitch=c.rotation.x,flat=-dx*Math.sin(yaw)-dz*Math.cos(yaw)
 const depth=flat*Math.cos(pitch)+dy*Math.sin(pitch)
 const side=Math.abs(dx*Math.cos(yaw)-dz*Math.sin(yaw)),up=Math.abs(dy*Math.cos(pitch)-flat*Math.sin(pitch))
 const halfH=Math.max(0,depth)*Math.tan(c.camera*.5),halfW=halfH*canvas.width/canvas.height
 const inside=depth>0&&side<halfW&&up<halfH
 const outside=depth<=0||side>halfW+.75||up>halfH+1.05
 if(Math.hypot(w.at.x-a.x,w.at.z-a.z)<3.35||t.witness&&(outside||a.z<24.5||w.age+dt>9)){
   t.seenDoor=true;absent(t);return
 }
 if(!t.witness){
   if(!inside)return
   
   for(const flash of $havingAt($s4, 'gateVision','at'))if(flash.ends>time.now&&Math.abs(flash.at.z-38.16)<.15&&Math.abs(flash.at.x)<.3)return
 }
 t.witness=w;w.age=(w.age||0)+dt
 if(!balance(t,w,dt))return
 t.mood='waiting';skin(t);notice(t,dt)
 
 if(!t.image?.at)t.image=$spawnAt($s5, {gateVision:true,at:[1,t.at.x,t.at.y+.82,t.at.z],rotation:[0,0,0],passable:true,size:[1.08,1.65,1]})
 const R=t.lane.frames
 t.image.at=[1,t.at.x+.45*R[7],t.at.y+.82,t.at.z-.45*R[1]]
 t.image.rotation=[t.pitch,t.rotation.y,-Math.atan2(R[7],R[4])]
 t.at.y=-80;$run.rule=$r;
}finally{$run.rule=$r;$run.thing=$t}}

;$run.rule=2;$module("veil.js",$m,{"step":"each","game":true});
