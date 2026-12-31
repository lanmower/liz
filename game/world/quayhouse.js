import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./quayhouse.js";$run.rule=3;

export const schema='u8'
export const attributes={qu:'float32x2',qs:'float32x2'}
function atlas(){
 const a=new OffscreenCanvas(2048,2048),c=a.getContext('2d');let seed=718,r=()=> (seed=seed*16807%2147483647)/2147483647
 function rect(k,x,y,w,h){c.fillStyle=k;c.fillRect(x,y,w,h)}
 function text(k,s,x,y,h,w){c.fillStyle=k;c.font=`bold ${h}px Georgia,serif`;c.textAlign='center';c.textBaseline='middle';c.fillText(s,x,y,w)}
 function glass(x,y,w,h,cols,n,hot){
 rect('#18161a',x-5,y-5,w+10,h+10);let g=c.createLinearGradient(0,y,0,y+h);g.addColorStop(0,hot?'#693f20':'#111821');g.addColorStop(.42,hot?(hot>1?'#ffcb84':'#b78656'):'#46505a');g.addColorStop(1,hot?'#532715':'#15181d');rect(g,x,y,w,h)
 for(let i=0;i<55;i++)rect(i%2?'#ffe7bd12':'#00041319',x+r()*(w-4),y,4,h)
 if(hot)for(let i=0;i<16;i++)rect('#23161299',x+r()*(w-6),y+h,6,-h*r()*.25)
 for(let i=1;i<cols;i++){rect('#141319',x+i*w/cols-2,y,4,h);rect('#756553',x+i*w/cols-2,y,1,h)}
 for(let i=1;i<n;i++){rect('#141319',x,y+i*h/n-2,w,5);rect('#947254',x,y+i*h/n-2,w,1)}
 }
 rect('#252226',0,0,2048,2048)
 for(let j=0;j<4;j++)for(let i=0;i<8;i++){
 c.save();c.translate(i*256,j*256);rect('#554944',0,0,256,256)
 for(let y=0;y<32;y++)for(let x=-1;x<16;x++){let l=22+r()*12;rect(`hsl(${10+r()*12},${j==2?7:30}%,${l}%)`,16*x+(y%2)*8,y*8,15.4,7.4)}
 for(let x=0;x<65;x++)rect('#0b0e1512',r()*256,0,4,r()*256)
 let w=[113,165,182,201][j],x=128-w/2;rect('#14122088',x-16,48,w+32,186);rect('#938573',x-11,37,w+22,181);rect('#282222',x-7,42,w+14,169)
 glass(x,51,w,155,[2,3,4,6][j],j===3?6:3,i<5?0:i-4)
 rect('#ada08c',x-20,209,w+40,6);rect('#675448',x-18,215,w+36,10);rect('#00000988',x-17,225,w+34,12)
 rect('#91816d',x-14,25,w+28,16);rect('#c1ac8e',x-15,25,w+30,3);rect('#443531',x-20,41,w+40,5)
 if(j===2||j===3){rect('#2c2726',0,0,14,256);rect('#887766',1,0,6,256);rect('#291e1d88',14,0,14,256)}
 rect('#11101b66',0,0,256,12);c.restore()}
 const names=['M A R L O W E   &   S O N','T H E   L A N T E R N','A. WELLS    •    CHEMIST','M I D L A N D   B A N K','T H E   C R O W N','G R E Y   &   C O.','C O F F E E   H O U S E','W .  S H A W   •   T A I L O R','M A R I N E   S T O R E S','T H E   W H A R F','H O T E L   E M P I R E','S T A T I O N E R S'];
 for(let i=0;i<12;i++){
 c.save();c.translate(i%4*512,1024+256*Math.floor(i/4));let k=['#203635','#3b1c1a','#192829','#24242d'][i%4];rect(k,0,0,512,256)
 for(let x of [20,306]){rect('#987243',x-4,66,190,153);glass(x,71,182,144,4,2,(i+(x==20?1:0))%3);rect(k,x,118,182,5);text('#e1bb76','✦',x+91,99,20,45);rect('#baa072',x-5,217,192,3);rect('#101516',x,226,182,22)}
 rect('#080b12',212,60,88,196);glass(223,70,66,99,2,3,i%2);for(let x of [222,258]){rect('#806039',x,178,32,65);rect(k,x+3,181,26,59)}rect('#efbb57',277,166,13,6)
 for(let x of [0,203,292,495]){rect('#07070b',x,52,17,204);rect('#694e32',x+2,55,10,200);rect('#2a2021',x+5,55,7,200);rect('#ad9469',x,55,17,12)}
 for(let y of [6,50])rect('#c69e66',6,y,500,2);text('#ffd891',names[i],256,30,26,467);c.restore()
 }
 for(let i=0;i<8;i++){
 let k=['#cb753e','#b99562','#ffc974','#ba6434'][i%4],s=['HOTEL','BAR','TEAS','CAFE','ROOMS','ALE','NEWS','CLUB'][i];c.save();c.translate(i*256,1792);rect('#17181e',0,0,256,256);c.shadowColor=k;c.shadowBlur=12;c.strokeStyle=k;c.lineWidth=4;c.strokeRect(60,7,136,242);for(let j=0;j<s.length;j++)text(k,s[j],128,129+(j-(s.length-1)/2)*45,44,96);c.restore()
 }
 return a
}
export const textures={quaySheet:{source:atlas()}}
export const shader=`
struct VertexOutput {at:vec3f,qu:vec2f,qs:vec2f}
fn vertex(v:VertexInput,k:Thing)->VertexOutput{return VertexOutput(toWorld(v.at,k),v.qu,v.qs);}
fn fragment(c:VertexOutput)->Lit{
 let f=round(c.qs.x); let uv=c.qu;let bay=floor(uv);let base=at_x(c.thing)+at_z(c.thing)*7.;let seed=fract(dot(bay,vec2f(.313,.783))+base*.01273+c.qs.y*.131);let b=fract(seed*(12.7+seed));
 var cell=vec2f(floor(8.*b),f); var sz=vec2f(1.);
 if(f==4.){let t=floor(fract(round(c.qs.y)*.198+bay.x*.42+base*.0031)*12.);cell=vec2f(2.*(t%4.),4.+floor(t/4.));sz.x=2.;}
 if(f==5.){cell=vec2f(floor(fract(base*.013+round(c.qs.y)*.39)*8.),7.);}
 let q=cell*.125+sz*.125*(.008+.984*fract(uv));let tex=textureSampleGrad(quaySheet,repeatSampler,q,dpdx(uv)*.12*sz,dpdy(uv)*.12*sz).rgb;
 var col=tex;var glow=tex*smoothstep(.1,.86,tex.r)*select(.82,1.44,f==4.);
 if(f==5.){glow=tex*1.6;}
 if(f>=6.){col=vec3f(.122,.102,.09)*c.qs.y*(.75+tex.r*.6);glow=vec3f(0.);}
 let wx=c.at.x+c.at.z;let wall=vec2f(wx,c.at.y);
 let wash=bellNoise(wall*vec2f(3.2,.33));let soot=bellNoise(wall*1.35)*.5+.32*wash+.18*bellNoise(wall*28.);
 let course=wall*vec2f(2.48,5.);let brick=course+vec2f(.5*floor(course.y),0.);let joint=abs(fract(brick)-.5);
 let mortar=(smoothstep(.436,.49,max(joint.x,joint.y)))*(1.-smoothstep(15.,36.,distance(c.at,camera.at)));
 let bayUV=abs(fract(uv)-.5);let pane=select(0.,1.,bayUV.x<.294 && bayUV.y<.352);
 let clay=mix(vec3f(.092,.042,.033),vec3f(.235,.136,.087),bellNoise(floor(brick)*1.73));
 let stone=mix(clay,vec3f(.32,.275,.214),mortar*.68)*(.45+soot);
 if(f<4.){col=mix(stone,col,pane);glow*=pane;}
 if(f==4.){col+=vec3f(.048,.019,.009)*wash;}
 if(f>=6.){col*=.4+soot*1.5;}
 glow*=vec3f(1.1,.7,.39)*(.52+.71*soot);
 let spill=exp(-pow(abs(c.at.y-2.4)*.31,2.))*(.5+.5*cos(wx*1.005));
 glow+=col*(vec3f(.16,.19,.24)+vec3f(.96,.42,.12)*spill)*(.35+soot);
 let d=distance(c.at,camera.at);let sky=vec3f(.085,.123,.17)*(.65+.3*c.normal.y);let ink=col*sky+glow;
 return Lit(col,c.at,c.normal,.43,.06,ink*(1.-.96*smoothstep(65.,310.,d))+vec3f(.004,.008,.013)*smoothstep(55.,280.,d));}
`
export function mesh(m,lod,t){
 let style=t.quayhouse,seed=3019+style*821,r=()=> (seed=seed*16807%2147483647)/2147483647
 function face(x,y,z,dx,dz,h,f=6,b=.5,n=1,v=1){
 function p(u,a){m.vertex(x+u*dx,y+(1-a)*h,z+u*dz,u*n,a*v,f,b)}p(0,1);p(1,1);p(1,0);p(0,1);p(1,0);p(0,0)}
 function lid(x,y,z,w,d,b){function p(i,j){m.vertex(x+i*w,y,z+j*d,i,j,6,b)}p(0,0);p(0,1);p(1,1);p(0,0);p(1,1);p(1,0)}
 function box(x,z,w,d,y,h,b,f=6){if(w>=12.5&&w<14){let l=(w-12.497)/2;let ix=Math.abs(x)>15?Math.sign(x):0,iz=Math.abs(z)>15?Math.sign(z):0;x+=l*ix*.5;z+=l*iz*.5;w=12.497+l*Math.abs(ix);d=12.497+l*Math.abs(iz)}let a=x-w/2,e=z-d/2;for(let s of [-1,1]){if(w<12.497||w>14||s*z>15||y>=4)face(x-s*w/2,y,z+s*d/2,w*s,0,h,f,b,f===4?2:Math.round(w/3)||1,Math.round(h/3.25)||1);if(w<12.497||w>14||s*x>15||y>=4)face(x+s*w/2,y,z+s*d/2,0,-s*d,h,f,b,f===4?2:Math.round(d/3)||1,Math.round(h/3.25)||1)}lid(a,y+h,e,w,d,b*.4)}
 function stack(x,z,y,r,h,n,b,k=1){for(let i=0;i<n;i++){let p=i*6.283185/n,q=(i+1)*6.283185/n;function a(l,d){m.vertex(x+Math.cos(l)*r*(d?k:1),y+d*h,z+Math.sin(l)*r*(d?k:1),0,0,6,b)}a(p,0);a(q,0);a(q,1);a(p,0);a(q,1);a(p,1)}}
 if(style===6){for(let j=0;j<5;j++){let h=12+r()*39;box(j*19-38,0,18,18,0,h,1,3);box(j*19-38,0,12,11,h,5,.3);stack(j*19-38,1,h+5,.8,r()*14,5,.3)}return}
 let id=0
 for(let i=0;i<4;i++)for(let j=0;j<4;j++){
 if(i>0&&i<3&&j>0&&j<3)continue
 let x=(i-1.5)*12.5,z=(j-1.5)*12.5,kind=(style===5?3:(style+Math.floor(r()*3))%4),rows=[3,4,6,3,5,2][style]+Math.floor(r()*4),h=4+rows*3.25
 let b=id++ +style*3
 box(x,z,12.5,12.5,.1,3.9,b,4);box(x,z,12.5,12.5,4,h-4,b,kind)
 box(x,z,13,13,3.91,.31,1);box(x,z,13.24,13.24,h-.2,.36,1.5);box(x,z,12.8,12.8,h+.16,.52,.56)
 if(kind===2||style===2){box(x,z,10,10,h+.68,6.5,b,2);box(x,z,10.4,10.4,h+7.18,.34,1.2);box(x,z,7,7,h+7.52,2.8,.7);h+=9.65}
 if(style===5||id%3===0){stack(x,z,h+.65,1.14,style===5?17:6,8,.72,.69);stack(x,z,h+(style===5?17:6),.92,.55,8,.34)}else if(id%4===0){box(x,z,3,3,h+.68,2,.21);stack(x,z,h+2.68,2.1,4,12,.51);stack(x,z,h+6.68,2.18,1.3,12,.23,.01)}else{box(x+4,z+3,1.8,.91,h+.68,2.2,.64);for(let a of [3.5,4.5])stack(x+a,z+3,h+2.88,.24,.7,6,.91)}
 for(let s of [-1,1])for(let axis=0;axis<2;axis++){
 if((axis?i:j)!==(s<0?0:3))continue
 function pier(a,y,w,l,d,v,p=.06){if(d<=.09){let offset=s*(6.25+p+d*.5);face(x+(axis?offset:a-w/2),y,z+(axis?a-w/2:offset),axis?0:w,axis?w:0,l,6,v);return}box(x+(axis?s*(6.25+p):a),z+(axis?a:s*(6.25+p)),axis?d:w,axis?w:d,y,l,v)}
 let top=4+rows*3.25
 for(let a of [-6,6]){pier(a,.18,.40,3.73,.37,1);pier(a,4,.38,top-4,.34,1.05)}
 
 for(let a of [-3.76,-2.49,0,2.49,3.76]){pier(a,.2,.16,2.79,.31,.32);pier(a,.21,.23,.47,.42,.95);pier(a,2.78,.27,.27,.43,1.46)}
 for(let y=4.24;y<top-.3;y+=3.25) pier(0,y,12.46,.124,.18,1.6)
 for(let a of [-5.74,0,5.74])pier(a,4.22,.29,top-4,.29,1.38)
 if((id+axis)%3!==0){
 for(let k=0;k<7;k++)pier(0,top+.64+k*.495,9.5-k*1.32,.51,.46,1.12)
 for(let a of [-4.6,4.6,0]){let y=top+(a?1:4);pier(a,y,.46,1.01,.55,1.42);pier(a,y+.94,.62,.19,.68,1.86);pier(a,y+1.12,.24,.72,.26,.49)}
 }
 pier(0,3.58,12.4,.14,.49,.46)
 if((id+axis+style)%3===0){
 pier(-4,4.6,.26,4.7,1.52,.26,.95)
 for(let y of [4.8,8.8])pier(-4,y,.17,.13,.65,.28,.25)
 for(let o of [-1,1])face(x+(axis?s*6.45:-4+o*.17),4.6,z+(axis?-4+o*.17:s*6.45),axis?s*1.5:0,axis?0:s*1.5,4.7,5,b)
 }else if(id%4===1){
 for(let a of [-1.8,1.8])pier(a,4,.08,top-4,.08,.12,1)
 for(let y=4.62;y<top-1;y+=3.25){pier(0,y,3.8,.12,1.1,.16,.5);pier(0,y+.91,3.8,.07,.08,.24,1);for(let a of [-.46,.46])pier(a,y,.06,3.25,.08,.23,.99);for(let q=1;q<=8;q++)pier(0,y+q*.36,.92,.04,.07,.2,1)}
 }
 }
 }
}

;$run.rule=2;$module("quayhouse.js",$m,{"game":true});
