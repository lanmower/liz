import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./cellarSlate.js";$run.rule=3;

export function slate(g,left,right,front,back,rows,width,seed){
 let r=()=> (seed=seed*16807%2147483647)/2147483647
 const palette=['#73736e','#686d6d','#797b76','#716f69','#646968','#757674','#777975','#696964']
 g.save().surface(null).roughness(.87).metalness(0).color('#292825').box([left,-.004,front],[right,.005,back])
 const pitch=(back-front)/rows
 let z=front
 for(let row=0;row<rows;row++){
  const end=row===rows-1?back:front+pitch*(row+1+.07*(r()-.5))
  let x=left
  while(x<right-.001){
   let next=x+width*(.91+.2*r())*(x===left&&row%2?.55:1)
   if(right-next<.33*width)next=right
   const col=palette[Math.floor(r()*palette.length)],h=.016+.003*r(),c=()=>.005+.055*r()**6
   const a=x+.004,b=next-.004,u=z+.004,v=end-.004,mid=(a+b)/2,k=(u+v)/2
   const outline=[[a+c(),u],[b-c(),u],[b,u+c()],[b,v-c()],[b-c(),v],[a+c(),v],[a,v-c()],[a,u+c()]]
   const top=outline.map(([i,j])=>[i+Math.sign(mid-i)*(.004+r()*.005),h,j+Math.sign(k-j)*(.004+r()*.005)])
   g.color(col).roughness(.65)
   for(let i=0;i<8;i++){
    const j=(i+1)%8
    g.tri([mid,h,k],top[j],top[i])
   }
   g.color('#54534c')
   for(let i=0;i<8;i++){
    const j=(i+1)%8
    g.quad(top[i],top[j],[outline[j][0],.004,outline[j][1]],[outline[i][0],.004,outline[i][1]])
   }
   x=next
  }
  z=end
 }
 g.restore()
}

export const slateFinish=`
 if(c.at.y > -3.981 && c.at.y < -3.960 && c.normal.y>.34 && s.metalness<.15){
  let stoneUV=c.at.xz;
  let body=bellNoise(stoneUV*3.83);
  let cloud=bellNoise(stoneUV*14.+body*2.);
  let split=bellNoise(stoneUV*vec2f(19.,59.)+vec2f(body,cloud));
  let grainDetail=smoothstep(.27,.76,camera.detail)*(1.-smoothstep(1.65,4.7,distance(c.at,camera.at)));
  var dust=.5;
  if(grainDetail>.01){dust=mix(.5,bellNoise(stoneUV*144.),grainDetail);}
  let vein=bellNoise(vec2f(stoneUV.x*7.+body*1.5,stoneUV.y*21.+cloud));
  let tide=bellNoise(stoneUV*1.5)+cloud*.27;
  let leak=1.-smoothstep(.16,.72,length((stoneUV-vec2f(3.94,62.85))*vec2f(1.13,.76))+.21*(cloud-.5));
  let soak=clamp(.53*smoothstep(.58,1.04,tide)+.65*leak,0.,1.);
  let relief=body*.29+cloud*.21+split*.15+dust*.09+vein*.26;
  let edge=smoothstep(-3.977,-3.964,c.at.y);
  s.color*=vec3f(.94,.99,1.04)*(.52+.85*relief)*(.54+.46*edge)*(1.-.37*soak);
  s.color+=vec3f(.032,.029,.024)*smoothstep(.79,.95,dust)*edge;
  s.normal=normalize(s.normal+vec3f(.096*(split-.5),0.,.12*(cloud-.5)+.055*(dust-.5)));
  let mineral=smoothstep(.765,.87,vein)*smoothstep(.46,.65,body);
  s.color*=.68+.52*relief;
  s.color+=vec3f(.041,.035,.025)*mineral*edge;
  s.normal=normalize(mix(s.normal,vec3f(0.,1.,0.),soak*edge*.56));
  s.roughness=clamp(.68-.56*soak+.12*(.5-vein),.165,.83);
 }`

;$run.rule=2;$module("cellarSlate.js",$m,{"game":true});
