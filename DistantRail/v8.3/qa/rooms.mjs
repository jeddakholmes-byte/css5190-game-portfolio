import {chromium} from 'playwright'
import {resolve} from 'node:path'
import {pathToFileURL} from 'node:url'
import fs from 'node:fs'
import assert from 'node:assert/strict'
import {tmpdir} from 'node:os'
const folder=fs.mkdtempSync(tmpdir()+'/rail-rooms-')
console.log(folder)
const entry=resolve('qa/rooms.tmp.ts'),out=resolve('qa/rooms.tmp.html')
const code=fs.readFileSync('src/main.ts','utf8').replaceAll("from './","from '../src/")
fs.writeFileSync(entry,code+`
import {scene as roomScene} from '../src/world'
window.testWasher=()=>{
 const door=roomScene.getObjectByName('washer-door'),drum=roomScene.getObjectByName('washer-drum')
 let pair
 roomScene.traverse(o=>{if(o.userData.pair)pair=o.userData.pair})
 const glass=door.matrixWorld.clone(),range=pair.map(()=>[1,-1])
 let step=0,previous=pair.map(o=>o.position.clone())
 for(let i=0;i<=288;i++){
  tickObjects(i/60)
  door.updateWorldMatrix(true,false)
  if(!door.matrixWorld.equals(glass))throw Error('Washer door moved')
  if(Math.abs(drum.rotation.z-i/60*1.09/1.32)>1e-6)throw Error('Drum lost sync')
  pair.forEach(({position:p},j)=>{
   if(Math.hypot(p.x,p.y)>.199)throw Error('Shoe centre left drum')
   if(i)step=Math.max(step,p.distanceTo(previous[j]))
   previous[j].copy(p)
   range[j]=[Math.min(range[j][0],p.y),Math.max(range[j][1],p.y)]
  })
 }
 if(step>.05||range.some(([lo,hi])=>hi-lo<.09))throw Error('Stalled or discontinuous shoe motion')
 setDay([]);tickObjects(5)
 if(drum.rotation.z!==0)throw Error('Drum kept turning')
 return {samples:289,step,range}
}
window.inspectRoom=([i,x,y,z,f,id,t=0,stop])=>{
 if(mode==='home')start()
 mode='review';root.hidden=true;zone=i;view='lens'
 setDay(id?[id]:[]);reset()
 drive(stop??stations[i],place(i,x,y,z));advance(20,0,0)
 cam.position.copy(motor);cam.lookAt(place(i,x,y,z));cam.fov=f;cam.updateProjectionMatrix()
 lighting(i,1,localLights,drapes);rig(0,0,yaw,pitch,view);animate(1,3);tickObjects(t);draw()
 return id?photoHit():0
}`)
process.env.RAIL_ENTRY=entry;process.env.RAIL_OUT=out
await import('../build.mjs')
const b=await chromium.launch({channel:'chrome'})
try{
 const p=await b.newPage({viewport:{width:864,height:540}})
 const errors=[];p.on('pageerror',e=>errors.push(e.message))
 await p.goto(pathToFileURL(out).href)
 await p.waitForSelector('.home',{timeout:90000})
 const shots={lounge:[0,-2.67,.62,4.25,36,0,0,5],kitchen:[1,0,1.43,-2.52,39],tools:[1,-3.77,1.64,-.72,42,0,0,24],sink:[1,1.12,1.24,-2.48,28,0,0,6],stove:[1,-.92,1.37,-2.46,23,11,0,6],fridge:[1,2.94,1.29,-2.35,34,9],table:[1,.45,.86,0,38,10],hall:[2,.14,1.44,-2.8,67],bench:[2,6.53,1.17,.48,49,0,0,12],bed:[3,-1.13,1.42,-1.9,48],bath:[4,.1,1.33,-2.07,48],tap:[4,3.58,1.3,1.95,47,0,0,44],washer:[4,-2.61,.654,-1.52,23,33,0,9],spin:[4,-2.61,.654,-1.52,23,33,1.2,9],wc:[4,-.89,.67,-1.8,25,0,0,9],study:[5,0,1.63,-1.76,51],sew:[6,0,1.38,-1.19,64]}
 for(const [n,v] of Object.entries(shots)){
  if(process.argv[2]&&!process.argv.slice(2).includes(n))continue
  await p.evaluate(v=>window.inspectRoom(v),v)
  await p.waitForTimeout(100)
  await p.screenshot({path:folder+'/'+n+'.jpg',quality:91})
 }
 await p.evaluate(v=>window.inspectRoom(v),shots.washer)
 console.log('Washer',await p.evaluate(()=>window.testWasher()))
 assert.deepEqual(errors,[]);console.log('Captured.')
}finally{await b.close();fs.unlinkSync(entry);fs.unlinkSync(out)}
