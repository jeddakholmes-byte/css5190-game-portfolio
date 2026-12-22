import {loaded} from './models'
import {Vector3 as V} from 'three'
import {cam,gl,rig,place,lighting,animate,draw,corridor,reunion,photoHit,setDay,target,tickObjects,handwriting,updateDay} from './world'
import {events,schedule} from './data'
import {days,work,memories,prompts,handoff,familyLine,familyEN,sonLine} from './story'
import {motor,nodes,stations,roomAt,advance,moving,pan,drive,yaw,pitch,reset} from './motion'
const $=id=>document.getElementById(id),root=document.querySelector('main'),canvas=gl.domElement
let en=false,mode='home',view='lens',drawer='',day=0,zone=0,plan=[],refs=[],photos=[],messages=[],record=[],ids=[],saved=null
let readFamily=false,workOk=false
let safe=6,trust=0,jobs=0,seconds=0,elapsed=0,job=0,deadline=0,mailAt=0,late=false,deferred=false,muted=false
let workLate=false,step=0,answer=0,ending='',dev=false,fold=false,freeze=false,guard=false,used=false,selected=0,toastEnd=0,zoom=57,fov=57,sens=1,now=0,tries=0,pending=null,releaseMode=false,failed=false
const keys=new Set(),tr=(z,e)=>en?e:z,name=e=>en?e.en:e.zh,rooms=()=>tr(['客厅','厨房','走廊','卧室','浴室','书房','缝纫间'],['Lounge','Kitchen','Hall','Bedroom','Bath','Study','Sewing'])
const pad=n=>String(n).padStart(2,'0'),time=s=>pad(Math.floor(Math.max(Math.ceil(s),0)/60))+':'+pad(Math.max(0,Math.ceil(s)%60)),btn=(k,l,c='')=>'<button data-k="'+k+'" class="'+c+'">'+l+'</button>',lang=()=>btn('lang',tr('EN','中文'))
const localLights=Array(7).fill(false),drapes=Array(7).fill(false),periods=[1,1,2,3,2,4,5,3]
const keyName='rail-photo-36.v1',done=()=>day===0?refs.filter(Boolean).length:photos.length,total=()=>day===0?7:ids.length,ready=()=>done()===total()
const pick=(n)=>events[n-1],locked=()=>document.pointerLockElement===canvas
const icon=key=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">'+({
 phone:'<rect x="5" y="2" width="14" height="20" rx="3"/><path d="M10 18h4"/>',
 cam:'<path d="M2 6h5l2-3h6l2 3h5v14H2z"/><circle cx="12" cy="13" r="4"/>',
 album:'<rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8" cy="8" r="1"/><path d="m4 17 5-5 3 3 5-6 4 5"/>',
 rail:'<path d="M2 19 16 5l5 5M3 12l8-8M9 19l6-6"/><circle cx="18" cy="18" r="3"/>',
 pause:'<path d="M9 5v14m6-14v14"/>'
})[key]+'</svg>'
try{const s=JSON.parse(localStorage.getItem(keyName)||'null');if(s?.plan?.length===8&&s.plan.flat().length===28&&s.plan.flat().every(i=>!!pick(i))&&s.refs?.length===7&&s.refs.every(r=>/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(r))&&s.day>0&&s.day<=8)saved=s}catch{}
function checkpoint(){
 if(used||dev||safe<=0)return
 saved={plan,refs,day:day+1,safe,trust,jobs,record}
 try{localStorage.setItem(keyName,JSON.stringify(saved))}catch{}
}
let ac
function tone(hz=635,len=.105,vol=.038,shape='sine'){
 if(!ac||muted)return
 const osc=ac.createOscillator(),gain=ac.createGain(),t=ac.currentTime
 osc.type=shape;osc.frequency.value=hz;gain.gain.setValueAtTime(.0001,t);gain.gain.exponentialRampToValueAtTime(vol,t+.008);gain.gain.exponentialRampToValueAtTime(.0001,t+len);osc.connect(gain).connect(ac.destination);osc.start();osc.stop(t+len)
}
function sound(){if(!ac)ac=new AudioContext();if(ac.state==='suspended')ac.resume()}
function notify(text,s=2.5){if(!$('toast'))return;$('toast').textContent=text;toastEnd=now+s;$('toast').hidden=false}
function cursor(){if(locked())document.exitPointerLock()}
function canAim(){return mode==='play'&&!drawer&&view!=='map'&&!releaseMode}
function capture(){if(!canAim()||locked())return;try{const q=canvas.requestPointerLock();if(q)q.catch(()=>failed=true)}catch{failed=true}}
document.onpointerlockchange=()=>{if(locked()){failed=false;if(!canAim())cursor()}}
document.onpointerlockerror=()=>failed=true
function panel(title,body,buttons,sub='',cls=''){
 cursor();keys.clear()
 root.innerHTML='<div class="shade '+cls+'"><article><small>'+sub+'</small><h2>'+title+'</h2>'+body+'<footer>'+buttons+'</footer></article></div>'
}
function home(){
 mode='home';updateDay(0);cursor();keys.clear();drawer='';dev=false;lab();setDay([]);reunion(false);lighting(0,0,[false,false,true,false,false,true,true],[])
 root.innerHTML=`<section class="home"><header><b>${icon('rail')} REMEMBER ME　 /　V3.6</b><span>${btn('dev',tr('开发者','Developer'))}${lang()}</span></header>
 <div class="intro"><small>01 — 08　　${tr('八天的家庭相册','EIGHT DAYS AT HOME')}</small>
 <h1>${tr('遥望之轨','The Distant<br>Rail')}</h1><i>${tr('THE DISTANT RAIL','遥 望 之 轨')}</i>
 <p>${tr('妈妈确诊阿尔茨海默病后，我和姐姐轮流照应她。<br>我在做一本老街相册。翻到裁缝铺那一页，<br>我认出了妈妈的缝纫机。','Mum has been forgetting things lately.<br>On Monday I photographed every room.<br>On Tuesday something was different.')}</p>
 <footer>${btn('start',tr('开始第一天　 →','Start day one　 →'),'gold')}${saved?btn('continue',saved.day===8?tr('继续回廊','Resume memories'):tr('继续第 '+(saved.day+1)+' 天','Resume day '+(saved.day+1))):''}</footer></div>
 <div class="edition">CAM 01　 /　${tr('客厅','LOUNGE')}　　　　　　　　　　　${tr('观察　·　拍照　·　联系家人','LOOK　·　PHOTOGRAPH　·　STAY IN TOUCH')}</div></section>`
}
function start(resume=false){
 reset();keys.clear();releaseMode=false;used=dev;freeze=guard=false;view='lens';drawer='';step=0
 let c=resume?saved:null
 day=c?.day||0;trust=c?.trust||0;jobs=c?.jobs||0;safe=c?.safe||6;refs=c?[...c.refs]:Array(7).fill(null);record=c?[...c.record]:[];plan=c?.plan||schedule()
 if(day===8)memory();else begin()
}
function begin(){
 mode='play';drawer='';view='lens';ids=plan[day];updateDay(day);seconds=[0,225,210,205,195,190,185,180][day];elapsed=job=tries=0;mailAt=day?9+Math.random()*13:12;workLate=late=deferred=false
 readFamily=workOk=false;photos=[];messages=[];pending=null;reunion(false);setDay(ids);localLights.splice(0,7,false,false,true,false,false,true,true);drapes.fill(false);lighting(0,periods[day],localLights,drapes)
 reset();pan(-yaw,-.354-pitch);zone=0;zoom=fov=62;keys.clear();hud()
}
function move(i){
 view='lens'
 if(i===zone&&!moving()&&(i===3||i===4)&&motor.distanceTo(nodes[stations[i]])<.07){
 if(i===3){drive(27,new V(2.38,2.18,15.26));zoom=50}
 else{drive(44,new V(4.67,2.36,11.45));zoom=60}
 return
 }
 zoom= i===2?73:i>=5?69:62
 drive(stations[i],place(i,0,1.21,i===2?-2.81:-1.16))
}
function hud(){
 root.innerHTML=`<div class="vignette"></div><header class="strip"><section><em>●　LIVE</em><b id="room"></b><label id="date"></label></section>
 <section class="views">${btn('lens',tr('监控','Feed'))}${btn('map',tr('户型 G','Plan G'))}</section>
 <section>${btn('album',icon('album')+tr('相册 Q','Album Q'))}${btn('mobile',icon('phone')+'<span id="inbox"></span>','phoneBtn')}${btn('pause',icon('pause'))}</section></header>
 <div id="status"><small>${tr('第 ','DAY ')+pad(day+1)+' / 08　 '+days[day][+en]}</small><b id="goal"></b><p id="hint"></p><div id="progress"></div><span id="clock"></span></div>
 <div id="map">${rooms().map((r,i)=>btn('room'+i,r)).join('')}</div>
 <div id="finder"><div></div><span>+</span></div><div id="flash"></div>
 <div id="toast" hidden></div><div id="reading" hidden></div><div id="nav">${rooms().map((r,i)=>btn('room'+i,'<kbd>'+(i+1)+'</kbd> '+r)).join('')}</div>
 <footer id="foot"><span id="controls"></span>${btn('shoot',icon('cam')+tr('拍照','Photo'))}${btn('finish',tr('结束今天 →','Finish day →'),'gold')}</footer>
 <div id="tray"></div>`
 sync();lab()
}
function put(id,str){let el=$(id);if(el&&el.textContent!==str)el.textContent=str}
function sync(){
 if(mode!=='play'||!$('room'))return
 const busy=moving(),left=Math.max(0,total()-done())
 put('room','CAM '+pad(zone+1)+'　'+rooms()[zone]);put('date',day?time(seconds):tr('不限时','Untimed'))
 put('goal',ready()?tr('今天的照片拍齐了','All photos taken'):day?tr('找出 '+left+' 处变化','Find '+left+' more changes'):tr('给七个房间拍照','Photograph all 7 rooms'))
 put('hint',view==='map'?tr('点房间名，沿轨道过去。','Select a room.'):busy?tr('沿轨道移动中…','Travelling…'):ready()?(job<4?tr('照片拍齐了。按回车处理工作消息，回复后再结束今天。','Press Enter to finish work messages.'):tr('今天的事都办好了。按回车进入日结。','Press Enter to finish.')):day?tr('找挪动或多出的物件，左键拍照。Q 对照原图。日期和字条每天更新，不算异常。','Frame the change and click. Q opens day-one photos.'):refs[zone]?tr('已留底。按 '+(refs.findIndex(r=>!r)+1)+' 去下一个房间。','Saved. Press '+(refs.findIndex(r=>!r)+1)+' for the next room.'):tr('今天家里一切正常。左键拍照，滚轮拉近可以读纸条。','Everything is normal. Look around with the mouse. Click to save this room.'))
 put('progress','● '.repeat(done())+'○ '.repeat(left)+'　'+done()+' / '+total())
 put('clock',day?tr('安全 ','Safety ')+safe+'/6':'')
 let waiting=job===1||job===3
 put('inbox',waiting?tr('周经理 ','Manager ')+(late?tr('已超时','Late'):time(deadline)):pending?tr('待发照片 P','Draft P'):!readFamily?tr('妈妈 · 1　P','Mum · 1　P'):tr('手机 P','Phone P'))
 $('inbox').parentElement.classList.toggle('unread',waiting)
 root.querySelector('[data-k="finish"]').hidden=!ready();root.querySelector('[data-k="shoot"]').hidden=view!=='lens';$('finder').hidden=view!=='lens'||!!drawer
 $('map').hidden=view!=='map'
 $('toast').hidden=now>toastEnd
 put('controls',drawer==='send'?tr('1 / 2 选回复　·　可切换会话，照片会保留　·　P 收起','1 / 2 reply · Draft saved · P close'):drawer==='mum'||drawer==='phone'?tr('P 收起手机　·　向上滚动查看之前的对话','P close · Scroll up for history'):locked()?tr('左键 拍照　·　滚轮 变焦　·　WASD 沿轨　·　P 手机　·　Tab 释放鼠标','Click photo · Scroll zoom · WASD rail · P phone · Tab cursor'):tr('Tab 接管镜头　·　空格 拍照　·　P 手机　·　F2 调试','Tab mouse look · Space photo · P phone · F2 assist'))
 root.querySelectorAll('#nav button').forEach((b,i)=>{b.classList.toggle('on',zone===i);b.classList.toggle('taken',!day&&!!refs[i])})
 root.querySelectorAll('.views button').forEach(b=>b.classList.toggle('on',b.dataset.k===view))
 if(view==='map')root.querySelectorAll('#map button').forEach((b,i)=>{let unit=Math.min(innerHeight/21.6,innerWidth/30.6);b.style.left=innerWidth/2+[-4,4,0,-4,4,-10.8,10.8][i]*unit+'px';b.style.top=innerHeight/2+[-5,-5,0,5,5,0,0][i]*unit+'px'})
 let note=view==='lens'&&!drawer&&fov<34&&!moving()?handwriting():''
 $('reading').hidden=!note;put('reading',note)
 put('workDot',waiting?'1':'')
 if(drawer==='phone')put('deadline',waiting?(late?tr('回复已迟到','Late reply'):tr('剩余 ','Reply in ')+time(deadline)):'')
}
function snapshot(){
 draw()
 const c=document.createElement('canvas');c.width=608;c.height=Math.round(c.width/cam.aspect)
 c.getContext('2d').drawImage(canvas,0,0,c.width,c.height)
 return c.toDataURL('image/jpeg',.84)
}
function shoot(){
 if(mode!=='play'||drawer)return
 if(view!=='lens'||moving()){notify(tr('等镜头停稳，在监控视角拍照。','Stop the camera and use the feed.'));return}
 if(ready()){finishDay();return}
 if(pending){open('send');return}
 if(!day&&refs[zone]){notify(tr('这里拍过了，按数字键换个房间。','Already saved. Pick another room.'));return}
 const id=day?photoHit():0
 tone(126,.066,.072,'triangle');setTimeout(()=>tone(477,.073,.029),68)
 $('flash').animate([{opacity:.56},{opacity:0}],{duration:205})
 if(!day){refs[zone]=snapshot();notify(rooms()[zone]+tr(' · 已存入相册',' · Added to album'));sync();return}
 if(!id){tries++;if(!guard)seconds=Math.max(0,seconds-3);notify(tr('框内没拍到变化。把物件放在中央再试。','No change in the frame. Centre the object.')+(guard?'':'  −3s'));return}
 if(photos.some(p=>p.id===id)){notify(tr('这张已经发给妈妈了。','Already sent to Mum.'));return}
 pending={id,src:snapshot()};open('send')
}
function send(care){
 if(!pending)return
 const photo={...pending,care};photos.push(photo);pending=null
 if(care)trust++
 open('mum');tone(655);lab()
}
function open(which){
 if(which==='mum'||which==='send'){readFamily=true;which=pending?'send':'mum'}
 drawer=which;keys.clear()
 if(drawer)cursor()
 tray();sync()
 if(!drawer)capture()
}
function promptFor(e){
 if(en)return e.risk?'Mum, keep clear. I’ll get help.':'I noticed this, Mum. Tell me about it.'
 return prompts[e.id-1]
}
function shortFor(e){
 if(e.risk)return tr('别碰，我让姐处理。以后别再弄了。','Leave it for my sister. Don’t do it again.')
 return tr('妈，照原来的样子放好吧。','Mum, put it back the way it was.')
}
function conversation(photo){
 const e=pick(photo.id)
 return [[true,photo.care?promptFor(e):shortFor(e)],[false,photo.care?(en?e.replyEn:e.reply):tr('好，知道了。','All right.')]]
}
function tray(){
 if(!$('tray'))return
 const box=$('tray')
 if(!drawer){box.innerHTML='';return}
 if(drawer==='album'){
 box.innerHTML='<section class="album"><header><b>'+tr('第一天的家','Day one')+'</b>'+btn('close','×')+'</header><div class="grid">'+rooms().map((r,i)=>btn('ref'+i,(refs[i]?'<img src="'+refs[i]+'">':'<i>—</i>')+'<span>'+r+'</span>')).join('')+'</div></section>';return
 }
 if(drawer.startsWith('ref')){
 let z=+drawer.at(-1)
 box.innerHTML='<section class="album single"><header>'+btn('album','‹　'+tr('相册','Album'))+'<b>'+rooms()[z]+'　/　01</b>'+btn('close','×')+'</header><img src="'+refs[z]+'">'+btn('room'+z,tr('前往房间','Go to room'),'gold')+'</section>';return
 }
 const boss=drawer==='phone',draft=drawer==='send',waiting=job===1||job===3
 const daylabel=(n)=>tr('12 月 '+(7+n)+' 日　'+['周一','周二','周三','周四','周五','周六','周日','周一'][n],'Dec '+(7+n))
 const escapeText=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
 const bubble=(me,text)=>'<div class="bubble '+(me?'mine':'theirs')+'">'+escapeText(text)+'</div>'
 const greeting=d=>bubble(false,(en?familyEN:familyLine)[d])+(en?'':bubble(true,sonLine[d]))+(d===0&&day>0?bubble(true,tr('妈，七个屋都拍好了，给您发过来了。','I sent you all seven photos.')):'')
 const past=record.filter(r=>r.day<day&&r.day>=0).map(r=>{
  let body=boss?(r.thread||[]).map(([me,t])=>bubble(me,t)).join(''):greeting(r.day)+(r.dialog||[]).map(([me,t])=>bubble(me,t)).join('')
  return body?'<small>'+daylabel(r.day)+'</small>'+body:''
 }).join('')
 let feed=past+'<small>'+daylabel(day)+'</small>',foot=''
 const choice=(k,n,t)=>btn(k,'<kbd>'+n+'</kbd><span>'+t+'</span>','choice')
 if(boss){
  feed+=messages.map(([me,t])=>bubble(me,t)).join('')
  if(!messages.length)feed+='<p>'+tr('今天还没有工作消息。','No new messages today.')+'</p>'
  if(waiting){
   let opts=job===1?[2,4]:day%2?[10,8]:[8,10]
   foot='<small id="deadline"></small>'+opts.map((i,j)=>choice('reply'+i,j+1,work[day][i+Number(en)])).join('')
  }else if(ready()&&job===2)foot=btn('follow',tr('继续核对项目细节 →','Follow up →'),'return')
  else foot='<p>'+[tr('有新消息时，右上角会提醒你。','Watch for a notification.'),'',tr('已回复，稍后还有一条消息。','Sent. Awaiting follow-up.'),'',tr('今天的工作已处理。','Work complete.')][job]+'</p>'
 }else{
  feed+=greeting(day)
  if(day===0&&ready())feed+=bubble(true,tr('妈，七个屋都拍好了，你看看。','I took all seven, Mum.'))+bubble(false,tr('看见啦。明天你要是看见家里哪儿有变化，拍下来发我，咱俩一起看看。','Got them. Send a picture if anything changes.'))
  for(let photo of photos){
   if(photo.src)feed+='<figure class="photoMsg"><img src="'+photo.src+'"><figcaption>'+rooms()[pick(photo.id).zone]+' · '+name(pick(photo.id))+'</figcaption></figure>'
   for(let [me,t] of conversation(photo))feed+=bubble(me,t)
  }
  if(draft){
   const e=pick(pending.id)
   feed+='<figure class="photoMsg draft"><img src="'+pending.src+'"><figcaption>'+rooms()[e.zone]+' · '+name(e)+'</figcaption></figure>'
   foot='<div class="draftbar"><span>'+tr('附图回复妈妈','Attach a message')+'</span>'+btn('discard',tr('重拍','Retake'))+'</div>'+choice('care',1,promptFor(e))+choice('correct',2,shortFor(e))
  }else foot=btn('close',ready()?tr('收起手机','Put away'):tr('继续看家里  →','Back to camera →'),'return')
 }
 let close=btn('close','×','closeChat')
 let headline=tr(boss?'周经理':'妈妈',boss?'Manager Zhou':'Mum')
 let desc=boss?tr('老街相册　·　项目组','Old streets · Project'):tr('家庭消息','Family')
 const nav='<div class="tabs">'+btn('mum',tr('妈妈','Mum')+'<b id="familyDot">'+(pending?tr('待发','Draft'):!readFamily?'●':'')+'</b>',boss?'':'chosen')+btn('phone',tr('周经理','Work')+'<b id="workDot">'+(waiting?'1':'')+'</b>',boss?'chosen':'')+'</div>'
 const inner='<div class="phoneTop"><span>'+['08:12','10:23','16:30','12:45','17:08','14:15','18:27','16:55'][day]+'</span><div class="island"></div><em>▴ ▮▮▮ ▰</em></div><header><div class="avatar '+(boss?'office':'')+'">'+tr(boss?'周':'安',boss?'Z':'M')+'</div><div><strong>'+headline+'</strong><span>'+desc+'</span></div>'+close+'</header>'+nav+'<div class="thread">'+feed+'</div><div class="replies">'+foot+'</div><i></i>'
 let phone=box.querySelector('.phone')
 if(!phone){box.innerHTML='<section class="phone"></section>';phone=box.querySelector('.phone')}
 phone.innerHTML=inner
 const thread=phone.querySelector('.thread');thread.scrollTop=thread.scrollHeight
}
function arriveMail(){
 let row=work[day],first=job===0
 if(!first&&job!==2)return
 job=first?1:3;deadline=day?65-day*3:105;late=false
 const yesterday=record.find(r=>r.day===day-1)
 const lead=first&&yesterday&&!yesterday.ok?tr('昨天那一步我已经帮你核过了。','I checked yesterday’s details. '):!first&&deferred?tr('现在方便了吧？','Have a moment now? '):''
 messages.push([false,lead+row[(first?0:6)+Number(en)]])
 tone(838,.24,.035);setTimeout(()=>tone(1089,.31,.032),115)
 if(drawer==='phone'){tray();sync()}
}
function respond(i){
 if(!(job===1?[2,4]:job===3?[8,10]:[]).includes(i))return
 messages.push([true,work[day][i+Number(en)]])
 if(job===1){
  workLate=late;deferred=i===4;job=2;mailAt=elapsed+(deferred?26:11)
  messages.push([false,late?tr('我先把资料备好了。待会儿有个细节想和你确认。','I pulled the files together. One detail to check soon.'):deferred?tr('行，先忙家里的事。我等会儿再找你。','All right. I’ll check back in a bit.'):tr('好，我再核一下细节。','Thanks. I’ll double-check the details.')])
 }else{
  job=4;workOk=i===8&&!late&&!workLate
  if(workOk)jobs++
  let text=en?(i===8?'Thanks. We can move ahead.':'I checked the details and made the correction.'):handoff[day][i===8?0:1]
  messages.push([false,(late||workLate?tr('比约好的晚了一点。','We ran a little late. '):'')+text])
 }
 tray();sync();tone(539)
}
function finishDay(){
 if(pending){open("send");return}
 if(!ready()&&(!day||seconds>0))return
 if(job<4&&!(dev&&guard)&&(!day||seconds>0)){
 if(job===0||job===2)arriveMail()
 open('phone');return
 }
 let missed=ids.filter(id=>!photos.some(p=>p.id===id))
 if(!guard)safe=Math.max(0,safe-missed.length)
 if(!safe){end('B');return}
 drawer='';mode='recap'
 record.push({day,photos:photos.map(p=>p.id),missed,work:job===4,ok:workOk,thread:messages.slice(),dialog:photos.flatMap(conversation)})
 checkpoint();recap()
}
function recap(){
 const r=record.at(-1)
 const follow=!en?'<p class="after">'+(r.work?'周经理　“'+String(r.thread.at(-1)?.[1]||'收到。').replaceAll('<','&lt;')+'”':day===7?'周经理替我签了交接单，把样书放在了我桌上。':'周经理接手了今天没做完的事。')+'</p>':''
 panel(days[day][+en],'<p>'+days[day][2+Number(en)]+'</p>'+follow+'<div class="summary">'+tr('留存照片 ','Photos ')+done()+'/'+total()+'　'+tr('工作达标 ','Work on target ')+jobs+'/'+(day+1)+'　'+tr('安全 ','Safety ')+safe+'/6</div>'+(r.missed.length?'<p>'+tr('漏掉了 ','Missed ')+r.missed.map(id=>rooms()[pick(id).zone]+' · '+name(pick(id))).join(' / ')+'</p>':'')+(day===0?'<p>'+tr('明天起自己寻找变化。按 Q 翻看今天的照片，把变化放进取景框，拍下来发给妈妈。留意墙上的时间和桌上的字条，它们每天都会更新，不用拍。','Starting tomorrow, use Q to compare with today. Frame each change, take a photo and send it to Mum.')+'</p>':''),btn('next',day===7?tr('回家　→','Go home →'):tr('进入第 '+(day+2)+' 天　→','Day '+(day+2)+' →'),'gold')+lang(),'DAY　'+pad(day+1)+'　/　08')
}
function memory(){
 step=Math.max(0,step);mode='memory';cursor();lab();answer=Math.floor(Math.random()*3);corridor(step,answer)
 const m=memories[step],opts=m[en?3:2].split('|')
 root.innerHTML='<section class="memory"><small>MEMORY　'+pad(step+1)+' / 06　　　'+tr('机会 ','Chances ')+safe+'</small><h2>'+m[+en]+'</h2><p>'+tr('回想这八天。哪一样东西，妈妈最舍不得丢？','Think back over eight days. Which would Mum want to keep?')+'</p><footer>'+[0,1,2].map(i=>btn('pick'+i,(i+1)+'　'+opts[i===answer?2:i<answer?i:i-1])).join('')+'</footer><div id="toast" hidden></div></section>'
 lab()
}
function end(e){
 mode='end';ending=e;drawer='';lab();setDay(e==='C'?[10]:[]);reunion(e==='C');lighting(1,5,[false,true],[])
 const [title,body]=e==='A'?tr(['完美的牢笼','我把相册递给妈。她没翻开，先把桌上的碗往里推了推。“这么摆，镜头里看着对了吗？”'],['A Perfect Cage','Everything is back in place. At the click of the intercom, Mum hides her bowl behind her back.']):e==='B'?tr(['失锚的夜','相册还没翻完，我拨通了姐姐的电话。“阿宁，今晚一起陪陪妈吧。我一个人有点忙不过来了。”'],['A Night Adrift','I call my sister. Tonight we’ll look after Mum together. I can’t do everything alone.']):tr(['同频的黄昏','我把相册翻到裁缝铺那一页。妈指着窗边说，“你小时候就坐在这儿，捡我掉的线头。”她把第四只碗推给我。“坐，汤还热着呢。”'],['In Tune at Dusk','I open the door. Mum slides the fourth bowl towards me. “Sit. The soup’s still warm.”'])
 panel(title,'<p>'+body+'</p><p>'+tr('按时完成工作 ','Work on target ')+jobs+'/8　'+tr('耐心回应 ','Kind replies ')+trust+'</p>',btn('home',tr('回到首页','Home'),'gold')+lang(),'ENDING　/　'+e,'outcome')
}
function pause(){
 mode='pause'
 panel(tr('暂停','Paused'),'<p>'+tr('第一天给七个房间各拍一张照片。以后的七天，找出家里变动的物件，拍照发给妈妈。按 Q 翻相册，P 打开手机。照片可以留在草稿里，先切到周经理的对话，再切回妈妈。手机和相册打开时，巡屋仍在计时。','Take one photo per room on day one. Then spot changes, photograph them and contact Mum. Q album, P work chat. The clock runs while you use either.')+'</p><p>'+tr('数字 1–7 换房，WASD 沿轨，鼠标转向，滚轮变焦。在卧室或浴室停稳后再按一次房间号，可以去镜子旁。Tab 切换指针，空格拍照，G 户型，L 灯光，C 窗帘，F2 辅助。误拍扣 3 秒，漏拍一处扣一格安全。','1–7 rooms · Press 4 or 5 again to travel to the mirror · WASD rail · Mouse look · Scroll zoom · Tab cursor · Space photo · G map · F2 assist. False shots cost 3 seconds. Each missed change costs a shield.')+'</p><label>'+tr('转向灵敏度','Look speed')+' <input id="sens" value="'+sens+'" min=".25" max="2" step=".05" type="range"></label>',btn('resume',tr('继续','Resume'),'gold')+btn('mute',muted?tr('开声音','Sound on'):tr('静音','Mute'))+lang()+btn('dev',tr('开发者','Developer'))+btn('home',tr('首页','Home')))
 $('sens').oninput=e=>sens=+e.target.value
}
const desk=document.createElement('aside');document.body.append(desk)
function lab(){
 desk.hidden=!dev;if(!dev)return
 desk.innerHTML='<header><b>F2　'+tr('开发者辅助','Developer')+'</b>'+btn('fold',fold?'＋':'−')+'</header>'+(fold?'':'<div>'+btn('freeze',tr('停表','Freeze'),freeze?'on':'')+btn('guard',tr('保护','Guard'),guard?'on':'')+btn('assist',tr('完成今天','Clear day'))+'</div><select id="stage">'+days.map((e,i)=>'<option value="'+i+'" '+(i===day?'selected':'')+'>'+pad(i+1)+' '+e[+en]+'</option>').join('')+'</select>'+btn('jump',tr('跳转','Go'))+'<div class="list">'+(mode==='memory'?tr('选择 ','Keep ')+(answer+1):!day?tr('第一天没有变化，拍七个房间。','No changes. Photograph seven rooms.'):ids.map(i=>btn('aim'+i,(photos.some(x=>x.id===i)?'✓ ':'')+rooms()[pick(i).zone]+' · '+name(pick(i)))).join(''))+'</div>'+btn('mem',tr('回廊','Memory'))+['A','B','C'].map(c=>btn('end'+c,c)).join('')+btn('dev',tr('关闭','Close')))
}
function action(k){
 if(!k)return
 if(k==='dev'){
 if(mode==='home')start()
 if(mode==='pause'){mode='play';hud()}
 used=true;dev=!dev;fold=false;releaseMode=dev
 if(!dev){freeze=guard=false;capture()}else cursor()
 lab();return
 }
 if(dev){
 if(k==='fold'){fold=!fold;lab();return}
 if(k==='guard'||k==='freeze'){if(k==='guard')guard=!guard;else freeze=!freeze;lab();return}
 if(k==='jump'){day=+$('stage').value;begin();return}
 if(k==='mem'){step=0;memory();return}
 if(k.startsWith('end')){end(k.at(-1));return}
 if(k.startsWith('aim')&&mode==='play'){let id=+k.slice(3);drawer='';tray();view='lens';zoom=58;drive(stopFor(id),target(id));return}
 if(k==='assist'&&mode==='play'){pending=null;if(!day)refs=rooms().map((r,i)=>refs[i]||baseline(i));else photos=ids.map(id=>({id,care:true}));job=4;finishDay();return}
 }
 if(k==='lang'){en=!en;document.documentElement.lang=en?'en':'zh';if(mode==='home')home();else if(mode==='recap')recap();else if(mode==='pause')pause();else if(mode==='end')end(ending);return}
 if(k==='home'){home();return}
 if(k==='start'||k==='continue'){start(k==='continue');capture();return}
 if(k==='next'&&mode==='recap'){if(++day===8){step=0;memory()}else{begin();capture()}return}
 if(mode==='memory'&&k.startsWith('pick')){
 if(+k.slice(4)===answer){tone(670,.48);if(++step===6)end(trust>=16?'C':'A');else memory()}
 else{if(!guard)safe--;if(!safe)end('B');else{root.querySelector('small').textContent='MEMORY　'+pad(step+1)+' / 06　　　'+tr('机会 ','Chances ')+safe;notify(tr('再想想，这件东西和家里人有什么关系？','Which object tells a family story?'));tone(176)}}
 return
 }
 if(k==='mute'){muted=!muted;pause();return}
 if(k==='resume'){mode='play';hud();capture();return}
 if(mode!=='play')return
 if(k==='discard'){pending=null;open('');return}
 if(k==='follow'&&job===2){arriveMail();return}
 if(k==='phone'||k==='mum'||k==='mobile'){
  if(k==='mobile'){open(['phone','mum','send'].includes(drawer)?'':job%2?'phone':pending||!readFamily?'mum':'phone');return}
  open(k);return
 }
 if(drawer==='send'&&!['care','correct','close','pause'].includes(k))return
 if(k==='pause'){drawer='';pause();return}
 if(k==='shoot'){shoot();return}
 if(k==='finish'&&ready()){finishDay();return}
 if(k==='close'){open('');return}
 if(k==='care'||k==='correct'){send(k==='care');return}
 if(k.startsWith('reply')){respond(+k.slice(5));return}
 if(k.startsWith('ref')&&!refs[+k.slice(3)])return
 if(k==='album'||k.startsWith('ref')){open(drawer===k?'':k);return}
 if(k==='map'||k==='lens'){view=k;open('');return}
 if(k.startsWith('room')){move(+k.slice(4));open('');return}
}
const stopFor=id=>id===24?7:stations[pick(id).zone]
function baseline(i){
 let v=cam.position.clone(),q=cam.quaternion.clone(),f=cam.fov
 cam.position.copy(nodes[stations[i]]);cam.lookAt(place(i,0,1.21,i===2?-2.81:-1.16));cam.fov=i===2?73:i>=5?69:62;cam.updateProjectionMatrix()
 let url=snapshot();cam.position.copy(v);cam.quaternion.copy(q);cam.fov=f;cam.updateProjectionMatrix();return url
}
document.onclick=e=>{const k=e.target.closest('button')?.dataset.k;if(k){sound();action(k)}}
canvas.onmousedown=e=>{if(mode!=='play')return;if(drawer){open('');return}sound();if(e.button===2){releaseMode=true;cursor()}else if(locked()||failed&&canAim())shoot();else{releaseMode=false;capture()}}
canvas.oncontextmenu=e=>e.preventDefault()
window.onmousemove=e=>{if(!canAim()||!locked()&&!(failed&&e.target===canvas))return
 if(Math.abs(e.movementX)>innerWidth*.72||Math.abs(e.movementY)>innerHeight*.72)return
 const z=.00235*sens*fov/57;pan(-e.movementX*z,-e.movementY*z)}
window.onwheel=e=>{if(mode==='play'&&!drawer&&view==='lens'&&!(e.target instanceof Node&&desk.contains(e.target)))zoom=Math.max(8.5,Math.min(78,zoom*Math.exp(Math.max(-.95,Math.min(.95,e.deltaY*.00161)))))}
window.onkeydown=e=>{
 let k=e.key.toLowerCase();if(e.target.closest('select,input')&&!['escape','f2','tab'].includes(k))return
 if(['f2','tab',' ','enter'].includes(k))e.preventDefault();if(e.repeat)return;sound()
 if(k==='f2')return action('dev')
 if(mode!=='play'){
 if(mode==='memory'&&/^[123]$/.test(k))action('pick'+(+k-1))
 else if(k==='enter'||mode==='pause'&&k==='escape')action(({home:'start',pause:'resume',recap:'next',end:'home'})[mode])
 return
 }
 if(k==='escape'){action(drawer?'close':view==='map'?'lens':'pause');return}
 if(drawer==='send'&&['1','2'].includes(k))return action(k==='1'?'care':'correct')
 if(k==='p')return action('mobile')
 if(drawer==='send'&&k==='q')return
 if(k==='q'){action(drawer.startsWith('ref')?'close':'album');return}
 if(drawer){
 if(k==='enter'&&ready()&&['phone','mum'].includes(drawer)){finishDay();return}
 if(['1','2'].includes(k)&&drawer==='phone'&&job%2)action(document.querySelectorAll('.replies button')[+k-1]?.dataset.k);return}
 if(k==='tab'){releaseMode=locked()||failed&&canAim();if(releaseMode)cursor();else capture();return}
 if(k==='l'||k==='c'){
 if(k==='c'&&![0,1,3,4].includes(zone)){notify(tr('这个房间没有窗帘。','No curtains in this room.'));return}
 let sw=k==='l'?localLights:drapes;sw[zone]=!sw[zone];lighting(zone,periods[day],localLights,drapes);notify(rooms()[zone]+' · '+(k==='l'?(sw[zone]?tr('灯已打开','Lights on'):tr('灯已关闭，按 L 开灯','Lights off · L to switch on')):(sw[zone]?tr('拉上窗帘，按 L 开灯','Curtains closed · L for light'):tr('拉开窗帘','Curtains open'))),1.9);tone(k==='l'?483:135,.16);return
 }
 if(k==='g')return action(view==='map'?'lens':'map')
 if(/^[1-7]$/.test(k))return action('room'+(+k-1))
 if(k===' '||k==='enter'){action(ready()?'finish':'shoot');return}
 keys.add(k)
}
window.onkeyup=e=>keys.delete(e.key.toLowerCase())
window.onblur=()=>{keys.clear();if(mode==='play'&&!drawer)pause()}
const axis=(a,b)=>Number(keys.has(a))-Number(keys.has(b))
let last=performance.now(),paintAt=0
function frame(ms){
 requestAnimationFrame(frame)
 let dt=Math.max(0,Math.min(.12,(ms-last)*.001));last=ms;now+=dt
 if(mode==='memory'){draw(true);if($('toast'))$('toast').hidden=now>toastEnd;return}
 if(mode==='home'||mode==='end'){
 rig(now,0,0,0,'lens');animate(now,dt)
 if(mode==='home'){cam.position.set(1.74,2.02,3.84);cam.lookAt(-.658+.109*Math.sin(now*.22),1.36,-.39)}
 else{cam.position.set(6.097,1.552,2.856);cam.lookAt(7.45,1.071,0)}
 cam.fov=53;cam.updateProjectionMatrix();draw();return
 }
 if(mode!=='play')return
 if(!drawer&&view==='lens')pan(axis('arrowleft','arrowright')*dt*1.28*sens,axis('arrowup','arrowdown')*dt*sens)
 advance(dt,axis('d','a'),axis('w','s'));zone=roomAt(motor)
 cam.position.copy(motor);cam.rotation.set(pitch,yaw,0,'YXZ')
 fov+=(zoom-fov)*(1-Math.exp(-dt*10));cam.fov=fov;cam.updateProjectionMatrix()
 rig(now,0,yaw,pitch,view);tickObjects(now);animate(now,dt);draw()
 if(!freeze){
 elapsed+=dt
 if(day&&!ready()){seconds=Math.max(0,seconds-dt);if(seconds<=0&&!pending){finishDay();return}}
 if((job===0||job===2)&&elapsed>=mailAt)arriveMail()
 if(job===1||job===3){deadline-=dt;if(deadline<=0)late=true}
 }
 if(now-paintAt>.091){sync();paintAt=now}
}
root.innerHTML='<div class="loading">遥望之轨　 / 　正在布置房间…</div>'
loaded.then(()=>{updateDay(0);home();requestAnimationFrame(frame)}).catch(err=>{root.innerHTML='<div class="loading">未能加载家具。请使用支持 WebGL 2 的桌面浏览器重新打开。</div>';console.error(err)})
