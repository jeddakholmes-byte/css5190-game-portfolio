import {doorwayView,feedback,resetPower,animate,rig,side,gl,cam,lighting,rail,mother,draw,corridor,show} from './world'
import {events} from './data'
import {lines,memories} from './story'
const root=document.querySelector('main')!, $=(id:string)=>document.getElementById(id)!
let en=false,mode='home',round=0,time=0,energy=100,safe=6,trust=50,calls=2,zone=0,x=0,goal=0,yaw=0,pitch=-.44,zoom=54,sensitivity=1,mute=false,music=false,lights=Array(5).fill(false),closed=Array(5).fill(false),plan=[],live:any[]=[],log=[],lost=[],hold=0,focus=null,reply=null,now=0,toast='',until=0,step=0,answer=0,ending='',blackout=0,checked=new Set(),blocked=false,voice='',nextSound=0,beat=0,ac,master,turn=0
const tr=(a,b)=>en?b:a,rooms=()=>tr(['客厅','厨房','走廊','卧室','浴室'],['Lounge','Kitchen','Hall','Bedroom','Bath']),name=e=>en?lines[e.id-1][0]:e.zh,line=e=>lines[e.id-1][en?2:1]
const btn=(k,l,c='')=>`<button class="${c}" data-k="${k}">${l}</button>`,lang=()=>btn('lang',en?'简体中文':'ENGLISH'),pad=n=>('0'+n).slice(-2)
let power=Array(5).fill(false),memo=[],view='lens',dev=false,guide=-1,frozen=true,speed=1,free=false,fly=null,selected=11,collapsed=false,peek=0,restore=null
const desk=document.createElement('aside')
document.body.append(desk)
function lens(){
 view='lens';free=false;fly=null;peek=0;restore=null
}
function change(v){
 if(v==='lens')lens()
 else {view=v;free=false;peek=0;restore=null}
}
function tip(e){
 if(!e)return tr('选择事件，再点「载入」。','Select an event and load it.')
 if(e.id===52)return tr('关闭工作消息','Dismiss the work message')
 if(e.id===53)return tr('忽略误报，保留老歌','Dismiss the alarm')
 if(e.id===8)return tr('T 联系邻居','T · Call a neighbour')
 if(e.id===40)return tr('L 开灯 + M 放歌','L light + M music')
 if(e.id===54)return tr('依次按 1–5 排查','Visit 1–5')
 if([1,2,3,15,28,51].includes(e.id))return tr('P 远程断电','P · Power off')
 if(e.kind==='R')return tr('E 立即制止','E · Intervene')
 if(e.kind==='G')return tr('F → B 安静陪伴','F → B · Give space')
 return ({14:'L',19:'L',12:'C',41:'M',18:'N',17:'N'})[e.id]||tr('F → A 温和回应','F → A · Reassure')
}
function guideText(){
 let e=live.find(e=>e.id!==11)
 return [
 tr('妈妈停在黑门垫前。长按 F 听听她在怕什么。','Mum stopped at the mat. Hold F to hear why.'),
 tr('读完她的话，选 A 陪她绕开门垫。','Read her words. Choose A to help her around the mat.'),
 tr('做得好。点击下方亮起的「'+rooms()[e?.zone??3]+'」切换镜头。','Select the highlighted '+rooms()[e?.zone??3]+' camera.'),
 tr('长按 F 听她说完，再选 B 静静陪伴。','Hold F to listen, then choose B to give her space.'),
 tr('两件事都处理好了。按空格快进到下一次扫描。','Both checked. Press Space for the next scan.'),
 tr('厨房有火花！按 2 去厨房，再按 P 断电。','Sparks! Press 2 for the kitchen, then P to cut power.'),
 tr('首轮完成。按空格查看备忘录，下一轮开始计时。','Done! Space opens your notes. The next round is timed.')
 ][guide]
}
function coach(){
 if(!document.getElementById('coach'))return
 let a=$('coach'),k=['f','gentle',String((live.find(e=>e.id!==11)?.zone??3)+1),'f','space',zone===1?'p':'2','space'][guide]
 if(mode==='talk'&&guide===3)k='quiet'
 if(guide<0)k=''
 root.querySelectorAll('.teach').forEach(n=>{if(n.dataset.k!==k)n.classList.remove('teach')})
 if(k)root.querySelector('[data-k="'+k+'"]')?.classList.add('teach')
 let text=guide<0||view!=='lens'?'':guideText()
 if(a.dataset.line!==text){a.dataset.line=text;a.innerHTML=text?'<small>'+tr('新手引导 · 暂停计时','PRACTICE · CLOCK PAUSED')+'　'+(guide+1)+'/7</small><div>'+text+'</div>'+btn('skip',tr('跳过引导','Skip tutorial')):''}
}
function sandbox(){
 dev=true;guide=-1;frozen=true;collapsed=false;lens()
 if(!['play','talk','pause'].includes(mode)||!plan.length)start()
 mode='play';focus=reply=null;hold=0;blocked=false;blackout=0;selected=local()?.id||11;hud();renderDesk()
}
function loadEvent(id){
 selected=id;mode='play';guide=-1;blocked=false;blackout=0;focus=reply=null;hold=0;lens();time=0;log=[];live=[];checked.clear()
 energy=100;safe=Math.max(1,safe);calls=2;until=0
 const e={...events[id-1],ttl:20}
 live.push(e);show(live,now);go(e.zone,true)
 if(id===52||id===53){mode='alarm';paint()}else hud()
 renderDesk()
}
function renderDesk(){
 desk.hidden=!dev
 if(!dev)return
 desk.className=collapsed?'mini':''
 desk.innerHTML='<div id="grab">⠿　'+tr('开发者模式','DEVELOPER')+'　'+btn('fold',collapsed?'＋':'−')+'</div>'+(collapsed?'':`
 <section><div id="stats"></div><div id="solution"></div>
 <select id="event">${events.map(e=>'<option value="'+e.id+'" '+(e.id===selected?'selected':'')+'>'+pad(e.id)+' · '+name(e)+'</option>').join('')}</select>
 <div>${btn('load',tr('载入','Load'))}${btn('solve',tr('直接处理','Resolve'))}${btn('clear',tr('清空','Clear'))}</div>
 <small>${tr('时钟与资源','CLOCK & RESOURCES')}</small>
 <div>${btn('freeze',frozen?tr('▶ 运行','▶ Run'):tr('Ⅱ 冻结','Ⅱ Hold'))}${btn('speed',speed+'×')}${btn('refill',tr('补满','Refill'))}</div>
 <label>${tr('信任','Trust')} <input type="range" min="0" max="100" id="trustDev" value="${trust}"></label>
 <label>${tr('安全','Safety')} <input type="range" min="1" max="6" id="safeDev" value="${safe}"></label>
 <small>${tr('镜头与场景','CAMERA & SCENE')}</small>
 <div>${btn('lens',tr('监控','Lens'))}${btn('rig',tr('机身','Rig'))}${btn('map',tr('户型','Plan'))}${btn('fly',tr('自由','Fly'))}</div>
 <div>${[1,2,3,4,5].map(n=>btn('room'+n,n)).join('')}</div>
 <div>${btn('testl','L '+tr('灯','Lamp'))}${btn('testc','C '+tr('窗帘','Drape'))}${btn('testm','M '+tr('歌','Song'))}</div>
 <select id="stage">${Array.from({length:8},(_,i)=>'<option value="'+i+'" '+(round===i?'selected':'')+'>'+tr('巡检 ','Round ')+(i+1)+'　'+pad(8+i*2)+':00</option>').join('')}${memories.map((m,i)=>'<option value="'+(i+8)+'">'+tr('回廊 ','Memory ')+(i+1)+' · '+m[en?1:0]+'</option>').join('')}</select>
 <div>${btn('jump',tr('跳转','Jump'))}${['A','B','C'].map(c=>btn('end'+c,c)).join('')}</div>
 <div>${btn('leave',tr('退出调试','Exit lab'))}${btn('fold',tr('收起','Hide'))}</div></section>`)
 if(collapsed)return
 $('event').onchange=e=>selected=+e.target.value
 $('trustDev').oninput=e=>trust=+e.target.value
 $('safeDev').oninput=e=>safe=+e.target.value
 devInfo()
}
function devInfo(){
 if(!dev||collapsed||!$('stats'))return
 if(document.activeElement!==$('trustDev'))$('trustDev').value=trust
 if(document.activeElement!==$('safeDev'))$('safeDev').value=safe
 let e=local()||live[0]
 $('stats').textContent=tr('信任 ','Trust ')+trust+'　'+tr('安全 ','Safe ')+safe+'　'+time.toFixed(1)+'s'
 $('solution').textContent=mode==='memory'?tr('保留 ','Keep ')+(answer+1):free?tr('拖动环视 · WASD 移动 · Q/E 升降','Drag · WASD · Q/E vertical'):e?'#'+pad(e.id)+' '+rooms()[e.zone]+' · '+tip(e):tip(null)
}
let moving=null
desk.onpointerdown=e=>{if(e.target.id==='grab'){moving=[e.clientX-desk.offsetLeft,e.clientY-desk.offsetTop];desk.setPointerCapture(e.pointerId)}}
desk.onpointermove=e=>{if(moving){desk.style.left=Math.max(0,Math.min(innerWidth-desk.offsetWidth,e.clientX-moving[0]))+'px';desk.style.top=Math.max(0,Math.min(innerHeight-44,e.clientY-moving[1]))+'px'}}
desk.onpointerup=()=>moving=null
desk.onclick=e=>{
 let k=e.target.closest('button')?.dataset.k;if(!k)return
 audio()
 if(k==='fold')collapsed=!collapsed
 if(k==='freeze')frozen=!frozen
 if(k==='speed')speed=speed===1?2:speed===2?5:1
 if(k==='refill'){safe=6;energy=100;calls=2;trust=100}
 if(k==='load')return loadEvent(selected)
 if(k==='jump'){let n=+$('stage').value;if(n>=8)collapsed=true;lens();if(n<8){round=n;begin();mode='play';hud()}else{step=n-8;newMemory()}}
 if(k.startsWith('end')){finish(k.at(-1));collapsed=true}
 if(k==='leave'){dev=false;frozen=false;speed=1;lens();action('home')}
 if(['lens','rig','map','fly','solve','clear'].includes(k)||k.startsWith('room')||k.startsWith('test')){
 if(mode!=='play'){mode='play';focus=reply=null;hold=0;hud()}
 if(k==='clear'){doorwayView(false);live=[];show([],now);lens()}
 if(k==='solve'){let a=local()||live[0];if(a)resolve(a,'care')}
 if(k.startsWith('room')){lens();go(+k.at(-1)-1,true)}
 if(k.startsWith('test')){lens();action(k.at(-1))}
 if(k==='fly'){lens();free=true;fly=rail.getPoint(x/4);fly.z+=(zone>=3?-1:1)*.97;fly.y-=.59;pitch=.38;yaw=zone>=3?Math.PI:0}
 if(['lens','rig','map'].includes(k))change(k)
 }
 renderDesk()
}

function sound(hz,len=.15,vol=.045,type='sine',pan=0){
 if(!ac||mute)return
 let g=ac.createGain(),s=ac.createOscillator(),p=ac.createStereoPanner();p.pan.value=pan;s.type=type;s.frequency.value=hz;g.gain.setValueAtTime(.0001,ac.currentTime);g.gain.exponentialRampToValueAtTime(vol,ac.currentTime+.012);g.gain.exponentialRampToValueAtTime(.0001,ac.currentTime+len);s.connect(g).connect(p).connect(master);s.start();s.stop(ac.currentTime+len)
}
function click(){sound(118,.05,.05,'square');setTimeout(()=>sound(812,.12,.025),65)}
function audio(){
 if(!ac){ac=new AudioContext();master=ac.createGain();master.gain.value=.65;master.connect(ac.destination)}
 if(ac.state==='suspended')ac.resume()
}
function musicTick(){
 if(now<nextSound)return
 nextSound=now+.51
 if(music||mode==='memory'||mode==='end'||live.some(e=>e.id===53)){let f=[262,330,392,494,440,392,330,294,247,294,349,440,392,330,294,196][beat%16];sound(f,1.6,.059);sound(f/2,1.75,.034)}
 for(let e of live){let d=e.zone-x,v=.05/(1+Math.abs(d)*2),pan=Math.tanh(d)
 if(e.kind==='R'){sound([51,10].includes(e.id)?91:e.id===1?1350:440,.19,v,'triangle',pan);if([2,3,4,27].includes(e.id))for(let j=0;j<12;j++)sound(450+Math.random()*900,.42,v*.083,'sawtooth',pan)}
 else if([39,45,43].includes(e.id))sound(e.id===45?470:190,.09,v,'triangle',pan)}
 beat++
}
function msg(s,d=2.8){toast=s;until=now+d}
function home(){
 root.innerHTML=`<div class="full hero"><header><strong><svg width="37" height="29" viewBox="0 0 37 29" fill="none" stroke="#ffd298" stroke-width="2"><path d="M1 21L17 5L25 13M10 26L25 11L36 22"/><circle cx="23" cy="22" r="4"/></svg> REMEMBER ME</strong><div class="row">${btn("dev",tr("开发者模式","Developer"))}${lang()}</div></header><section class="intro"><div class="over">${tr('独立外传','A SIDE STORY')}</div><h1>${tr('遥望之轨','The Distant<br>Rail')}</h1><div class="subtitle">${tr('THE DISTANT RAIL','遥 望 之 轨')}</div><p>${tr('出门前，我答应妈，今晚回家吃饭。<br>现在，我只能从这头看着她。','I promised Mum I’d be home for dinner.<br>For now, all I have is this camera.')}</p><div class="row">${btn('start',tr('开始引导','Guided start')+' <span>⟶</span>','primary')}${btn('direct',tr('直接巡检','Skip tutorial'))}</div></section><footer><span><i class="dot"></i>CAM 01　 /　08:00　 ·　${tr('客厅','LOUNGE')}</span><span>01 — 08　 /　${tr('一天的守望','ONE DAY')}</span></footer></div>`
}
function panel(title,body,actions,sub='THE DISTANT RAIL',cls=''){
 root.innerHTML=`<div class="full modal"><article class="${cls}"><small>${sub}</small><h2>${title}</h2>${body}<div>${actions}</div></article></div>`
}
function help(){
 panel(tr('居家监控台','Home monitor'),`<p>${tr('你在上班，母亲独自在家。从早八点到午夜，你有八次巡检。每轮 100 秒，精力重置。','You’re at work. Mum is alone. Eight checks from 8 am to midnight, each with 100 seconds and a fresh energy budget.')}</p>
 <p>${tr('按 1–5 切房，A / D 沿轨移动，拖动环视，滚轮变焦。点击浮标或 Tab 对准事件。金点代表待查看，红色倒计时结束会损失一格安全防线。','Use 1–5 to switch rooms, A / D to glide, drag to look and scroll to zoom. Click a tag or press Tab to aim. Gold dots mark alerts. Each expired red timer costs one shield.')}</p>
 <p>${tr('E 快捷纠正，长按 F 2.5 秒自动拉近倾听。也可以开灯、拉帘、断电、放歌或记录。T 求助限两次。','E to correct. Hold F for 2.5 seconds to zoom in and listen. Use lights, curtains, power, music or notes. T calls for help twice per game.')}</p>
 <p>${tr('空格快进至下一次扫描，全部出现后提前结算。未处理的危险会扣分。Esc 暂停。故事为虚构，游戏规则仅用于叙事。','Space advances to the next scan, then ends the round. Active hazards count as missed. Esc pauses. Fictional story and scoring rules.')}</p>
 <label>${tr('镜头灵敏度','Sensitivity')} <input id="sens" type="range" min=".3" max="2" step=".1" value="${sensitivity}"></label><br>`,btn(mode==='pause'?'resume':'start',mode==='pause'?tr('继续','Resume'):tr('开始巡检','Start'),'primary')+lang()+btn('mute',mute?tr('开启声音','Unmute'):tr('静音','Mute'))+btn('home',tr('主页','Home')))
 $('sens').oninput=e=>sensitivity=+e.target.value
}
function schedule(){
 let slots=[[11,39,1],[22,43,4],[32,35,6],[34,37,7],[14,24,48],[40,16,52,2],[49,33,51,8],[38,31,53]]
 let used=new Set(slots.flat()),all=events.filter(e=>!used.has(e.id))
 for(let i=0;i<8;i++)for(let j=0;j<slots[i].length;j++){
 let id=slots[i][j]
 if([1,11,14,32,34,35,37,40,48,49,52,53].includes(id)||Math.random()<.24)continue
 let options=all.filter(e=>(e.kind===events[id-1].kind||e.kind==='Y'&&[24,16,31,33,38].includes(id))&&!slots[i].some((k,l)=>l!==j&&events[k-1].zone===e.zone&&k!==52)&&!(e.id===8&&i<6)&&!(e.id===54&&i<3))
 if(options.length){let e=options[Math.floor(Math.random()*options.length)];slots[i][j]=e.id;all.splice(all.indexOf(e),1)}
 }
 return slots
}
function start(){
 resetPower();power.fill(false);memo=[];
 round=0;safe=6;trust=50;calls=2;lost=[];plan=schedule();if(guide>=0)plan[0]=[11,39,1];step=0;music=false;lights.fill(false);closed.fill(false);begin()
}
function begin(){
 lens();if(round>0)guide=-1
 time=0;energy=100;memo=[];log=[];live=[];blocked=false;blackout=0;checked.clear();mode='play';toast='';until=0;hold=0;focus=reply=null
 spawn(0);spawn(1);go(events[plan[round][0]-1].zone,true);hud()
 if(round===6&&!dev){mode='replay';paint()}
}
function spawn(j){
 let id=plan[round][j];if(!id)return
 let e={...events[id-1],ttl:20}
 if(id===53){go(0,true);music=true;cam.rotation.set(-.42,0,0,'YXZ')}
 live.push(e);show(live,now)
 if(id===48&&trust<50&&!dev){go(0,true);blocked=true}
 if(id===54&&!dev){blackout=10;checked.clear();sound(62,1.5,.08)}
 if(id===53||id===52){mode='alarm';hold=0;focus=null;paint()}
 if(j>1){sound(619);if(mode==='play')hud()}
}
function go(i,free=false){
 doorwayView(live.some(e=>e.id===19))
 if(!dev&&!free&&i!==zone)energy=Math.max(0,energy-2)
 peek=0;restore=null;x=goal=zone=i;yaw=i>=3?Math.PI:0;pitch=-.44;zoom=54;hold=0;focus=null
 lighting(zone,round,lights,closed);cam.position.copy(rail.getPoint(x/4))
 if(blocked&&zone!==0){blocked=false;msg(tr('镜头已恢复。回客厅向她道歉。','Lens restored. Return and apologise.'))}
 if(live.some(e=>e.id===54)&&blackout<=0){checked.add(i);if(checked.size===5)resolve(live.find(e=>e.id===54),'care')}
 let e=local();if(e)aim(e,false);if(guide===2&&i===3)guide=3
}
function local(){return live.find(e=>e.zone===zone&&e.kind==='R')||live.find(e=>e.zone===zone)}
function aim(e,close=true){
 let p=e.point,d=cam.position.clone().sub(p)
 yaw=Math.atan2(d.x,d.z);pitch=-Math.atan2(d.y,Math.hypot(d.x,d.z));zoom=close?35:54
}
function hud(){
 let keys=['e','f','l','c','p','m','n'],labels=tr(['纠正','长按倾听','灯','窗帘','断电','老歌','记录'],['Correct','Hold to listen','Light','Curtain','Power','Song','Note'])
 root.innerHTML=`<div class="full vig"></div><div class="views">${btn('lens',tr('监控','Lens'))}${btn('rig',tr('机身','Rig'))}${btn('map',tr('户型','Plan'))}${btn('dev',dev?'F2':tr('调试','Dev'))}</div><div id="coach"></div><div id="maplabels"></div><div class="panel left"><small class="live"><i class="dot"></i>LIVE　<span id="time"></span>　R ${round+1}/8</small><br><b id="zone"></b><div id="safe" class="locks"></div><small id="trust"></small></div>
 <div class="panel right"><small id="energy"></small><progress max="100" id="bar"></progress><div id="ai"></div><div id="status"></div></div><div id="tags"></div><div id="sight" class="sight">＋</div><div id="bub"></div>
 <div class="nav">${rooms().map((s,i)=>`<button data-n="${i+1}" data-k="${i+1}">${s}<span></span></button>`).join('')}</div>
 <div class="actions">${keys.map((k,i)=>btn(k,'<kbd>'+k.toUpperCase()+'</kbd>'+labels[i])).join('')}</div>
 <div class="tools">${btn('space',(time<25||time<55&&plan[round][3]?tr('快进扫描','Next scan'):tr('结束本轮','End round')))}${btn('pause','Ⅱ')}</div>
 <div id="notice"></div><div id="call"></div><div id="cover"></div><div id="choice"></div>`
}
function resolve(e,result){
 if(!e||!live.includes(e))return
 if(guide>=0){if(e.id===11)guide=2;if(e.id===39)guide=4;if(e.id===1)guide=6}
 live.splice(live.indexOf(e),1);log.push({...e,result});feedback(zone,music,power[zone],now,result)
 if(result==='miss'&&e.kind==='R'){safe--;sound(126,.65,.12,'triangle')}
 if(result==='erase'){trust-=13;lost.push(e)}
 if(result==='care')trust=Math.min(100,trust+(e.kind==='G'?6:2))
 if(e===focus){focus=null;hold=0}
 show(live,now);zoom=54
 if(safe<=0)finish('B')
}
function finish(letter){guide=-1;lens();lighting(0,5,[true],[]);show([],0);mode='end';ending=letter;music=true;paint()}
function settle(){
 for(let e of [...live]){resolve(e,'miss');if(safe<=0)return}
 mode='book';hold=0;paint()
}
function newMemory(){if(dev){collapsed=true;renderDesk()}guide=-1;lens();rig(now,x,yaw,pitch,'lens');mode='memory';answer=Math.floor(Math.random()*3);corridor(step,answer);paint()}
function reflection(e){
 if(e.result==='erase'&&round<6)return tr('录音已归档，稍后回放。','Recording archived for playback.')
 if(e.id===54)return tr('她打开门，想让走廊也有一点光。','She wanted light to reach the hall.')
 if(e.id===52)return tr('公司的消息还在响，家里也需要我。','Work keeps calling. I am needed here, too.')
 if(e.kind==='R')return e.result==='miss'?tr('下一次先处理红色倒计时，必要时求助。','Look for the red timer first. Ask for help if needed.'):tr('这一刻，她需要有人帮忙。','This was a moment when she needed help.')
 if(e.id===35)return tr('那是她给自己留的提醒。','She wrote those reminders for herself.')
 if(e.id===34)return tr('在她心里，今天一家人都回来了。','In her mind, everyone came home today.')
 if(e.kind==='G')return tr('她想留住的，是什么？','What was she trying to keep?')
 return advice(e)
}
function paint(){
 root.className=en?'en':'';document.documentElement.lang=en?'en':'zh'
 if(mode==='home')home()
 if(mode==='pause'||mode==='help')help()
 if(mode==='play')hud()
 if(mode==='replay')panel(tr('被消音的话','What went unheard'),(lost.length?lost.map(e=>'<p>'+name(e)+'<br>“'+line(e)+'”</p>').join(''):tr('<p>录音里，她慢慢数着四副碗筷。你没有打断她。</p>','<p>She counts out four places. You let her finish.</p>')),btn('resume',tr('回到现场','Return'),'primary'),'ARCHIVE　 /　20:00')
 if(mode==='alarm'){
 let last=round===7
 panel(last?tr('长时间静止','No movement detected'):tr('经理 · 3 条新消息','Manager · 3 messages'),last?tr('<p>母亲正在听老歌。系统建议立即播放高音警示。</p>','<p>Mum is listening to a song. The system recommends a loud alarm.</p>'):'<p>'+line(events[51])+'</p>',last?btn('warn',tr('播放警示','Sound alarm'),'primary')+btn('ignore',tr('关闭警报','Dismiss')):btn('dismiss',tr('关闭消息','Dismiss'),'primary'),last?'AI　/　⚠  08':'WORK　/　18:00','alarm')
 }
 if(mode==='book'){
 let rows=(memo.length?'<p>✎ '+tr('我记下了','Saved')+' · '+memo.map(i=>name(events[i-1])).join(' / ')+'</p>':'')+log.map(e=>`<div class="note"><b>${name(e)}</b>　${({care:tr('已回应','Heard'),ok:tr('已处理','Resolved'),erase:tr('已纠正','Corrected'),miss:e.kind==='R'?tr('安全 −1','Shield −1'):tr('未处理','Unchecked')})[e.result]}<br>${e.result==='erase'&&round<6?'':'“'+line(e)+'”'}<br><em>↳ ${reflection(e)}</em></div>`).join('')
 panel(tr('照护者的备忘录','Caregiver notes'),rows+`<p>${tr('安全防线','Shields')}　${safe}/6　${round>=5?tr('信任','Trust')+' '+trust:''}</p>`,btn('next',round===7?tr('走进记忆回廊','Enter the corridor'):tr('下一轮','Next round'),'primary')+lang(),'ROUND　0'+(round+1)+'　 /　'+pad(8+round*2)+':00','paper')
 }
 if(mode==='memory'){
 let m=memories[step],options=m[en?3:2].split('|')
 root.innerHTML=`<section class="full memory"><small>MEMORY　0${step+1} / 06　 ·　${tr('安全防线','Shields')}　${safe}</small><h2>${m[en?1:0]}</h2>${tr('这一次，请留下对她有意义的那一个。','This time, keep the one that matters to her.')}<div class="options">${[0,1,2].map(i=>btn('pick'+i,(i+1)+'　'+options[i===answer?2:i<answer?i:i-1])).join('')}</div><div class="hint" id="feedback">${tr('点击物件下方的文字，或按数字键 1–3','Choose a label or press 1–3')}</div></section>`
 }
 if(mode==='end'){
 let [title,body]=ending==='A'?tr(['完美的牢笼','屋里收拾得干干净净。她听见对讲机响，把手中的碗藏到了身后。'],['A Perfect Cage','Everything is in order. At the click of the intercom, she hides the bowl behind her back.']):ending==='B'?tr(['失锚的夜','我拨通了邻居的电话。今晚，让我们一起陪她。一个人也会有照顾不过来的时候。'],['A Night Adrift','I called a neighbour. We’ll stay with her tonight. Nobody can do this alone.']):tr(['同频的黄昏','我轻轻推开门。妈把第四只碗推到我面前。“坐，汤还热着呢。”'],['In Tune at Dusk','I open the door quietly. Mum slides the fourth bowl toward me. “Sit down. The soup’s still warm.”'])
 panel(title,'<p>'+body+'</p><p>'+tr('安全防线','Shields')+' '+safe+'/6　'+tr('信任','Trust')+' '+trust+'</p>',btn('home',tr('回到主页','Home'),'primary')+lang(),'ENDING　/　'+ending)
 }
}
function valid(e){return e&&e.zone===zone&&Math.abs(x-zone)<.12&&e.point.clone().project(cam).lengthSq()<1.035&&e.point.clone().project(cam).z<=1}
function current(){return live.find(e=>valid(e))}
function target(){
 let e=current()
 if(!e&&local()){if(Math.abs(x-zone)>.1)go(zone,true);e=local();aim(e);cam.rotation.set(pitch,yaw,0,'YXZ');cam.updateMatrixWorld()}
 if(!e)msg(tr('没有目标 · 点击金点房间','No target · Select a marked room'))
 return e
}
function ask(e){
 if(guide===0)guide=1
 mode='talk';reply=e;hold=0;turn=now
 let a=({32:tr('妈，我带了伞，放心吧。','I have my umbrella, Mum.'),34:tr('妈，给我留一碗，我下班就回来。','Save me a bowl. I’ll be home after work.'),35:tr('这字我也看得清，一起记着。','I can read that too. We’ll remember together.'),48:tr('对不起，妈。我应该先敲敲门。','Sorry, Mum. I should have knocked.'),50:tr('碗碎了没关系，我来收拾。','It’s OK. I’ll clear that up.'),49:tr('谢谢妈，给我留一块吧。','Thanks, Mum. Save me one.'),43:tr('晚饭前就到，我带了钥匙。','I have my key. I’ll be back by dinner.'),11:tr('妈，慢慢来，咱们从旁边绕。','Take your time. Let’s go around.'),37:tr('这件工服，我还记得。','I remember that jacket.')})[e.id]|| (e.kind==='R'?tr('妈，先停一下，往后退。','Mum, stop and step back.'):tr('妈，我听着呢。慢慢来。','I’m listening, Mum. Take your time.'))
 $('choice').innerHTML=`<article class="choice"><small>●　${tr('定向拾音','DIRECTIONAL AUDIO')}　 /　0.3×</small><p id="words"></p>${btn('gentle','A　'+a,'wide primary')}${btn('quiet','B　'+tr('静静陪伴，忽略警告','Stay quiet and dismiss'),'wide')}</article>`
}
function action(k){
 if(k==='dev'||k==='f2'){if(dev){collapsed=!collapsed;renderDesk()}else sandbox();return}
 if(k==='direct'){guide=-1;start();return}
 if(k==='skip'){guide=-1;mode='play';focus=reply=null;hold=0;hud();return}
 if(k==='home'){dev=false;guide=-1;desk.hidden=true;lens()}
 if(k==='start')guide=0
 if(k==='lang'&&dev){en=!en;renderDesk();en=!en}
 if(mode==='play'&&['lens','rig','map'].includes(k)){if(k==='lens'&&guide>=0)go([0,0,0,3,3,1,1][guide],true);change(k);return}
 if(guide>=0&&mode==='play'&&view!=='lens'&&['e','f','c','l','n','p','m','tab'].includes(k)){go([0,0,0,3,3,1,1][guide],true)}
 if(mode==='play'&&view!=='lens'&&!free&&['e','f','c','l','n','p','m','tab'].includes(k))lens()
 if(mode==='play'&&free&&['w','a','s','d','q','e'].includes(k))return
 if(guide>=0&&mode==='play'&&!['pause','escape','home','tab'].includes(k)&&!k.startsWith('tag')){
 let allow=[['f'],['f'],['4'],['f'],['space'],['2','p','e'],['space']][guide]
 if(!allow.includes(k)){msg(guideText(),1.6);return}
 }

 if(k==='lang'){en=!en;paint();return}
 if(k==='mute'){mute=!mute;if(master)master.gain.value=mute?0:.65;paint();return}
 if(k==='home'){music=false;mode='home';round=zone=0;blocked=false;live=[];show([],0);lighting(0,0,[],[]);paint();return}
 if(k==='start'){start();sound(490);return}
 if(k==='help'){mode='help';paint();return}
 if(k==='resume'){mode='play';paint();return}
 if(mode==='alarm'){
 let e=live.find(e=>[52,53].includes(e.id));if(!['warn','ignore','dismiss'].includes(k))return
 resolve(e,k==='warn'?'erase':k==='ignore'?'care':'ok');mode='play';if(k==='ignore')music=true;paint();return
 }
 if(mode==='book'&&k==='next'){if(round===7)newMemory();else{round++;begin()}return}
 if(mode==='memory'){
 let i=k.startsWith('pick')?+k.slice(-1):+k-1;if(![0,1,2].includes(i))return
 if(i===answer){sound(659,.7);if(++step===6)finish(trust>=60?'C':'A');else newMemory()}
 else{safe--;sound(139);if(!safe)finish('B');else{paint();$('feedback').innerText=tr('少了一格安全防线。再想想，她舍不得什么？','One shield lost. What would she miss?')}}
 return
 }
 if(mode==='talk'){
 if(!['gentle','quiet','escape','a','b'].includes(k))return
 mode='play';let e=reply;reply=focus=null;hud()
 if(k==='escape'){if(guide===1)guide=0;return}
 let quiet=k==='quiet'||k==='b'
 if(quiet&&guide===1){guide=0;msg(tr('她还不敢动。再听一次，选 A 带她绕开。','Listen again and choose A to help her around.'),3);return}
 if(!quiet)click()
 if((quiet&&e.kind!=='G')||[14,40,41,51,54].includes(e.id)){msg(advice(e));return}
 resolve(e,'care');msg(quiet?tr('她慢慢放松下来。','She relaxes.'):tr('“嗯，妈听见了。”','“Yes, I hear you.”'));return
 }
 if(mode!=='play')return
 if(k==='pause'||k==='escape'){hold=0;focus=null;mode='pause';paint();return}
 if(blackout>0)return
 if(k==='space'&&blocked){msg(tr('先切换房间','Switch rooms'));return}
 if(k==='space'){
 if(time<25){if(guide===4)guide=5;time=25;spawn(2);msg(tr('已快进至下一次扫描','Advanced to next scan'));return}
 if(time<55&&plan[round][3]){time=55;spawn(3);msg(tr('已快进至下一次扫描','Advanced to next scan'));return}
 settle();return}
 if(/^[1-5]$/.test(k)){if(free)lens();go(+k-1);return}
 if(blocked)return
 if(k.startsWith('tag')||k==='tab'){
 let e=k==='tab'?local():live.find(e=>e.id===+k.slice(3))
 if(e){if(e===current()&&k==='tab')e=live.find(v=>v.zone===zone&&v!==e)||e;aim(e)}return
 }
 if(k==='t'&&calls>0&&(dev||safe<=1||live.some(e=>e.id===8))){
 let e=live.find(e=>e.kind==='R');if(e){calls--;resolve(e,'ok');msg(tr('邻居已接手。','Neighbour on site.'))}return
 }
 if(!['e','f','l','c','p','m','n'].includes(k))return
 let e=local()?target():null
 if(['e','f','n'].includes(k)&&!e){msg(tr('请先切到有标记的房间','Select a marked room first'));return}
 if(k==='c'&&!side[zone]){msg(tr('走廊没有外窗，可按 L 开灯','No hall window. Press L for light.'));return}
 let cost=dev?0:k==='f'?16:k==='e'?10:4
 if(energy<cost){msg(tr('精力不足，空格结算本轮','Low energy. Space ends the round.'));return}
 if(k==='f'){if(focus)return;drag=null;peek=0;restore=null;if(!free&&Math.abs(x-zone)>.02)go(zone,true);focus=e;aim(e);hold=.001;if(dev)ask(e);return}
 energy-=cost
 if(k==='e'){
 root.querySelector('.left')?.animate([{background:'#366ab3'},{background:'#102323dc'}],650);click()
 if(e.kind==='Y'||e.id===51||e.id===8&&trust<50){msg(advice(e));return}
 msg(e.kind==='R'?tr('“妈，快停下！”　✓ 已处理','“Mum, stop!”　✓ Resolved'):tr('“妈，别弄了，收起来吧。”　✓ 已纠正','“Mum, put that away.”　✓ Corrected'))
 resolve(e,e.kind==='G'?'erase':'ok');return
 }
 if(k==='l'){lights[zone]=!lights[zone];power[zone]=false}
 if(k==='c'){
 closed[zone]=!closed[zone]
 if(!free){if(!restore)restore=[yaw,pitch,zoom];peek=now+2.1;zoom=63}
 sound(170,1.3,.023,'triangle')
 }
 if(k==='m')music=!music
 if(k==='p'){power[zone]=true;lights[zone]=false;music=false;sound(90,.32,.032,'square')}
 if(k==='n'&&e&&!memo.includes(e.id)){memo.push(e.id);root.querySelector('.right')?.animate([{transform:'translateY(-6px)',borderColor:'#f0cc95'},{transform:'none'}],560)}
 if(k==='m'&&music)power[zone]=false
 feedback(zone,music,power[zone],now,null)
 lighting(zone,round,lights,closed);sound(370)
 let label=({l:lights[zone]?tr('灯已开启','Light on'):tr('灯已关闭','Light off'),m:music?tr('老歌播放中','Song playing'):tr('播放暂停','Song paused'),p:tr('电源已切断','Power off'),c:closed[zone]?tr('窗帘已合上','Curtain closed'):tr('窗帘已打开','Curtain open'),n:tr('已记录','Noted')})[k]
 if(e&&(k==='l'&&lights[zone]&&[14,19,47].includes(e.id)||k==='c'&&closed[zone]&&e.id===12||k==='p'&&[1,2,3,15,28,51].includes(e.id)||k==='m'&&music&&[41,42,45].includes(e.id)||k==='n'&&[11,13,17,18,35,36].includes(e.id)||e.id===40&&lights[zone]&&music)){
 resolve(e,e.kind==='R'?'ok':'care');msg('✓ '+label)
 }else msg(label+(e?' · '+advice(e):''))
}
function advice(e){
 if(e.id===40)return tr('开灯，并播放老歌','Turn on the light and song')
 if(e.id===54)return tr('巡查全部房间','Visit all five rooms')
 if(e.id===8)return tr('按 T 呼叫邻居','Press T for help')
 if(e.id===41)return tr('播放老歌','Play a song')
 if(e.id===51)return tr('按 P 断电','Press P to cut power')
 if(e.id===12)return tr('合上窗帘','Close the curtains')
 if(e.id===19)return tr('开灯照亮门口','Light the doorway')
 if(e.id===14)return tr('照亮衣帽架','Light the coat rack')
 return e.kind==='R'?tr('危险仍在，立即制止','Danger remains. Intervene.'):tr('她有些困惑，试试倾听。','She looks confused. Try listening.')
}
let drag=null,keys=new Set<string>()
window.addEventListener('keydown',e=>{
 if(e.target.closest?.('input,select')&&e.key!=='F2'&&['ArrowLeft','ArrowRight','ArrowDown','ArrowUp','Enter',' '].includes(e.key))return;let k=e.key.toLowerCase();if(k===' ')k='space'
 if(['space','tab','arrowup','arrowdown'].includes(k))e.preventDefault()
 if(e.repeat)return
 audio();keys.add(k)
 if(mode==='pause'&&k==='escape')k='resume'
 if(k==='enter')k=mode==='home'?'start':mode==='book'?'next':mode==='replay'?'resume':k
 action(k)
})
function release(){focus=null;hold=0}
window.onkeyup=e=>{keys.delete(e.key.toLowerCase());if(e.key==='f'||e.key==='F')release()}
window.onblur=()=>{keys.clear();release();drag=null;if(mode==='play'&&!dev)action('pause')}
root.addEventListener('pointerdown',e=>{audio();if(e.target.closest('[data-k="f"]'))action('f')})
root.addEventListener('click',e=>{let k=e.target.closest('[data-k]')?.dataset.k;if(k&&k!=='f')action(k)})
gl.domElement.onpointerdown=e=>{if(mode==='play'){peek=0;restore=null;drag=[e.clientX,e.clientY]}}
window.onpointermove=e=>{if(!drag||mode!=='play')return;if(focus)release();yaw-=(e.clientX-drag[0])*.004*sensitivity;pitch=Math.min(1.2,Math.max(-1.45,pitch-(e.clientY-drag[1])*.004*sensitivity));drag=[e.clientX,e.clientY]}
window.onpointerup=()=>{drag=null;if(!keys.has('f'))release()}
window.onwheel=e=>{if(mode==='play'&&energy>0&&!desk.contains(e.target)){zoom=Math.max(22,Math.min(71,zoom+e.deltaY*.04));energy=Math.max(0,energy-.13)}}
function project(p){let q=p.clone().project(cam);return q.z>1||q.z<0||Math.abs(q.x)>.98||Math.abs(q.y)>.97?null:'left:'+((q.x+1)*50)+'%;top:'+((1-q.y)*50)+'%'}
function updateHUD(pos,id){
 coach()
 root.querySelectorAll('.views button').forEach(b=>b.classList.toggle('active',b.dataset.k===view))
 for(let [key,on] of [['l',lights[zone]],['c',closed[zone]],['m',music]]){
 let b=root.querySelector('.actions [data-k="'+key+'"]');b.classList.toggle('on',!!on)}
 root.querySelector('.actions [data-k="p"]').classList.toggle('on',power[zone])
 $('status').innerHTML=(music?'<i></i><i></i><i></i> ♫ ':'')+(power[zone]?tr('断电','OFF'):'')+(memo.length?'　✎ '+memo.length:'')
 let map=view==='map'
 if($('maplabels').dataset.v!==view){
 $('maplabels').dataset.v=view
 $('maplabels').innerHTML=map?rooms().map((n,i)=>'<button data-k="'+(i+1)+'" style="left:calc(50% + '+([-4,4,0,-4,4][i]*Math.min(innerHeight,innerWidth)/21.6)+'px);top:'+([23,23,50,76,76][i])+'%">'+(i+1)+' · '+n+'</button>').join(''):''
 }

 let m=Math.floor(time*1.2)
 $('time').innerText=pad(8+round*2+Math.floor(m/60))+':'+pad(m%60)
 $('zone').innerText='0'+(zone+1)+'　'+rooms()[zone]
 $('safe').innerHTML=Array.from({length:6},(_,i)=>'<i class="'+(i<safe?'':'bad')+'"></i>').join('')
 $('trust').innerText=round>4?tr('信任 ','Trust ')+trust:''
 $('energy').innerText=tr('照护精力','ENERGY')+'　'+Math.floor(energy)+' / 100'
 $('bar').value=energy
 let next=time<25?25:time<55&&plan[round].length===4?55:0
 $('ai').innerText='AI　'+(live.length?tr('待查看 ','Alerts ')+live.length:next?tr('下次扫描 ','Scan in ')+Math.ceil(next-time)+'s':tr('巡检完成','All clear'))
 document.querySelectorAll('.nav button').forEach((b,i)=>{
 let a=live.filter(e=>e.zone===i),r=a.find(e=>e.kind==='R')
 b.className=(i===zone?'active ':'')+(r?'danger':a.length?'signal':'');b.querySelector('span').innerText=r?' '+Math.ceil(r.ttl)+'s':''
 })
 let s=view!=='lens'||peek||mode==='talk'?'':live.filter(e=>e.zone===zone).map(e=>{let xy=project(e.point);return !xy?'':`<button class="tag ${e.kind==='R'?'red':''}" data-k="tag${e.id}" style="${xy};margin-top:-22px">${e.kind==='R'?'◷ '+Math.ceil(e.ttl)+'s　':'◇　'}${name(e)}</button>`}).join('')
 if($('tags').innerHTML!==s&&$('tags').dataset.last!==s){$('tags').innerHTML=s;$('tags').dataset.last=s}
 let xy=project(pos),e=live.find(e=>e.id===id)
 $('bub').innerHTML=view==='lens'&&!peek&&xy&&e?.kind!=='R'&&Math.abs(pos.clone().project(cam).x)<.82&&e&&mode==='play'&&!hold&&e.zone===zone?`<div class="bubble" style="${xy}">…${line(e).slice(0,en?12:4)}…</div>`:''
 $('sight').hidden=view!=='lens'||!!peek;$('sight').style.background=hold?'conic-gradient(#ffd896 '+(hold*144)+'deg,transparent 0)':''
 let assist=(safe<=1&&live.some(e=>e.kind==='R')||live.some(e=>e.id===8))&&calls
 if($('call').dataset.last!==String(assist)){$('call').dataset.last=String(assist);$('call').innerHTML=assist?'<div style="position:absolute;right:22px;top:165px">'+btn('t','T　'+tr('呼叫邻居','Neighbour')+' ×'+calls,'primary')+'</div>':''}
 $('cover').innerHTML=blackout>0||blocked?'<div class="full" style="background:#101819;display:grid;place-items:center">'+(blocked?tr('镜头被遮挡 · 按 2 切换房间','Lens covered · Press 2'):tr('连接中断','Signal lost')+' '+Math.ceil(blackout))+'</div>':''
 let hint=live.some(e=>e.id===54)?advice(events[53])+' '+checked.size+'/5':!live.length&&!next?tr('巡检完成 · 空格进入备忘录','All clear · Space to review'):!local()&&live.length?tr('点击下方标记房间 · 1–5 切换','Select a marked room below · 1–5'):tr('拖动环视　滚轮变焦　A / D 滑轨　长按 F 倾听','Drag to look · Scroll to zoom · A / D rail · Hold F to listen')
 if(view==='rig')hint=tr('A / D 沿轨移动 · 拖动转动云台 · 点击监控返回','A / D slide · Drag to rotate · Lens to return')
 if(map)hint=tr('数字键定位房间 · 点击监控返回','1–5 to relocate · Lens to return')
 if(free)hint='WASD　/　Q E　/　'+tr('鼠标拖动','Drag')
 $('notice').innerHTML=mode==='talk'||guide>=0&&!hold&&!peek&&view==='lens'?'':'<div class="'+(now<until?'voice':'hint')+'">'+(now<until?toast:hold?tr('定向拾音','Listening')+' '+Math.floor(hold*40)+'%':hint)+'</div>'
}
let prev=performance.now(),lastUI=0
function frame(ms){
 requestAnimationFrame(frame)
 let dt=Math.min(.15,(ms-prev)/1000);prev=ms;now+=dt;animate(now,dt);if(dev){energy=100;calls=2;safe=Math.max(1,safe);devInfo()}
 if(mode==='home'||mode==='help'||mode==='end'){
 if(mode==='end')musicTick()
 rig(now,0,Math.PI+.27+.13*Math.sin(now*.61),-.16,'title')
 cam.position.set(-.45,2.58,4.66);cam.lookAt(-.77,1.88,0);cam.fov=54;cam.updateProjectionMatrix();mother(0,0,now,true);draw();return
 }
 if(mode==='memory'){musicTick();draw(true);return}
 if(mode==='alarm'){rig(now,x,yaw,pitch,'lens');mother(zone,round===7?53:40,now);musicTick();draw();return}
 if(!['play','talk'].includes(mode))return
 let sim=guide>=0||dev&&frozen?0:dt*(mode==='talk'?.3:1)*(dev?speed:1),old=time
 if(blackout>0){blackout-=dt;sim=0;if(blackout<=0)checked.add(zone)}
 else time+=sim
 if(old<25&&time>=25)spawn(2)
 if(old<55&&time>=55)spawn(3)
 if(mode==='alarm')return
 for(let e of [...live])if(e.kind==='R'&&(e.ttl-=sim)<=0){
 if(e===reply){reply=null;mode='play';hud()}resolve(e,'miss');msg(tr('错过危险 · 安全 −1','Missed hazard · Shield −1'));if(mode==='end')return
 }
 if(time>=100){settle();return}
 if(mode==='play'){
 let dir=Number(keys.has('d'))-Number(keys.has('a'))
 if(free){
 let f=Number(keys.has('w'))-Number(keys.has('s'))
 fly.x+=dt*3*(dir*Math.cos(yaw)-f*Math.sin(yaw));fly.z-=dt*3*(f*Math.cos(yaw)+dir*Math.sin(yaw))
 fly.y+=dt*2*(Number(keys.has('e'))-Number(keys.has('q')));dir=0
 }
 if(peek&&now>=peek){
 let [a,b,c]=restore;let dy=Math.atan2(Math.sin(a-yaw),Math.cos(a-yaw))
 yaw+=dy*(1-Math.exp(-dt*9));pitch+=(b-pitch)*(1-Math.exp(-dt*9));zoom=c
 if(now>peek+.55){yaw=a;pitch=b;peek=0;restore=null}
 }
 if(peek&&now<peek){
 let u=zone>=3?Math.PI:0;let a=u-side[zone]*.77
 yaw+=Math.atan2(Math.sin(a-yaw),Math.cos(a-yaw))*(1-Math.exp(-dt*9));pitch+=(-.21-pitch)*(1-Math.exp(-dt*9))
 }
 if(guide>=0&&view==='lens')dir=0
 if(dir&&energy>0){goal=Math.min(4,Math.max(0,goal+dir*dt*(x>=2?.31:.48)));energy=Math.max(0,energy-dt*1.55)}
 x+=(goal-x)*(1-Math.exp(-dt*8));let z=Math.round(x)
 if(zone!==z){zone=z;lighting(z,round,lights,closed);if(live.some(e=>e.id===54)&&blackout<=0){checked.add(z);if(checked.size===5)resolve(live.find(e=>e.id===54),'care')}}
 if(!free&&dir){
 let dest=Math.PI*Math.min(1,Math.max(0,(x-2)*1.15))
 yaw+=Math.atan2(Math.sin(dest-yaw),Math.cos(dest-yaw))*(1-Math.exp(-dt*5))
 }
 cam.position.copy(free?fly:rail.getPoint(x/4))
 if(focus&&!drag&&!dir&&focus.zone===zone&&!free)aim(focus)
 cam.rotation.set(pitch,yaw,0,'YXZ')
 cam.fov+=(zoom-cam.fov)*(1-Math.exp(-dt*10));cam.updateProjectionMatrix();rig(now,x,yaw,pitch,free?'free':view);cam.updateMatrixWorld()
 if(focus){
 if(!valid(focus))release()
 else{hold+=dt;if(hold>=2.5){energy=Math.max(0,energy-16);ask(focus)}}
 }
 }
 if(mode==='talk'){
 let phrase=line(reply),n=Math.floor((now-turn)*(en?30:14))
 if($('words').innerText!==phrase.slice(0,n)){sound(167+Math.sin(n)*25,.09,.015);$('words').innerText=phrase.slice(0,n)}
 }
 let lead=local()||live[0],id=lead?.id||0
 let pos=mother(lead?.zone??0,id,now)
 show(live,now);musicTick();draw()
 if(now-lastUI>.055){lastUI=now;updateHUD(pos,id)}
}
lighting(0,0,lights,closed);paint();requestAnimationFrame(frame)
