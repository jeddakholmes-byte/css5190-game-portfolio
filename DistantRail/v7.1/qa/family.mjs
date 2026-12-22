import {chromium} from 'playwright'
import {pathToFileURL} from 'node:url'
import {resolve} from 'node:path'
import fs from 'node:fs'
import assert from 'node:assert/strict'
import {events} from '../src/data.ts'
import {prompts,answers,briefPrompts,briefAnswers,sisterQuestions,siblingAnswers} from '../src/calls.ts'
import {chapterText,sceneText,work,ning} from '../src/story.ts'
for(const list of [prompts,answers,briefPrompts,briefAnswers,sisterQuestions,siblingAnswers]){
 assert.equal(list.length,56)
 assert(list.every(x=>x?.trim()))
}
for(const list of [chapterText,sceneText,work,ning]){
 assert.equal(list.length,8)
 assert.doesNotMatch(list.flat().join(''),/出版社|编辑部|赶稿|老街相册|底片|交书|付印/)
}
assert.match(chapterText[0][0],/四十二.*维修站.*阿尔茨海默病.*滑轨相机.*手机/)
const entry=resolve('qa/calls.tmp.ts'),out=resolve('qa/calls.tmp.html')
const source=fs.readFileSync('src/main.ts','utf8').replaceAll("from './","from '../src/")
fs.writeFileSync(entry,source+'\n'+fs.readFileSync('qa/probes.ts','utf8').split('window.walk=')[0]+`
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
 const report={all:calls.length,alerted:calls.filter(c=>c.routed).length,paused:state.deadline,unread:true,photo:true,sizes,errors}
 fs.writeFileSync('qa/results/family.json',JSON.stringify(report))
 console.log(report)
}finally{await b.close();fs.unlinkSync(entry);fs.unlinkSync(out)}
