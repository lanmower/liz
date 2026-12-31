import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./lesson.js";$run.rule=3;export const ROOM = 1.8;
export const frames=30;
const smooth=x=>{x=Math.min(1,Math.max(0,x));return x*x*(3-2*x)};
export const spread=[0,.10,.10,.12,.14];
export function form(stage,side,t){
 const f=stage?Math.min(1,t/frames):0, a=smooth((f-.24)/.68), transfer=smooth(f),
       wave=Math.sin(Math.PI*a), shift=(side?-1:1)*.067*Math.sin(Math.PI*smooth(Math.min(1,f*1.15))),
       last=spread[Math.max(0,stage-1)],width=spread[stage],dx=.5*(last+width)*transfer;
 const feet=[];let hip=.966-.02*wave;
 for(let k=0;k<2;k++){
  const sign=k?1:-1,moving=side===k;
  const x=(moving?-last*.5+(last+width)*a:last*.5)-dx,z=.09*sign;
  const angle=moving?-.11*Math.sin(2*Math.PI*a)*wave:0;
  const h=.07+(moving?.045*wave*wave:0);
  hip=Math.min(hip,h+Math.sqrt(.898**2-x*x-shift*shift));feet.push({x,h,z,angle});
 }
 const lean=.038*wave,tx=Math.sin(lean),ty=Math.cos(lean),waist=hip+.24;
 const bones=[],centres=[];
 function bone(i,p,q,r){bones[i]=[...p,...q,r];centres[i]=p.map((v,j)=>(v+q[j])*.5)}
 bone(11,[0,hip,shift],[0,waist,shift],.12);
 bone(0,[0,waist,shift],[.36*tx,waist+.36*ty,shift],.13);
 const head=[.53*tx,waist+.53*ty,shift];bone(12,head,head,.11);
 for(let k=0;k<2;k++){
  const {x,h,z,angle}=feet[k],d=hip-h,len=Math.hypot(x,d),half=Math.sqrt(Math.max(0,.45**2-(len*len+shift*shift)*.25));
  const knee=[x*.5+half*d/len,(hip+h)*.5+half*x/len,z+.5*shift],ankle=[x,h,z];
  bone(1+3*k,[0,hip,z+shift],knee,.07);bone(2+3*k,knee,ankle,.05);
  const C=Math.cos(angle),S=Math.sin(angle),toe=v=>[x+v*C+.035*S,h+v*S-.035*C,z];bone(3+k*3,toe(-.06),toe(.18),.035);
  const arm=-x*1.22,bend=.10+.19*wave,sz=(k?.17:-.17)+shift,sx=.31*tx,sy=waist+.31*ty;
  const elbow=[sx+.30*Math.sin(arm),sy-.30*Math.cos(arm),sz];
  bone(7+2*k,[sx,sy,sz],elbow,.045);bone(8+2*k,elbow,[elbow[0]+.32*Math.sin(arm+bend),elbow[1]-.32*Math.cos(arm+bend),sz],.04);
 }
 const p=centres.slice(0,12),features=[];
 for(const k of [3,6])features.push((p[k][0]-.06)*6,(p[k][1]-.035)*10);
 for(const k of [1,4,8,10])features.push(p[k][0]*5);
 features.push(shift*15,(hip-.966)*15);
 const ends=[bones[3][1],bones[3][4],bones[6][1],bones[6][4]];
 return {bones,p,features,dx,ends};
}
export const table=Array.from({length:1},(_,i)=>form(Math.floor(i/62),Math.floor(i/31)%2,i%31));
export function alignFit(m,k,p){
 const f=m.target.p,j=k*36+33;
  m.gx=f[11][0]-p[j];m.gz=f[11][2]-p[j+2];m.gap=Math.hypot(m.gx,m.gz);
  let world=0,local=0;
  for(let b=0;b<12;b++)for(let d=0;d<3;d++){
   const err=p[k*36+3*b+d]-f[b][d];world+=err*err;local+=(err-p[j+d]+f[11][d])**2;
  }
  m.shape=Math.sqrt(local/12);m.miss=Math.sqrt(world/12);
}

export function stanceMeter(m,k,p,R){
 const live=m.target,f=live||table[0],base=k*36,r=k*108,x=live?0:5.58+m.walkX,z=live?0:16+(1.5-k)*ROOM+m.walkZ;
 const pitch=i=>live?Math.atan2(R[r+9*i+1]*Math.cos(f.yaw)+R[r+9*i+7]*Math.sin(f.yaw),R[r+9*i+4]):Math.atan2(R[r+9*i+1],R[r+9*i+4]);
 const ref=i=>Math.atan2(f.bones[i][0]-f.bones[i][3],f.bones[i][1]-f.bones[i][4]);
 const joint=a=>1/(1+29*(1-Math.cos(a)));
 const height=i=>1/(1+(p[base+3*i+1]-f.p[i][1])**2/.01);
 let pose=.10*(height(0)+height(11))+.16/(1+m.shape*m.shape/.04);
 let heel=0,shoe=0,knee=0,hip=0,footErr=0,worst=0;
 for(let j=0;j<12;j++){const i=base+j*3,q=f.p[j];worst=Math.max(worst,Math.hypot(p[i]-x-q[0],p[i+1]-q[1],p[i+2]-z-q[2]))}
 for(let j=1;j<=4;j+=3){
  const i=j+2,a=base+3*i,t=r+9*i,dx=p[a]-x-f.p[i][0],dy=p[a+1]-f.p[i][1],dz=p[a+2]-z-f.p[i][2];
  for(let l=-1;l<=1;l++){
   const sole=live&&f.soles[(j-1)/3][l+1];
   const h=live?p[a+1]+l*.12*R[t+3]-sole[1]:dy+l*.12*R[t+3],d=live?(p[a]+l*.12*R[t]-sole[0])**2+h*h+(p[a+2]+l*.12*R[t+6]-sole[2])**2:(dx+l*.12*(R[t]-1))**2+h*h+(dz+l*.12*R[t+6])**2;
   footErr=Math.max(footErr,Math.sqrt(d));if(!l)shoe=Math.max(shoe,Math.sqrt(d));if(l===-1)heel=Math.max(heel,Math.sqrt(d));
   pose+=(l===-1?.09:.05)*(.45/(1+d/1.44)+.35/(1+d/.0225)+.20/(1+h*h/.0016));
  }
  const a0=pitch(j)-ref(j),leg=(j-1)/3,kn=live?pitch(j+1)-pitch(j)-f.knee[leg]*Math.PI/180:pitch(j+1)-ref(j+1)-a0,hp=live?pitch(11)-pitch(j)-f.hip[leg]*Math.PI/180:pitch(11)-a0;
  knee=Math.max(knee,Math.acos(Math.cos(kn))*180/Math.PI);hip=Math.max(hip,Math.acos(Math.cos(hp))*180/Math.PI);
  pose+=.065*(joint(kn)+joint(hp));
 }
 const d=m.miss*m.miss,near=1/(1+d/.1225);
 m.knee=knee;m.hip=hip;m.heel=heel;m.shoe=shoe;m.worst=worst;m.footErr=footErr;
 m.height=Math.max(Math.abs(p[base+1]-f.p[0][1]),Math.abs(p[base+34]-f.p[11][1]));
 const angle=Math.max(knee,hip),fine=1/(1+(footErr**2+m.height**2)/.0009+(1-Math.cos(angle*Math.PI/180))/.0038053019+worst**2/.0036);
 m.score=100*(.40/(1+d/4)+.12*near+(.08+.25*near)*pose+.15*fine);
 m.onMark=footErr<=.03&&angle<=5&&m.height<=.03&&worst<=.06&&d<=.0016?(m.onMark||0)+1:0;
}

;$run.rule=2;$module("ww/lesson.js",$m,{"game":true});
