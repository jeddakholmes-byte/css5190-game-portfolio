import {createRequire} from 'node:module'
import fs from 'node:fs'
import {pathToFileURL} from 'node:url'
import {resolve} from 'node:path'
const {chromium}=createRequire(import.meta.url)(process.env.PLAYWRIGHT||'playwright')
const [file,out]=process.argv.slice(2)
const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']})
try{
 const p=await b.newPage({viewport:{width:480,height:300}})
 await p.goto(pathToFileURL(resolve(file)).href);await p.waitForSelector('.home')
 await p.evaluate(()=>{window.walk(0);window.compareEvents()})
 const poses=[],results=[]
 for(const [x,z,tx,tz] of [[0,10.08,2.38,15.274],[8,10.08,4.67,11.45]]){
  for(const zz of [6.54,7.94,8.52,8.61,8.77,9.2,z]){
   const yaw=Math.atan2(x-tx,zz-tz)
   for(const pan of [-.54,0,.54])poses.push([x,zz,yaw+pan,-.26,66])
  }
  const xx=x===0?2.29:5.71,zz=x===0?12.28:11.45
  const yaw=Math.atan2(xx-tx,zz-tz)
  for(let i=-9;i<=9;i++)poses.push([xx,zz,yaw+i*.12,-.11,57])
  for(const f of [66,43,28,19,13,8.5])poses.push([xx,zz,yaw,0,f])
 }
 for(const x of [-4.01,-3.99,-2,0,4,6,8,11.99,12.01])for(const a of [-1.57,1.57])poses.push([x,6.54,a,-.24,72])
 for(const pose of poses)results.push([pose,...await p.evaluate(a=>window.comparePose(a),pose)])
 fs.writeFileSync(out,JSON.stringify(results))
 console.log(results.length,'poses. Changes >8',results.filter(r=>r[1]>0).length,'worst',results.sort((a,b)=>b[1]-a[1]).slice(0,3))
}finally{await b.close()}
