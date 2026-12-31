import{mainCamera}from"../../spawn/draw/gpu.mjs";import{module as $module,time}from"../../spawn/core/world.mjs";import{run as $run}from"../../spawn/core/run.mjs";import*as $m from"./pumpcourt.js";$run.rule=3;
import {build,material} from "./mesh/mesh.js"
import {surfaces as kit} from "./bellart.js"
export {attributes} from "./mesh/mesh.js"
export const schema='u8'
export const local=true
export const surfaces={bb:kit.bb,bs:kit.bs,bi:kit.bi}
export const shader=material(surfaces,{},0,{recolor:['bb','bs','bi'],fragment:`let wet=bellNoise(vec2f(c.at.x+c.at.z,c.at.y*.18)*11.);s.color*=.55+.45*wet;s.roughness*=.62+.34*wet;`})
const {sin,cos,PI,hypot}=Math

export function step(t){const $r=$run.rule,$t=$run.thing;try{
 let k=t.pumpcourt;if(k<1||k>4)return
 const eye=mainCamera?.at;if(!eye||Math.abs(eye.x+324)>180||Math.abs(eye.z-234)>180)return
 $run.rule=2;let a=(time.now*1.22)%(2*PI),x=6+1.24*cos(a),y=3.6+1.24*sin(a),d=hypot(x,y-10),b=Math.atan2(y-10,x)+Math.acos((36+d*d-41)/(12*d))
 if(k===1)t.rotation.z=a
 if(k===2)t.rotation.z=b
 if(k===3){t.at.z=234-x;t.at.y=y;t.rotation.z=Math.atan2(x-6*cos(b),10+6*sin(b)-y)}
 if(k===4)t.at.y=10-6*sin(b);$run.rule=$r;
}finally{$run.rule=$r;$run.thing=$t}}
export function mesh(m,lod,t){build(m,g=>{
 let iron=()=>g.surface('bi',1).color('#687570').metalness(.54).roughness(.54),rim=()=>g.surface('bi',.8).color('#d29659').metalness(.49),brick=()=>g.surface('bb',2).color('#ac7864').metalness(0),stone=()=>g.surface('bs',2).color('#b4ab98').metalness(0)
 let B=(x,y,z,w,h,d,b=0)=>g.box([x-w/2,y-h/2,z-d/2],[x+w/2,y+h/2,z+d/2],b),C=(x,y,z,h,r,s=r,n=14)=>g.cylinder([x,y,z],[x,y+h,z],r,s,n),A=(x,y,z,d,r)=>g.cylinder([x,y,z],[x,y,z+d],r,r,16),R=(x,y,z,r,h)=>g.torus([x,y,z],[0,0,1],r,h,36),glow=()=>g.save().surface(null).color('#cc7b36').emissive('#ff9031',3)
 iron();switch(t.pumpcourt){
 case 0:
 for(let [x,z,w,d] of [[-3.5,0,11,4],[5.5,-.875,7,2.25],[5.5,1.625,7,.75]]){brick();B(x,.38,z,w,.76,d);stone();B(x,.78,z,w,.26,d+.08,.025)}
 for(let i of [-1,1]){iron();C(0,.89,i*.9,9,.82,.42);for(let y of [1,1.5,9,9.6]){rim();C(0,y,i*.9,.23,y<2?.94:.7)}A(0,10,-1.6,3.2,.39)}
 iron();C(-6,.9,0,4.75,1.51,1.51,24);for(let y of [1,1.35,4.9,5.52]){rim();C(-6,y,0,.15,1.59,1.59,24)}
 for(let j=0;j<16;j++){let a=j*.393;iron();C(-6+1.5*sin(a),1,1.5*cos(a),4.8,.074)}
 iron();B(6,2.2,-.82,1.6,2.7,1.4,.08);rim();A(6,3.6,-2,3,.32);A(-6,3.6,1.48,.31,.6);glow();A(-6,3.6,1.79,.02,.51);g.restore();iron();g.cylinder([-6,3.6,1.83],[-5.75,3.8,1.83],.05,.012,6);break
 case 1:R(0,0,0,3.19,.27);rim();R(0,0,.2,3.18,.075);A(0,0,-.43,.87,.68);A(1.24,0,0,.85,.23);for(let i=0;i<12;i++){g.save().rotate(0,0,i*PI/6);iron();C(0,.52,0,2.61,.17,.082,8);rim();C(0,2.83,0,.22,.18);g.restore()}break
 case 2:B(0,0,0,12.4,.52,.5,.07);for(let i of [-1,1]){g.save().rotate(0,0,.135*i);B(3,0,0,6,.21,.4);B(-3,0,0,6,.21,.4);g.restore()}rim();for(let x of [-6,0,6])A(x,0,-.49,x===6?2.36:.98,.39);break
 case 3:C(0,0,0,6.403,.14);rim();for(let y of [0,6.403])A(0,y,-.26,.52,.36);break
 case 4:rim();C(0,-7,0,7,.19);break
 case 5: 
 brick();B(0,5,0,8,10,9);stone();for(let y of [.55,2,9.4,10])B(0,y,0,8,.29,9.61)
 for(let i of [-1,1]){g.save().translate(0,11.25,i*2.3).rotate(i*.49,0,0);iron();B(0,0,0,8,.28,5.55);g.restore();g.save().rotate(0,i<0?PI:0,0);brick();B(-3.6,5,4.64,.73,10,.63);stone();B(-3.6,9,4.64,.92,.48,.82)
 for(let x of [-2.25,0,2.25]){iron();B(x,4.77,4.56,1.86,5,.13);A(x,7.23,4.51,.12,.93);g.save().surface(null).emissive(x?'#73959f':'#ff9546',x?.11:.48);B(x,4.91,4.64,1.48,4.64,.04);A(x,7.23,4.64,.02,.74);g.restore();for(let j=-1;j<=1;j++)B(x+j*.39,5.19,4.69,.05,5.33,.05);for(let j=3;j<=7;j++)B(x,j,4.69,1.57,.06,.05);stone();for(let j=-4;j<=4;j++){g.save().translate(x,7.23,4.69).rotate(0,0,j*.35);B(0,.99,0,.326,j?.25:.48,.3);g.restore()}}g.restore()}break
 case 6:brick();C(0,0,0,27,2.8,1.46,20);for(let y of [1,6,14,23,25,26]){stone();C(0,y,0,.47,3.09-y*.05)}glow();C(0,27,0,.15,1.35);g.restore();break
 case 7:brick();C(0,0,0,1.8,5,5,32);iron();C(0,1.7,0,4,4.83,4.83,32);for(let y of [2,3.6,5.6]){rim();C(0,y,0,.17,4.97,4.97,32)}for(let j=0;j<24;j++){g.save().rotate(0,j*PI/12,0);iron();C(0,1.8,4.85,5,.07);g.restore()}iron();g.torus([0,6.72,0],[0,1,0],4.85,.06,36);g.save().surface(null).roughness(.09).color('#142729').emissive('#538485',.11);C(0,5.69,0,.14,4.76,4.76,32);g.restore();break
 case 8:for(let i of [-1,1]){iron();g.tube([[-5,0,i*.51],[-5,1,i*.51],[-4.8,1.47,i*.51],[-4.25,1.66,i*.51],[4.25,1.66,i*.51],[4.8,1.47,i*.51],[5,1,i*.51],[5,0,i*.51]],.39,12);for(let x of [-4,-1,1,4]){rim();g.cylinder([x,1.66,i*.51],[x+.16,1.66,i*.51],.51,.51,12)}}iron();A(0,1.66,.73,.72,.11);g.color('#b83626');R(0,1.66,1.42,.48,.06);for(let j=0;j<3;j++){g.save().translate(0,1.66,1.42).rotate(0,0,j*PI/3);B(0,0,0,1,.063,.06);g.restore()}break
 case 9:stone();B(0,-.12,0,8,.24,8);iron();for(let j=-6;j<=6;j++)B(j*.13,.006,0,.08,.023,1.3);break
 case 10:brick();B(0,5,0,.5,10,9); 
 for(let s of [-1,1]){g.tri([0,10,0],[0,12.5,0],[0,10,4.5*s])}break
 }
})}

;$run.rule=2;$module("pumpcourt.js",$m,{"step":"each","game":true});
