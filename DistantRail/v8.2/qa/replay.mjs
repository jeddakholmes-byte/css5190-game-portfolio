// Run from v8.2 with Node 24, Playwright and local Chrome. The shipped HTML
// never imports the probes. Both the entry and the test HTML go to a temp dir.
import {mkdtempSync,rmSync,readFileSync,writeFileSync,mkdirSync} from 'node:fs'
import {pathToFileURL} from 'node:url'
import {tmpdir} from 'node:os'
import {join,resolve} from 'node:path'
import {createRequire} from 'node:module'
import assert from 'node:assert/strict'
const {chromium}=createRequire(import.meta.url)(process.env.PLAYWRIGHT||'playwright')
mkdirSync('qa/results',{recursive:true})
const dir=mkdtempSync(join(tmpdir(),'rail-check-'))
if(!process.argv.includes('--build-only')&&!process.argv.includes('--keep')){
 process.on('exit',()=>rmSync(dir,{recursive:true,force:true}))
}
const read=p=>readFileSync(p,'utf8')
const main=join(dir,'entry.ts'),page=join(dir,'test.html')
const absolute=s=>s.replaceAll("from './","from '"+resolve('src').replaceAll('\\','/')+"/")
const world=join(dir,'world.ts').replaceAll('\\','/')
writeFileSync(world,absolute(read('src/world.ts'))
 .replace('function showContents(mask){','function showContents(mask){if(window.qaAll)mask=127;')
 .replace('if(!(mainMask&(1<<m.owner))','if(!window.qaAll&&!(mainMask&(1<<m.owner))')
 .replace('if(!throughDoor(m))','if(!window.qaAll&&!throughDoor(m))'))
writeFileSync(main,absolute(read('src/main.ts').replaceAll('if(!dev)introduce()', 'said=0')+'\n'+read('qa/probes.ts')).replaceAll(resolve('src').replaceAll('\\','/')+'/world',world))
process.env.RAIL_ENTRY=main;process.env.RAIL_OUT=page
await import('../build.mjs')
console.log('QA directory',dir)
if(process.argv.includes('--build-only'))process.exit(0)
const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']})
try{
 const p=await browser.newPage({viewport:{width:960,height:540}})
 const errors=[]
 p.on('pageerror',err=>errors.push(err.message))
 await p.goto(pathToFileURL(page).href)
 await p.waitForSelector('.home',{timeout:40000})
 const sweep=await p.evaluate(()=>window.clearance())
 console.log('clearance',sweep.rooms,sweep.segments,sweep.collisions.length,sweep.collisions.slice(0,2))
 writeFileSync('qa/results/clearance.json',JSON.stringify(sweep))
 assert.equal(sweep.rooms,7);assert.deepEqual(sweep.collisions,[])
 const rows=await p.evaluate(()=>window.support())
 writeFileSync('qa/results/supports.json',JSON.stringify(rows,null,1))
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
 await p.evaluate(()=>{document.querySelector('[data-k=pause]').click()})
 await p.locator('[data-k=home]').click()
 await p.locator('[data-k=archive]').click()
 assert.equal(await p.locator('.found').count(),56)
 assert.equal(await p.locator('.earned').count(),4)
 await p.locator('[data-k=item36]').click()
 await p.waitForTimeout(350)
 await p.screenshot({path:'previews/complete.jpg',quality:94})
 await p.keyboard.press('Escape')
 console.log('All 56 detail shots, standard shots, sister thread, draft recovery and sends passed')
 const endings=await p.evaluate(()=>window.finishQa())
 console.log('Endings',endings)
 const branches=await p.evaluate(()=>window.checkBranches())
 console.log('Message branches',branches)
 writeFileSync('qa/results/replay.json',JSON.stringify({tested:56,clearance:sweep,endings,branches,errors},null,2))
 assert.deepEqual(errors,[])
}finally{await browser.close()}
