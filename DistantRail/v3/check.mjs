import {events} from './src/data.ts'
import fs from 'node:fs'
import assert from 'node:assert/strict'
const code=fs.readFileSync('src/main.ts','utf8')
const schedule=Function('events',code.slice(code.indexOf('function schedule'),code.indexOf('function newMemory'))+'return schedule')(events)
const seen=new Set()
for(let i=0;i<5000;i++){
 const game=schedule(),ids=game.flat()
 assert.equal(game.length,8)
 assert.equal(new Set(ids).size,26)
 for(const id of [14,34,35,40,48,49,52,53])assert(ids.includes(id))
 ids.forEach(id=>seen.add(id))
}
console.log('5000 schedules, unique events:',seen.size, 'missing:',events.filter(e=>!seen.has(e.id)).map(e=>e.id))
assert.equal(seen.size,54)
