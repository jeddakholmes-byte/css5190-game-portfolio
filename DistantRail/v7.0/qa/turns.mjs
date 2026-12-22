import {nodes,links,motor,advance,drive,moving,pan,yaw} from '../src/motion.ts'
import assert from 'node:assert/strict'
const adj=i=>links.filter(a=>a.includes(i)).map(a=>a.find(b=>b!==i))
const diff=(a,b)=>nodes[b].clone().sub(nodes[a]).normalize()
const press=d=>advance(1/60,d.x,-d.z,d.x?'x':'z')
function go(a){
 drive(a,nodes[a].clone().add({x:0,y:0,z:-1}))
 while(moving())advance(1/60,0,0)
 pan(-yaw,0)
}
let count=0,late=0,elbow=0
for(const b of nodes.keys())for(const a of adj(b))for(const c of adj(b)){
 const approach=diff(a,b),turn=diff(b,c)
 if(Math.abs(approach.dot(turn))>.01)continue
 const straight=adj(b).find(i=>diff(b,i).dot(approach)>.99)
 const corner=adj(b).length===2
 for(const mode of ['early','chord',...(straight!==undefined?['late']:[]),...(corner?['hold']:[])]){
  go(a)
  for(let i=0;i<230&&nodes[b].distanceTo(motor)>Math.min(.83,nodes[a].distanceTo(nodes[b])*.55);i++)press(approach)
  if(mode==='late'){
   for(let i=0;i<60&&motor.clone().sub(nodes[b]).dot(approach)<.26;i++)press(approach)
   late++
  }
  if(mode==='hold')elbow++
  for(let j=0;j<60;j++){
   const before=motor.clone()
   if(mode==='chord')advance(1/60,turn.x+approach.x,-turn.z-approach.z,turn.x?'x':'z')
   else press(mode==='hold'?approach:turn)
   assert(motor.distanceTo(before)<.056)
   assert(links.some(([i,k])=>Math.abs(nodes[i].distanceTo(motor)+motor.distanceTo(nodes[k])-nodes[i].distanceTo(nodes[k]))<1e-6))
   if(motor.clone().sub(nodes[b]).dot(turn)>.21)break
  }
  assert(motor.clone().sub(nodes[b]).dot(turn)>.21,JSON.stringify({a,b,c,mode,motor}))
  const stop=motor.clone();advance(.05,0,0);assert(motor.equals(stop));count++
 }
}
console.log({count,late,elbow})
