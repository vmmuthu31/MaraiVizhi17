'use strict';
const base={speed:40,time:1.5,brake:5,gap:6,width:2.5,path:5,cap:100};
function solve(p,shift=0){
 const {speed,time,brake,gap,width,path,cap}=p;
 if(![speed,time,brake,gap,width,path,cap,shift].every(Number.isFinite)||speed<0||time<0||brake<=0||width<=0||gap<0||path<=width||cap<=0||shift<0)throw RangeError("Invalid layout or dynamics");
 const v=speed/3.6, ray=(gap+shift)*path/width, sight=Math.min(ray,cap);
 const stop=v*time+v*v/(2*brake);
 return {ray,sight,stop,margin:sight-stop,threshold:3.6*(Math.sqrt((brake*time)**2+2*brake*sight)-brake*time)};
}
function perturb(p,a,b,c,d){
 return {...p,speed:p.speed+5*a,time:p.time+.5*b,brake:p.brake-c,gap:p.gap-.5*d};
}
function worst(p){return perturb(p,1,1,1,1)}
function search(p){
 for(let i=0;i<=50;i++)if(solve(p,i/2).margin>=0)return i/2;
 return null;
}
function random(seed){return ()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)}
function stress(p,shifts,seed=17027,N=10000){
 const r=random(seed),u=()=>2*r()-1;
 const counts=shifts.map(()=>0);
 for(let i=0;i<N;i++){
  const q=perturb(p,u(),u(),u(),u());
  shifts.forEach((s,j)=>{if(s!==null&&solve(q,s).margin<0)counts[j]++});
 }
 return counts.map((n,i)=>shifts[i]===null?null:n);
}
if(typeof module!=='undefined')module.exports={base,solve,worst,search,stress,random};
