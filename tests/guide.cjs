const {load}=require('./harness.cjs');
const assert=require('node:assert/strict');
const {run}=load();
const results=run(()=>{
 const checks={};const sr=48000,n=8192;
 function spectrum(notes){
  const a=new Float32Array(n/2).fill(-110);
  for(const m of notes)for(let h=1;h<=4;h++){
   const center=440*2**((m-69)/12)*h*n/sr;
   for(let k=Math.floor(center)-2;k<=Math.ceil(center)+2;k++)a[k]=Math.max(a[k],-23-20*Math.log10(h)-6*(k-center)**2);
  }
  return a;
 }
 const sounds=[[43,47,50,55,59,67],[50,57,62,66],[40,47,52,55,59,64],[48,52,55,60,64]];
 const frames=sounds.map(v=>chromaFrame(spectrum(v),sr,n));
 checks.chords=frames.map(x=>triad(x.energy)).join(' ')==='G D Em C';
 checks.silence=triad(chromaFrame(spectrum([]),sr,n).energy)==='?';
 const samples=Array.from({length:400},(_,i)=>({...frames[Math.floor(i/100)],t:i*.04,level:i%20===1?1:.05}));
 const grid=detectGrid(samples,70);checks.tempo=Math.abs(grid.bpm-75)<1;
 const g=makeGuide(samples,75,0);checks.chart=g.beats.length===20;
 checks.lookahead=preview(g,0).map(x=>x.index).join(',')==='0,5,10,15';
 checks.hold=preview(g,4)[1].name==='D';
 songVideoId='AbcD123x_-0';songReady=true;songPlayer={getCurrentTime:()=>4.1,getPlayerState:()=>2,playVideo(){},pauseVideo(){},seekTo(t){this.seek=t}};
 showGuide(g);saveGuide();showGuide(null);restoreGuide(songVideoId);
 checks.restore=guide?.beats[5]==='D';
 updateGuide();checks.seek=$('changeStrip').children[0].children[1]==='D';
 $('fixName').value='Dm';$('fixBeat').onclick();checks.edit=guide.beats[5]==='Dm'&&guide.beats[9]==='Dm'&&guide.beats[10]==='Em';
 $('replayChart').onclick();checks.replay=songPlayer.seek===0;
 pass={frames:samples,ownMic:false};finishPass();checks.scan=guide.beats.includes('C')&&!pass;
 const before=guide;pass={frames:[],ownMic:false};finishPass();checks.preserve=before===guide;
 restoreGuide('zyxW9876_-Q');checks.isolated=!guide;
 return checks;
});
console.log(results);assert.ok(Object.values(results).every(Boolean));
