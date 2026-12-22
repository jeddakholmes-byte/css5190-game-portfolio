import http from 'node:http'
import {readFile} from 'node:fs/promises'
import {resolve,sep} from 'node:path'
const root=resolve(process.argv[2]||'../CSS5190/docs')
const server=http.createServer(async(req,res)=>{
 try{
  const path=resolve(root,'.'+req.url.split('?')[0]+(req.url.endsWith('/')?'index.html':''))
  if(!path.startsWith(root+sep))throw Error()
  const bytes=await readFile(path)
  res.setHeader('Content-Type',path.endsWith('.html')?'text/html; charset=utf-8':path.endsWith('.css')?'text/css':path.endsWith('.jpg')?'image/jpeg':'application/octet-stream')
  res.end(bytes)
 }catch{res.writeHead(404);res.end()}
})
await new Promise(ok=>server.listen(0,'127.0.0.1',ok))
process.argv[2]='http://127.0.0.1:'+server.address().port+'/'
try{await import('./retake.mjs')}finally{server.close()}
