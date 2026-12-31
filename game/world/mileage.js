import{run as $run}from"../../spawn/core/run.mjs";import{module as $module}from"../../spawn/core/world.mjs";import*as $m from"./mileage.js";$run.rule=3;
const bends=[[0,14],[32,14],[94,31],[173,6],[228,24],[350,24],[407,8],[489,34],[568,14],[670,14]]
export const city=4500,total=city+720
const coast=[[1940,14],[2110,14],[2300,58],[2550,-8],[2660,-8],[2820,29],[3050,-30],[3230,-30],[3470,34],[3620,5],[3830,5],[3950,34],[4180,-20],[4370,14],[4500,14]]
export function route(s){let road=s<1940?bends:coast;if(s<1940)s=Math.max(0,s)%660;for(let i=1;i<road.length;i++){let [x,a]=road[i-1],[y,b]=road[i];if(s<y){let t=Math.max(0,(s-x)/(y-x));return a+(b-a)*t*t*(3-2*t)}}return 14}
export function slope(s){return (route(s+.5)-route(s-.5))}
export const obstacles=[0,660,1320].flatMap(k=>[[82,1],[155,-1],[214,1],[319,-1],[403,1],[487,-1],[548,1]].map(([m,d])=>[m+k,d])).concat([2130,2225,2320,2435,2505,2610,2730,2860,2990,3100,3185,3280,3375,3475,3560,3660,3800,3900,4010,4100,4240,4360,4430].map((m,i)=>[m,[1,-1,-1,1,-1,1,1,-1][i%8]]))

;$run.rule=2;$module("mileage.js",$m,{"game":true});
