import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./roadSound.js";$run.rule=3;import {restHouse} from "./listening.js"
import {sound} from "./sound/sound.js"
const events=[
[18.25,'cdn/sfx-click.mp3',.21],[19.61,'cdn/sfx-click.mp3',.21],
[0,'cdn/sfx-inside-old-car-idling-engine-low-rumbling-loop.mp3',.25,true],
[0,'cdn/sfx-heavy-rain-on-car-roof-interior-loop.mp3',.16,true],
[0,'cdn/value.6e0e2168c3adb7ad4b5af1b4fb2a55aac310ecf0c0edbc3cbde2cf1048101ce1.mp3',.15,'music'],
[.29,'cdn/value.eac0140bb9b715a254efb5aff074d282cf9c61861a4462a0841a4450856fc130.mp3',1.02,'voice'],
[2.47,'cdn/value.d96cc151a97de5c18479ecf984eecc0eba9be671e9c5e4c67d901f92181424af.mp3',1.02,'voice'],
[5.32,'cdn/value.a4064dd54b9eee1154aa42907a69503936fe608e1174e3c2bb803236193541a6.mp3',1.02,'voice'],
[6.45,'cdn/value.23f70d0894606859fd76c0d2b7308e1f8d2c5c8ef0ec16b1cabbc5d2691ecb90.mp3',1.02,'voice'],
[11.49,'cdn/value.0f2dd32e54a05d8f6120d98cf1aefe93abc4a4fde83dcb85ae42f636286111bb.mp3',1.02,'voice'],
[14.96,'cdn/value.b32515f1194d5bc599b46067816ce033f6613728c5a86075f972b44103bffcbe.mp3',1.02,'voice'],
[36.54,'cdn/value.fac74cd704bbab1e8b92dc777039845fd9e12d6ae27215ee7c02e9a5a688f34c.mp3',1.02,'voice'],
[20.78,'cdn/value.81a79aa771f9bee4bd1b9a6f53cfb8c36b154106f3707116ad966090f49fd069.mp3',.78,'voice'],
[25.82,'cdn/value.d284812543733886c3c6cc985e4343b6ce179a5ed02f44f71b14cb79fa5ac89d.mp3',.29,'music'],
[26,'cdn/value.3bea3b1ee51ed685413ebff49c10f4832bdbb7d7f9efffb357c973e999add1d9.mp3',1.2,'voice'],
[27.14,'cdn/sfx-whoosh.mp3',.57],
[28.68,'cdn/sfx-whoosh.mp3',.92],
[29.14,'cdn/sfx-car-windshield-exploding-shower-of-glass.mp3',.86],
[30.52,'cdn/sfx-heavy-car-rollover-roof-crushing-metal-scrape.mp3',.95],
[28.8,'cdn/sfx-car-accelerates-on-wet-road-interior.mp3',.24],

[0.01,'cdn/sfx-car-interior-speeding-wet-road-engine-rumble-loop.mp3',.29,true],
[17.38,'cdn/sfx-slow-nervous-breathing-male-close-mic.mp3',.21],
[27.32,'cdn/sfx-heavy-car-rollover-roof-crushing-metal-scrape.mp3',.16],
[29,'cdn/sfx-violent-car-crash-metal-crunch-windshield-shattering.mp3',.94],
[29,'cdn/sfx-hit.mp3',.83],
[29.32,'cdn/sfx-high-pitched-tinnitus-ear-ringing-fading-out.mp3',.26],
[30.98,'cdn/value.cb01d1e8954c271c92ea22beebbf894d6353b56e9f83f96c63c54346e2934047.mp3',.55,'music'],
[32.33,'cdn/sfx-slow-nervous-breathing-male-close-mic.mp3',.24],
[35.03,'cdn/sfx-broken-glass-tinkles-falls.mp3',.29],
]
for(let i=0;i<16;i++)events.push([i*1.8+.28,'cdn/sfx-wet-windshield-wiper-sweep.mp3',i>=10?.038:.084])
let tracks=[]
export function mixRoad(last,t,stop=false,load=0){if(stop){for(let [a,n] of tracks)a.stop(n===30.98&&stop===2?3.6:.24);tracks=[];return}
 if(last<0)restHouse()
 if(last<30.62&&t>=30.62)for(let [a,n] of tracks)if(n>0)a.stop(.095)
 if(t>30.49&&tracks[1]?.[1]===0)tracks[1][0].gain=.19*Math.max(0,Math.min(1,(t-33.45)/2.85,(43.4-t)*2))
 for(let [n,file,gain,loop] of events)if(last<n&&t>=n)tracks.push([sound(file,null,{gain,rate:n===18.25?.71:n===19.61?.56:n===27.14?.43:n===27.32?.48:1,loop:loop===true,group:loop==='music'?'music':loop==='voice'?'voice':'sfx'}),n])
 for(let [a,n] of tracks)if(n===30.98||n===32.33){
 const duck=Math.max(0,Math.min(1,(t-36.16)*3,(41.8-t)*3));a.gain=n===30.98?.47-.28*duck:.24-.2*duck
 }
 
 const quiet=Math.max(0,Math.min(1,(t-.25)*2,(25.3-t)*2))
 if(tracks[0]?.[1]===0&&t<16.8)tracks[0][0].gain=.25-.14*quiet
 if(t<30.49&&tracks[1]?.[1]===0)tracks[1][0].gain=.16-.085*quiet
 if(tracks[2]?.[1]===0&&t<16.8)tracks[2][0].gain=.15-.085*quiet
 if(t<29)for(let [a,n] of tracks)if(n===.01){
  a.rate=.83+.56*load+.13*Math.min(1,Math.max(0,t-27))
  a.gain=.036+.36*load+.13*Math.min(1,Math.max(0,t-26.3))
  a.gain*=1-.63*quiet; a.gain*=1-.79*Math.max(0,Math.min(1,(t-17)/2,(26.4-t)*2))
  if(t>25.8)a.gain*=.42
 }
 
 if(t>=16.8&&t<29){
  let hush=Math.max(0,Math.min(1,(t-16.8)/1.36,(26.6-t)/1.25));
  
  const tail=Math.max(0,Math.min(1,(25.35-t)/1.25))
  if(tracks[0]?.[1]===0)tracks[0][0].gain=.25-.14*tail-(.184-.14*tail)*hush
  if(tracks[2]?.[1]===0)tracks[2][0].gain=(.15-.085*tail)*(1-hush)+.025*Math.min(1,Math.max(0,(t-26)*2.2))
 }
 if(last<29&&t>=29)for(let [a,n] of tracks)if(n<29&&n!==0)a.stop(.04)
 if(last<29&&t>=29){tracks[0]?.[0].stop(.04);tracks[2]?.[0].stop(.05)}
}

;$run.rule=2;$module("roadSound.js",$m,{"game":true});
