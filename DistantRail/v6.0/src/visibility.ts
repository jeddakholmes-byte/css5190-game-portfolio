import * as T from 'three'
// Interior partitions stay in both passes. Propagate horizontal sight lines
// through the actual openings, widening their edges slightly for the jambs.
const portals=[
 [0,2,-1.04,4.8,1.04,4.8],[1,2,6.96,4.8,9.04,4.8],
 [3,2,-1.04,8.6,1.04,8.6],[4,2,6.96,8.6,9.04,8.6],
 [5,2,-4,5.52,-4,7.58],[6,2,12,5.52,12,7.58],[0,1,4,2.06,4,4.48]
]
const pi=Math.PI,wrap=a=>Math.atan2(Math.sin(a),Math.cos(a))
const frustum=new T.Frustum(),vp=new T.Matrix4(),boxes=portals.map(([a,b,x,z,u,v])=>new T.Box3(new T.Vector3(x,0,z),new T.Vector3(u,3.6,v)).expandByScalar(.1))
export function roomMask(camera,origin=-1,opening=null,cones=null){
 const {x,z}=camera.position
 if(origin<0){
  origin=z<4.8?(x<4?0:1):z>8.6?(x<4?3:4):x< -4?5:x>12?6:2
  frustum.setFromProjectionMatrix(vp.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse))
 }
 let mask=0
 function visit(room,seen,angle,width){
  if(cones)cones[room].push(angle,width)
  mask|=1<<room
  seen|=1<<room
  for(let i=0;i<portals.length;i++){
   const [a,b,l,d,r,h]=portals[i],next=room===a?b:room===b?a:-1
   if(next<0||seen&(1<<next)||!opening&&!frustum.intersectsBox(boxes[i]))continue
   if(Math.abs(l===r?x-l:z-d)<.14){visit(next,seen,angle,width);continue}
   const start=Math.atan2(l-x,d-z),span=wrap(Math.atan2(r-x,h-z)-start)
   const mid=start+span/2,w=Math.abs(span)/2+.012
   if(width===pi){visit(next,seen,mid,w);continue}
   const offset=wrap(mid-angle),lo=Math.max(-width,offset-w),hi=Math.min(width,offset+w)
   if(hi>=lo)visit(next,seen,angle+(lo+hi)*.5,(hi-lo)*.5)
  }
 }
 if(!opening)visit(origin,0,0,pi)
 else{
  const {center,extent,water}=opening
  const dist=Math.hypot(center.x-x,center.z-z)
  visit(origin,0,Math.atan2(center.x-x,center.z-z),water||dist<extent?pi:Math.asin(extent/dist)+.03)
 }
 return mask
}
