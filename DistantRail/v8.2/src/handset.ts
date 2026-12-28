import {incident,errands} from './interruptions'
import {tickets} from './tickets'
const art={
 inbox:'<path d="M20 5C10 5 4 11 4 18q0 7 7 10l-2 6 8-4c13 2 20-5 20-12S30 5 20 5Z" fill="white" stroke="none"/><path d="M13 18h.1m6.9 0h.1m6.9 0h.1" stroke="#2fb96b" stroke-width="3.6"/>',
 recent:'<path d="M11 5 6 9c-5 7 18 31 26 25l4-5-9-6-4 4Q16 24 13 17l4-4Z" fill="#fff" stroke="none"/>',
 library:Array.from({length:8},(_,i)=>'<ellipse cx="20" cy="11" rx="5" ry="8" fill="hsl('+i*45+' 84% 59%)" transform="rotate('+i*45+' 20 20)" opacity=".88" stroke="none"/>').join(''),
 ticket:'<rect x="9" y="7" width="23" height="28" rx="4"/><path d="M14 17h12m-12 6h8m-8 6h4M16 5h8v5h-8z" />',
 devices:'<path d="M4 19 20 5l16 14m-28-1v15h24V18"/><circle cx="20" cy="23" r="5"/>',
 feed:'<path d="M8 12h5l2-4h10l2 4h5q4 0 4 4v12q0 4-4 4H8q-4 0-4-4V16q0-4 4-4Z"/><circle cx="20" cy="22" r="7"/><path d="M30 16h1"/>',
 back:'<path d="M26 6 12 20l14 14"/>',close:'<path d="M10 10l20 20M10 30l20-20"/>'
}
export const glyph=k=>'<svg viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">'+art[k]+'</svg>'
export const person=(who,label)=>'<i class="face f'+who+'">'+label+'</i>'
export const screens=['desk','inbox','ticket','devices','recent','line','calendar','library','picture']
export const isPhone=d=>screens.includes(d)||['mum','send','sis','phone'].includes(d)
export const bar=(time)=>`<div class="sysbar"><time id="phoneTime">${time}</time><i></i><svg width="54" height="16" viewBox="0 0 54 16" fill="currentColor" aria-hidden="true"><path d="M0 13V10h2v3zm4 0V8h2v5zm4 0V6h2v7zm4 0V4h2v9zM17 6Q23 0 29 6L23 13Z"/><rect x="33" y="3" width="18" height="10" rx="3" fill="none" stroke="currentColor"/><rect x="35" y="5" width="12" height="6" rx="1"/><path d="M52 6h1v4h-1z"/></svg></div>`
export function header(title,back,tr,btn){
 return '<div class="appTop">'+(back?btn(back,glyph('back')+'<span>'+(back==='inbox'?tr('消息','Chats'):tr('返回','Back'))+'</span>'):'<i></i>')+'<strong>'+title+'</strong>'+btn('close',tr('收起','Close'))+'</div>'
}
export const dock=(btn,tr)=>btn('desk','<span>'+tr('回到手机桌面','Home screen')+'</span>','gesture')
export const safe=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
export function phoneApp(s){
 const {tr,btn,drawer:d,day:n,en,rooms,refs,record,job,messages,sisLog,photos,pending,seconds,work,assignment,choice,readFamily,sisRead,localLights,drapes,call,task}=s
 const date=i=>tr('12月'+(7+i)+'日 星期'+'一二三四五六日一'[i],'Dec '+(7+i))
 const c=incident(n,en),active=job%2===1
 const count=(!sisRead?1:0)+(!readFamily?1:0)+(active?1:0)
 const titles={inbox:tr('消息','Messages'),recent:tr('电话','Calls'),calendar:tr('日历','Calendar'),library:tr('照片','Photos'),ticket:tr('维修工单','Orders'),devices:tr('家居','Home'),feed:tr('看家','Camera'),picture:tr('照片','Photo')}
 const tile=(k,badge=0)=>btn(k,'<i class="ico '+k+'">'+(k==='calendar'?'<small>'+tr('周'+'一二三四五六日一'[n],'DEC')+'</small>'+(7+n):glyph(k))+(badge?'<b>'+badge+'</b>':'')+'</i>'+titles[k],'tile')
 const menu=(k,f,title,sub,dot='')=>btn(k,f+'<span><strong>'+title+'</strong><small>'+safe(sub)+'</small></span>'+(dot?'<em>'+(k==='line'?glyph('recent'):dot)+'</em>':'<i>›</i>'),'row8')
 const face=i=>person(['mum','sis','zhou'][i],tr(['妈','宁','周'][i],['M','N','Z'][i]))
 const mum=menu('mum',face(0),tr('妈妈','Mum'),pending?tr('[草稿] 有张照片还没发','[Draft] Photo'):s.lastMum,pending||!readFamily?'1':'')
 const sis=menu('sis',face(1),tr('姐','Ning'),sisLog.at(-1)?.[1],!sisRead?'1':'')
 const manager=menu('phone',face(2),tr('周经理 · 维修站','Zhou · Repairs'),messages.at(-1)?.[1]||tr('点击查看今天的派工消息','View today’s dispatch'),active?'1':'')
 const caller=c[0]===tr('姐','Ning')?face(1):c[0]===tr('妈','Mum')?face(0):person('call',c[0].slice(0,1))
 const incoming=menu('line',caller,c[0],(call.state==='ring'?tr('来电','Calling'):tr('未接来电，轻点回拨','Missed · call back'))+' · '+c[1],'1')
 const missed=['ring','missed'].includes(call.state)
 const mini=k=>'<i class="mini '+k+'">'+glyph(k)+'</i>'
 const top=header(d==='inbox'?'':titles[d]||'',d==='desk'?'':d==='picture'?'library':'desk',tr,btn)
 const wrap=body=>top+'<div class="appBody">'+body+'</div>'
 if(d==='desk')return top+`<div class="spring"><div class="wallClock"><span>${date(n)}</span><strong id="wallTime">${s.time}</strong></div><div class="alerts">
 ${missed?incoming:''}${active||s.late?manager:''}${pending||!readFamily?mum:!sisRead?sis:''}
 ${!missed&&!active&&!s.late&&readFamily&&!pending&&sisRead?menu('devices',mini('devices'),tr('家里','Home'),task.done?tr('今天的照片已发给姐姐','Photo delivered'):tr('姐姐想让你帮忙拍张照','A photo request from Ning')):''}</div>
 <div class="tiles">${tile('calendar')}${tile('library')}${tile('devices',task.done?0:1)}${tile('ticket',active?1:0)}</div>
 <div class="tiles glass">${tile('recent',missed?1:0)}${tile('inbox',count)}${tile('feed')}</div></div>`
 if(d==='inbox')return wrap('<h2 class="chatTitle">'+tr('消息','Messages')+'</h2><div class="list8">'+(active?manager+mum+sis:mum+sis+manager)+'</div>')
 if(d==='recent')return wrap('<h3>'+tr('最近通话','Recent calls')+'</h3>'+(missed?incoming:'')+(call.state==='waiting'?'<p>'+tr('今天还没有来电','No calls today')+'</p>':'')+
  [...record,{day:n,call}].reverse().map(r=>{
   if(!r.call||r.call.state==='waiting'||(r.day===n&&missed))return ''
   const a=incident(r.day,en)
   return '<details class="note8"><summary>'+date(r.day)+'　'+a[0]+' · '+a[1]+'</summary><p>'+a[2]+'</p><p>'+(r.call.pick>=0?tr('我说　','Me　')+a[3+3*r.call.pick]+'<br>'+a[0]+'　'+a[4+3*r.call.pick]:tr('未接听','Missed'))+'</p></details>'
  }).join(''))
 if(d==='line'){
  const picked=call.pick>=0
  return '<div class="onCall">'+caller+'<h2>'+c[0]+'</h2><small>'+tr('通话中 · ','On call · ')+c[1]+'</small><p>'+c[2]+'</p>'+
  (picked?'<p class="me8">'+c[3+3*call.pick]+'</p><p>'+c[4+3*call.pick]+'</p>':choice('talk0',1,c[3])+choice('talk1',2,c[6]))+
  btn(picked?'recent':'decline',picked?tr('挂断','End call'):tr('稍后再打','Call later'),'hangup')+'</div>'
 }
 if(d==='ticket'){
  const ticket=tickets[n],fields=en?['Service desk','Job '+(n+1),work[n][7],work[n][1],work[n][9],work[n][11]]:ticket
  const options=job===5?[8]:n%2?[10,8]:[8,10]
  return wrap('<div class="order8"><small>WX–12'+String(7+n).padStart(2,'0')+'–0'+(n+1)+'</small><h2>'+fields[1]+'</h2><strong>'+fields[0]+'</strong><p>'+fields[2]+'</p><p>'+fields[3]+'</p><hr>'+
   (job===4?'<b>'+tr(s.result==='late'?'周经理已接手':s.result==='redo'?'已改派':'已办结','Closed')+'</b><p>'+safe(messages.at(-1)?.[1])+'</p>':
   job===3||job===5?'<b id="ticketTime"></b>'+(job===5?'<p>'+safe(messages.at(-1)?.[1])+'</p>':'')+options.map((i,j)=>choice('select'+i,j+1,fields[i===8?4:5])).join('')+
   (s.selected?btn('dispatch',tr('确认并回复周经理','Confirm and send'),'primary8'):''):
   (job===1?'<b id="ticketTime"></b>':'')+btn('takeOrder',tr(job===2?'继续处理':'接单并回复周经理','Accept and notify Zhou'),'primary8'))+'</div>'+btn('phone',tr('查看与周经理的对话','Chat with Zhou'),'link8'))
 }
 if(d==='calendar'){
  const past=record.filter(r=>r.call?.pick>=0)
  return wrap('<h3>'+date(n)+'</h3><div class="week8">'+Array.from({length:8},(_,i)=>'<i class="'+(n===i?'today8':'')+'">'+(7+i)+'</i>').join('')+'</div>'+
   menu('ticket',mini('ticket'),tr('维修站 · '+assignment[n],'Repair desk'),job===4?tr('已交接','Closed'):tr('还有一单待处理','One job open'))+
   menu('devices',mini('devices'),tr('家里 · '+rooms[c[9]],'Home · '+rooms[c[9]]),task.done?tr('照片已发','Sent'):errands[n][+en*2])+
   '<h3>'+tr('电话里说好的事','From my calls')+'</h3>'+[...past,{day:n,call}].reverse().filter(r=>r.call?.pick>=0).map(r=>{
    const a=incident(r.day,en);return '<div class="note8"><small>'+date(r.day)+' · '+a[0]+' · '+a[1]+'</small><p>'+a[3+3*r.call.pick]+'</p></div>'
   }).join('')+(!past.length&&call.pick<0?'<p>'+tr('接听电话后，这里会记下你的答复。','Your replies will appear here.')+'</p>':''))
 }
 if(d==='devices')return wrap('<div class="favor"><b>'+tr('姐托我拍张照','A photo for Ning')+'</b><p>'+errands[n][+en*2]+'</p>'+(task.done?'':'<small>'+tr('等镜头停稳，按 F 拍给姐。这张不算在妈妈的照片里。','Press F when you arrive. This is an extra photo.')+'</small>')+
  (task.done?'<small>'+tr('已发给姐姐','Sent')+'</small>':btn('favor',tr('去'+rooms[c[9]]+'取景','Go to '+rooms[c[9]]),'primary8'))+'</div><h3>'+tr('房间控制','Rooms')+'</h3>'+
  rooms.map((r,i)=>'<div class="switches">'+btn('room'+i,r+' ›')+([0,1,3,4].includes(i)?btn('curtain'+i,tr('窗帘','Curtain')+' '+(drapes[i]?tr('关','Shut'):tr('开','Open')),!drapes[i]?'lit':''):'')+btn('light'+i,(localLights[i]?tr('灯亮','On'):tr('灯灭','Off')),localLights[i]?'lit':'')+'</div>').join(''))
 if(d==='library'){
  const group=(items,base)=>'<div class="thumb8">'+items.map((a,i)=>a?btn('pic'+(base+i),'<img data-slot="'+(base+i)+'" alt=""><span>'+(base===0?rooms[i]:rooms[pickZone(i)])+'</span>'):'').join('')+'</div>'
  const pickZone=i=>s.zones[i]
  return wrap('<h3>'+tr('第一天 · 房间原照','Day one')+'</h3>'+(refs.some(Boolean)?group(refs,0):'<p>'+tr('在取景画面按空格，拍第一张。','Press Space in camera view.')+'</p>')+'<h3>'+tr('今天发出的照片','Sent today')+'</h3>'+group(photos,7))
 }
 if(d==='picture')return wrap('<img class="full8" data-slot="'+s.index+'">'+btn('room'+(s.index<7?s.index:s.zones[s.index-7]),tr('回到这个房间','Visit this room'),'primary8'))
}
