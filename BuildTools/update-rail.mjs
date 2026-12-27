// Run after packaging the current edition. Never rebuild unrelated course projects.
import {execFileSync} from 'node:child_process'
import {readFileSync,copyFileSync} from 'node:fs'
import {fileURLToPath} from 'node:url'
import {resolve} from 'node:path'
import assert from 'node:assert/strict'
const root=fileURLToPath(new URL('../',import.meta.url))
const read=file=>readFileSync(resolve(root,file),'utf8')
const {version,sha256}=JSON.parse(read('docs/games/distant-rail/edition.json'))
assert.match(version,/^v\d+\.\d+(?:\.\d+)?$/)
const game='DistantRail/'+version
const display=version.slice(1)
assert.equal(process.cwd(),resolve(root,game))
assert.ok(read(game+'/src/main.ts').includes('class="edition">V '+display+'　'))
for(const path of ['README.md','DistantRail/README.md',game+'/README.md',game+'/QA.md',game+'/ASSETS.md']){
 const text=read(path)
 assert.ok(text.includes(display),path+' needs the current edition')
 assert.doesNotMatch(text,/games\/distant-rail\/v\d/,path+' links to an obsolete player')
 for(const [,v] of text.matchAll(/\]\((?:DistantRail\/)?(v\d+\.\d+(?:\.\d+)?)\//g))assert.equal(v,version,path)
}
copyFileSync('previews/desktop.jpg',resolve(root,'docs/media/distant-rail.jpg'))
execFileSync(process.execPath,['BuildTools/build-site.mjs','--home-only'],{cwd:root})
const home=read('docs/index.html')
for(const s of ['Version '+display+' ·',game+'/ASSETS.md','tree/main/'+game,'media/distant-rail.jpg?v='+sha256.slice(0,12)])assert.ok(home.includes(s),s)
assert.deepEqual([...home.matchAll(/href="(games\/distant-rail\/[^"]*)"/g)].map(m=>m[1]),Array(2).fill('games/distant-rail/'))
console.log('Portfolio, edition, cover, guide and credits OK',version)
