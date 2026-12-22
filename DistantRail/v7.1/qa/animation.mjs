import {chromium} from 'playwright'
import {resolve} from 'node:path'
import {pathToFileURL} from 'node:url'
import assert from 'node:assert/strict'
import fs from 'node:fs'
const b=await chromium.launch({channel:'chrome'})
try{
 const p=await b.newPage({viewport:{width:1366,height:768}})
 const errors=[],key=k=>p.keyboard.press(k),click=k=>p.locator('[data-k="'+k+'"]').first().click()
 p.on('pageerror',e=>errors.push(e.message))
 await p.goto(pathToFileURL(resolve('The-Distant-Rail-V7.1.html')).href)
 await p.waitForSelector('.home',{timeout:60000})
 const animations=()=>p.evaluate(()=>document.getAnimations().filter(a=>a.playState==='running').map(a=>[a.animationName,a.currentTime]))
 const title=await animations()
 await p.waitForTimeout(400)
 const later=await animations()
 for(const name of ['drift','afternoon']){
  assert(later.find(a=>a[0]===name)[1]>title.find(a=>a[0]===name)[1])
 }
 await click('start')
 assert(await p.evaluate(()=>document.querySelector('.carriage').getAnimations().some(a=>a.playState==='running')))
 const x=await p.locator('.carriage').evaluate(s=>s.getBoundingClientRect().x)
 await p.waitForTimeout(620)
 assert(Math.abs(await p.locator('.carriage').evaluate(s=>s.getBoundingClientRect().x)-x)>3)
 await click('say0');await click('listen');await p.waitForTimeout(1600)
 const sample=()=>p.evaluate(()=>new Promise(ok=>requestAnimationFrame(()=>{
  const c=document.createElement('canvas')
  c.width=96;c.height=54
  const g=c.getContext('2d')
  g.drawImage(document.querySelector('canvas'),0,0,96,54)
  const pixels=g.getImageData(0,0,96,54).data
  let l=0
  for(let j=0;j<pixels.length;j+=4)l+=(pixels[j]+pixels[j+1]+pixels[j+2])/3
  ok(+(l/(96*54)).toFixed(2))
 })))
 const steps=[]
 for(const k of ['c','l','c','l']){
  const levels=[await sample()];await key(k)
  for(let j=0;j<7;j++){await p.waitForTimeout(218);levels.push(await sample())}
  steps.push([k,levels])
  console.log(k,levels)
  assert(Math.max(...levels)-Math.min(...levels)>1)
  assert(levels.every(n=>n>1))
 }
 await key('p');await p.waitForSelector('.phone');await key('p')
 await key('Escape');await p.waitForSelector('.interlude')
 await click('lang');await p.waitForSelector('.pauseNav')
 await click('resume')
 await key('Escape');await click('home');await p.waitForSelector('.home')
 assert.deepEqual(errors,[])
 fs.writeFileSync('qa/results/animation.json',JSON.stringify({animations:[...new Set(title.map(x=>x[0]))],steps,errors}))
}finally{await b.close()}
