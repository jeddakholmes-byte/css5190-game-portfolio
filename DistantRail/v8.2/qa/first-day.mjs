// Use the actual offline or deployed release without test entry points.
import {chromium} from 'playwright'
import assert from 'node:assert/strict'
import {resolve} from 'node:path'
import {pathToFileURL} from 'node:url'
import {readFileSync} from 'node:fs'
import {createHash} from 'node:crypto'
const meta=JSON.parse(readFileSync('../../docs/games/distant-rail/edition.json'))
const online=process.argv[2]
const browser=await chromium.launch({channel:'chrome'})
const p=await browser.newPage({viewport:{width:1366,height:768}})
const errors=[]
p.on('pageerror',e=>errors.push(e.message))
const key=k=>p.keyboard.press(k)
const tap=k=>p.locator('[data-k="'+k+'"]:visible').first().click({timeout:8000})
const app=k=>p.locator('.device [data-k="'+k+'"]:visible').first().click({timeout:8000})
try{
 await p.goto(online||pathToFileURL(resolve(meta.name)).href,{waitUntil:'domcontentloaded',timeout:90000})
 if(online){
  const hero=p.locator('#rail')
  assert.ok((await hero.innerText()).includes('Version '+meta.version.slice(1)))
  const ref=await hero.locator('a').first().getAttribute('href')
  assert.equal(ref,'games/distant-rail/')
  assert.ok((await hero.locator('.button-quiet').getAttribute('href')).endsWith('DistantRail/'+meta.version))
  await hero.locator('img').evaluate(i=>i.decode())
  const res=await p.request.get(new URL(await hero.locator('img').getAttribute('src'),p.url()).href)
  assert.equal(createHash('sha256').update(await res.body()).digest('hex'),createHash('sha256').update(readFileSync('previews/desktop.jpg')).digest('hex'))
  for(const width of [390,1366]){
   await p.setViewportSize({width,height:768})
   assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
  }
  await hero.locator('.button-primary').click()
  await p.waitForURL('**/games/distant-rail/')
 }
 await p.waitForSelector('.home',{timeout:240000})
 assert.ok((await p.locator('.edition').innerText()).includes(meta.version.slice(1)))
 await tap('start')
 const messages=await p.locator('.opening article section .bubble').allTextContents()
 assert.equal(messages.length,3)
 assert.match(messages.join(''),/摄像头.*拍张照.*你拍吧/)
 assert.doesNotMatch(messages.join(''),/摁|按下绿|灰键/)
 await tap('say0');await tap('listen')
 await p.waitForSelector('#nav');await p.waitForTimeout(650);await key('Space')
 await p.waitForSelector('#nav .taken')
 await p.waitForSelector('#ring8:visible');await key('p');await p.waitForSelector('.app-desk');await key('y')
 await app('decline');await app('line');await app('talk0');await app('recent');await app('desk')
 assert.equal(await p.locator('.tile').count(),7)
 await app('calendar');await p.waitForSelector('.note8');await key('Backspace')
 await app('ticket');await app('takeOrder');await app('select10');await app('dispatch')
 await app('ticket');await app('select8');await app('dispatch')
 assert.match(await p.locator('.jobResult').innerText(),/改/)
 await app('desk');await app('library');await p.locator('.thumb8 button').first().click()
 await p.locator('img.full8').evaluate(i=>i.decode())
 await key('p');await p.waitForSelector('.device',{state:'detached'})
 assert.equal(await p.locator('#nav .taken').count(),1)
 assert.deepEqual(errors,[])
 console.log('OK',p.url(),meta.version,'photo, incoming call, callback, calendar, corrected order, original photo')
} catch(e){
 console.log(await p.locator('body').innerText().then(s=>s.slice(0,390)).catch(()=>''),errors)
 throw e
}finally{await browser.close()}
