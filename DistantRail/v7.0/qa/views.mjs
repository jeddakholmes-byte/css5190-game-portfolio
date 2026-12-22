import fs from 'node:fs'
import {resolve} from 'node:path'
import {pathToFileURL} from 'node:url'
import {chromium} from 'playwright'
import assert from 'node:assert/strict'
const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']})
try{
 const p=await browser.newPage({viewport:{width:1440,height:900}})
 const errors=[]
 p.on('pageerror',err=>errors.push(err.message))
 p.on('console',msg=>{if(msg.type()==='error')errors.push(msg.text().slice(0,500))})
 await p.goto(pathToFileURL(resolve('The-Distant-Rail-V7.0.html')).href)
 await p.locator('[data-k=start]').click({timeout:60000});await p.locator('[data-k=say0]').click();await p.locator('[data-k=listen]').click()
 const wait=t=>p.waitForTimeout(t)
 const press=k=>p.keyboard.press(k)
 const stop=async k=>{
  await press(''+k);await wait(245)
  await p.waitForFunction(()=>!document.querySelector('#hint').innerText.includes('移动中'))
  await wait(380)
 }
 fs.mkdirSync('previews/rooms',{recursive:true})
 const snap=tag=>p.screenshot({path:'previews/rooms/'+tag+'.jpg',quality:95})
 for(const k of [1,2,3,4,5,6,7]){
  await stop(k);await snap('room'+k)
  await press('Space')
  await p.waitForFunction(i=>document.querySelectorAll('#nav .taken').length===i,k,{timeout:4500})
  await wait(200)
  if(k===4||k===5){
   await stop(k);await snap('glass'+k)
   await p.mouse.wheel(0,-880);await wait(600);await snap('lens'+k)
  }
 }
 await press('q');await p.locator('[data-k=ref0]').click();await wait(400)
 const img=p.locator('.album.single img')
 const w=await img.evaluate(el=>el.naturalWidth)
 assert.equal(w,1440)
 await snap('album');await press('q')
 await press('p');await wait(400)
 const before=await p.locator('.phone header strong').innerText()
 await p.locator('[data-k=pause]').click()
 await p.locator('[data-k=resume]').click();await wait(390)
 assert.equal(await p.locator('.phone header strong').innerText(),before)
 await press('p');await press('Escape');await p.locator('[data-k=detail]').click()
 await p.locator('[data-k=resume]').click();await wait(400)
 assert.deepEqual(errors,[])
 console.log('Album natural width, pause, phone and quality',w,before,await p.locator('canvas').evaluate(c=>[c.width,c.height]))
}finally{await browser.close()}
