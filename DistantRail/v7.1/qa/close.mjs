import {closeViews} from '../src/close.ts'
import {createRequire} from 'node:module'
import fs from 'node:fs'
import {pathToFileURL} from 'node:url'
import {resolve} from 'node:path'
const {chromium}=createRequire(import.meta.url)(process.env.PLAYWRIGHT||'playwright')
const [file,dir]=process.argv.slice(2)
fs.mkdirSync(dir,{recursive:true})
let b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']})
try{
 let p=await b.newPage({viewport:{width:1152,height:720}})
 p.on('pageerror',e=>console.log(e.message))
 await p.goto(pathToFileURL(resolve(file)).href)
 await p.waitForSelector('.home')
 await p.evaluate(()=>window.walk(0))
 let miss=[]
 for(let i=1;i<=56;i++){
  let fov=closeViews[i-1]
  let [hit,url]=await p.evaluate(a=>window.eventFrame(...a),[i,fov])
  if(hit!==i)miss.push(i)
  fs.writeFileSync(dir+'/'+i+'.jpg',Buffer.from(url.split(',')[1],'base64'))
 }
 if(miss.length)throw Error('miss '+miss);console.log('56 close-up shots passed')
}finally{await b.close()}
