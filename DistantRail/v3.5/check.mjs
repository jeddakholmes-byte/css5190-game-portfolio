import {events,schedule} from './src/data.ts'
import {work,days,memories} from './src/story.ts'
import assert from 'node:assert/strict'
const seen=new Set()
for(let i=0;i<5000;i++){
 const game=schedule(),ids=game.flat()
 assert.deepEqual(game.map(d=>d.length),[0,3,3,4,4,4,5,5])
 assert.equal(new Set(ids).size,28)
 for(let day of game)assert.equal(new Set(day.map(n=>events[n-1].zone)).size,day.length)
 for(let z=0;z<7;z++)assert.equal(ids.filter(n=>events[n-1].zone===z).length,4)
 ids.forEach(id=>seen.add(id))
}
assert.equal(seen.size,56)
assert.equal(days.length,8);assert.equal(work.length,8)
assert.equal(memories.length,6)
for(let w of work)assert.equal(w.length,12)
for(let e of events)assert(e.zh&&e.en&&e.reply&&e.replyEn)
console.log('5000 unique-per-run schedules OK. 56 changes, 8 work conversations, 6 memory scenes.')
