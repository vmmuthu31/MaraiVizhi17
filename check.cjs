const {base,solve,worst,search,stress,random}=require('./model.js'),assert=require('node:assert/strict');
const r=random(726),N=10000;
let geo=0,dyn=0,inv=0;
const start=performance.now();
for(let i=0;i<N;i++){
 const p={width:2+r(),path:4+2*r(),gap:1+24*r(),speed:10+50*r(),time:1+2*r(),brake:2+5*r(),cap:10+90*r()};
 const out=solve(p);
 // Segment from (0,0) to (d,path) against four edges of an opaque 10 m bus.
 const corners=[[p.gap,0],[p.gap+10,0],[p.gap+10,p.width],[p.gap,p.width]];
 function blocked(d){
  const side=corners.map(([x,y])=>Math.sign(d*y-p.path*x));
  return side.some((s,j)=>s!==side[(j+1)%4]);
 }
 let lo=0,hi=100;
 for(let j=0;j<50;j++){const m=(lo+hi)/2;if(blocked(m))hi=m;else lo=m}
 geo=Math.max(geo,Math.abs(lo-out.ray));
 // Integrate velocity with the midpoint rule until rest.
 let v=p.speed/3.6,dist=v*p.time;
 while(v>0){let dt=Math.min(.01,v/p.brake);dist+=dt*(v-p.brake*dt/2);v=Math.max(0,v-p.brake*dt);if(v<1e-12)break}
 dyn=Math.max(dyn,Math.abs(dist-out.stop));
 inv=Math.max(inv,Math.abs(solve({...p,speed:out.threshold}).margin));
 for(const q of [p,worst(p)]){
 const optimum=search(q);
 const needed=solve(q).stop;
 const ref=needed>q.cap?null:Math.max(0,Math.ceil(2*(needed*q.width/q.path-q.gap))/2);
 assert.equal(optimum,ref>25?null:ref);
 }
}
assert.ok(Math.max(geo,dyn,inv)<1e-8);
assert.throws(()=>solve({...base,path:2}));
assert.throws(()=>solve({...base,brake:0}));
assert.equal(search({...base,cap:18}),null);
assert.equal(search({...base,speed:10}),0);
assert.equal(solve({...base,gap:0}).sight,0);
const shifts=[0,search(base),search(worst(base))];
const results=shifts.map((s,i)=>({shift:s,...solve(base,s),worst:solve(worst(base),s).margin,negative:stress(base,shifts)[i],repeat:stress(base,shifts,31337)[i]}));
console.log(JSON.stringify({N,geometryMaxError_m:geo,stopMaxError_m:dyn,inverseMaxError_m:inv,searchChecks:N*2,elapsed_ms:performance.now()-start,base,results},null,2));
