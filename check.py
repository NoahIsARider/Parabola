from playwright.sync_api import sync_playwright
from pathlib import Path
with sync_playwright() as pw:
 b=pw.chromium.launch(channel='chrome')
 page=b.new_page(viewport={'width':960,'height':540})
 errors=[]
 page.on('pageerror',lambda err: errors.append(str(err)))
 page.goto(Path('index.html').resolve().as_uri())
 ev=page.evaluate
 def wait(m):page.wait_for_function(f"mode==='{m}'",timeout=4000)
 def snap(n):
  page.wait_for_timeout(90)
  page.screenshot(path=n+'.jpg')
 def key(k='Enter'):page.keyboard.press(k)
 wait('title')
 snap('cover')
 key();key();snap('office')
 key();snap('difficulty')
 key('2');snap('intro')
 key();snap('draft');key()
 wait('play');snap('run')
 page.keyboard.down('d')
 page.wait_for_function('p.x>430')
 page.keyboard.up('d')
 key('Escape');snap('pause')
 page.reload();wait('title')
 key();key();key();wait('play')
 ev("p.x=length-34;keys.add('KeyD');update();void 0")
 assert ev("mode==='play'&&z===1&&keys.has('KeyD')&&run.offer.length===3")
 key('2')
 ev("keys.clear();p.x=length-100;taps.add('KeyE');update();void 0")
 assert ev("mode==='play'&&side")
 ev("run.zone=0")
 ev("launch('side')");snap('kitchen')
 ev("office();archive(0)");snap('archive')
 ev("profile.records=records.map((_,i)=>i);archive(0)")
 for i in range(6):
  key(str(i+1));snap('file'+str(i));key('Escape');wait('archive')
 ev("controls(title)");snap('manual')
 print(errors)
 assert not errors
 b.close()
