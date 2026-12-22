import {chromium} from 'playwright'
import {pathToFileURL} from 'node:url'
import {resolve} from 'node:path'
import assert from 'node:assert/strict'
const b=await chromium.launch({channel:'chrome'})
try{
const p=await b.newPage({viewport:{width:1366,height:768}}),errors=[]
p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text().slice(0,800))})
const wait=t=>p.waitForTimeout(t),key=k=>p.keyboard.press(k),snap=async n=>{await wait(420);await p.screenshot({path:'previews/'+n+'.jpg',quality:94})}
const click=k=>p.locator('[data-k="'+k+'"]').first().click({timeout:6000})
await p.goto(pathToFileURL(resolve('The-Distant-Rail-V7.0.html')).href)
await p.waitForSelector('.home',{timeout:60000})
await wait(2450);await snap('title');await click('archive');await click('item38');await snap('book')
assert.equal(await p.locator('.index button').count(),56)
await key('ArrowRight');await click('unseen');await key('Escape')
await click('guide');await snap('guide');await key('Escape')
await click('start');await snap('opening');await p.locator('[data-k=say0]').click();await p.locator('[data-k=listen]').click();await wait(480);await key('5');await wait(1920);await snap('turn')
await wait(3300);await snap('bath');await key('p');await snap('phone')
await key('p');await key('Escape');await snap('pause')
assert.deepEqual(errors,[])
}finally{await b.close()}
