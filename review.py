from playwright.sync_api import sync_playwright
from pathlib import Path
with sync_playwright() as pw:
 b=pw.chromium.launch(channel='chrome')
 page=b.new_page(viewport={'width':960,'height':540})
 errors=[]
 page.on('pageerror',lambda err: errors.append(str(err)))
 page.goto(Path('index.html').resolve().as_uri())
 page.wait_for_function("mode==='title'")
 for k in ['Enter','Enter','Enter','2','Enter','Enter']:
  page.keyboard.press(k)
 page.wait_for_function("mode==='play'")
 page.screenshot(path='start.jpg')
 page.keyboard.press('Enter')
 page.keyboard.down('d')
 page.wait_for_function('p.x>425')
 page.keyboard.up('d')
 page.keyboard.press('Escape')
 page.screenshot(path='menu.jpg')
 page.evaluate('window.requestAnimationFrame=()=>{}')
 page.wait_for_timeout(100)
 page.evaluate("""window.advance=(zone,n,launch)=>{
   run.weather.fill(0);stage(zone);keys.add('KeyD')
   for(let j=0;j<n;j++){
    if(j===launch)taps.add('KeyL')
    update();taps.clear()
   }
   keys.clear()
 };void 0""")
 for i,code in enumerate(['advance(1,66,45)','advance(2,45,25)','stage(3,true)','advance(0,200,-1)','stage(5,true)','stage(4)','advance(0,13,-1)']):
  page.evaluate(code)
  page.evaluate('mode="play";draw()')
  page.screenshot(path=f'check{i}.jpg')
 assert not errors,errors
 print('Chrome smoke passed')
 b.close()
