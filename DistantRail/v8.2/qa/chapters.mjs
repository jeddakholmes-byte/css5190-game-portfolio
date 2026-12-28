// Use a test-only entry for repeatable chapter states. Keep the actual
// selection, first-day photograph, save/resume and keyboard handlers intact.
import assert from 'node:assert/strict'
import fs from 'node:fs'
import {resolve} from 'node:path'
import {pathToFileURL} from 'node:url'
import {chromium} from 'playwright'
const entry=resolve('qa/chapters.tmp.ts'),out=resolve('qa/chapters.tmp.html')
const src=fs.readFileSync('src/main.ts','utf8').replaceAll("from './","from '../src/")
fs.writeFileSync(entry,src+`
window.chaptersTest={
 photo:()=>refs[0],
 show:(n,english)=>{en=english;document.documentElement.lang=en?'en':'zh';day=n;begin();introduce()},
 inspect:()=>({day,said,elapsed,mode,job,seconds,first:pick(ids.find(id=>pick(id).risk)??ids[0])?.zone}),
 wrap:()=>{refs=refs.map((x,i)=>x||baseline(i));job=4;workOk=true;jobs=1;finishDay()},
 end
}`)
process.env.RAIL_ENTRY=entry;process.env.RAIL_OUT=out
await import('../build.mjs')
const browser=await chromium.launch({channel:'chrome'})
try{
 const p=await browser.newPage({viewport:{width:1366,height:768}})
 const errors=[]
 p.on('pageerror',e=>errors.push(e.message))
 const click=k=>p.locator('[data-k='+k+']').first().click()
 const key=k=>p.keyboard.press(k)
 const snap=async n=>{await p.waitForTimeout(780);await p.screenshot({path:'previews/'+n+'.jpg',quality:91})}
 await p.goto(pathToFileURL(out).href)
 await p.waitForSelector('.home',{timeout:90000})
 await click('start');await snap('opening')
 assert(await p.locator('.opening').evaluate(el=>getComputedStyle(el).backgroundImage.startsWith('url(')))
 await key('Tab')
 assert.equal(await p.evaluate(()=>document.activeElement.dataset.k),'say0')
 await key('Enter');await snap('reply');await key('Enter')
 await p.waitForTimeout(650);await key('Space')
 await p.waitForFunction(()=>!!window.chaptersTest.photo())
 await p.evaluate(()=>window.chaptersTest.wrap());await snap('journal')
 await p.reload();await p.waitForSelector('.home',{timeout:90000})
 await click('continue')
 assert.equal((await p.evaluate(()=>window.chaptersTest.inspect())).day,1)
 await snap('reference')
 for(const [width,height] of [[1366,768],[1024,600]]){
  await p.setViewportSize({width,height})
  for(const english of [false,true])for(let n=0;n<8;n++){
   await p.evaluate(([n,en])=>window.chaptersTest.show(n,en),[n,english])
   const first=await p.locator('.opening .latest').elementHandle()
   const check=async()=>p.evaluate(()=>{
    const state=window.chaptersTest.inspect()
    const photo=document.querySelector('.keepsake img')
    return {fits:[...document.querySelectorAll('.opening>section,.opening>article,.opening footer button')].every(el=>{
     const r=el.getBoundingClientRect()
     return r.top>=0 && r.bottom<=innerHeight+1 && r.right<=innerWidth
    }), photo:state.day===6?(!!document.querySelector('.souvenir i')===(state.said>=0)):!state.day||photo?.src===JSON.parse(localStorage.getItem('rail-photo-80.v1')).refs[state.first],elapsed:state.elapsed}
   })
   assert.deepEqual(await check(),{fits:true,photo:true,elapsed:0},'chapter '+[width,n,english])
   await key(width===1366?'1':'2')
   assert(await first.evaluate(el=>el.isConnected))
   assert.equal(await p.locator('.opening .bubble').count(),n===0?5:3)
   assert.deepEqual(await check(),{fits:true,photo:true,elapsed:0},'reply '+[width,n,english])
   if(!english&&width===1366&&n===6)await snap('corner')
  }
 }
 await p.emulateMedia({reducedMotion:'reduce',colorScheme:'dark'})
 await p.setViewportSize({width:1280,height:720})
 await p.evaluate(()=>window.chaptersTest.show(0,false))
 await key('2')
 await snap('night')
 assert.equal(await p.locator('.opening').evaluate(el=>el.getAnimations({subtree:true}).length),0)
 await key('Enter')
 assert.equal(await p.locator('.opening').count(),0)
 await p.emulateMedia({colorScheme:'light',reducedMotion:'reduce'})
 for(const e of ['A','B','C']){
  await p.evaluate(e=>window.chaptersTest.end(e),e)
  if(e==='C')await snap('reunion')
  assert.equal(await p.locator('.outcome').count(),1)
 }
 await key('Enter')
 await p.waitForSelector('.lastShot')
 await key('Enter')
 await p.waitForSelector('.lastShot.exposed')
 await key('Enter')
 await p.waitForSelector('.home')
 await p.emulateMedia({reducedMotion:'no-preference'})
 await p.evaluate(()=>window.chaptersTest.end('C'))
 await click('selfTimer')
 await p.waitForSelector('.lastShot.exposed',{timeout:14000})
 await click('home')
 await p.waitForSelector('.home')
 assert.deepEqual(errors,[])
 console.log('Chapters, both replies, saved photos, small screens, reduced motion and endings OK')
}finally{await browser.close();fs.unlinkSync(entry);fs.unlinkSync(out)}
