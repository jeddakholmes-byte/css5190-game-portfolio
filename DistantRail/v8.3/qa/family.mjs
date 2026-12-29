import {chromium} from 'playwright'
import {pathToFileURL} from 'node:url'
import {resolve} from 'node:path'
import fs from 'node:fs'
import assert from 'node:assert/strict'
import {events} from '../src/data.ts'
import {prompts,answers,briefPrompts,briefAnswers,sisterQuestions,siblingAnswers} from '../src/calls.ts'
import {chapterText,sceneText,work,ning,confirmed,insist,review,transfer} from '../src/story.ts'
for(const list of [prompts,answers,briefPrompts,briefAnswers,sisterQuestions,siblingAnswers]){
 assert.equal(list.length,56)
 assert(list.every(x=>x?.trim()))
}
for(const list of [chapterText,sceneText,work,ning,confirmed,insist,review,transfer]){
 assert.equal(list.length,8)
 assert.doesNotMatch(list.flat().join(''),/出版社|编辑部|赶稿|老街相册|底片|交书|付印/)
}
assert.match(chapterText[0][0],/四十二.*维修站.*阿尔茨海默病.*钥匙/)
const entry=resolve('qa/calls.tmp.ts'),out=resolve('qa/calls.tmp.html')
const source=fs.readFileSync('src/main.ts','utf8').replaceAll("from './","from '../src/")
fs.writeFileSync(entry,source+'\n'+fs.readFileSync('qa/probes.ts','utf8').split('window.walk=')[0]+`
// Isolate each choice with a fresh conversation. The existing sweep below
// also takes a real photo of every object, including automatic danger alerts.
window.branches=()=>{
 start();used=true
 const tap=k=>{
  const el=root.querySelector('.device [data-k="'+k+'"]')
  if(!el)throw Error(k+' unavailable in '+drawer+' on day '+day+' job '+job)
  el.click()
 }
 const today=d=>{day=d;begin();said=0;feedReady=true}
 const bubbles=()=>[...root.querySelectorAll('.thread .bubble')].slice(-2).map(el=>el.textContent)
 const pictures=[],family=[],orders=[]
 for(let d=0;d<8;d++){
  for(let i=0;i<2;i++){
   today(d);open('sis');tap('ask'+i);receiveSister()
   family.push({d,i,lines:bubbles(),choices:root.querySelectorAll('.replies .choice').length})
  }
  for(const path of ['ok','redo','late']){
   today(d);open('phone')
   if(path==='late'){open('ticket');updateWork(66)}
   else{
    tap(path==='redo'?'reply4':'reply2')
    if(deferred)tap('call');else arriveMail()
    tap('ticket')
    if(path==='redo'){tap('select10');tap('dispatch');tap('ticket')}
    tap('select8');tap('dispatch')
   }
   orders.push({d,path,result,lines:messages.map(m=>m[1]),visible:root.querySelector('.device').textContent.includes(messages.at(-1)[1])})
  }
 }
 for(const e of events)for(const care of [true,false]){
  today(1);ids=[e.id];pending={id:e.id,src:''};open('send')
  if(!care){tap('sis');tap('ask0');receiveSister();tap('mum')}
  tap(care?'care':'correct')
  photos[0].due=0;refreshReplies()
  const lines=bubbles()
  if(sisPending)receiveSister()
  tap('sis')
  if(!sisTopics.has(e.id)){tap('ask0');receiveSister()}
  pictures.push({id:e.id,care,lines,sibling:bubbles(),count:sisLog.filter(r=>r[3]===e.id).length})
 }
 return {pictures,family,orders}
}
window.prepare=(id)=>{
 start();day=1;begin();said=0;used=true
 window.qa(id);draw();shoot()
}
window.mailInChat=()=>{
 elapsed=mailAt+.1;freeze=false;updateWork(.1);sync()
}
window.statusOfCall=()=>({drawer,id:pending?.id,deadline,job,log:sisLog,topics:[...sisTopics]})
window.finishCall=()=>{if(sisPending)receiveSister();sync();return window.statusOfCall()}
`)
process.env.RAIL_ENTRY=entry;process.env.RAIL_OUT=out
await import('../build.mjs')
const b=await chromium.launch({channel:'chrome'})
try{
 const p=await b.newPage({viewport:{width:1280,height:720}})
 const errors=[],click=k=>p.locator('[data-k="'+k+'"]').first().click({timeout:6000})
 p.on('pageerror',e=>errors.push(e.message))
 await p.goto(pathToFileURL(out).href);await p.waitForSelector('.home',{timeout:90000})
 const {pictures,family,orders}=await p.evaluate(()=>window.branches())
 assert.equal(pictures.length,112);assert.equal(family.length,16);assert.equal(orders.length,24)
 for(const {id,care,lines,sibling,count} of pictures){
  const j=id-1
  assert.deepEqual(lines,care?[prompts[j],answers[j]]:[briefPrompts[j],briefAnswers[j]],'Mum '+id)
  assert.deepEqual(sibling,[sisterQuestions[j],siblingAnswers[j]],'Ning '+id);assert.equal(count,1)
 }
 for(const {d,i,lines,choices} of family){
  assert.deepEqual(lines,ning[d].slice(1+2*i,3+2*i));assert.equal(choices,0)
 }
 for(const {d,path,result,lines,visible} of orders){
  const w=work[d]
  assert.equal(result,path);assert(visible,'Missing reply: '+[d,path])
  assert.deepEqual(lines,path==='late'?[w[0],transfer[d]]:path==='redo'?
   [w[0],w[4],insist[d],w[6],w[10],review[d],w[8],confirmed[d]]:[w[0],w[2],w[6],w[8],confirmed[d]])
 }
 console.log('112 photo replies, sister before/after, 16 daily replies, 24 order paths OK')
 const calls=await p.evaluate((events)=>events.map(e=>{
  window.prepare(e.id)
  const draft=document.querySelector('.draftbar')?.textContent
  document.querySelector('[data-k=care]').click()
  const {topics,log}=window.finishCall()
  return {id:e.id,routed:topics.includes(e.id),reply:log.at(-1)[1],draft}
 }),events)
 for(const c of calls){
  const risk=events[c.id-1].risk
  assert.equal(c.routed,risk)
  assert.equal(c.draft.includes('姐姐'),risk)
  if(risk)assert.equal(c.reply,siblingAnswers[c.id-1])
 }
 await p.evaluate(()=>window.prepare(35))
 await p.waitForFunction(()=>document.querySelector('.draft img')?.naturalWidth>0)
 await click('sis');await p.evaluate(()=>window.mailInChat())
 assert.equal(await p.locator('#workDot').innerText(),'1')
 assert.equal(await p.locator('#flagWho').innerText(),'周经理 · 改约')
 await p.waitForTimeout(800)
 const sizes=[[1024,600],[1366,768],[1920,1080],[1280,720]]
 for(const [width,height] of sizes){
  await p.setViewportSize({width,height})
  await p.waitForTimeout(130)
  const good=await p.evaluate(()=>['#workDot','#workFlag','#flagWho','.replies .choice'].map(s=>{
   const el=document.querySelector(s),r=el.getBoundingClientRect()
   const hit=document.elementFromPoint(r.x+r.width*.5,r.y+r.height*.5)
   return [s,r.width>0&&r.height>0&&r.left>=0&&r.right<=innerWidth&&r.top>=0&&r.bottom<=innerHeight&&
    (el.contains(hit)||hit?.closest('button')===el.closest('button'))]
  }))
  assert(good.every(([,visible])=>visible),width+' x '+height+' '+JSON.stringify(good))
 }
 const state=await p.evaluate(()=>window.statusOfCall())
 assert.deepEqual([state.id,state.drawer,state.deadline],[35,'sis',65])
 await p.locator('#workFlag').click();await click('reply4');await click('mum')
 assert.equal((await p.evaluate(()=>window.statusOfCall())).id,35)
 await click('care');await p.waitForTimeout(1900)
 assert.equal(await p.locator('#sisDot').innerText(),'1')
 await click('sis')
 await p.waitForFunction(()=>document.querySelector('.sibling .photoMsg img')?.naturalWidth>0)
 assert((await p.locator('.thread').innerText()).includes(siblingAnswers[34]))
 await p.screenshot({path:'previews/priority.jpg',quality:93})
 const count=(await p.evaluate(()=>window.statusOfCall())).log.filter(r=>r[3]===35).length
 assert.equal(count,1)
 assert.deepEqual(errors,[])
 const report={photoReplies:pictures.length,dailyReplies:family.length,orderPaths:orders.length,all:calls.length,alerted:calls.filter(c=>c.routed).length,paused:state.deadline,unread:true,photo:true,sizes,errors}
 fs.writeFileSync('qa/results/family.json',JSON.stringify(report))
 console.log(report)
}finally{await b.close();fs.unlinkSync(entry);fs.unlinkSync(out)}
