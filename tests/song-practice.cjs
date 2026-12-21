const assert=require('node:assert/strict');
const {load}=require('./harness.cjs');
const id='AbcD123x_-0', id2='zyxW9876_-Q';
let opened='',requests=[];
const calls=[];
class Player{
 constructor(frame,options){this.frame=frame;this.events=options.events;this.time=0;this.speed=1;this.state=2;this.seeks=[];calls.push(this);queueMicrotask(()=>this.events.onReady({target:this}))}
 getAvailablePlaybackRates(){return [.5,.75,1,1.25,1.5,2]}
 getPlaybackRate(){return this.speed}
 setPlaybackRate(n){this.speed=n;this.events.onPlaybackRateChange({data:n})}
 getDuration(){return 200}
 getCurrentTime(){return this.time}
 getPlayerState(){return this.state}
 seekTo(time){this.time=time;this.seeks.push(time)}
 playVideo(){this.state=1;this.events.onStateChange({data:1})}
 pauseVideo(){this.state=2;}
 destroy(){this.destroyed=true}
}
const opts={window:{YT:{Player},open:url=>opened=url},fetch:async url=>{requests.push(url);return {ok:true,json:async()=>({items:[{id:{videoId:id2},snippet:{title:'Sample lesson',channelTitle:'Sample teacher'}},{id:{videoId:'invalid'}}]})}}};
(async()=>{
 const {run,store}=load(opts);
 const test=(name,f)=>{assert.ok(run(f),name);console.log(name,'PASS')};
 test('watch URL and timestamp',()=>{let x=parseYoutube('https://www.youtube.com/watch?v=AbcD123x_-0&t=1m30s');return x.id==='AbcD123x_-0'&&x.start===90});
 test('short share URL',()=>parseYoutube('https://youtu.be/AbcD123x_-0?si=test&t=42').start===42);
 test('shorts and plain id',()=>parseYoutube('https://www.youtube.com/shorts/AbcD123x_-0').id==='AbcD123x_-0'&&parseYoutube('AbcD123x_-0').id==='AbcD123x_-0');
 test('reject spoofed host and playlist',()=>!parseYoutube('https://youtube.com.evil.test/watch?v=AbcD123x_-0')&&!parseYoutube('https://www.youtube.com/playlist?list=abc')&&!parseYoutube('https://youtube.com@evil.test/watch?v=AbcD123x_-0'));
 test('parse valid section times',()=>songTime('1:23')===83&&songTime('1:01:00')===3660&&songTime('75.5')===75.5&&songFormat(83)==='1:23');
 test('reject malformed section times',()=>songTime('1:75')===null&&songTime('abc')===null&&songTime('-1')===null);
 test('custom chords validation',()=>parseSongChords('g | d, em Am').join(' ')==='G D Em Am'&&!parseSongChords('G C F')&&!parseSongChords('G '.repeat(17)));
 test('search URL encoding',()=>{$('songQuery').value='Far Behind & Candlebox';return songSearchUrl(true).includes('Far%20Behind%20%26%20Candlebox%20guitar%20backing%20track')});
 run(()=>$('songSearch').onclick());assert.ok(opened.includes('youtube.com/results'));console.log('keyless search opens YouTube PASS');
 await run(async()=>{$('songApiKey').value='test-key';await songInlineSearch()});assert.equal(requests.length,1);assert.ok(requests[0].startsWith('https://www.googleapis.com/youtube/v3/search?'));assert.ok(!store.has('songApiKey'));test('valid inline results only',()=>$('songResults').children.length===1&&$('songApiStatus').textContent.includes('1 videos'));
 await run(async()=>{await loadSongVideo({id:'AbcD123x_-0',start:10})});await new Promise(r=>setImmediate(r));test('player ready and controls enabled',()=>songReady&&!$('songPlay').disabled&&$('songRate').children.length>1);
 assert.ok(calls[0].frame.src.includes('start=10'));assert.ok(calls[0].frame.src.startsWith('https://www.youtube.com/embed/'));console.log('official embed URL PASS');
 test('speed changes through player',()=>{$('songRate').value='.75';$('songRate').onchange();return songPlayer.speed===.75});
 test('mark current position',()=>{songPlayer.time=18;$('songMarkStart').onclick();return $('songLoopStart').value==='0:18'});
 test('invalid repeat rejected',()=>{$('songLoopStart').value='0:30';$('songLoopEnd').value='0:20';songSetLoop();return !songRepeat&&$('songLoopStatus').textContent.includes('valid')});
 test('repeat starts at selected point',()=>{$('songLoopStart').value='0:10';$('songLoopEnd').value='0:20';songSetLoop();return songRepeat.start===10&&songPlayer.state===1&&songPlayer.time===10});
 calls[0].time=20.1;await new Promise(r=>setTimeout(r,200));assert.equal(calls[0].time,10);console.log('repeat seeks at boundary PASS');
 test('cancel repeat',()=>{songStopRepeat();return songRepeat===null&&songTimer===null});
 test('save and replace song',()=>{$('songUrl').value='https://youtu.be/AbcD123x_-0';$('songTitle').value='My song';$('songBpm').value='72';$('songChords').value='G D Em C';$('songLoopStart').value='0:10';$('songLoopEnd').value='0:20';songSave();$('songTitle').value='Updated song';songSave();return songLibrary.length===1&&songLibrary[0].title==='Updated song'&&songLibrary[0].bpm===72});
 test('custom progression into live chord trainer',()=>{songUseChords();return chordModeOn&&$('progression').value==='4'&&$('chordBpm').value==='72'&&chordProg().join(' ')==='G D Em C'});
 const reopened=load({...opts,storage:[...store]});assert.equal(reopened.run(()=>songLibrary[0].title),'Updated song');assert.equal(reopened.run(()=>chordProg().join(' ')),'G D Em C');console.log('song and custom progression persistence PASS');
 await run(async()=>{await loadSongVideo({id:'zyxW9876_-Q',start:0})});await new Promise(r=>setImmediate(r));assert.ok(calls[0].destroyed);console.log('replacing player cleans old instance PASS');
 test('embedding error disables controls',()=>{songPlayer.events.onError({data:150});return !songReady&&$('songPlay').disabled&&$('songStatus').textContent.includes('does not allow embedding')});
 console.log('All song practice tests passed');
})().catch(e=>{console.error(e);process.exitCode=1});
