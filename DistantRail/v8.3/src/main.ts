import {phoneApp,bar,header,dock,person,screens,isPhone,safe as escapeHtml} from './handset'
import {incident,errands} from './interruptions'
import {briefPrompts,sisterQuestions} from './calls'
import {signal} from './arrival'
import {siblingAnswers,sceneText,chapterText} from './story'
import {clues,hints} from './archive'
// Keep the decoded photographs across replies instead of parsing megabytes of data URLs per bubble.
const printNode=new Image(),portraitNode=document.createElement('i')
printNode.src=window.__fabric.shop
portraitNode.style.backgroundImage='url('+window.__fabric.family+')'
function mountPrint(d){
 const card=root.querySelector('.souvenir')
 if(!card)return
 card.prepend(printNode)
 if(d>=6)printNode.after(portraitNode)
}
let said=-1,search=0,level=0,leadId=0,assistOn=true,quiet=0,errorsHere=0
function printPhoto(d){
 return '<figure class="souvenir"><figcaption>'+tr('春华裁缝铺　·　陈远摄','Spring Blossom Tailors · Photo by Yuan')+'</figcaption></figure>'
}
function dialogue(d,i){
 const s=sceneText[d].slice(en?5:0)
 return i<0?[s[0]]:[s[0],s[1+2*i],s[2+2*i]]
}
// Reuse these messages in the chapter, chat history and inbox preview.
function beforeBreakfast(){
 return [tr('小远，我把摄像头打开了。你在站里看得见咱家客厅吗？','Can you see the house from work now?'),
 tr('能。妈，我给每间屋拍张照行吗？下回找不着东西了，咱俩对着照片找。','Yes. Can I take a photo of each room when you go out? Next time we can look for things together.')]
}
function breakfastReply(){
 return tr('早饭放前台了。快去拿，豆浆凉了不好喝。','Ning left breakfast at the front desk. Get it while the soy milk’s warm.')
}
const reduceMotion=matchMedia('(prefers-reduced-motion: reduce)')
function introduce(){
 mode='story';cursor();keys.clear()
 const row=sceneText[day].slice(en?5:0)
 const first=ids.find(id=>pick(id).risk)??ids[0]
 const z=first?pick(first).zone:0
 const prompt=first?tr('今天有 '+ids.length+' 处变化。按 '+(z+1)+' 去'+rooms()[z]+'，按 Q 对照第一天的照片。',
  (pick(first).risk?'Check first · ':'Start in ')+rooms()[z]+' · '+ids.length+' changes'):''
 const photo=day===6?printPhoto(day):day&&refs[z]?
  '<figure class="keepsake"><img alt=""><figcaption>'+tr('第一天我拍的'+rooms()[z],'My first photo · '+rooms()[z])+'</figcaption></figure>':signal(day,rooms(),ids,tr,events)
 root.innerHTML=`<div class="opening"><section>
 <small>${tr('12 月 '+(day+7)+' 日','DEC '+(day+7))}　 ${stamp(day,0,true)}　 /　 ${tr('第 '+(day+1)+' 天','Day '+(day+1))}</small>
 <div class="days83" aria-hidden="true">${days.map((_,i)=>i===day?'<b></b>':i<day?'<i></i>':'<span></span>').join('')}</div><h2>${days[day][+en]}</h2><p>${chapterText[day][+en]}</p>${day?'':'<p>'+tr('姐说：“你也搭把手吧。”昨天我们给家里装了台能沿天花板移动的相机。开关在妈手里。平时都关着。到了约好的点，她打开相机，我在站里就能看见家里了。','Yesterday Ning had a camera fitted on a ceiling rail. Mum has the switch. She only turns it on at the times we agreed.')+'</p>'}${photo}
 ${first?'<div class="today">'+prompt+'</div>':''}</section>
 <article aria-label="${tr('与妈妈的对话','Conversation with Mum')}">${bar(stamp(day,0,true))}<header><strong>${tr('妈妈','Mum')}</strong></header>
 <section aria-live="polite"><time>${tr('今天','Today')}　${stamp(day,0,true)}</time>
 ${day?'':beforeBreakfast().map((t,i)=>'<div class="bubble '+(i?'mine':'theirs')+'">'+t+'</div>').join('')}
 <div class="bubble theirs latest"></div></section>
 <footer><label>${tr('回复妈妈','Reply to Mum')}</label>${[0,1].map(i=>btn('say'+i,'<kbd>'+(i+1)+'</kbd><span>'+row[1+i*2]+'</span>')).join('')}</footer></article></div>`
 const current=root.querySelector('.latest');current.textContent=row[0];current.parentElement.scrollTop=current.parentElement.scrollHeight
 const image=root.querySelector('.keepsake img')
 if(image)image.src=refs[z]
 if(day===6)mountPrint(5)
}
// Leave the room photo and the first message in place while the reply arrives.
function answerCall(){
 if(day===6)mountPrint(day)
 const article=root.querySelector('.opening article')
 const thread=article.querySelector('section')
 for(const [i,text] of dialogue(day,said).slice(1).entries()){
  const bubble=document.createElement('div')
  bubble.className='bubble '+(i?'theirs incoming':'mine')
  bubble.textContent=text
  thread.append(bubble)
 }
 article.querySelector('footer').innerHTML='<div class="access83">'+tr('妈妈已打开相机','Mum turned the camera on')+'</div>'+btn('listen',icon('cam')+tr(day?'看看家里　↵':'先拍客厅　↵',day?'Open camera　↵':'Take the first photo　↵'),'gold')
 thread.scrollTop=thread.scrollHeight
}
function connect(){
 const sheet=root.querySelector('.opening')
 last=performance.now();readFamily=true;mode='play';hud();capture()
 if(!sheet||reduceMotion.matches)return
 sheet.setAttribute('inert','')
 sheet.classList.add('leaving')
 root.append(sheet)
 const fade=sheet.animate([{opacity:1},{opacity:0}],{duration:360,easing:'ease-out'})
 fade.onfinish=()=>sheet.remove()
}
function nudge(manual=false){
 const left=ids.filter(n=>!photos.some(p=>p.id===n))
 if(!day||sample||drawer||pending||!left.length||view!=='lens')return
 if(!leadId||!left.includes(leadId))leadId=left.find(n=>pick(n).risk)||left.find(n=>pick(n).zone===zone)||left[0]
 if(manual&&level>=2){
  zoom=54;drive(stopFor(leadId),target(leadId));level=3
 }else level=Math.min(2,level+1)
 tone(level===1?466:622,.32,.021);sync()
}
function tickHint(dt){
 quiet=Math.max(0,quiet-dt)
 if(!assistOn||!day||sample||drawer||pending||view!=='lens'||ready()||level>=2||quiet||waitingJob()&&deadline<14)return
 if(moving())return
 search+=dt
 const spare=seconds/Math.max(1,total()-done())
 if((!level&&(search>=Math.min(16,spare*.42)||errorsHere>=2||seconds<30))||(level===1&&(search>=Math.min(31,spare*.81)||errorsHere>=4||seconds<17))){
  nudge();quiet=4
 }
}
import {mumReply,finds,collect,book,count,completePrint,trimPhotos,storageLost} from './archive'
import {closeViews} from './close'
import {setTime} from './models'
import {houseSeconds,stamp} from './time'
import {replayFeed,warmup,solar,toggleDetail,economical} from './world'
import {loaded} from './models'
import {Vector3 as V} from 'three'
import {cam,gl,rig,place,lighting,animate,draw,corridor,reunion,photoHit,setDay,target,tickObjects,handwriting,updateDay} from './world'
import {events,schedule} from './data'
import {ning,hurry,transfer,days,work,memories,prompts,assignment,insist,review,confirmed,reassign,familyLine,familyEN,sonLine} from './story'
import {holdView,links,motor,nodes,stations,roomAt,advance,moving,pan,drive,yaw,pitch,reset} from './motion'
const wallpaper=new Image()
wallpaper.className='wall8';wallpaper.src=window.__fabric.courtyard;wallpaper.alt=''
const faces=document.createElement('style')
faces.textContent='.device :is(.fmum,.fsis),.opening article header:before{background-image:url('+window.__fabric.moments+')}'
document.head.append(faces)
const $=id=>document.getElementById(id),root=document.querySelector('main'),canvas=gl.domElement
let en=false,mode='home',view='lens',drawer='',day=0,zone=0,plan=[],refs=[],photos=[],messages=[],record=[],ids=[],saved=null
let call={state:'waiting',pick:-1,at:0},task={active:false,done:false},orderPick=0,photoIndex=0
let sisLog=[],sisPending=null,sisRead=false,sisTopics=new Set()
let readFamily=false,workOk=false,warned=false,result='',readJob=false
const waitingJob=()=>job===1||job===3||job===5
const overdue=()=>day>0&&['late','redo'].includes(record.find(r=>r.day===day-1)?.result)
let safe=6,trust=0,jobs=0,seconds=0,elapsed=0,job=0,deadline=0,mailAt=0,deferred=false,muted=false
let step=0,answer=0,ending='',dev=false,fold=false,freeze=false,guard=false,used=false,selected=0,toastEnd=0,zoom=57,fov=57,sens=1,now=0,tries=0,pending=null,releaseMode=false,failed=false
const keys=new Set(),tr=(z,e)=>en?e:z,name=e=>en?e.en:e.zh,rooms=()=>tr(['客厅','厨房','走廊','卧室','浴室','书房','缝纫间'],['Lounge','Kitchen','Hall','Bedroom','Bath','Study','Sewing'])
const pad=n=>String(n).padStart(2,'0'),time=s=>pad(Math.floor(Math.max(Math.ceil(s),0)/60))+':'+pad(Math.max(0,Math.ceil(s)%60)),btn=(k,l,c='')=>'<button data-k="'+k+'" class="'+c+'">'+l+'</button>',lang=()=>btn('lang',tr('EN','中文'))
const localLights=Array(7).fill(false),drapes=Array(7).fill(false),periods=[1,1,2,3,2,4,5,3]
const keyName='rail-photo-80.v1',done=()=>day===0?refs.filter(Boolean).length:photos.length,total=()=>day===0?7:ids.length,ready=()=>done()===total()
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
 try{localStorage.setItem(keyName,JSON.stringify(saved));diskError=false}catch{try{trimPhotos();localStorage.setItem(keyName,JSON.stringify(saved));diskError=false}catch{diskError=true}}
}
let ac,diskError=false
function tone(hz=635,len=.105,vol=.038,shape='sine'){
 if(!ac||muted)return
 const osc=ac.createOscillator(),gain=ac.createGain(),t=ac.currentTime
 osc.type=shape;osc.frequency.value=hz;gain.gain.setValueAtTime(.0001,t);gain.gain.exponentialRampToValueAtTime(vol,t+.008);gain.gain.exponentialRampToValueAtTime(.0001,t+len);osc.connect(gain).connect(ac.destination);osc.start();osc.stop(t+len)
}
function sound(){if(!ac)ac=new AudioContext();if(ac.state==='suspended')ac.resume()}
function notify(text,s=2.5){if(!$('toast'))return;$('toast').textContent=text;toastEnd=now+s;$('toast').hidden=false}
function cursor(){if(locked())document.exitPointerLock()}
function canAim(){return mode==='play'&&!drawer&&view!=='map'&&!releaseMode}
let lockAt=-Infinity,firstMotion=false
function capture(){if(!canAim()||locked())return;firstMotion=true;try{const q=canvas.requestPointerLock();if(q)q.catch(()=>failed=true)}catch{failed=true}}
document.onpointerlockchange=()=>{if(locked()){lockAt=performance.now();firstMotion=true;failed=false;if(!canAim())cursor()}}
document.onpointerlockerror=()=>failed=true
function panel(title,body,buttons,sub='',cls=''){
 cursor();keys.clear()
 root.innerHTML='<div class="shade '+cls+'"><article><small>'+sub+'</small><h2>'+title+'</h2>'+body+'<footer>'+buttons+'</footer></article></div>'
}
function home(){
 clearPhotos()
 restoreSample()
 mode='home';updateDay(0);cursor();keys.clear();drawer='';dev=false;lab();setDay([]);reunion(false);lighting(0,0,[false,false,true,false,false,true,true],[])
 const dust=Array.from({length:68},(_,i)=>'<i style="left:'+(29+Math.random()*70)+'%;top:'+Math.random()*107+'%;animation-delay:-'+Math.random()*22+'s;animation-duration:'+(9+Math.random()*16)+'s;--size:'+(1+Math.random()*2.7)+'px"></i>').join('')
 root.innerHTML=`<section class="home"><div class="sun"></div><div class="dust">${dust}</div>
 <div class="intro"><h1>${tr('遥望<em>之</em>轨','The Distant<br>Rail')}<b>春华<br>裁缝</b></h1>
 <svg class="threadline" viewBox="0 0 460 55" fill="none"><path stroke="#dd593d" stroke-width="1.8" d="M-240 44 C-150 50 -20 41 60 30 S168 25 223 30 S321 12 311 7 C293 0 273 39 325 33 L362 26"/><path stroke="#f2ddad" stroke-width="2" d="M453 15L360 28Q351 25 360 23Z"/></svg>
 <div class="roman">${tr('THE DISTANT RAIL','遥 望 之 轨')}</div>
 <nav>${saved?btn('continue',saved.day===8?tr('继续回忆','Resume memories'):tr('继续　·　第 '+(saved.day+1)+' 天','Resume　·　Day '+(saved.day+1))):''}
 ${btn('start',tr(saved?'重新开始':'开始游戏',saved?'New game':'Start game'))}
 ${btn('archive',tr('家中相册','Field notes')+' <small>'+pad(finds.size)+' / 56</small>')}
 ${btn('guide',tr('操作说明','How to play'))}</nav></div>
 <footer class="edition">V 8.3　　${lang()}${btn('dev',tr('开发者','Developer'))}</footer></section>`
}
let leaf=1
function archive(n){
 leaf=(n+55)%56+1;mode='archive'
 root.innerHTML=book(tr,rooms(),leaf,btn,pad)
}
function guide(){
 mode='guide'
 panel(tr('在维修站看家里的相机','Checking in on Mum'),'<p>'+tr('妈妈得了阿尔茨海默病。她想继续住在自己家，同意装一台滑轨相机。你是她儿子陈远，在维修站排班。相机发现变化时，你负责看一眼。需要有人到场，就联系住在附近的姐姐。','Mum has Alzheimer’s. She chose a rail camera so she could stay at home. Check changes during your shift and call Ning for help.')+'</p><p>'+tr('第一天给七个房间拍照留底。从第二天起，按 Q 对照相册，找到变化后拍照问问妈妈。按 P 开手机，点「维修工单」派工，点「家居」接姐姐的拍照委托。来电按 Y 接，错过了可在「电话」里回拨。按 H 先看房间，再看线索，第三次会自动对准。','Record seven rooms. From day two compare with Q, photograph changes and send them to Mum. Press P for family and work.')+'</p><p>'+tr('1–7 直达房间，重复按 4 或 5 去镜前。WASD 沿轨移动，拐角按住就能通过，岔路提前按想去的方向。鼠标转向，滚轮变焦，左键拍照，Tab 释放指针。','1–7 travel, 4 or 5 twice for mirrors. Hold WASD through corners and press your turn early. Mouse to aim, wheel to zoom, click to shoot. Tab for cursor.')+'</p>',btn('home',tr('返回标题','Back'),'gold'))
}
function start(resume=false){
 restoreSample()
 reset();keys.clear();releaseMode=false;used=dev;freeze=guard=false;view='lens';drawer='';step=0
 let c=resume?saved:null
 day=c?.day||0;trust=c?.trust||0;jobs=c?.jobs||0;safe=c?.safe||6;refs=c?[...c.refs]:Array(7).fill(null);record=c?[...c.record]:[];plan=c?.plan||schedule(new Set(finds.keys()))
 albumImages.length=0
 if(c&&day<8)refs.forEach((url,i)=>cacheRoom(i,url))
 if(day===8)memory();else{begin();if(!dev)introduce()}
}
const previews=new Set(),albumImages=[]
function cacheRoom(i,url){
 const image=new Image()
 image.decoding='async';image.src=url
 albumImages[i]=image
 image.decode().catch(()=>{})
}
function clearPhotos(){
 for(const url of previews)URL.revokeObjectURL(url)
 previews.clear()
}
function begin(){
 said=-1;level=search=leadId=errorsHere=quiet=0;clearPhotos();proof=null;proofRoom=-1;exposure=0;feedReady=false;paintAt=-1;toastEnd=0
 mode='play';drawer='';view='lens';ids=plan[day];updateDay(day);seconds=[0,225,210,205,195,190,185,180][day];elapsed=job=tries=0;mailAt=[17,12,23,14,9,18,16,10][day];deferred=warned=readJob=false;result=''
 call={state:'waiting',pick:-1,at:0};task={active:false,done:false};orderPick=photoIndex=0
 sisPending=null;sisRead=false;sisTopics.clear()
 sisLog=[[false,tr(ning[day][0],'How is Mum doing today? Are you coming by?'),stamp(day,0),-7]]
 const previous=record.find(r=>r.day===day-1)?.call
 if(previous?.pick>=0)sisLog.unshift([false,incident(day-1,en)[5+3*previous.pick],stamp(day,0)])
 sisLog.push([false,errands[day][2*Number(en)],stamp(day,0),-8])
 readFamily=workOk=false;photos=[];messages=[];pending=null;reunion(false);setDay(ids);localLights.splice(0,7,day===6,day===6,true,day===6,day===6,true,true);drapes.fill(false);lighting(0,periods[day],localLights,drapes)
 solar(houseSeconds(day,0));setTime(houseSeconds(day,0));reset();pan(-yaw,-.354-pitch);zone=0;zoom=fov=62;keys.clear();hud()
}
function move(i){
 if(level===3)level=2
 view='lens'
 if(i===zone&&!moving()&&(i===3||i===4)&&motor.distanceTo(nodes[stations[i]])<.07){
 if(i===3){drive(27,new V(2.38,2.65,15.26));zoom=50}
 else{drive(44,new V(4.67,2.65,11.45));zoom=60}
 return
 }
 zoom= i===2?73:i>=5?69:62
 drive(stations[i],place(i,0,1.21,i===2?-2.81:-1.16))
}
function hud(){
 root.innerHTML=`<div class="vignette"></div><header class="strip"><section><em>● LIVE</em><b id="room"></b><time id="house"></time></section>
 <section class="views">${btn('lens',tr('取景','Feed'))}${btn('map',tr('户型 G','Plan G'))}</section>
 <section>${btn('album',icon('album')+tr('相册 Q','Album Q'))}${btn('mobile',icon('phone')+'<span id="inbox"></span>','phoneBtn')}${btn('pause',icon('pause'))}</section></header>
 <div id="status"><small>${tr('第 ','DAY ')+pad(day+1)+' / 08　 '+days[day][+en]}</small><b id="goal"></b><p id="hint"></p><label id="date"></label><div id="progress"></div><span id="clock"></span></div>
 <div id="map">${rooms().map((r,i)=>btn('room'+i,r)).join('')}</div>
 <div id="route" hidden><svg viewBox="-4 -4 8 8"><g id="lines">${links.map(([a,b])=>'<path d="M'+nodes[a].x+' '+nodes[a].z+'L'+nodes[b].x+' '+nodes[b].z+'"/>').join('')}${nodes.map(n=>'<circle cx="'+n.x+'" cy="'+n.z+'" r=".12"/>').join('')}</g><path fill="#ee714f" d="M0 -.52L.32 .27L0 .14L-.32 .27Z"/></svg><small>${tr('提前按方向转弯','Press early to turn')}</small></div>
 <div id="finder"><div></div><span>+</span></div><div id="flash"></div>
 <div id="toast" hidden></div><div id="reading" hidden></div><div id="nav">${rooms().map((r,i)=>btn('room'+i,'<kbd>'+(i+1)+'</kbd> '+r)).join('')}</div>
 <footer id="foot"><span id="controls"></span>${btn('shoot',icon('cam')+'<span id="shootLabel"></span>')}${btn('finish',tr('结束今天 →','Finish day →'),'gold')}</footer>
 <div id="tray"></div><div id="ring8" hidden></div><div id="favor8" hidden>${btn('favorShot','<span id="favorLabel"></span>')}${btn('cancelFavor','×')}</div>`
 sync();lab()
}
function put(id,str){let el=$(id);if(el&&el.textContent!==str)el.textContent=str}
function sync(){
 if(mode!=='play'||!$('room'))return
 const busy=moving(),left=Math.max(0,total()-done())
 put('room',pad(zone+1)+'　'+rooms()[zone]);put('house',tr('家中 ','Home ')+stamp(day,elapsed))
 put('phoneTime',stamp(day,elapsed,true));put('wallTime',stamp(day,elapsed,true))
 put('ticketTime',tr('还剩 ','Left ')+time(deadline))
 const favor=$('favor8')
 if(favor){
  favor.hidden=!!drawer||!task.active||task.done||view!=='lens'
  if(!favor.hidden){
   const targetZone=+incident(day,en)[9]
   const text=zone!==targetZone?tr('去'+rooms()[targetZone]+' · F 带路','F · Go to '+rooms()[targetZone]):moving()?tr('等镜头停稳','Wait for the camera'):[3,6].includes(day)&&!localLights[zone]?tr('按 L 开灯，再按 F 拍照','L light · F photo'):tr('F 拍给姐姐','F · Photo for Ning')
   put('favorLabel',text)
  }
 }
 if($('ring8')){
  $('ring8').hidden=!!drawer||call.state!=='ring'
  if(!$('ring8').hidden&&!$('ring8').children.length)renderRing()
 }
 put('date',day?(ready()?tr('已拍齐 ','Done '):drawer?tr('找变化暂停 ','Paused '):tr('剩余 ','Left '))+time(seconds):tr('不限时','Untimed'))
 put('goal',ready()?tr(day?'家里都看过了':'七张都拍好了','Review complete'):day?tr('还剩 '+left+' 处','Find '+left+' more changes'):tr('给七个房间拍照','Photograph all 7 rooms'))
 put('hint',view==='map'?tr('点房间名，沿轨道过去。','Select a room.'):busy?tr('沿轨道移动中…','Travelling…'):ready()?(job!==4?tr('照片拍齐了。按 P 打开「维修工单」，办好后收起手机，按回车。','Press P to check work, then Enter to finish.'):tr('按回车，收起相机。','Press Enter to finish.')):day?tr('找挪动或多出的物件，左键拍照。Q 对照原图。原有纸条会换内容，留意新贴的。','Frame the change and click. Q opens day-one photos.'):refs[zone]?tr('空格或 R 重拍，按 '+(refs.findIndex(r=>!r)+1)+' 去下一个房间。','Saved. Press '+(refs.findIndex(r=>!r)+1)+' for the next room.'):tr('左键拍照，滚轮拉近读纸条。按 P 看姐姐和周经理的消息。','Everything is normal. Look around with the mouse. Click to save this room.'))
 if(!day&&!done()&&!drawer&&view==='lens'&&!busy)put('hint',tr('按空格拍下'+rooms()[zone]+'。今天只拍照，明天再找变化。','Look around. Press Space to save a view. No changes today.'))
 if(!day&&done()&&!drawer&&!busy&&!ready()&&view==='lens'){
  const next=refs.findIndex(r=>!r)
  put('hint',refs[zone]?tr('拍好了。按 '+(next+1)+' 去'+rooms()[next]+'，或按 R 重拍。','Press '+(next+1)+' for '+rooms()[next]+' or R to retake.'):tr('到了'+rooms()[zone]+'。按空格拍照。',rooms()[zone]+' · Press Space to take a photo.'))
 }
 if(!day&&refs[zone])put('shootLabel',tr('重拍 R','Retake R'));else put('shootLabel',tr('拍照','Photo'))
 if(day&&!sample&&!ready()&&!busy&&!pending&&view==='lens'){
  if(level&&leadId)put('hint',rooms()[pick(leadId).zone]+(level>=2?' · '+(en?hints:clues)[leadId-1]:'')+tr(level===3?'　按空格拍照':level>=2?'　再按 H 自动对准':'　H 缩小范围',level===3?' · Space to shoot':level>=2?' · H guide me':' · H closer clue'))
  else put('hint',tr('Q 对照首日　·　H 找线索　·　拍下变化发给妈妈','Q compare · H hint · Send a photo to Mum'))
 }
 if(day&&['mum','sis','send','phone'].includes(drawer))put('hint',drawer==='phone'?tr('看家里的倒计时已暂停。注意消息下方的回复时间。','Home timer paused.'):tr('安心回话，巡看和工作倒计时都已暂停。','Both timers are paused.'))
 if(day&&!seconds&&pending)put('hint',tr('时间到。请发出最后一张照片或放弃。','Time up. Send or discard your last photo.'))
 if(sample){put('goal',tr('单项预览 ','Preview ')+pad(sample));put('hint',tr('预览时停表，不改变当天的照片和进度。','Clock stopped. Progress unchanged.'))}
 put('progress',done()+' / '+total())
 $('progress').style.setProperty('--done',100*done()/Math.max(total(),1)+'%')
 const priority=ids.find(id=>pick(id).risk&&!photos.some(p=>p.id===id))
 const remaining=ids.filter(id=>!photos.some(p=>p.id===id))
 const suggested=priority||remaining.find(id=>pick(id).zone===zone)||remaining[0]
 const nextRoom=day?(assistOn&&suggested?pick(suggested).zone:-1):refs.findIndex(r=>!r)
 if(day&&nextRoom>=0&&!sample&&!level&&!pending&&!drawer&&view==='lens'&&!busy){
  const move=zone!==nextRoom
  put('hint',tr((move?'按 '+(nextRoom+1)+' 去'+rooms()[nextRoom]+'。':'对准变化，按空格拍照。')+'Q 对照原图，H 看提示。',(move?'Press '+(nextRoom+1)+' for '+rooms()[nextRoom]:'Aim and press Space')+' · Q compare / H hint'))
 }
 put('clock',day?tr('剩余机会 ','Chances ')+safe+'/6':'')
 let waiting=waitingJob()
 put('inbox',call.state==='ring'?tr('来电 · P','Call · P'):waiting?tr('周经理 · ','Zhou · ')+time(deadline)+'  P':result==='late'&&!readJob?tr('周经理已接手 P','Reassigned P'):call.state==='missed'?tr('未接来电 · P','Missed · P'):pending?tr('照片待发 P','Draft P'):!readFamily?tr('妈妈 · 1　P','Mum · 1　P'):!sisRead?tr('姐姐 · 1　P','Ning · 1　P'):tr('手机 P','Phone P'))
 $('inbox').parentElement.classList.toggle('unread',waiting)
 root.querySelector('[data-k="finish"]').hidden=!ready();root.querySelector('[data-k="shoot"]').hidden=view!=='lens'||!!day&&ready();$('finder').hidden=view!=='lens'||!!drawer
 $('map').hidden=view!=='map'
 $('toast').hidden=!$('toast').textContent||now>=toastEnd
 put('controls',drawer==='send'?tr('1 / 2 选回复　·　可切换会话，照片会保留　·　P 收起','1 / 2 reply · Draft saved · P close'):['mum','sis','phone'].includes(drawer)?tr('P 收起手机　·　向上滚动查看之前的对话','P close · Scroll up for history'):locked()?tr('左键 拍照　·　滚轮 变焦　·　WASD 沿轨　·　P 手机　·　Tab 释放鼠标','Click photo · Scroll zoom · WASD rail · P phone · Tab cursor'):tr('Tab 接管镜头　·　空格 拍照　·　P 手机　·　F2 调试','Tab mouse look · Space photo · P phone · F2 assist'))
 root.querySelectorAll('#nav button').forEach((b,i)=>{b.classList.toggle('on',zone===i);b.classList.toggle('taken',!day&&!!refs[i]);b.classList.toggle('nextRoom',i===nextRoom&&zone!==i&&!busy&&!ready()&&!level)})
 root.querySelectorAll('.views button').forEach(b=>b.classList.toggle('on',b.dataset.k===view))
 if(view==='map')root.querySelectorAll('#map button').forEach((b,i)=>{let unit=Math.min(innerHeight/21.6,innerWidth/30.6);b.style.left=innerWidth/2+[-4,4,0,-4,4,-10.8,10.8][i]*unit+'px';b.style.top=innerHeight/2+[-5,-5,0,5,5,0,0][i]*unit+'px'})
 const showRoute=view==='lens'&&!drawer&&(axis('d','a')||axis('w','s')||moving())
 $('route').hidden=!showRoute
 if(showRoute)$('lines').setAttribute('transform','rotate('+yaw*180/Math.PI+') translate('+(-motor.x)+' '+(-motor.z)+')')
 let note=view==='lens'&&!drawer&&fov<34&&!moving()?handwriting():''
 $('reading').hidden=!note;put('reading',note)
 syncInbox()
 $('inbox').parentElement.classList.toggle('urgent',waiting&&deadline<=10)
 if(!drawer&&job<3&&!ready())put('clock',(day?tr('剩余机会 ','Chances ')+safe+'/6　':'')+(job===1?tr('P 看工单','P · Orders'):tr('距派单 ','Work ')+(mailAt>elapsed?time(mailAt-elapsed):tr('待接收','soon'))))
 if(job===2)put('typing',deferred?tr('约好稍后回复 ','Next message ')+time(mailAt-elapsed):tr('周经理正在输入…','Typing…'))
 if(drawer==='phone')put('deadline',waiting?tr(job===5?'请重新核对  ':'待回复  ','Reply in  ')+time(deadline):'')
}
// The feed target holds the same exposure as the viewfinder. Replay only
// the final pass, without drawing the whole room and its mirrors again.
function snapshot(onEncoded=null,shot=null){
 if(onEncoded)replayFeed();else draw()
 const c=onEncoded&&typeof OffscreenCanvas!=='undefined'?new OffscreenCanvas(1,1):document.createElement('canvas')
 const scale=Math.min(1,1440/canvas.width,960/canvas.height)
 c.width=Math.round(canvas.width*scale);c.height=Math.round(canvas.height*scale)
 const ctx=c.getContext('2d')
 ctx.imageSmoothingQuality='high'
 ctx.drawImage(canvas,0,0,c.width,c.height)
 // Keep synchronous canvas readbacks out of the press and send handlers.
 if(!onEncoded)return c.toDataURL('image/jpeg',.92)
 if(c.convertToBlob){c.convertToBlob({type:'image/jpeg',quality:.92}).then(onEncoded,()=>onEncoded(null));return}
 c.toBlob(blob=>onEncoded(blob||null),'image/jpeg',.92)
}
let exposure=0,feedReady=false,proof=null,proofRoom=-1
function saveRoom(){
 const album=refs,i=zone,token=++exposure
 notify(tr('正在保存照片…','Saving…'))
 function finish(url){
  if(album!==refs||exposure!==token)return
  exposure=0
  if(url&&album[i]){
   proof=url;proofRoom=i
   if(mode==='pause'){drawer='proof';return}
   if(mode==='play')open('proof')
   return
  }
  if(url){album[i]=url;cacheRoom(i,url)}
  if(mode!=='play')return
  notify(url?rooms()[i]+tr(' · 已保存，按 R 重拍',' · Added to album'):tr('未能保存，请重拍。','Please retake.'))
  if(drawer==='album'||drawer==='mum')tray()
  sync()
 }
 snapshot(blob=>{
  if(!blob){finish(null);return}
  const reader=new FileReader()
  reader.onload=()=>finish(reader.result);reader.onerror=()=>finish(null)
  reader.readAsDataURL(blob)
 })
}
async function tinyPrint(blob,shot){
 try{
  const image=await createImageBitmap(blob,{resizeWidth:480,resizeQuality:'medium'})
  const bitmap=new OffscreenCanvas(360,234),ctx=bitmap.getContext('2d')
  const ratio=Math.max(360/image.width,234/image.height)
  ctx.drawImage(image,(360-image.width*ratio)/2,(234-image.height*ratio)/2,image.width*ratio,image.height*ratio)
  image.close()
  const jpeg=await bitmap.convertToBlob({type:'image/jpeg',quality:.84})
  const r=new FileReader()
  r.onload=()=>{shot.print=r.result;if(shot.collected)completePrint(shot.id,shot.collected,r.result)}
  r.readAsDataURL(jpeg)
 }catch{}
}
function develop(id){
 const album=photos,shot={id,src:''}
 pending=shot
 const preserve=!used&&!dev&&!finds.has(id)
 snapshot(blob=>{
  if(blob&&preserve)tinyPrint(blob,shot)
  if(!blob||photos!==album||mode!=='play'&&mode!=='pause')return
  const result=pending===shot?shot:album.find(p=>p.id===id)
  if(!result)return
  result.src=URL.createObjectURL(blob);previews.add(result.src)
  const image=document.querySelector('.photoMsg img[data-id="'+id+'"]')
  if(image)image.src=result.src
 },shot)
 open('send')
}
function shoot(){
 if(sample){notify(tr('预览中，返回游戏后可以拍照。','Exit preview to shoot.'));return}
 if(mode!=='play'||drawer)return
 if(exposure||!feedReady)return
 if(view!=='lens'||moving()||axis('d','a')||axis('w','s')){notify(tr('等镜头停稳，回到取景画面再拍。','Stop the camera and use the feed.'));return}
 if(ready()&&day){finishDay();return}
 if(pending){open('send');return}
 if(day&&!seconds)return
 if(proof||mode!=='play')return
 const id=day?photoHit():0
 tone(126,.066,.072,'triangle');setTimeout(()=>tone(477,.073,.029),68)
 if(!reduceMotion.matches)$('flash').animate([{opacity:0},{opacity:.46,offset:.24},{opacity:0}],{duration:178})
 if(!day){saveRoom();return}
 if(!id){errorsHere++;tries++;if(!guard)seconds=Math.max(0,seconds-3);notify(tr('框内没拍到变化。把物件放在中央再试。','No change in the frame. Centre the object.')+(guard?'':'  −3s'));return}
 if(photos.some(p=>p.id===id)){notify(tr('这张已经发给妈妈了。','Already sent to Mum.'));return}
 develop(id)
}
function send(care){
 if(!pending)return
 const photo=Object.assign(pending,{care,when:stamp(day,elapsed),due:now+(pick(pending.id).risk?1.18:1.76)});photos.push(photo);pending=null
 level=search=leadId=errorsHere=0;quiet=5;if(care)trust++
 if(pick(photo.id).risk&&!sisTopics.has(photo.id)){
  if(sisPending)receiveSister()
  sisTopics.add(photo.id)
  sisLog.push([true,tr(sisterQuestions[photo.id-1],'Ning, please check this now.'),photo.when,photo.id])
  sisPending={reply:tr(siblingAnswers[photo.id-1],'I’m on my way.'),at:now+1.4}
 }
 open('mum');tone(655);lab()
 if(!used&&!dev&&collect(photo,day)){
  photo.collected=finds.get(photo.id)
   const n=finds.size,room=pick(photo.id).zone
  const title=({1:tr('第一针','First stitch'),14:tr('穿针引线','Threading'),28:tr('灯下针脚','Stitches by lamplight'),56:tr('缝起时光','Full album')})[n]
  notify((title||tr('新收录','New entry'))+'　'+rooms()[room]+' '+count(room)+'/8　·　'+tr('相册 ','Collection ')+n+'/56'+(storageLost?tr('　仅本窗口','　Session only'):''),3)
  if(title||count(room)===8)setTimeout(()=>tone(983,.35,.025),130)
 }
}
function phoneUpdates(){
 if(screens.includes(drawer)&&!['line','picture','library'].includes(drawer))tray()
}
function ring(){
 if(call.state!=='waiting')return
 call.state='ring';call.at=elapsed
 renderRing()
 tone(604,.17,.028);tone(762,.23,.018);phoneUpdates();sync()
}
function renderRing(){
 const c=incident(day,en)
 if($('ring8'))$('ring8').innerHTML=person('call',c[0].slice(0,1))+'<span>'+c[0]+'<small>'+tr('按 Y 接听 · P 手机','Incoming · P')+'</small></span>'+btn('decline',tr('稍后','Later'))+btn('line',tr('接听','Pick up'))
}
function callTick(){
 if(call.state==='waiting'&&!drawer&&!moving()&&!pending&&!ready()&&((done()>=[1,2,1,2,1,2,3,1][day])||elapsed>=[35,38,16,27,14,39,32,17][day]))ring()
 if(call.state==='ring'&&elapsed-call.at>15){call.state='missed';phoneUpdates()}
}
function favorShot(){
 if(!task.active||task.done||drawer||sample||mode!=='play')return
 const z=+incident(day,en)[9]
 if(moving()||!feedReady)return
 if(zone!==z||view!=='lens'){move(z);return}
 if([3,6].includes(day)&&!localLights[z]){notify(tr('姐姐想看开灯的样子，按 L 开灯。','Press L to switch on the light.'));return}
 const photo=snapshot()
 task.done=true;task.active=false
 sisLog.push([true,tr(['门口就这么宽，放得下吗？','柜子是想放缝纫机旁边吗？','书桌旁边就剩这么点地方。','灯开了，你看切菜那边亮不亮？','你看这张桌子，咱们挤一挤能坐下吗？','窗户在床头这边。你转给师傅看看。','我把灯打开了。是不是一坐下就挡光？','客厅现在这样，够亮吗？'][day],'Here’s the photo.'),stamp(day,elapsed),-9])
 task.src=photo
 if(sisPending)receiveSister()
 sisPending={reply:errands[day][1+2*Number(en)],at:now+1.2}
 if(day&&!ready())seconds+=15
 tone(286,.1);open('sis')
 notify(tr(day&&!ready()?'姐姐接手巡看 · 多了 15 秒':'照片已发给姐','Sent to Ning'))
}
function open(which){
 if(drawer==='line'&&call.pick<0&&which!=='line')call.state='missed'
 if(which==='line'&&call.pick<0)call.state='connected'
 if(which==='ticket')readJob=true
 if(which==='sis')sisRead=true
 if(which==='phone'){readJob=true;if(!job&&mode==='play'&&!sample){arriveMail();readJob=true}}
 if(which==='mum'||which==='send'){readFamily=true;which=pending?'send':'mum'}
 drawer=which;keys.clear()
 if(drawer){holdView();cursor()}
 tray();sync()
 if(!drawer)capture()
}
function promptFor(e){
 if(en)return e.risk?'Mum, keep clear. I’ll get help.':'I noticed this, Mum. Tell me about it.'
 return prompts[e.id-1]
}
function shortFor(e){
 return tr(briefPrompts[e.id-1],e.risk?'Please wait for Ning, Mum.':'I’ll call you after work, Mum.')

}
function conversation(photo){
 const e=pick(photo.id)
 return [[true,photo.care?promptFor(e):shortFor(e),photo.when],[false,mumReply(e,photo.care,tr),photo.received||photo.when]]
}
function sisterChoices(){
 const choices=[],line=ning[day],lastPhoto=pending||photos.at(-1),e=lastPhoto&&pick(lastPhoto.id)
 if(e&&!sisTopics.has(e.id)){
  choices.push([e.id,tr(sisterQuestions[e.id-1],name(e)+' — can you check?'),tr(siblingAnswers[e.id-1],'I’ll check with Mum and get back to you.')])

 }
 // Both lines answer the same message. Sending one retires its alternative.
 if(!sisTopics.has(-1)&&!sisTopics.has(-3)&&!(day===0&&ready()))for(const j of [1,3])choices.push([-j,tr(line[j],j===1?'I’ll come by after work.':'Can you sit with her for a bit?'),tr(line[j+1],j===1?'Call me when you get here.':'I can call her now.')])
 return choices
}
function askSister(index){
 if(drawer!=='sis'||sisPending)return
 const option=sisterChoices()[index];if(!option)return
 const [topic,line,reply]=option
 sisTopics.add(topic);sisLog.push([true,line,stamp(day,elapsed),topic])
 sisPending={reply,at:now+1.35+Math.min(1.3,reply.length*.024)}
 tray()
}
function receiveSister(){
 if(!sisPending)return
 sisLog.push([false,sisPending.reply,stamp(day,elapsed)])
 sisPending=null;sisRead=drawer==='sis'
 if(sisRead)tray();else{phoneUpdates();syncInbox();tone(702,.12,.018)}
}
function tray(){
 if(!$('tray'))return
 const box=$('tray')
 const wasPhone=box.querySelector('.device')
 const appScroll=wasPhone?.querySelector('.appBody')?.scrollTop||0
 box.classList.toggle('switching',!!wasPhone)

 if(!drawer){box.innerHTML='';return}
 if(drawer==='proof'){
  box.innerHTML='<section class="proof"><header>'+rooms()[proofRoom]+tr('　·　选一张留作对照','　·　Choose a reference')+'</header><div>'+['keepOld','useNew'].map((k,j)=>btn(k,'<img><span>'+[tr('保留原照　Esc','Keep original　Esc'),tr('换成新照　Enter','Use new　Enter')][j]+'</span>')).join('')+'</div>'+btn('again',tr('取消新照，继续取景　R','Cancel and reframe　R'))+'</section>'
  const pics=box.querySelectorAll('img');pics[0].src=refs[proofRoom];pics[1].src=proof
  return
 }
 if(drawer==='album'){
 box.innerHTML='<section class="album"><header><b>'+tr('第一天的家','Day one')+'</b>'+btn('close','×')+'</header><div class="grid">'+rooms().map((r,i)=>btn('ref'+i,(refs[i]?'<img data-room="'+i+'">':'<i>—</i>')+'<span>'+r+'</span>')).join('')+'</div></section>'
 box.querySelectorAll('img[data-room]').forEach(el=>{
  const i=+el.dataset.room
  if(albumImages[i])el.replaceWith(albumImages[i])
  else el.src=refs[i]
 })
 return
 }
 if(drawer.startsWith('ref')){
 let z=+drawer.at(-1)
 box.innerHTML='<section class="album single"><header>'+btn('album','‹　'+tr('相册','Album'))+'<b>'+rooms()[z]+'　/　01</b>'+btn('close','×')+'</header><img>'+btn('room'+z,day?tr('前往房间','Go to room'):tr('重新取景　·　原照会保留','Reframe · original kept'),'gold')+'</section>'
 const image=box.querySelector('img')
 if(albumImages[z])image.replaceWith(albumImages[z])
 else image.src=refs[z]
 return
 }
 const choice=(k,n,t)=>btn(k,'<kbd>'+n+'</kbd><span>'+t+'</span>','choice'+(k==='select'+orderPick?' picked':''))
 const timeNow=stamp(day,elapsed,true)
 if(screens.includes(drawer)){
  const last=photos.at(-1)
  const page=phoneApp({tr,btn,choice,drawer,day,en,rooms:rooms(),refs,record,job,messages,sisLog,photos,pending,work,assignment,readFamily,sisRead,localLights,drapes,call,task,selected:orderPick,result,late:result==='late'&&!readJob,time:timeNow,index:photoIndex,zones:photos.map(p=>pick(p.id).zone),lastMum:last?conversation(last)[last.due?0:1][1]:!day&&ready()?breakfastReply():dialogue(day,said).at(-1)})
  box.innerHTML='<section class="phone device app-'+drawer+'" role="dialog" aria-label="'+tr('陈远的手机','Phone')+'">'+bar(timeNow)+page+(drawer==='desk'||drawer==='line'?'':dock(btn,tr))+'</section>'
  if(drawer==='desk'||drawer==='line')box.querySelector('.device').prepend(wallpaper)
  if(wasPhone?.classList.contains('app-'+drawer)&&box.querySelector('.appBody'))box.querySelector('.appBody').scrollTop=appScroll
  if(drawer==='desk'&&!day)box.insertAdjacentHTML('beforeend','<section class="coach8"><small>'+tr('陈远的手机','Yuan’s phone')+'</small><h2>'+tr('电话响了，按 Y 接听','Take a call')+'</h2><p>'+tr('没接到也没关系。今天结束前，点「电话」就能打回去。','Tap a notification. Missed a call? Open the green phone icon to call back.')+'</p><p>'+tr('周经理找你时，打开「维修工单」查资料。想帮姐拍张照，就点「家居」。','Check Orders for your job. Open Home for Ning’s photo request.')+'</p><small>'+tr('按 P 收起手机，接着拍房间。','P · Back to camera')+'</small></section>')
  box.querySelectorAll('[data-slot]').forEach(el=>{const i=+el.dataset.slot;const src=i<7?refs[i]:photos[i-7]?.src;if(src)el.src=src})
  return
 }
 const sister=drawer==='sis',boss=drawer==='phone',draft=drawer==='send',waiting=waitingJob()
 const daylabel=(n)=>tr('12 月 '+(7+n)+' 日　'+['周一','周二','周三','周四','周五','周六','周日','周一'][n],'Dec '+(7+n))
 const escapeText=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
 const bubble=(me,text,when='')=>'<div class="bubble '+(me?'mine':'theirs')+'" title="'+escapeText(when)+'">'+escapeText(text)+'</div>'
 const firstAlbum=()=>bubble(true,tr('妈，家里都拍好了。','All done, Mum.'))+bubble(false,breakfastReply())
 const greeting=d=>(d?'':beforeBreakfast().map((t,i)=>bubble(i===1,t)).join(''))+dialogue(d,d===day?said:record.find(r=>r.day===d)?.said??0).map((line,i)=>bubble(i===1,line)).join('')+(d===0&&day>0?firstAlbum():'')
 const past=record.filter(r=>r.day<day&&r.day>=0).map(r=>{
  let body=sister?(r.sister||[]).map(([me,t,when,id])=>(id>0?'<small>'+rooms()[pick(id).zone]+' · '+name(pick(id))+'</small>':'')+bubble(me,t,when)).join(''):boss?(r.thread||[]).map(([me,t,when])=>bubble(me,t,when)).join(''):greeting(r.day)+(r.dialog||[]).map(([me,t,when])=>bubble(me,t,when)).join('')
  return body?'<small>'+daylabel(r.day)+'</small>'+body:''
 }).join('')
 let feed=past+'<small class="chatDate">'+daylabel(day)+'　'+stamp(day,0,true)+'</small>',foot=''

 if(sister){
  feed+=sisLog.map(([me,t,when,id])=>{
   const shot=id>0&&(id===pending?.id?pending:photos.find(x=>x.id===id))
   const image=id===-9&&task.src?'<figure class="photoMsg"><img src="'+task.src+'"></figure>':shot?'<figure class="photoMsg"><img data-id="'+id+'" '+(shot.src?'src="'+shot.src+'"':'')+'><figcaption>'+rooms()[pick(id).zone]+' · '+name(pick(id))+'</figcaption></figure>':''
   const source=sisLog.find(r=>r[3]===-7)
   const quote=source&&(id===-1||id===-3)?'<div class="quoted81">'+escapeText(source[1])+'</div>':''
   return quote+image+bubble(me,t,when)+(id===-8&&!task.done?btn('devices',tr('打开家居，替姐拍照　›','Open Home　›'),'taskLink'):'')
  }).join('')
  const options=sisterChoices()
  foot=sisPending?'<p>'+tr('姐姐正在输入…','Ning is typing…')+'</p>':options.length?options.map(([topic,line],j)=>(topic===-1?'<small class="topic81">'+tr('回复姐 · '+ning[day][0],'Reply to Ning')+'</small>':'')+choice('ask'+j,j+1,line)).join(''):btn('close',tr('收起手机','Put away'),'return')
 }else if(boss){
  feed+=messages.map(([me,t,when])=>bubble(me,t,when)).join('')
  if(!messages.length)feed+='<div class="quiet">'+tr('今天 · '+assignment[day],'Today · Repair desk')+'</div>'
  if(waiting){
   let opts=job===5?[8]:job===1?[2,4]:day%2?[10,8]:[8,10]
   foot='<small id="deadline"></small>'+(job===1?opts.map((i,j)=>choice('reply'+i,j+1,work[day][i+Number(en)])).join(''):btn('ticket',tr('核对工单，回复周经理　›','Review and reply　›'),'primary8'))
  }else if(job===2)foot=(deferred?btn('call',tr('现在有空了','Ready now')):'')+'<p id="typing">'+tr('周经理正在输入…','Typing…')+'</p>'
  else if(job===4)foot='<p class="jobResult '+result+'">'+(result==='late'?tr('周经理已经接手','Zhou took over'):workOk?tr('已处理','Delivered on time'):tr('已改好','Corrected · rework logged'))+'</p>'
  else foot='<p>'+tr('暂时没有新消息','No assignment yet.')+'</p>'
 }else{
  feed+=greeting(day)
  if(day===0&&ready())feed+=firstAlbum()
  for(let photo of photos){
   if(photo.src!==undefined)feed+='<figure class="photoMsg"><img data-id="'+photo.id+'" '+(photo.src?'src="'+photo.src+'"':'')+'><figcaption>'+rooms()[pick(photo.id).zone]+' · '+name(pick(photo.id))+'</figcaption></figure>'
   for(let [me,t,when] of conversation(photo)){
    if(!me&&photo.due)feed+='<small data-wait="'+photo.id+'">'+tr('妈妈正在输入…','Typing…')+'</small>'
    else feed+=bubble(me,t,when)
   }
  }
  if(draft){
   const e=pick(pending.id)
   feed+='<figure class="photoMsg draft"><img data-id="'+pending.id+'" '+(pending.src?'src="'+pending.src+'"':'')+'><figcaption>'+rooms()[e.zone]+' · '+name(e)+'</figcaption></figure>'
   foot='<div class="draftbar"><span>'+(e.risk?(sisTopics.has(e.id)?tr('姐姐已收到 · 回复妈妈','Ning notified · reply to Mum'):tr('发给妈妈 · 同时请姐姐到场','Mum + alert Ning')):tr('发给妈妈','Send to Mum'))+'</span>'+btn('discard',seconds?tr('重拍','Retake'):tr('放弃这张','Discard'))+'</div>'+choice('care',1,promptFor(e))+choice('correct',2,shortFor(e))
  }else foot=ready()&&job!==4?btn('ticket',tr('查看维修工单','View order'),'return'):btn('close',ready()?tr('收起手机，按回车结束今天','Close · Enter to finish'):tr('继续看家里  →','Back to camera →'),'return')
 }
 const who=sister?'sis':boss?'zhou':'mum'
 const nav=header(person(who,boss?tr('周','Z'):'')+(sister?tr('姐','Ning'):boss?tr('周经理','Zhou'):tr('妈妈','Mum')),'inbox',tr,btn)
 const tab=(key,title,id)=>btn(key,title+'<b id="'+id+'"></b>',drawer===key||draft&&key==='mum'?'active':'')
 const switcher='<div class="switch8">'+tab('mum',tr('妈妈','Mum'),'familyDot')+tab('sis',tr('姐','Ning'),'sisDot')+tab('phone',tr('周经理','Zhou'),'workDot')+'</div>'
 const inner=bar(timeNow)+nav+switcher+'<button id="workFlag" data-k="phone" hidden aria-live="polite"><span><strong id="flagWho"></strong><b id="flagWhen"></b></span><span id="flagText"></span></button><div class="thread">'+feed+'</div><div class="replies">'+foot+'</div>'+dock(btn,tr)
 let phone=box.querySelector('.chat8')
 const old=phone?.querySelector('.thread')
 const reading=old&&phone.dataset.chat===drawer&&old.scrollHeight-old.scrollTop-old.clientHeight>32
 const scroll=reading?old.scrollTop:Infinity
 if(!phone){box.innerHTML='<section class="phone device chat8" role="dialog"></section>';phone=box.querySelector('.phone')}
 phone.dataset.chat=drawer;phone.dataset.who=who
 phone.classList.toggle('sibling',sister);phone.classList.toggle('business',boss);phone.classList.toggle('composing',draft);const layout=document.createElement('template');layout.innerHTML=inner
 // Retain decoded photos while changing the draft into a sent message.
 if(old)for(const pic of old.querySelectorAll('img[data-id]')){
  const slot=layout.content.querySelector('img[data-id="'+pic.dataset.id+'"]')
  if(slot&&slot.getAttribute('src')===pic.getAttribute('src'))slot.replaceWith(pic)
 }
 phone.replaceChildren(layout.content);syncInbox()
 const thread=phone.querySelector('.thread');thread.scrollTop=reading?scroll:thread.scrollHeight
}
function refreshReplies(){
 const thread=root.querySelector('.phone .thread');if(!thread)return
 const stick=thread.scrollTop+thread.clientHeight>=thread.scrollHeight-32
 for(const el of thread.querySelectorAll('[data-wait]')){
  const p=photos.find(c=>c.id===+el.dataset.wait)
  if(!p||p.due)continue
  const [,line,time]=conversation(p)[1],msg=document.createElement('div')
  msg.className='bubble theirs justIn';msg.textContent=line;msg.title=time;el.replaceWith(msg)
 }
 if(stick)thread.scrollTop=thread.scrollHeight
}
function workMessage(me,text){
 messages.push([me,text,stamp(day,elapsed)])
}
function syncInbox(){
 const active=waitingJob(),late=result==='late'&&!readJob
 put('familyDot',pending?tr('待发','Draft'):!readFamily?'1':'')
 put('sisDot',!sisRead?'1':'')
 put('workDot',active?(readJob?tr('待回','Due'):'1'):late?'1':'')
 const flag=$('workFlag')
 if(!flag)return
 const thread=flag.hidden&&(active||late)?root.querySelector('.phone .thread'):null
 const follow=thread&&thread.scrollTop+thread.clientHeight>=thread.scrollHeight-24
 flag.hidden=!(active||late)
 if(flag.hidden)return
 flag.classList.toggle('soon',active&&deadline<=10)
 put('flagWho',tr('周经理 · '+assignment[day],'Zhou · Repair desk'))
 put('flagText',messages.at(-1)?.[1]||'')
 put('flagWhen',late?tr('已转交','Reassigned'):drawer==='phone'?time(deadline):tr('已暂停 ','Paused ')+time(deadline))
 if(follow)thread.scrollTop=thread.scrollHeight
}
function refreshJob(sound=true){
 if(sound){tone(838,.16,.027);setTimeout(()=>tone(1090,.19,.022),105)}
 if(drawer==='phone'||drawer==='ticket')tray();else phoneUpdates()
 sync()
}
function arriveMail(){
 if(job!==0&&job!==2)return
 const first=job===0
 job=first?1:3;warned=false;readJob=drawer==='phone'
 deadline=first?65:deferred?68:55;quiet=5
 let lead=first&&overdue()?tr('昨天那单'+(record.find(r=>r.day===day-1)?.result==='late'?'我替你处理了。今天要是走不开，早点跟我说。':'咱们改过一回。今天发出去之前再对一眼。'),'Double-check everything after yesterday. '):''
 if(lead)workMessage(false,lead)
 workMessage(false,work[day][(first?0:6)+Number(en)])
 refreshJob()
}
function takeOver(){
 if(job===4)return
 job=4;result='late';workOk=false;readJob=drawer==='phone'
 workMessage(false,tr(transfer[day],'Lin is taking this over. I need an explanation tomorrow.'))
 refreshJob()
}
function updateWork(dt){
 if(job===4||freeze||document.hidden)return
 if(job===0||job===2){
  if(((ready()&&job===0)||elapsed>=mailAt)&&(!quiet||ready()||drawer==='phone'||drawer==='sis'||drawer==='mum'||drawer==='send')&&(!moving()||!!drawer))arriveMail()
  return
 }
 if(drawer&&!['phone','ticket'].includes(drawer))return
 deadline=Math.max(0,deadline-dt)
 if(!deadline){takeOver();return}
 if(!warned&&deadline<=10){
  warned=true
  workMessage(false,tr(job===5?'小陈，你再核对一下，等你回话呢。':hurry[day],'Ten seconds. Confirm now or I will reassign it.'))
  refreshJob()
 }
}
function respond(i){
 if(!(job===1?[2,4]:job===3?[8,10]:job===5?[8]:[]).includes(i))return
 workMessage(true,work[day][i+Number(en)])
 if(job===1){
  deferred=i===4;job=2;mailAt=elapsed+(deferred?20:2.8)
  if(deferred)workMessage(false,tr(insist[day],'Sure, I’ll give you a bit more time.'))
 }else if(i===10){
  job=5;deadline=30;warned=false;result='redo'
  workMessage(false,tr(review[day],'That answer is incorrect. Recheck it and resubmit now.'))
 }else{
  workOk=job===3;job=4
  if(workOk){result='ok';jobs++}
  workMessage(false,tr(confirmed[day],'Got it. I’ll take it from here.'))
 }
 refreshJob(false);tone(539)
}
function finishDay(){
 if(exposure||proof)return
 if(pending){open("send");return}
 if(!ready()&&(!day||seconds>0))return
 if(job!==4&&!(dev&&(guard||freeze))&&(!day||seconds>0)){
 open('phone');return
 }
 if(job!==4&&!dev)takeOver()
 let missed=ids.filter(id=>!photos.some(p=>p.id===id))
 if(!guard)safe=Math.max(0,safe-missed.length)
 if(!safe){end('B');return}
 if(sisPending)receiveSister()
 drawer='';mode='recap'
 record.push({day,said,call:{...call},favor:task.done,photos:photos.map(p=>p.id),missed,work:job===4,ok:workOk,result,thread:messages.slice(),sister:sisLog.map(([me,t,when,id])=>[me,t,when,id]),dialog:photos.flatMap(conversation)})
 checkpoint();recap()
}
function recap(){
 const r=record.at(-1)
 const noted=photos.find(p=>pick(p.id).risk)||photos.at(-1)
 const obj=noted&&pick(noted.id)
 const exchange=noted?(obj.risk?[sisterQuestions[obj.id-1],siblingAnswers[obj.id-1]]:conversation(noted).map(m=>m[1])):null
 const line=noted?tr('我　'+exchange[0]+'<br>'+(obj.risk?'姐':'妈')+'　'+exchange[1],obj.risk?'Ning will check at home.':mumReply(obj,noted.care,tr)):day?'':tr('妈　','Mum · ')+breakfastReply()
 const workLine=r.thread.length?'<p class="after">'+tr('维修站 · '+assignment[day],'Repair desk')+'　“'+r.thread.at(-1)[1]+'”</p>':''
 const c=incident(day,en)
 const callNote=call.pick<0?'':'<p class="echo">'+(day===7?c[5+3*call.pick]:c[0]+' · '+c[1]+'<br>'+tr('我　','Me · ')+c[3+3*call.pick])+'</p>'
 const missed=r.missed.length?'<p>'+tr('没来得及看　','Missed　')+r.missed.map(id=>rooms()[pick(id).zone]+' · '+name(pick(id))).join(' / ')+'</p>':''
 const next=day===7?tr('关掉相机，回家　→','Switch off and go home →'):tr('12 月 '+(8+day)+' 日　→','Dec '+(8+day)+' →')
 panel(days[day][+en],'<p class="entry">'+days[day][2+Number(en)]+'</p>'+
  (line?'<p class="echo">'+line+'</p>':'')+callNote+workLine+missed+
  '<div class="summary">'+tr('照片 ','Photos ')+done()+'/'+total()+'　'+tr('派工无误 ','On target ')+jobs+'/'+(day+1)+'　'+tr('剩余机会 ','Chances ')+safe+'/6</div>'+
  (day?'':'<p class="tip">'+tr('明天起，按 Q 对照原图，H 看提示。每漏拍一处少一次机会，用完就得提前回家。','Tomorrow, press Q for these photos or H for a hint.')+'</p>')+
  (diskError?'<p>'+tr('空间不足或存储已关闭，进度只保存在当前窗口。','Progress is available in this window only.')+'</p>':''),
  btn('next',next,'gold')+lang(),tr('陈远　 /　12 月 '+(7+day)+' 日','YUAN　 /　DEC '+(7+day)),'diary')
}
const recall=()=>tr('回家的路上　','On the way home　')+pad(step+1)+' / 06　　　'+tr('机会 ','Chances ')+safe
function memory(){
 toastEnd=0;step=Math.max(0,step);mode='memory';cursor();lab();answer=Math.floor(Math.random()*3);corridor(step,answer)
 const m=memories[step],opts=m[en?3:2].split('|')
 root.innerHTML='<section class="memory"><small>'+recall()+'</small><h2>'+m[+en]+'</h2><p>'+m[4+Number(en)]+'</p><footer>'+[0,1,2].map(i=>btn('pick'+i,(i+1)+'　'+opts[i===answer?2:i<answer?i:i-1])).join('')+'</footer><div id="toast" hidden></div></section>'
 lab()
}
function end(e){
 mode='end';ending=e;drawer='';lab();setDay(e==='C'?[10]:[]);reunion(e==='C');lighting(1,5,[false,true],[])
 const dinner=record.find(r=>r.day===4)?.call?.pick
 const dish=dinner===1?'妈把面团往我跟前一推。“说好你擀皮的，别光坐着。”':dinner===0?'妈拿筷子在鱼肚子上划了一道，把没刺的那块夹给了我。':'妈把一碗面推给我。我拿筷子挑开，底下卧着两个鸡蛋。'
 const [title,body]=e==='A'?tr(['再说一遍','妈问我早饭吃了没。我说：“妈，这会儿该吃晚饭了。”她瞅了我一眼。“我知道。我问你早上吃了没。”'+dish],['One more time','“Did you have breakfast?” Mum asks. I tell her it’s dinnertime. “I know. Did you eat this morning?” She pushes a bowl across the table. Under the noodles I find two eggs.']):
 e==='B'?tr(['钥匙给我吧','姐来开门，一只鞋已经穿好了。她把钥匙交给我，又回头去看厨房。我说，我去看。等我从厨房出来，楼道里响起她下楼的脚步声。好一会儿才听见楼下的门合上。'],['The keys','Ning opens the door with one shoe on. She hands me the keys and glances back at the kitchen. “I’ll check,” I say. When I come back I can hear her on the stairs. A long while later the door downstairs clicks shut.']):
 tr(['坐过来一点','姐吃完饭回来，见妈在给我钉扣子，掏出手机要拍。我伸手去接，妈一把按住我的袖口。“你别动，针还在呢。阿宁，手机搁碗架上，定十秒。你也过来。”'],['A little closer','I put the button on the table. Mum pats the stool. Ning lifts her phone and I reach to take it. Mum catches my cuff. “Stay put this time. Ning, put it on the shelf. Set it for ten seconds. You too, come here.”'])
 panel(title,(e==='B'?'':printPhoto(7))+'<p class="entry">'+body+'</p>',(e==='C'?btn('selfTimer',tr('定好十秒，坐到妈身边','Set the timer and sit down'),'gold'):'')+btn('home',tr('回到标题','Home'),e==='C'?'':'gold')+lang(),tr('家里　 /　相机已关','HOME　 /　CAMERA OFF'),'outcome')
 mountPrint(7)
}
// The last shutter belongs to the family. No camera, microphone or file is opened.
function selfTimer(){
 if(ending!=='C'||!root.querySelector('.outcome'))return
 root.innerHTML='<div class="lastShot"><b></b><p aria-live="polite"></p>'+btn('skip',tr('跳过倒计时','Skip countdown'))+'</div>'
 const stage=root.querySelector('.lastShot'),count=stage.querySelector('b'),line=stage.querySelector('p')
 let lastNumber=11
 const start=performance.now()
 function tick(t){
  if(!stage.isConnected||stage.classList.contains('exposed'))return
  const n=Math.ceil(10-(t-start)/1000)
  if(n<=0){expose();return}
  if(n!==lastNumber){
   lastNumber=n
   count.textContent=pad(n)
   if(n===10)line.textContent=tr('姐把手机搁在碗架上，跑回桌边。','Ning sets the phone on the shelf and hurries back.')
   if(n===7)line.textContent=tr('“阿宁，往我这边挪挪。”','“Ning, a bit closer to me.”')
   if(n===4)line.textContent=tr('“小远，你别又站起来呀。”','“Yuan, stay where you are.”')
   if(n<=3)tone(480,.065,.015)
  }
  requestAnimationFrame(tick)
 }
 function expose(){
  stage.classList.add('exposed')
  tone(126,.066,.06,'triangle')
  stage.innerHTML='<p>'+tr('“妈，你没看镜头。”<br>“我看你俩呢。”','“Mum, you weren’t looking at the camera.”<br>“I was looking at you two.”')+'</p>'+btn('home',tr('回到标题','Home'))
 }
 stage.querySelector('button').onclick=expose
 tick(start)
}
function pause(){
 if(sample){restoreSample();lab()}
 mode='pause';keys.clear();cursor()
 const control=(k,a,v)=>btn(k,'<span>'+a+'</span><b>'+v+'</b>')
 const tips=day?tr('对照第一天的照片，把变化拍给妈妈。','Compare with day one. Send changes to Mum.'):tr('留一张能看清房间的照片。重拍后可对照选片。','Frame each room. Retake to compare two photos.')
 root.innerHTML='<div class="interlude"><section><div class="pauseSheet"><small>12 / '+pad(7+day)+'　　'+stamp(day,elapsed,true)+'　　'+rooms()[zone]+'</small><h2>'+tr('歇一会儿','Intermission')+'</h2><p>'+tr('第 '+(day+1)+' 天　','Day '+(day+1)+'　')+days[day][+en]+'　·　'+done()+' / '+total()+'</p><div class="stitches"></div><p>'+tips+'</p><div class="quick">'+[['1–7',tr('换房间','Rooms')],['Q',tr('相册','Album')],['P',tr('手机','Phone')],[day?'H':'R',day?tr('提示','Hints'):tr('重拍','Retake')],['L',tr('灯光','Light')],['C',tr('窗帘','Curtain')]].map(([k,v])=>'<div><kbd>'+k+'</kbd> '+v+'</div>').join('')+'</div></div><div class="pauseNav">'+btn('resume',tr('继续游戏　　 Esc','Resume　　 Esc'),'continue7')+control('detail',tr('画面','Graphics'),economical?tr('流畅','Fast'):tr('高清','High'))+control('tips',tr('自动提示','Auto hints'),assistOn?tr('开','On'):tr('关','Off'))+control('mute',tr('声音','Sound'),muted?tr('关','Off'):tr('开','On'))+'<label>'+tr('镜头灵敏度','Look speed')+'<input id="sens" aria-label="Look speed" value="'+sens+'" min=".25" max="2" step=".05" type="range"></label><footer>'+lang()+btn('dev','F2')+btn('home',tr('回到标题','Title'))+'</footer></div></section></div>'
 $('sens').oninput=e=>sens=+e.target.value
}
const desk=document.createElement('aside');document.body.append(desk)
// The preview is a temporary overlay, independent of the saved eight-day schedule.
let sample=0,previousFreeze=false,sampleZoom=0,beforeZoom=57
function restoreSample(){
 if(!sample)return
 sample=0;sampleZoom=0;zoom=beforeZoom;freeze=previousFreeze;setDay(ids);sync()
}
function lab(){
 desk.hidden=!dev;
 if(mode!=='play')restoreSample()
 if(dev&&sample){
  desk.innerHTML='<header><b>'+tr('单项预览','Preview')+'　'+pad(sample)+' / 56</b>'+btn('backSample',tr('返回游戏','Back'))+'</header><p>'+rooms()[pick(sample).zone]+' · '+name(pick(sample))+'</p><div>'+btn('prevSample','‹ '+tr('上一个','Previous'))+btn('nextSample',tr('下一个','Next')+' ›')+'</div><div>'+btn('detailSample',tr('近看','Detail'))+btn('wideSample',tr('看周围','Context'))+'</div><p>'+promptFor(pick(sample))+'</p><p>'+tr('妈妈　','Mum　')+tr(pick(sample).reply,pick(sample).replyEn)+'</p>'
  return
 }
 if(!dev)return
 desk.innerHTML='<header><b>F2　'+tr('开发者辅助','Developer')+'</b>'+btn('fold',fold?'＋':'−')+'</header>'+(fold?'':'<div>'+btn('freeze',tr('停表','Freeze'),freeze?'on':'')+btn('guard',tr('保护','Guard'),guard?'on':'')+btn('assist',tr('完成今天','Clear day'))+'</div><select id="stage">'+days.map((e,i)=>'<option value="'+i+'" '+(i===day?'selected':'')+'>'+pad(i+1)+' '+e[+en]+'</option>').join('')+'</select>'+btn('jump',tr('跳转','Go'))+'<div class="list">'+(mode==='memory'?tr('选择 ','Keep ')+(answer+1):!day?tr('第一天没有变化，拍七个房间。','No changes. Photograph seven rooms.'):ids.map(i=>btn('aim'+i,(photos.some(x=>x.id===i)?'✓ ':'')+rooms()[pick(i).zone]+' · '+name(pick(i)))).join(''))+'</div>'+(mode==='play'?'<div class="samples"><select id="sample">'+events.map(e=>'<option value="'+e.id+'">'+pad(e.id)+' '+name(e)+'</option>').join('')+'</select>'+btn('showSample',tr('预览','Test'))+'</div>':'')+btn('mem',tr('回廊','Memory'))+['A','B','C'].map(c=>btn('end'+c,c)).join('')+btn('dev',tr('关闭','Close')))
}
function action(k){
 if(!k)return
 if(mode==='story'){
  if(said<0&&/^say[01]$/.test(k)){said=+k.at(-1);tone(516,.1,.02);answerCall()}
  else if(said>=0&&k==='listen')connect()
  return
 }
 if(mode==='play'&&day&&!seconds&&pending&&!['care','correct','discard','pause'].includes(k))return
 if(k==='dev'){
 if(sample)restoreSample()
 if(mode==='home'){dev=true;start();dev=false}
 if(mode==='pause'){mode='play';hud();tray()}
 used=true;dev=!dev;fold=false;releaseMode=dev
 if(!dev){freeze=guard=false;capture()}else cursor()
 lab();return
 }
 if(dev){
 if(sample&&(k==='detailSample'||k==='wideSample')){
  sampleZoom=k==='detailSample'?closeViews[sample-1]:58
  drive(stopFor(sample),target(sample))
  if(motor.distanceTo(nodes[stopFor(sample)])<.01){zoom=sampleZoom;sampleZoom=0}
  return
 }
 if(k==='backSample'){restoreSample();lab();return}
 if(k==='showSample'||k==='prevSample'||k==='nextSample'){
  if(!sample){previousFreeze=freeze;beforeZoom=zoom}
  sample=k==='showSample'?+$('sample').value:(sample+(k==='prevSample'?54:56))%56+1
  freeze=true;view='lens';drawer='';tray();setDay([sample]);zoom=58;sampleZoom=closeViews[sample-1]
  drive(stopFor(sample),target(sample));lab();return
 }
 if(sample&&k!=='pause'&&!k.startsWith('room')&&k!=='lens')return
 if(k==='fold'){fold=!fold;lab();return}
 if(k==='guard'||k==='freeze'){if(k==='guard')guard=!guard;else freeze=!freeze;lab();return}
 if(k==='jump'){day=+$('stage').value;begin();return}
 if(k==='mem'){step=0;memory();return}
 if(k.startsWith('end')){end(k.at(-1));return}
 if(k.startsWith('aim')&&mode==='play'){let id=+k.slice(3);drawer='';tray();view='lens';zoom=58;drive(stopFor(id),target(id));return}
 if(k==='assist'&&mode==='play'){pending=null;if(!day)refs=rooms().map((r,i)=>refs[i]||baseline(i));else photos=ids.map(id=>({id,care:true}));job=4;finishDay();return}
 }
 if(k==='lang'){en=!en;document.documentElement.lang=en?'en':'zh';if(mode==='home')home();else if(mode==='recap')recap();else if(mode==='pause')pause();else if(mode==='end')end(ending);return}
 if(k==='selfTimer'&&mode==='end'){selfTimer();return}
 if(k==='home'){home();return}
 if(k==='guide'){guide();return}
 if(k==='archive'){archive(leaf);return}
 if(mode==='archive'){
  if(k.startsWith('item'))archive(+k.slice(4))
  if(k==='unseen')for(let j=1;j<=56;j++){const i=(leaf+j-1)%56+1;if(!finds.has(i)){archive(i);break}}
  return
 }
 if(k==='start'||k==='continue'){start(k==='continue');capture();return}
 if(k==='next'&&mode==='recap'){if(++day===8){step=0;memory()}else{begin();if(!dev)introduce();capture()}return}
 if(mode==='memory'&&k.startsWith('pick')){
 if(+k.slice(4)===answer){tone(670,.48);if(++step===6)end(trust>=16?'C':'A');else memory()}
 else{if(!guard)safe--;if(!safe)end('B');else{root.querySelector('small').textContent=recall();notify(tr(['那天我在相机后面。','妈嫌钥匙不显眼。','爸总用右胳膊抱我。','那时候我还在上小学。','从灶边走到门口。','妈说他用惯了那只碗。'][step],['Who held the camera?','Mum wanted it easy to spot.','Dad carried me on his right arm.','Seven minutes fast.','From the stove to the door.','The blue bowl.'][step]));tone(176)}}
 return
 }
 if(k==='detail'){toggleDetail();pause();return}
 if(k==='tips'){assistOn=!assistOn;pause();return}
 if(k==='mute'){muted=!muted;pause();return}
 if(k==='resume'){last=performance.now();mode='play';hud();tray();capture();return}
 if(mode!=='play')return
 if(drawer==='proof'&&k!=='pause'){
  if(!['again','keepOld','useNew','close'].includes(k))return
  if(k==='useNew'&&proof){refs[proofRoom]=proof;cacheRoom(proofRoom,proof)}
  proof=null;proofRoom=-1;open('')
  notify(k==='useNew'?tr('已换成新照片','Reference replaced'):tr('已保留原照','Original kept'))
  return
 }
 if(screens.includes(k)){if(k==='line'&&!['missed','ring'].includes(call.state))return;open(k);return}
 if(k==='feed'){view='lens';open('');return}
 if(k==='decline'){if(call.pick<0)call.state='missed';if(drawer)open('recent');else sync();return}
 if(/^talk[01]$/.test(k)&&drawer==='line'&&call.pick<0){
  call.pick=+k.at(-1);call.state='done';tone(440,.08);tray();return
 }
 if(k==='takeOrder'&&drawer==='ticket'){
  if(!job)arriveMail()
  if(job===1)respond(2)
  if(job===2)arriveMail()
  orderPick=0;tray();return
 }
 if(/^select(8|10)$/.test(k)&&drawer==='ticket'&&(job===3||job===5)){
  orderPick=+k.slice(6);tray()
  root.querySelector('.order8 [data-k=dispatch]')?.scrollIntoView({block:'nearest'})
  return
 }
 if(k==='dispatch'&&drawer==='ticket'&&orderPick){
  const decision=orderPick;orderPick=0;respond(decision);open('phone');return
 }
 if(/^pic[0-9]+$/.test(k)){photoIndex=+k.slice(3);open('picture');return}
 if(k==='favor'&&!task.done){
  task.active=true;open('');move(+incident(day,en)[9]);sync();return
 }
 if(k==='cancelFavor'){task.active=false;sync();return}
 if(k==='favorShot'){favorShot();return}
 if(/^(light|curtain)[0-6]$/.test(k)&&drawer==='devices'){
  const i=+k.at(-1),arr=k.startsWith('light')?localLights:drapes
  arr[i]=!arr[i];lighting(i,periods[day],localLights,drapes);tone(372,.07);tray();return
 }
 if(k==='call'&&job===2){arriveMail();return}
 if(k==='discard'){pending=null;open('');return}

 if(/^ask[012]$/.test(k)){askSister(+k.at(-1));return}
 if(['phone','mum','mobile','sis'].includes(k)){
  if(k==='mobile'){open(isPhone(drawer)?'':'desk');return}
  open(k);return
 }
 if(drawer==='send'&&!['care','correct','close','pause'].includes(k))return
 if(k==='pause'){pause();return}
 if(k==='shoot'){shoot();return}
 if(k==='finish'&&ready()){finishDay();return}
 if(k==='close'){open('');return}
 if(k==='care'||k==='correct'){send(k==='care');return}
 if(k.startsWith('reply')){respond(+k.slice(5));return}
 if(k.startsWith('ref')&&!refs[+k.slice(3)])return
 if(k==='album'||k.startsWith('ref')){open(drawer===k?'':k);return}
 if(k==='map'||k==='lens'){feedReady=false;view=k;open('');return}
 if(k.startsWith('room')){move(+k.slice(4));open('');return}
}
const stopFor=id=>id===24?7:stations[pick(id).zone]
function baseline(i){
 let v=cam.position.clone(),q=cam.quaternion.clone(),f=cam.fov
 cam.position.copy(nodes[stations[i]]);cam.lookAt(place(i,0,1.21,i===2?-2.81:-1.16));cam.fov=i===2?73:i>=5?69:62;cam.updateProjectionMatrix()
 let url=snapshot();cam.position.copy(v);cam.quaternion.copy(q);cam.fov=f;cam.updateProjectionMatrix();return url
}
document.onclick=e=>{const k=e.target.closest('button')?.dataset.k;if(k){sound();action(k)}}
canvas.onmousedown=e=>{if(mode!=='play')return;if(drawer){action('close');return}sound();if(e.button===2){releaseMode=true;cursor()}else if(locked()||failed&&canAim())shoot();else{releaseMode=false;capture()}}
canvas.oncontextmenu=e=>e.preventDefault()
window.onmousemove=e=>{if(!canAim()||!locked()&&!(failed&&e.target===canvas))return
 const age=performance.now()-lockAt
 if(!e.movementX&&!e.movementY)return
 if(age<72)return
 // Pointer lock can deliver its initial recenter delta late under load.
 if(firstMotion&&Math.hypot(e.movementX,e.movementY)>150)return
 firstMotion=false
 if(Math.abs(e.movementX)>innerWidth*.72||Math.abs(e.movementY)>innerHeight*.72)return
 const z=.00235*sens*fov/57;pan(-e.movementX*z,-e.movementY*z)}
window.onwheel=e=>{if(mode==='play'&&!drawer&&view==='lens'&&!(e.target instanceof Node&&desk.contains(e.target)))zoom=Math.max(8.5,Math.min(78,zoom*Math.exp(Math.max(-.95,Math.min(.95,e.deltaY*.00161)))))}
window.onkeydown=e=>{
 if(mode==='loading')return
 let k=e.key.toLowerCase();if(e.target.closest('select,input')&&!['escape','f2','tab'].includes(k))return
 if(['f2','tab',' ','enter'].includes(k))e.preventDefault();if(e.repeat)return;sound()
 if(mode==='end'&&['enter',' '].includes(k)){
  const button=root.querySelector('[data-k=selfTimer],[data-k=skip],[data-k=home]')
  button?.click();return
 }
 if(mode==='story'){
  if(k==='tab'){
   const options=[...root.querySelectorAll('.opening footer button')]
   const i=options.indexOf(document.activeElement)
   options[(i<0?(e.shiftKey?options.length-1:0):i+options.length+(e.shiftKey?-1:1))%options.length]?.focus()
  }else if(said<0&&['enter',' '].includes(k))document.activeElement?.closest('.opening footer button')?.click()
  else action(said<0?'say'+(+k-1):['enter','p',' '].includes(k)?'listen':'')
  return
 }
 if(mode==='archive'||mode==='guide'){
  if(k==='escape')home()
  else if(mode==='archive'&&k.startsWith('arrow'))archive(leaf+({arrowleft:-1,arrowright:1,arrowup:-8,arrowdown:8}[k]||0))
  return
 }
 if(mode==='home'&&['arrowup','arrowdown','enter'].includes(k)){
  const opts=[...root.querySelectorAll('nav button')],i=opts.indexOf(document.activeElement)
  if(k==='enter')action(document.activeElement?.dataset.k||opts[0].dataset.k)
  else opts[(i+opts.length+(k==='arrowup'?-1:1))%opts.length].focus()
  return
 }
 if(k==='f2'&&mode!=='archive'&&mode!=='end')return action('dev')
 if(mode!=='play'){
 if(mode==='memory'&&/^[123]$/.test(k))action('pick'+(+k-1))
 else if(k==='enter'||mode==='pause'&&k==='escape')action(({home:'start',pause:'resume',recap:'next',end:'home'})[mode])
 return
 }
 if(drawer==='proof')return action(({escape:'keepOld',enter:'useNew',r:'again','1':'keepOld','2':'useNew'})[k])
 if(isPhone(drawer)){
  const phone=root.querySelector('.device')
  if(k==='tab'&&phone){
   const buttons=[...phone.querySelectorAll('button,summary')].filter(b=>b.offsetWidth>0)
   const i=buttons.indexOf(document.activeElement)
   buttons[(i<0?(e.shiftKey?buttons.length-1:0):i+buttons.length+(e.shiftKey?-1:1))%buttons.length]?.focus();return
  }
  if(['enter',' '].includes(k)&&phone?.contains(document.activeElement)){document.activeElement.click();return}
  if(k==='backspace'){e.preventDefault();return action(drawer==='desk'?'close':drawer==='picture'?'library':drawer==='line'?'recent':['mum','sis','phone','send'].includes(drawer)?'inbox':'desk')}
 }
 if(k==='escape'){action(drawer?'close':view==='map'?'lens':'pause');return}
 if(drawer==='sis'&&['1','2','3'].includes(k))return askSister(+k-1)
 if(drawer==='send'&&['1','2'].includes(k))return action(k==='1'?'care':'correct')
 if(k==='p')return action('mobile')
 if(!drawer&&k==='f')return favorShot()
 if((!drawer||isPhone(drawer))&&k==='y'&&call.state==='ring')return action('line')
 if(drawer==='line'&&['1','2'].includes(k))return action('talk'+(+k-1))
 if(drawer==='ticket'&&['1','2'].includes(k))return action(root.querySelectorAll('.order8 .choice')[+k-1]?.dataset.k)
 if(drawer==='ticket'&&k==='enter')return action(orderPick?'dispatch':'takeOrder')
 if(drawer==='phone'&&job>=3&&job%2&&['1','enter'].includes(k))return action('ticket')
 if(drawer==='send'&&k==='q')return
 if(k==='q'){action(drawer.startsWith('ref')?'close':'album');return}
 if(drawer){
 if(k==='enter'&&ready()&&['phone','mum','sis'].includes(drawer)){finishDay();return}
 if(['1','2'].includes(k)&&drawer==='phone'&&job%2)action(document.querySelectorAll('.replies .choice')[+k-1]?.dataset.k);return}
 if(k==='tab'){releaseMode=locked()||failed&&canAim();if(releaseMode)cursor();else capture();return}
 if(k==='l'||k==='c'){
 if(k==='c'&&![0,1,3,4].includes(zone)){notify(tr('这个房间没有窗帘。','No curtains in this room.'));return}
 let sw=k==='l'?localLights:drapes;sw[zone]=!sw[zone];lighting(zone,periods[day],localLights,drapes);notify(rooms()[zone]+' · '+(k==='l'?(sw[zone]?tr('灯已打开','Lights on'):tr('灯已关闭，按 L 开灯','Lights off · L to switch on')):(sw[zone]?tr('拉上窗帘，按 L 开灯','Curtains closed · L for light'):tr('拉开窗帘','Curtains open'))),1.9);tone(k==='l'?483:135,.16);return
 }
 if(k==='h')return nudge(true)
 if(k==='g')return action(view==='map'?'lens':'map')
 if(/^[1-7]$/.test(k))return action('room'+(+k-1))
 if(k===' '||k==='enter'||!day&&k==='r'){action(ready()&&(day||k==='enter')?'finish':'shoot');return}
 keys.add(k)
}
window.onkeyup=e=>keys.delete(e.key.toLowerCase())
window.onblur=()=>{keys.clear();if(mode==='play')pause()}
const axis=(a,b)=>Number(keys.has(a))-Number(keys.has(b))
document.addEventListener('visibilitychange',()=>{last=performance.now()})
let last=performance.now(),paintAt=0
function frame(ms){
 requestAnimationFrame(frame)
 let passed=Math.max(0,(ms-last)*.001),dt=Math.min(.05,passed);last=ms;now+=dt
 if(mode==='memory'){draw(true);if($('toast'))$('toast').hidden=!$('toast').textContent||now>=toastEnd;return}
 if(mode==='home'||mode==='archive'||mode==='guide')return
 if(mode==='end'){
 if(root.querySelector('.lastShot.exposed'))return
 setTime(18*3600+Math.floor(ms*.001))
 rig(now,0,0,0,'lens');animate(now,dt)
 {cam.position.set(7.097,1.837,2.856);cam.lookAt(9.91,.741,.12)}
 cam.fov=53;cam.updateProjectionMatrix();draw();return
 }
 if(mode!=='play')return
 const delta=freeze||document.hidden?0:passed
 if(!sample&&sisPending&&now>=sisPending.at)receiveSister()
 if(!sample&&photos.some(p=>p.due&&now>=p.due)){
  for(const p of photos)if(p.due&&now>=p.due){p.due=0;p.received=stamp(day,elapsed)}
  if(drawer==='mum'||drawer==='send')refreshReplies()
  else{readFamily=false;phoneUpdates();tone(634,.08,.016)}
 }
 elapsed+=delta
 const homeTime=houseSeconds(day,elapsed);setTime(homeTime);solar(homeTime)
 if(!drawer&&view==='lens')pan(axis('arrowleft','arrowright')*dt*1.28*sens,axis('arrowup','arrowdown')*dt*sens)
 const lastDirection=[...keys].reverse().find(k=>/^[wasd]$/.test(k))
 advance(dt,axis('d','a'),axis('w','s'),lastDirection&&'ad'.includes(lastDirection)?'x':'z');zone=roomAt(motor)
 if(sample&&sampleZoom&&!moving()){zoom=sampleZoom;sampleZoom=0}
 cam.position.copy(motor);cam.rotation.set(pitch,yaw,0,'YXZ')
 fov*=Math.pow(zoom/fov,1-Math.exp(-dt*11));cam.fov=fov;cam.updateProjectionMatrix()
 rig(now,0,yaw,pitch,view);tickObjects(now,elapsed);animate(now,dt);draw();feedReady=view==='lens'
 if(!freeze){
 if(!sample)callTick()
 tickHint(delta)
  if(day&&!ready()&&(!drawer||seconds<=0)){
  const remaining=seconds
  seconds=Math.max(0,seconds-delta)
  if(!seconds){
   if(pending){
    if(remaining>0||drawer!=='send')open('send')
    put('hint',tr('时间到。请发出最后一张照片或放弃。','Time up. Send or discard your last photo.'))
   }else{finishDay();return}
  }
 }
 updateWork(delta)
 }
 if(now-paintAt>.091){sync();paintAt=now}
}
async function primeUI(){
 // Rasterize the real controls behind the loading screen once. Merely
 // laying them out does not initialize the browser's GPU paint programs.
 const veil=document.createElement('div')
 veil.className='loading'
 veil.style.cssText='position:fixed;inset:0;z-index:20;opacity:.995'
 veil.textContent='遥望之轨　 / 　正在布置房间…'
 document.body.append(veil)
 mode='loading'
 hud();drawer='mum';tray()
 notify('沿轨道移动中…')
 const wait=()=>new Promise(resolve=>requestAnimationFrame(resolve))
 await wait();await wait();await wait()
 // Prepare the photo compositor with a temporary, unsent local preview.
 const preview=document.createElement('canvas')
 preview.width=960;preview.height=600
 preview.getContext('2d').drawImage(canvas,0,0,960,600)
 pending={id:1,src:preview.toDataURL('image/jpeg',.8)}
 drawer='send';tray()
 await root.querySelector('.draft img').decode().catch(()=>{})
 await wait();await wait()
 // A sent picture is clipped and resized differently from the draft.
 // Rasterize that layout behind the loader too, without sending or collecting.
 photos=[{...pending,care:true,due:1,when:stamp(0,0)}]
 pending=null;drawer='mum';tray()
 notify('第一针　客厅 1/8　·　相册 1/56')
 await root.querySelector('.photoMsg img').decode().catch(()=>{})
 await wait();await wait();await wait()
 photos=[];toastEnd=0
 for(const tab of ['sis','phone']){
  drawer=tab;tray();await wait();await wait()
 }
 drawer=''
 panel('遥望之轨','<p class="after">家中巡看</p>',btn('home','返回标题'))
 await wait();await wait()
 root.innerHTML=''
 veil.remove()
}
root.innerHTML='<div class="loading">遥望之轨　 / 　正在布置房间…</div>'
loaded.then(async()=>{updateDay(0);await warmup();await primeUI();home();last=performance.now();requestAnimationFrame(frame)}).catch(err=>{root.innerHTML='<div class="loading">未能加载家具。请使用支持 WebGL 2 的桌面浏览器重新打开。</div>';console.error(err)})
