const {base,solve,search,worst,stress}=require('./model.js');
const assert=require('node:assert/strict');
const cases={default:base,closer_path:{...base,path:4.9},wider_bus:{...base,width:2.6},limited_detection:{...base,cap:18},slower:{...base,cap:18,speed:20},weaker_braking:{...base,brake:3},longer_reaction:{...base,time:2.5}};
console.log('case,speed_kmh,reaction_s,deceleration_mps2,gap_m,outer_edge_m,path_m,cap_m,nominal_shift_m,full_range_shift_m,worst_margin_at_17m,negative_at_17m_of_10000');
for(const [name,p] of Object.entries(cases)){
 const lower=worst(p),m=solve(lower,17).margin,full=search(lower);
 if(name==='closer_path'){assert.ok(Math.abs(m+.43125)<1e-9);assert.equal(full,17.5)}
 if(name==='limited_detection')assert.equal(full,null);
 console.log([name,...Object.values(p),search(p)??'infeasible',full??'infeasible',m.toFixed(5),stress(p,[17])[0]].join(','));
}
