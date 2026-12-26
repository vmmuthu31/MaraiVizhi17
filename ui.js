(()=>{
 const root=document.getElementById('app'),extra=document.getElementById('extra');
 let guided=false,p={...base},rows=analyse(p),k=0,frame;
 function draw(t=0){
 root.innerHTML=renderAudit(p,rows,k,t);
 extra.textContent='Selected layout at the zero-margin threshold: '+fixed(rows[k].threshold)+' km/h. This is a mathematical boundary only.';
 }
 const script=["At a college gate, a stopped bus hides a pedestrian. Watch the motorbike approaching from the left.", "At forty kilometres an hour, the rider needs twenty-nine metres to stop. Only twelve are available.", "By the time the rider reacts, the bike has already passed the crossing.", "Our team, Griffin A I, built this offline simulator to test a simple change. Move the bus stop.", "Nine metres back, the rider now stops just short of the crossing. But will that always work?", "Vary reaction time, speed, braking and bus position. Over four thousand simulated rides fall short.", "At seventeen metres, even the worst combination leaves nearly half a metre to spare.", "Now watch what happens when the rider moves just ten centimetres closer to the kerb.", "Ten thousand random trials still pass. Yet the worst combination falls short by forty-three centimetres.", "Checking that combination changes our answer to seventeen and a half metres for this example.", "If visibility drops to eighteen metres, moving the bus alone cannot solve the problem.", "Even at twenty kilometres an hour, the starting layout only works under some assumptions.", "Next, we'll measure sightlines on a closed site. These simulations cannot tell us how many crashes we'd prevent."];
 let activeVoice=false,spoken=-1,voiceError=false;
 function stopSpeech(){
  if(activeVoice)window.speechSynthesis.cancel();
  activeVoice=false;
 }
 function speak(i){
  if(i===spoken||i>=script.length)return;
  spoken=i;
  const synth=window.speechSynthesis;
  synth.cancel();
  const u=new SpeechSynthesisUtterance(script[i]);
  const voices=synth.getVoices().filter(v=>v.localService&&/^en/i.test(v.lang));
  const match=voices.find(v=>v.name.includes("Rishi"))||voices.find(v=>v.lang==='en-IN')||voices[0];
  if(!match){voiceError=true;return}
  u.voice=match;u.lang=match.lang;u.rate=1.07;
  u.onerror=e=>{if(e.error!=='canceled'&&e.error!=='interrupted')voiceError=true};
  synth.speak(u);
 }
 function animate(demo,voice=false){
 voiceError=voice&&!(window.speechSynthesis&&window.SpeechSynthesisUtterance);
 activeVoice=voice&&!voiceError;spoken=-1;
 if(activeVoice)speak(0);
  guided=demo;const start=performance.now(),duration=demo?91:p.time+p.speed/3.6/p.brake;
 function step(now){
 const t=Math.max(0,Math.min(duration,(now-start)/1000));
 if(activeVoice){if(t>=91)stopSpeech();else speak(Math.max(0,Math.floor(t/7)))}
 if(demo&&t<91){root.innerHTML=demoFrame(t);extra.textContent=voiceError?'Local English voice unavailable. Captions remain on. Reset to exit.':'Guided replay of the default scenarios. Reset to exit.'}
 else {guided=false;draw(demo?0:t)}
 if(t<duration)frame=requestAnimationFrame(step);
 }
 frame=requestAnimationFrame(step);
 }
 function download(){
 const csv=[Object.keys(p).join(',')+',layout,shift_m,sight_m,stop_m,margin_m,worst_m,threshold_kmh,negative_of_10000,seed',
 ...rows.map((r,i)=>Object.values(p).join(',')+','+['original',rows[0].fixedTest?'fixed17':'minimum','full'][i]+','+(r?[r.shift,r.sight,r.stop,r.margin,r.low,r.threshold,r.count,17027].join(','):'infeasible,,,,,,,17027'))].join('\n');
 const link=document.createElement('a');link.href=URL.createObjectURL(new Blob([csv],{type:'text/csv'}));link.download='MaraiVizhi17.csv';link.click();setTimeout(()=>URL.revokeObjectURL(link.href),2000);
 }
 function act(e){
 const id=e.target.closest('[data-key]')?.dataset.key;if(!id)return;
 const item=controls.find(a=>a[0]===id);
 if(e.key&&!['Enter',' ','ArrowUp','ArrowRight','ArrowDown','ArrowLeft'].includes(e.key))return;
 if(e.key?.startsWith('Arrow')&&!item)return;
 e.preventDefault();if(guided&&id!=='reset')return;cancelAnimationFrame(frame);stopSpeech();guided=false;
 if(id==='demo'||id==='voice'||id==='reset'){p={...base};rows=analyse(p);k=0}
 if(id==='compare'){p={...base,path:4.9};rows=analyse(p,true);k=1}
 if(id==='play'||id==='demo'||id==='voice'){animate(id!=='play',id==='voice');return}
 if(id==='save')download();
 if(id.startsWith('row')&&rows[+id[3]])k=+id[3];
 if(item){
 const [key,label,min,max,step]=item,box=root.firstElementChild.getBoundingClientRect();
 const n=e.key?p[key]+(['ArrowLeft','ArrowDown'].includes(e.key)?-step:step):min+(max-min)*((e.clientX-box.left)*1280/box.width-954)/268;
 p[key]=+Math.min(max,Math.max(min,min+Math.round((n-min)/step)*step)).toFixed(2);
 rows=analyse(p);k=0;
 }
 draw();if(e.key)root.querySelector('[data-key="'+id+'"]').focus();
 }
 if(typeof window!=='undefined'&&window.speechSynthesis){
  window.speechSynthesis.getVoices();
  window.addEventListener('pagehide',stopSpeech);
 }
 root.addEventListener('click',act);root.addEventListener('keydown',act);draw();
})();
