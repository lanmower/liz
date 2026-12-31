import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./rainFinish.js";$run.rule=3;export const runoff=`
 let mc=c.at;let mx=abs(mc.x);let mz=mc.z-39.;
 let side=select(mx>11.85,mx>4.53 && mz<24.72,mz>16.34);
 let wallUV=vec2f(select(mc.x,mz,side)+select(mz,mc.x,side)*.32,select(mc.y,mz,c.normal.y<-.58));
 let scaleStain=bellNoise(wallUV*vec2f(3.3,1.1));
 let fines=bellNoise(wallUV*46.);
 let wash=bellNoise(wallUV*vec2f(16.,1.52)+scaleStain*.62);
 let trails=smoothstep(.46,.82,.34*scaleStain+.49*wash+.17*fines);
 let cap=1.-smoothstep(.06,1.34,mc.y+.36*scaleStain-.19);
 let level=fract((mc.y+.05)/4.1)*4.1;
 let drip=1.-smoothstep(.08,1.22,4.1-level);
 let shelter=select(1.,.32,c.normal.y<-.58 || (mx<3.78 && mz<0. && mc.y<3.86));
 let runs=clamp(trails*(.64+.51*drip)*shelter+cap*.72+.11*wash,0.,1.);
 let dark=mix(vec3f(1.08,1.05,1.),vec3f(.27,.33,.29),runs)*(.84+.32*fines);
 if(dot(s.emissive,s.emissive)==0.){
   let pores=bellNoise(wallUV*103.);
   let close=1.-smoothstep(2.,8.,distance(camera.at,mc));
   s.color*=dark*(1.+close*(.51*(pores-.5)+.29*(fines-.5)));
   s.roughness+=.19*close*(pores-.5);
   s.roughness=clamp(s.roughness+.08*fines-.17*runs,.26,.94);
   // Facing the drive: warm brick bleeds salts below flashing and
   // becomes green-black under overflows; lichen remains on top lips.
   if((mz < -.1 || (mz>16.1 && mx<5.1)) && mc.y < 14.4 && mx<12.44 && s.metalness<.23){
     let uv=select(vec2f(mc.x+.13*mz,mc.y+.43*mz),vec2f(select(mc.x,mz,side),mc.y),mz>16.1);
     let rainCell=bellNoise(uv*vec2f(1.4,.65));
     let scalePatch=bellNoise(uv*vec2f(6.2,5.4)+2.7*wash);
     let fleck=bellNoise(uv*vec2f(102.,99.));
     let n=.35*rainCell+.26*scalePatch+.24*fines+.15*fleck;
     let nearPipe=1.-smoothstep(.15,1.12,select(min(abs(mx-4.84),abs(mx-11.49)),abs(mx-4.39),mz>16.1));
     let carbon=smoothstep(.35,.8,.17*wash+.62*n+.21*rainCell+.094*nearPipe+.044*drip)*shelter;
     let salt=smoothstep(.585,.747,n+.055*drip+.035*scaleStain);
     let algal=smoothstep(.58,.79,n+.185*cap+.057*nearPipe+.096*max(0.,c.normal.y));
     let pigment=s.color;
     let greenLeaf=smoothstep(.99,1.45,pigment.g/max(.001,pigment.r));
     let fired=smoothstep(1.35,2.04,pigment.r/max(.001,pigment.g));
     let bed=floor(uv.y*8.1);
     let fadeUnit=bellHash(vec2f(floor(uv.x*3.82+.5*bed),bed));
     let bloom=mix(vec3f(.211,.195,.157),vec3f(.058,.071,.032),algal);
     let worn=mix(pigment*(1.08+(.71*fadeUnit-.31)*fired),bloom,.42*salt*shelter);
     s.color=mix(worn*(1.-.42*carbon),pigment*vec3f(.73,.58,.74),greenLeaf);
     s.roughness=clamp(s.roughness+.1*salt-.098*carbon,.23,.94);
   }
   // Split each projecting slate course across the fall, half bond.
   if(mc.y>3.83 && abs(c.normal.y)>.52 && (mc.y>8.35 || (mz<-.29 && mc.y>3.89)) && s.color.b>s.color.r*1.05 && s.metalness<.12){
     let cross=abs(c.normal.z)>abs(c.normal.x);
     let v=select(mz,mc.x,cross);
     let row=floor(mc.y*6.3);
     let u=v*3.7+.5*row;
     let tile=bellHash(vec2f(floor(u),row));
     let joint=smoothstep(.01,.045,abs(fract(u+.5)-.5));
     s.color*=(.75+.69*tile)*(.52+.48*joint);
     s.roughness=.26+.17*tile+.1*scaleStain;
   }
 }
`

;$run.rule=2;$module("rainFinish.js",$m,{"game":true});
