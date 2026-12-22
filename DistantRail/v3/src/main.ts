import {actor,walking,moveMother,feedback,resetPower,animate,rig,side,gl,cam,lighting,place,mother,draw,corridor,show} from './world'
import {events} from './data'
import {lines,memories} from './story'
const root=document.querySelector('main')!, $=(id:string)=>document.getElementById(id)!
let en=false,mode='home',round=0,time=0,energy=100,safe=6,trust=50,calls=2,zone=0,x=0,zoom=54,sensitivity=1,mute=false,music=false,lights=Array(5).fill(false),closed=Array(5).fill(false),plan=[],live:any[]=[],log=[],lost=[],hold=0,focus=null,reply=null,now=0,toast='',until=0,step=0,answer=0,ending='',blackout=0,checked=new Set(),blocked=false,voice='',nextSound=0,beat=0,ac,master,turn=0
const tr=(a,b)=>en?b:a,rooms=()=>tr(['客厅','厨房','走廊','卧室','浴室'],['Lounge','Kitchen','Hall','Bedroom','Bath']),name=e=>en?e.en:e.zh,line=e=>lines[e.id-1][en?2:1]
const btn=(k,l,c='')=>`<button class="${c}" data-k="${k}">${l}</button>`,lang=()=>btn('lang',en?'简体中文':'ENGLISH'),pad=n=>('0'+n).slice(-2)
let power=Array(5).fill(false),memo=[],view='lens',dev=false,guide=-1,frozen=false,speed=1,free=false,fly=null,selected=11,collapsed=false,peek=0,restore=null
const desk=document.createElement('aside')
document.body.append(desk)
import {Vector3 as V} from 'three'
import {nodes,motor,moving,pan,drive,reset,yaw,pitch,advance,roomAt,marks} from './motion'
let requestedZoom=54,hurry=false,unlimited=true,instant=false,guard=false,practice=false,phase='arrive',index=0,task=null,age=0,preview=false,reaction='',result='',aimAt=null
const keys=new Set(),eye=()=>actor.clone().add(new V(0,1.46,0))
const current=()=>live[0]
const local=()=>task?.zone===zone?task:null
const lens=()=>{view='lens';free=false}
const change=v=>{free=false;view=v}
const cheat=()=>dev&&unlimited
const deskRefresh=()=>{if(dev)renderDesk()}
desk.hidden=true
function renderDesk(){
 desk.hidden=!dev
 if(!dev)return
 desk.className=collapsed?'mini':''
 desk.innerHTML='<div id="grab">⠿　'+tr('开发者模式','DEVELOPER')+'　'+btn('fold',collapsed?'＋':'−')+'</div>'+(collapsed?'':`
 <section><div id="stats"></div><div id="solution"></div>
 <div>${btn('unlimited',tr('无限精力','Energy ∞'),unlimited?'active':'')}${btn('guard',tr('安全保护','Protect'),guard?'active':'')}${btn('instant',tr('快速听','Quick F'),instant?'active':'')}</div>
 <select id="event">${events.map(e=>'<option value="'+e.id+'" '+(e.id===selected?'selected':'')+'>'+pad(e.id)+' · '+name(e)+'</option>').join('')}</select>
 <div>${btn('load',tr('试演','Test'))}${btn('solve',tr('直接处理','Resolve'))}${btn('clear',tr('返回主线','Story'))}</div>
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
 <div>${btn('leave',tr('关闭辅助','Disable'))}${btn('fold',tr('收起','Hide'))}</div></section>`)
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
 let e=task
 $('stats').textContent=tr('信任 ','Trust ')+trust+'　'+tr('安全 ','Safe ')+safe+'　'+time.toFixed(1)+'s'
 $('solution').textContent=mode==='memory'?tr('保留 ','Keep ')+(answer+1):free?tr('拖动环视 · WASD 移动 · Q/E 升降','Drag · WASD · Q/E vertical'):e?'#'+pad(e.id)+' '+rooms()[e.zone]+' · '+tip(e):tip(null)
}
let panelDrag=null
desk.onpointerdown=e=>{if(e.target.id==='grab'){panelDrag=[e.clientX-desk.offsetLeft,e.clientY-desk.offsetTop];desk.setPointerCapture(e.pointerId)}}
desk.onpointermove=e=>{if(panelDrag){desk.style.left=Math.max(0,Math.min(innerWidth-desk.offsetWidth,e.clientX-panelDrag[0]))+'px';desk.style.top=Math.max(0,Math.min(innerHeight-44,e.clientY-panelDrag[1]))+'px'}}
desk.onpointerup=()=>panelDrag=null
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
 for(let e of live){let d=e.zone-zone,v=.05/(1+Math.abs(d)*2),pan=Math.tanh(d)
 if(e.kind==='R'){sound([51,10].includes(e.id)?91:e.id===1?1350:440,.19,v,'triangle',pan);if([2,3,4,27].includes(e.id))for(let j=0;j<12;j++)sound(450+Math.random()*900,.42,v*.083,'sawtooth',pan)}
 else if([39,45,43].includes(e.id))sound(e.id===45?470:190,.09,v,'triangle',pan)}
 beat++
}
function msg(s,d=2.8){toast=s;until=now+d}
function home(){
 root.innerHTML=`<div class="full hero"><header><strong><svg width="37" height="29" viewBox="0 0 37 29" fill="none" stroke="#ffd298" stroke-width="2"><path d="M1 21L17 5L25 13M10 26L25 11L36 22"/><circle cx="23" cy="22" r="4"/></svg> REMEMBER ME</strong><div class="row">${btn("dev",tr("开发者模式","Developer"))}${lang()}</div></header><section class="intro"><div class="over">${tr('今天，妈妈一个人在家','MUM IS HOME ALONE')}</div><h1>${tr('遥望之轨','The Distant<br>Rail')}</h1><div class="subtitle">${tr('THE DISTANT RAIL','遥 望 之 轨')}</div><p>${tr('妈妈患了阿尔茨海默病。今天我得加班。<br>我能透过镜头陪她，直到我回家。','Mum has Alzheimer’s. I’m working late.<br>This camera lets me stay with her until I get home.')}</p><div class="row">${btn('start',tr('开始这一天','Start the day')+' <span>⟶</span>','primary')}${btn('direct',tr('跳过说明','Skip intro'))}</div></section><footer><span><i class="dot"></i>CAM 01　 /　08:00　 ·　${tr('客厅','LOUNGE')}</span><span>01 — 08　 /　${tr('一天的守望','ONE DAY')}</span></footer></div>`
}
function panel(title,body,actions,sub='THE DISTANT RAIL',cls=''){
 root.innerHTML=`<div class="full modal"><article class="${cls}"><small>${sub}</small><h2>${title}</h2>${body}<div>${actions}</div></article></div>`
}
function schedule(){
 let slots=[[11,1,39],[22,43,4],[32,35,6],[34,37,7],[14,24,48],[40,16,52,2],[49,33,51,8],[38,31,53]]
 let used=new Set(slots.flat()),all=events.filter(e=>!used.has(e.id))
 for(let i=0;i<8;i++)for(let j=0;j<slots[i].length;j++){
 let id=slots[i][j]
 if([1,11,39,14,32,34,35,37,40,48,49,52,53].includes(id)||Math.random()<.24)continue
 let options=all.filter(e=>(e.kind===events[id-1].kind||e.kind==='Y'&&[24,16,31,33,38].includes(id))&&!slots[i].some((k,l)=>l!==j&&events[k-1].zone===e.zone&&k!==52)&&!(e.id===8&&i<6)&&!(e.id===54&&i<3))
 if(options.length){let e=options[Math.floor(Math.random()*options.length)];slots[i][j]=e.id;all.splice(all.indexOf(e),1)}
 }
 return slots
}
function newMemory(){if(dev&&mode!=='memory')collapsed=true;guide=-1;lens();rig(now,x,yaw,pitch,'lens');mode='memory';deskRefresh();answer=Math.floor(Math.random()*3);corridor(step,answer);paint()}
function paint(){
 root.className=en?'en':'';document.documentElement.lang=en?'en':'zh'
 if(mode==='home')home()
 if(mode==='pause'||mode==='help')help()
 if(mode==='play')hud()
 if(mode==='intro')intro()
 if(mode==='return')panel(tr('到家了','Home at last'),'<p>'+tr('我关掉手机，站在自家门口。早上出门前，我答应妈，回家就帮她收拾屋子。','I put my phone away at the front door. This morning I promised Mum I’d help her tidy up.')+'</p><p>'+tr('手里的旧钥匙早就开不了这扇门了，我却一直留着它。妈留着那些东西，是不是也有她的理由？','My old key no longer fits this lock, but I still carry it. Maybe Mum has her reasons for keeping things too.')+'</p><p class="warm">'+tr('接下来有六组物品。每组选一件妈妈会舍不得丢掉的。选错一次，少一次机会。','Choose the item Mum would most want to keep in each of six sets. A mistake costs one shield.')+'</p>',btn('walk',tr('推开门','Open the door'),'primary'),'00:00')
 if(mode==='replay')panel(tr('我当时没听完的话','What went unheard'),(lost.length?lost.map(e=>'<p>'+name(e)+'<br>“'+line(e)+'”</p>').join(''):tr('<p>录音里，她慢慢数着四副碗筷。你没有打断她。</p>','<p>She counts out four places. You let her finish.</p>')),btn('resume',tr('继续陪妈妈','Return'),'primary'),'ARCHIVE　 /　20:00')
 if(mode==='alarm'){
 let last=task.id===53
 panel(last?tr('长时间静止','No movement detected'):tr('经理 · 3 条新消息','Manager · 3 messages'),last?tr('<p>母亲正在听老歌。系统建议立即播放高音警示。</p>','<p>Mum is listening to a song. The system recommends a loud alarm.</p>'):'<p>'+line(events[51])+'</p>',last?btn('warn',tr('播放警示','Sound alarm'),'primary')+btn('ignore',tr('关闭警报','Dismiss')):btn('dismiss',tr('关闭消息','Dismiss'),'primary'),last?'AI　/　⚠  08':'WORK　/　18:00','alarm')
 }
 if(mode==='book'){
 let rows=(memo.length?'<p>✎ '+tr('我记下了','Saved')+' · '+memo.map(i=>name(events[i-1])).join(' / ')+'</p>':'')+log.map(e=>`<div class="note"><b>${name(e)}</b>　${({care:tr('已回应','Responded'),quiet:tr('静静陪伴','Stayed with her'),ok:tr('已处理','Resolved'),erase:tr('已纠正','Corrected'),miss:e.kind==='R'?tr('安全 −1','Shield −1'):tr('未处理','Unchecked')})[e.result]}<br>${e.result==='erase'&&round<6?'':'“'+line(e)+'”'}<br><em>↳ ${reflection(e)}</em></div>`).join('')
 panel(tr('这次我看到了什么','Notes from this check'),rows+`<p>${tr('安全防线','Shields')}　${safe}/6　${round>=5?tr('信任','Trust')+' '+trust:''}</p>`,btn('next',round===7?tr('走进记忆回廊','Enter the corridor'):tr('下一轮','Next round'),'primary')+lang(),'ROUND　0'+(round+1)+'　 /　'+pad(8+round*2)+':00','paper')
 }
 if(mode==='memory'){
 let m=memories[step],options=m[en?3:2].split('|')
 root.innerHTML=`<section class="full memory"><small>MEMORY　0${step+1} / 06　 ·　${tr('安全防线','Shields')}　${safe}</small><h2>${m[en?1:0]}</h2>${tr('回想妈妈今天说过的话，选她会想留下的那一件。','This time, keep the one that matters to her.')}<div class="options">${[0,1,2].map(i=>btn('pick'+i,(i+1)+'　'+options[i===answer?2:i<answer?i:i-1])).join('')}</div><div class="hint" id="feedback">${tr('点击物件下方的文字，或按数字键 1–3','Choose a label or press 1–3')}</div></section>`
 }
 if(mode==='end'){
 let [title,body]=ending==='A'?tr(['她把碗藏了起来','屋里收拾得干干净净。她听见对讲机响，把手中的碗藏到了身后。'],['She Hides the Bowl','Everything is in order. At the click of the intercom, she hides the bowl behind her back.']):ending==='B'?tr(['那晚，我请人帮了忙','我拨通了邻居的电话。今晚，让我们一起陪她。一个人也会有照顾不过来的时候。'],['A Neighbour’s Help','I called a neighbour. We’ll stay with her tonight. Nobody can do this alone.']):tr(['留给我的那只碗','我轻轻推开门。妈把第四只碗推到我面前。“坐，汤还热着呢。”'],['A Bowl for Me','I open the door quietly. Mum slides the fourth bowl toward me. “Sit down. The soup’s still warm.”'])
 panel(title,'<p>'+body+'</p><p>'+tr('安全防线','Shields')+' '+safe+'/6　'+tr('信任','Trust')+' '+trust+'</p>',btn('home',tr('回到主页','Home'),'primary')+lang(),'ENDING　/　'+ending)
 }
}
function toggle(){
 dev=!dev;collapsed=false
 if(!dev){frozen=false;speed=1;if(free)lens()}
 if(mode==='home'&&dev){start(false)}
 renderDesk()
 if(mode==='play'||mode==='talk')$('devLabel').textContent=dev?tr('辅助已开','Assist on'):tr('调试','Assist')
}
desk.onclick=e=>{
 const k=e.target.closest('button')?.dataset.k
 if(!k)return
 audio()
 if(k==='leave')return toggle()
 if(k==='fold')collapsed=!collapsed
 if(k==='unlimited')unlimited=!unlimited
 if(k==='instant')instant=!instant
 if(k==='guard')guard=!guard
 if(k==='freeze')frozen=!frozen
 if(k==='speed')speed=speed===1?2:speed===2?4:1
 if(k==='refill'){safe=6;energy=100;calls=2;trust=100}
 if(k==='load'){preview=true;spawn(selected,true);visit(task.zone,true)}
 if(k==='jump'){let n=+$('stage').value;preview=false;practice=false;collapsed=true;if(n<8){round=n;begin(true);visit(task.zone,false)}else{step=n-8;newMemory()}}
 if(k.startsWith('end')){finish(k.at(-1));collapsed=true}
 if(k==='clear'&&preview){preview=false;spawn(plan[round][index],true);visit(task.zone,false)}
 if(k==='solve'&&task&&phase!=='done'&&mode!=='book'&&mode!=='memory'&&mode!=='end'){if(walking())moveMother(task,true);complete('care')}
 if(mode==='play'){
 if(k.startsWith('room')){lens();visit(+k.at(-1)-1,false)}
 if(k.startsWith('test'))action(k.at(-1))
 if(k==='fly'){free=true;view='fly';fly=motor.clone().add(new V(Math.sin(yaw),-.54,Math.cos(yaw)))}
 if(['lens','rig','map'].includes(k))change(k)
 }
 renderDesk()
}
function intro(){
 panel(tr('妈，我今晚要晚点回来','“I’ll be home late, Mum.”'),
 '<p>'+tr('你是她的儿子。今天从早上八点到午夜，你要在工作间隙看八次家里的监控。天花板上的摄像头能沿轨道移动，也能让你和妈妈说话。','You’re her son. You’ll check in eight times between 8 am and midnight. A camera on a ceiling rail lets you move around the flat and talk to Mum.')+'</p><p>'+tr('家里有危险就先处理。要是妈妈做的事让你摸不着头脑，靠近听听她怎么说，再决定要不要打断她。晚上回家时，你会发现她一直想为你留些什么。','Act quickly if something is dangerous. When Mum does something you don’t understand, move closer and listen before deciding whether to interrupt. Tonight you’ll find out what she’s been saving for you.')+'</p><p class="warm">'+tr('第一轮不计时。门口的妈妈已经站了好一会儿，过去看看吧。','Take your time on the first check. Mum hasn’t moved from the doorway. Go and see why.')+'</p>',
 btn('enter',tr('看看妈妈','Check on Mum'),'primary')+lang(),'08:00　 /　01')
}
function help(){
 panel(tr('今天要做什么？','How to check in'),'<p>'+tr('看左侧提示。每次只处理眼前这一件事，处理完点「继续」。红色倒计时结束会少一次安全机会。八轮过后，选出妈妈想留下的六件东西。','Follow the prompt on the left. Deal with one situation at a time and select Continue. A missed red timer costs one shield. After eight checks, keep the six things that matter to Mum.')+'</p><p>'+tr('点房间或按 1–5 沿轨道过去。WASD 沿轨道移动，方向键或拖动鼠标转头，滚轮变焦。按住 F 时要靠近妈妈，保持她在取景框内。','Select a room or press 1–5 to travel. WASD moves along rails. Drag or use the arrow keys to look around. Scroll to zoom. Get close and keep Mum in view while holding F.')+'</p><p>'+tr('E 喊停，L 开灯，C 拉窗帘，P 断电，M 放歌，N 记下提醒。T 可请邻居来帮忙两次。按 F2 随时开关辅助。','E calls out, L lights, C curtains, P power, M music, N notes. T calls a neighbour twice. F2 toggles assistance.')+'</p><label>'+tr('转头速度','Look sensitivity')+' <input id="sens" type="range" min=".3" max="2" step=".1" value="'+sensitivity+'"></label><br>',btn('resume',tr('继续','Resume'),'primary')+lang()+btn('mute',mute?tr('开启声音','Unmute'):tr('静音','Mute'))+btn('quit',tr('回首页','Quit')))
 $('sens').oninput=e=>sensitivity=+e.target.value
}
function start(guided){
 reset();resetPower();lens();requestedZoom=zoom=57;practice=guided;preview=false;music=false;power.fill(false);closed.fill(false);lights.fill(false)
 round=0;safe=6;energy=100;trust=50;calls=2;lost=[];step=0;plan=schedule();begin(true)
 if(guided){mode='intro';paint()}
}
function begin(first=false){
 time=0;index=0;memo=[];log=[];energy=100;resetPower();power.fill(false)
 lighting(0,round,lights,closed)
 spawn(plan[round][0],first)
 if(round===6){mode='replay';paint()}
}
function spawn(id,instantWalk=false){
 mode='play';hurry=false;lens();release();keys.clear();until=0;reply=null;phase='arrive';age=0;checked.clear();result='';reaction=''
 task={...events[id-1],ttl:20};live=[task];moveMother(task,instantWalk)
 show([],now);hud()
 if(!walking())arrived()
 deskRefresh()
}
function arrived(){
 phase='active';age=0;show(live,now)
 if(task.id===52||task.id===53){
 if(task.id===53){visit(0,false);music=true;feedback(0,true,power[0],now,null)}
 mode='alarm';paint()
 }
 sound(task.kind==='R'?768:525,.21)
}
function finish(letter){lens();mode='end';ending=letter;music=true;live=[];show([],now);lighting(0,7,[true],[]);paint()}
function next(){
 if(preview){preview=false;spawn(plan[round][index],true);visit(task.zone);return}
 if(++index<plan[round].length)spawn(plan[round][index])
 else {index--;mode='book';paint()}
}
function reflection(e){
 if(e.result==='miss')return e.kind==='R'?tr('这次没来得及阻止她。','I didn’t get there in time.'):tr('我没来得及听她说完。','I missed what she wanted to say.')
 if(e.result==='erase')return tr('我让她收了起来，没问她为什么。','I told her to put it away without asking why.')
 if(e.id===11)return tr('门垫在她眼里像个坑。她需要我帮她找条能走的路。','The mat looked like a hole to her. She needed another way around.')
 if(e.id===39)return tr('闹钟的铃声比手机提示音更让她放心。','She trusts a familiar bell more than her phone.')
 if(e.id===34)return tr('她还是习惯给一家人摆好碗筷。','She still sets a place for everyone.')
 if(e.id===35)return tr('原来她一直在想办法照顾自己。','Those notes were her way of looking after herself.')
 return e.kind==='R'?tr('危险解除了。','She’s safe now.'):e.result==='quiet'?tr('我陪了她一会儿，没打断她。','I stayed with her without interrupting.'):tr('她慢慢平静下来。','She began to relax.')
}
function complete(how){
 if(phase==='done')return
 mode='play';release();phase='done';result=how;until=0
 const e=task
 if(!preview){
 log.push({...e,result:how})
 if(how==='erase'){trust=Math.max(0,trust-13);lost.push(e)}
 if(['care','quiet'].includes(how))trust=Math.min(100,trust+(e.kind==='G'?6:2))
 if(how==='miss'&&e.kind==='R'&&!(dev&&guard))safe--
 }
 reaction=reflection({...e,result:how})
 if(e.id===1&&how!=='miss')reaction=tr('微波炉停了，火花也熄了。','The microwave has stopped sparking.')
 if(e.id===11&&how==='care')reaction=tr('“哦，旁边能走。那我去热饭了。” 原来妈妈把门垫看成了一个坑。','“Oh, I can go around. I’ll warm up lunch.” The mat looked like a hole to her.')
 if(e.id===39&&how==='quiet')reaction=tr('妈妈又拨了一遍指针。她想听见熟悉的铃声，提醒自己别错过我回家的时间。','Mum checks the hands again. She wants that familiar bell to tell her when I’ll be home.')
 if(e.id===34&&how==='quiet')reaction=tr('她摆好了最后一双筷子。从前我和爸总抢着坐靠窗的位置。','She sets down the last pair of chopsticks. Dad and I used to race for the window seat.')
 if(e.id===52)reaction=tr('我把工作消息关了。厨房里好像有动静。','I put the message aside. There’s a sound from the kitchen.')
 if(e.id===53&&how==='quiet')reaction=tr('我关了警报。妈妈跟着旋律轻轻点头。该回家了。','I dismiss the alarm. Mum nods to the music. Time to go home.')
 if(e.id===49&&how==='care')reaction=tr('“给你留着。回家可别又说不饿。”','“I’ll save it for you. Don’t tell me you’re not hungry again.”')
 if(e.id===14&&how!=='miss')reaction=tr('灯亮了。“原来是你爸那件外套啊。”','The light comes on. “Oh, that’s your dad’s coat.”')
 if(e.id===12&&how!=='miss')reaction=tr('窗帘合上了，地板不再晃眼。妈妈放心地迈开了步子。','The curtains draw shut. Without the glare, Mum can see the floor.')
 if(e.id===8&&how==='ok')reaction=tr('邻居来敲门了，陪妈妈在客厅坐了一会儿。','A neighbour came over to sit with Mum.')
 if(e.id===48&&how==='care')reaction=tr('“好，让我自己待一会儿。”','“Thank you. I’d like a moment to myself.”')
 feedback(e.zone,music,power[e.zone],now,how)
 live=[];if(e.kind!=='G'||how==='erase')show([],now)
 sound(how==='miss'?152:554,.36);hud()
 if(safe<=0)finish('B')
}
function visit(i,near=false){
 until=0
 if(free)lens()
 let goal=near?(i===2?(task.id===19?12:2):5+i):i
 const target=i===task.zone?marks(task)[2].clone().add(new V(0,1.24,0)):place(i,0,1,-1.25)
 if(i===task.zone&&task.id===35)target.x-=.36
 if(i===task.zone&&task.id===39)target.x+=.74
 if(i===task.zone&&task.id===22)target.x+=.38
 if(i===task.zone&&task.id===1)target.x-=.52
 if(i===task.zone&&task.id===14)target.x-=.32
 release();requestedZoom=near?65:61;drive(goal,target)
}
function tip(e){
 if(!e)return ''
 if(e.id===52)return tr('先关掉工作消息。','Dismiss the work message.')
 if(e.id===53)return tr('关掉警报，让她把歌听完。','Dismiss the alarm and let her listen.')
 if(e.id===54)return tr('检查五个房间。','Visit all five rooms.')
 if(e.id===40)return lights[2]?tr('灯已经亮了。按 M 放首老歌。','The light is on. Press M for music.'):tr('按 L 开灯，再按 M 放首老歌。','Press L for light, then M for music.')
 if([1,2,3,15,28,51].includes(e.id))return tr('按 P 切断电源。','Press P to cut power.')
 if([14,19].includes(e.id))return tr('按 L 开灯。','Press L for light.')
 if(e.id===12)return tr('按 C 拉上窗帘。','Press C to close the curtains.')
 if(e.id===41)return tr('按 M 放一首老歌。','Press M to play music.')
 if(e.id===8&&calls)return tr('按 T 请邻居帮忙。','Press T for help.')
 if(e.kind==='R')return tr('按 E 让妈妈先停下来。','Press E to ask Mum to stop.')
 return e.kind==='G'?tr('听完后按 B，别打断她。','Listen, then B to give her space.'):tr('听完后按 A 回应她。','Listen, then A to respond.')
}
function required(e){
 if(e.id===54)return 'check'
 if(e.id===40)return !lights[e.zone]?'l':'m'
 if([1,2,3,15,28,51].includes(e.id))return 'p'
 if([14,19].includes(e.id))return 'l'
 if(e.id===12)return 'c'
 if(e.id===41)return 'm'
 if(e.id===8&&calls)return 't'
 return e.kind==='R'?'e':'f'
}
function hud(){
 mode='play'
 const ks=['e','f','l','c','p','m','n','t'],labels=tr(['喊停','按住听','灯光','窗帘','断电','放歌','记下','求助'],['Stop','Hold','Light','Drapes','Power','Music','Note','Help'])
 root.innerHTML=`<div class="full vig"></div>
 <div class="topbar"><div class="brand"><i class="dot"></i><b id="clock"></b><span id="where"></span></div>
 <div class="switch">${btn('lens',tr('监控','Lens'))}${btn('rig',tr('机身','Rig'))}${btn('map',tr('户型','Plan'))}</div>
 <div class="endbar">${btn('dev','<span id="devLabel">'+(dev?tr('辅助已开','Assist on'):tr('调试','Assist'))+'</span>')}${btn('pause',tr('暂停 / 帮助','Pause / Help'))}</div></div>
 <section id="mission"><small id="chapter"></small><h3 id="subject"></h3><p id="how"></p><div id="go"></div></section>
 <section id="meters"><div id="meterText"></div><progress max="100" id="bar"></progress><div id="safety"></div></section>
 <div id="maplabels">${rooms().map((s,i)=>btn(String(i+1),s)).join('')}</div>
 <div id="pin"></div><div id="reticle">＋</div><div id="notice"></div><div id="choice"></div>
 <div id="railnav">${rooms().map((s,i)=>btn(i+1,'<kbd>'+(i+1)+'</kbd>'+s)).join('')}</div>
 <div id="dock">${ks.map((k,i)=>btn(k,'<kbd>'+k.toUpperCase()+'</kbd>'+labels[i])).join('')}</div>
 <div id="foot"></div>`
}
function range(){
 const p=eye(),dist=p.distanceTo(cam.position),ndc=p.project(cam)
 let inside=ndc.z<1&&ndc.z>0&&Math.abs(ndc.x)<.6&&Math.abs(ndc.y)<.72
 const close=dist<=3.69&&zone===task.zone&&view==='lens'&&!moving()&&!free
 return {dist,ndc,inside,close,ready:inside&&close}
}
function instruction(){
 let r=range(),e=task,i=e.zone,room=rooms()[i],k=required(e)
 if(phase==='done')return [reaction,'nextEvent',preview?tr('返回当前剧情','Back to story'):index===plan[round].length-1?tr('回顾这一轮','Review this check'):tr('继续','Continue')]
 if(view!=='lens')return [view==='map'?tr('点房间名称，沿轨道过去。','Select a room to travel there.'):tr('可用方向键转动镜头。','Use the arrow keys to look around.'),'lens',tr('回到监控','Return to camera')]
 if(moving())return [tr('摄像头正在沿轨道移动。','The camera is moving along the rail.'),'','']
 if(phase==='arrive')return [hurry?tr('正在快进，等妈妈走到'+room+'。','Fast-forwarding until Mum gets there.'):zone===i?tr('等妈妈走过来，或按空格快进。','Wait for Mum or press Space to fast-forward.'):tr('你可以先过去等她。','You can go ahead and wait for her.'),zone===i?(hurry?'':'hurry'):'visit',zone===i?tr('快进这段路','Fast-forward walk'):tr('去'+room,'Go to '+room)]
 if(k==='check'){
 let dest=[0,1,2,3,4].find(n=>!checked.has(n))
 return [tr('断电后，看看各个房间是否安全。','Check every room after the outage.')+' '+checked.size+'/5',dest==null?'check':String(dest+1),dest==null?tr('确认安全','All clear'):tr('去','Go to ')+rooms()[dest]]
 }
 if(zone!==i)return [tr('妈妈在'+room+'。先把摄像头移过去。','Mum is in the '+room.toLowerCase()+'. Move the camera there.'),'visit',tr('去'+room,'Go to '+room)]
 if(k!=='f')return [tip(e),k.toUpperCase()===k?'':k,({e:tr('喊她停下','Call out'),l:tr('打开灯','Turn on light'),p:tr('切断电源','Cut power'),c:tr('拉上窗帘','Close curtains'),m:tr('放一首老歌','Play music'),t:tr('请邻居帮忙','Call neighbour')})[k]]
 if(!r.close||!r.inside)return [!r.close?tr('离妈妈太远了。把摄像头移近，听听她在说什么。','Too far away to hear Mum. Move closer.'):tr('把妈妈放在画面中间，再按住 F。','Centre Mum in the picture, then hold F.'),'near',r.close?tr('对准妈妈','Centre Mum'):tr('靠近妈妈','Move closer')]
 return [tr('按住 F 或下方按钮 2.5 秒。听完再决定怎么回应。','Hold F or the button for 2.5 seconds, then decide how to respond.'),'f',tr('按住倾听','Hold to listen')]
}
const put=(id,s)=>{let el=$(id);if(el&&el.textContent!==s)el.textContent=s}
function updateHUD(){
 if(!$('mission'))return
 let [help,k,title]=instruction(),e=task,r=range(),urgent=e.kind==='R'&&phase==='active'
 let minutes=Math.min(119,Math.floor(index*120/plan[round].length+Math.min(1,age/100)*115/plan[round].length))
 put('clock',pad(8+2*round+Math.floor(minutes/60))+':'+pad(minutes%60))
 put('where',rooms()[zone])
 put('chapter',(preview?tr('事件试演','PREVIEW'):tr('第 '+(round+1)+' 轮 / 8','CHECK '+(round+1)+' / 8')+'　·　'+(index+1)+' / '+plan[round].length)+(urgent?'　'+Math.ceil(e.ttl)+'s':''))
 put('subject',phase==='done'?tr('后来','What happened next'):phase==='arrive'?tr('妈妈要去'+rooms()[e.zone],'Mum is on her way'):name(e))
 put('how',help)
 $('mission').className=urgent?'urgent':''
 $('mission').hidden=mode==='talk'||view==='map'
 let signature=k+title
 if($('go').dataset.key!==signature){$('go').dataset.key=signature;$('go').innerHTML=k?btn(k,title,'primary'):''}
 put('meterText',tr('精力 ','Energy ')+(cheat()?'∞':Math.round(energy))+'　'+(practice?tr('首轮不限时','Untimed'):dev&&frozen?tr('暂停计时','Clock paused'):Math.max(0,Math.ceil(100-time))+'s'))
 $('bar').value=cheat()?100:energy
 put('safety',tr('安全 ','Safety ')+'●'.repeat(safe)+'○'.repeat(6-safe)+(round>=5?'　'+tr('信任 ','Trust ')+trust:'')+(music?'　♫':''))
 $('maplabels').hidden=view!=='map'
 document.querySelectorAll('#maplabels button').forEach((b,i)=>{let unit=Math.min(innerHeight,innerWidth)/21.6;b.style.left=innerWidth/2+[-4,4,0,-4,4][i]*unit+'px';b.style.top=innerHeight/2+[-5,-5,0,5,5][i]*unit+'px'})
 root.querySelectorAll('#railnav button').forEach((b,i)=>{b.classList.toggle('active',zone===i);b.classList.toggle('destination',e.zone===i&&phase!=='done')})
 root.querySelectorAll('.switch button').forEach(b=>b.classList.toggle('active',b.dataset.k===view))
 root.querySelectorAll('#dock button').forEach(b=>{b.classList.toggle('active',!!({l:lights[zone],m:music,p:power[zone],c:closed[zone],n:memo.includes(e.id)})[b.dataset.k]);b.classList.toggle('needed',k===b.dataset.k)})
 let pin=$('pin'),p=r.ndc
 pin.hidden=view!=='lens'||!r.inside||mode==='talk'||phase==='done'
 if(!pin.hidden){
 pin.style.left=(p.x+1)*50+'%';pin.style.top=Math.max(16,50-p.y*50-13)+'%'
 put('pin',holding?Math.round(hold/2.5*100)+'%':tr('妈妈','Mum')+'　'+r.dist.toFixed(1)+' m')
 pin.className=r.ready?'ready':''
 }
 $('reticle').hidden=view!=='lens'||mode==='talk'
 $('reticle').style.setProperty('--f',(hold*144)+'deg')
 put('foot',free?tr('WASD 自由移动 · Q/E 升降','WASD fly · Q/E vertical'):tr('1–5 去房间　·　WASD 沿轨移动　·　拖动或方向键转头　·　滚轮变焦','1–5 rooms  ·  WASD rail  ·  Drag or arrows to turn  ·  Scroll to zoom'))
 let note=now<until?toast:holding?tr('正在听妈妈说话…','Listening…'):''
 $('notice').hidden=!note||mode==='talk'
 put('notice',note)
}
function ask(){
 mode='talk';turn=now;release();let e=task
 let a=en?e.replyEn:e.reply
 $('choice').innerHTML=`<article class="choice"><small>${tr('妈妈说','MUM')}</small><p id="words"></p>${btn('gentle','A　“'+a+'”','wide primary')}${btn('quiet','B　'+tr('先不打断她，陪她一会儿。','Stay with her without interrupting.'),'wide')}</article>`
}
let holding=false,drag=null
function release(){holding=false;hold=0}
function spend(n){
 if(cheat())return true
 if(energy<n){msg(tr('精力不够了。按 T 请邻居帮忙，或等一会儿恢复。','Low energy. Call a neighbour with T or rest.'));return false}
 energy-=n;return true
}
function action(k){
 if(k==='dev'||k==='f2'){toggle();return}
 if(k==='lang'){en=!en;paint();deskRefresh();return}
 if(k==='home'||k==='quit'){mode='home';music=false;show([],now);lighting(0,0,[],[]);live=[];task=null;dev=false;frozen=false;speed=1;renderDesk();paint();return}
 if(k==='mute'){mute=!mute;if(master)master.gain.value=mute?0:.65;paint();return}
 if(k==='start'||k==='direct'){start(k==='start');return}
 if(k==='enter'&&mode==='intro'||k==='resume'){hud();return}
 if(mode==='pause'&&k==='escape'){hud();return}
 if(mode==='alarm'){
 if(['warn','dismiss','ignore'].includes(k))complete(k==='warn'?'erase':k==='ignore'?'quiet':'ok')
 return
 }
 if(mode==='book'&&k==='next'){practice=false;if(round===7){mode='return';paint()}else{round++;begin()}return}
 if(mode==='return'&&k==='walk'){newMemory();return}
 if(mode==='memory'){
 let i=k.startsWith('pick')?+k.slice(-1):+k-1;if(![0,1,2].includes(i))return
 if(i===answer){sound(659,.7);if(++step===6)finish(trust>=60?'C':'A');else newMemory()}
 else{if(!(dev&&guard))safe--;sound(139);if(!safe)finish('B');else{paint();$('feedback').innerText=tr('再想想，哪件东西和家人有关？','Which one reminds her of family?')}}
 return
 }
 if(mode==='talk'){
 if(k==='escape'){hud();return}
 if(!['a','b','gentle','quiet'].includes(k))return
 let quiet=k==='b'||k==='quiet'
 if(quiet&&task.kind!=='G'){hud();msg(tr('妈妈还在等你回答。再听一次，试试跟她说句话。','Mum is waiting for an answer. Listen again and try talking to her.'),4);return}
 if(!quiet)click()
 if(required(task)!=='f'){hud();msg(tip(task));return}
 complete(quiet?'quiet':'care');return
 }
 if(mode!=='play')return
 if(k==='pause'||k==='escape'){release();mode='pause';paint();return}
 if(['map','lens','rig'].includes(k)){release();change(k);return}
 if(/^[1-5]$/.test(k)){if(view==='map')lens();visit(+k-1);return}
 if(k==='hurry'||k==='space'&&phase==='arrive'){hurry=true;return}
 if(k==='visit'||k==='near'){lens();visit(task.zone,k==='near');return}
 if(k==='nextEvent'||k==='space'){
 if(phase==='done')next()
 else msg(tr('先看看左侧的提示，把眼前的事处理完。','Follow the prompt on the left before continuing.'))
 return
 }
 if(!['e','f','l','c','p','m','n','t','check'].includes(k)||free)return
 let e=task,here=zone===e.zone&&phase==='active'&&!moving(),need=required(e)
 if(k==='check'&&checked.size===5&&e.id===54){complete('care');return}
 if(k==='t'){
 if(phase!=='active'||calls<=0&&!cheat()){msg(tr('现在无法联系邻居。','No neighbour available.'));return}
 if(!cheat())calls--
 complete('ok');reaction=tr('邻居接了电话，答应过来陪妈妈一会儿。','Our neighbour is coming over to stay with Mum.');return
 }
 if(k==='e'||k==='f'||k==='n'){
 if(!here){msg(phase==='done'?reaction:tr('等摄像头和妈妈都到了再试。','Wait until you and Mum are in the same room.'));return}
 }
 if(k==='f'){
 if(e.kind==='R'||e.id===41||e.id===54){msg(tip(e));return}
 if(!range().ready){msg(instruction()[0]);return}
 holding=true;hold=0;until=0;return
 }
 if(k==='e'){
 if(!spend(10))return
 click()
 if(e.kind==='G'){complete('erase');return}
 if(need==='e')complete('ok')
 else msg(need==='f'?tr('妈妈没有听懂。先听听她怎么说。','Mum looks puzzled. Listen first.'):tip(e))
 return
 }
 if(k==='c'&&!side[zone]){msg(tr('走廊没有窗户。','There are no windows in the hall.'));return}
 if(!spend(4))return
 if(k==='l'){if(e.id===19&&here)lights[4]=true;lights[zone]=here&&need==='l'||!lights[zone];power[zone]=false}
 if(k==='c'){closed[zone]=here&&need==='c'||!closed[zone];sound(163,1.28,.025,'triangle')}
 if(k==='p'){power[zone]=true;lights[zone]=false;music=false}
 if(k==='m'){music=here&&need==='m'||!music}
 if(k==='n'&&!memo.includes(e.id))memo.push(e.id)
 lighting(0,round,lights,closed);feedback(zone,music,power[zone],now,null);sound(420)
 if(here&&k===need&&(e.id!==40||music&&lights[zone])){complete(e.kind==='R'?'ok':'care');return}
 msg(({l:lights[zone]?tr('灯亮了','Lights on'):tr('灯关了','Lights off'),c:closed[zone]?tr('正在合上窗帘','Closing curtains'):tr('正在拉开窗帘','Opening curtains'),p:tr('已断电','Power off'),m:music?tr('正在播放老歌','Music on'):tr('音乐暂停','Music paused'),n:tr('已写进备忘录','Added to notes')})[k])
}
window.onkeydown=e=>{
 let k=e.key.toLowerCase()
 if(e.target.closest?.('input,select')&&k!=='f2'&&['arrowleft','arrowright','arrowup','arrowdown','enter',' '].includes(k))return
 if(k===' ')k='space'
 if(['space','f2','arrowup','arrowdown','arrowleft','arrowright'].includes(k))e.preventDefault()
 if(e.repeat)return
 audio();keys.add(k)
 if(k==='enter')k=({home:'start',book:'next',replay:'resume',play:'nextEvent'})[mode]||k
 action(k)
}
window.onkeyup=e=>{keys.delete(e.key.toLowerCase());if(e.key.toLowerCase()==='f')release()}
window.onblur=()=>{keys.clear();release();drag=null;if(mode==='play')action('pause')}
root.onpointerdown=e=>{audio();if(e.target.closest('[data-k=f]'))action('f')}
root.onclick=e=>{let k=e.target.closest('button')?.dataset.k;if(k&&k!=='f')action(k)}
gl.domElement.onpointerdown=e=>{if(mode==='play')drag=[e.clientX,e.clientY]}
window.addEventListener('pointermove',e=>{
 if(!drag||mode!=='play')return
 pan((drag[0]-e.clientX)*.0037*sensitivity,(drag[1]-e.clientY)*.0037*sensitivity);drag=[e.clientX,e.clientY]
})
window.addEventListener('pointerup',()=>{drag=null;if(!keys.has('f'))release()})
window.onwheel=e=>{if(mode==='play'&&!desk.contains(e.target))requestedZoom=Math.max(26,Math.min(74,requestedZoom+e.deltaY*.043))}
const axis=(a,b)=>Number(keys.has(a))-Number(keys.has(b))
let last=performance.now(),paintAt=0
function frame(ms){
 requestAnimationFrame(frame)
 let dt=Math.min(.15,(ms-last)*.001);last=ms;now+=dt
 if(dev)devInfo()
 if(mode==='home'||mode==='end'){
 animate(now,dt);rig(now,0,Math.PI+.27+.13*Math.sin(now*.61),-.16,'title')
 cam.position.set(-.45,2.58,4.66);cam.lookAt(-.77,1.88,0);cam.fov=54;cam.updateProjectionMatrix();mother(0,now,dt,true);draw();return
 }
 if(mode==='memory'){musicTick();draw(true);return}
 if(!['talk','play','alarm'].includes(mode))return
 if(mode==='play'||mode==='alarm'&&moving()){
 pan(axis('arrowleft','arrowright')*dt*1.25*sensitivity,axis('arrowup','arrowdown')*dt*.95*sensitivity)
 let right=axis('d','a'),fwd=axis('w','s')
 if(free){fly.x+=dt*3*(right*Math.cos(yaw)-fwd*Math.sin(yaw));fly.z-=dt*3*(fwd*Math.cos(yaw)+right*Math.sin(yaw));fly.y+=dt*2*axis('e','q')}
 else advance(dt,right,fwd)
 }
 zone=roomAt(motor)
 cam.position.copy(free?fly:motor);cam.rotation.set(pitch,yaw,0,'YXZ')
 zoom+=(requestedZoom-zoom)*(1-Math.exp(-dt*9));cam.fov=zoom;cam.updateProjectionMatrix()
 rig(now,0,yaw,pitch,view);cam.updateMatrixWorld()
 let passing=roomAt(actor)!==zone&&view==='lens'&&!free
 mother(phase==='active'?task.id:0,now,dt,false,(dev?speed:1)*(hurry?5:passing?3:1))
 if(!walking()&&phase==='arrive')arrived()
 if(phase==='active')show(live,now)
 animate(now,dt);musicTick();draw()
 if(mode==='alarm')return
 if(mode==='talk'){
 let phrase=line(task),n=Math.max(1,Math.floor((now-turn)*(en?33:15)))
 if($('words').textContent!==phrase.slice(0,n)){sound(161+Math.sin(n)*26,.085,.013);put('words',phrase.slice(0,n))}
 }
 if(phase==='active'){
 if(!practice&&!(dev&&frozen))age+=dt
 if(task.id===54&&!moving())checked.add(zone)
 let sim=practice||preview||dev&&frozen?0:dt*(dev?speed:1)*(mode==='talk'?.3:1)
 time+=sim;task.ttl-=sim
 if(energy<16)energy=Math.min(16,energy+dt*2)
 if(task.kind==='R'&&task.ttl<=0)complete('miss')
 if(time>=100&&mode!=='end'){
 if(phase==='active')complete('miss')
 while(index+1<plan[round].length&&mode!=='end'){task=events[plan[round][++index]-1];phase='active';complete('miss')}
 if(mode!=='end'){mode='book';paint()}return
 }
 }
 if(holding&&mode==='play'){
 if(!range().ready){release();msg(tr('声音太远了。靠近妈妈，让她留在画面里。','Signal lost. Move closer and keep Mum in view.'))}
 else if((hold+=dt)>=((dev&&instant)?.12:2.5)){if(spend(16))ask();else release()}
 }
 if(now-paintAt>.05){paintAt=now;updateHUD()}
}
lighting(0,0,lights,closed);paint();requestAnimationFrame(frame)
