import {chromium} from 'playwright'
import fs from 'node:fs'
import {resolve} from 'node:path'
import {pathToFileURL} from 'node:url'
import assert from 'node:assert/strict'
const version=JSON.parse(fs.readFileSync("../../docs/games/distant-rail/edition.json")).version.slice(1)
const url=process.argv[2]||pathToFileURL(resolve('The-Distant-Rail-V8.3.html')).href
const browser=await chromium.launch({channel:'chrome'})
const p=await browser.newPage({viewport:{width:1366,height:768}})
const key=k=>p.keyboard.press(k),wait=t=>p.waitForTimeout(t),click=k=>p.locator('[data-k='+k+']').first().click({timeout:10000})
const errors=[]
p.on('pageerror',e=>{errors.push(e.message);console.log(e.message)})
p.on('response',r=>{if(r.status()>=400&&r.url().includes('.bin'))console.log(r.status(),r.url().slice(-78))})
try{
 await p.goto(url,{waitUntil:'domcontentloaded',timeout:90000})
 if(url.startsWith('http')&&!url.includes('/games/')){
  assert.equal(await p.locator('main > section').first().getAttribute('id'),'rail')
  assert.equal(await p.locator('main > section').nth(1).getAttribute('id'),'moon')
  assert((await p.locator('#rail').innerText()).includes(version))
  await p.locator('#rail img').scrollIntoViewIfNeeded()
  await p.locator('#rail img').evaluate(img=>img.decode())
  for(const w of [390,1366]){
   await p.setViewportSize({width:w,height:768})
   assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
  }
  if(url.startsWith('http:')){
   await p.evaluate(()=>window.scrollTo(0,0))
   await p.screenshot({path:'previews/portfolio.jpg',quality:93})
  }
  await p.locator('#rail .button-primary').click()
  await p.waitForURL('**/games/distant-rail/')
 }
 await p.waitForSelector('.home',{timeout:240000})
 assert(await p.evaluate(()=>document.querySelector('.home').getAnimations({subtree:true}).some(a=>a.playState==='running')))
 assert((await p.locator('.edition').innerText()).includes(version))
 await click('start');await click('say0');await click('listen');await wait(420)
 await key('Space')
 await p.waitForFunction(()=>document.querySelectorAll('#nav .taken').length===1)
 const read=async()=>{await key('q');const version=JSON.parse(fs.readFileSync("../../docs/games/distant-rail/edition.json")).version.slice(1)
const url=await p.locator('.album img').first().evaluate(i=>i.src);await key('q');await wait(220);return url}
 const first=await read()
 await p.mouse.wheel(0,-275);await wait(600)
 await key('r');await p.waitForSelector('.proof');await wait(300)
 const pair=await p.locator('.proof img').evaluateAll(a=>a.map(x=>x.src))
 assert.equal(pair[0],first);assert.notEqual(pair[1],first)
 if(!url.startsWith('http'))await p.screenshot({path:'previews/retake.jpg',quality:93})
 await key('Escape');assert.equal(await read(),first)
 await key('Space');await p.waitForSelector('.proof')
 const next=await p.locator('.proof img').last().evaluate(x=>x.src)
 await click('useNew');await wait(150)
 assert.equal(await read(),next);assert.notEqual(next,first)
 assert.equal(await p.locator('#nav .taken').count(),1)
 await key('r');await p.waitForSelector('.proof');await click('again');await wait(180)
 assert.equal(await read(),next)
 await key('Escape');await p.waitForSelector('.interlude')
 await p.waitForFunction(()=>!document.pointerLockElement)
 await click('tips');await click('mute');await click('resume')
 await key('Escape');await click('home');await p.waitForSelector('.home')
 assert.deepEqual(errors,[])
 const result={version:'8.3',originalPreserved:true,cancel:true,replace:true,count:1,pause:true,errors}
 console.log(result)
 if(url.startsWith('https:'))result.url=p.url()
 fs.writeFileSync('qa/results/'+(url.startsWith('https:')?'live':'retake')+'.json',JSON.stringify(result))
}finally{await browser.close()}
