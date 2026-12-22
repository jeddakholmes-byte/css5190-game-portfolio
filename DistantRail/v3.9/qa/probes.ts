// Appended to a test-only entry by the browser harness.
window.qa=(id,stop,look,zoomIn=58)=>{
 mode='play';view='lens';zone=id?pick(id).zone:roomAt(nodes[stop]);day=1;seconds=217;ids=id?[id]:[];setDay(ids);freeze=true;releaseMode=true
 reset();let dest=stop??stopFor(id)
 drive(dest,id?target(id):new V(...look));advance(10,0,0);zoom=fov=zoomIn;cam.position.copy(motor);cam.rotation.set(pitch,yaw,0,'YXZ');cam.fov=fov;cam.updateProjectionMatrix();rig(now,0,yaw,pitch,view);tickObjects(now);animate(now,.12)
 if(!$('room'))hud()
 return photoHit()
}

window.walk=(n,loc,f,lights=0,drawn=0,event=0)=>{
 start();freeze=true;releaseMode=true;localLights[n]=!!lights;drapes[n]=!!drawn;lighting(n,1,localLights,drapes)
 let h=window.qa(event,event?undefined:stations[n],loc||place(n,0,1.21,n===2?-2.81:-1.16).toArray(),f||62)
 if(!event){day=0;seconds=0;ids=[]}zone=n;animate(now,3);sync();draw();return h
}
window.msg=(n,id)=>{start();day=n;begin();freeze=true;releaseMode=true;arriveMail();open("phone");if(id){open('');window.qa(id);day=n;shoot()}}
window.recap36=()=>{start();refs=rooms().map(()=>null).fill('stub');arriveMail();respond(2);arriveMail();respond(8);finishDay();action('next');freeze=true;releaseMode=true;arriveMail();open('phone')}
window.advanceDemo=(n)=>{elapsed+=n;updateWork(n);sync()}
window.here=()=>[job,deadline,result,jobs,pending?.id,photos.length,day]
window.portal=(node,look,fov)=>{start();window.qa(0,node,look,fov);day=0;seconds=0;ids=[];animate(now,3);sync()}
window.hourDemo=(d,t)=>{day=d;elapsed=t;lighting(0,1,localLights,drapes);solar(houseSeconds(day,elapsed));animate(now,3);sync()}
window.qaWork=(cmd)=>{
 if(cmd==='reset'){start();day=1;begin();releaseMode=true;freeze=true;open('phone')}
 if(cmd==='finish'){refs=rooms().map(()=>null).fill('stub');photos=ids.map(id=>({id,care:true}));freeze=false;finishDay();freeze=true}
 if(cmd==='next'){action('next');releaseMode=true;freeze=true;open('phone')}
 if(typeof cmd==='number'){freeze=false;elapsed+=cmd;updateWork(cmd);freeze=true;sync()}
 if(typeof cmd==='string'&&cmd.startsWith('r'))respond(+cmd.slice(1))
 return [job,deadline,result,jobs,mode,day]
}

window.finishQa=async()=>{
 const test=(cond,str)=>{if(!cond)throw Error(str)}
 const idle=()=>new Promise(ok=>requestAnimationFrame(()=>requestAnimationFrame(ok)))
 let report=[]
 for(let variant of ['C','A','B']){
 en=variant==='A';start()
 for(let d=0;d<8;d++){
 test(mode==='play'&&day===d,'day'+day)
 if(!day)refs=rooms().map((_,i)=>baseline(i))
 else for(let id of ids){
 let arr=ids
 window.qa(id);day=d;ids=arr;setDay(ids);seconds=150
 if(photoHit()!==id)throw Error('bad hit '+id+' in '+arr)
 let old=photos.length;shoot();test(drawer==='send'&&pending?.id===id,'missed '+id);send(variant!=='A');test(drawer==='mum','reply thread');open('')
 test(photos.length===old+1,'send')
 }
 arriveMail();open('phone');respond(2);arriveMail();respond(8);open('');finishDay()
 test(mode==='recap','recap '+d)
 action('next')
 }
 test(mode==='memory'&&jobs===8,'memory')
 for(let j=0;j<6;j++)action('pick'+(variant==='B'?(answer+1)%3:answer))
 test(ending===variant&&mode==='end','ending '+ending+' should be '+variant)
 report.push([variant,trust,record.length,jobs])
 }
 return report
}

window.eventFrame=(i,angle)=>{
 let hit=window.qa(i,undefined,undefined,angle)
 animate(now,1.8);draw()
 return [hit,canvas.toDataURL('image/jpeg',.91)]
}
window.bench=async (loc,pt,fov)=>{
 window.portal(loc,pt,fov)
 gl.info.autoReset=false
 let rows=[]
 for(let k=0;k<23;k++){
 gl.info.reset()
 let ms=await new Promise(ok=>requestAnimationFrame(ok))
 rows.push([ms,gl.info.render.calls,gl.info.render.triangles])
 }
 gl.info.autoReset=true
 const frames=rows.slice(5).map(([ms,c,n],i)=>[ms-rows[i+4][0],c,n])
 return frames.sort((a,b)=>a[0]-b[0])[9]
}
window.sendProbe=(id)=>{
 start()
 const hit=window.qa(id)
 shoot()
 const draft=pending?.id
 open('sis')
 askSister(0)
 receiveSister()
 open('phone')
 open('mum')
 const kept=drawer==='send'&&pending?.id===id
 send(true)
 return [hit,draft,photos.length,kept,Number(sisLog.length===3)]
}

import {scene as level} from './world'
import {Raycaster} from 'three'
window.support=()=>{
 setDay([48]);level.updateMatrixWorld(true)
 const rows=[]
 level.traverse(q=>{
  const wall=['socket','switch'].includes(q.name)
  if(!wall&&!['planter','vase'].includes(q.name))return
  const dir=(wall?new V(0,0,-1):new V(0,-1,0)).transformDirection(q.matrixWorld)
  const gap=[]
  const r=wall?.059:.05
  for(const [a,b] of [[0,0],[r,r],[-r,r],[r,-r],[-r,-r]]){
   const pt=q.localToWorld(wall?new V(a,b,.04):new V(a,.04,b))
   const ray=new Raycaster(pt,dir,0,.25);ray.camera=cam;const hit=ray.intersectObjects(level.children,true).find(h=>{
    if(h.object.material?.transparent)return false
    for(let o=h.object;o;o=o.parent)if(o===q||!o.visible)return false
    return true
   })
   gap.push(hit?Math.round((hit.distance-.04)*10000)/10000:null)
  }
  rows.push([q.name,...q.getWorldPosition(new V()).toArray().map(n=>+n.toFixed(3)),gap])
 })
 setDay([])
 return rows
}

// Compare culling and an exhaustive reference pass at identical poses.
// Do this in a separate run. readPixels forces the GPU to finish every frame.
window.comparePose=([x,z,u,v,f])=>{
 motor.set(x,2.65,z);cam.position.copy(motor)
 cam.rotation.set(v,u,0,'YXZ');cam.fov=f;cam.updateProjectionMatrix()
 rig(1,0,u,v,'lens')
 const gpu=gl.getContext(),w=gpu.drawingBufferWidth,h=gpu.drawingBufferHeight
 function render(all){
  window.qaAll=all;draw()
  const pix=new Uint8Array(w*h*4)
  gpu.readPixels(0,0,w,h,gpu.RGBA,gpu.UNSIGNED_BYTE,pix)
  return pix
 }
 const a=render(false),b=render(true);window.qaAll=false
 let changed=0,max=0,total=0
 for(let j=0;j<a.length;j+=4){
  const d=Math.max(Math.abs(a[j]-b[j]),Math.abs(a[j+1]-b[j+1]),Math.abs(a[j+2]-b[j+2]))
  if(d>8)changed++
  total+=d;max=Math.max(max,d)
 }
 return [changed,max,total/(w*h)]
}
