import fs from 'node:fs'
const lib=process.env.LIB||process.cwd()+'/node_modules'
const {build}=await import(lib+'/vite/dist/node/index.js')
const [bundle]=await build({configFile:false,resolve:{alias:{loader:lib+'/three/examples/jsm/loaders/GLTFLoader.js',studio:lib+'/three/examples/jsm/environments/RoomEnvironment.js',mirror:lib+'/three/examples/jsm/objects/Reflector.js',rounded:lib+'/three/examples/jsm/geometries/RoundedBoxGeometry.js',three:lib+'/three/build/three.module.js'}},build:{write:false,lib:{entry:'src/main.ts',formats:['iife'],name:'Rail'},minify:'esbuild'}})
const read=f=>fs.readFileSync(f,'utf8')
const maps=Object.fromEntries(fs.readdirSync('assets').filter(n=>n.endsWith('_diff.jpg')&&!n.startsWith('rooftop_day')).map(n=>[n.split('_diff.')[0],'data:image/jpeg;base64,'+fs.readFileSync('assets/'+n).toString('base64')]))
const models=Object.fromEntries(fs.readdirSync('assets/models').filter(s=>s.endsWith('.gltf')&&!['electric_stove.gltf','sofa_02.gltf','modern_ceiling_lamp_01.gltf','dining_chair_02.gltf'].includes(s)).map(f=>[f.slice(0,-5),JSON.parse(read('assets/models/'+f))]))
fs.writeFileSync('The-Distant-Rail-V3.7.html','<!doctype html><html lang="zh"><meta charset=utf-8><meta name="viewport" content="width=device-width,initial-scale=1"><title>遥望之轨 · The Distant Rail</title><style>'+read('src/style.css')+'</style><body><main></main><!--'+read(lib+'/three/LICENSE')+'--><script>window.__models='+JSON.stringify(models)+';window.__fabric='+JSON.stringify(maps)+';'+bundle.output[0].code.replaceAll('</script','<\\/script')+'</script></body></html>')
