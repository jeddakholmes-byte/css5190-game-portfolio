// Run from v3.9 with Node 24, Playwright and local Chrome. The shipped HTML
// never imports the probes. Both the entry and the test HTML go to a temp dir.
import {mkdtempSync,readFileSync,writeFileSync,mkdirSync} from 'node:fs'
import {pathToFileURL} from 'node:url'
import {tmpdir} from 'node:os'
import {join,resolve} from 'node:path'
import {createRequire} from 'node:module'
import assert from 'node:assert/strict'
const {chromium}=createRequire(import.meta.url)(process.env.PLAYWRIGHT||'playwright')
const dir=mkdtempSync(join(tmpdir(),'rail-check-'))
const read=p=>readFileSync(p,'utf8')
const main=join(dir,'entry.ts'),page=join(dir,'test.html')
const absolute=s=>s.replaceAll("from './","from '"+resolve('src')+"/")
const world=join(dir,'world.ts')
writeFileSync(world,absolute(read('src/world.ts'))
 .replace('function showContents(mask){','function showContents(mask){if(window.qaAll)mask=127;')
 .replace('if(!(mainMask&(1<<m.owner))','if(!window.qaAll&&!(mainMask&(1<<m.owner))')
 .replace('if(!throughDoor(m))','if(!window.qaAll&&!throughDoor(m))'))
writeFileSync(main,absolute(read('src/main.ts')+'\n'+read('qa/probes.ts')).replaceAll(resolve('src')+'/world',world))
writeFileSync(join(dir,'build.mjs'),read('build.mjs').replace('src/main.ts',main).replace('The-Distant-Rail-V3.9.html',page))
await import(pathToFileURL(join(dir,'build.mjs')))
const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']})
try{
 const p=await browser.newPage({viewport:{width:960,height:540}})
 const errors=[]
 p.on('pageerror',err=>errors.push(err.message))
 await p.goto(pathToFileURL(page).href)
 await p.waitForSelector('.home',{timeout:40000})
 const rows=await p.evaluate(()=>window.support())
 writeFileSync(join(dir,'supports.json'),JSON.stringify(rows,null,1))
 console.log('support file',dir)
 for(const [name,x,y,z,gaps] of rows)assert(gaps.every(g=>g!==null&&g>=-.0001&&g<=({socket:.0095,switch:.017}[name]||.0011)),name+' @ '+[x,y,z]+': '+gaps)
 for(const args of [[0,[0,1.21,-1.16],62],[44,[4.7,2.42,11.45],55],[27,[2.38,2.42,15.24],43]])
  console.log('ms / calls / triangles',args[0],await p.evaluate(a=>window.bench(...a),args))
 await p.evaluate(()=>window.walk(0))
 const shots=join(dir,'events');mkdirSync(shots)
 console.log('JPEG',shots)
 const wide=new Set([1,2,7,9,10,14,16,20,21,22,23,26,28,29,31,34,37,40,42,48,52,53,56])
 for(let i=1;i<=56;i++){
  const [hit,img]=await p.evaluate(([id,fov])=>window.eventFrame(id,fov),[i,wide.has(i)?39:27])
  assert.equal(hit,i,'Detail '+i)
  writeFileSync(join(shots,i+'.jpg'),Buffer.from(img.split(',')[1],'base64'))
 }
 for(let i=1;i<=56;i++){
  const result=await p.evaluate(id=>window.sendProbe(id),i)
  assert.deepEqual(result,[i,i,1,true,1],'Send '+i)
 }
 console.log('All 56 detail shots, standard shots, sister thread, draft recovery and sends passed')
 console.log('Endings',await p.evaluate(()=>window.finishQa()))
 assert.deepEqual(errors,[])
}finally{await browser.close()}
