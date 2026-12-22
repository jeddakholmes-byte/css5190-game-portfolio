import {events} from './data.ts'

// Positions, never solutions. Neither the schedule nor current-day state is consulted.
export const clues=[
'沙发一角|入户处|茶几上|沙发背后|门槛附近|软座上|客厅空地|门板上',
'冷藏区|用餐处|灶台边|料理区|餐具间|靠窗处|餐桌上|高处下方',
'墙面上|鞋柜脚边|柜面上|过道里|门框附近|卧室门边|日期旁|坐下的地方',
'被面上|梳妆处|床铺中央|衣柜前|床铺一角|床脚附近|床边空地|床头上方',
'洗衣区里面|缸沿下方|坐便区|洗衣区上方|泡澡时伸手可及|淋浴区|门边地面|脚下',
'桌面一角|座位边|看时间的地方|书桌上|书写处|桌面上方|桌子边缘|墙角',
'机台旁|工作台上|桌面边缘|走动的地方|机器上方|针线旁|桌脚外|抬头看看'
].flatMap(s=>s.split('|'))
export const hints=[
'Sofa corner|Entrance|Coffee table|Behind the sofa|Threshold|Cushions|Open floor|Door panel',
'Cold storage|Table setting|Stove|Prep area|Crockery|By the window|Dining table|Under a shelf',
'Wall|By the shoe rack|Cabinet top|Passage|Door frame|Bedroom door|Dates|Seat',
'Duvet|Dressing area|Middle of bed|Wardrobe|Bedding|Foot of bed|Floor|Above the bed',
'Inside laundry area|Below the rim|Toilet area|Above laundry area|Within reach in the tub|Shower|Near the door|Underfoot',
'Desk corner|Beside seat|Timepiece|Desktop|Writing area|Above desk|Desk edge|Corner',
'Machine side|Worktop|Table edge|Walkway|Over the machine|Near threads|Floor|Look up'
].flatMap(s=>s.split('|'))
const prefix='rail-folio-1.'
export const finds=new Map()
export let storageLost=false
for(const {id} of events)try{
 const f=JSON.parse(localStorage.getItem(prefix+id)||'null')
 if(f&&Number.isInteger(f.day)&&f.day>=2&&f.day<=8&&(!f.image||/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(f.image)))finds.set(id,f)
}catch{}
export function trimPhotos(){
 for(const [id,f] of finds)if(f.image)localStorage.setItem(prefix+id,JSON.stringify({day:f.day,care:f.care}))
}
export function collect(shot,day){
 if(finds.has(shot.id))return false
 const f={day:day+1,image:shot.print,care:!!shot.care}
 finds.set(shot.id,f)
 try{localStorage.setItem(prefix+shot.id,JSON.stringify(f))}
 catch{
  try{trimPhotos();localStorage.setItem(prefix+shot.id,JSON.stringify({day:f.day,care:f.care}))}
  catch{storageLost=true}
 }
 return true
}
export function completePrint(id,entry,url){
 if(finds.get(id)!==entry||entry.image)return
 entry.image=url
 try{localStorage.setItem(prefix+id,JSON.stringify(entry))}catch{delete entry.image}
}
export function print(c){
 const a=document.createElement('canvas')
 a.width=360;a.height=234
 const ctx=a.getContext('2d'),w=Math.min(c.width,c.height*360/234),h=w*234/360
 ctx.imageSmoothingQuality='high'
 ctx.drawImage(c,(c.width-w)/2,(c.height-h)/2,w,h,0,0,360,234)
 return a.toDataURL('image/jpeg',.82)
}
export function count(z){return events.filter(e=>e.zone===z&&finds.has(e.id)).length}
export function mumReply(e,care,tr){
 if(!care&&e.risk)return tr("好，我等阿宁。","I’ll wait for Ning.")
 return care?tr(e.reply,e.replyEn):tr(['成，下班再聊。','好，那我先不打扰你。','行，空了给我回个电话。','你忙你的。'][e.id%4],'I’ll see to it.')
}
export function book(tr,rooms,selected,btn,pad){
 const e=events[selected-1],f=finds.get(selected)
 const milestones=[[1,'第一针','First stitch'],[14,'穿针引线','Threading'],[28,'半卷底片','Half a roll'],[56,'缝起时光','Full album']]
 const seals='<b>'+tr('收集成就','Achievements')+'</b>'+milestones.map(([n,z,a])=>'<span class="'+(finds.size>=n?'earned':'')+'">'+tr(z,a)+' <sub>'+n+'</sub></span>').join('')
 const rows=rooms.map((r,i)=>{
  const n=count(i)
  return '<section><label>'+r+' <small>'+(n===8?'✓':n+'/8')+'</small></label>'+events.slice(i*8,i*8+8).map(o=>{
   const item=finds.get(o.id)
   return btn('item'+o.id,(item?.image?'<img alt="" src="'+item.image+'">':'')+'<em>'+pad(o.id)+'</em>'+(item?'✓':'◇'),(o.id===selected?'chosen ':'')+(item?'found':''))
  }).join('')+'</section>'
 }).join('')
 const cover=f?.image?'<img src="'+f.image+'">':'<div class="ghost">'+(f?'✓':'?')+'</div>'
 return '<div class="folio"><div class="paper"><header><h2>'+tr('异常图鉴','Field notes')+' <sup>'+finds.size+' / 56</sup></h2><div class="seals">'+seals+'</div>'+btn('home',tr('返回标题　Esc','Back　Esc'))+'</header><div class="binding"><div class="index">'+rows+'</div><div class="leaf"><figure>'+cover+'</figure><small>'+pad(e.id)+'　/　'+rooms[e.zone]+'　·　'+(f?tr('第 '+f.day+' 天留影','Day '+f.day):tr('尚未收录','Undiscovered'))+'</small><h3>'+(f?tr(e.zh,e.en):tr(clues[e.id-1],hints[e.id-1]))+'</h3><p>'+(f?tr('妈妈说，', 'Mum said, ')+'“'+mumReply(e,f.care!==false,tr)+'”':tr('留意这里和平时有什么不同。拍下变化，发给妈妈，就能留下这一页。','Compare with day one. Photograph the change and send it to Mum.'))+'</p></div></div><footer>'+tr('每轮随机出现 28 处变化，新一轮优先安排未收录的变化。','28 changes per run. New runs favour unseen ones.')+(storageLost?tr('　存储不可用，仅本次有效。',' Storage unavailable.'):'')+(finds.size===56?'<strong>'+tr('全图鉴已完成','Collection complete')+'</strong>':btn('unseen',tr('下一个未收录　→','Next missing →')))+'</footer></div></div>'
}
