const assert = require('node:assert/strict');
(async()=>{
 const {run}=require('./harness.cjs').load();
 const errors=[];
 const results=run(()=>{
  const hz=m=>440*2**((m-69)/12);
  function makePCM(notes,sr,n,variant=0){
   let state=4242+variant,signal=new Float32Array(n);
   for(let i=0;i<n;i++){let sum=0,t=i/sr;for(let j=0;j<notes.length;j++){const f=hz(notes[j])*(1+(variant===2?.002:variant===4?-.004:0)),phase=(j+1)*.71;for(let h=1;h<=8;h++){if(f*h>6000)break;sum+=(variant===3?(.25+.12*j):(1-.055*j))*Math.sin(2*Math.PI*f*h*t+phase*h)*Math.pow(h,-[1.15,.65,1.8][variant%3])*Math.exp(-t*(1+h*.2));}}state=(Math.imul(1664525,state)+1013904223)>>>0;signal[i]=sum*.12/Math.sqrt(notes.length)+(state/4294967296-.5)*(variant>=3?.04:.006);}
   return signal;
  }
  function spectrum(data){const n=data.length,re=new Float64Array(n),im=new Float64Array(n);for(let i=0,j=0;i<n;i++){re[j]=data[i]*(.42-.5*Math.cos(2*Math.PI*i/n)+.08*Math.cos(4*Math.PI*i/n));let bit=n>>1;while(j&bit){j^=bit;bit>>=1;}j^=bit;}for(let len=2;len<=n;len*=2){for(let i=0;i<n;i+=len){for(let j=0;j<len/2;j++){let a=-2*Math.PI*j/len,c=Math.cos(a),s=Math.sin(a),k=i+j,l=k+len/2,u=re[l]*c-im[l]*s,v=re[l]*s+im[l]*c;re[l]=re[k]-u;im[l]=im[k]-v;re[k]+=u;im[k]+=v;}}}return Float32Array.from({length:n/2},(_,i)=>20*Math.log10(Math.max(1e-10,Math.hypot(re[i],im[i])/n)));}
  const mono=[],poly=[];for(const sr of [44100,48000])for(let variant=0;variant<5;variant++){for(const m of [40,45,50,55,59,64,67,72,76,81]){const res=pitch(makePCM([m],sr,4096,variant),sr);mono.push({m,sr,variant,got:res?.midi??null,cents:res?.cents});}for(const v of VOICINGS){let db=spectrum(makePCM(v.notes,sr,8192,variant));let res=fitChord(db,sr,8192);poly.push({expected:v.name,sr,variant,got:res.name,closest:res.closest,quality:res.quality,margin:res.margin});}}
  const rejection=[];for(const sr of [44100,48000])for(const m of [40,45,50,55,59,64]){const r=fitChord(spectrum(makePCM([m],sr,8192,1)),sr,8192);rejection.push({m,sr,got:r.name})}return {mono,poly,rejection,silence:pitch(new Float32Array(4096),48000)};
 });
 const summarize=(arr,key)=>({pass:arr.filter(x=>x.got===x[key]).length,total:arr.length,fail:arr.filter(x=>x.got!==x[key])});
 console.log(JSON.stringify({mono:summarize(results.mono,'m'),poly:summarize(results.poly,'expected'),rejectedSingleNotes:results.rejection.filter(x=>!x.got).length,rejectionTotal:results.rejection.length,silence:results.silence,errors},null,2));
 assert.equal(errors.length,0);assert.equal(results.silence,null);assert.equal(results.rejection.filter(x=>x.got).length,0);
 if(process.env.STRICT){assert.equal(results.mono.filter(x=>x.got===x.m).length,results.mono.length);assert.ok(results.poly.filter(x=>x.got===x.expected).length>=results.poly.length*.9);}

})().catch(e=>{console.error(e);process.exitCode=1});
