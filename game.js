'use strict'
const canvas=document.querySelector('canvas'), c=canvas.getContext('2d')
const W=960,H=540, clamp=(x,l,h)=>Math.max(l,Math.min(x,h)), abs=Math.abs
const art={}, keys=new Set(), taps=new Set()
const down=(...codes)=>codes.some(k=>keys.has(k)), press=(...codes)=>codes.some(k=>taps.has(k))
const zones=['THE SUBURBS','THE FACTORY','THE AMUSEMENT PARK','THE COMMAND CENTER','THE LAUNCH SITE','THE LAST CITY']
const slogans=['A BETTER TOMORROW','PROGRESS NEVER STOPS','FUN FOR EVERYONE','YOUR SAFETY IS OUR PRIORITY','REACH FOR THE STARS','NOTHING TO WORRY ABOUT']
const hints=['A / D   RUN      SPACE   DOUBLE JUMP      J   STRIKE      K   DASH      ESC   PAUSE','L   LAUNCH NEAR A ROCKET OR BULLET     /     STEER WITH A AND D','L   CHAIN STAR LAUNCHES     /     K   AIR DASH','I   INVERT GRAVITY     /     CROSS ON THE CEILING, THEN FLIP BACK','CLIMB   /   L   RIDE ROCKETS     SPACE   DOUBLE JUMP','OUTRUN THE BLAST     /     K   DASH     L   LAUNCH']
let audio,muted=false,beat=0
function tone(f,d=.1,v=.05,type='triangle',end=f){
 if(!audio||muted)return
 const o=audio.createOscillator(),g=audio.createGain(),t=audio.currentTime
 o.type=type;o.frequency.value=f;o.frequency.exponentialRampToValueAtTime(end,t+d)
 g.gain.value=v;g.gain.exponentialRampToValueAtTime(.0001,t+d)
 o.connect(g).connect(audio.destination);o.start();o.stop(t+d)
}
function swing(){
 const n=beat++%32
 const chord=[48,53,50,55,48,57,50,55][n>>2],hz=m=>440*2**((m-69)/12)
 tone(hz(chord+(n%2?7:0)-12),.27,.085)
 if(n%2)for(const j of [4,10,14])tone(hz(chord+j),.12,.021)
 const top=[16,19,21,19,14,12,16,19,15,19,22,24,16,14,12,10]
 if(n%4!==2)tone(hz(chord+top[n%16]),.19,.032,'sine')
 if(boss||shots.length)tone(n%2?170:95,.09,.028,'sawtooth',36)
}
let z,mode='ready',p,ledges,foes,anchors,shots,fx,trail,cam,cy,tick,length,boss,shake,freeze,notice,noticeTime,death,checkpoint,front,furthest,combo,chain,phase
function message(s,d=180){notice=s;noticeTime=d}
function stage(i,arena=false){
 z=i;tick=shake=freeze=cam=cy=combo=chain=furthest=0;front=-250;phase=arena?'boss':'run'
 length=[3420,3600,3850,2600,960,3100][z]
 ledges=[];foes=[];anchors=[];shots=[];fx=[];trail=[];boss=null
 function slab(x,y,w,m=0){ledges.push({x,y,w,ox:x,oy:y,m})}
 function guard(x,hp=2){
 const a=ledges.find(a=>a.x<=x&&x<=a.x+a.w&&a.y>100)
 foes.push({x,y:a.y-59,a,hp,cd:55+foes.length%3*24,hit:0,dir:-1})
 }
 function orb(x,y){anchors.push({x,y,cd:0})}
 if(side)detour(slab,guard,orb)
 else if(arena){
 length=W;slab(-30,443,1020)
 if(z===5)slab(-30,51,1020)
 const max=(z===3?9:14)+(difficulty()-1)*3
 boss={hp:max,max,cd:100,hit:0,x:z===3?620:480,y:160,mark:0}
 message(z===5?'I   FLIP TO THE CEILING     /     AVOID THE MARKED SURFACE':'J   RETURN FIRE    /    STRIKE THE GOLD CORE',280)
 }else{
 message(hints[z],320)
 if(z===0){
 slab(-50,472,1160);slab(1200,312,340);slab(1640,245,320);slab(2050,296,470);slab(2660,305,230);slab(2970,472,530)
 ;[688,890,1420,1850,2390,3140,3320].forEach(x=>guard(x))
 slab(1107,472,1860)
 }
 if(z===1){
 slab(-30,288,240);slab(145,397,255);slab(505,474,210,1);slab(730,319,380)
 slab(1260,410,230,1);slab(1590,302,310);slab(2060,386,210,1);slab(2400,266,360);slab(2890,380,210,1);slab(3210,335,460)
 ;[900,1030,1810,2640,3470].forEach(x=>guard(x))
 ;[[520,306],[1170,260],[1990,264],[2350,270],[2860,230],[3150,300]].forEach(a=>orb(...a))
 }
 if(z===2){
 slab(-25,299,258);slab(120,473,230);slab(277,404,195,2);slab(520,345,490)
 slab(1190,365,185,2);slab(1520,280,220);slab(2100,395,260,2);slab(2520,320,310);slab(3090,356,230,2);slab(3470,278,430)
 ;[[295,278],[530,169],[1110,262],[1440,210],[1850,253],[2040,196],[2460,280],[2950,260],[3380,210]].forEach(a=>orb(...a))
 ;[921,1660,2730,3710].forEach(x=>guard(x))
 }
 if(z===3){
 slab(-20,462,550);slab(350,52,1000);slab(1150,422,490);slab(1480,52,790);slab(2110,460,540)
 guard(1420);guard(2460)
 }
 if(z===4){
 slab(0,475,405)
 for(let k=1;k<=11;k++){
 const x=[80,377,653,377][k%4],y=475-172*k
 slab(x,y,220,k%2?1:0);orb(x+(k%4===1||k%4===2?-45:255),y+78)
 if(k%3===2){const a=ledges.at(-1);foes.push({x:x+108,y:y-59,a,hp:2,dir:-1,cd:70,hit:0})}
 }
 }
 if(z===5){
 slab(-20,445,480);slab(590,341,265);slab(1050,407,220,2);slab(1440,303,310);slab(1900,415,180,1);slab(2290,320,230);slab(2720,415,450)
 orb(912,280);orb(1370,274);orb(2190,280);orb(2640,230)
 guard(760);guard(1670);guard(2430)
 }
 }
 sequence='';stats={guards:foes.length,launches:0,returns:0,damage:0,cue:0}
 checkpoint=ledges[0]
 p={x:arena?180:z===0?365:112,y:checkpoint.y-47,vx:0,vy:0,g:1,dir:1,hp:maxHP(),ground:checkpoint,jumps:jumps(),cd:0,dash:0,atk:0,inv:0,boost:0,step:0,move:0,buffer:0,coyote:6}
 mode='play'
}
function blast(x,y,size=88){
 fx.push({x,y,size,life:17});shake=5;tone(155,.19,.08,'sawtooth',28)
}
function hurt(fall=false){
 if(!fall&&(p.inv||p.dash))return
 stats.damage++;blast(p.x,p.y);p.inv=has(5)?180:90;p.hp--;chain=combo=0
 if(!p.hp){
 died();return
 }
 if(fall){
 p.x=checkpoint.x+Math.min(108,checkpoint.w*.5);p.y=checkpoint.y-47;p.g=1;p.ground=checkpoint;p.vx=p.vy=p.dash=p.boost=0
 front=Math.min(front,p.x-365);trail=[]
 }else{p.vx=-p.dir*4;p.vy=-5*p.g;p.ground=null}
}
function fire(x,y,speed,angle=0){
 speed*=[.74,1,1.24][difficulty()]*(has(11)?.75:1)
 const a=Math.atan2(p.y-y,p.x-x)+angle
 shots.push({x,y,vx:Math.cos(a)*speed,vy:Math.sin(a)*speed,life:320})
 tone(290,.09,.04,'square',65)
}
function score(){
 combo++;if(has(7)&&combo%5===0)p.hp=Math.min(maxHP(),p.hp+1);chain=100;p.cd=0;p.jumps=jumps()
}
function hitBoss(n){
 if(!boss||boss.hit)return
 boss.hp-=n;boss.hit=12;score();blast(boss.x,boss.y,155);freeze=4
 if(boss.hp<=0){
 boss=null;shots=[];phase='clear';p.inv=200;message('SECTOR CLEAR     /     EXIT RIGHT  →',600)
 }
}
function fight(){
 for(const e of foes){
 e.y=e.a.y-59;e.hit=Math.max(0,e.hit-1)
 const dx=e.x-p.x,dy=e.y-p.y
 if(abs(dx)>800||abs(dy)>410)continue
 if(!e.hit){
 e.dir=dx>0?-1:1
 if(--e.cd<=0){fire(e.x+e.dir*51,e.y-7,4+z*.36);if(condition()===2||reverse())fire(e.x,e.y,4,.22);e.cd=Math.round((143-z*11)*(condition()===3?.68:1)*[1.25,1,.82][difficulty()])}
 }
 if(has(3)&&p.dash&&abs(dx)<76&&abs(dy)<78){e.hp=0;score();blast(e.x,e.y);continue}
 if(!e.hit&&p.atk>4&&abs(dx)<(has(8)?165:118)&&abs(dy)<(p.move===9?145:90)&&(dx*p.dir>-40||p.move!==8)){
 e.hp-=(p.move===10?2:1)*(has(10)?2:1);e.hit=20;e.cd=Math.max(e.cd,38);score();blast(e.x,e.y);freeze=3
 if(p.move===10)p.vy=-11*p.g
 }else if(!e.hit&&abs(dx)<42&&abs(dy)<73)hurt()
 }
 foes=foes.filter(e=>e.hp>0)
 if(boss){
 const b=boss,fast=b.hp<=b.max/2
 b.hit=Math.max(0,b.hit-1)
 b.y=210+Math.sin(tick*.032)*51;b.x=(z===3?620:480)+Math.sin(tick*.021)*118
 if(--b.cd<=0){
 fire(b.x,b.y,5.1)
 if(fast){fire(b.x,b.y,4.2,.34);fire(b.x,b.y,4.2,-.34)}
 b.cd=fast?85:112
 }
 if(z===5&&b.cd===65){
 b.polarity=p.g
 tone(80,.65,.08,'triangle',440)
 }
 if(b.polarity&&b.cd===15){
 for(let x=0;x<W+60;x+=96)blast(x,b.polarity>0?418:76,140)
 if(b.polarity>0?p.y>310:p.y<174)hurt()
 b.polarity=0
 }else if(z===3&&fast&&b.cd===52)b.mark=p.x
 if(b.mark&&b.cd===15){blast(b.mark,411,165);if(abs(p.x-b.mark)<72&&p.y>310)hurt();b.mark=0}
 if((p.atk>4||has(3)&&p.dash)&&Math.hypot(p.x-b.x,p.y-b.y)<(has(8)?160:120))hitBoss(has(10)?2:1)
 }
 for(const s of shots){
 s.x+=s.vx;s.y+=s.vy;s.life--
 const dist=Math.hypot(s.x-p.x,s.y-p.y)
 if(!s.good){
 if(dist<(has(8)?150:110)&&p.atk>3){
 const target=boss||foes.slice().sort((a,b)=>abs(a.x-s.x)-abs(b.x-s.x))[0]
 const a=target?Math.atan2(target.y-s.y,target.x-s.x):Math.atan2(-s.vy,-s.vx)
 s.vx=12*Math.cos(a);s.vy=12*Math.sin(a);s.good=true;stats.returns++;if(reverse())p.hp=Math.min(maxHP(),p.hp+1);blast(s.x,s.y,55);score()
 }else if(dist<33&&!p.dash){hurt();s.life=0}
 }else{
 if(boss&&Math.hypot(s.x-boss.x,s.y-boss.y)<75){hitBoss(has(1)?4:2);s.life=0}
 for(const e of foes)if(Math.hypot(s.x-e.x,s.y-e.y)<49){e.hp=0;e.hit=10;s.life=0;blast(e.x,e.y);break}
 }
 }
 shots=shots.filter(s=>s.life>0)
}
function update(){
 if(freeze){freeze--;return}
 tick++;if(tick%(17-z)===1)swing()
 noticeTime--;if(chain&&!--chain)combo=0
 for(const k of ['inv','cd','dash','boost','atk','buffer','coyote'])if(p[k])p[k]--
 for(const a of ledges){
 const x=a.x,y=a.y
 if(a.m)a.y=a.oy+Math.sin(tick*(condition()===3?.044:.032)+a.ox)*46
 if(a.m===2)a.x=a.ox+Math.cos(tick*(condition()===3?.044:.032)+a.ox)*51
 if(p.ground===a){p.x+=a.x-x;p.y+=a.y-y}
 }
 for(const a of anchors)if(a.cd)a.cd--
 const dir=+down('KeyD','ArrowRight')-down('KeyA','ArrowLeft')
 const up=down('KeyW','ArrowUp'),low=down('KeyS','ArrowDown')
 if(dir&&!p.dash)p.dir=dir
 if(press('Space'))p.buffer=8
 if(p.buffer&&(p.coyote||p.jumps)){
 if(!p.coyote)p.jumps--
 p.buffer=p.coyote=p.dash=0;p.vy=-16*p.g;p.ground=null;tone(250,.15,.065,'triangle',610)
 }
 if(press('KeyI')&&z>=3&&z!==4){p.g*=-1;p.ground=null;p.vy=p.g*5;p.dash=0;tone(420,.24,.06,'sine',90)}
 if(press('KeyK','ShiftLeft','ShiftRight')&&!p.cd){p.cd=dashTime();p.dash=11;p.boost=0;tone(450,.14,.055,'sawtooth',35)}
 if(down('KeyJ')&&!p.atk){
 p.step=chain?(p.step+1)%3:0;p.atk=16;p.move=up?9:low&&!p.ground?10:8+p.step
 if(up&&(p.ground||p.jumps)){if(!p.ground)p.jumps--;p.vy=-10*p.g;p.ground=null}
 if(low&&!p.ground)p.vy=18*p.g
 tone(196,.1,.045,'triangle',46)
 }
 if(press('KeyL')){
 const d=a=>Math.hypot(a.x-p.x,a.y-p.y)
 const a=[...anchors,...shots,...foes].filter(a=>!a.cd||foes.includes(a)).sort((a,b)=>d(a)-d(b))[0]
 if(a&&d(a)<range()){
 stats.launches++
 if(anchors.includes(a))a.cd=90
 else if(shots.includes(a))a.life=0
 else {a.hp=0;a.hit=20}
 if(has(9))for(const e of foes)if(Math.hypot(e.x-a.x,e.y-a.y)<220){e.hp=0;e.hit=20;blast(e.x,e.y)}
 blast(a.x,a.y,130);p.dash=0;p.boost=34;p.vx=(dir||(z===4?0:p.dir))*10;p.vy=-18*p.g;p.ground=null;score();tone(190,.35,.1,'sine',920)
 }else message('MOVE CLOSER TO A GUARD, SHOT, ROCKET OR STAR',80)
 }
 if(p.dash){p.vx=p.dir*17;p.vy=0}
 else{
 p.vx+=((p.boost?10:6.3)*dir-p.vx)*(p.boost?.058:.32)
 p.vy=clamp(p.vy+p.g*(z===4?.58:.84),-20,20)
 }
 if(!p.ground&&condition()===1)p.vx+=.35*Math.sin(tick*.026)
 p.x=clamp(p.x+p.vx,26,length-25)
 const old=p.y+p.g*47;p.y+=p.vy;p.ground=null
 for(const a of ledges){
 if(p.x<a.x-14||p.x>a.x+a.w+14||p.vy*p.g<0)continue
 if((a.y-old)*p.g>=-1&&(p.y+p.g*47-a.y)*p.g>=0){
 p.y=a.y-47*p.g;p.vy=0;p.ground=a;p.jumps=jumps();p.coyote=6;p.boost=0
 if(!a.m&&p.g===1&&a.y!==52)checkpoint=a
 break
 }
 }
 if(p.g===1&&z!==4&&p.y<38){p.y=38;p.vy=Math.max(0,p.vy)}
 if(p.dash||p.boost)trail.push({x:p.x,y:p.y+6*p.g,life:27})
 for(const f of [...fx,...trail])f.life--
 fx=fx.filter(f=>f.life);trail=trail.filter(f=>f.life)
 if(!side&&phase==='run'&&(z===5||z===3)){
 front=Math.max(front+(z===5?2.35:1.6),p.x-865)
 if(p.x<front+35)hurt(true)
 }
 if(p.y>610||(z!==4&&p.y< -65)||(z===4&&p.y>cy+620))hurt(true)
 if(mode!=='play')return
 fight()
 if(mode!=='play')return
 cam+=.125*(clamp(p.x-380,0,length-W)-cam)
 if(z===4)cy+=.12*(Math.min(0,p.y-335)-cy)
 furthest=Math.max(furthest,z===4?-p.y/1500:p.x/length)
 if(side){trace();return}
 if(run.offer.length&&tick>=360)equip(0)
 if(detourOpen()&&press('KeyE')){complete(true);return}
 if(z===4){if(p.y< -1510)complete()}
 else if(p.x>=length-33&&!boss){
 if(phase==='run'&&(z===3||z===5)){run.bonus=orderMet();launch('boss')}
 else complete()
 }
}

const parts=[[20,49,735,153],[784,67,730,144],[20,281,735,139],[781,282,732,140],[125,450,132,294],[337,501,220,223],[594,497,224,219],[820,528,385,191],[1210,576,300,80],[87,784,231,221],[386,806,217,189],[660,784,225,222],[945,784,227,222],[1230,784,225,222]]
const wings=[[5,14,419,993],[436,14,300,993],[766,14,339,993],[1115,14,412,993]]
function sprite(img,r,x,y,w,h,flip=1,g=1,rot=0,opacity=1){
 c.save();c.translate(x,y);c.rotate(rot);c.scale(flip,g);c.globalAlpha*=opacity
 c.drawImage(art[img],...r,-w/2,-h/2,w,h);c.restore()
}
function part(id,x,y,w,h=w*parts[id][3]/parts[id][2],...args){sprite('parts',parts[id],x,y,w,h,...args)}
function words(str,x,y,size=22,align='center',color='#fff4d9'){
 c.save();c.font='900 '+size+'px Impact, "Arial Black", "Microsoft YaHei", sans-serif'
 c.fillStyle=color;c.strokeStyle='#171516';c.lineWidth=size*.17;c.lineJoin='round'
 c.textAlign=align;c.textBaseline='middle';c.strokeText(str,x,y);c.fillText(str,x,y);c.restore()
}
function panel(img,k,x,y,w=W,h=H){
 const a=art[img],sw=a.width/2,sh=a.height/2
 c.drawImage(a,k%2*sw+3,Math.floor(k/2)*sh+3,sw-6,sh-6,x,y,w,h)
}
function backdrop(){
 if(side){panel('detours',z,0,0);return}
 if(phase!=='run'){
 const t=boss?Math.sin(tick*.028)*4:0
 panel(z===3?'world':'end',3,-9+t,-10,980,558)
 return
 }
 if(z===4){
 const v=clamp(-cy/1690,0,1)
 panel('end',0,0,-135+v*160,W,700)
 c.globalAlpha=clamp((v-.27)*2.15,0,1);panel('end',1,0,-160+v*160,W,700);c.globalAlpha=1
 return
 }
 const d=cam/(length-W),seam=W-d*W
 if(z<3){
 panel('world',z,seam-W,0)
 panel('next',z,seam-1,z===0?-26:0,W+1,z===0?566:H)
 const w=[285,171,206][z]
 sprite('wings',wings[z],seam+[35,0,16][z],263,w,573)
 }else{
 panel(z===3?'next':'end',z===3?3:2,-d*200,-50,1160,628)
 }
 for(let i=0;i<4;i++){
 const x=1050+i*893-cam*.81
 if(x> -170&&x<W+170)sprite('wings',wings[z<4?z:3],x,266,z===0?245:131,573,i%2?-1:1)
 }
}
function platform(a){
 const id=side&&z===0?3:[0,1,2,3,1,3][z],count=Math.ceil(a.w/440),w=a.w/count
 for(let j=0;j<count;j++){
 const h=id===0?(a.y<400?62:87):id===3?70:Math.max(50,w*.21)
 part(id,a.x+w*(j+.5),a.y+(id===0?.20:.45)*h*(a.oy===52||a.oy===51?-1:1),w+9,h,1,a.oy===52||a.oy===51?-1:1)
 }
}
const poses=[[38,43,216,246],[360,44,225,241],[670,49,217,241],[994,46,212,247],[45,332,229,234],[360,343,211,246],[650,390,273,177],[981,398,235,197],[39,666,251,232],[358,656,207,242],[632,648,275,215],[965,654,240,246],[68,946,218,275],[347,947,238,272],[626,949,285,270],[998,932,235,286]]
function actor(i,x,y,dir,g=1){
 const r=poses[i],s=i<12?.4:.46
 sprite('actors',r,x-(i<12?9:i===14?20:8)*dir,y+g*(i<12?47-r[3]*s/2:59-r[3]*s/2),r[2]*s,r[3]*s,dir,g)
}
function scene(){
 backdrop()
 c.save();c.translate(-cam,-cy)
 for(const a of ledges)if(a.x<cam+W&&a.x+a.w>cam)platform(a)
 if(side)receivers()
 for(const a of anchors){
 if(a.cd)continue
 const near=Math.hypot(p.x-a.x,p.y-a.y)<range()
 const y=a.y+6*Math.sin(tick*.05+a.x)
 if(z===2||z===5)part(5,a.x,y,near?68:56,undefined,1,1,tick*.022)
 else part(4,a.x,y,near?72:59,undefined,1,1,Math.sin(tick*.048)*.09)
 if(near)words('L',a.x,y-3,21)
 }
 if(front> -70)for(let j=0;j<7;j++)part(6,front-42+Math.sin(tick*.11+j)*18,j*92,196,196,1,1,tick*.04+j)
 for(const e of foes){
 if(e.hp<=0)continue
 const pose=e.hit?15:e.cd>129-z*11&&tick>45?14:e.cd<65||!z?13:12
 actor(pose,e.x,e.y+Math.sin(tick*.075+e.x)*1.5,-e.dir)
 }
 if(boss){
 if(boss.polarity){
 const floor=boss.polarity>0
 for(let x=35;x<W;x+=78)words(floor?'▼':'▲',x,floor?422:70,22+5*Math.sin(tick*.25),'center','#fa5835')
 words(floor?'FLOOR TEST   /   JUMP OR FLIP':'CEILING TEST   /   DROP',480,306,20,'center','#ffcc70')
 }
 if(boss.mark)words('▼',boss.mark,383,44,'center','#f34123')
 part(5,boss.x,boss.y,boss.hit?119:83,undefined,1,1,tick*.033)
 }
 for(const s of shots)part(8,s.x,s.y,s.good?102:68,s.good?29:17,1,1,Math.atan2(s.vy,s.vx))
 for(let j=1;j<trail.length;j++){
 const a=trail[j-1],b=trail[j]
 if(Math.hypot(b.x-a.x,b.y-a.y)<34)part(8,b.x,b.y,59,25*b.life/27,1,1,Math.atan2(b.y-a.y,b.x-a.x),Math.min(1,b.life/15))
 }
 const pose=p.inv>77?11:p.dash?6:p.atk>4?p.move:!p.ground?(p.vy*p.g<0?4:5):abs(p.vx)>1?[1,2,3,2][Math.floor(tick/5)%4]:down('KeyS','ArrowDown')?7:0
 c.globalAlpha=p.inv&&tick%8<4?.5:1
 actor(pose,p.x,p.y+(pose===0?Math.sin(tick*.08)*1.7:0),p.dir,p.g);c.globalAlpha=1
 if(p.atk>5)part(7,p.x+52*p.dir,p.y-7*p.g,124,64,p.dir,p.g,(p.atk-12)*.24*p.dir*p.g)
 for(const f of fx)part(6,f.x,f.y,f.size*(1.35-f.life*.035),undefined,1,1,f.life*.04,Math.min(f.life/8,1))
 if(combo>1)words('× '+combo,p.x,p.y-76,26,'center','#ffc75c')
 c.restore()
}
function bar(x,y,w,h,value,color,n=1){
 c.save();c.translate(x,y);c.transform(1,0,-.22,1,0,0)
 c.fillStyle='#211d1a';c.fillRect(-3,-3,w+6,h+6)
 for(let j=0;j<n;j++){
 c.fillStyle='#584e41';c.fillRect(w*j/n,0,w/n-2,h)
 c.fillStyle=color;c.fillRect(w*j/n,0,(w/n-2)*clamp(value*n-j,0,1),h)
 }
 c.restore()
}
function hud(){
 part(9,57,53,74)
 for(let i=0;i<maxHP();i++)part(10,122+i*34,32,32,28,1,1,0,i<p.hp?1:.25)
 bar(109,54,164,14,1-p.cd/dashTime(),'#efe5cd',6)
 for(let i=0;i<3;i++)part(11+i,52,130+i*52,46,46,1,1,0,i===2&&z<3?.57:1)
 const smile=Math.min(100,[62,69,81,89,94,98][z]+Math.floor((phase==='run'?furthest:1)*[6,10,7,4,3,1][z])+(phase==='clear'?1:0))
 words('SECTOR 0'+(z+1),937,29,24,'right')
 words(side?rooms[z]:zones[z],937,55,24,'right')
 words('☺ SMILE INDEX '+smile+'%',937,81,21,'right')
 if(boss){
 words(z===3?'THE GENERAL':'THE PERFECT SMILE',480,475,24)
 bar(220,495,520,15,boss.hp/boss.max,'#cf3327')
 }
 if(side)words('SIGNALS    '+sequence.padEnd(3,'–').split('').join('  '),480,36,19)
 else if(reverse())words('REVERSE   /   PARRY TO HEAL',480,35,18)
 else if(condition())words(conditions[condition()].toUpperCase(),480,35,18)
 if(detourOpen())words('E   /   '+rooms[z]+'      •      KEEP RUNNING TO SKIP',480,515,18,'center','#ffcf71')
 else if(noticeTime>0)words(notice,480,boss?112:515,notice.length>80?15:17)
 else if(!side&&phase==='run'&&cam>=length-W-8)words(z===4?'↑':'➜',z===4?480:925,z===4?45:245,36)
 if(run.offer.length)words(run.offer.map((id,i)=>(i+1)+'  '+policies[id][0].toUpperCase()).join('     /     '),480,94,16,'center','#ffda87')
 if(z===4&&p.y< -1200)words('↑   REACH FOR THE STARS',480,68,22)
}
function draw(){
 c.setTransform(2,0,0,2,0,0)
 if(mode!=='play'){menu();return}
 c.save()
 if(shake&&mode==='play'){c.translate(Math.random()*shake-shake/2,Math.random()*shake-shake/2);shake--}
 scene();c.restore();hud()

}
let last=0,lag=0
function frame(now){
 lag+=Math.min(100,now-last);last=now
 while(lag>=1000/60){
 if(mode==='play'&&!freeze){update();taps.clear()}
 else if(mode==='play')freeze--
 lag-=1000/60
 }
 draw();requestAnimationFrame(frame)
}
function key(k){
 if(!audio)audio=new AudioContext()
 if(audio.state==='suspended')audio.resume()
 if(k==='KeyM'){muted=!muted;return}
 if(k==='KeyF'){if(document.fullscreenElement)document.exitFullscreen();else document.documentElement.requestFullscreen().catch(()=>{});return}
 if(mode!=='play'){navigate(k);return}
 if(k==='Escape'||k==='KeyP'){pause();return}
 if(run.offer.length&&/^Digit[123]$/.test(k)){equip(+k[5]-1);return}
 taps.add(k)
}
Promise.all(['photos','forms','paper','title','desk','detours','actors','parts','world','next','end','wings'].map(async name=>{
 const img=art[name]=new Image();img.src='art/'+name+'.png';await img.decode()
})).then(()=>{
 loadSlots();title()
 window.addEventListener('keydown',e=>{
 if(e.ctrlKey||e.metaKey||e.altKey)return
 e.preventDefault();if(e.repeat)return
 keys.add(e.code);key(e.code)
 })
 window.addEventListener('keyup',e=>keys.delete(e.code))
 window.addEventListener('blur',()=>{keys.clear();taps.clear();if(mode==='play')pause()})
 canvas.onmousemove=e=>{
 const i=pointer(e);canvas.style.cursor=i>=0?'pointer':'default'
 if(i>=0)selection=i
 }
 canvas.onclick=e=>{const i=pointer(e);if(i>=0){selection=i;key('Enter')}}
 requestAnimationFrame(frame)
})

