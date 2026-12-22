import fs from 'node:fs'
const lib=process.env.LIB||process.cwd()+'/node_modules'
const {build}=await import(lib+'/vite/dist/node/index.js')
const [bundle]=await build({configFile:false,resolve:{alias:{loader:lib+'/three/examples/jsm/loaders/GLTFLoader.js',studio:lib+'/three/examples/jsm/environments/RoomEnvironment.js',mirror:lib+'/three/examples/jsm/objects/Reflector.js',rounded:lib+'/three/examples/jsm/geometries/RoundedBoxGeometry.js',three:lib+'/three/build/three.module.js'}},build:{write:false,lib:{entry:'src/main.ts',formats:['iife'],name:'Rail'},minify:'esbuild'}})
const read=f=>fs.readFileSync(f,'utf8')
const maps=Object.fromEntries(fs.readdirSync('assets').filter(n=>n.endsWith('_diff.jpg')&&!n.startsWith('rooftop_day')).map(n=>[n.split('_diff.')[0],'data:image/jpeg;base64,'+fs.readFileSync('assets/'+n).toString('base64')]))
const models=Object.fromEntries(fs.readdirSync('assets/models').filter(s=>s.endsWith('.gltf')&&!['electric_stove.gltf','sofa_02.gltf','modern_ceiling_lamp_01.gltf','dining_chair_02.gltf'].includes(s)).map(f=>[f.slice(0,-5),JSON.parse(read('assets/models/'+f))]))
// The scans keep their original vertex attributes. Rebuild only index data in
// the packaged copy, with a fixed error cap so silhouettes cannot pop on zoom.
const {MeshoptSimplifier}=await import(lib+'/three/examples/jsm/libs/meshopt_simplifier.module.js')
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
fs.writeFileSync('The-Distant-Rail-V3.9.html','<!doctype html><html lang="zh"><meta charset=utf-8><meta name="viewport" content="width=device-width,initial-scale=1"><title>遥望之轨 · The Distant Rail</title><style>'+read('src/style.css')+'</style><body><main></main><!--'+read(lib+'/three/LICENSE')+'--><script>window.__models='+JSON.stringify(models)+';window.__fabric='+JSON.stringify(maps)+';'+bundle.output[0].code.replaceAll('</script','<\\/script')+'</script></body></html>')
