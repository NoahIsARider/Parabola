'use strict'
let slot=0,profile,run,side=false,practice=false,signals=[],selection=0,items=[]
let exhibit=null
let head='',body='',byline='',volatile=false,sequence='',stats
const reverse=()=>!side&&z>0&&run?.reverse===z
function orderMet(){
 return [foes.length===stats.guards,stats.returns>=3,stats.launches>=3,!stats.damage,stats.launches>=4,stats.returns>=2][z]
}
function assignment(){
 const count=[stats.guards-foes.length,stats.returns,stats.launches,stats.damage,stats.launches,stats.returns][z]
 return instructions[z][1]+'   /   '+count+'   /   '+(orderMet()?'MET':z===0||z===3?'VOID':'OPEN')
}
const slots=[null,null,null]
function loadSlots(){
 try{
 for(let i=0;i<3;i++)slots[i]=JSON.parse(localStorage.getItem('parabola.v2.'+i)||'null')
 if(!slots[0]&&Number(localStorage.parabola)>0){
 slots[0]=blank();slots[0].highest=Math.min(5,Number(localStorage.parabola))
 }
 }catch{volatile=true}
}
function blank(){return {runs:0,credits:0,records:[],endings:[],gear:[],highest:0,active:null}}
function save(){
 slots[slot]=profile
 try{localStorage.setItem('parabola.v2.'+slot,JSON.stringify(profile))}catch{volatile=true}
}
const has=id=>!!run?.perks.includes(id), jumps=()=>has(2)?2:1
const maxHP=()=>run?[7,5,3][run.diff]+Number(has(0))+Number(run.lining):5
const range=()=>has(4)?310:205
const dashTime=()=>has(6)?30:47
const difficulty=()=>run?.diff??1
const condition=()=>run?.weather[z]||0
function page(id,h='',b='',tag=''){
 exhibit=null;mode=id;head=h;body=b;byline=tag;selection=0;items=[];keys.clear();taps.clear()
}
function option(label,action,detail=''){items.push({label,action,detail})}
function read(entry,after,label='Continue'){
 page('read',entry[0],entry[2]||entry[1],entry.length===3?entry[1]:'TRANSCRIPTION   /   '+String(profile.runs).padStart(2,'0'))
 option(label,after)
}
function title(){
 page('title')
 option('Open a file',files)
 option('Controls',()=>controls(title))
 option('Full screen',()=>key('KeyF'))
}
function files(){
 page('files','Personnel files','Each file keeps its own broadcasts, equipment and current run.','CIVIL DEFENSE    /    RECORDS')
 slots.forEach((s,i)=>option('File 0'+(i+1)+(s?'    /    '+s.records.length+' records':'    /    Unassigned'),()=>{
 slot=i;profile=s||blank();save();office()
 },s?(s.active?'Sector 0'+(s.active.zone+1)+'   ·   '+levels[s.active.diff]:'Off air')+'   /   '+s.runs+' runs':'Begin a new case'))
 option('Back',title)
}
function office(){
 run=null;practice=side=false
 page('office','The night desk',profile.credits+' stamps     /     '+profile.records.length+' of 15 records     /     '+profile.endings.length+' of 3 endings','FILE 0'+(slot+1)+'    /    '+profile.runs+' BROADCASTS')
 if(profile.active)option('Resume broadcast',resume,'Sector 0'+(profile.active.zone+1)+'   /   '+levels[profile.active.diff])
 option('New broadcast',()=>profile.active?confirmLoss(choose):choose())
 option('Archive & splices',()=>archive(0))
 option('Workshop',workshop)
 option('Sector rehearsal',rehearse)
 option('Change file',files)
}
function confirmLoss(fn){
 page('confirm','Break transmission?','Your current route and policies will be lost. Filed records, stamps and equipment stay here.')
 option('Keep this run',office)
 option('Replace this run',fn)
}
function choose(){
 page('choose','Choose a frequency','Every setting carries the same story. Hearts refill at each checkpoint.','DIFFICULTY    /    FILE 0'+(slot+1))
 levels.forEach((l,i)=>option(l,()=>start(i),['7 hearts   /   unlimited retries   /   slower fire','5 hearts   /   3 retries   /   regular fire','3 hearts   /   no retries   /   faster fire'][i]))
 option('Back',office)
}
function newRun(diff){
 return {diff,zone:0,step:'main',perks:[],lining:profile.gear.includes(0),retries:[-1,3,0][diff]+Number(diff>0&&profile.gear.includes(1)),redraw:profile.gear.includes(3),weather:Array.from({length:6},(_,i)=>i?Math.floor(Math.random()*4):0),found:[],offer:[]}
}
function start(diff){
 run=profile.active=newRun(diff);profile.runs++;save()
 read(opening[(profile.runs-1)%3],()=>draft(true),'Tune in')
}
function resume(){
 run=profile.active
 if(run.step==='draft'||run.step==='first')draft(run.step==='first')
 else if(run.step==='fork')advance(run.zone)
 else if(run.step==='final')finale()
 else if(run.step==='debrief')advance(run.last%6)
 else if(!run.perks.length)draft(true)
 else launch()
}
function launch(step=run.step){
 run.step=step;side=step==='side'
 if(!practice)save()
 if(mode!=='play')keys.clear()
 taps.clear();stage(run.zone,step==='boss')
}
function rehearse(){
 page('practice','Rehearsal','No stamps or records. Your broadcast stays on file.')
 zones.forEach((name,i)=>option(name,()=>{practice=true;run=newRun(1);run.zone=i;run.weather.fill(0);launch('main')}))
 option('Back',office)
}
function workshop(){
 page('shop','Workshop','Permanent equipment takes effect on your next run. The recorder works immediately.',profile.credits+' STAMPS    /    FILE 0'+(slot+1))
 works.forEach(([name,cost,desc],i)=>option(name+'    /    '+(profile.gear.includes(i)?'Fitted':cost+' stamps'),()=>{
 if(profile.gear.includes(i)||profile.credits<cost){tone(75);return}
 profile.credits-=cost;profile.gear.push(i);save();workshop();selection=i
 },desc))
 option('Back',office)
}
function archive(n){
 page('archive',['Field reports','Interceptions','Splices','Broadcasts','Backmasking'][n],['Clear sectors to recover these six fragments.','Trace all three signals on a detour.','Fit the wire recorder. Join each report to its interception.','The needle comes down in a different groove.','Receive a detour in reverse order, 3 then 2 then 1.'][n],'ARCHIVE    /    '+(n+1)+' OF 5')
 const list=[[0,1,2,3,4,5],[6,7,8,9],[10,11,12,13,14],[0,1,2],[0,1,2,3]][n]
 list.forEach(id=>{
 const open=(n===4?profile.echoes||[]:n===3?profile.endings:profile.records).includes(id)
 const library=n===4?echoes:n===3?endings:records
 const pair=id===14?[10,11,12,13]:[id-10,id-4]
 const join=n===2&&profile.gear.includes(2)&&pair.every(j=>profile.records.includes(j))
 const hint=n===0?zones[id]:n===1?rooms[id-6]:n===2?id===14?'Join all four pairs':'Pair 0'+(id-9)+' + '+String(id-3).padStart(2,'0'):'Off air'
 option(open?library[id][0]:join?'Splice   /   '+hint:'—   '+(n===4?rooms[id]:hint),()=>{
 if(!open&&!join){tone(66);return}
 if(!open){profile.records.push(id);save()}
 read(library[id],()=>{archive(n);selection=list.indexOf(id)},'Return to archive')
 exhibit={n,id}
 })
 })
 option('Next drawer   →',()=>archive((n+1)%5))
 option('Back',office)
}
function draft(first=false){
 run.step=first?'first':'draft'
 if(!run.offer.length){
 const pool=policies.map((_,i)=>i).filter(i=>!run.perks.includes(i))
 while(run.offer.length<3)run.offer.push(pool.splice(Math.floor(Math.random()*pool.length),1)[0])
 }
 save()
 const next=first?0:run.zone+1
 page('draft','Employee benefits','Choose one policy for this run.\nBonus stamp   /   '+instructions[next][1],'NEXT   /   '+zones[next]+'   /   '+conditions[run.weather[next]].toUpperCase())
 for(const id of run.offer)option(policies[id][0],()=>{
 run.perks.push(id);run.offer=[];run.zone=next;launch('main')
 },policies[id][1])
 if(run.redraw)option('Redraw',()=>{run.redraw=false;run.offer=[];draft(first)})
}
function detourOpen(){
 return !practice&&!side&&z<4&&!boss&&p.x>length-650
}
function equip(i){
 if(!run.offer.length)return
 const id=run.offer[i]
 run.perks.push(id);run.offer=[]
 if(id===0)p.hp++
 if(id===2)p.jumps++
 save()
}
function advance(zone){
 if(zone===5){finale();return}
 run.zone=zone+1
 const pool=policies.map((_,i)=>i).filter(i=>!has(i))
 run.offer=[]
 while(run.offer.length<3)run.offer.push(pool.splice(Math.floor(Math.random()*pool.length),1)[0])
 launch('main')
}
function complete(detour=false){
 if(practice){rehearse();return}
 const id=z+(side?6:0)
 run.payout=side?2:1+Number(phase==='clear'?run.bonus:orderMet())
 profile.credits+=run.payout
 run.backwards=side&&sequence==='321'
 if(run.backwards){
 run.reverse=z+1;profile.echoes??=[]
 if(!profile.echoes.includes(z))profile.echoes.push(z)
 }
 if(!profile.records.includes(id))profile.records.push(id)
 profile.highest=Math.max(profile.highest,z)
 if(run.offer.length)equip(0)
 if(detour)launch('side')
 else advance(z)
}
function finale(){
 run.step='final';save()
 page('final','Person to person','“I have your brother on the line.”\n\nThere is a little commotion in the booth next door. Somebody is attempting to get out of a coat without putting down the telephone.','100%    /    PERFECT')
 option('Hang up',()=>finish(0))
 option('Read out the time',()=>finish(1))
 if(profile.records.includes(14))option('Reverse the charges',()=>finish(2))
 else option('Leave the line open',office,'Return to the desk. Check the Splices drawer.')
}
function finish(id){
 profile.active=null
 if(!profile.endings.includes(id))profile.endings.push(id)
 save();read(endings[id],office,'Return to the night desk')
}
function died(){
 const retry=practice||run.retries!==0
 if(!retry){profile.active=null;save()}
 page('dead','Claim received',retry?'The Department regrets the inconvenience. Your next accident has been scheduled for the same address.':'Your position has been filled by an applicant with your fingerprints. Your stamps and records remain on file.',retry?'RETRIES   /   '+(practice||run.retries<0?'UNLIMITED':run.retries):'TRANSMISSION ENDED')
 if(retry)option('Retry checkpoint',()=>{if(!practice&&run.retries>0)run.retries--;launch()})
 option('Return to desk',office)
}
function pause(){
 const goal=side?'Trace all three receivers. Reverse side   /   3 2 1':phase==='run'&&!practice?assignment():''
 page('pause','Intermission',(run.perks.map(i=>policies[i][0]).join('   /   ')||'Rehearsal')+'\n'+goal,levels[run.diff]+'    /    '+conditions[condition()].toUpperCase()+'    /    '+(practice||run.retries<0?'UNLIMITED':run.retries)+' RETRIES')
 option('Resume',()=>{mode='play';items=[]})
 if(run.offer.length){
 run.offer.forEach((id,i)=>option(policies[id][0],()=>{equip(i);mode='play';items=[]},policies[id][1]))
 if(run.redraw)option('Redraw',()=>{
 const pool=policies.map((_,i)=>i).filter(i=>!has(i)&&!run.offer.includes(i))
 run.offer=Array.from({length:3},()=>pool.splice(Math.floor(Math.random()*pool.length),1)[0])
 run.redraw=false;save();pause()
 })
 }
 option('Controls',()=>controls(pause))
 option('Return to desk',office,practice?'End rehearsal.':'Resume later from the start of this section.')
 option('Title screen',title)
}
function controls(back){
 page('controls','Field manual','A / D     Run            Space     Jump twice\nJ     Strike or return bullets     K     Dash\nW + J     Uppercut        S + J     Dive\nL     Launch off a rocket, star, guard or shot\nI     Flip gravity in sectors 04 and 06\n\nEsc     Pause       M     Audio       F     Full screen\n1 / 2 / 3    Pick a policy while running. Default is 1.\nE near an exit    Take the optional detour.','CIVIL DEFENSE    /    FIELD EDITION')
 option('Back',back)
}

function menuText(str,x,y,size=17,color='#f1dfbe',font='Georgia',limit=475){
 c.font=size+'px '+font;c.fillStyle=color;c.textAlign='left';c.textBaseline='top'
 c.fillText(str,x,y,limit)
}
function menu(){
 const cover=mode==='title',gold='#f4bb5b',paper='#f3e5c9',small='Consolas, monospace'
 c.drawImage(cover?art.title:art.desk,0,0,W,H)
 if(exhibit){dossier();return}
 let y=0
 if(cover){
 menuText('OR: HOW I LEARNED TO STOP WORRYING',40,273,18,paper,'Impact, sans-serif')
 menuText('AND LOVE THE BOMB',40,297,18,paper,'Impact, sans-serif')
 y=351
 }else{
 menuText(byline||'DEPARTMENT OF PUBLIC CONFIDENCE',52,48,14,gold,small)
 menuText(head,51,77,39,paper,'Impact, sans-serif')
 y=135
 const size=mode==='read'?18:16
 c.font=size+'px Georgia'
 for(const para of body.split('\n')){
 let line=''
 for(const word of para.split(' ')){
 if(c.measureText(line+word).width>461){menuText(line,53,y,size);y+=size+5;line=''}
 line+=word+' '
 }
 menuText(line,53,y,size);y+=para?size+5:12
 }
 y+=18
 if(mode==='read')y=Math.max(423,y)
 }
 const total=items.reduce((v,i)=>v+(i.detail?1.65:1),0)
 const dy=Math.min(cover?41:54,(487-y)/total)
 items.forEach((it,i)=>{
 const active=i===selection,x=cover?42:54
 it.top=y-4;it.bottom=y+dy*(it.detail?1.65:1)-4
 if(active)menuText('›',x-19,y-3,28,gold,'Georgia')
 menuText(it.label.toUpperCase(),x,y,Math.min(cover?25:23,dy*.74),active?gold:paper,'Impact, sans-serif',cover?234:465)
 if(it.detail)menuText(it.detail,x,y+dy*.59,15,active?paper:'#c4b89e','Georgia',466)
 y=it.bottom+4
 })
 menuText(volatile?'STORAGE UNAVAILABLE   /   SESSION ONLY':cover?'↑ ↓   SELECT     ENTER   OPEN': '↑ ↓   SELECT     ENTER   CONFIRM     ESC   BACK',cover?41:53,501,13,paper,small)
}
function navigate(k){
 if(k==='Escape'||k==='KeyP'){
 if(exhibit)items[0].action()
 else if(mode==='pause')items[0].action()
 else if(['controls','shop','choose','archive','practice'].includes(mode))items.at(-1).action()
 else if(mode==='office')files()
 else if(mode==='files')title()
 else if(mode==='confirm')office()
 else if(['draft','fork','final'].includes(mode))office()
 return
 }
 if(['ArrowUp','KeyW','ArrowLeft','ArrowDown','KeyS','ArrowRight'].includes(k)){
 selection=(selection+(['ArrowUp','KeyW','ArrowLeft'].includes(k)?-1:1)+items.length)%items.length;tone(390,.06);return
 }
 if(/^Digit[1-9]$/.test(k)&&items[+k[5]-1])selection=+k[5]-1
 else if(!['Space','Enter'].includes(k))return
 tone(620,.1);items[selection]?.action()
}
function pointer(e){
 const r=canvas.getBoundingClientRect(),x=(e.clientX-r.left)*W/r.width,y=(e.clientY-r.top)*H/r.height
 return mode==='play'||x<20||x>(mode==='title'?283:525)?-1:items.findIndex(it=>it.top<=y&&it.bottom>y)
}
function detour(slab,guard,orb){
 length=960
 const plans=[
 [[-10,465,980],[168,325,201],[420,203,194],[700,331,220]],
 [[-10,448,248],[329,331,215,1],[655,239,263],[641,462,330]],
 [[-10,455,220],[266,305,180,2],[512,420,189,1],[760,262,210]],
 [[-10,463,282],[215,52,562],[390,344,202],[689,455,285]]
 ]
 plans[z].forEach(a=>slab(...a))
 if(z===1)orb(587,268)
 if(z===2)orb(481,199)
 if(z===3)orb(325,244)
 if(z>0)guard([0,760,846,810][z])
 signals=ledges.slice(1).map((a,i)=>({a,taken:false,i}))
 message('TOUCH ALL THREE   /   3 • 2 • 1 FOR THE REVERSE SIDE',240)
}
function receivers(){
 for(const s of signals)if(!s.taken){
 const a=s.a,x=a.x+a.w/2,y=a.y+(a.y===52?60:-54)
 part(5,x,y,61,61,1,1,tick*.024)
 words(String(s.i+1),x,y,20)
 }
}
function trace(){
 for(const s of signals){
 const a=s.a
 if(!s.taken&&Math.hypot(p.x-a.x-a.w/2,p.y-a.y-(a.y===52?60:-54))<65){
 sequence+=s.i+1
 s.taken=true;tone(330+signals.filter(q=>q.taken).length*110,.4,.11,'sine')
 }
 }
 if(signals.every(s=>s.taken))complete()
}


const masks=['Arthur','Lew','','eleven','Nevada','eleven','Arthur','1961','brother','quarter','Vale','Wednesday','','10:41','date']
function dossier(){
 const {n,id}=exhibit
 const index=n<3?id:n===3?[7,9,10][id]:[6,7,8,9][id]
 const ids=[0,6,1,7,2,8,3,9,4,5,11,6,1,10,11]
 const tile=ids[index],form=tile>=6,k=tile%6
 const y0=k<3?0:form?535:510
 const h=k<3?(form?535:510):1024-y0
 c.save()
 c.shadowColor='#100d09aa';c.shadowBlur=16;c.shadowOffsetY=6
 c.drawImage(art.paper,2,1,582,502)
 const size=form?392:376
 c.drawImage(form?art.forms:art.photos,k%3*512,y0,512,h,735-size/2,294-size*h/1024,size,size*h/512)
 c.restore()
 const ink='#231e19',font='Consolas, monospace'
 menuText('FILE  '+String(id+1).padStart(2,'0')+'    /    '+byline,75,53,13,ink,font,335)
 menuText(head.toUpperCase(),75,87,30,ink,'Impact, sans-serif',445)
 let y=139
 const hidden=n<3?masks[id]:''
 c.font='16px Georgia'
 let covered=false
 for(const para of body.split('\n')){
 let x=76
 for(const word of para.split(' ')){
 const width=c.measureText(word).width
 if(x+width>521){x=76;y+=21}
 menuText(word,x,y,16,ink)
 if(hidden&&!covered&&word.includes(hidden)){
 const start=x+c.measureText(word.slice(0,word.indexOf(hidden))).width
 c.fillStyle='#11100f';c.fillRect(start-1,y-1,c.measureText(hidden).width+2,18)
 covered=true
 }
 x+=width+4
 }
 y+=para?21:10
 }
 menuText('COPY  02    /    DOMESTIC SERVICE',76,432,13,'#7c3823',font)
 items[0].top=480;items[0].bottom=535
 menuText('‹   RETURN TO ARCHIVE',52,494,20,'#f4bb5b','Impact, sans-serif')
}

