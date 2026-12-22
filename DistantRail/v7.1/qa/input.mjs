import {chromium} from 'playwright'
import fs from 'node:fs'
import {resolve} from 'node:path'
import {pathToFileURL} from 'node:url'
import assert from 'node:assert/strict'
const old=process.argv.includes('--old'),base=old?'../../v4.0':'..'
const entry=resolve('qa/input.tmp.ts'),file=resolve('qa/input.tmp.html')
fs.writeFileSync(entry,fs.readFileSync('qa/'+base+'/src/main.ts','utf8').replaceAll("from './","from '"+base+"/src/")+
'\nwindow.pose=()=>({yaw,pitch,fov,locked:locked(),moving:moving(),xyz:motor.toArray()})')
process.env.RAIL_ENTRY=entry;process.env.RAIL_OUT=file
await import('../build.mjs')
const browser=await chromium.launch({channel:'chrome'})
try{
 const p=await browser.newPage({viewport:{width:1440,height:900}})
 const click=k=>p.locator('[data-k="'+k+'"]').first().click({timeout:60000}),key=k=>p.keyboard.press(k),wait=t=>p.waitForTimeout(t)
 const pose=()=>p.evaluate(()=>window.pose())
 const rows=[]
 p.on('pageerror',err=>console.error(err))
 await p.goto(pathToFileURL(file).href)
 await click('start');if(!old){;await p.locator('[data-k=say0]').click();await p.locator('[data-k=listen]').click()};await wait(400)
 await key('5');await wait(320)
 for (const route of ['close','close','p','Escape','background','close','p']){
  await key('p');await wait(200);await click('sis')
  await p.mouse.move(1100,730);await wait(100)
  let before=await pose()
  if(route==='close')await click('close')
  else if(route==='background')await p.mouse.click(460,510)
  else await key(route)
  await p.waitForFunction(()=>window.pose().locked,null,{timeout:3000})
  const after=await pose()
  if(!rows.length)await wait(480)
  await p.evaluate(()=>window.dispatchEvent(new MouseEvent('mousemove',{movementY:315,movementX:32})))
  const impulse=await pose()
  await wait(380)
  const settled=await pose()
  await p.evaluate(()=>window.dispatchEvent(new MouseEvent('mousemove',{movementY:-6,movementX:4})))
  const moved=await pose()
  rows.push({route,before,after,impulse,settled,moved})
  await p.waitForFunction(()=>!window.pose().moving)
 }
 console.table(rows.map(({route,before,after,impulse,settled,moved})=>({route,before:before.pitch,after:after.pitch,impulse:impulse.pitch,settled:settled.pitch,moved:moved.pitch})))
 fs.writeFileSync('qa/results/input-'+(old?'4':'7')+'.json',JSON.stringify(rows))
 if(!old){
  for(const r of rows){
   for(const a of ['after','impulse','settled'])for(const k of ['pitch','yaw'])assert.equal(r.before[k],r[a][k])
   assert(r.moved.pitch>r.before.pitch)
  }
  await key('1');await wait(250);await p.waitForFunction(()=>!window.pose().moving)
  await p.keyboard.down('s');await wait(875);await p.keyboard.down('d');await wait(860)
  await p.keyboard.up('s');await p.keyboard.up('d');await wait(120)
  const junction=await pose()
  console.log('S+D',junction.xyz)
  assert(junction.xyz[0]>.2&&junction.xyz[2]===6.54)
 }
}finally{await browser.close();fs.unlinkSync(entry);fs.unlinkSync(file)}
