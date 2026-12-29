// Fresh context, production build. No game hooks, storage edits or test mode.
import {chromium} from 'playwright'
import {resolve} from 'node:path'
import {pathToFileURL} from 'node:url'
import {rmSync,writeFileSync,mkdtempSync} from 'node:fs'
import {tmpdir} from 'node:os'
import assert from 'node:assert/strict'
const input=process.argv.slice(2).find(a=>a!=='--keep')||'The-Distant-Rail-V8.3.html'
const dir=mkdtempSync(tmpdir()+'/journey-')
console.log('Capture',dir)
const b=await chromium.launch({channel:'chrome'})
const p=await b.newPage({viewport:{width:1120,height:700}})
const errors=[],log=[]
p.on('pageerror',e=>errors.push(e.message))
const key=k=>p.keyboard.press(k),wait=t=>p.waitForTimeout(t)
const click=k=>p.locator('[data-k="'+k+'"]:visible').first().click({timeout:6000})
const phone=k=>p.locator('.device [data-k="'+k+'"]:visible').first().click({timeout:6000})
const snap=async n=>{await wait(300);await p.screenshot({path:dir+'/'+n+'.jpg',quality:83})}
const txt=async(sel)=>p.locator(sel).first().innerText({timeout:3500})
async function capture(sel){
 const s=await txt(sel);log.push(s);writeFileSync(dir+'/story.txt',log.join('\n---\n'))
}
async function settled(){
 await wait(260)
 await p.waitForFunction(()=>!document.querySelector('#hint')?.innerText.includes('移动中')&&document.querySelector('#route')?.hidden,null,{timeout:24000})
 await wait(200)
}
const sizes=[[1120,700],[1366,768],[1024,600],[1920,1080],[390,844]]
async function measure(sel){
 const a=[]
 for(const [width,height] of sizes){
  await p.setViewportSize({width,height});await wait(80)
  a.push(await p.locator(sel).evaluate(e=>[e.offsetWidth,e.offsetHeight]))
 }
 await p.setViewportSize({width:1120,height:700})
 console.log(sel,a);return a
}
try{
 await p.goto(pathToFileURL(resolve(input)).href,{timeout:90000})
 await p.waitForSelector('.home',{timeout:90000});await click('start')
 let start
 for(let d=0;d<8;d++){
  await p.waitForSelector('.opening')
  if(!d)start=await measure('.opening>article')
  await capture('.opening');await click('say'+(d%2));await capture('.opening article');await click('listen');await wait(720)
  if(!d){
   await key('p');await p.waitForSelector('.app-desk')
   const game=await measure('.app-desk')
   assert.deepEqual(game,start)
   await key('p')
  }
  await key('p');await phone('ticket');await phone('takeOrder')
  await capture('.order8')
  const answers=[/小林/,/16:00/,/排水管/,/8 栋/,/老许/,/先去城北/,/19 号/,/小林/]
  await p.locator('.order8 .choice').filter({hasText:answers[d]}).first().click()
  await phone('dispatch')
  if(await p.locator('.replies [data-k=ticket]').count()){
   await phone('ticket');await p.locator('.order8 .choice').first().click();await phone('dispatch')
  }
  await capture('.thread');await key('p')
  const n=[7,3,3,4,4,4,5,5][d]
  for(let i=0;i<n;i++){
   if(!d){await key(String(i+1));await settled();await snap('room'+i)}
   else{
    for(let h=0;h<3;h++)await key('h')
    await settled()
    if(i===0)await snap('day'+d)
   }
   await key('Space')
   if(!d)await p.waitForFunction(n=>document.querySelectorAll('#nav .taken').length===n,i+1,{timeout:5000})
   else{
    await p.waitForSelector('.draftbar',{timeout:5000})
    await capture('.replies');await phone(i===1?'correct':'care')
    await p.waitForFunction(()=>!document.querySelector('[data-wait]'),null,{timeout:10000})
    log.push(await p.locator('.thread .bubble').last().innerText());await key('p')
   }
   if(await p.locator('#ring8:visible').count()){
    await key('y');await phone('talk'+(d%2));await capture('.onCall');await phone('recent');await key('p')
   }
  }
  await key('Enter');await p.waitForSelector('.diary',{timeout:5500});await capture('.diary');await snap('recap'+d)
  console.log('day',d+1,n,'photos');await click('next')
 }
 for(const answer of [/小照片|一寸照|贴.*照片/,/红绳|红色/,/右袖|右边/,/放学|接我/,/关火/,/给爸|爸爸/]){
  await snap('memory'+log.length);await capture('.memory');await p.locator('.memory button').filter({hasText:answer}).first().click({timeout:4000})
 }
 await capture('.outcome');await snap('ending')
 await click('selfTimer');await p.waitForSelector('.lastShot.exposed',{timeout:18000});await click('home');await p.waitForSelector('.home')
 assert.deepEqual(errors,[]);console.log('Eight days, 35 photos, six memories, family photo and return OK')
}catch(e){console.log((await p.locator('body').innerText()).slice(-550),errors);await snap('fail');throw e}
finally{await b.close();if(!process.argv.includes('--keep'))rmSync(dir,{recursive:true,force:true})}
