const assert=require('node:assert/strict'),{load}=require('./harness.cjs');
const samples={G:[Array.from({length:300},(_,i)=>i===1?1:0)]};
const {run,store}=load({storage:[
 ['guitarLab.learn.v1',JSON.stringify(samples)],
 ['guitarLab.settings.v1',JSON.stringify({lat:'40',sensitivity:'5',bpm:'86'})],
 ['guitarLab.v02',JSON.stringify([{date:'12/20/2026',name:'Warm-up',accuracy:80,timing:65,bpm:70,due:10}])],
 ['guitarLab.songs.v1',JSON.stringify([{id:'AbcD123x_-0',title:'Test song'}])]
]});
function check(label,fn){assert.ok(run(fn),label);console.log('PASS',label)}
check('Legacy settings and calibration',()=>learned.G.length===1&&$('lat').value==='40'&&$('bpm').value==='86');
check('Existing song and history',()=>songLibrary.length===1&&history.length===1&&$('recent').children.length===1);
check('Five screen navigation',()=>['home','songs','practice','progress','tuner'].every(id=>{go(id);return page===id&&!$(id).hidden}));
check('Settings return',()=>{go('practice');$('settingsBtn').onclick();$('closeSet').onclick();return page==='practice'});
check('Calibration isolation',()=>{go('settings');$('profileName').value='Electric';nameProfile(true);return !learned.G&&$('lat').value==='0'&&LEARN_KEY!=='guitarLab.learn.v1'});
check('Switch back',()=>{$('lat').value='90';saveInput(.001);switchInstrument('default');return learned.G.length===1&&$('lat').value==='40'});
check('Restore guitar settings',()=>{switchInstrument(profiles.list.find(p=>p.name==='Electric').id);return $('lat').value==='90'&&roomNoise()===.001});
check('Favorite and home shortcut',()=>{favoriteButton(songLibrary[0]).onclick();return $('stars').children.length===1});
check('Recommendations load a drill',()=>{$('suggest').onclick();return page==='practice'&&Number($('bpm').value)===65});
check('All chord shapes match their triads',()=>chartNames.slice(0,24).every((name,k)=>{const pc=new Set(shapes[name].flatMap((f,i)=>f<0?[]:[(LOW[i]+f)%12]));return pc.size===3&&[0,k<12?4:3,7].every(d=>pc.has((k+d)%12))}));
check('Four diagrams',()=>{showGuide({beats:['G','D','Em','A'],offset:0,bpm:85});return $('changeStrip').children.every(x=>x.children[2]?.className==='shape')&&$('changeStrip').children.length===4});
check('No duplicate drill launch during session',()=>{active=true;go('songs');active=false;return page==='practice'});
const again=load({storage:[...store]});
assert.ok(again.run(()=>current().name==='Electric'&&fav.has(songLibrary[0].id)&&roomNoise()===.001&&$('lat').value==='90'));
console.log('PASS Reload profile and favorite')

