import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./bellsky.js";$run.rule=3;import {nightWash} from "./bellwash.js"
export const shader=`
fn bellHash(p:vec2f)->f32{let q=fract(vec3f(p.xyx)*vec3f(.1031,.1030,.0973));let a=q+dot(q,q.yzx+33.33);return fract((a.x+a.y)*a.z);}
fn bellNoise(p:vec2f)->f32{let i=floor(p);let f=fract(p);let s=f*f*(3.-2.*f);return mix(mix(bellHash(i),bellHash(i+vec2f(1.,0.)),s.x),mix(bellHash(i+vec2f(0.,1.)),bellHash(i+vec2f(1.)),s.x),s.y);}
fn nightBillow(uv:vec2f)->f32{
 var p=uv;var a=.49;var f=0.;
 for(var i=0;i<6;i++){
 f+=a*bellNoise(p);a*=.525;p=mat2x2f(1.72,-1.25,1.25,1.72)*p+11.37;
 if(i==3&&camera.detail<.5){f+=.049;break;}
 }return f;
}
// World-space vector toward one moon. Interior rays travel opposite this direction.
const lunarAxis=vec3f(-.32,.50,-1.);
fn stormLight()->f32{
 return bellFlash.w;
}
fn stormMist(d:vec3f)->vec3f{
 if(bellFlash.w<=0.){return vec3f(0.);}
 let delta=d-normalize(boltWorld.xyz-camera.at);
 return vec3f(.048,.073,.112)*stormLight()*(.23+exp(-dot(delta,delta)*3.));
}
fn distantAir(at:vec3f)->vec3f{
 let d=normalize(at-camera.at);
 return mix(vec3f(.016,.026,.040),vec3f(.006,.011,.021),smoothstep(.015,.44,d.y))+stormMist(d);
}
fn farScene(at:vec3f,c:vec3f)->vec3f{
 let f=smoothstep(16.,64.+60.*smoothstep(27.,47.,at.x),distance(camera.at,at));
 return mix(c,distantAir(at),f*.92);
}
fn bellSky(d:vec3f)->vec3f{
 let moon=normalize(lunarAxis);let m=length(d-moon);
 let air=smoothstep(-.03,.31,d.y);let t=smoothstep(.01,.85,d.y);
 let dome=d.xz/(.38+max(0.,d.y));let wind=vec2f(.008,-.0028)*camera.time;
 let p=dome*3.1+wind;
 let warp=vec2f(bellNoise(p*.78),bellNoise(p*.92+36.))-.5;
 let bank=p+.69*warp+vec2f(0.,.3*bellNoise(p*2.1));
 let c=nightBillow(bank);
 let gap=1.-smoothstep(.07,.39,m);
 let loft=nightBillow(dome*vec2f(5.5,9.2)+wind*2.83+vec2f(12.,-3.)+.55*warp);
 let cover=smoothstep(.406,.636,c-.19*gap);
 let low=smoothstep(.535,.753,loft-.17*gap);
 // Sample a displaced column on the moonward side of each billow.
 let toward=normalize(moon.xz/(.38+moon.y)-dome+vec2f(.00001));
 let front=nightBillow(bank+toward*.114);
 let scudLight=clamp(.22+(c-front)*3.8,0.,1.);
 let scatter=.0082/(.028+m*m);
 let light=vec3f(.62,.79,1.);
 var col=mix(vec3f(.08,.137,.19),vec3f(.003,.009,.032),sqrt(t));
 let st=d.xz/(1.+max(0.,d.y))*235.;let cell=floor(st);let vstar=bellHash(cell+41.91);
 let dist=length(fract(st)-vec2f(.24+.52*bellHash(cell),.24+.52*bellHash(cell-17.)));
 let mag=smoothstep(.973,1.,vstar);
 let tint=mix(vec3f(.63,.81,1.),vec3f(1.,.843,.673),bellHash(cell-22.));
 let twinkle=.93+.07*sin(camera.time*2.3+cell.y*81.);
 let stars=tint*mag*exp(-dist*dist*(103.-47.*mag))*air*twinkle*(1.-cover)*(1.-low)*smoothstep(.11,.41,m);
 col+=light*scatter;
 let faceUV=vec2f(dot(d,normalize(cross(moon,vec3f(0.,1.,0.)))),dot(d,normalize(cross(normalize(cross(moon,vec3f(0.,1.,0.))),moon))))/.041;
 if(m<.044){let sea=nightBillow(faceUV*2.3+3.1);let face=1.65-.68*smoothstep(.48,.67,sea)+.14*bellNoise(faceUV*41.)-.46*smoothstep(.029,.042,m);col=mix(col,vec3f(.85,.92,1.)*face,1.-smoothstep(.039,.042,m));}
 let silver=light*(.125+scatter*2.5)*(1.-t*.45);
 let shade=vec3f(.009,.016,.036)*(1.44-t*.62);
 let scallop=(1.-smoothstep(.44,.73,c))*scudLight;
 let lining=pow(max(0.,1.-abs(c-.499)*6.),2.)*(.35+.65*scudLight);
 col=mix(col,shade+silver*(.08+scallop*1.18+lining*(.23+1.55*gap)),cover*.975);
 col=mix(col,shade*.57+light*(.033+scatter*.7)*(1.-low),low*.92);
 col=mix(vec3f(.091,.145,.20),col,smoothstep(-.055,.25,d.y));
 // The same blue-grey horizon as the far trees. Two scales of lunar diffusion.
 let veil=1.-smoothstep(-.025,.27,d.y);
 col=col*(.129+.235*exp(-m*m*102.)+.089*exp(-m*m*13.))+stars*.25;
 col=mix(col,vec3f(.017,.028,.043),veil*.93);
 return col+stormMist(d)+boltChannel(d,c);
}
// The trunk kinks through the same world point used to light the glass.
fn boltChannel(d:vec3f,c:f32)->vec3f{
 let pulse=stormLight();
 if(pulse<.001){return vec3f(0.);}
 let source=boltWorld.xyz-camera.at;
 let reach=max(.1,length(source.xz));let axis=source.xz/reach;
 let face=dot(d.xz,axis);
 if(face<.035){return vec3f(0.);}
 let h=d.y/face*reach-source.y;
 let u=dot(d.xz,vec2f(-axis.y,axis.x))/face;
 let key=boltWorld.w;
 let drift=(fract(key)-.5)*.51;
 let warp=(bellNoise(vec2f(h*.49,key))-.5)*2.54+(bellNoise(vec2f(h*2.6,key))-.5)*.88+(bellNoise(vec2f(h*9.8,key))-.5)*.34;
 let x=u+(drift*h+warp*smoothstep(0.,1.4,abs(h)))/reach;
 let width=max(.00135,1.36/camera.resolution.y);
 var line=exp(-abs(x)/width)*3.7+.29*exp(-abs(x)*51.);
 let forks=select(2,5,camera.detail>.63 && phonePath.x<.5);
 if(abs(x)<.42){
  for(var i=0;i<forks;i++){
   let j=f32(i);let branch=(j*5.8-8.-h)/reach;let r=select(-1.,1.,i%2==0);
   let fork=x+branch*r*(.34+.11*j)+smoothstep(0.,.05,branch)*.064*(bellNoise(vec2f(branch*42.,j*9.+key))-.5);
   line+=exp(-abs(fork)/(width*.72))*smoothstep(-.004,.006,branch)*(1.-smoothstep(.06,.22+.04*j,branch));
  }
 }
 let corona=exp(-length(vec2f(u,h/reach))*3.3)*(.26+.57*c);
 let visible=smoothstep(-.8,1.6,h+boltWorld.y)*(1.-smoothstep(20.,38.,h));
 return vec3f(.56,.74,1.)*pulse*smoothstep(.035,.22,face)*(corona+line*visible*(1.-.46*c));

}
${nightWash}
fn bellFinish(at:vec3f,n:vec3f,col:vec3f,hue:vec3f)->vec3f{
 let d=distance(camera.at,at);let out=max(max(abs(at.x)-11.96,abs(at.z-47.)-7.96),at.y-8.25);let open=smoothstep(-.03,.11,out)*smoothstep(-1.,-.1,at.y)*max(smoothstep(4.25,4.6,abs(at.x)),max(smoothstep(.1,.6,at.z),smoothstep(24.55,24.86,-at.z)));
 // The cellar keeps its own light. In the upper wings integrate the actual sash openings.
 let a=abs(at.x);let house=max(a-12.,abs(at.z-47.)-8.);let rear=max(a-4.65,abs(at.z-59.4)-4.68);
 if(min(house,rear)<-.02&&at.y<11.4){
  if(at.y>.04 && house<-.02 && at.y<8.21){return nocturne(at,n,col,hue,d);}
  if(at.y>8.21 && a<2. && at.z<55.){return loftMoon(at,n,col,hue,d);}
  let depth=1.-exp(-.006*d*d);
  return mix(col*vec3f(.72,.82,.94)+hue*vec3f(.007,.014,.027)*(.74+.26*n.y),vec3f(.014,.025,.044),depth*.28);
 }
 let mist=(.061+.147*exp(-max(0.,at.y)*.55))*(1.-exp(-.00145*d*d))*open;
 let cool=vec3f(.43,.66,.9);let v=col+hue*cool*(.035+open*(.052+.29*max(0.,dot(n,normalize(lunarAxis)))));
 let lamps=smoothstep(.062,.32,v.r)*smoothstep(.004,.09,v.r-v.b);
 return mix(v*mix(vec3f(.38,.43,.52),vec3f(1.),lamps),distantAir(at),min(.94,mist+smoothstep(22.,62.+smoothstep(27.,47.,at.x)*60.+(1.-smoothstep(24.,32.,at.x))*smoothstep(46.,77.,at.z)*12.,d)*.86));
}`

;$run.rule=2;$module("bellsky.js",$m,{"game":true});
