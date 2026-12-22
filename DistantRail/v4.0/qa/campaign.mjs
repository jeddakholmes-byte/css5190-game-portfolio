import fs from 'node:fs'
import {resolve} from 'node:path'
import {pathToFileURL} from 'node:url'
import {chromium} from 'playwright'
import {closeViews} from '../src/close.ts'
import {memories} from '../src/story.ts'
import assert from 'node:assert/strict'

// Same entry as the release, plus a read-only observer. All progression and
// photos must come from keyboard, mouse, wheel and on-screen controls.
const dir='qa/results',shots='previews/run'
for(const d of [dir,shots])fs.mkdirSync(d,{recursive:true})
const observer=resolve('qa/observe.tmp.ts'),page=resolve('qa/campaign.tmp.html')
fs.writeFileSync(observer,fs.readFileSync('src/main.ts','utf8').replaceAll("from './","from '../src/")+`
window.observe=(id)=>{
 let d=id?motor.clone().sub(target(id)):null
 return {day,mode,ids,job,jobs,drawer,seconds,safe,trust,ending,tries,zone,yaw,pitch,fov,zoom,motor:motor.toArray(),moving:moving(),lock:locked(),done:done(),pending:pending?.id,
 aim:d?[Math.atan2(d.x,d.z),-Math.atan2(d.y,Math.hypot(d.x,d.z))]:null,
 dev,freeze,guard,elapsed,exposure}
}`)
process.env.RAIL_ENTRY=observer;process.env.RAIL_OUT=page
await import('../build.mjs')
const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']})
const p=await browser.newPage({viewport:{width:1440,height:900}})
const errors=[],days=[],log=[],mirrors=[]
const shot=process.argv.includes('--pictures')
const key=k=>p.keyboard.press(k),wait=ms=>p.waitForTimeout(ms)
const state=(id=0)=>p.evaluate(n=>window.observe(n),id)
const click=k=>p.locator('[data-k="'+k+'"]').first().click({timeout:4200})
const mark=async phase=>{await p.evaluate(k=>window.phase=k,phase)}
const until=async(fn,timeout=8500)=>p.waitForFunction(fn,null,{timeout})
const snap=async file=>{if(shot)await p.screenshot({path:shots+'/'+file+'.jpg',quality:94})}
p.on('pageerror',e=>errors.push(e.message))
p.on('console',m=>{if(m.type()==='error')errors.push(m.text().slice(0,500))})
let mx=720,my=450
async function pan(dx,dy){
 // Absolute browser mouse positions give relative deltas under pointer lock.
 mx+=dx;my+=dy
 await p.mouse.move(mx,my,{steps:Math.ceil(Math.max(Math.abs(dx),Math.abs(dy),1)/115)})
}
async function travel(k,mixed=false,phone=false){
 await mark('travel')
 await key(String(k))
 await wait(120)
 if(mixed){
  if(phone&&(await state()).moving){
   const before=await state()
   await key('Space')
   const after=await state()
   assert.equal(after.tries,before.tries)
   assert.equal(after.done,before.done)
   assert(!after.pending)
  }
  await mark('move+zoom')
  for(let i=0;i<4;i++){
   await pan(i<2?46:-46,i%2?14:-14)
   await p.mouse.wheel(0,i<2?-102:102)
   await wait(40)
  }
  if(phone){
   await mark('move+phone')
   await key('p');await wait(210)
   if(await p.locator('[data-k=reply2]').count())await click('reply2')
   await key('p')
  }
 }
 await until(()=>!window.observe().moving)
 await wait(120)
}
async function mirror(k){
 const at=await state()
 if(at.zone!==k-1)await travel(k,true,true)
 await travel(k)
 const station=await state()
 const stop=k===4?[2.29,12.28]:[5.71,11.45]
 assert(Math.hypot(station.motor[0]-stop[0],station.motor[2]-stop[1])<.001)
 mirrors.push([station.day+1,k,station.motor,station.yaw,station.pitch])
 await mark('mirror')
 await wait(220)
 await p.mouse.wheel(0,-435);await wait(320)
 await snap('d'+((await state()).day+1)+'-mirror'+k)
 await p.keyboard.down('ArrowRight');await wait(155);await p.keyboard.up('ArrowRight')
 await p.keyboard.down('ArrowLeft');await wait(155);await p.keyboard.up('ArrowLeft')
 await p.mouse.wheel(0,435)
}
async function aim(id){
 await mark('aim')
 for(let n=0;n<7;n++){
  const s=await state(id),[a,b]=s.aim,scale=.00235*s.fov/57
  const x=Math.atan2(Math.sin(s.yaw-a),Math.cos(s.yaw-a)),y=s.pitch-b
  if(Math.max(Math.abs(x),Math.abs(y))<.006)return
  assert(s.lock,'pointer missing '+JSON.stringify(s))
  await pan(Math.round(x/scale),Math.round(y/scale));await wait(65)
 }
 throw Error('aim '+id+' '+JSON.stringify(await state(id)))
}
async function boss(){
 let s=await state()
 if(![1,3,5].includes(s.job))return
 if(!s.drawer)await key('p')
 if((await state()).drawer!=='phone')await click('phone')
 await click(s.job===1?'reply2':'reply8')
 if(!s.drawer)await key('p')
}
try{
 await p.addInitScript(()=>{
  let prev=0
  window.rows=[]
  function sample(ms){
   if(prev&&window.phase)window.rows.push([window.phase,+(ms-prev).toFixed(2),Math.round(ms)])
   prev=ms;requestAnimationFrame(sample)
  }
  requestAnimationFrame(sample)
 })
 await p.goto(pathToFileURL(page).href)
 await p.waitForSelector('.home',{timeout:65000})
 await click('start');await wait(370)
 for(let day=0;day<8;day++){
  let s=await state()
  console.log('day',day+1,s.ids)
  assert.equal(s.day,day);assert(!s.dev&&!s.freeze&&!s.guard)
  if(!day){
   for(let i of [1,2,3,4,5,6,7]){
    await travel(i)
    await mark('baseline');await key('Space')
    await until(()=>!window.observe().exposure);await wait(160)
    assert.equal((await state()).done,i)
    if(i===4||i===5)await mirror(i)
    await boss()
   }
  }else{
   await mirror(day%2?5:4)
   await mark('album');await key('q');await click('ref'+Math.floor((s.ids[0]-1)/8));await wait(280);await key('q')
   for(let [j,id] of s.ids.entries()){
    const room=Math.floor((id-1)/8)+1
    await travel(room,true,j%2===1)
    if(id===24){
     await travel(3)
     await p.keyboard.down('w');await wait(492);await p.keyboard.up('w');await wait(125)
    }
    await aim(id)
    await mark('zoom')
    let delta=Math.log(closeViews[id-1]/(await state()).zoom)/.00161
    for(let i=0;i<4;i++)await p.mouse.wheel(0,delta/4)
    await wait(535);await aim(id)
    await snap('d'+(day+1)+'-'+id)
    await mark('shutter')
    if(j%2)await p.mouse.click(mx,my);else await key('Space')
    await wait(220)
    const draft=await state()
    assert.equal(draft.pending,id,'wrong draft '+id+' '+JSON.stringify(draft))
    await until(()=>document.querySelector('.draft img')?.naturalWidth>0)
    await mark('chat')
    if(!j){
     await click('sis');await click('ask0');await wait(220)
     await click('phone');await boss();await click('mum')
     await key('p');await wait(100);await key('p')
     if((await state()).drawer!=='send')await click('mum')
     assert.equal((await state()).pending,id)
     await wait(260);await snap('draft'+(day+1))
    }
    await key('1');await wait(230);await key('p')
    assert.equal((await state()).done,j+1)
    await boss()
    log.push([day+1,id,draft.fov,draft.motor,draft.seconds])
    console.log('sent',id)
   }
  }
  await mark('work')
  await until(()=>window.observe().job!==0,26000);await boss()
  await until(()=>window.observe().job!==2);await boss()
  s=await state();assert.equal(s.jobs,day+1);assert.equal(s.safe,6)
  await wait(1800);await key('Enter');await until(()=>window.observe().mode==='recap')
  await mark('recap');await wait(250)
  const saved=await p.evaluate(()=>JSON.parse(localStorage.getItem('rail-photo-40.v1'))?.record.at(-1))
  assert(saved?.ok&&!saved.missed.length)
  days.push({day:day+1,elapsed:s.elapsed,tries:s.tries,photos:s.done,trust:s.trust,jobs:s.jobs,safe:s.safe,ids:saved.photos})
  console.log('recap',days.at(-1))
  await snap('recap'+(day+1));await key('Enter');await wait(350)
 }
 await mark('memory')
 for(let i=0;i<6;i++){
  await snap('memory'+i)
  await p.getByText(memories[i][2].split('|')[2],{exact:false}).click({timeout:4200});await wait(300)
 }
 const end=await state()
 assert.equal(end.ending,'C');assert.equal(end.trust,28);assert.equal(end.safe,6)
 await snap('ending')
 assert.deepEqual(errors,[])
 console.log('completed',end.ending)
} catch(e){
 console.error(errors,await state().catch(()=>null))
 await p.screenshot({path:dir+'/failure.jpg'});throw e
} finally {
 const rows=await p.evaluate(()=>window.rows)
 const summary={}
 for(let phase of ['all',...new Set(rows.map(r=>r[0]))]){
  const a=rows.filter(r=>phase==='all'||phase===r[0]).map(r=>r[1]).sort((a,b)=>a-b),n=a.length
  summary[phase]={n,fps:+(n*1000/a.reduce((a,b)=>a+b,0)).toFixed(1),p95:a[Math.floor(n*.95)],p99:a[Math.floor(n*.99)],max:a.at(-1),over50:a.filter(ms=>ms>50).length}
 }
 console.table(summary)
 fs.writeFileSync(dir+'/campaign'+(shot?'-pictures':'')+'.json',JSON.stringify({days,log,mirrors,errors,summary,rows}))
 await browser.close()
 fs.unlinkSync(observer);fs.unlinkSync(page)
}
