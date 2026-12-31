import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./orbloom.js";$run.rule=3;import {silkLines} from "./silk.js"
const sockets=[[-6.3034, 7.5358, -5.2153], [2.7587, 7.5452, 4.072], [4.1418, 2.6682, 3.2073], [-5.6392, 4.4189, -7.2597], [3.6355, 5.1603, 3.1096]]

export const schema='bool',bounds=[18,18,18],pointerEvents='none'
export const attributes={axis:'float32x3',thread:'float32x4'}
export const pipeline={blend:true,depthWriteEnabled:false}
export const shader=`
struct VertexOutput{at:vec3f,across:f32,sheen:f32,weight:f32,dew:vec2f}
fn vertex(v:VertexInput,k:Thing)->VertexOutput{
 var pt=toWorld(v.at,k);let a=v.thread;let b=v.axis;
 let room=select(0.,1.,a.w>=0.)*clamp((pt.y-.3)*.4,0.,1.)*(1.-smoothstep(4.9,7.4,pt.y));
 pt.x+=.018*sin(pt.z*.62+camera.time*.89)*room;pt.y+=.012*sin(pt.x*.8+camera.time*.65)*room;
 let d=max(.01,distance(camera.at,pt));let eye=(camera.at-pt)/d;
 let perp=normalize(cross(b,eye)+vec3f(.00001));
 let projected=max(.0001,d*2.*tan(camera.fov*.5)/camera.resolution.y);
 let halfW=max(a.y,projected*1.12);
 let wet=sin(1.63*pt.z+pt.y*2.3+pt.x*1.74+camera.time*.49);
 let shine=pow(max(0.,cos(9.7*dot(eye,normalize(b+vec3f(.00001)))+wet)),8.);
 let alpha=min(.91,a.y/halfW*1.46)*(1.-smoothstep(17.,33.,d));
 let bead=a.w>.5;
 let xy=vec2f(a.x,a.z);
 // Round off subpixel cracks at shared knots, without shifting depth.
 let along=cross(eye,perp);
 pt+=along*select(-1.,0.,a.w>.5)*min(.28*projected,.15*length(b))*select(-1.,1.,a.w< -1.5||a.w>.1);
 pt+=select(perp*halfW*a.x,(camera.right*xy.x+camera.up*xy.y*1.19)*max(1.11*projected,a.y),bead);
 return VertexOutput(pt,a.x,select((.30+.65*shine+.21*wet)*a.z,1.7,bead),alpha,select(vec2f(4.),xy,bead));
}
fn fragment(c:VertexOutput)->vec4f{
 if(hidden(c.at)){discard;}
 var fade=1.-smoothstep(.05,1.,abs(c.across));var color=vec3f(.53,.71,.85)*c.sheen;
 if(c.dew.x<2.){let r=dot(c.dew,c.dew);fade=1.-smoothstep(.45,1.,r);color=vec3f(.25,.4,.54)*(.28+1.3*r)+vec3f(1.,1.1,1.2)*exp(-13.*dot(c.dew-vec2f(.2,.34),c.dew-vec2f(.2,.34)));}
 return vec4f(color,fade*c.weight);
}`
export function mesh(m){
 let seed=7284;const rnd=()=>(seed=seed*16807%2147483647)/2147483647
 const {sin,cos,PI}=Math,T=PI*2,mix=(p,q,t)=>p.map((a,i)=>a+(q[i]-a)*t)
 function drop(p,r){for(let [x,y] of [[-1,-1],[-1,1],[1,1],[-1,-1],[1,1],[1,-1]])m.vertex(...p,0,1,0,x,r,y,1)}
 function segment(p,q,r,shine,fixed=false){let axis=q.map((v,i)=>v-p[i]);for(let [a,s] of [[p,-1],[q,-1],[q,1],[p,-1],[q,1],[p,1]])m.vertex(...a,...axis,s,r,shine,fixed?(a===p?-1:-2):(a===p?0:.25))}
 function cord(p,q,sag,width,n=6,tuck=null){let v=p,l=.62+.45*rnd()
  for(let j=1;j<=n;j++){let t=j/n,a=mix(p,q,t),k=4*t*(1-t);a[1]-=k*sag
   if(tuck)for(let u=0;u<3;u++)a[u]+=(tuck[u]-a[u])*k*.012
   segment(v,a,width,l);if(rnd()<.052&&width>.002){let bead=mix(v,a,.45);bead[1]-=.005;drop(bead,.006+rnd()**3*.011)}v=a}
 }
 function beadTrain(p,q){
  let centre=.22+.56*rnd(),size=.004+.008*rnd()**3
  for(let j=-2;j<=2;j++){
   let v=mix(p,q,centre+j*.092),r=size*(1-.31*Math.abs(j));v[1]-=.72*r;drop(v,r)
  }
 }
 function wheel(hub,span,H,r,N,turns,knots){
  
  const windframe=[],rays=[],phase=rnd()*6
  for(let [i,post] of knots){let a=T*i/N,R=r*(.88+.22*rnd()),k=cos(a)*R
   let tip=[hub[0]+span[0]*k+.12*sin(a),hub[1]+H*R*(sin(a)-.13),hub[2]+span[1]*k+.16*cos(a*2)]
   windframe.push(tip);cord(tip,post,.082,.005,17)
   let join=mix(tip,post,.44);join[1]-=.081;cord(tip,join,.084,.0019,9)
  }
  for(let j=0;j<knots.length;j++){
   let start=knots[j][0],end=knots[j+1]?.[0]??N,prev=null
   for(let i=start;i<=end;i++){
    let u=(i-start+(i===start||i===end?0:(rnd()-.5)*.61))/(end-start),p=mix(windframe[j],windframe[(j+1)%knots.length],u)
    p=mix(p,hub,.34*u*(1-u));p[1]-=.21*u*(1-u)
    if(prev){cord(prev,p,.014,.004,5,hub);if(rnd()<.42)cord(prev,p,.068,.0016,6,hub)}prev=p
    if(i===end)continue
    let bow=.014+.065*rnd();let point=t=>{let v=mix(hub,p,t);v[1]-=4*t*(1-t)*bow;return v};rays.push(point)
    for(let h=0;h<8;h++)cord(point(h/8),point((h+1)/8),0,.003,1)
    if(rnd()<.31)cord(point(.57),mix(p,windframe[(j+1)%knots.length],.16),.04,.0016,6)
   }
  }
  let old=hub
  for(let k=0;k<=N*turns;k++){
   let u=k/(N*turns),i=k%N,a=T*i/N+phase,rad=.028+.92*u**1.29+.009*sin(k*.34)+.023*u*sin(3*a+u*13)+.009*rnd(),p=rays[i](rad)
   let rip=(u>.53+.09*sin(a*4)&&sin(a+u*1.7)>.79)||(u>.28&&u<.63&&cos(a*2-u*4)>.93)||rnd()<.024
   if(!rip){let sag=.002+rad*(.009+.044*rnd()),w=.0013+.0014*rnd();cord(old,p,sag,w,4,hub)
    if(rnd()<.095){let v=mix(old,p,.5);v[1]-=sag;v=mix(v,hub,.012);beadTrain(v,p)}
   }else if(rnd()<.19){let tail=mix(p,old,.28+.36*rnd());tail[1]-=.03+.19*rnd();tail[0]+=.05*rnd();cord(p,tail,.028,.0016,6);drop(tail,.006)}old=p
  }
  for(let j=0;j<64;j++){let i=Math.floor(rnd()*N);cord(rays[i](.028+.095*rnd()),rays[(i+2+Math.floor(rnd()*7))%N](.018+.078*rnd()),rnd()*.016,.0015,2)}
 }
 silkLines(null,(p,q,r,l)=>segment(p,q,r,l,true))
 const [ash,elm,bole,low,fork]=sockets,lantern=[-4,2.97,-1.6],stone=[-5.55,1,6.4]
 wheel([-1.79,4.38,-1.03],[.46,.888],.966,2.66,33,29,[[0,fork],[5,elm],[12,ash],[16,low],[18,lantern],[23,[-3.47,.01,-1.7]],[28,[.44,.01,1.4]],[31,bole]])
 wheel([.12,3.25,4.19],[.96,-.28],1.16,1.66,24,23,[[0,bole],[4,fork],[7,elm],[11,stone],[14,stone],[18,[.1,.015,4.23]],[21,[2.58,.01,3.52]]])
}

;$run.rule=2;$module("orbloom.js",$m,{"game":true});
