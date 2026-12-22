import fs from 'node:fs'
import {chromium} from 'playwright'
import {resolve} from 'node:path'
import {pathToFileURL} from 'node:url'
import {events} from '../src/data.ts'
const browser=await chromium.launch({channel:'chrome'})
try{
 const p=await browser.newPage({viewport:{width:1080,height:800}})
 for(let z=0;z<7;z++){
  const group=events.filter(e=>e.zone===z)
  const html='<meta charset=utf-8><style>body{margin:0;background:#172622;color:#f5ede1;display:grid;grid-template-columns:1fr 1fr;gap:12px;padding:16px;font:16px system-ui}a{color:inherit;text-decoration:none}img{width:100%;display:block;margin-bottom:7px}b{color:#bccebf;padding:0 14px}</style>'+group.map(e=>'<a href="events/'+e.id+'.jpg"><img src="events/'+e.id+'.jpg"><b>'+String(e.id).padStart(2,'0')+'</b>'+e.zh+'</a>').join('')
  const name='previews/room'+z
  fs.writeFileSync(name+'.html',html)
  await p.goto(pathToFileURL(resolve(name+'.html')).href)
  await p.evaluate(()=>Promise.all(Array.from(document.images,i=>i.decode())))
  await p.screenshot({path:name+'.jpg',quality:93,fullPage:true})
 }
}finally{await browser.close()}
