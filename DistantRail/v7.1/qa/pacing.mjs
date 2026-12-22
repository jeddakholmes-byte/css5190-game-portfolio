import {chromium} from 'playwright'
import fs from 'node:fs'
import {resolve} from 'node:path'
import {pathToFileURL} from 'node:url'
import assert from 'node:assert/strict'
const entry=resolve('qa/hints.tmp.ts'),file=resolve('qa/hints.tmp.html')
fs.writeFileSync(entry,fs.readFileSync('src/main.ts','utf8').replaceAll("from './","from '../src/")+`
window.inspect=()=>({level,leadId,search,seconds,deadline,elapsed,job,mode,said,moving:moving(),id:pending?.id})
window.testDay=d=>{start();day=d;plan[d]=d?[24,36,49]:[];begin();introduce()}
window.focusTest=(n,x,y,z,f,l)=>{
 start();begin();freeze=true;releaseMode=true
 drapes[n]=!!l;lighting(n,1,localLights,drapes)
 drive(stations[n],place(n,x,y,z));advance(8,0,0);zoom=fov=f;animate(now,5)
}
window.testHints=()=>{
 let passes=[]
 start();day=1;begin();ids=[24,35,49];nudge(true);if(leadId!==35)throw Error('prioritise hazard')
 for(let i=1;i<=56;i++){
  start();day=1;begin();ids=[i];setDay(ids);tickHint(16.1)
  if(level!==1||leadId!==i)throw Error("first cue "+i)
  tickHint(16);if(level!==2)throw Error('second cue')
  nudge(true);advance(12,0,0)
  cam.position.copy(motor);cam.rotation.set(pitch,yaw,0,'YXZ');cam.fov=54;cam.updateProjectionMatrix()
  if(photoHit()!==i)throw Error("guided photo "+i)
  passes.push(i)
 }
 start();day=1;begin();errorsHere=2;tickHint(.1)
 if(level!==1)throw Error('miss cue')
 assistOn=false;level=0;tickHint(99);if(level)throw Error('silent mode')
 assistOn=true;home()
 return passes
}
`)
process.env.RAIL_ENTRY=entry;process.env.RAIL_OUT=file
await import('../build.mjs')
const b=await chromium.launch({channel:'chrome'})
try{
 const p=await b.newPage({viewport:{width:1280,height:800}})
 const errors=[]
 p.on('pageerror',e=>errors.push(e.message))
 const key=k=>p.keyboard.press(k),wait=t=>p.waitForTimeout(t),click=k=>p.locator('[data-k='+k+']').first().click({timeout:3500})
 const state=()=>p.evaluate(()=>window.inspect())
 const snap=async tag=>{await wait(420);await p.screenshot({path:'previews/'+tag+'.jpg',quality:95})}
 await p.goto(pathToFileURL(file).href);await p.waitForSelector('.home',{timeout:60000})
 const passes=await p.evaluate(()=>window.testHints())
 console.log('Guided',passes.length)
 for(let i=0;i<8;i++)for(let j=0;j<2;j++){
  await p.evaluate(i=>window.testDay(i),i);await key(''+(1+j))
  assert.equal((await state()).said,j);assert.equal((await state()).elapsed,0);assert.equal(await p.locator('.opening .bubble').count(),3)
 }
 await p.evaluate(()=>window.testDay(1));await click('say1');await click('listen')
 await key('q');const held=await state();await wait(1300)
 assert.equal((await state()).seconds,held.seconds);await key('q')
 await p.waitForFunction(()=>window.inspect().level===1,null,{timeout:28000})
 await snap('hint');const a=await state()
 assert.equal(a.leadId,24);assert.equal(a.job,1)
 await key('p');await click('sis');const at=await state();await wait(1000)
 assert.equal((await state()).deadline,at.deadline)
 await click('phone');await click('reply4');await key('p')
 await p.waitForFunction(()=>window.inspect().level===2,null,{timeout:26000})
 await snap('hint2');const c=await state()
 await key('h');await p.waitForFunction(()=>!window.inspect().moving)
 await snap('guide24');await key('Space');await wait(550)
 assert.equal((await state()).id,24)
 const draft=await state();await wait(5200)
 assert.equal(draft.seconds,(await state()).seconds)
 await p.waitForFunction(()=>window.inspect().job===3,null,{timeout:10000})
 assert(await p.locator('#workFlag').isVisible())
 assert.equal(await p.locator('#workDot').innerText(),'1')
 const remaining=(await state()).deadline
 await wait(560);assert.equal((await state()).deadline,remaining)
 assert.equal((await state()).id,24)
 await snap('manager')
 await p.locator('#workFlag').click();await wait(300)
 assert.equal((await state()).job,3)
 await click('reply8');await click('mum');await key('1')
 assert.equal((await state()).level,0);assert.equal((await state()).leadId,0)
 await key('p');await key('Escape');await click('home')
 for(let [tag,...args] of [['street',0,-3.85,1.9,-.16,48],['courtyard',1,3.85,1.9,-.16,48],['bedroom',3,3.85,1.9,-.16,48],['fabric',3,3.85,1.9,-.16,48,true],['cupboards',1,-.9,.75,-2.08,28],['tools',1,-3.7,1.57,-.64,25],['pencils',5,1.55,1.1,-1.65,13],['bolts',6,2.53,1.2,.18,43]]){
  await p.evaluate(a=>window.focusTest(...a),args);await snap('rooms/'+tag)
 }
 assert.deepEqual(errors,[])
 fs.writeFileSync('qa/results/hints.json',JSON.stringify({passes,openings:16,held,a,c,draft,errors},null,2))
 console.log('Story, hint timing, draft and work passed')
}finally{await b.close();fs.unlinkSync(entry);fs.unlinkSync(file)}
