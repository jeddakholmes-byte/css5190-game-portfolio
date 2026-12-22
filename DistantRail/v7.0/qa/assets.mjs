import fs from 'node:fs'
import {chromium} from 'playwright'
import assert from 'node:assert/strict'
const file=fs.readFileSync('The-Distant-Rail-V7.0.html','utf8')
const packed=JSON.parse(file.split('window.__models=')[1].split(';window.__fabric=')[0])
const fabric=JSON.parse(file.split('window.__fabric=')[1].split('};')[0]+'}')
const dir='qa/results'
fs.mkdirSync(dir,{recursive:true})
const browser=await chromium.launch({channel:'chrome'})
try{
 const page=await browser.newPage({viewport:{width:1280,height:1000}})
 const rows=[],meshes=[]
 const test=async (name,uri,group,show=false)=>{
  const stats=await page.evaluate(async ({uri,show,name})=>{
   const im=new Image();im.src=uri
   await im.decode()
   const c=document.createElement('canvas');c.width=c.height=128
   const ctx=c.getContext('2d');ctx.drawImage(im,0,0,128,128)
   let min=255,max=0,sum=0
   const data=ctx.getImageData(0,0,128,128).data
   for(let i=0;i<data.length;i+=4){
    const l=(data[i]+data[i+1]+data[i+2])/3
    min=Math.min(min,l);max=Math.max(max,l);sum+=l
   }
   if(show){
    const div=document.createElement('div');div.innerText=name
    im.style='width:156px;height:132px;display:block;object-fit:contain'
    div.prepend(im);document.body.append(div)
   }
   return {width:im.naturalWidth,height:im.naturalHeight,min:Math.round(min),max:Math.round(max),mean:Math.round(sum/16384)}
  },{name,uri,show})
  assert(stats.width&&stats.height,name)
  rows.push({name,group,...stats})
 }
 await page.setContent('<style>body{background:#1e2725;color:#fff;display:grid;grid-template-columns:repeat(7,1fr);font:11px system-ui;gap:12px}div{overflow-wrap:anywhere}</style>')
 for(const dir of ['assets','assets/hd'])for(const f of fs.readdirSync(dir).filter(n=>/\.(png|jpg)$/.test(n))){
  const path=dir+'/'+f
  await test(path,'data:image/'+(f.endsWith('png')?'png':'jpeg')+';base64,'+fs.readFileSync(path).toString('base64'),'source')
 }
 for(const f of fs.readdirSync('assets/models').filter(f=>f.endsWith('.gltf'))){
  const g=JSON.parse(fs.readFileSync('assets/models/'+f))
  const key=f.slice(0,-5)
  for(const img of g.images)await test(key+'/'+img.name,img.uri,'embedded')
  for(const m of [g,packed[key]].filter(Boolean)){
   for(const [i,b] of m.buffers.entries()){
    const len=Buffer.from(b.uri.split(',')[1],'base64').length
    assert(len>=b.byteLength)
    for(const v of m.bufferViews.filter(v=>v.buffer===i))assert((v.byteOffset||0)+v.byteLength<=len)
   }
   for(const t of m.textures)assert(m.images[t.source])
   let triangles=0
   for(const mesh of m.meshes)for(const q of mesh.primitives){
    const a=m.accessors[q.indices],v=m.accessors[q.attributes.POSITION]
    const view=m.bufferViews[a.bufferView],bytes=Buffer.from(m.buffers[view.buffer].uri.split(',')[1],'base64')
    const Index=a.componentType===5125?Uint32Array:a.componentType===5123?Uint16Array:Uint8Array
    const arr=new Index(bytes.buffer,bytes.byteOffset+(view.byteOffset||0)+(a.byteOffset||0),a.count)
    assert(arr.every(i=>i<v.count),key);triangles+=arr.length/3
   }
   meshes.push({key,group:m===g?'source':'release',triangles})
  }
 }
 for(const [key,m] of Object.entries(packed))for(const i of m.images)await test(key+'/'+i.name,i.uri,'release',true)
 await test('title',file.match(/url\((data:image\/png;base64,[a-zA-Z0-9+/=]+)\)/)[1],'release',true)
 for(const [name,uri] of Object.entries(fabric))await test(name,uri,'release',true)
 await page.screenshot({path:dir+'/materials.jpg',quality:92,fullPage:true})
 const counts=Object.fromEntries(['source','embedded','release'].map(k=>[k,rows.filter(i=>i.group===k).length]))
 console.log('decoded',counts,'models',meshes.length,'flat maps',rows.filter(i=>i.min===i.max).length)
 fs.writeFileSync(dir+'/assets.json',JSON.stringify({counts,meshes,rows},null,1))
}finally{await browser.close()}
