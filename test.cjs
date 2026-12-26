const fs=require('node:fs'),vm=require('node:vm')
const src=['signals.js','campaign.js'].map(n=>fs.readFileSync(n,'utf8')).join('\n')+'\n'+fs.readFileSync('game.js','utf8').split("Promise.all(")[0]
vm.runInNewContext(src+`
function step(...buttons){
 keys.clear();taps.clear()
 for(const b of buttons){if(b){keys.add(b);taps.add(b)}}
 update()
}
function check(ok){if(!ok)throw Error(JSON.stringify([z,phase,tick,mode,p,boss]))}
profile=blank();run=profile.active=newRun(1);run.weather.fill(0)
for(let i=0;i<6;i++){
 if(!i)stage(i)
 if(run.offer.length)run.offer=[]
 let jumped=false,kStep=1
 for(let n=0;n<2400&&mode==='play'&&z===i&&phase==='run';n++){
 let jump=false,flip=false,dash=false,dir='KeyD'
 if(i===3){
 flip=p.g>0?(p.x>415&&p.x<610||p.x>1530&&p.x<1700):(p.x>1190&&p.x<1390||p.x>2150)
 }else if(i===4){
 if(p.ground)kStep=ledges.indexOf(p.ground)+1
 const target=ledges[kStep]
 if(!target)dir=null
 else dir=abs(target.x+110-p.x)<26?null:target.x+110>p.x?'KeyD':'KeyA'
 jump=p.ground||p.vy>0&&p.jumps&&p.y+47>(target?.y??-1600)
 }else if(i!==0){
 if(p.ground){jump=p.x>p.ground.x+p.ground.w-58;jumped=false}
 else if(p.vy>1&&p.jumps&&!jumped){jump=true;jumped=true}
 }
 if(!freeze)step(dir,'KeyJ',jump&&'Space',flip&&'KeyI',i===2&&p.x>1750&&p.x<2060&&!p.boost&&'KeyL')
 else update()
 }
 console.log(i,mode,z,phase,Math.round(p.x),Math.round(p.y),p.hp)
 check(z===i+1&&mode==='play'||phase==='boss')
 if(boss){
 for(let j=0;j<2400&&boss&&mode==='play';j++){
 step('KeyJ',boss.polarity===p.g&&boss.cd<=52&&'KeyI',boss.mark&&boss.cd===31&&'Space')
 }
 console.log('boss',phase,p.hp)
 check(phase==='clear')
 for(let k=0;k<160&&mode==='play'&&z===i;k++)step('KeyD')
 check(i===5?mode==='final':z===i+1&&mode==='play')
 }
}
for(let i=0;i<4;i++){
 run.zone=i;launch('side')
 for(const s of [...signals].reverse()){p.x=s.a.x+s.a.w/2;p.y=s.a.y+(s.a.y===52?60:-54);trace()}
 check(mode==='play'&&z===i+1&&profile.records.includes(6+i)&&profile.echoes.includes(i))
}
profile.gear.push(2)
for(let i=0;i<5;i++){archive(2);items[i].action();check(profile.records.includes(i+10))}
finale();items[2].action();check(profile.endings.includes(2))
console.log('Detours, splices and final call passed')
for(let d=0;d<3;d++){
 profile=blank();start(d);resume()
 const offer=run.offer.join()
 office();resume();check(run.offer.join()===offer)
 items[0].action()
 check(mode==='play'&&run.perks.length===1&&p.hp===maxHP())
 p.hp=1;hurt(true);check(mode==='dead')
 if(d===2)check(!profile.active)
 else {items[0].action();check(run.retries===(d===0?-1:2))}
}
profile=blank();profile.credits=12
for(let i=0;i<4;i++){workshop();items[i].action()}
check(profile.credits===0&&profile.gear.length===4)
start(1);resume();check(run.retries===4&&run.lining&&run.redraw)
items[3].action();check(!run.redraw)
console.log('Difficulties, retry limits, equipment and redraw passed')
`,{document:{querySelector:()=>({getContext:()=>({})})},console})
