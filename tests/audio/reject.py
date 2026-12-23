from verify import *
import wave
with wave.open('/tmp/lead.wav') as f:
 lead=f.readframes(31200)
 g=f.readframes(48000)
 c=f.readframes(48000)
with wave.open('/tmp/reject.wav','w') as f:
 f.setparams((1,2,48000,0,'NONE','NONE'))
 f.writeframes(lead+c+g+bytes(192000))
with sync_playwright() as w:
 b=w.chromium.launch(executable_path=chrome,args=['--no-sandbox','--use-fake-ui-for-media-stream','--use-fake-device-for-media-stream','--use-file-for-fake-audio-capture=/tmp/reject.wav'])
 p=b.new_page()
 p.set_default_timeout(3000)
 p.goto(pathlib.Path('index.html').resolve().as_uri())
 p.click('#gosongs')
 p.evaluate("window.savedMic=navigator.mediaDevices.getUserMedia.bind(navigator.mediaDevices);navigator.mediaDevices.getUserMedia=async()=>{throw new Error('denied')};true")
 p.click('#beginTake')
 p.wait_for_timeout(150)
 print(p.evaluate("[$('status').textContent,!take]"))
 p.evaluate('navigator.mediaDevices.getUserMedia=window.savedMic;true')
 p.fill('#bars','G G')
 p.click('#beginTake')
 p.wait_for_timeout(3500)
 print(p.evaluate('take.events'))
 assert p.evaluate("take.index===1&&take.events.length===2&&take.events[0].got==='C'&&take.events[1].got==='G'")
 p.evaluate("stream.getTracks()[0].onended()")
 print(p.evaluate("[!take,!analyser,$('status').textContent]"))
