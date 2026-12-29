// Directly open the corridor on the shipping build for mistake and retry coverage.
import assert from 'node:assert/strict'
import {chromium} from 'playwright'
import {pathToFileURL} from 'node:url'
import {readFileSync} from 'node:fs'
import {memories} from '../src/story.ts'
const meta=JSON.parse(readFileSync('../../docs/games/distant-rail/edition.json'))
const browser=await chromium.launch({channel:'chrome'})
try{
 const page=await browser.newPage({viewport:{width:1024,height:600}})
 const errors=[]
 page.on('pageerror',e=>errors.push(e.message))
 await page.goto(pathToFileURL(meta.name).href)
 await page.waitForSelector('.home',{timeout:90000})
 await page.keyboard.press('F2')
 await page.locator('[data-k=guard]').click()
 await page.locator('[data-k=mem]').click()
 await page.locator('[data-k=fold]').click()
 for(const [i,m] of memories.entries()){
  await page.waitForTimeout(480)
  assert.equal(await page.locator('.memory #toast:visible').count(),0)
  const options=page.locator('.memory footer button')
  const actual=(await options.allTextContents()).map(t=>t.replace(/^\d\s*/,''))
  const desired=m[2].split('|')
  assert.deepEqual([...actual].sort(),[...desired].sort())
  for(const line of desired){
   await page.keyboard.press(String(actual.indexOf(line)+1))
   if(line!==desired[2])assert((await page.locator('.memory #toast:visible').innerText({timeout:2200})).length>0)
  }
 }
 await page.waitForSelector('.outcome')
 assert.deepEqual(errors,[])
 console.log('6 questions, 12 wrong answers with hints, 6 retries, no stale notifications')
}finally{await browser.close()}
