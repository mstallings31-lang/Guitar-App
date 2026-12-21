const assert=require('node:assert/strict');
const {load}=require('./harness.cjs');
const {run}=load();
const data=run(()=>{
 const result={};
 const sample=(id)=>Array.from({length:300},(_,i)=>i===id?1:0);
 learned={G:[sample(1),sample(2)],C:[sample(3),sample(4)]};
 const p=learnedMatch(sample(2));
 result.partial=p.name==='G';
 result.conflict=combineChord({name:'C',closest:'C'},{name:'G',closest:'G',quality:1,margin:.2}).name===null;
 result.genericFallback=combineChord({name:'C',closest:'C'},{name:null,closest:'G',quality:.7,margin:.01}).name==='C';
 result.personalDoesNotGuess=combineChord({name:null,closest:'D',coverage:1,quality:.3},p).name===null;
 analyser={};ctx={currentTime:0};$('learnChord').value='G';learnRefresh();
 result.redoButtons=$('learnTake').textContent==='Redo strum 1'&&$('learnTake2').textContent==='Redo strum 2';
 learnBegin(0);result.recordingSlot=learnCapture.slot===0&&learnCapture.replacing;
 $('learnCancel').onclick();result.cancelPreserves=learned.G[0][1]===1&&learned.G[1][2]===1&&learned.C[0][3]===1;
 // Simulate a consistent take without hardware.
 learned={G:[sample(1),sample(1)],C:[sample(3),sample(4)]};
 learnBegin(0);const repl=sample(1);repl[1]=.99;repl[2]=.14;learnCapture.frames=[{level:-28,fp:repl},{level:-29,fp:repl}];learnCapture.ambient=[-90,-91];const saved2=learned.G[1],savedC=learned.C[0];
 learnProcess(5,0,0,0);
 result.redoPreserves=learned.G[0][2]>.1&&learned.G[1]===saved2&&learned.C[0]===savedC;
 setChordMode(true);result.chordMode=$('chordPanel').hidden===false&&$('noteExercise').hidden===true;
 chordRunning=true;chordOrigin=2;chordStep=.5;chordSlots=Array.from({length:8},(_,i)=>({name:'G',dir:i%2?'–':'D',time:2+i*.5,result:null,claimed:false}));chordPending=[];chordExtras=0;$('lat').value='20';chordAttack(2.06);result.timing=chordSlots[0].delta===40&&chordSlots[0].claimed;chordAttack(2.52);result.restExtra=chordExtras===1;
 chordRunning=false;chordSlots=[{dir:'D',result:'ok',delta:5},{dir:'D',result:'unclear',delta:40},{dir:'D',result:'miss'}];let stats=chordStats();result.honestScore=$('chordAcc').textContent==='33%'&&stats.timing===67;
 $('planChoice').value='2';planLoad();result.plan=$('exercise').value==='5'&&$('sub').value==='2'&&$('noteExercise').hidden===false;
 settingsSave();$('bpm').value='99';settingsLoad();result.persist=$('bpm').value==='65';
 result.fretboard=$('neck').children.filter(e=>e.className?.includes('target')).length>0;
 return result;
});
for(const [key,value] of Object.entries(data)){console.log(key,value?'PASS':'FAIL');assert.equal(value,true,key)}
