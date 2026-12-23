import os
chrome=os.getenv('CHROME')
import numpy as np, sys, pathlib
from playwright.sync_api import sync_playwright
rng=np.random.default_rng(23)
chords=dict(G=[43,47,50,55,59,67],C=[48,52,55,60,64],D=[50,57,62,66],Em=[40,47,52,55,59,64],Am=[45,52,57,60,64],A=[45,52,57,61,64],E=[40,47,52,56,59,64])
def guitar(notes,sr,n=8192):
 t=np.arange(n)/sr
 y=rng.normal(0,.001,n)
 for i,m in enumerate(notes):
  x=t-i*.006
  f=440*2**((m-69+rng.uniform(-.09,.09))/12)
  a=rng.uniform(.035,.09)
  decay=rng.uniform(.8,2)
  for h in range(1,9):
   y+=a*(x>=0)*np.exp(-x*3)*np.sin(x*2*np.pi*f*h+rng.uniform(0,6.28))/h**decay
 return y
def run(p):
 for sr in [44100,48000]:
  cases=[]
  for name,notes in list(chords.items())+[('',[m]) for m in range(40,68)]+[('',[40,47]),('',[43,50]),('',[]),('',[48,55]),('',[45,52]),('',[52,55])]:
   for _ in range(10 if name else 2):
    y=guitar(notes,sr)
    spec=20*np.log10(1e-10+abs(np.fft.rfft(y*np.blackman(len(y))))[:300]/len(y))
    cases.append((name,spec.round(3).tolist()))
  result=p.evaluate('''([cases,sr])=>cases.map(([n,v])=>[n,fitChord(v,sr,8192).name||''])''',[cases,sr])
  print(sr,'correct',sum(a==b and bool(a) for a,b in result),'wrong',[(a,b) for a,b in result if a!=b and b],'unclear',sum(bool(a) and not b for a,b in result))
  assert sum(a==b and bool(a) for a,b in result)>=67 and not any(a!=b and b for a,b in result)
if __name__=='__main__':
 with sync_playwright() as w:
  b=w.chromium.launch(executable_path=chrome,args=['--no-sandbox'])
  p=b.new_page()
  p.on('pageerror',lambda e:print(e))
  p.goto(pathlib.Path('index.html').resolve().as_uri())
  run(p)
