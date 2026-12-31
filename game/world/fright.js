import{law as $law,run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./fright.js";$run.rule=3;const $z=(v)=>{$run.add=0;return v};
export const schema={age:'f32',side:'f32',motion:'f32',light:'f32'}
export const local=true
export const vertexCount=6
export const pointerEvents='none'
export const textures={castJaw:{source:'cdn/value.76a774dddc3c89df15c135d8f2fdc2fdac3a7ba05857301659921d21f4b3cf3e.png'}}
export const shader=`
fn overlay(c:VertexOutput)->vec4f {
 let k=c.thing; let t=fright_age(k); let side=fright_side(k); let move=fright_motion(k);
 let lunge=smoothstep(.035,.21,t); let second=smoothstep(.39,.56,t);
 let tick=max(0.,t-.17);let kick=move*exp(-6.*tick)*lunge;
 let aspect=camera.resolution.x/camera.resolution.y;
 var p=(c.uv-.5)*vec2f(aspect,1.);
 let zoom=1.0+move*(-.34+.51*lunge+.22*second-.105*smoothstep(.22,.4,t));
 p/=zoom*clamp(aspect/1.77,.87,1.27);
 let a=side*(.225*(1.-lunge)-.10+.22*second)*move+.081*kick*sin(56.*tick);
 p=mat2x2f(cos(a),sin(a),-sin(a),cos(a))*p;
 p+=move*vec2f(side*.23*(1.-lunge),-.09*(1.-lunge)-.046*second)+kick*vec2f(.026*sin(103.*t),.039*cos(86.*t));
 // The hands precede the mask. The lower jaw drops then snaps shut.
 p.x*=1.-.115*move*lunge*smoothstep(.28,.8,abs(p.x));
 let jaw=exp(-p.x*p.x*34.)*smoothstep(-.02,.28,p.y);
 p.y+=jaw*move*(.084-.089*lunge+.07*second+.013*sin(t*51.));
 let uv=p*vec2f(.57142857,1.)+.5;
 let shift=vec2f(.006,.002)*kick;
 var m=castJaw(uv).rgb;
 m.r=castJaw(uv+shift).r;m.b=castJaw(uv-shift).b;
 let edges=1.-smoothstep(.456,.53,max(abs(uv.x-.5),abs(uv.y-.5)));
 let glint=1.+fright_light(k)*kick*1.28;
 let dim=1.-smoothstep(.56,.75,t);
 let lum=m*edges*dim*glint;
 let opacity=smoothstep(.004,.063,t);
 return vec4f(lum,opacity);
}`
export function step(t,dt=$run.dt){$z(t.fright.age+=$law(dt))}

;$run.rule=2;$module("fright.js",$m,{"step":"each","game":true});
