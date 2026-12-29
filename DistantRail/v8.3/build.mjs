import fs from 'node:fs'
import {pathToFileURL} from 'node:url'
const lib=(process.env.LIB||process.cwd()+'/node_modules').replaceAll('\\','/')
const {build}=await import(pathToFileURL(lib+'/vite/dist/node/index.js'))
const [bundle]=await build({configFile:false,resolve:{alias:{loader:lib+'/three/examples/jsm/loaders/GLTFLoader.js',studio:lib+'/three/examples/jsm/environments/RoomEnvironment.js',mirror:lib+'/three/examples/jsm/objects/Reflector.js',rounded:lib+'/three/examples/jsm/geometries/RoundedBoxGeometry.js',three:lib+'/three/build/three.module.js'}},build:{write:false,lib:{entry:process.env.RAIL_ENTRY||'src/main.ts',formats:['iife'],name:'Rail'},minify:'esbuild'}})
const read=f=>fs.readFileSync(f,'utf8')
const maps=Object.fromEntries(fs.readdirSync('assets').filter(n=>n.endsWith('_diff.jpg')&&!n.startsWith('rooftop_day')).map(n=>[n.split('_diff.')[0],'data:image/jpeg;base64,'+fs.readFileSync('assets/'+n).toString('base64')]))
const models=Object.fromEntries(fs.readdirSync('assets/models').filter(s=>s.endsWith('.gltf')&&!['electric_stove.gltf','sofa_02.gltf','modern_ceiling_lamp_01.gltf','dining_chair_02.gltf'].includes(s)).map(f=>[f.slice(0,-5),JSON.parse(read('assets/models/'+f))]))
// Match the original Poly Haven UV layouts. Preserve packed metallic channels
// and transparency masks when a replacement is only a single-channel map.
const hd=fs.readdirSync('assets/hd')
const jpeg=f=>'data:image/jpeg;base64,'+fs.readFileSync('assets/hd/'+f).toString('base64')
for(const model of Object.values(models)){
 for(const image of model.images){
  const name=image.name.replace(/\.png$/,'')
  const file=hd.find(f=>f.replace(/_[12]k\.jpg$/,'')===name)
  if(file){image.uri=jpeg(file);image.mimeType='image/jpeg'}
 }
}
for(const name of Object.keys(maps)){
 for(const suffix of ['diff_2k','nor_gl_1k','rough_1k']){
  const file=name+'_'+suffix+'.jpg'
  if(hd.includes(file))maps[suffix==='diff_2k'?name:name+'_'+suffix]=jpeg(file)
 }
}
for(const key of ['street','courtyard','shop'])maps[key]='data:image/png;base64,'+fs.readFileSync('assets/'+key+'.png').toString('base64')
maps.family='data:image/png;base64,'+fs.readFileSync('assets/family.png').toString('base64')
// The scans keep their original vertex attributes. Rebuild only index data in
// the packaged copy, with a fixed error cap so silhouettes cannot pop on zoom.
const {MeshoptSimplifier}=await import(pathToFileURL(lib+'/three/examples/jsm/libs/meshopt_simplifier.module.js'))
await MeshoptSimplifier.ready
for(const key of ['potted_plant_01','book_encyclopedia_set_01','drawer_cabinet']){
 const m=models[key],buffer=m.buffers[0],prefix=buffer.uri.split(',')[0]+','
 const bytes=Buffer.from(buffer.uri.slice(prefix.length),'base64')
 const slice=(a,C,n=1)=>new C(bytes.buffer,bytes.byteOffset+(m.bufferViews[a.bufferView].byteOffset||0)+(a.byteOffset||0),a.count*n)
 for(let mesh of m.meshes)for(let p of mesh.primitives){
  const a=m.accessors[p.indices],v=m.accessors[p.attributes.POSITION]
  if(a.count<12000||m.bufferViews[v.bufferView].byteStride)continue
  const indices=slice(a,a.componentType===5125?Uint32Array:Uint16Array)
  const [reduced]=MeshoptSimplifier.simplify(indices,slice(v,Float32Array,3),3,Math.floor(indices.length/15)*3,key==='potted_plant_01'?.002:.00045)
  indices.fill(0);indices.set(reduced)
  delete a.min;delete a.max;a.count=reduced.length
 }
 buffer.uri=prefix+bytes.toString('base64')
}
fs.writeFileSync(process.env.RAIL_OUT||'The-Distant-Rail-V8.3.html','<!doctype html><html lang="zh"><meta charset=utf-8><meta name="viewport" content="width=device-width,initial-scale=1"><title>遥望之轨 · The Distant Rail</title><style>'+read('src/style.css')+read('src/print.css').replace('TITLE_IMAGE','data:image/png;base64,'+fs.readFileSync('assets/title.png').toString('base64'))+read('src/phone.css')+read('src/interface.css')+'</style><body><main></main><!--'+read(lib+'/three/LICENSE')+'--><script>window.__models='+JSON.stringify(models)+';window.__fabric='+JSON.stringify(maps)+';'+bundle.output[0].code.replaceAll('</script','<\\/script')+'</script></body></html>')
