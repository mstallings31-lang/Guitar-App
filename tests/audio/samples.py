from verify import *
import re,subprocess,base64
sounds={}
for k,s in re.findall('"([^"]+)": "data:audio/mp3;base64,([^"]+)"',open('/tmp/guitar').read()):
 m=12*(int(k[-1])+1)+['C','Db','D','Eb','E','F','Gb','G','Ab','A','Bb','B'].index(k[:-1])
 if 40<=m<=67:
  x=np.frombuffer(subprocess.check_output('ffmpeg -loglevel error -i pipe:0 -ac 1 -ar 48000 -f f32le pipe:1'.split(),input=base64.b64decode(s)),dtype='f')
  x=x[np.argmax(abs(x)>.02*max(abs(x))):]
  sounds[m]=x/max(abs(x))
def strum(notes):
 y=np.zeros(48000)
 for i,m in enumerate(notes):
  j=i*400
  y[j:]+=sounds[m][:48000-j]*.09
 return y
import wave
with wave.open('/tmp/test.wav','w') as f:
 f.setparams((1,2,48000,0,'NONE','NONE'))
 for n in ['G','C','D','Em','Am','A','E']:
  f.writeframes((strum(chords[n])*32767).astype('int16').tobytes())
with wave.open("/tmp/test.wav") as f,wave.open("/tmp/lead.wav","w") as o:
 o.setparams(f.getparams());o.writeframes(bytes(62400)+f.readframes(f.getnframes()))
with sync_playwright() as w:
 p=w.chromium.launch(executable_path=chrome,args=['--no-sandbox']).new_page()
 p.goto(pathlib.Path('index.html').resolve().as_uri())
 for n,notes in chords.items():
  y=np.r_[np.zeros(8192),strum(notes)]
  cases=[]
  for i in [90,125,160,195,250,350]:
   x=y[i*48:i*48+8192]
   cases.append((20*np.log10(1e-9+abs(np.fft.rfft(x*np.blackman(8192)))[:300]/8192)).tolist())
  print(n,p.evaluate('cases=>cases.map(v=>{let a=fitChord(v,48000,8192);return [a.name||a.closest+"?",a.quality.toFixed(2),a.coverage]})',cases))
