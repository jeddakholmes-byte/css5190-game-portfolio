import {pathToFileURL} from 'node:url'
import fs from 'node:fs'
import assert from 'node:assert/strict'
import {events} from './src/data.ts'
const path=process.env.LIB||process.cwd()+'/node_modules'
const src=fs.readFileSync('src/motion.ts','utf8').replace("'three'","'"+pathToFileURL(path+'/three/build/three.module.js').href+"'")
const m=await import('data:text/javascript;base64,'+Buffer.from(src).toString('base64'))
const {nodes,motor,advance,drive,links}=m
function onRail(){
 return links.some(([a,b])=>Math.abs(nodes[a].distanceTo(motor)+nodes[b].distanceTo(motor)-nodes[a].distanceTo(nodes[b]))<1e-5)
}
let frames=0
function run(to,framesMax=540){
 drive(to,nodes[0])
 for(let i=0;i<framesMax&&m.moving();i++){
 let old=motor.clone();advance(1/60,0,0)
 assert(onRail());assert(old.distanceTo(motor)<.24);frames++
 }
 if(framesMax===540){
 assert(!m.moving());assert(motor.distanceTo(nodes[to])<.0001)
 let fixed=motor.clone(),angle=m.yaw
 for(let i=0;i<20;i++)advance(1/60,0,0)
 assert.equal(angle,m.yaw);assert.equal(motor.distanceTo(fixed),0)
 }
}
for(let i=0;i<nodes.length;i++)for(let j=0;j<nodes.length;j++){run(i);run(j);run(i,41);run(j)}
console.log('Verified',frames,'frames on',nodes.length,'stops.')
for(const i of [0,1,2,3,4,5,6,8,9,31,35]){
 for (const dir of [-1,1]){
 const look=nodes[i].clone();look.z+=i===3||i===4||i===8||i===9?1:-1
 drive(i,look);for(let n=0;n<540;n++)advance(1/60,0,0)
 const start=motor.clone()
 for(let n=0;n<18;n++)advance(1/60,dir,0)
 const stop=motor.clone()
 assert((stop.x-start.x)*dir*Math.cos(m.yaw)>.45)
 for(let n=0;n<60;n++)advance(1/60,0,0)
 assert.equal(motor.distanceTo(stop),0)
 }
}
console.log('22 lateral moves, direction and release OK')

for(let to of [31,24,27,44,35]){
 drive(to,nodes[0]);advance(.15,0,0);m.pan(.23,-.12);const heading=m.yaw,tilt=m.pitch
 for(let k=0;k<600;k++)advance(1/60,0,0)
 assert.equal(m.yaw,heading);assert.equal(m.pitch,tilt);assert(onRail())
}
console.log('No auto-steer after manual mouse input.')
