import fs from 'node:fs'
const lib=process.env.LIB||process.cwd()+'/node_modules'
const {build}=await import(lib+'/vite/dist/node/index.js')
const [bundle]=await build({configFile:false,resolve:{alias:{rounded:lib+'/three/examples/jsm/geometries/RoundedBoxGeometry.js',three:lib+'/three/build/three.module.js'}},build:{write:false,lib:{entry:'src/main.ts',formats:['iife'],name:'Rail'},minify:'esbuild'}})
const read=f=>fs.readFileSync(f,'utf8')
fs.writeFileSync('The-Distant-Rail-V3.html','<!doctype html><html lang="zh"><meta charset=utf-8><meta name="viewport" content="width=device-width,initial-scale=1"><title>遥望之轨 · The Distant Rail</title><style>'+read('src/style.css')+'</style><body><main></main><!--'+read(lib+'/three/LICENSE')+'--><script>'+bundle.output[0].code.replaceAll('</script','<\\/script')+'</script></body></html>')
