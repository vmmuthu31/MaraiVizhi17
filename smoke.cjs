// Exercise inline scripts with a minimal event host. No browser dependency.
const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict');
const events={},extra={};let tick,blob;
const root={addEventListener:(k,f)=>events[k]=f,firstElementChild:{getBoundingClientRect:()=>({left:0,width:1280})},querySelector:()=>({focus(){}})};
const utterances=[],synth={getVoices:()=>[{name:'Rishi',lang:'en-IN',localService:true}],speak:u=>utterances.push(u.text),cancel:()=>{}};
class SpeechSynthesisUtterance{constructor(text){this.text=text}}
const ctx=vm.createContext({window:{speechSynthesis:synth,SpeechSynthesisUtterance,addEventListener(){}},SpeechSynthesisUtterance,document:{getElementById:id=>id==='app'?root:extra,createElement:()=>({click(){}})},Blob,URL:{createObjectURL:b=>{blob=b}},performance:{now:()=>0},requestAnimationFrame:f=>tick=f,cancelAnimationFrame:()=>{},setTimeout:()=>{}});
for(const m of fs.readFileSync('MaraiVizhi17.html','utf8').matchAll(/<script>([\s\S]*?)<\/script>/g))vm.runInContext(m[1],ctx);
function act(key,clientX=954,arrow){events[arrow?'keydown':'click']({target:{closest:()=>({dataset:{key}})},clientX,key:arrow,preventDefault(){}})}
function has(s){assert.ok(root.innerHTML.includes(s),s)}
has('-17.01 m');act('row1');has('Sight  30.00 m');act('row2');has('Sight  46.00 m');act('play');tick(5000);has('Stopped');act('cap');has('No fit');act('reset');act('speed',0,'ArrowUp');has('41 km/h');
for(const k of ['speed','time','brake','gap','width','path','cap']){
 for(const x of [954,1222]){act(k,x);assert.doesNotMatch(root.innerHTML,/NaN|Infinity|undefined/)}
}
act('compare');has('Fixed shift');has('-0.43 m');has('+17.5 m');act('demo');tick(51000);has('Fixed shift');tick(72000);has('18 m');tick(91000);has('-17.01 m');act('voice');for(let i=1;i<=13;i++)tick(7000*i);assert.deepEqual(utterances,fs.readFileSync('narration.txt','utf8').trim().split('\n'));act('save');
blob.text().then(s=>{assert.equal(s.split('\n').length,4);assert.match(s,/4136,17027/);console.log('PASS bundled scripts, layouts, replay, controls, guided demo, CSV')});
