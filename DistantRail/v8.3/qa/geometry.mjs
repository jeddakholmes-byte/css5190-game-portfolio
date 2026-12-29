// Measure rendered borders and test pointer targets on the actual release.
import assert from 'node:assert/strict'
import {chromium} from 'playwright'
import {pathToFileURL} from 'node:url'
import {readFileSync,writeFileSync} from 'node:fs'
const meta=JSON.parse(readFileSync('../../docs/games/distant-rail/edition.json'))
const sizes=[[1120,700],[1366,768],[1024,600],[1920,1080],[390,844]]
const browser=await chromium.launch({channel:'chrome'})
try{
 const page=await browser.newPage({viewport:{width:1024,height:600},reducedMotion:'reduce'})
 const errors=[],rows=[]
 page.on('pageerror',e=>errors.push(e.message))
 const click=k=>page.locator('[data-k="'+k+'"]:visible').first().click({timeout:5500})
 const measure=async (screen,selector)=>{
  await page.waitForSelector(selector)
  const dimensions=[]
  for(const [width,height] of sizes){
   await page.setViewportSize({width,height})
   const box=page.locator(selector)
   await box.scrollIntoViewIfNeeded()
   const {size,blocked}=await box.evaluate(el=>{
    const r=el.getBoundingClientRect()
    const blocked=[...el.querySelectorAll('button')].filter(b=>{
     if(!b.getClientRects().length||b.closest('.appBody,.thread'))return false
     const a=b.getBoundingClientRect()
     const hit=document.elementFromPoint(a.x+a.width/2,a.y+a.height/2)
     return !b.contains(hit)
    }).map(b=>b.dataset.k)
    return {size:[el.offsetWidth,el.offsetHeight],blocked}
   })
   assert.deepEqual(blocked,[],[screen,width,height].join(' '))
   assert(size[0]<width&&size[1]<height&&Math.abs(size[0]/size[1]-.525)<.002)
   dimensions.push(size)
  }
  await page.setViewportSize({width:1024,height:600})
  if(rows.length)assert.deepEqual(dimensions,rows[0].dimensions,screen)
  rows.push({screen,dimensions})
 }
 await page.goto(pathToFileURL(meta.name).href)
 await page.waitForSelector('.home',{timeout:90000});await click('start')
 await measure('opening','.opening>article')
 await click('say1');await measure('reply','.opening>article')
 await click('listen');await page.waitForSelector('#nav');await page.keyboard.press('p')
 await measure('home','.app-desk')
 for(const colorScheme of ['dark','light']){
  await page.emulateMedia({colorScheme})
  const readable=await page.locator('.app-desk .appTop button:last-child').evaluate(el=>{
   const [r,g,b,alpha=1]=getComputedStyle(el).backgroundColor.match(/[0-9.]+/g).map(Number)
   const luminance=[r,g,b].map(x=>((x*alpha+255*(1-alpha))/255+.055)/1.055).reduce((sum,x,i)=>sum+x**2.4*[.2126,.7152,.0722][i],0)
   return getComputedStyle(el).color==='rgb(255, 255, 255)'&&1.05/(.05+luminance)>4.5
  })
  assert(readable,'Close label over a bright wallpaper in '+colorScheme)
 }
 await click('ticket');await click('takeOrder')
 await measure('ticket','.app-ticket')
 await page.keyboard.press('1')
 const confirm=page.locator('[data-k=dispatch]')
 assert(await confirm.evaluate(b=>{
  const r=b.getBoundingClientRect()
  return b.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2))
 }))
 await click('dispatch');await measure('manager','.chat8')
 await click('sis');await measure('sister','.chat8')
 await click('mum');await measure('mum','.chat8')
 assert.deepEqual(errors,[])
 writeFileSync('qa/results/geometry.json',JSON.stringify({sizes,rows,errors},null,2))
 console.log(rows.length,'screens at',sizes.length,'viewport sizes',rows[0].dimensions)
}finally{await browser.close()}
