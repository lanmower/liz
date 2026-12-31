import{havingAt as $havingAt,module as $module}from"../../spawn/core/world.mjs";import{run as $run,site as $site}from"../../spawn/core/run.mjs";import*as $m from"./rush.js";$run.rule=3;const $s0=$site("rush.js",4,0);
export const schema={speed:'range'}
export const starts={speed:{min:0,max:1,value:1}}
export function strength(){for(const r of $havingAt($s0, 'rush'))return r.rush.speed.value;return 1}


const marks=[[0,49.7,1.53],[7,36.55,2.16],[13,23.55,2.15],[17,15.6,1.56],[20,12.05,.88],[23,10,.54],[26,8.52,.47],[27,7.91,.92],[28.38,6.16,1.94],[29,4.38,4.32],[29.95,1.74,0]]
export function rush(t){
 for(let i=1;i<marks.length;i++){
 const [b,y,n]=marks[i];if(t>b)continue
 const [a,x,m]=marks[i-1],h=b-a,u=(t-a)/h,v=1-u
 return x+(y-x)*u*u*(3-2*u)+h*u*v*(n*u-m*v)
 }
 return 1.74
}

;$run.rule=2;$module("rush.js",$m,{"game":true});
