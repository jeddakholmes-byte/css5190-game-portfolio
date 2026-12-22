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
const {prompts,brief,confirmed,review,insist,familyLine,sonLine}=await import('./src/story.ts')
assert.equal(prompts.length,56)
assert.equal(new Set(prompts).size,56)
for(const d of [brief,confirmed,review,insist,sonLine,familyLine])assert.equal(d.length,8)
for(const row of brief)assert.equal(row.length,6)
const source=(await import('node:fs')).readFileSync('src/world.ts','utf8')
assert(!/leafDoor|slider|panels\.push/.test(source))
console.log('56 prompts, 8 exchanges, 8 pairs of work outcomes. No automatic room doors.')
const {starts,stamp,houseSeconds}=await import('./src/time.ts')
assert.equal(stamp(0,0),'08:12:00')
assert.equal(stamp(0,60),'08:13:00')
assert.equal(stamp(6,1.83),'18:27:01')
for(let d=0;d<8;d++)for(let k=0;k<300;k++){
 assert.equal(houseSeconds(d,k+.8),starts[d]*60+k)
 assert.equal(stamp(d,k,true),stamp(d,k).slice(0,5))
}
console.log('2400 time and phone sync checks passed')
