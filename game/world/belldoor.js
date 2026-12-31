import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./belldoor.js";$run.rule=3;import {build} from "./mesh/mesh.js"
import {kitOf,wood,edge,trim,gold,claret,ash,lead,cream} from "./bellart.js"
export {attributes} from "./mesh/mesh.js"
import {surfaces,textures,houseCoat} from "./bellart.js"
export {surfaces,textures}

export const shader=houseCoat(textures,`
 let dl=vec2f(abs(c.local.x),c.local.y);
 let pull=vec2f(dl.x-select(1.304,1.094,abs(belldoor_pair(c.thing))>.5),dl.y-1.18);
 let rub=bellNoise(dl*vec2f(13.,27.));let gouge=bellNoise(dl*vec2f(9.,224.));
 let thumb=1.-smoothstep(.04,.26,length(pull*vec2f(1.15,.8))+.07*(rub-.53));
 if(s.metalness>.27){
  let oxide=smoothstep(.35,.77,.33*gouge+.67*rub)*(1.-smoothstep(.08,.17,abs(c.local.z)));
  s.color*=mix(vec3f(1.15,1.04,.85),vec3f(.24,.39,.42),oxide);
  let touch=smoothstep(.127,.175,abs(c.local.z));
  s.color=mix(s.color,s.color*vec3f(1.42,1.29,1.12),touch);
  s.roughness=mix(.33+.29*oxide+.065*gouge,.218,touch);
  s.metalness*=1.-.56*oxide*(1.-touch);
 }else{
  let fibre=bellNoise(dl*vec2f(167.,4.)+rub*.7);
  s.color*=vec3f(.83+.39*fibre,.8+.36*fibre,.75+.35*fibre);
  s.roughness+=.064+.08*fibre;
  let toe=(1.-smoothstep(.0,.48,dl.y+.17*(rub-.5)))*(.27+.63*smoothstep(.5,.85,dl.x));
  let scar=smoothstep(.71,.84,gouge*.78+.22*rub)*(toe+.58*thumb);
  s.color*=vec3f(.95,.90,.87)*(.81+.23*rub+.24*thumb-.51*toe);
  s.color=mix(s.color,vec3f(.39,.21,.089),.49*scar);
  s.roughness=clamp(s.roughness+.27*toe-.09*thumb+.21*scar-.085*smoothstep(.38,.76,rub),.225,.84);
 }
`)

export const schema={open:'bool',a:'f32',side:'i8',base:'f32',pair:'i8',gnawed:'bool'}
export function mesh(m,lod,t){build(m,g=>{
 let pair=t.belldoor.pair,s=pair||1,w=pair?1.22:1.43,h=pair?2.96:2.56
 const {B,L,R,S,frame,pic,line,r}=kitOf(g)
 L(s*w/2,0,0,0,()=>{S('bw',1.63,.29);
 if(t.belldoor.gnawed){
   
   const lip=[[.205,0],[.219,.046],[.217,.069],[.243,.12],[.267,.132],[.265,.143],[.293,.158],[.329,.16],[.347,.167],[.409,.161],[.425,.167],[.465,.152],[.495,.134],[.523,.096],[.54,.038],[.548,0]]
   g.color(wood).extrude([[-w/2,0],...lip,[w/2,0],[w/2,h],[-w/2,h]],.094,.004)
   for(let i=1;i<lip.length-1;i++){
     const [x,y]=lip[i];for(let side of [-1,1])g.color(i%3?'#976039':'#ab774a').tri([x-.004,y+.004,side*.0476],[x+.004,y+.004,side*.0476],[x+.003,y+.009+.013*r(),side*.0476])
   }
 }else B(0,h/2,0,w,h,.094,wood,.014);for(let j of [-1,1])L(0,0,0,j===1?0:Math.PI,()=>{
 
 const latchClearance=.214, centre=pair?.112:.056, span=w/2-latchClearance-centre
 for(let k of [-1,1])for(let f of [0,1]){
   const x=k*(centre+span/2), bottom=f?1.39:(t.belldoor.gnawed?.209:.146),top=f?h-.122:.897,H=top-bottom,y=(bottom+top)/2
   B(x,y,.051,span-.012,H-.012,.021,edge)
   frame(x,y,.077,span,H,.049,.06,'#71472f',.011)
   frame(x,y,.106,span-.034,H-.034,.014,.014,'#ad764b',.005)
   frame(x,y,.069,span-.094,H-.094,.012,.014,'#21140f',.002)
   B(x,y,.067,span-.113,H-.133,.037,wood,.013)
   if(pair){
    frame(x,y,.087,span-.135,H-.166,.014,.016,'#ae7842',.004)
    const a=span*.5-.078,b=H*.5-.095
    g.save().translate(x,y,.091).color('#71472f').extrude([[-a,-b+.081],[0,-b],[a,-b+.081],[a,b-.081],[0,b],[-a,b-.081]],.023,.006).restore()
    if(f)for(let end of [-1,1]){
      let Y=y+end*(b-.14)
      g.save().translate(x,Y,.105).color('#41251a').extrude([[0,.104],[.048,0],[0,-.104],[-.048,0]],.01).restore()
      g.save().translate(x,Y,.112).color('#bb9155').extrude([[0,.078],[.032,0],[0,-.078],[-.032,0]],.009).restore()
    }
   }
   else {
    S('bw',.62,.36);frame(x,y,.087,span-.142,H-.162,.012,.013,'#a47549',.003)
    
    frame(x,y,.085,span-.175,H-.195,.007,.009,'#42251c')
    S('bw',1.63,.29)
   }
 }
 const sign=s*j, u=sign*(w*.5-.126),brass='#b69459',silver='#c9a574'
 S('bi',.62,.29,.66)
 L(u,1.14,0,0,()=>{
   
   B(0,0,.056,.119,.274,.018,'#704526',.008)
   for(const y of [-.136,.136]){R([0,y,.048],[0,y,.066],brass,.055,.042,16);R([0,y,.066],[0,y,.073],lead,.007)}
   B(0,0,.067,.105,.26,.012,brass,.004);frame(0,0,.075,.09,.24,.005,.006,silver)
   for(const [z,Z,d,D,c] of [[.068,.08,.048,.047,lead],[.08,.088,.047,.042,brass],[.088,.119,.029,.021,brass],[.119,.132,.024,.045,silver],[.132,.143,.045,.05,brass],[.143,.154,.051,.051,silver],[.154,.17,.049,.033,brass],[.17,.177,.033,.016,silver]])R([0,.06,z],[0,.06,Z],c,d,D,20)
   R([0,-.046,.072],[0,-.046,.083],edge,.012);B(0,-.065,.079,.013,.032,.008,'#191713')
 })
 for(let y of [.23,h*.5,h-.25]){let x=-sign*w*.5;R([x,y-.108,0],[x,y+.108,0],lead,.031,.031,12);for(let k of [-1,1]){R([x,y+k*.109,0],[x,y+k*.13,0],brass,.036,.02);B(x+sign*.063,y+.04*k,.053,.114,.062,.012,lead,.005);R([x+sign*.094,y+.04*k,.059],[x+sign*.094,y+.04*k,.063],brass,.008)}}
 if(j===1)B(sign*(w*.5-.004),1.17,0,.014,.22,.063,brass,.005)
 if(pair){
   
   S('bw',1.4,.38);frame(0,2.096,.067,.213,1.38,.017,.033,'#744933',.005)
   for(let side of [-1,1])B(.078*side,2.096,.062,.012,1.293,.021,'#a7774a',.005)
   S('bi',.36,.31,.62)
   R([0,2.07,.049],[0,2.07,.093],'#563921',.133,.124,24)
   g.color(brass).torus([0,2.07,.095],[0,0,1],.119,.009,24)
   for(let v=0;v<12;v++){
    g.save().translate(0,2.07,.099).rotate(0,0,v*Math.PI/6).color(v%2?gold:brass).sphere([0,.072,0],[.017,.04,.014],8).restore()
   }
   R([0,2.07,.09],[0,2.07,.146],brass,.058,.039,16)
   R([0,1.781,.05],[0,1.781,.128],'#805430',.059,.04,16)
   g.color(gold).torus([0,1.925,.156],[0,0,1],.145,.019,32)
   R([-.055,2.07,.155],[.055,2.07,.155],gold,.032,.032,14)
   for(let sign of [-1,1])R([.046*sign,2.07,.155],[.058*sign,2.07,.155],silver,.036,.032,12)
   g.color(brass).sphere([0,1.78,.156],[.051,.029,.03],12)
 }
 })})
})}

;$run.rule=2;$module("belldoor.js",$m,{"game":true});
