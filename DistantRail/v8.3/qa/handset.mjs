import {chromium} from 'playwright'
import {readFileSync,writeFileSync,unlinkSync} from 'node:fs'
import {resolve} from 'node:path'
import {pathToFileURL} from 'node:url'
import assert from 'node:assert/strict'
const entry=resolve('qa/phone.tmp.ts'),out=resolve('qa/phone.tmp.html')
const main=readFileSync('src/main.ts','utf8').replaceAll("from './","from '../src/")
writeFileSync(entry,main+`
window.day8=(d,english=false)=>{
 en=english;start();used=true;day=d;begin();said=0;freeze=true;releaseMode=true
 refs=rooms().map((r,i)=>baseline(i))
 open('desk')
}
window.ringTest=()=>ring()
window.see=()=>({drawer,job,result,call,seconds,active:task.active,done:task.done,selected:orderPick})
window.settled=()=>!moving()&&zone===5&&feedReady
window.advanceRing=()=>{elapsed+=16;callTick()}
window.pending8=()=>{pending={id:35,src:refs[4]};open('send')}
`)
process.env.RAIL_ENTRY=entry;process.env.RAIL_OUT=out
await import('../build.mjs')
const b=await chromium.launch({channel:'chrome'})
try{
 const p=await b.newPage({viewport:{width:1366,height:768}})
 const errors=[]
 p.on('pageerror',e=>{errors.push(e.message);console.log(e.message)})
 const wait=t=>p.waitForTimeout(t),click=k=>p.locator('.device [data-k="'+k+'"]').first().click({timeout:4800})
 const snap=async n=>{await wait(410);await p.screenshot({path:'previews/'+n+'.jpg',quality:91})}
 const state=()=>p.evaluate(()=>window.see())
 const day=d=>p.evaluate(n=>window.day8(n),d)
 await p.goto(pathToFileURL(out).href)
 await p.waitForSelector('.home',{timeout:90000})
 await day(2);await p.evaluate(()=>window.ringTest());await snap('desktop')
 await click('line');await snap('call');await click('talk0');await click('recent')
 await click('desk');await click('calendar');await snap('calendar')
 await click('desk');await click('inbox');await snap('inbox');await click('phone');await click('reply2')
 await click('desk');await click('ticket');await click('takeOrder');await click('select8');await snap('order');await click('dispatch')
 await snap('manager');await click('desk');await click('devices');await snap('devices')
 await click('light1');await click('curtain0');assert.match(await p.locator('[data-k=curtain0]').innerText(),/关/);await click('favor')
 await p.waitForFunction(()=>window.settled(),null,{timeout:16000});await wait(350);await p.keyboard.press('f')
 assert.equal((await state()).done,true);await wait(1600);await snap('sister')
 assert.match(await p.locator('.topic81').innerText(),/放学/)
 await click('ask0')
 await p.waitForSelector('.quoted81')
 await p.waitForFunction(()=>!document.querySelector('.replies').innerText.includes('正在输入'))
 assert.equal(await p.locator('[data-k=ask0],[data-k=ask1]').count(),0)
 await p.evaluate(()=>window.pending8());await click('desk');await click('library');await click('pic1');await click('desk');await click('inbox');await click('mum')
 assert.equal((await state()).drawer,'send')
 assert.equal(await p.locator('.draft img').count(),1)
 await click('care')
 for(const [width,height] of [[1024,600],[1280,720],[1920,1080],[2560,1080],[390,844]]){
  await p.setViewportSize({width,height});await day(3)
  await p.evaluate(()=>window.ringTest())
  await wait(320)
  assert(await p.evaluate(()=>[...document.querySelectorAll('.tile,.tile i,.device')].every(e=>{
    const r=e.getBoundingClientRect();return r.height>36&&r.x>=0&&r.y>=0&&r.right<=innerWidth&&r.bottom<=innerHeight
  })),width+'x'+height)
  await click('line');await click('decline');await click('line');await click('talk1')
  assert.equal((await state()).call.pick,1)
 }
 await p.setViewportSize({width:1280,height:720})
 const scenarios=await p.evaluate(()=>{
  const results=[]
  const push=k=>{const button=document.querySelector('.device [data-k="'+k+'"]');if(!button)throw Error(k+' missing '+JSON.stringify(window.see()));button.click()}
  for(const en of [false,true])for(let n=0;n<8;n++)for(let i=0;i<2;i++){
   window.day8(n,en);window.ringTest();window.advanceRing()
   if(window.see().call.state!=='missed')throw Error('Missed call')
   push('line');push('talk'+i);push('recent');push('desk');push('calendar')
   if(!document.querySelector('.note8'))throw Error('No record')
   push('desk');push('ticket');push('takeOrder')
   if(i){push('select10');push('dispatch');push('ticket')}
   push('select8');push('dispatch')
   const s=window.see()
   if(s.job!==4||s.call.pick!==i||s.result!==(i?'redo':'ok'))throw Error('Bad outcome')
   results.push(s.result)
  }
  return results
 })
 assert.equal(scenarios.length,32);assert.deepEqual(errors,[])
 console.log('32 call/order combinations; 5 viewports; lighting, photo favour, album, saved draft and dispatch OK')
}finally{await b.close();unlinkSync(entry);unlinkSync(out)}
