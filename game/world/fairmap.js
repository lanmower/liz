import{adds as $adds,run as $run,site as $site}from"../../spawn/core/run.mjs";import{module as $module,nearAt as $nearAt}from"../../spawn/core/world.mjs";import{runs as $runs}from"../../spawn/net/authority.mjs";import*as $m from"./fairmap.js";$run.rule=3;const $z=(v)=>{$run.add=0;return v};const $s0=$site("fairmap.js",27,0);
export const gates=[[55,60],[55,126],[92,162],[167,163],[212,129],[217,65],[172,29],[112,27],[56,30]]
export const herd=[
 [39,32,0,'Funeral Expenses'],[41,28,1,'Ham Solo'],[43,35,0,'Mrs. Oats'],[48,27,2,'Milk Truck'],[49,35,3,'Lucifer Jr.'],[53,37,0,'Tax Evasion'],[42,41,1,'Sausage Roll'],[46,43,3,'Old Scratch'],[49,47,0,'Sir Trips'],[45,51,0,'Neigh Sayer'],[40,46,2,'The Duchess'],[61,42,0,'Velvet'],[65,39,0,'The Undertaker'],[62,48,2,'Gravy'],[65,51,1,'Lord Lard'],[39,54,0,'Lucky Number'],[48,55,3,'Small Claims'],[62,56,0,'Banshee'],[46,24,0,'Widowmaker'],[57,24,1,'Pork Chop']]
export const rails=[[130,58,8,8.5],[117,57,7.6,8.5],[147,56,7.6,8.5],[117,73,4.7,2.7],[147,74,2.7,4.7],[140,64,4.7,2.7],[122,65,2.7,4.7],[89,60,16,40],[43,81,5,6],[43,102,4,4],...[69,80,91,102,113].map(z=>[71,z,5,8]),[44,20,22,.32],[65,24,14,.32],[35,47,.3,20],[69,48,.3,22]]


function wall(a,r,x0,z0,x1,z1){
 const dx=a.x-(x0+x1)*.5,dz=a.z-(z0+z1)*.5
 const u=(x1-x0)*.5+r-Math.abs(dx),v=(z1-z0)*.5+r-Math.abs(dz)
 if(u>0&&v>0){if(u<v)$z(a.x+=$adds(dx<0?-u:u));else $z(a.z+=$adds(dz<0?-v:v))}
}
export function pasture(a,r,foot=false,lift=0){const $r=$run.rule,$t=$run.thing;try{
 if(!foot){
  wall(a,r,29.72,8,30.1,26.15);wall(a,r,29.72,33.85,30.1,560)
  if(a.x<29.86){
   a.z=Math.max(12.1+r,Math.min(525.8-r,a.z));if(a.x< -171+r&&a.z>71&&a.z<354){a.z=Math.max(73+r,Math.min(352-r,a.z));a.x=Math.max(-375+r,a.x)}else a.x=Math.max(-171+r,a.x)
   wall(a,r,-180,8,-29.8,69)
   wall(a,r,-173,357.82,-90,358.18);wall(a,r,-78,357.82,30,358.18)
   if(a.z<68){
    wall(a,r,-12.4,38.5,12.4,55.5);wall(a,r,-4.9,54.8,4.9,64.25)
    wall(a,r,-23.35,34.8,-16.65,43.2)
   }
  }else{a.x=Math.min(719.8-r,a.x);a.z=Math.max(12.1+r,Math.min(551.8-r,a.z))}
 }else
 a.x=Math.max(foot&&Math.abs(a.z-30)<3.6?28.8:30.1+r,Math.min(719.8-r,a.x));a.z=Math.max(12.1+r,Math.min(551.8-r,a.z))
 if(!foot){for(let o of $nearAt($s0, [1,a.x,1,a.z],34,'bellblock')){let $g0=$run.rule=$runs($run.thing=o);if(o.at.y+o.size.y*.5<lift+.08||o.at.y-o.size.y*.5>lift+2.7)continue
 let dx=a.x-o.at.x,dz=a.z-o.at.z,P=o.size.x*.5+r-Math.abs(dx),Q=o.size.z*.5+r-Math.abs(dz);if(P>0&&Q>0){if(P<Q)$z(a.x+=$adds(dx<0?-P:P));else $z(a.z+=$adds(dz<0?-Q:Q))}};$run.rule=$r;$run.thing=$t;}
 if(a.x<29.86||a.x>240||a.z>186)return
 for(let [x,z,w,d] of rails){if(lift>1.35&&(d<1||w<1))continue;let u=a.x-x,v=a.z-z,dx=w*.5+r-Math.abs(u),dz=d*.5+r-Math.abs(v);if(dx>0&&dz>0){if(dx<dz)$z(a.x+=$adds(u<0?-dx:dx));else $z(a.z+=$adds(v<0?-dz:dz))}}
 const f=a.x-173,g=a.z-94,L=Math.hypot(f,g);if(L<16+r){a.x=173+(L?f/L:1)*(16+r);a.z=94+(L?g/L:0)*(16+r)}
 const u=a.x-117,v=a.z-110,l=Math.hypot(u,v);if(l<22+r){a.x=117+(l?u/l:1)*(22+r);a.z=110+(l?v/l:0)*(22+r)}
}finally{$run.rule=$r;$run.thing=$t}}

;$run.rule=2;$module("fairmap.js",$m,{"game":true});
