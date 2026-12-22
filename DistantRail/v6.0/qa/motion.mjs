// Run from v6.0. Measure the distributed game without injecting game-state changes.
import fs from 'node:fs'
import {resolve} from 'node:path'
import {createRequire} from 'node:module'
import {pathToFileURL} from 'node:url'
const {chromium}=createRequire(import.meta.url)(process.env.PLAYWRIGHT||'playwright')
const [ver='6.0',dir='previews',kind='timing']=process.argv.slice(2)
fs.mkdirSync(dir,{recursive:true})
const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']})
try{
const p=await browser.newPage({viewport:{width:1440,height:900},deviceScaleFactor:2})
p.on('pageerror',e=>console.error(e.message))
await p.addInitScript(viz=>{
 const raf=requestAnimationFrame.bind(window)
 let t0=0,phase='',start=0,sample=-1,seq=0
 window.framesLog=[];window.shots=[]
 window.mark=name=>{phase=name;start=performance.now();sample=-1}
 let tiny
 if(viz){tiny=document.createElement('canvas');tiny.width=256;tiny.height=160}
 window.requestAnimationFrame=fn=>raf(ms=>{
  let now=performance.now()
  fn(ms)
  if(phase&&t0&&ms>t0){
   let cost=performance.now()-now
   window.framesLog.push([phase,+(ms-t0).toFixed(2),+cost.toFixed(2),+ms.toFixed(1)])
   if(viz&&performance.now()-start>sample){
    sample+=130
    tiny.getContext('2d').drawImage(document.querySelector('canvas'),0,0,256,160)
    window.shots.push([phase,++seq,tiny.toDataURL('image/jpeg',.86)])
   }
  }
  t0=ms
 })
},kind==='film')
await p.goto(pathToFileURL(resolve('../v'+ver+'/The-Distant-Rail-V'+ver+'.html')).href)
await p.locator('[data-k=start]').click({timeout:60000});await p.locator('[data-k=say0]').click();await p.locator('[data-k=listen]').click()
let session,first,frameNo=0,list=[]
if(kind==='record'){
 session=await p.context().newCDPSession(p)
 session.on('Page.screencastFrame',event=>{
  session.send('Page.screencastFrameAck',{sessionId:event.sessionId}).catch(()=>{})
  const time=event.metadata.timestamp
  if(first===undefined)first=time
  let n=Math.round((time-first)*30)+1
  if(n<=frameNo)return
  const file=dir+'/frame'+n+'.jpg'
  fs.writeFileSync(file,Buffer.from(event.data,'base64'))
  if(frameNo)list.push('duration '+((n-frameNo)/30).toFixed(5))
  list.push("file 'frame"+n+".jpg'")
  frameNo=n
 })
 await session.send('Page.startScreencast',{format:'jpeg',quality:86,maxWidth:1152,maxHeight:720,everyNthFrame:2})
}
const wait=t=>p.waitForTimeout(t),mark=k=>p.evaluate(s=>window.mark(s),k)
await wait(460)
console.log('lock/size',await p.evaluate(()=>[!!document.pointerLockElement,document.querySelector('canvas').width,document.querySelector('canvas').height]))
async function travel(k,tag){
 await mark(tag);await p.keyboard.press(String(k));await wait(230)
 await p.waitForFunction(()=>!document.getElementById('hint').textContent.includes('移动中'),null,{timeout:14000})
 await wait(115)
}
async function pan(k,ms){await p.keyboard.down(k);await wait(ms);await p.keyboard.up(k)}
async function sweep(tag){
 await mark(tag+'-turn');await pan('ArrowRight',605);await pan('ArrowLeft',1170);await pan('ArrowRight',566)
 await mark(tag+'-zoom')
 for(let sign of [-1,1]){for(let i=0;i<9;i++){await p.mouse.wheel(0,sign*118);await wait(32)}await wait(320)}
 await mark(tag+'-pitch');await pan('ArrowDown',245);await pan('ArrowUp',385);await pan('ArrowDown',140)
}
if(['mixed','repeat','clean'].includes(kind)){
 // Keep the mouse moving under pointer lock while the carriage is travelling.
 let mx=720,my=450
 await p.mouse.move(mx,my)
 if(!await p.evaluate(()=>!!document.pointerLockElement))throw Error('No pointer lock')
 for(const [k,name] of [[5,'bath'],[5,'bath-glass'],[4,'bedroom'],[4,'wardrobe'],[6,'study'],[7,'sewing'],[2,'kitchen'],[3,'hall'],[1,'living'],[5,'repeat-bath'],[5,'repeat-glass']]){
  await mark(name)
  await p.keyboard.press(String(k))
  for(let i=1;i<=24;i++){
   mx=720+Math.round(268*Math.sin(i*Math.PI/12))
   my=450+Math.round(92*Math.sin(i*Math.PI/6))
   await p.mouse.move(mx,my)
   if(i%2===0)await p.mouse.wheel(0,i<=12?-172:172)
   await wait(34)
  }
  await p.waitForFunction(()=>!document.getElementById('hint').textContent.includes('移动中'),null,{timeout:14000})
 }
}else{
await mark('living');await pan('w',370);await pan('s',370)
await travel(2,'kitchen');await pan('ArrowLeft',480)
await travel(3,'hall');await travel(5,'bath');await travel(5,'bath-mirror');await sweep('bath')
await travel(4,'bedroom');await travel(4,'bed-mirror');await sweep('bed')
await travel(6,'study');await travel(7,'sewing');await travel(1,'return')
await travel(5,'back-bath');await travel(5,'back-mirror');await pan('ArrowRight',670);await pan('ArrowLeft',670)
}
await mark('')
// Query the GL driver only after sampling, since the query may stall the GPU.
 const gpu=await p.evaluate(()=>{
  const c=document.querySelector('canvas').getContext('webgl2'),e=c.getExtension('WEBGL_debug_renderer_info')
  return e?c.getParameter(e.UNMASKED_RENDERER_WEBGL):'unknown'
 })
 console.log(browser.version(),gpu)

if(session){
 await session.send('Page.stopScreencast')
 fs.writeFileSync(dir+'/sequence.txt',list.join('\n')+'\n')
 console.log('record',frameNo/30,'seconds',Math.ceil(list.length/2),'images')
}
let rows=await p.evaluate(()=>window.framesLog)
let summary={}
for(let key of ['total',...new Set(rows.map(r=>r[0]))]){
 let a=rows.filter(r=>key==='total'||r[0]===key),sorted=j=>a.map(r=>r[j]).sort((a,b)=>a-b),d=sorted(1),cpu=sorted(2),n=d.length
 summary[key]=[n,+(1000*n/d.reduce((a,b)=>a+b)).toFixed(1),d[Math.floor(n*.95)],d[Math.floor(n*.99)],d[n-1],d.filter(x=>x>25).length,d.filter(x=>x>50).length,cpu[Math.floor(n*.95)]]
}
const out=dir+'/'+ver+'-'+kind
fs.writeFileSync(out+'.json',JSON.stringify({columns:['frames','mean fps','p95 ms','p99 ms','max ms','over 25 ms','over 50 ms','p95 callback ms'],summary,rows}))
if(kind==='film'){
 let frames=await p.evaluate(()=>window.shots)
 for(let [phase,i,src] of frames)fs.writeFileSync(dir+'/'+String(i).padStart(4,'0')+'-'+phase+'.jpg',Buffer.from(src.split(',')[1],'base64'))
 console.log('pictures',frames.length)
}
console.log('total',summary.total,'bath',summary['bath-mirror'],'bed',summary['bed-mirror'])
}finally{await browser.close()}
