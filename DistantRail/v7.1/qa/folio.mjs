import assert from 'node:assert/strict'
import fs from 'node:fs'
import {events,schedule,exclusive} from '../src/data.ts'
const disk=new Map()
Object.defineProperty(globalThis,'localStorage',{value:{
 getItem:key=>disk.get(key),
 setItem(key,value){if(value.includes('quota'))throw Error('quota');disk.set(key,value)}
},configurable:true})
const a=await import('../src/archive.ts')
const fresh=a.finds
assert.equal(fresh.size,0)
let min=56,max=0,sum=0
for(let i=0;i<5000;i++){
 const s=new Set(schedule().flat()),second=schedule(s)
 const more=second.flat().filter(id=>!s.has(id)).length
 min=Math.min(min,more);max=Math.max(max,more);sum+=more
 for(const day of second)for(const group of exclusive)assert(day.filter(id=>group.includes(id)).length<=1)
 assert.equal(new Set(second.flat()).size,28)
}
for(const {id} of events){
 const left=new Set(events.map(e=>e.id));left.delete(id)
 for(let i=0;i<10;i++)assert(schedule(left).flat().includes(id))
 assert(a.collect({id,print:'data:image/jpeg;base64,YQ==',care:id%2},1))
 assert(!a.collect({id,print:'',care:0},5))
}
const read=await import('../src/archive.ts?reopen')
assert.equal(read.finds.size,56)
for(let i=0;i<7;i++)assert.equal(read.count(i),8)
for(const e of events){
 const row=read.finds.get(e.id)
 assert.equal(row.day,2)
 assert.equal(read.mumReply(e,row.care,(z,en)=>en),e.id%2?e.replyEn:e.risk?'I’ll wait for Ning.':'All right, call me later.')
}
disk.clear()
const limited=await import('../src/archive.ts?limited')
limited.collect({id:1,care:true,print:'quota'},2)
assert.deepEqual(JSON.parse([...disk.values()][0]),{day:3,care:true})
globalThis.localStorage.setItem=()=>{throw Error('disabled')}
limited.collect({id:2,care:true,print:'test'},2)
assert(limited.storageLost&&limited.finds.has(2))
const result={pairs:5000,newInSecond:{min,max,mean:sum/5000},lastMissing:560,uniqueOnReload:read.finds.size,quota:true,disabled:true}
console.log(result)
fs.writeFileSync('qa/results/folio.json',JSON.stringify(result))
