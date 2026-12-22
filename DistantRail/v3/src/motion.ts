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
const adj=nodes.map((_,i)=>links.filter(pair=>pair.includes(i)).map(pair=>pair.find(n=>n!==i)))
const len=(a,b)=>nodes[a].distanceTo(nodes[b])
const edge=(a,b)=>nodes[b].clone().sub(nodes[a]).normalize()
export const motor=nodes[0].clone()
let u=0,v=0,path=[],elapsed=0,total=0,duration=0,travelled=0,manual='',endYaw=0,endPitch=0,fromYaw=0,fromPitch=0,steered=false
export let yaw=0,pitch=-.39
export const moving=()=>path.length>0
export function pan(dx,dy){if(!dx&&!dy)return;steered=true;yaw+=dx;pitch=Math.max(-1.43,Math.min(1.23,pitch+dy))}
export function reset(){motor.copy(nodes[0]);u=v=0;path=[];manual='';yaw=.48;pitch=-.34}
export function drive(to,look){
 let cost=nodes.map(()=>Infinity),prev=nodes.map(()=>-1),queue=new Set(nodes.keys())
 for(let i of [u,v])cost[i]=motor.distanceTo(nodes[i])
 while(queue.size){
  let a=[...queue].sort((i,j)=>cost[i]-cost[j])[0];queue.delete(a)
  for(let b of adj[a])if(cost[b]>cost[a]+len(a,b)){cost[b]=cost[a]+len(a,b);prev[b]=a}
 }
 path=[];for(let i=to;i!==-1;i=prev[i])path.unshift(i)
 total=cost[to];elapsed=travelled=0;duration=.45+Math.sqrt(total)*.54;manual='';steered=false
 let d=nodes[to].clone().sub(look)
 fromYaw=yaw;fromPitch=pitch
 let a=Math.atan2(d.x,d.z)-yaw
 endYaw=yaw+Math.atan2(Math.sin(a),Math.cos(a))
 endPitch=-Math.atan2(d.y,Math.hypot(d.z,d.x))
}
export function advance(dt,right,forward){
 let key=right+':'+forward
 if(right||forward){
  path=[]
  if(key!==manual||u===v){
   let wish=new V(right*Math.cos(yaw)-forward*Math.sin(yaw),0,-right*Math.sin(yaw)-forward*Math.cos(yaw)).normalize()
   if(u===v){
    let best=.46
    for(let i of adj[u]){let score=edge(u,i).dot(wish);if(score>best){v=i;best=score}}
   }else{
    let dot=edge(u,v).dot(wish)
    if(Math.abs(dot)<.45)return
    if(dot<0)[u,v]=[v,u]
   }
   manual=key
  }
  if(u!==v){
   let length=dt*3.12
   if(motor.distanceTo(nodes[v])<=length){motor.copy(nodes[v]);u=v}
   else motor.addScaledVector(edge(u,v),length)
  }
  return
 }
 manual=''
 if(!path.length)return
 elapsed+=dt
 let f=Math.min(1,elapsed/duration),ease=f*f*(3-2*f),amount=total*ease-travelled
 travelled+=amount
 if(!steered){yaw=fromYaw+(endYaw-fromYaw)*ease;pitch=fromPitch+(endPitch-fromPitch)*ease}
 while(path.length){
  let j=path[0],dist=motor.distanceTo(nodes[j])
  if(dist>amount+1e-6&&f<1){if(j===u)[u,v]=[v,u];v=j;motor.lerp(nodes[j],amount/dist);break}
  amount-=dist;motor.copy(nodes[j]);u=v=j
  if(path.length===1&&f<1)break
  path.shift()
 }
}
export function roomAt(p){return p.z<4.8?(p.x<4?0:1):p.z<8.6?2:p.x<4?3:4}
// Walk through open doorways. Routes stay on the aisle side of tables and beds.
const hub=[[0,2.23],[8,2.23],[4,6.6],[0,11.26],[8,11.26]]
const lane=[[-1.67,2.23],[-1.63,2.23],[0,-1.16],[1.92,2.14],[.36,2.02]]
export const localPoint=(i,x,z)=>new V([0,8,4,0,8][i]+(i>=3?-x:x),0,[0,0,7.8,13.4,13.4][i]+(i>=3?-z:z))
export function marks(e){
 let i=e.zone,n=e.id
 let point=({
  11:[-2.54,-.85],8:[-2.58,-1],14:[-1.84,-.42],23:[-2.16,-.74],30:[-1.82,.54],38:[-2.43,-.95],43:[-2.53,-.95],
  1:[-1.51,-1.14],2:[-1.2,-1.25],3:[-1.24,-1.25],22:[2.05,-1.13],26:[-1.17,-1.26],
  19:[3.26,-.5],35:[-1.12,-1.45],40:[-.92,-1.39],33:[-.81,-1.35],
  9:[-1.94,1.5],36:[-1.92,1.75],50:[-1.88,1.65],51:[-1.94,-.69],27:[-.9,-.48],
  7:[-1.99,-.37],13:[-2.09,-.61],16:[-2.09,-.61],37:[1.99,-.07],39:[2,.38],49:[1.61,.14]
 })[n]||[[1.61,.18],[-1.37,-.06],[.92,-1.2],[2,.08],[.54,-.27]][i]
 let goal=localPoint(i,...point),door=localPoint(i,...lane[i])
 door.x=goal.x
 return [new V(hub[i][0],0,hub[i][1]),door,goal]
}
export function walkRoute(prev,next){
 let [h,a,g]=marks(next)
 if(!prev)return [g]
 let [h0,a0,g0]=marks(prev)
 if(g0.distanceTo(g)<.1)return [g]
 if(next.zone===prev.zone&&Math.sign(a0.x-h0.x)===Math.sign(a.x-h.x))return [a0,a,g]
 let route=[a0,h0]
 if(prev.zone!==next.zone){
 if(prev.zone<2&&next.zone<2){/* wide opening at z 3.32 */route.push(new V(h0.x,0,3.31),new V(h.x,0,3.31))}
 else route.push(new V(h0.x,0,6.6),new V(h.x,0,6.6))
 }
 return [...route,h,a,g]
}
