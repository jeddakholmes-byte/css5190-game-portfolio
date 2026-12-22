import * as T from 'three'
import {GLTFLoader} from 'loader'
const loader=new GLTFLoader(),catalog=new Map(),queue=[]
export function prop(parent,key,x,y,z,w=0,h=0,d=0,angle=0){
 const model=new T.Group()
 model.position.set(x,y,z);model.rotation.y=angle;parent.add(model)
 function place(){
 const g=catalog.get(key).clone(true)
 const box=new T.Box3().setFromObject(g,true),size=box.getSize(new T.Vector3()),mid=box.getCenter(new T.Vector3())
 g.position.sub(new T.Vector3(mid.x,box.min.y,mid.z))
 model.add(g)
 let f=w?w/size.x:h?h/size.y:d/size.z
 model.scale.set(w?w/size.x:f,h?h/size.y:f,d?d/size.z:f)
 let m=model
 while(m&&!m.userData.photoId)m=m.parent
 model.traverse(o=>{if(o.isMesh){o.receiveShadow=true;o.castShadow=!m}})
 }
 if(catalog.has(key))place();else queue.push(place)
 return model
}
export const loaded=Promise.all(Object.entries(window.__models).map(async ([key,data])=>{
 let asset=await loader.parseAsync(data,'')
 asset.scene.traverse(o=>{
 if(o.material?.name==='alarm_clock_01_Glass'){o.material.opacity=.065;o.material.depthWrite=false;o.material.roughness=.09}
 })
 if(key==='vintage_suitcase'){
 let other=asset.scene.clone(true)
 for(let o of [...other.children])if(o.name.includes('02'))other.remove(o)
 catalog.set('oneCase',other)
 }
 catalog.set(key,asset.scene)
})).then(()=>{queue.splice(0).forEach(f=>f());window.__models=null;return catalog})
