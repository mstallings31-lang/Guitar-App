from verify import *
import http.server,threading
server=http.server.ThreadingHTTPServer(("127.0.0.1",0),http.server.SimpleHTTPRequestHandler)
threading.Thread(target=server.serve_forever,daemon=True).start()
with sync_playwright() as w:
 b=w.chromium.launch(executable_path=chrome,args=['--no-sandbox','--use-fake-ui-for-media-stream','--use-fake-device-for-media-stream','--use-file-for-fake-audio-capture=/tmp/lead.wav'])
 p=b.new_page()
 p.set_default_timeout(3500)
 errors=[]
 p.on('pageerror',lambda e:errors.append(str(e)))
 url=f'http://127.0.0.1:{server.server_port}/preview-080/'
 p.goto(url)
 p.evaluate('navigator.serviceWorker.ready.then(()=>true)')
 print('load',p.evaluate('performance.getEntriesByType("navigation")[0].loadEventEnd'))
 for size in [(384,810),(810,384),(1340,900)]:
  p.set_viewport_size(dict(zip(('width','height'),size)))
  for id in ('gopractice','gotuner','goprogress','gohome','gosongs'):
   p.click('#'+id)
   assert p.evaluate('document.documentElement.scrollWidth<=innerWidth'),(size,id)
 print('tabs pass')
 p.click('#gopractice')
 p.click('#mapPanel summary')
 p.select_option('#labels',index=2)
 p.locator('#mapGrid button').first.click()
 assert p.locator('#mapGrid button').count()==78
 p.click('#settingsBtn')
 p.locator('summary').filter(has_text='Local backup').first.click()
 p.select_option('#profileChoice','stock1')
 with p.expect_download() as save:p.click('#backup')
 p.select_option('#profileChoice','stock2')
 p.on('dialog',lambda d:d.accept())
 p.set_input_files('#importData',dict(name='backup.json',mimeType='application/json',buffer=save.value.path().read_bytes()))
 p.wait_for_timeout(550)
 assert p.evaluate('current().id')=='stock1'
 print('restore pass')
 p.context.set_offline(True)
 p.goto(url)
 p.click('#gosongs')
 print('offline pass')
 p.fill('#bars','D')
 p.select_option('#stylePick',index=1)
 p.fill('#pace','96')
 p.click('#beginTake')
 p.wait_for_timeout(5550)
 print('timed',p.evaluate('takes[0]'))
 assert p.evaluate("takes[0].events[0].got==='D'")
 print('errors',errors)
 assert not errors
