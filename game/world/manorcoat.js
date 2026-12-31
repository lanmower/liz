import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./manorcoat.js";$run.rule=3;import {runoff} from "./rainFinish.js"
import {material as scenePaint} from "./relief.js"
import {material} from "./mesh/mesh.js"
import {surfaces} from "./bellart.js"


export const shader=scenePaint(surfaces,{},0,{recolor:Object.keys(surfaces),normalScale:.89,fragment:`
${runoff}
 // Grazing sky on rain-wet coping, warm light reflected from the two door lamps.
 if(camera.at.z<38.9 && mc.z<39.1){
  let nf=s.normal;let vf=normalize(camera.at-mc);let skyF=normalize(lunarAxis);
  let washF=bellNoise(vec2f(mc.x+mc.z*.32,mc.y*.34)*3.7);
  let crownF=smoothstep(3.,11.,mc.y);
  let cutF=max(0.,dot(nf,skyF));
  let lipF=smoothstep(.04,.76,nf.y);
  let glossF=pow(max(0.,dot(reflect(-vf,nf),skyF)),20.);
  let reachF=vec3f(abs(mc.x)-2.18,mc.y-2.31,mc.z-38.33);
  let goldF=(.12+.88*max(0.,dot(nf,-normalize(reachF))))/(1.+dot(reachF,reachF)*.52);
  let faceF=.38+.76*washF;
  let wetF=smoothstep(.27,.76,washF)*lipF*smoothstep(1.,4.,mc.y);
  let highF=1.-smoothstep(8.,23.,distance(camera.at,mc));
  s.color*=1.-.14*wetF;
  s.emissive+=vec3f(.081,.138,.236)*wetF*(.28+.72*pow(1.-clamp(dot(nf,vf),0.,1.),3.));
  s.emissive+=faceF*(s.color*(vec3f(.059,.096,.146)*(.12+.88*cutF)*(.34+crownF)+vec3f(.49,.213,.066)*goldF)+vec3f(.047,.072,.12)*(glossF+.13*lipF));
  s.roughness=max(.38-.19*highF,mix(s.roughness,.24,lipF*(.27+.55*washF)));
 }
 // Fallen III only. Undo the porch yaw and the lean against the broken stone.
 let deltaIII=mc-vec3f(-2.208,5.0285,35.653);
 if(all(abs(deltaIII)<vec3f(.16,.2,.17)) && s.metalness>.25){
   let along=dot(deltaIII.xz,vec2f(.12765,-.99182));
   let p=vec2f(dot(deltaIII.xz,vec2f(-.99182,-.12765)),.72138*deltaIII.y-.69254*along);
   let dx=p.x-.105*round(p.x/.105);
   let end=min(p.y,.21-p.y);
   let shoulder=1.-smoothstep(.003,.019,abs(end-.014));
   let edge=select(abs(abs(dx+.002)-.0125),min(end,abs(.0355-abs(dx))),end<.014);
   let nearWear=1.-smoothstep(1.1,3.8,distance(camera.at,mc));
   let grit=bellNoise(p*91.);
   let chip=mix(.5,bellNoise(p*362.),nearWear);
   let hit=1.-smoothstep(.014,.084,end+.029*p.x);
   let rubbed=(1.-smoothstep(.0004,.005,edge))*smoothstep(.34,.7,.62*grit+.38*chip+.19*hit);
   // Short paired scores: a dirty incision and a brighter lip, all dragged in the direction of impact.
   let rake=vec2f(p.x-.41*p.y,p.y+.41*p.x);
   let patch=smoothstep(.38,.74,bellNoise(p*32.)+.13*hit);
   let faceUpIII=smoothstep(.1,.68,c.normal.y);
   let rowIII=round(rake.y*123.);
   let driftIII=bellHash(vec2f(rowIII,7.8));
   let score=rake.y*123.-rowIII+.59*(driftIII-.5)+dx*(bellHash(vec2f(rowIII,4.))-.5)*9.+.14*(chip-.5);
   let cut=abs(score);
   let lip=abs(score-.133);
   let broken=patch*nearWear*faceUpIII*smoothstep(.32,.71,bellNoise(rake*vec2f(78.,198.))+.23*(driftIII-.5));
   let scrape=broken*(1.-smoothstep(.015,.145,cut));
   let burnish=max(rubbed,broken*(1.-smoothstep(.018,.19,lip)));
   let faceUp=smoothstep(.1,.68,c.normal.y);
   let chalk=faceUp*(.07+.59*smoothstep(.48,.88,.44*grit+.28*chip+.28*bellNoise(p*23.+7.)+.17*shoulder+.14*step(.017,abs(dx))))*(1.-.86*burnish);
   s.color=mix(s.color*(1.-.85*scrape),vec3f(.99,.7,.31),burnish);
   s.color=mix(s.color,vec3f(.58,.54,.45),chalk);
   s.roughness=mix(mix(s.roughness+.14*scrape,.24,burnish),.95,chalk);
   s.metalness=mix(s.metalness,.79,burnish)*(1.-chalk);
   s.normal=normalize(s.normal+vec3f(.38,.45,.85)*.21*(scrape-broken*(1.-smoothstep(.0,.14,lip))));
 }
 // gableStone: the three front tympana, not their projecting coping or dial.
 if(c.at.z>37.8 && c.at.z<39.1 && c.at.y>11.75 && s.color.r>1.48*s.color.g){
   s.color*=vec3f(.245,.473,.6);
 }
`})

;$run.rule=2;$module("manorcoat.js",$m,{"game":true});
