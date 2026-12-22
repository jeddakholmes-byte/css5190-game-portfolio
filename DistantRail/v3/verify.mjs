import fs from 'node:fs'
import assert from 'node:assert/strict'
import {events} from './src/data.ts'
const path=process.env.LIB||process.cwd()+'/node_modules'
const src=fs.readFileSync('src/motion.ts','utf8').replace("'three'","'file://"+encodeURI(path)+"/three/build/three.module.js'")
const m=await import('data:text/javascript;base64,'+Buffer.from(src).toString('base64'))
const {nodes,motor,advance,drive,links}=m
function onRail(){
 return links.some(([a,b])=>Math.abs(nodes[a].distanceTo(motor)+nodes[b].distanceTo(motor)-nodes[a].distanceTo(nodes[b]))<1e-5)
}
let frames=0
function run(to,framesMax=260){
 drive(to,nodes[0])
 for(let i=0;i<framesMax&&m.moving();i++){
 let old=motor.clone();advance(1/60,0,0)
 assert(onRail());assert(old.distanceTo(motor)<.24);frames++
 }
 if(framesMax===260){
 assert(!m.moving());assert(motor.distanceTo(nodes[to])<.0001)
 let fixed=motor.clone(),angle=m.yaw
 for(let i=0;i<20;i++)advance(1/60,0,0)
 assert.equal(angle,m.yaw);assert.equal(motor.distanceTo(fixed),0)
 }
}
for(let i=0;i<nodes.length;i++)for(let j=0;j<nodes.length;j++){run(i);run(j);run(i,41);run(j)}
for(let e of events){
 const t=e.id===19?12:e.zone===2?2:e.zone+5,pos=m.marks(e)[2].clone();pos.y=1.46
 assert(nodes[t].distanceTo(pos)<=3.69,e.zh+' '+nodes[t].distanceTo(pos))
}
console.log('verified frames',frames,'and listening radius for',events.length)
for(const i of [0,1,2,3,4,5,6,8,9]){
 for (const dir of [-1,1]){
 const look=nodes[i].clone();look.z+=i===3||i===4||i===8||i===9?1:-1
 drive(i,look);for(let n=0;n<240;n++)advance(1/60,0,0)
 const start=motor.clone()
 for(let n=0;n<10;n++)advance(1/60,dir,0)
 const stop=motor.clone()
 assert((stop.x-start.x)*dir*Math.cos(m.yaw)>.45)
 for(let n=0;n<60;n++)advance(1/60,0,0)
 assert.equal(motor.distanceTo(stop),0)
 }
}
console.log('18 lateral moves, direction and release OK')
