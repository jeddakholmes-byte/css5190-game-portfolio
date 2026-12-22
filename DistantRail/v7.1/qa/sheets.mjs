import fs from 'node:fs'
import {chromium} from 'playwright'
import {pathToFileURL} from 'node:url'
import {resolve} from 'node:path'
const browser=await chromium.launch({channel:'chrome'})
try{
 const p=await browser.newPage({viewport:{width:1200,height:500}})
 await p.goto(pathToFileURL(resolve('README.md')).href)
 for(const [k,folder,items,cols] of [
 ['rooms','previews/rooms',fs.readdirSync('previews/rooms').filter(n=>n.endsWith('.jpg')),3],
 ['changes','previews/events',Array.from({length:56},(_,i)=>(i+1)+'.jpg'),5],
 ['journey','previews/final',fs.readdirSync('previews/final').filter(n=>n.endsWith('.jpg')&&n.startsWith('d')),5]
 ]){
  if(!items.length||!fs.existsSync(folder))continue
  await p.setContent('<style>body{display:grid;grid-template-columns:repeat('+cols+',1fr);margin:0;background:#182623;color:#fff;font:12px consolas;gap:4px}img{width:100%;display:block}</style>'+items.map(n=>'<section><img src="'+pathToFileURL(resolve(folder,n)).href+'">'+n.split('.')[0]+'</section>').join(''))
  await p.evaluate(()=>Promise.all([...document.images].map(i=>i.decode())))
  await p.screenshot({path:'qa/results/'+k+'.jpg',quality:92,fullPage:true})
 }
}finally{await browser.close()}
