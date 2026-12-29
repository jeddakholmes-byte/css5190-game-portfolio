import {Vector3 as V} from 'three'
// The motor, the HUD and the physical tubes use the same graph in metres.
export const nodes=[[0,3.32],[8,3.32],[4,7.86],[0,10.08],[8,10.08],
 [0,1.12],[8,1.12],[4,6.54],[0,12.28],[8,12.28],
 [0,6.54],[8,6.54],[6.43,6.54],[8,11.5]].map(([x,z])=>new V(x,2.65,z))
export const links=[[0,1],[0,10],[10,7],[7,12],[12,11],[11,1],[10,3],[11,4],[2,7],[0,5],[1,6],[3,8],[4,13],[13,9]]
// Side branches let the operator move sideways without reversing the gimbal.
for(let station of [0,1,2,3,4,5,6,8,9])for(let sign of [-1,1]){
 if(station===0&&sign===1||station===1&&sign===-1)continue
 const q=nodes[station].clone()
 q.x+=sign*(station===2?1.88:station===9?1.11:2.29)
 links.push([station,nodes.length]);nodes.push(q)
}
// The annexes are entered through the two ends of the hall.
for(const [x,j] of [[-6.8,10],[14.8,11]]){
 let n=nodes.length
 nodes.push(new V(x,2.65,6.54),new V(x,2.65,8.02),new V(x-1.55,2.65,8.02),new V(x+1.55,2.65,8.02))
 links.push([j,n],[n,n+1],[n+1,n+2],[n+1,n+3])
}
// Side lanes join the near and far stops. Split the kitchen crossing at real junctions.
for(let [x,z] of [[2.29,3.32],[5.71,3.32],[11.03,12.28],[11.03,10.08],[8,2.22],[0,10.96]])nodes.push(new V(x,2.65,z))
links.splice(0,1,[0,38],[38,39],[39,1])
links.push([14,22],[23,38],[39,24],[15,25],[18,26],[19,27],[29,40],[40,41],[41,21])
for(let [a,b,c] of [[1,6,42],[3,8,43]])links.splice(links.findIndex(([u,v])=>u===a&&v===b),1,[a,c],[c,b])
nodes.push(new V(5.71,2.65,11.45))
links.push([20,44])
export const stations=[0,1,2,3,4,31,35],nearby=[5,6,2,8,9,31,35]
const adj=nodes.map((_,i)=>links.filter(pair=>pair.includes(i)).map(pair=>pair.find(n=>n!==i)))
const len=(a,b)=>nodes[a].distanceTo(nodes[b])
const edge=(a,b)=>nodes[b].clone().sub(nodes[a]).normalize()
export const motor=nodes[0].clone()
let manualYaw=0,speed=0,u=0,v=0,path=[],elapsed=0,total=0,duration=0,travelled=0,manual='',endYaw=0,endPitch=0,fromYaw=0,fromPitch=0,steered=false
export let yaw=0,pitch=-.39
export const moving=()=>path.length>0
export function pan(dx,dy){if(!dx&&!dy)return;steered=true;yaw+=dx;pitch=Math.max(-1.43,Math.min(1.23,pitch+dy))}
export function reset(){motor.copy(nodes[0]);u=v=0;speed=0;path=[];manual='';yaw=.48;pitch=-.34}
const bends=[]
export function drive(to,look){
 let cost=nodes.map(()=>Infinity),prev=nodes.map(()=>-1),queue=new Set(nodes.keys())
 for(let i of [u,v])cost[i]=motor.distanceTo(nodes[i])
 while(queue.size){
  let a=[...queue].sort((i,j)=>cost[i]-cost[j])[0];queue.delete(a)
  for(let b of adj[a])if(cost[b]>cost[a]+len(a,b)){cost[b]=cost[a]+len(a,b);prev[b]=a}
 }
 path=[];for(let i=to;i!==-1;i=prev[i])path.unshift(i)
 // Keep the carriage on the rails. Ease through the junction without
 // shortening a right angle or changing the scheduled time of arrival.
 bends.length=0
 for(let i=0;i<path.length-1;i++){
  const point=nodes[path[i]],before=point.clone().sub(i?nodes[path[i-1]]:motor),after=nodes[path[i+1]].clone().sub(point)
  const radius=Math.min(.72,.48*before.length(),.48*after.length())
  if(radius>.002&&Math.abs(before.dot(after))<.001)bends.push([cost[path[i]],radius])
 }
 total=cost[to];elapsed=travelled=0;duration=.52+total/5.85;speed=0;manual='';steered=false
 let d=nodes[to].clone().sub(look)
 fromYaw=yaw;fromPitch=pitch
 let a=Math.atan2(d.x,d.z)-yaw
 endYaw=yaw+Math.atan2(Math.sin(a),Math.cos(a))
 endPitch=-Math.atan2(d.y,Math.hypot(d.z,d.x))
}
export function holdView(){steered=true}
let incoming=-1,heading=new V()
function branch(at,wish,skip=-1){
 let best=.47,out=-1
 for(const j of adj[at])if(j!==skip){
  const dot=edge(at,j).dot(wish)
  if(dot>best){best=dot;out=j}
 }
 return out
}
// Follow the actual graph to a requested turn. Keep the last approach direction
// across frames, including the frame on which we arrive at a junction.
export function advance(dt,right,forward,priority=''){
 const key=right+':'+forward+priority
 if(right||forward){
  path=[]
  if(u!==v&&motor.distanceTo(nodes[u])<.0001)v=u
  if(u!==v&&motor.distanceTo(nodes[v])<.0001)u=v
  const changed=key!==manual||Math.abs(yaw-manualYaw)>.53
  if(changed){
   if(!manual)incoming=-1
   manualYaw=yaw;manual=key
   if(right&&forward){
    if(priority==='x')forward=0
    if(priority==='z')right=0
   }
   heading.set(right*Math.cos(yaw)-forward*Math.sin(yaw),0,-right*Math.sin(yaw)-forward*Math.cos(yaw)).normalize()
   if(u!==v){
    const dot=edge(u,v).dot(heading)
    let flip=dot<-.68
    if(Math.abs(dot)<.68){
     const behind=motor.distanceTo(nodes[u]),ahead=motor.distanceTo(nodes[v])
     const back=branch(u,heading,v),front=branch(v,heading,u)
     // Accept late turns. If stopped mid-track, use the nearest suitable fork.
     flip=back>=0&&(behind<.76&&behind<ahead||front<0&&(!speed||behind<.76))
     if(!speed&&front<0&&back<0)flip=behind<ahead
    }
    if(flip){[u,v]=[v,u];speed=0}
   }
  }
  if(u===v){
   let out=branch(u,heading)
   if(out===incoming&&!changed)out=-1
   const onward=adj[u].filter(i=>i!==incoming)
   if(out<0&&incoming!==-1&&onward.length===1&&!changed){
    out=onward[0]
    heading.copy(edge(u,out))
   }
   // At a T with no matching exit, stop on the junction until a direction is given.
   if(out<0){speed=0;return}
   v=out
  }
  const dist=motor.distanceTo(nodes[v])
  const turning=branch(v,heading,u)
  const bend=turning>=0&&Math.abs(edge(u,v).dot(edge(v,turning)))<.01||turning<0&&adj[v].length===2
  speed=Math.min(3.3,speed+dt*17,bend?1.65+dist*4:3.3)
  if(dist<=dt*speed){motor.copy(nodes[v]);incoming=u;u=v}
  else motor.addScaledVector(edge(u,v),dt*speed)
  return
 }
 manual='';speed=0
 if(!path.length)return
 elapsed+=dt
 let f=Math.min(1,elapsed/duration),ease=f*f*f*(10+f*(6*f-15))
 // Trapezoidal velocity with symmetric ramps, capped during long crossings.
 const r=.21,progress=f<r?f*f/(2*r*(1-r)):f>1-r?1-(1-f)*(1-f)/(2*r*(1-r)):(f-r/2)/(1-r)
 let distance=total*progress
 for(const [corner,radius] of bends){
  const dx=distance-corner,t=Math.abs(dx)/radius
  if(t<1){distance=corner+dx*(1-(1-t)**3);break}
 }
 let amount=distance-travelled
 travelled=distance
 if(!steered){yaw=fromYaw+(endYaw-fromYaw)*ease;pitch=fromPitch+(endPitch-fromPitch)*ease}
 while(path.length){
  let j=path[0],dist=motor.distanceTo(nodes[j])
  if(dist>amount+1e-6&&f<1){if(j===u)[u,v]=[v,u];v=j;motor.lerp(nodes[j],amount/dist);break}
  amount-=dist;motor.copy(nodes[j]);u=v=j
  if(path.length===1&&f<1)break
  path.shift()
 }
}
export function roomAt(p){return p.x< -4?5:p.x>12?6:p.z<4.8?(p.x<4?0:1):p.z<8.6?2:p.x<4?3:4}
