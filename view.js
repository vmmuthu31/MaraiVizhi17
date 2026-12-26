const M=typeof module==='undefined'?{base,solve,search,worst,stress}:require('./model.js');
const controls=[
 ['speed','Approach speed',10,60,1,'km/h'],['time','Reaction time',1,3,.1,'s'],['brake','Deceleration',2,7,.1,'m/s²'],['gap','Bus front to crossing',1,25,.5,'m'],['width','Bus outer edge¹',2,3,.1,'m'],['path','Rider path¹',4,6,.1,'m'],['cap','Visibility cap',10,100,1,'m']];
const captions=[
 'A stopped bus hides a pedestrian at the kerb. When can a rider first see them?',
 'At 40 km/h the rider needs 29.01 m to stop. The view opens just 12 m away.',
 'The rider passes the crossing before stopping. A shortfall alone cannot predict a crash.',
 'Try moving the bus upstream. We test every half metre up to 25 m.',
 'A 9 m move leaves 0.99 m to spare under the starting assumptions.',
 'Vary speed, reaction, braking and bus position. Now 4,136 of 10,000 cases fall short.',
 'A 17 m move covers the full test range. The worst case has only 0.47 m left.',
 'Select 10 cm test. The rider now travels 4.9 m from the kerb. Keep the 17 m shift.',
 'All 10,000 random trials still pass. The worst combination leaves a 0.43 m shortfall.',
 'The smallest shift covering the revised range is now 17.5 m. Check the path on site.',
 'What if the rider can only see 18 m ahead? Bus placement alone no longer works.',
 'At 20 km/h the original layout passes the base case. It still fails the full range.',
 'Next, engineers must measure real sightlines and check access before changing a stop.'
];
function analyse(p,compare=false){
 const shifts=[0,compare?17:M.search(p),M.search(M.worst(p))],counts=M.stress(p,shifts);
 return shifts.map((s,i)=>s===null?null:{fixedTest:compare,shift:s,...M.solve(p,s),low:M.solve(M.worst(p),s).margin,count:counts[i]});
}
const fixed=n=>n.toFixed(2),signed=n=>(n>0?'+':'')+fixed(n),fmt=n=>n.toLocaleString('en-US');
function renderAudit(p,rows,k,t=0,caption='',progress=0){
 const q=rows[k],v=p.speed/3.6,green='#006c58',red='#bb311e',white='#1a2426',dim='#445255',gold='#a94318',ink='#f5f3ec',panel='#ffffff',color=q.margin<0?red:green;
 let a='<svg xmlns="http://www.w3.org/2000/svg" width="1280" height="720" viewBox="0 0 1280 720" style="width:100%;height:auto;display:block;font-family:Arial,sans-serif" font-family="Arial,sans-serif">';
 const rect=(x,y,w,h,c,r=0)=>a+='<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+c+'"/>',
 line=(x,y,X,Y,c,w=1,d='')=>a+='<line x1="'+x+'" y1="'+y+'" x2="'+X+'" y2="'+Y+'" stroke="'+c+'" stroke-width="'+w+'" '+(d?'stroke-dasharray="'+d+'"':'')+'/>',
 txt=(x,y,s,z=16,c=white,b=400,anchor='start')=>a+='<text x="'+x+'" y="'+y+'" font-size="'+z+'" fill="'+c+'" font-weight="'+b+'" text-anchor="'+anchor+'">'+s+'</text>',
 dot=(x,y,r,c)=>a+='<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>',
 action=(id,label)=>a+='<g data-key="'+id+'" tabindex="0" role="button" aria-label="'+label+'" style="cursor:pointer">',end=()=>a+='</g>';
 rect(0,0,1280,720,ink);
 rect(31,15,6,40,'#e53f22');txt(50,44,'MaraiVizhi 17',32,white,700);
 txt(300,41,'GRYPHIN AI',16,dim,700);
 line(30,67,1246,67,white,1);
 if(!caption){action('voice','Voice demo');rect(440,15,132,39,panel,3);txt(506,40,'Voice demo',16,white,700,'middle');end();}
 action('compare','10 cm test');rect(584,15,140,39,q.fixedTest?'#ffcf51':panel,3);txt(654,40,'10 cm test',16,q.fixedTest?white:gold,700,'middle');end();
 [['play','Replay ride'],['demo','Guided demo'],['reset','Reset'],['save','Export CSV']].forEach(([id,label],i)=>{let x=736+i*130;action(id,label);rect(x,15,120,39,i===0?white:panel,3);txt(x+60,40,label,16,i===0?ink:white,700,'middle');end()});
 rect(30,76,887,378,panel,2);rect(932,76,314,546,panel,2);
 const G=p.gap+q.shift,Y=169+p.path*28,B=169+p.width*28;
 const u=Math.min(t,p.time),b=Math.min(Math.max(t-u,0),v/p.brake);
 const remaining=q.sight-v*u-v*b+p.brake*b*b/2;
 const scale=Math.min(13,790/(Math.max(G+11,q.sight+2,q.stop+2,54)+Math.max(0,-q.margin)));
 const X=870-Math.max(0,-q.margin)*scale,x=d=>X-d*scale;
 txt(51,106,'PLAN VIEW',15,dim,700);txt(178,106,'Bus shift  +'+q.shift+' m',17,gold,700);
 txt(892,106,t===0?'At first sight':t<p.time?'Reacting':t<p.time+v/p.brake?'Braking':'Stopped',17,green,700,'end');
 rect(47,122,853,47,'#e6e3d8');rect(47,169,853,199,'#353c41');
 for(let j=0;j<853;j+=34)line(47+j,122,47+j,165,'#cccabe',1);
 for(let j=0;j<853;j+=32)rect(47+j,163,Math.min(32,853-j),6,j%64?'#fcf9ec':'#45494c');
 for(let i=0;i<9;i++)rect(X-19,177+i*21,38,11,'#e2e4df');
 line(51,356,895,356,'#c5c6c1',2,'28 18');
 line(48,Y,900,Y,'#a4bac4',1.5,'10 9');
 const edge=x(q.sight);
 rect(48,Y-5,edge-48,10,'#ee775e',1);rect(edge,Y-5,X-edge,10,'#61e6be',1);
 line(edge,Y,X,169,'#61e6be',3,'6 4');
 const busX=x(G+10),busW=10*scale;
 rect(busX+3,174,busW,B-168,'#20272a',5);
 rect(busX,169,busW,B-169,'#e84221',6);
 rect(busX+3,175,busW-6,B-181,'#141f25',4);
 rect(busX+5,177,busW-13,B-185,'#f5e7d0',3);
 for(let j=0;j<3;j++)rect(busX+busW*(.13+.24*j),178,Math.min(12,scale),7,'#c8b7a1',1);
 if(busW>50)txt(busX+busW*.48,B-17,'BUS',13,white,700,'middle');
 dot(X,162,11,'#152027');rect(X-13,154,26,14,'#ffbf29',6);dot(X,161,7,'#39261e');dot(X,169,3,'#fff');
 rect(X-96,130,105,20,'#e6e3d8');txt(X+4,146,'Pedestrian',15,white,700,'end');
 txt(59,148,'KERB',13,dim,700);
 line(x(q.stop),Y-27,x(q.stop),Y+24,'#ffcf51',4);
 const bike=x(remaining);
 rect(bike-18,Y-5,36,10,'#0b1219',5);rect(bike-12,Y-8,22,16,'#60c1f1',5);
 line(bike+7,Y-12,bike+7,Y+12,'#f5f2e6',3);dot(bike,Y,8,'#11212b');dot(bike,Y,6,'#fff');
 rect(bike+13,Y-2,5,4,'#ffeb9e',1);
 rect(54,388,13,13,'#ee775e');rect(258,388,13,13,'#179f84');rect(350,388,13,13,'#ffbf18');
 txt(74,399,'Hidden or beyond cap',15,white,700);txt(278,399,'Visible',15,white,700);txt(371,399,'Last point to start reacting',15,white,700);txt(889,399,'Rider to crossing   '+signed(remaining)+' m',16,white,700,'end');
 txt(55,431,'Rider moves right. The dashed line marks first sight. Horizontal scale varies.',15,dim);
 txt(955,110,'SCENARIO INPUTS',16,white,700);
 controls.forEach(([key,label,min,max,step,unit],i)=>{
 const y=148+i*63;
 txt(954,y,label,16);txt(1224,y,p[key]+' '+unit,16,green,700,'end');
 action(key,label);rect(948,y+4,282,34,'transparent');rect(954,y+18,268,4,'#dddcd4',2);
 const len=(p[key]-min)/(max-min)*268;
 rect(954,y+18,len,4,green,2);dot(954+len,y+20,7,white);dot(954+len,y+20,3,panel);end();
 });
 txt(954,582,'¹ Lateral distance from the kerb.',15,dim);txt(954,605,'Select a track or use arrow keys.',15,dim);
 ['Original',q.fixedTest?'Fixed shift':'Minimum shift','Full range'].forEach((label,i)=>{
 const xx=30+i*299,r=rows[i];action('row'+i,label);
 rect(xx,467,289,155,i===k?'#ffedb3':panel,2);
 if(i===k)rect(xx,467,289,4,white);
 txt(xx+17,496,label,18,white,700);txt(xx+271,496,r?'+'+r.shift+' m':'No fit',17,gold,700,'end');
 if(r){
 txt(xx+17,535,signed(r.margin)+' m',31,r.margin<0?red:green,700);
 txt(xx+17,560,'Worst margin   '+signed(r.low)+' m',16,r.low<0?red:green,700);
 txt(xx+17,587,fmt(r.count)+' / 10,000 shortfalls',16,white,700);
 rect(xx+17,600,252,5,'#dadbd4',2);rect(xx+17,600,252*r.count/10000,5,red,2);
 }else{txt(xx+17,544,'No shift up to 25 m',18,red,700);txt(xx+17,571,'meets this test.',17,dim)}
 end()});
 txt(34,656,'Sight  '+fixed(q.sight)+' m',21,white,700);
 txt(264,656,'Stopping distance  '+fixed(q.stop)+' m',21,white,700);
 txt(624,656,'Margin  '+signed(q.margin)+' m',21,color,700);
 txt(1242,656,'Seed 17027   /   Synthetic cases',16,dim,400,'end');
 rect(0,674,1280,46,white);txt(34,701,caption||(q.fixedTest?'A 10 cm change can reverse the worst margin. Compare the fixed 17 m shift with the new minimum.':'Select a layout above. Negative margins indicate a stopping shortfall. This model cannot predict collisions.'),caption?21:18,panel,caption?700:400);
 if(caption)rect(0,715,1280*progress,5,"#ffbf18");
 return a+'</svg>';
}
let memo={};
function demoFrame(seconds){
 const i=Math.min(12,Math.floor(seconds/7)),p={...M.base},local=seconds%7;
 const compare=i>=7&&i<=9;if(compare)p.path=4.9;if(i===10||i===11)p.cap=18;if(i===11)p.speed=20;
 const k=[0,0,0,0,1,1,2,1,1,2,0,0,2][i],key=JSON.stringify(p);
 const rows=memo[key]??=analyse(p,compare);
 const t=i===1?local*.15:i===2?1.05+local*.45:[4,6,9,11].includes(i)?Math.min(5,local*.8):0;
 return renderAudit(p,rows,k,t,captions[i],seconds/91);
}
if(typeof module!=='undefined')module.exports={analyse,renderAudit,demoFrame,controls};
