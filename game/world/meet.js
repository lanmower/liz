import{destroy,havingAt as $havingAt,module as $module,spawnAt as $spawnAt}from"../../spawn/core/world.mjs";import{me}from"../../spawn/net/players.mjs";import{pointer}from"../../spawn/device/device.mjs";import{run as $run,site as $site}from"../../spawn/core/run.mjs";import*as $m from"./meet.js";$run.rule=3;const $s0=$site("meet.js",10,0),$s1=$site("meet.js",15,1),$s2=$site("meet.js",17,2),$s3=$site("meet.js",19,3),$s4=$site("meet.js",20,4),$s5=$site("meet.js",21,5),$s6=$site("meet.js",21,6);const motoring=()=>false,endBuilderRide=()=>{}
const places=[['Manor drive',0,18.73,3.14],['Manor entrance',0,34,3.14],['Manor foyer',0,43,3.14],['Archives',-.86,56,0],['Attic stairs',-.81,53.99,0],['West graves',-22,4,0],['Mortuary',17.5,92,3.14],['West road',-44,14,1.57]]
let tab,panel,rows=[],open=false,last=[]
const css='font: bold 13px Georgia;color:#f8e3b8;background:#100f10eb;border:1px solid #a48a59;border-radius:5px;text-align:center;cursor:pointer;&:active{background:#65452a}'
function close(){if(panel)destroy(panel);panel=null;open=false;last=[];rows=[]}
export function meetBuilders(body,h){const $r=$run.rule,$t=$run.thing;try{
 const ready=!!me.builds&&!me.god
 $run.rule=2;if(body.meetReady!==ready)body.meetReady=ready
 if(!ready){if(tab)destroy(tab);tab=null;close();return false}
 if(!tab?.press)tab=$spawnAt($s0, {press:{},text:pointer.touch?'Meet':'T · Meet',style:css+'position:absolute;z-index:89;left:10px;top:calc(env(safe-area-inset-top) + 155px);padding:10px 13px;'})
 if(!pointer.touch)tab.style="display:none"; if(tab.press.pressed||h.meet.pressed){if(open)close();else open=true}
 h.look.locked=!open
 if(!open)return false
 const others=[]
 for(const t of $havingAt($s1, 'player','motion/move','at'))if(t.player&&t.player!==me&&t.meetReady&&t.at.space===body.at.space)others.push(t)
 if(!panel?.style||others.length!==last.length||others.some((v,i)=>v!==last[i])){
 close();open=true;last=others;rows=others.map(t=>$spawnAt($s2, {text:'Go to  ·  '+t.player.name,press:{},style:css+'padding:12px;margin-top:5px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;'}))
 const list=rows.slice()
 list.push($spawnAt($s3, {text:'LOCATIONS',style:'padding:12px 0 4px;color:#dfc998;'}))
 for(const [name] of places){let r=$spawnAt($s4, {text:name,press:{},style:css+'padding:10px;margin-top:4px;'});rows.push(r);list.push(r)}
 panel=$spawnAt($s5, {style:css+'position:absolute;top:calc(env(safe-area-inset-top) + 204px);left:10px;width:min(230px,70vw);max-height:44vh;overflow:auto;padding:10px;z-index:90;',scroll:{},children:[$spawnAt($s6, {text:motoring()?'JUMP ENDS THIS DRIVE':others.length?'BUILDERS HERE':'No other builders here',style:'padding:5px;color:#dfc998;'}),...list]})
 }
 const i=rows.findIndex(row=>row.press.pressed)
 if(i>=others.length&&me.builds){
  const [,x,z,turn]=places[i-others.length];if(motoring())endBuilderRide()
  body.at=[1,x,z===53.99?12.88:z===56?9.24:.94,z];body.velocity=[0,0,0];body.motion.move.vy=0;h.look.turn=turn;h.look.tilt=-.08;h.look.locked=true;close();return true
 }
 const other=others[i];if(!other?.meetReady||!me.builds)return false
 if(motoring())endBuilderRide()
 h.look.locked=true
 const {space,x,y,z}=other.at
 body.at=[space,x,y<.6&&x< -30?.94:y,z];body.velocity=[0,0,0];body.motion.move.vy=0;h.look.turn=other.rotation.y;h.look.tilt=0;close();return true
}finally{$run.rule=$r;$run.thing=$t}}

;$run.rule=2;$module("meet.js",$m,{"game":true});
