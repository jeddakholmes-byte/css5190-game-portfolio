import {createRequire} from 'node:module'
import {pathToFileURL} from 'node:url'
import {resolve} from 'node:path'
import assert from 'node:assert/strict'
const {chromium}=createRequire(import.meta.url)(process.env.PLAYWRIGHT||'playwright')
const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']})
try{
 const p=await b.newPage({viewport:{width:1440,height:900}})
 const errors=[];p.on('pageerror',e=>errors.push(e.message))
 await p.goto(pathToFileURL(resolve('The-Distant-Rail-V7.1.html')).href)
 const click=k=>p.locator('[data-k="'+k+'"]').first().click({timeout:5000})
 await p.waitForSelector('.home',{timeout:60000});await click('start');await p.locator('[data-k=say0]').click();await p.locator('[data-k=listen]').click();await p.waitForTimeout(500);await p.keyboard.press('F2')
 await p.selectOption('#sample','33')
 await click('showSample');await p.waitForTimeout(3980)
 await p.screenshot({path:'previews/gallery.jpg',quality:91})
 await click('wideSample');await p.waitForTimeout(740)
 await click('detailSample');await p.waitForTimeout(850)
 for(let i=0;i<56;i++){
  assert((await p.locator('aside header').innerText()).includes(String((i+32)%56+1).padStart(2,'0')+' / 56'))
  await click('nextSample')
 }
 await click('backSample')
 assert(await p.locator('#sample').isVisible())
 await p.keyboard.press('F2');await p.waitForTimeout(500)
 assert(!await p.locator('#sample').isVisible());assert.deepEqual(errors,[])
 await p.keyboard.press('Escape');await click('home');await click('archive')
 assert.equal(await p.locator('.found').count(),0)
 console.log('F2 zoom, all 56 selections, return passed')
}finally{await b.close()}
