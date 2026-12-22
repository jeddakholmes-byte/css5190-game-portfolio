import {prop} from './models'
import {RoomEnvironment} from 'studio'
import {Reflector} from 'mirror'
import {motor,nodes,links} from './motion'
import {RoundedBoxGeometry} from 'rounded'
import * as T from 'three'
export const scene=new T.Scene(),cam=new T.PerspectiveCamera(54,1,.035,62),gl=new T.WebGLRenderer({antialias:true})
document.body.prepend(gl.domElement)
gl.shadowMap.enabled=true;gl.shadowMap.type=T.PCFShadowMap;gl.shadowMap.autoUpdate=false
const resize=()=>{cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix();gl.setPixelRatio(Math.min(1.6,devicePixelRatio));gl.setSize(innerWidth,innerHeight)}
resize();window.addEventListener('resize',resize)
scene.background=new T.Color(0xffe3ac)
const studio=new RoomEnvironment(),pmrem=new T.PMREMGenerator(gl)
scene.environment=pmrem.fromScene(studio,.045).texture;scene.environmentIntensity=.174
studio.dispose();pmrem.dispose()
const sky=new T.HemisphereLight(0xfff5e6,0xd4b5ac,1.65),sun=new T.DirectionalLight(0xffdfaa,2.4)
scene.add(sky,sun,sun.target);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048)
Object.assign(sun.shadow.camera,{left:-18,right:18,top:18,bottom:-18,near:.1,far:60});sun.shadow.normalBias=.012;sun.shadow.bias=-.00018
const cube=new T.BoxGeometry(),orb=new T.SphereGeometry(1,18,14),mats=new Map(),cyls=new Map()
const cream=0xffebcb,oak=0xac6947,dark=0x57382f,black=0x292c31,leaf=0x427966,gold=0xe4a14c,rust=0xad5043
function group(p,x=0,y=0,z=0){let g=new T.Group();p.add(g);g.position.set(x,y,z);return g}
function mesh(p,geo,c,x,y,z,w,h,d){
 if(!mats.has(c))mats.set(c,c.isTexture?new T.MeshBasicMaterial({map:c}):new T.MeshStandardMaterial({color:c,roughness:.76}))
 let m=new T.Mesh(geo,mats.get(c));m.scale.set(w,h,d);m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;p.add(m);return m
}
function b(p,c,x,y,z,w,h,d){return mesh(p,cube,c,x,y,z,w,h,d)}
function o(p,c,x,y,z,w,h=w,d=w){return mesh(p,orb,c,x,y,z,w,h,d)}
function cy(p,c,x,y,z,r,h,t=1,n=16){
 let k=t+':'+n;if(!cyls.has(k))cyls.set(k,new T.CylinderGeometry(t,1,1,n))
 return mesh(p,cyls.get(k),c,x,y,z,r,h,r)
}
function flat(p,c,x,y,z,w,h,d){let m=b(p,c,x,y,z,w,h,d);m.castShadow=false;return m}
function tex(draw){
 let a=document.createElement('canvas');a.width=a.height=512;draw(a.getContext('2d'));let t=new T.CanvasTexture(a);t.colorSpace=T.SRGBColorSpace;return t
}
const rounds=new Map()
function soft(p,c,x,y,z,w,h,d,r=.06){
 const key=[w,h,d,r].join('/')
 if(!rounds.has(key))rounds.set(key,new RoundedBoxGeometry(w,h,d,2,r))
 return mesh(p,rounds.get(key),c,x,y,z,1,1,1)
}
const shade=tex(c=>{let v=c.createRadialGradient(256,256,0,256,256,256);v.addColorStop(0,'#23132699');v.addColorStop(.6,'#24121944');v.addColorStop(1,'#22182500');c.fillStyle=v;c.fillRect(0,0,512,512)})
const plane=new T.PlaneGeometry(),shadowMat=new T.MeshBasicMaterial({map:shade,transparent:true,depthWrite:false})
function shadow(p,x,z,w,d,y=.045){let m=new T.Mesh(plane,shadowMat);m.rotation.x=-Math.PI/2;m.scale.set(w,d,1);m.position.set(x,y,z);p.add(m)}
const grain=tex(c=>{c.fillStyle='#fbe7d8';c.fillRect(0,0,512,512)
 for(let j=0;j<560;j++){c.strokeStyle=j%2?'#70391f19':'#ffffff4a';c.lineWidth=1+Math.random()*3;c.beginPath();let y=Math.random()*512;for(let x=0;x<=512;x+=8)c.lineTo(x,y+Math.sin(x*.024+j)*4+Math.sin(x*.05)*2);c.stroke()}})
const weave=tex(c=>{c.fillStyle='#fcf4ee';c.fillRect(0,0,512,512);for(let j=0;j<512;j+=3){c.fillStyle='#56352220';c.fillRect(j,0,1,512);c.fillRect(0,j,512,1)}})
const albumFrames=[];const atlas=new T.TextureLoader().load(window.__fabric.family,tex=>{for(let m of albumFrames){m.image=tex.image;m.needsUpdate=true}});atlas.colorSpace=T.SRGBColorSpace
const art=new T.TextureLoader().load(window.__fabric.venice_sunset)
art.colorSpace=T.SRGBColorSpace;art.repeat.set(.31,.393);art.offset.set(.413,.304)
function frame(p,x,y,z,w,h,t=art){soft(p,dark,x,y,z,w,h,.07,.009);b(p,cream,x,y,z+.04,w-.055,h-.055,.02);flat(p,t,x,y,z+.055,w*.84,h*.84,.015)}
function pot(p,x,y,z,s){
 shadow(p,x,z,s,s,y+.012)
 let g=group(p,x,y,z);g.scale.setScalar(s);cy(g,0xc76c45,0,.21,0,.19,.42,1.32);cy(g,dark,0,.425,0,.21,.02)
 for(let i=0;i<13;i++){let a=i*2.4,h=.38+i%5*.15,r=.15+i%3*.12
 let branch=group(g);branch.rotation.y=a;b(branch,leaf,r/2,.42+h/2,0,.015,h,.016).rotation.z=-r/h
 let sprig=mesh(branch,cLeaf,[0x528267,0x7c9c4a,0x2d5741,0x96ab5a][i%4],r,.42+h,0,.286,.45+i%3*.084,.326)
 sprig.material.side=T.DoubleSide;sprig.rotation.set(.16,-.25,-.43-i%5*.413)
 if(i===0){cy(g,0xef9064,0,.393,0,.264,.06);cy(g,0xefa471,0,.128,0,.218,.016)}}
}
function legs(p,x,z,w,d,h,c=dark){for(let a of [-1,1])for(let j of [-1,1])b(p,c,x+a*w*.43,h/2,z+j*d*.4,.07,h,.07)}
function table(p,x,z,w,d,h,c=oak){legs(p,x,z,w,d,h);soft(p,c,x,h,z,w,.09,d,.036);shadow(p,x,z,w*1.5,d*1.6)}
function chair(p,x,z,a=0){
 const g=group(p,x,0,z);g.rotation.y=a
 prop(g,'dining_chair_02',0,0,0,.551,1.143,.59)
 shadow(g,0,0,.79,.697)
 return g
}
function lamp(p,x,y,z,h){cy(p,dark,x,y+.04,z,.23,.08);cy(p,gold,x,y+h*.48,z,.026,h*.94);cy(p,0xffdfa2,x,y+h,z,.32,.39,.63,10)}
function clock(p,x,y,z,r){
 prop(p,'wall_clock',x,y-r,z,r*2,r*2,.091)
}
function door(p,x,c){b(p,dark,x,1.17,-2.96,1.51,2.36,.09);b(p,c,x,1.15,-2.9,1.4,2.3,.06);o(p,gold,x+.52,1,-2.81,.065)}
const changes=new Map(),rooms=[],curtains=[],lights=[]
const origins=[[0,0],[8,0],[4,7.8],[0,13.4],[8,13.4],[-6.8,6.7],[14.8,6.7]]
export const side=[-1,1,0,1,-1,0,0]
const V=T.Vector3
export function place(i,x,y,z){let [a,b]=origins[i],s=i===3||i===4?-1:1;return new V(a+s*x,y,b+s*z)}
const paths=links.map(([a,b])=>new T.LineCurve3(nodes[a],nodes[b]))
const panels=[],screens=[],roof=[],track=group(scene)
for(let [i,route] of paths.entries()){
 for(let [r,y,c] of [[.06,3.28,0x454944],[.034,3.217,0xb5a287]]){
 let bar=new T.Mesh(new T.TubeGeometry(route,1,r,8,false),new T.MeshStandardMaterial({color:c,metalness:.24}));bar.position.y=y-2.65;track.add(bar)}
 for(let j=0;j<2;j++){let v=route.getPointAt(j/2);cy(track,dark,v.x,3.44,v.z,.034,.28)}
}
const device=group(scene),pivot=group(device),ivory=0xe5ded0
soft(device,0x2a3639,0,.52,0,.53,.14,.42,.046)
soft(device,ivory,0,.42,0,.49,.12,.39,.04)
cy(device,0x394949,0,.32,0,.12,.18)
cy(device,ivory,0,.22,0,.24,.13)
for(let a of [-1,1]){
 soft(device,ivory,.245*a,.085,0,.073,.34,.15,.035)
 cy(device,0x35444a,.282*a,0,0,.065,.026).rotation.z=1.57
}
soft(pivot,ivory,0,0,0,.43,.36,.4,.12)
soft(pivot,0x192832,0,0,-.167,.37,.294,.128,.064)
for(let [r,z,c] of [[.119,-.229,0x56666d],[.107,-.242,0x0c181f],[.092,-.25,0x21485c],[.072,-.256,0x0a1425],[.041,-.259,0x36557a]])cy(pivot,c,0,0,z,r,.018,1,36).rotation.x=1.57
o(pivot,cream,.034,.046,-.274,.018)
let led=o(pivot,leaf,-.14,.086,-.235,.013);led.material=new T.MeshBasicMaterial({color:0x83ffcf})
for(let i=-2;i<=2;i++)b(pivot,black,i*.037,.025,.2,.012,.071,.01)
const mapCam=new T.OrthographicCamera(-11,11,11,-11,.1,60)
mapCam.position.set(4,31,6.7);mapCam.up.set(0,0,-1);mapCam.lookAt(4,0,6.7)
let overhead=false,rigPos=new V()
export function rig(t,x,yaw,pitch,style){
 overhead=style==='map';device.visible=true;track.visible=!overhead;mapCam.layers.disable(1)
 roof.forEach(m=>m.visible=!overhead)
 device.position.copy(motor);rigPos.copy(device.position);device.rotation.y=yaw;pivot.rotation.x=pitch
 led.material.color.set(Math.sin(t*3)>-.8?0x56ffca:0x247361)
 if(overhead){let h=Math.max(10.8,15.3/cam.aspect);mapCam.left=-h*cam.aspect;mapCam.right=h*cam.aspect;mapCam.top=h;mapCam.bottom=-h;mapCam.updateProjectionMatrix()}
}
const surface=new Map()
function materialTex(n,s=1,t=1){
 const key=n+s+','+t
 if(surface.has(key))return surface.get(key)
 const m=new T.TextureLoader().load(window.__fabric[n])
 m.colorSpace=T.SRGBColorSpace;m.wrapS=m.wrapT=T.RepeatWrapping;m.repeat.set(s,t);m.anisotropy=4;surface.set(key,m);return m
}
function flooring(p,w,d,z,stone=false){
 const pl=b(p,0xffffff,0,-.047,z,w,.092,d)
 let map=materialTex(stone?'marble_01':'wood_floor_worn',w/4,d/4)
 pl.material=new T.MeshStandardMaterial({map,roughness:stone?.31:.52,bumpMap:map,bumpScale:.016,color:stone?0xe1e5e2:0xfff9f0})
 pl.castShadow=false
}
device.traverse(m=>m.layers.set(1))
const allGlass=[]
let waterUniform
function glass(p,x,y,z,width,height,water=false){
 let m=new Reflector(new T.PlaneGeometry(width,height),{textureWidth:water?448:864,textureHeight:water?320:640,clipBias:.0006,color:0xb9babc,samples:0})
 m.position.set(x,y,z);p.add(m)
 const run=m.onBeforeRender
 m.getReflectionCamera(cam).layers.enable(1)
 m.onBeforeRender=function(renderer,scene,viewer,...args){
 if(viewer!==cam||overhead||cam.position.distanceTo(m.getWorldPosition(new V()))>8.7)return
 const others=allGlass.filter(g=>g!==m&&g.visible)
 for(let g of others)g.visible=false
 run.call(this,renderer,scene,viewer,...args)
 for(let g of others)g.visible=true
 }
 allGlass.push(m)
 if(water){
 m.rotation.x=-Math.PI/2
 let mat=m.material;mat.transparent=true;mat.depthWrite=false;mat.side=T.FrontSide
 mat.uniforms.uTime=waterUniform={value:0}
 mat.vertexShader='varying vec2 flow;\n'+mat.vertexShader.replace('vUv = textureMatrix','flow=uv;vUv = textureMatrix')
 mat.fragmentShader='uniform float uTime; varying vec2 flow;\n'+mat.fragmentShader.replace('vec4 base = texture2DProj( tDiffuse, vUv );',`
 vec2 st=(flow-.5)*2.;
 float d=pow(pow(abs(st.x),4.)+pow(abs(st.y),4.),.25);
 if(d>1.) discard;
 float time=uTime*.6;
 vec2 p=flow*vec2(17.,9.);
 float wave=sin(p.x*2.2+sin(p.y*2.5+time)+time)*cos(p.y*2.6-time)+.45*sin(4.*p.x-p.y+time);
 vec2 offset=vec2(wave,cos(3.2*p.y+.9*sin(p.x+time)+time))*.006;
 vec3 reflected=texture2D(tDiffuse,vUv.xy/vUv.w+offset).rgb;
 float edge=smoothstep(.6,1.,d);
 float caustic=pow(max(0.,cos(2.9*wave+p.y*2.8)),12.)*.041;
 vec3 water=mix(vec3(.064,.188,.199),vec3(.41,.64,.57),edge)+caustic;
 vec3 result=mix(water,reflected,.31+edge*.13)+vec3(.4,.43,.38)*smoothstep(.972,1.,d);
 `).replace('gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );','gl_FragColor=vec4(result,.797);')
 }
 return m
}
function bath(p){
 const bath=group(p,1.7,0,-1.73)
 const pos=[],index=[],steps=96
 const profile=[[1.187,.49,.031],[1.213,.506,.057],[1.407,.69,.761],[1.414,.7,.82],[1.404,.696,.848],[1.377,.684,.866],[1.288,.593,.868],[1.255,.563,.86],[1.232,.545,.821],[1.218,.539,.78],[1.191,.521,.687],[1.023,.392,.286],[.985,.378,.241],[.93,.336,.217],[.803,.312,.207],[.003,.002,.207]]
 let curve=n=>Math.sign(n)*Math.sqrt(Math.abs(n))
 profile.forEach(([a,b,y],r)=>{
 for(let j=0;j<steps;j++){
 let angle=j/steps*Math.PI*2
 pos.push(a*curve(Math.cos(angle)),y,b*curve(Math.sin(angle)))
 if(r){let v=(r-1)*steps+j,w=(r-1)*steps+(j+1)%steps;index.push(v,v+steps,w,w,v+steps,w+steps)}
 }})
 let geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setIndex(index);geo.computeVertexNormals()
 let enamel=new T.Mesh(geo,new T.MeshPhysicalMaterial({color:0xfffdf0,roughness:.19,clearcoat:.81,clearcoatRoughness:.085,side:T.DoubleSide}))
 enamel.receiveShadow=enamel.castShadow=true;bath.add(enamel)
 shadow(bath,0,0,3.9,2.45,.021);shadow(bath,0,0,3.05,1.7,.022)
 cy(bath,0x67797a,-.781,.216,0,.077,.014,1,32)
 for(let j=0;j<6;j++)o(bath,black,-.781+.042*Math.cos(j*1.047),.227,.042*Math.sin(j*1.047),.009,.003,.009)
 glass(bath,0,.689,0,2.403,1.056,true)
 const chrome=new T.MeshPhysicalMaterial({color:0xbfc9ca,metalness:.643,roughness:.18,clearcoat:1})
 for(let a of [-1,1]){
 let x=-.38+a*.176
 cy(bath,0x77827d,x,.901,-.616,.068,.083).material=chrome
 b(bath,0x77827d,x,.967,-.616,.163,.032,.044).material=chrome
 o(bath,a>0?0x397792:rust,x,.988,-.616,.018,.006,.018)
 }
 cord(bath,0x77827d,[[-.38,.849,-.62],[-.38,1.185,-.61],[-.38,1.236,-.396],[-.38,1.141,-.289]],.042).material=chrome
 cy(bath,black,-.38,1.11,-.289,.048,.036)
}
function ring(p,c,x,y,z,r,t=.012){
 if(!mats.has(c))mats.set(c,new T.MeshStandardMaterial({color:c}))
 return mesh(p,new T.TorusGeometry(r,t,8,28),c,x,y,z,1,1,1)
}
function cord(p,c,a,r=.012){
 return mesh(p,new T.TubeGeometry(new T.CatmullRomCurve3(a.map(v=>new V(...v))),24,r,6,false),c,0,0,0,1,1,1)
}
function trim(p,x,y,z,w,h,c){
 for(let side of [-1,1]){
 b(p,c,x+side*w/2,y,z,.024,h,.022)
 b(p,c,x,y+side*h/2,z,w,.024,.022)
 }
}
function drawer(p,x,y,z,w,h,c){
 soft(p,c,x,y,z,w,h,.073,.02)
 trim(p,x,y,z+.04,w-.11,h-.082,dark)
 cy(p,gold,x,y,z+.063,.035,.063).rotation.x=1.57
}
const linen=tex(c=>{
 c.fillStyle='#fcf2df';c.fillRect(0,0,512,512)
 for(let j=0;j<512;j+=4){c.fillStyle='#37200d29';c.fillRect(0,j,512,1);c.fillRect(j,0,1,512)}
 for(let j=-8;j<=8;j++){
 c.strokeStyle='#fff4e7a0';c.lineWidth=5
 c.beginPath();c.moveTo(0,j*64);c.lineTo(512,j*64+512);c.stroke()
 c.beginPath();c.moveTo(0,j*64);c.lineTo(512,j*64-512);c.stroke()
 }
})
function textile(m,map=linen){m.material=m.material.clone();m.material.map=map;m.material.bumpMap=weave;m.material.bumpScale=.008;return m}
const pages=[]
const journal=[
 ['今天装了新镜头','小远教我用手机。','我一说话他就听见，','跟坐我身边一样。'],
 ['钥匙','小远上学那年，','在门口等到天黑。','给他系条红绳吧。'],
 ['四点半','接小远，带把伞。','校门口那棵榕树，','他喜欢在树下等。'],
 ['又破了','老陈的左袖口，','三回都磨在一处。','他爱用左手抱儿子。'],
 ['烧汤','小远不吃葱。','阿宁喜欢胡椒。','老陈那碗少放盐。'],
 ['写大一点','关火，关窗，锁门。','写下来就不怕忘。','今天我自己记住了。'],
 ['全家福','拍照的是小远。','找张他的照片，','贴进右下角。'],
 ['等他','今天小远说要回来。','汤在小锅里。','给他留一盏灯。']
]
const memoText=[
 ['给儿子','把家里的照片','也发我一份。'],
 ['小远','钥匙放在','书包侧袋里。'],
 ['备忘','四点半放学，','出门带伞。'],
 ['老陈','工服补好了，','别忘了拿。'],
 ['今晚','四双筷子，','四个碗。'],
 ['出门前','灯关了吗？','再看一遍。'],
 ['找照片','相册第二页，','蓝衬衫那张。'],
 ['等你回家','今天不加班。','这次说好了。']
]
const stitch=[
 ['蓝布','校服两套','小远和阿宁'],['红棉线','给钥匙打结','多绕两圈'],['量衣长','小远又长高了','袖子放两寸'],['左手边','袖口磨破了','用藏蓝线'],['桌布','沿白线裁开','留两指宽'],['针线盒','针放上层','线放下层'],['白衬衫','领口的扣子','换成白色'],['围巾','最后两行','留给小远织']
]
const recipes=[
 ['今天的菜','番茄炒蛋','小远不吃葱'],['煲汤','玉米两根','排骨一斤'],['下午茶','热牛奶','两片饼干'],['清蒸鱼','少放盐','多放姜'],['一桌四人','再加个菜','阿宁爱吃藕'],['小纸条','关火以后','再去接电话'],['出门买菜','米和鸡蛋','红糖一包'],['晚饭','小远回来','一起吃']
]
function dailyPaper(type,offset=0){
 const t=tex(()=>{});t.image.width=t.image.height=1024;t.anisotropy=8
 pages.push({t,type,offset});return t
}
const letter=dailyPaper('kitchen'),calendar=dailyPaper('date'),deskPage=dailyPaper('desk')
export function updateDay(d){
 // Time, light and housekeeping change daily. They never count as photographic targets.
 const hour=[8,10,16,12,17,14,18,16][d],minute=[12,23,30,45,8,15,27,55][d]
 for(let p of rooms)p.traverse(obj=>{
 if(!/^wall_clock_(minute|hours|second)_hand/.test(obj.name))return
 if(!obj.userData.rest)obj.userData.rest=obj.quaternion.clone()
 let a=obj.name.includes('minute')?minute/60:obj.name.includes('hours')?(hour+minute/60)/12:0
 obj.quaternion.copy(obj.userData.rest).premultiply(new T.Quaternion().setFromAxisAngle(new V(0,0,1),-a*Math.PI*2))
 })
 
 for(let {t,type,offset} of pages){
 let idx=(d+offset)%8,c=t.image.getContext('2d')
 let lines=(type==='desk'?journal:type==='kitchen'?recipes:type==='sew'?stitch:memoText)[idx]
 c.fillStyle=type==='date'?'#f9efd7':type==='sew'?'#f3d8aa':'#fff4d9';c.fillRect(0,0,1024,1024)
 c.font='bold 65px "Songti SC", "PingFang SC", serif';c.fillStyle='#a74431'
 c.textAlign='left';c.fillText('十二月 · '+['周一','周二','周三','周四','周五','周六','周日','周一'][d],76,122)
 if(type==='date'){
 c.textAlign='center';c.font='bold 520px Georgia';c.fillStyle='#302d26';c.fillText(String(d+7),512,684)
 c.fillStyle='#a74431';c.font='bold 85px "Songti SC",serif';c.fillText(['装新镜头','配钥匙','接孩子','补衣服','买排骨','记得关火','洗照片','小远回家'][d],512,889)
 }else{
 for(let k=0;k<5;k++){c.fillStyle='#53838654';c.fillRect(64,340+k*176,888,3)}
 c.save();c.translate(86,0);c.rotate(-.019)
 for(let [k,line] of lines.entries()){
 c.fillStyle=k?'#253c47':'#7c372a';c.font=(k?'':'bold ')+(type==='desk'?91:108)+'px "Kaiti SC","STKaiti","KaiTi","PingFang SC",serif'
 c.fillText(line,0,319+k*176,854)
 }
 c.restore()
 c.strokeStyle='#ac5746';c.lineWidth=6;c.strokeRect(818,854,124,116);c.fillStyle='#ac5746';c.font='bold 76px serif';c.fillText('安',840,942)
 }
 t.needsUpdate=true;t.userData.text=type==='date'?('12 月 '+(d+7)+' 日  ·  '+['装新镜头','配钥匙','接孩子','补衣服','买排骨','记得关火','洗照片','小远回家'][d]):lines.join('  ')
 }
}
const readingRay=new T.Raycaster()
export function handwriting(){
 readingRay.setFromCamera({x:0,y:0},cam)
 for(let h of readingRay.intersectObjects(rooms,true)){
 if(!visible(h.object)||h.object.material.transparent)continue
 return h.object.material.map?.userData?.text||''
 }
 return ''
}
// Slices measured from collar to hem. The sleeves hang independently of the front panels.
function jacket(p,x,y,z,s=1){
 let g=group(p,x,y,z);g.scale.setScalar(s)
 function drape(parent,profile,c,amplitude){
 const pos=[],uv=[],idx=[],count=48
 profile.forEach(([v,w,d,lean],r)=>{
 for(let j=0;j<=count;j++){
 let a=j/count*2*Math.PI
 let fold=amplitude*(Math.sin(a*9+v*1.33)+.46*Math.sin(a*17-v*4))*(.32+v)
 pos.push(lean+Math.cos(a)*(w+fold),-v+.011*Math.sin(a*6)*v,Math.sin(a)*(d+fold))
 uv.push(j/count,1-v)
 if(r&&j){let k=pos.length/3-1;idx.push(k-count-2,k-count-1,k,k-count-2,k,k-1)}
 }})
 let geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.setIndex(idx);geo.computeVertexNormals()
 let m=mesh(parent,geo,c,0,0,0,1,1,1);m.material=new T.MeshStandardMaterial({color:c,side:T.DoubleSide,map:weave,roughness:.91,bumpMap:linen,bumpScale:.013})
 }
 drape(g,[[0,.09,.077,0],[.038,.128,.091,0],[.087,.243,.105,0],[.16,.258,.121,0],[.28,.223,.135,.004],[.457,.214,.129,.012],[.568,.21,.126,.015],[.792,.244,.143,.024],[1.041,.268,.169,.006],[1.161,.289,.183,.003],[1.174,.282,.175,.004],[1.162,.253,.158,.004]],0x675145,.013)
 for(let a of [-1,1]){
 let sleeve=group(g,a*.218,-.101,.012);sleeve.rotation.z=a*.092
 drape(sleeve,[[0,.024,.03,0],[.058,.08,.093,0],[.193,.093,.099,a*.009],[.344,.078,.089,a*.013],[.377,.086,.094,a*.011],[.403,.069,.087,a*.012],[.541,.076,.08,.001],[.702,.073,.079,-a*.018],[.73,.068,.071,-a*.019],[.73,.029,.037,-a*.018]],0x624a3e,.008)
 let lapel=group(g,0,0,.137),shape=new T.Shape()
 shape.moveTo(.056,0);shape.lineTo(.173,-.089);shape.lineTo(.118,-.139);shape.lineTo(.19,-.164);shape.lineTo(.012,-.433);shape.lineTo(.069,-.159);shape.closePath()
 let piece=mesh(lapel,new T.ExtrudeGeometry(shape,{depth:.006,bevelSize:.005,bevelThickness:.004,bevelSegments:2}),0x836553,0,0,0,a,1,1)
 cord(g,0x493930,[[a*.111,-.591,.128],[a*.176,-.668,.101],[a*.205,-.722,.077]],.013)
 cord(g,0x866552,[[a*.088,-.019,.052],[a*.147,-.052,.016],[a*.234,-.093,.019]],.006)
 }
 cord(g,0x49352a,[[.01,-.389,.135],[.02,-.65,.136],[.014,-.944,.169],[.023,-1.162,.19]],.006)
 for(let j=0;j<5;j++)cy(g,0x332520,.048,-.425-j*.137,.154+.009*j,.018,.012,1,24).rotation.x=1.57
 cord(g,gold,[[0,-.01,0],[0,.061,0],[.046,.126,0],[-.018,.16,0],[-.044,.116,0]],.009)
 return g
}
function pile(g){
 for(let j=0;j<3;j++){
 let q=group(g,-.384,.034+j*.063,-.098);q.rotation.y=.13*j
 textile(soft(q,[0x713931,0xf2d5ab,0x496570][j],0,0,0,.462,.073,.453,.034))
 for(let a of [-1,1])b(q,0xdfbc8c,0,0,a*.226,.34,.008,.009)
 }
 const shirt=group(g,.271,.025,0);shirt.rotation.y=-.29
 let outline=new T.Shape()
 let path=[[-.075,.352],[-.224,.303],[-.406,.146],[-.305,.02],[-.212,.084],[-.225,-.356],[.226,-.356],[.212,.084],[.304,.02],[.406,.146],[.224,.303],[.075,.352]]
 path.forEach(([x,y],i)=>i?outline.lineTo(x,y):outline.moveTo(x,y));outline.quadraticCurveTo(0,.217,-.075,.352)
 let geo=new T.ExtrudeGeometry(outline,{depth:.021,bevelSize:.008,bevelThickness:.009,bevelSegments:3})
 let m=mesh(shirt,geo,0xe0b572,0,0,0,1,1,1);m.rotation.x=-1.57;m.material.map=weave
 cord(shirt,cream,[[-.085,.037,-.345],[0,.037,-.282],[.085,.037,-.345]],.012)
 for(let j=0;j<5;j++)b(shirt,0x885b44,0,.035,-.019+j*.068,.432,.004,.017)
}
const brocade=tex(c=>{
 c.fillStyle='#a34432';c.fillRect(0,0,512,512)
 for(let j=0;j<10;j++){
 c.strokeStyle=['#f6d996','#aa653a','#3f6357','#f6d996'][j%4];c.lineWidth=j%2?2:5;c.strokeRect(j*5,j*5,512-j*10,512-j*10)}
 for(let j=0;j<7;j++)for(let k=0;k<7;k++){
 c.save();c.translate(76+j*60,76+k*60);c.rotate(Math.PI*.25)
 c.fillStyle=(j+k)%2?'#db965a':'#f7cc83';c.fillRect(-17,-17,34,34);c.fillStyle='#844539';c.fillRect(-11,-11,22,22)
 c.fillStyle='#c99c60';c.fillRect(-5,-5,10,10);c.restore()}
})
const tiles=tex(c=>{
 c.fillStyle='#a28e77';c.fillRect(0,0,512,512)
 for(let j=0;j<12;j++)for(let k=-1;k<6;k++){
 c.fillStyle=['#fff1d2','#f0e3cf','#f6eacc','#e9d9b9'][(j*9+k*7+8)%4]
 c.fillRect(k*86+j%2*43,j*43,84,41);c.fillStyle='#fff4dbaa';c.fillRect(k*86+j%2*43,j*43,84,3)}
})
const cLeaf=new T.PlaneGeometry(1,1,6,14)
{
 let v=cLeaf.attributes.position
 for(let j=0;j<v.count;j++){
 let x=v.getX(j),u=v.getY(j)+.5
 v.setXYZ(j,x*Math.pow(Math.max(.001,Math.sin(u*Math.PI)),.85),u,.25*Math.sin(Math.PI*u)+.19*Math.abs(x))
 }
 cLeaf.computeVertexNormals()
}
function furnish(p,i){
 if(i===0){
 trim(p,-2.93,1.61,-2.837,1.16,.92,dark)
 trim(p,-2.93,.487,-2.837,1.16,.636,dark)
 cy(p,gold,-2.93,1.65,-2.817,.033,.057).rotation.x=1.57
 for(let a of [-1,1]){
 let bag=group(p,-2+a*.133,1.568,-1.51);bag.rotation.z=-a*.45
 cord(bag,dark,[[0,0,0],[0,.136,0],[.069,.133,0],[.071,.04,0]])
 }
 for(let j=0;j<5;j++)b(p,0x785142,-2.93,.041,-2.27+j*.13,1.31,.005,.014)
 let rug=b(p,cream,.2,.034,.12,4.21,.006,2.58);textile(rug,brocade)
 for(let s of [-1,1])drawer(p,.08+s*.41,.386,.482,.785,.187,0xb27755)
 let low=group(p,-2.63,0,4.43);low.rotation.y=Math.PI
 table(low,0,0,1.99,.5,.66)
 for(let j=-1;j<=1;j++)drawer(low,j*.61,.429,.21,.594,.357,oak)
 pot(low,.55,.709,0,.456)
 }else if(i===1){
 let back=flat(p,cream,-.47,1.48,-2.98,5.68,.88,.024)
 const tilemap=tiles.clone();tilemap.wrapS=tilemap.wrapT=T.RepeatWrapping;tilemap.repeat.set(3,.5);tilemap.needsUpdate=true;textile(back,tilemap)
 for(let j=-3;j<=2;j++){
 let x=j*.91;trim(p,x,2.39,-2.448,.766,.784,0xd3b992)
 b(p,0x8c633a,x,2.099,-2.409,.253,.029,.048)
 trim(p,x,.461,-2.084,.757,.61,0x355c52)
 b(p,0x34514a,x,.131,-2.084,.879,.04,.036)
 }
 for(let j=0;j<4;j++){
 let pan=group(p,0,0,0);pan.rotation.y=Math.PI/2;let x=-1.33+j*.37
 ring(pan,oak,x,1.614,-3.802,.057,.014)
 cy(pan,oak,x,1.429,-3.802,.024,.307);o(pan,j%2?oak:0x48433f,x,1.228,-3.802,.068,.115,.042)
 }
 b(p,dark,-3.856,1.674,-.767,.08,.057,1.59)
 b(p,oak,-3.734,2.01,-.767,.48,.064,1.73)
 for(let j=0;j<5;j++){let z=-1.34+j*.29;cy(p,j%2?0x89a595:cream,-3.71,2.187,z,.109,.281);cy(p,oak,-3.71,2.338,z,.119,.04)}
 frame(group(p,-3.9,0,1.08),0,1.72,0,.609,.94,letter)
 p.children.at(-1).rotation.y=Math.PI/2
 for(let j=0;j<5;j++)b(p,0x7b8688,-2.754,1.234+.081*j,-2.099,.523,.008,.009)
 for(let a of [-1,1])ring(p,cream,-2.232,1.43+.11*a,-2.073,.06,.007)
 
 b(p,0x384446,.67,1.074,-2.462,.17,.011,.44)
 }else if(i===2){
 for(let a of [-1,1]){
 let r=group(p,a*6.53,0,.48);r.rotation.y=Math.PI
 table(r,0,0,1.84,.53,.468);textile(soft(r,0x55847a,0,.576,0,1.8,.17,.56,.081))
 b(r,oak,0,1.892,-.193,1.86,.154,.069)
 for(let j=-2;j<=2;j++){cy(r,gold,.348*j,1.93,-.122,.034,.148).rotation.x=1.57}
 frame(p,a*6.254,1.987,-2.935,1.089,.884,art)
 }
 }else if(i===3){
 textile(soft(p,0xaf5437,.44,.812,-.47,2.46,.247,2.248,.117))
 for(let a of [-1,1]){
 let edge=.44+a*1.207
 for(let j=0;j<15;j++)textile(soft(p,j%3===0?0xb06146:0xb76443,edge,.594,-1.42+j*.143,.086,.542+.047*Math.sin(j),.167,.042))

 cy(p,gold,-2.8+a*.117,1.25,-1.826,.018,.281)
 }
 for(let j=-2;j<=2;j++)soft(p,0xa57851,.44+j*.473,1.006,-2.57,.462,.63,.09,.041)
 for(let x of [-3.23,-2.38])trim(p,x,1.4,-1.89,.746,2.56,0x80502f)
 let r=group(p,2.56,0,4.42);r.rotation.y=Math.PI
 b(r,dark,0,.539,0,2.021,1.06,.66)
 for(let k=0;k<3;k++)drawer(r,0,.194+k*.341,.32,1.966,.313,oak)
 frame(r,0,2.04,-.289,1.227,1.46,photo(3));lamp(r,-.636,1.08,.025,.578)
 }else{
 ring(p,0xa4a295,-2.61,.66,-1.514,.465,.031)
 for(let j=0;j<4;j++)o(p,j===1?0x74bf93:0x718386,-2.503+j*.093,1.247,-1.558,.023)
 let r=group(p,3.58,0,1.95);r.rotation.y=-Math.PI/2
 soft(r,0x5b7866,0,.46,0,1.396,.903,.59)
 soft(r,cream,0,.96,0,1.495,.19,.742,.085)
 o(r,0x9fc6c2,0,1.054,.049,.471,.019,.245)
 for(let a of [-1,1])drawer(r,.346*a,.463,.288,.668,.793,0x759989)
 cord(r,0x536568,[[0,1.039,-.23],[0,1.37,-.23],[0,1.37,.018],[0,1.28,.034]],.029)
 b(r,dark,0,2.076,-.314,1.512,1.773,.081)
 glass(r,0,2.076,-.264,1.414,1.695)
 for(let side of [-1,1]){b(r,gold,side*.78,2.077,-.266,.036,1.71,.089);cy(r,cream,side*.78,2.077,-.171,.04,1.27).material=new T.MeshBasicMaterial({color:0xfff7d8})}
 cord(p,0x585455,[[1.074,1.51,-2.766],[1.426,1.176,-2.67],[1.636,1.73,-2.741],[1.526,2.151,-2.76]],.017)
 }
}
for(let i=0;i<5;i++){
 let p=group(scene,origins[i][0],0,origins[i][1]);rooms.push(p)
 if(i>=3)p.rotation.y=Math.PI
 let wall=[0xe1cfb9,0xc5d5c8,0xf1d7bb,0xbecdc4,0xa2c6c4][i]
 if(i===2){
 flooring(p,16,3.8,-1.1)
 for(let a of [-1,1]){
 for(let [z,w] of [[-2.59,.82],[.236,1.128]])b(p,wall,a*7.96,1.8,z,.08,3.6,w)
 for(let z of [-2.18,-.328])b(p,oak,a*7.96,1.56,z,.159,3.12,.099)
 b(p,oak,a*7.96,3.04,-1.25,.13,.084,1.93)
 }
 for(let a of [-1,1]){let fill=new T.PointLight(0xffddb3,4,7);p.add(fill);fill.position.set(a*4,3,-1.2)}
 }else{
 flooring(p,8,7.8,.9,i===4)
 b(p,wall,0,1.8,-3.08,8,3.6,.16);b(p,oak,0,.075,-2.97,8,.15,.06)
 for(let a of [-1,1]){
 b(p,wall,a*2.48,1.8,4.8,3.04,3.6,.1)
 b(p,oak,a*.955,1.53,4.8,.09,3.06,.18)
 }
 for(let a of [-1,1])b(p,wall,.69*a,3.52,4.8,.61,.16,.1)
 for(let a of [-1,1])b(p,oak,.69*a,3.036,4.8,.6,.062,.13)
 if(i>=3){
 let slider=group(p,0,0,4.71)
 for(let a of [-1,1]){
 let leafDoor=group(slider)
 soft(leafDoor,i===3?0xaf7e60:0xe3dfce,a*.46,1.35,0,.924,2.7,.079,.018)
 soft(leafDoor,i===3?0xbe906e:0xcad8d5,a*.46,1.67,0,.74,1.72,.09,.02)
 for(let j of [-1,1])b(leafDoor,dark,a*.134,1.21,j*.063,.036,.36,.027)
 panels.push({i,a,leafDoor})
 }
 }
 let ix=-side[i]*3.96
 if(i<2){
 b(p,wall,ix,1.8,-.42,.08,3.6,5.16);b(p,wall,ix,1.8,4.59,.08,3.6,.42)
 for(let z of [2.16,4.38])b(p,oak,ix,1.55,z,.09,3.1,.09)
 }else b(p,wall,ix,1.8,.9,.08,3.6,7.8)
 }
 roof.push(flat(p,cream,0,3.62,i===2?-1.1:.9,i===2?16:8,.05,i===2?3.8:7.8))
 let exterior=group(p);exterior.scale.x=side[i]||1;exterior.visible=i!==2
 for(let [z,w] of [[-2.62,.76],[3.33,2.94]])b(exterior,wall,3.97,1.8,z,.074,3.6,w)
 let sill=i===4?1.72:.56
 b(exterior,wall,3.97,sill/2,-.18,.08,sill,4.15);b(exterior,wall,3.97,3.32,-.18,.08,.56,4.15)
 b(exterior,cream,3.87,sill,-.18,.25,.1,4.18)
 // sunlit window with courtyard trees
 let view=flat(exterior,0xffffff,3.9,(3.04+sill)/2,-.18,.018,3.04-sill,4.1);view.material=new T.MeshBasicMaterial({color:0xffefc5});view.receiveShadow=false
 if(i!==4){
 let panorama=materialTex('urban_street_01')
 view.material.map=panorama
 view.material.onBeforeCompile=shader=>{
 shader.vertexShader='varying vec3 windowDir;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n windowDir = (modelMatrix*vec4(position,1.)).xyz-cameraPosition;')
 shader.fragmentShader='varying vec3 windowDir;\n'+shader.fragmentShader.replace('#include <map_fragment>',`
 vec3 wd=normalize(windowDir);
 vec3 street=normalize(wd+(cameraPosition-vec3(4.,1.6,6.7))*.018);
 wd=normalize(mix(wd,street,.58));
 vec2 outside=vec2(fract(.223+atan(wd.z,wd.x)*.15915494),.605+.222*asin(clamp(wd.y,-1.,1.)));
 vec3 sky=texture2D(map,outside).rgb;
 float glare=pow(clamp(1.-abs(wd.x),0.,1.),3.);
 diffuseColor.rgb*=sky*.89+vec3(.069,.081,.09)+glare*.147;`)
 }
 }
 for(let z of [-2.18,-.85,.48,1.82]){
 b(exterior,cream,3.823,(3.045+sill)/2,z,.111,3.045-sill,.061)
 for(let j of [-1,1])b(exterior,0x6f7167,3.847,(3.045+sill)/2,z+j*.036,.034,3.045-sill,.009)
 }
 if(i!==4){
 for(let z of [-1.969,1.598]){
 cy(exterior,0x364340,3.846,1.04,z,.022,.878)
 b(exterior,0x364340,3.849,.732,z,.133,.05,.056)
 }
 cy(exterior,0x364340,3.846,1.491,-.188,.031,4.112).rotation.x=1.57
 cy(exterior,0x364340,3.846,.853,-.188,.019,4.112).rotation.x=1.57
 for(let k=0;k<13;k++)cy(exterior,0x364340,3.846,1.116,-2.044+k*.307,.01,.718)
 for(let z of [-.85,.48]){
 let latch=group(exterior,3.745,1.648,z)
 soft(latch,0xb7b2a7,0,0,0,.066,.157,.044,.021)
 cord(latch,0x5b574c,[[0,0,0],[-.065,0,0],[-.072,-.129,0]],.016)
 }
 }
 b(exterior,cream,3.83,2.42,-.18,.08,.05,4.1)
 b(exterior,dark,3.62,3.27,-.18,.07,.06,4.62)
 let folds=[]
 for(let a of [-1,1])for(let j=0;j<16;j++){
 let m=cy(exterior,[0x648986,0x73958c,0x628480,0x77978d][j%4],3.66,i===4?2.52:1.76,0,.11,i===4?1.46:2.96,.9)
 m.material.map=weave
 let ring=cy(exterior,gold,3.64,3.25,0,.026,.09)
 folds.push({m,a,j,ring})
 }
 if(i===0||i===1||i===3)prop(p,'modern_ceiling_lamp_01',.044,2.868,-1.577,0,.712)
 let bulb=cy(p,cream,0,3.49,-.55,.44,.12);bulb.material=bulb.material.clone()
 let day=null
 if(i!==2){day=new T.PointLight(0xffebc2,6,6.4,1.75);p.add(day);day.position.set(side[i]*3.35,2.56,0)}
 curtains.push({folds,view,f:0,to:0,bulb,on:0,day})
 if(i!==2){
 let meter=soft(p,0x1c3036,2.82,1.47,-2.94,.31,.16,.068,.018)
 let strip=b(p,leaf,2.82,1.47,-2.902,.22,.053,.01)
 strip.material=strip.material.clone();screens.push({m:strip,i})}
 if(i!==2)b(p,cream,0,3.39,-2.94,8,.12,.1)
 if(i!==2)b(p,cream,0,.18,-2.959,8,.039,.048)
 if(i!==2)for(let j=0;j<6;j++){b(p,0xc4a48a,-3.85+j*1.45,.52,-2.977,.023,.74,.034)}
 if(i!==2)b(p,0xc4a48a,0,.88,-2.972,8,.04,.04)
 b(p,cream,2.81,1.23,-2.948,.17,.22,.05);soft(p,0xeee5d4,2.81,1.26,-2.912,.11,.13,.049,.015)
 let light=new T.PointLight(0xffda98,0,8,1.5);p.add(light);light.position.set(0,3,.2);lights.push(light)
 if(!i){
 door(p,-2.93,0x885136);b(p,black,-2.93,.018,-2,1.4,.036,.79)
 for(let [w,d,c,y] of [[4.5,2.86,0xc4784a,.009],[4.34,2.7,0xf5ce95,.015],[4.19,2.56,0xb95e39,.02],[4.1,2.46,0xf2c38d,.024]])b(p,c,.2,y,.12,w,.009,d)
 for(let j=-4;j<=4;j++)for(let a of [-1,1])b(p,0xc9835b,.2+j*.44,.033,.12+a*.99,.16,.006,.16).rotation.y=.785
 shadow(p,.22,-1.62,4.5,2.03)
 for(let a of [-1,1])for(let j=0;j<38;j++)b(p,cream,-1.96+j*.117,.02,.12+a*1.475,.035,.018,.104)
 
 soft(p,0xe8dabc,-2.93,.94,-2.84,.39,.069,.1)
 prop(p,'sofa_03',.22,.011,-1.84,3.41,1.319,1.253)
 prop(p,'throw_pillows_01',.779,.604,-1.633,1.001,.555,.316,-.19)
 let print=group(p,.24,2.16,-2.93);frame(print,0,0,0,1.97,1.23);changes.set(4,[print,on=>print.rotation.z=on?-.281:0]);clock(p,-1.512,2.427,-2.921,.307)
 lamp(p,2.16,0,-2.32,1.69);prop(p,'potted_plant_01',2.986,0,-1.887,0,1.831)
 table(p,.08,.07,1.83,.94,.49);soft(p,leaf,-.37,.57,.05,.58,.07,.4).rotation.y=.24
 cy(p,cream,.49,.65,.14,.104,.22);cy(p,dark,.49,.763,.14,.09,.01);pot(p,.06,.55,-.17,.31)

 for(let j=0;j<3;j++)soft(p,[cream,0x607180,0xa2644b][j],-.4,.63+j*.046,.05,.51,.045,.33,.012).rotation.y=.29-j*.09
 let loop=new T.Mesh(new T.TorusGeometry(.065,.014,8,24),mats.get(cream));p.add(loop);loop.position.set(.59,.66,.14)

 let shelf=group(p,3.62,0,.31);shelf.rotation.y=-Math.PI/2
 for(let a of [-1,1])b(shelf,oak,a*1.31,1.36,0,.074,2.72,.46)
 for(let j=0;j<6;j++)b(shelf,oak,0,.13+j*.502,0,2.69,.055,.45)
 for(let j=0;j<5;j++)for(let k=0;k<10;k++){
 let h=.26+.12*Math.abs(Math.sin(j*9+k));let x=-1.17+k*.13+(j%2)*1.19
 b(shelf,[rust,dark,leaf,cream,0x90674a,0x354854][(k+3*j)%6],x,.16+j*.502+h/2,.02,.109,h,.26)
 b(shelf,gold,x,.26+j*.502,.16,.1,.015,.01)}
 pot(shelf,.69,2.17,.01,.3);prop(shelf,'ceramic_vase_01',-.75,1.674,.032,0,.37)
 let rack=group(p,-2,0,-1.51);cy(rack,dark,0,.9,0,.039,1.8);cy(rack,dark,0,.045,0,.29,.09)
 for(let a of [-1,1])b(rack,dark,.12*a,1.56,0,.05,.52,.05).rotation.z=-a*.63
 jacket(rack,.154,1.596,.083,.951).rotation.y=.213
 cord(rack,dark,[[.014,1.571,0],[.143,1.692,.065],[.19,1.715,.084],[.24,1.778,.095]],.025)
 for(let j of [.108,.16,1.416,1.838])cy(rack,gold,0,j,0,.046,.018)
 o(rack,dark,0,1.814,0,.058,.081,.058)
 let tv=group(p,2.34,0,4.39);tv.rotation.y=Math.PI;table(tv,0,0,1.75,.52,.52);soft(tv,black,0,1.16,0,1.67,.98,.12);b(tv,0x203348,0,1.16,.066,1.6,.89,.018);frame(tv,.61,.79,.17,.36,.4,photo(3))
 prop(p,'potted_plant_01',-3.18,0,.965,0,1.359,0,2)
 }else if(i===1){
 for(let j=-3;j<=2;j++){let x=j*.91;b(p,0x548076,x,.48,-2.53,.89,.95,.86);b(p,gold,x,.81,-2.08,.32,.04,.05);b(p,cream,x,2.39,-2.72,.89,.91,.52)}
 b(p,cream,-.46,1,-2.5,5.56,.11,.97);b(p,black,-.91,1.07,-2.46,1.3,.06,.71);cy(p,rust,-.91,1.28,-2.46,.32,.37)
 b(p,black,-2.62,1.42,-2.5,1.01,.69,.71);soft(p,0x253741,-2.71,1.41,-2.13,.71,.53,.05)
 for(let j=0;j<2;j++)cy(p,cream,-2.232,1.32+j*.22,-2.12,.062,.081).rotation.x=1.57
 for(let a of [-1,1])soft(p,dark,-.91+a*.37,1.33,-2.45,.21,.063,.13,.023)
 cy(p,dark,-.91,1.476,-2.46,.341,.054);cy(p,oak,-.91,1.531,-2.46,.078,.074)
 for(let j=0;j<3;j++)cy(p,dark,-1.19+j*.26,.856,-2.06,.048,.08).rotation.x=1.57
 cord(p,0x728180,[[1.27,1.22,-2.77],[1.27,1.68,-2.74],[1.27,1.72,-2.489],[1.27,1.52,-2.389]],.028)
 cy(p,0x728180,1.27,1.476,-2.389,.043,.091)
 cy(p,0x728180,1.26,1.081,-2.406,.074,.018)
 for(let x of [1.15,1.39])cy(p,0x728180,x,1.17,-2.77,.052,.188)
 for(let j=0;j<4;j++)b(p,0xe1e6db,.679+j*.044,1.085,-2.393,.013,.012,.37)
 ring(p,0x3a3433,-.91,1.118,-2.455,.373,.021).rotation.x=1.57
 soft(p,0x808883,-.82,1.94,-2.713,1.639,.108,.765,.04)
 for(let j=0;j<12;j++)b(p,0x293736,-1.298+.081*j,1.943,-2.321,.049,.044,.012)
 for(let j=0;j<5;j++)b(p,0x646867,2.928,2.33-j*.063,-1.787,.231,.019,.023)
 
 for(let j=0;j<5;j++)o(p,j%2?rust:gold,1.72+.134*Math.sin(j*3),1.227,-2.412+.144*Math.cos(j*3),.089)
 cy(p,leaf,1.72,1.149,-2.412,.144,.131,1.5)
 
 prop(p,'vintage_electric_kettle',.146,1.058,-2.396,.499,.509,.437,.47);b(p,0x709599,1.27,1.06,-2.48,.92,.025,.5);b(p,black,1.27,1.29,-2.77,.05,.54,.05)
 for(let a of [2.63,3.26]){b(p,0xdde4d9,a,1.23,-2.35,.614,2.46,1.09);b(p,black,2.945+(a-2.945)*.29,1.27,-1.77,.05,.69,.05)}
 table(p,.4,.05,2.34,1.21,.81,cream)
 for(let a of [-1,1])for(let j of [-1,1]){
 let q=chair(p,.4+j*.61,.05+a*.96,a>0?Math.PI:0)
 if(a===1&&j===1)changes.set(14,[q,on=>{q.rotation.y=on?1.57:Math.PI;q.position.x=on?2.016:1.01}])
 }
 shadow(p,.4,0,3.1,2.7)
 for(let j=0;j<5;j++){let h=.23+j%3*.09;cy(p,[oak,cream,leaf][j%3],-.48+j*.28,1.06+h/2,-2.78,.098,h);cy(p,dark,-.48+j*.28,1.07+h,-2.78,.102,.04)}
 for(let j=0;j<5;j++)soft(p,[gold,leaf,rust][j%3],2.49+j%3*.22,2-j*.16,-1.79,.15,.15,.03,.012).rotation.z=Math.sin(j)*.23
 for(let j=0;j<8;j++)for(let k=0;k<4;k++)cy(p,0xe4a183,-.6+j*.28,.86,-.36+k*.27,.041,.01,1,6)
 
 }else if(i===2){
 table(p,.78,-2.45,2.92,.6,.94);pot(p,1.7,.99,-2.44,.63)
 frame(p,-.841,2.096,-2.935,.788,.788,photo(4));frame(p,1.253,2.096,-2.935,.788,.788,photo(2))
 for(let j=0;j<6;j++)soft(p,[rust,leaf,cream][j%3],-.3+j*.15,1.23,-2.43,.13,.48,.31,.02)
 for(let j=0;j<6;j++){let x=-.32+j*.37
 o(p,j<2?dark:j<4?rust:leaf,x,.12,-2.41,.14,.13,.28);o(p,0x322d30,x,.212,-2.49,.08,.046,.14);o(p,cream,x,.058,-2.41,.15,.044,.286)}
 soft(p,oak,.78,.41,-2.45,2.92,.054,.59,.025)
 
 frame(p,.2,2.051,-2.91,.949,1.069,calendar)
 for(let a of [-1,1])ring(p,dark,.2+a*.263,2.578,-2.837,.058,.009).rotation.y=1.57
 pot(p,-6.91,0,-2.31,.76);pot(p,6.91,0,-2.31,.78)
 }else if(i===3){
 b(p,dark,.44,.68,-2.7,2.5,1.36,.14);soft(p,cream,.44,.43,-1,2.43,.72,3.18,.115);soft(p,0xb56346,.44,.79,-.47,2.46,.23,2.24,.11).material.map=weave;soft(p,0x4a716c,.44,.92,.16,2.5,.085,.62,.038);shadow(p,.44,-.9,3.7,4.9)
 for(let a of [-1,1]){
 let pillow=textile(soft(p,cream,.44+a*.57,.92,-2.12,1,.26,.59,.13))
 if(a===1)changes.set(30,[pillow,on=>{pillow.position.set(1.01,on?1.116:.92,on?.212:-2.12);pillow.rotation.y=on?.21:0}])
 }
 prop(p,'drawer_cabinet',2.28,0,-2.22,.91,.698,.74)
 prop(p,'alarm_clock_01',2.293,.701,-2.081,.321,.394,.143,-.369)
 shadow(p,2.293,-2.081,.506,.312,.705)
 prop(p,'drawer_cabinet',-1.38,0,-2.22,.91,.698,.74)
 prop(p,'ceramic_vase_01',-1.413,.706,-2.178,0,.394)
 frame(p,.44,2.21,-2.91,1.157,1.157,photo(3))
 for(let a of [-3.23,-2.38])b(p,oak,a,1.4,-2.41,.83,2.8,1)
 glass(p,-2.38,1.558,-1.874,.736,2.735);b(p,oak,-2.38,2.866,-2.41,.831,.214,1);prop(p,'potted_plant_01',3,0,.37,0,1.449)
 }else{
 // A screened utility loggia, separated from the wet area.
 for(let j=0;j<10;j++)b(p,0x4b6869,-3.01+j*.244,.61,3.96,.034,1.22,.035)
 b(p,0x435756,-1.92,1.24,3.96,2.33,.065,.07)
 b(p,0xd1b695,-2.636,.025,2.24,2.662,.05,3.49).material.map=materialTex("wood_floor_deck")
 for(let a of [-1,1]){b(p,cream,-2.65+a*1.26,1.55,.42,.072,3.1,.08)}
 b(p,cream,-2.65,3.06,.42,2.58,.08,.08)
 let pane=b(p,leaf,-3.24,1.5,.42,1.26,2.96,.042)
 pane.material=new T.MeshStandardMaterial({color:0xb2d3cc,transparent:true,opacity:.23,depthWrite:false})
 pot(p,-3.18,.06,3.24,1.15);pot(p,-2.49,.06,3.36,.77)
 
 
 for(let j=0;j<3;j++)soft(p,[cream,leaf,0xc69074][j],-2.72,1.43+j*.13,-2.16,1.02,.14,.67,.069)
 bath(p)
 cy(p,dark,1.08,1.92,-2.8,.024,1.78);cy(p,black,1.08,2.77,-2.58,.027,.5).rotation.x=1.57;cy(p,black,1.08,2.71,-2.34,.19,.068)
 soft(p,cream,-2.61,.68,-2.27,1.43,1.36,1.33,.073);soft(p,black,-2.34,1.237,-1.589,.68,.147,.054,.022);cy(p,oak,-3.08,1.22,-1.58,.102,.064).rotation.x=1.57;for(let [r,z,c] of [[.51,-1.59,black],[.41,-1.56,0x507580]])cy(p,c,-2.61,.66,z,r,.06).rotation.x=1.57
 cy(p,cream,-.89,.24,-1.86,.24,.48,1.44,32);soft(p,cream,-.89,.79,-2.26,.77,.83,.28)
 o(p,cream,-.89,.54,-1.78,.409,.164,.54);o(p,0x94b4b0,-.89,.662,-1.78,.288,.054,.395)
 soft(p,cream,-.89,.94,-2.068,.68,.83,.096,.048)
 cy(p,black,-.89,1.218,-2.26,.058,.013)
 let matGroup=group(p,1.52,.022,-.27)
 textile(soft(matGroup,0x62918c,0,0,0,2,.039,.9,.018))
 for(let j=0;j<12;j++)b(matGroup,0x8bb6ad,-.84+j*.15,.023,0,.02,.01,.81)
 changes.set(40,[matGroup,on=>{matGroup.rotation.y=on?.5:0;matGroup.position.x=on?.123:1.52;matGroup.position.z=on?.578:-.27}])
 for(let j=0;j<3;j++){
 let x=2.29+j*.18,h=.25+.043*j
 let bot=cy(p,[0x325249,0xf2e4cd,0x9a5f38][j],x,.864+h*.5,-2.331,.074,h,1,32);bot.material.roughness=.23
 cy(p,0x554941,x,.901+h,-2.331,.036,.081)
 cy(p,0xf4efd7,x,.968+h,-2.331,.018,.066)
 soft(p,0xeee7cc,x-.028,1.001+h,-2.331,.115,.029,.034,.01)
 b(p,0xf0e4ca,x,.859+h*.496,-2.257,.098,.112,.01)
 for(let a=0;a<3;a++)b(p,0x695947,x,.882+h*.496-a*.019,-2.249,.063-.008*a,.006,.003)
 }
 for(let j=0;j<3;j++)cy(p,0xa7ada6,1.081,1.19+.77*j,-2.91,.069,.176,1,24).rotation.x=1.57
 soft(p,0x777c7c,1.351,1.61,-2.846,.709,.156,.129,.048)
 for(let x of [1.116,1.596])cy(p,0xbab8b4,x,1.61,-2.741,.074,.109,1,24).rotation.x=1.57
 for(let k=0;k<3;k++)cy(p,0x9aa2a5,1.082,2.656-k*.044,-2.33,.191-k*.018,.037,1,40)
 
 
 pot(p,2.71,0,1.26,.74)
 }
 furnish(p,i)
}
for(let i of [5,6]){
 const study=i===5,a=study?-1:1,p=group(scene,origins[i][0],0,6.7);rooms.push(p)
 const wall=study?0xa7bcb0:0xe6bca3
 flooring(p,5.6,3.8,0)
 for(let s of [-1,1]){
 b(p,wall,0,1.8,s*1.965,5.6,3.6,.13)
 b(p,oak,0,.09,s*1.87,5.6,.18,.08)
 b(p,cream,0,3.39,s*1.865,5.6,.12,.095)
 }
 b(p,wall,2.845*a,1.8,0,.09,3.6,3.82)
 roof.push(flat(p,cream,0,3.62,0,5.6,.05,3.92))
 let bulb=cy(p,cream,0,3.49,-.62,.3,.15);bulb.material=bulb.material.clone()
 let lampLight=new T.PointLight(study?0xffe5b6:0xffdbb0,8,6,1.65);lampLight.position.set(0,2.83,-.54);p.add(lampLight);lights.push(lampLight)
 curtains.push({folds:[],view:null,bulb,f:0,to:0,on:0,day:null})
 let rack=group(p,a*2.53,0,.19);rack.rotation.y=-a*Math.PI/2
 b(rack,dark,0,1.33,-.18,2.74,2.66,.075)
 for(let k of [-1,0,1])b(rack,oak,k*1.34,1.34,0,.065,2.68,.43)
 for(let j=0;j<=5;j++){
 let y=.13+j*.5;b(rack,oak,0,y,0,2.75,.057,.45)
 if(j===5)break
 for(let s of [-1,1]){
 if((j+s*2+5)%4===1){drawer(rack,s*.674,y+.244,.164,1.265,.41,0xa66749);continue}
 if(study)for(let k=0;k<8;k++){
 let x=s*(.13+k*.15),h=.28+.124*Math.abs(Math.cos(k*23+j))
 b(rack,[rust,leaf,0x454562,cream,0xcc9652][(k+j)%5],x,y+.03+h/2,.03,.137,h,.29)
 b(rack,gold,x,y+.106,.18,.12,.014,.012)}
 else for(let k=0;k<3;k++)textile(soft(rack,[leaf,cream,rust,0xc39552,0x5a7787][(j+k)%5],s*.68,y+.1+k*.138,0,1.07-k*.066,.14,.39,.068))
 }}
 table(p,0,-1.343,3.78,.988,.84,0xb47a50)
 for(let s of [-1,1]){
 b(p,dark,1.47*s,.422,-1.33,.754,.79,.765)
 for(let j=0;j<3;j++)drawer(p,1.47*s,.176+.253*j,-.921,.73,.231,oak)
 }
 if(study)clock(p,-1.83,2.323,-1.801,.28)
 else{
 b(p,oak,1.947,1.986,-1.724,1.061,.058,.33)
 prop(p,'ceramic_vase_01',2.155,2.016,-1.678,0,.412)
 for(let j=0;j<3;j++)soft(p,j===1?cream:leaf,1.698,2.057+j*.089,-1.704,.372,.083,.293,.04)
 }
 let pin=group(p,-a*.386,2.1,-1.836)
 if(!study)changes.set(56,[pin,on=>pin.rotation.z=on?.243:0]);b(pin,dark,0,0,0,2.18,1.38,.07);b(pin,0xc5895a,0,0,.037,2.1,1.3,.025)
 for(let j=0;j<6;j++){
 if(j===4||j===3)continue
 let x=(j%3-1)*.618,y=j<3?.293:-.308
 flat(pin,j%3===1?photo(study?1:2):dailyPaper(study?'memo':'sew',j===0?0:j===2?1:j===3?2:3),x,y,.061,.466,.494,.014).rotation.z=Math.sin(j+1)*.073
 o(pin,j%2?rust:leaf,x,y+.213,.084,.026)}
 pot(p,a*1.594,.89,-1.51,.538)
 let stool=group(p,a*.84,0,.24);stool.rotation.y=.3
 legs(stool,0,0,.51,.5,.43);cy(stool,oak,0,.451,0,.38,.082);textile(cy(stool,leaf,0,.528,0,.36,.079))
 shadow(stool,0,0,1.3,1)
 if(study){
 cy(p,0x413c37,-.816,.909,-1.416,.161,.042)
 prop(p,'desk_lamp_arm_01',-.951,.919,-1.356,0,.903,0,-.997)
 cord(p,black,[[-.813,.914,-1.416],[-1.021,.896,-1.649],[-1.241,.896,-1.778],[-1.386,.79,-1.864]],.007)
 for(let j=0;j<3;j++)b(p,j===2?deskPage:cream,-.19,.898+j*.016,-1.23,.493,.014,.593).rotation.y=.067*j
 let pen=group(p,.152,.928,-1.135)
 pen.rotation.set(0,-.42,1.571)
 cy(pen,0x30494a,0,0,0,.016,.281);cy(pen,gold,0,.168,0,.016,.056,.103)
 cy(pen,gold,0,-.076,0,.017,.007);b(pen,gold,0,-.103,.017,.006,.075,.005)
 cy(p,oak,1.55,1.02,-1.65,.115,.26)
 for(let j=-2;j<=2;j++)cy(p,j%2?rust:gold,1.55+j*.039,1.19,-1.65,.014,.39).rotation.z=-.11*j
 }else{
 const machine=group(p,.105,.904,-1.31)
 soft(machine,black,0,.058,0,1.54,.109,.599,.052)
 soft(machine,0x243535,.414,.34,0,.316,.618,.344,.116)
 soft(machine,0x243535,-.018,.639,0,1.16,.27,.329,.132)
 soft(machine,black,-.484,.515,0,.21,.415,.236,.095)
 cy(machine,0xb4aaa0,-.484,.232,0,.019,.23);b(machine,gold,-.484,.145,.036,.098,.025,.089)
 cy(machine,cream,.206,.817,0,.072,.145)
 ring(machine,gold,.421,.49,.18,.068,.014)
 b(machine,gold,-.019,.622,.165,.49,.018,.019)
 let wheel=group(machine,.681,.603,0);wheel.rotation.y=1.57;ring(wheel,black,0,0,0,.256,.032)
 for(let j=0;j<4;j++)b(wheel,black,0,0,0,.023,.49,.027).rotation.z=j*.785
 for(let j=0;j<5;j++){
 let x=.81+j*.195;cy(p,[rust,leaf,cream,gold,dark][j],1.062+.185*(j%4),1.005,-1.068-.31*Math.floor(j/4),.072,.192)
 for(let y of [.908,1.106])cy(p,oak,1.062+.185*(j%4),y,-1.068-.31*Math.floor(j/4),.085,.018)
 }
 }
}
for(let c of [dark,oak,0xb47a50,0x885136,0x996e51,0xa66749])if(mats.has(c)){let m=mats.get(c);m.map=grain;m.bumpMap=grain;m.bumpScale=.015}
for(let c of [gold,0xa4a295,0x536568,0x243535])if(mats.has(c)){let m=mats.get(c);m.roughness=.29;m.metalness=.34}
const cycle=[
 [0xfff4e9,0xffdfaf,2.31,0xfff5e4],[0xfff8f2,0xffecc9,2.62,0xfffaf1],[0xf2f8ff,0xfff7df,2.79,0xffffff],[0xfff3e5,0xffdbaa,2.48,0xffedd8],
 [0xffdec0,0xffaa65,2.24,0xffbe83],[0xe5c9c6,0xff8640,1.86,0xdb997e],[0xbed4ff,0xabc3e6,.92,0x557b9e],[0xadc3e6,0xa0b9ef,.72,0x37507c]]
for(let c of [0xe1cfb9,0xc5d5c8,0xf1d7bb,0xbecdc4,0xa2c6c4,0xa7bcb0,0xe6bca3]){
 const m=mats.get(c);m.map=materialTex(c===0xa2c6c4?'marble_01':'plastered_wall_02',2,1);m.bumpMap=m.map;m.bumpScale=.017;m.color.multiplyScalar(1.35)
}
for(let c of [dark,oak,0xb47a50,0x885136,0x996e51,0xa66749,0x548076]){
 let m=mats.get(c);if(m){m.map=materialTex(c===dark?'wood_table_001':'wood_planks_grey');m.bumpMap=m.map;m.bumpScale=.012;m.color.multiplyScalar(c===dark?6.7:3.48);m.roughness=.5}
}
for(let c of [0x598787,0x416e70,0x42736b,0x355e59,0xb56346,0x4a716c]){
 let m=mats.get(c);if(m){m.map=materialTex('wool_boucle',1.3,1.15);m.bumpMap=m.map;m.bumpScale=.017;m.color.multiplyScalar(1.35)}
}
for(let c of [0x728180,0xa7ada6,0x777c7c,0xbab8b4,0x9aa2a5,0x808883,0x77827d]){let m=mats.get(c);if(m){m.metalness=.73;m.roughness=.204;m.envMapIntensity=1.37}}
let daylight=2.4,activeRoom=0,night=false,period=0
const skyTone=new T.Color(),sunTone=new T.Color(),windowTone=new T.Color()
export function lighting(zone,r,on,closed){
 activeRoom=zone;night=r>5
 period=r
 const [sk,sn,l,w]=cycle[r]
 skyTone.set(sk);sunTone.set(sn);daylight=l;windowTone.set(w)
 let center=new V(4,0,6.7)
 sun.position.copy(center).add(new V([-21,-21,-18,-21,-18,-21,-18,-21][r],[14,15,19,22,13,11,13,15][r],9-r*1.6));sun.target.position.copy(center)
 curtains.forEach((c,i)=>{c.to=closed[i]?1:0;c.on=on[i]?1:0})
 gl.shadowMap.needsUpdate=true
}
let lastShade=0,seen=0,cut=Array(7).fill(false),song=false,gesture=0,care=true
export function feedback(i,music,power,at,kind){
 song=music;cut[i]=power
 if(kind){gesture=at;care=kind==='care'}
}
export function resetPower(){cut.fill(false);song=false}

export function animate(t,dt){
 if(waterUniform)waterUniform.value=t
 const blend=1-Math.exp(-dt*1.35)
 sky.color.lerp(skyTone,blend);sun.color.lerp(sunTone,blend)
 sky.intensity+=((night?1.07:1.39)-sky.intensity)*blend
 sun.intensity+=(daylight-sun.intensity)*blend
 for(let {i,a,leafDoor} of panels){
 let dist=rigPos.distanceTo(place(i,0,2.65,4.8))
 let u=T.MathUtils.smoothstep(3.15-dist,0,1.47)
 leafDoor.position.x+=(a*.98*u-leafDoor.position.x)*(1-Math.exp(-dt*12))
 }
 for(let {m,i} of screens){
 let state=!cut[i]
 m.material.emissive.set(state?0x9bdbc4:0x050708).multiplyScalar(state?.64+.21*Math.sin(t*3):.1)
 }
 for(let [i,c] of curtains.entries()){
 let delta=c.to-c.f
 c.f+=Math.sign(delta)*Math.min(Math.abs(delta),dt*.76)
 let f=c.f*c.f*(3-2*c.f)
 c.folds.forEach(({m,a,j,ring})=>{
 m.position.z=-.18+a*(2.12-j*(.029+f*.109))
 m.position.x=3.607+.055*Math.cos(j*3.14)+Math.sin(4*t+j*.48)*.062*Math.sin(Math.PI*c.f)
 m.scale.z=.054+.053*f
 m.rotation.x=.022*a*Math.sin(Math.PI*c.f)*Math.sin(5*t+j*.23)
 ring.position.z=m.position.z
 })
 lights[i].intensity+=((c.on?14:i>4?8:night?3.5:i===2?3:0)-lights[i].intensity)*(1-Math.exp(-dt*6))
 c.bulb.material.emissive.set(0xffcf8c).multiplyScalar(lights[i].intensity*.13)
 if(c.view)c.view.material.color.lerp(windowTone,blend)
 if(c.day)c.day.intensity+=(([6.2,7.1,8.3,7.9,6.6,4.4,1.55,1.12][period])*(1-.96*f)-c.day.intensity)*blend
 }
 if(curtains.some(c=>Math.abs(c.to-c.f)>.001))gl.shadowMap.needsUpdate=true
}
function photo(count){
 const m=atlas.clone()
 const j=({1:3,2:1,3:0,4:2})[count]||0
 m.repeat.set(.483,.483);m.offset.set(.008+(j%2)*.5,j>1?.008:.509)
 albumFrames.push(m)
 m.needsUpdate=true;return m
}
const family=photo(3),son=photo(1)
const writing=['关火','吃药','钥匙'].map((label,i)=>tex(c=>{
 c.fillStyle=['#f9db92','#ffe9b5','#f6bf9c'][i];c.fillRect(0,0,512,512)
 c.font='bold 205px STKaiti,serif';c.fillStyle=i===0?'#9f2919':'#372b22';c.textAlign='center';c.fillText(label,256,303)
 c.font='bold 56px serif';c.fillText(['记得检查','看日期','放在门边'][i],256,408)}))
function item(g,id){
 if(id===55){
 item(group(g),-2)
 cord(g,0xc23627,[[-.22,.103,0],[-.43,.031,-.11],[-.62,.03,-.04],[-.55,.032,.104],[-.27,.106,.011]],.024)
 }else if(id===56){
 let coat=group(g);coat.rotation.x=-Math.PI/2;coat.scale.setScalar(.93);item(coat,37)
 for(let j=0;j<3;j++)b(coat,j%2?gold:cream,-.306,.342+j*.03,.086,.15,.012,.014).rotation.z=-.39
 }else if(id===22){
 soft(g,0x40565c,0,0,0,1.15,1.92,.05)
 for(let j=0;j<3;j++){b(g,cream,0,-.79+j*.56,.14,1.14,.045,.31);if(j!==1)continue
 for(let a of [-1,1]){o(g,dark,a*.22,-.651+j*.56,.16,.146,.111,.23);o(g,black,a*.22,-.577+j*.56,.08,.087,.05,.12)}}
 let panel=group(g,-.58,0,0);panel.rotation.y=-1.34;soft(panel,cream,.31,0,0,.61,1.97,.11)
 }else if(id===30){
 for(let j=0;j<2;j++){let bag=group(g,.61*j,0,.22*j)
 soft(bag,j?leaf:oak,0,.39,0,.59,.74,.31,.095);for(let a of [-1,1]){b(bag,dark,a*.18,.4,0,.048,.74,.33);cy(bag,black,a*.15,.92,0,.016,.34)}
 soft(bag,dark,0,1.1,0,.36,.05,.055,.02)}
 }else if(id===24){for(let j=0;j<12;j++){let top=soft(g,[rust,leaf,cream,0x537794][j%4],(j%3-1)*.61,.071+Math.floor(j/3)*.093,Math.sin(j*4)*.46,.52,.104,.44,.05);top.rotation.y=j*.79}}
 else if(id===31){cy(g,cream,0,.25,0,.12,.47);cy(g,leaf,0,.51,0,.09,.05);soft(g,oak,.38,.09,0,.51,.18,.41,.066);soft(g,cream,.38,.19,0,.54,.032,.44)}
 else if(id===6){soft(g,cream,0,.055,0,.45,.11,.19);for(let j=0;j<15;j++)o(g,[cream,rust,gold][j%3],.54*Math.cos(j*9.2),.036,.33*Math.sin(j*2.6),.046,.028,.027)}
 else if(id===38){for(let j=0;j<4;j++)b(g,cream,.16*j,.016+j*.002,0,.24,.01,.31).rotation.y=j*.61}
 else if(id===25||id===45){soft(g,black,0,.053,0,.18,.088,.49,.034);for(let j=0;j<12;j++)cy(g,j?cream:rust,(j%3-1)*.05,.105,Math.floor(j/3)*.069-.14,.018,.018)}
 else if(id===36){for(let j=0;j<6;j++)b(g,rust,0,.02*j,0,.22,.019,.105).rotation.y=.07*j}
 else if(id===27){for(let j=0;j<9;j++)o(g,cream,.19*Math.sin(j),j*.061,.15*Math.cos(j),.19,.11,.16)}
 else if(id===29){cy(g,cream,0,.025,0,.36,.045);soft(g,0xe3918a,0,.09,0,.23,.108,.15,.045);for(let j=0;j<3;j++)cy(g,gold,.21*Math.cos(j*2),.065,.21*Math.sin(j*2),.087,.037)}
 else if(id===18){cy(g,cream,0,.045,0,.24,.08);o(g,0xfff9ee,0,.095,0,.191,.078,.191)}
 else if(id===33){for(let j=0;j<13;j++)b(g,j%2?cream:rust,Math.sin(j)*.54,.026+j*.002,.23*Math.cos(j),.15,.01,.21).rotation.y=j}
 else if(id===-1)frame(g,0,.35,0,.83,.65,family)
 else if(id===-2){ring(g,gold,-.22,.06,0,.112,.031).rotation.x=Math.PI/2;b(g,gold,.12,.06,0,.51,.06,.063);b(g,gold,.228,.06,.06,.061,.071,.151);b(g,gold,.33,.06,.093,.075,.08,.2)}
 else if(id===37){
 textile(soft(g,leaf,0,.37,0,.57,.74,.14))
 for(let a of [-1,1]){
 textile(soft(g,leaf,a*.349,.439,0,.203,.595,.16)).rotation.z=a*.276
 soft(g,0x345345,a*.417,.174,.015,.185,.092,.159,.026).rotation.z=a*.276
 b(g,0x96ae93,a*.081,.676,.08,.133,.104,.023).rotation.z=a*.549
 }
 b(g,0x244442,0,.328,.078,.027,.65,.012)
 for(let j=0;j<5;j++)o(g,gold,0,.09+j*.119,.09,.017)
 soft(g,0x344d48,.145,.421,.082,.173,.145,.022,.008)
 b(g,cream,.145,.46,.098,.139,.053,.008)
 }
 else if(id===39){prop(g,'alarm_clock_01',0,0,0,.539,.66,.223)}
 else if(id===35){for(let j=0;j<6;j++){
 let note=group(g,(j%3-1)*.28,.25+Math.floor(j/3)*.3,.01+j*.002)
 note.rotation.z=Math.sin(j*3.71)*.14
 b(note,0xffda69,0,0,0,.27,.28,.022)
 flat(note,writing[j%3],0,0,.014,.251,.262,.005)
 b(note,0xdbc7a1,0,.139,.02,.084,.03,.007)
 }}
 else if(id===34){for(let a of [-1,1])for(let j of [-1,1]){cy(g,cream,a*.59,.093,j*.378,.122,.151,1.56);cy(g,0xe6b563,a*.59,.172,j*.378,.16,.017);for(let k of [0,.044])b(g,dark,a*.59+.24+k,.035,j*.378,.019,.019,.33)}cy(g,rust,0,.032,0,.31,.062)}
 else if(id===32){cy(g,black,0,1.25,0,.94,.39,.11,10);cy(g,dark,0,.54,0,.024,1.09)}
 else if(id===5){prop(g,'multi_cleaner_bottle',0,0,0,.316,.589,.284)}
 else if([20,27,31].includes(id)){cy(g,id===27?cream:0x2fada5,0,.31,0,.19,.61,.79);cy(g,cream,0,.66,0,.093,.14)}
 else if([30,36,45,25,22,38].includes(id)){b(g,oak,0,.28,0,.74,.55,.34);b(g,dark,0,.58,0,.25,.07,.09);for(let a of [-1,1])b(g,dark,a*.22,.28,0,.064,.58,.36)}
 else if(id===23||id===7||id===54){chair(g,0,0);if(id!==54){let upper=chair(g,0,.016);upper.rotation.z=Math.PI;upper.position.y=1.632}}
 else if(id===49){cy(g,0xd89241,0,.26,0,.29,.08).rotation.x=1.57;for(let j=0;j<7;j++)o(g,dark,.19*Math.sin(j*4),.26+.18*Math.cos(j*4),.05,.03)}
 else if(id===4){for(let j=0;j<10;j++)o(g,0x80cacf,.52+Math.sin(j)*.21,.02,j*.16,.66,.014,.36)}
 else if(id===50){for(let j=0;j<6;j++)o(g,cream,Math.sin(j)*.13,.01,j*.234,.09,.012,.16)}
 else if(id===1){
 for(let j=0;j<15;j++){
 let ray=b(g,cream,0,0,0,.014,.15,.012);ray.material=new T.MeshBasicMaterial({color:j%3?0xffe592:0xc3f4ff});ray.castShadow=false
 }
 let sparkZone=b(g,black,0,.099,.147,.532,.374,.192)
 sparkZone.material=new T.MeshBasicMaterial({colorWrite:false,depthWrite:false})
 sparkZone.name='shutter'
 let electric=new T.PointLight(0x85dfff,1.7,1.8);electric.position.set(-.11,.14,.21);g.add(electric)
 }
 else if(id===51){
 for(let j=0;j<2;j++){let boot=group(g);boot.rotation.z=j*Math.PI;o(boot,dark,.18,0,0,.09,.21,.087);o(boot,black,.18,-.04,.04,.083,.16,.065)}
 }
 else if([2,3,28].includes(id)){for(let i=0;i<9;i++)o(g,id===1?0x65dfff:id===3?0x473e42:0xe5ded2,Math.sin(i*5)*.23,i*.14,Math.cos(i)*.18,.1+i*.019)}
 else if([6,24,29,33,46].includes(id)){for(let i=0;i<21;i++)b(g,id===33?rust:[cream,gold,leaf,rust][i%4],Math.sin(i*4)*.56,.05+i*.004,Math.cos(i)*.32,.11,.048,.087).rotation.y=i}
 else if(id===48){
 let towel=textile(soft(g,0xc7b397,0,.376,0,.696,.768,.068,.03))
 cy(g,oak,0,-.383,-.038,.026,1.956)
 for(let y of [.096,.15,.664])b(g,leaf,0,y,.04,.69,.019,.01)
 }
 else if(id===13||id===41){b(g,id===48?0xb5a693:0xb2cdd0,0,.5,0,.69,.95,.046)}
 else if(id===12){o(g,0xffe5ad,0,0,0,1.15,.014,.69)}
 else if(id===17){for(let a of [-1,1])o(g,0x403931,a*.14,.025,0,.046)}
 else if(id===14){o(g,0x45302c,0,.02,0,.31,.014,1.32).rotation.y=-.65}
 else if(id===10){b(g,0xbbbdb8,0,.19,0,.39,.24,.046);b(g,dark,.34,.28,0,.3,.06,.056)}
 else if([15,18,26,42,44].includes(id)){cy(g,cream,0,.15,0,.14,.29,1.24);cy(g,oak,0,.3,0,.16,.02)}
 else if(id===16||id===21||id===47)b(g,0xe6aa77,0,.47,0,1.2,.96,.22).rotation.z=.1
}
// Physical changes are instantiated once, then switched as a set at the start of each day.
const endPhoto=group(rooms[1],-.253,.88,.3)
frame(endPhoto,0,.28,0,.51,.51,photo(4))
endPhoto.rotation.y=-.65;endPhoto.visible=false
export function reunion(visible){endPhoto.visible=visible}
const differences=new Map()
function sceneObject(id,zone,x,y,z,asset,s=1,angle=0){
 if(changes.has(id)){
 const [q]=changes.get(id);q.userData.photoId=id;q.traverse(m=>m.castShadow=false);differences.set(id,q);return
 }
 const g=group(rooms[zone],x,y,z)
 g.userData.photoId=id;g.rotation.y=angle;g.scale.setScalar(s)
 if(typeof asset==='number')item(g,asset)
 else asset(g)
 g.traverse(q=>{q.castShadow=false})
 g.visible=false;differences.set(id,g)
}
function cloth(g){textile(soft(g,0xc99467,0,.5,0,1.04,1.1,.083));for(let a of [.104,.168,.911])b(g,leaf,0,a,.05,1.04,.027,.018)}
function coat(g){let q=group(g,0,.12,.377);q.rotation.x=-1.57;item(q,37)}
function keys(g){for(let a of [-1,1]){let q=group(g,.133*a,.38,0);q.rotation.set(1.57,-1.57+.18*a,0);q.scale.setScalar(.645);item(q,-2)}}
function portrait(g){frame(g,0,.43,0,1.1,.864,family)}
function desktopPhoto(g){
 let f=group(g);f.rotation.x=-.22
 frame(f,0,.412,0,.824,.824,family)
 b(g,dark,0,.2,-.221,.249,.499,.038).rotation.x=.621
}
function extra(g){chair(g,0,0)}
function cases(g){prop(g,'vintage_suitcase',0,0,0,1.52,.625,.294)}
function triple(g){for(let i=-1;i<=1;i++){let q=group(g,i*.516);q.scale.setScalar(.64);item(q,39)}}
function plates(g){for(let a of [-1,1]){cy(g,cream,a*.25,.093,0,.142,.18,1.46);cy(g,0xbb7952,a*.25,.188,0,.18,.009)}}
function biscuits(g){cy(g,cream,0,.023,0,.318,.046);for(let j=0;j<4;j++){let q=group(g,.127*Math.sin(1.57*j),.075,.127*Math.cos(1.57*j));cy(q,0xc47634,0,0,0,.115,.059);for(let k=0;k<5;k++)o(q,dark,.066*Math.sin(k*1.26),.032,.066*Math.cos(k*1.26),.011)}}
function vase(g){pot(g,0,0,0,1.2)}
function clocks(g){for(let a=-2;a<=2;a++){let q=group(g,a*.41);q.scale.setScalar(.55);item(q,39)}}
function chip(g){textile(soft(g,0xbc6641,0,.154,0,.93,.29,.463,.13))}
function blanket(g){textile(soft(g,0xc98045,0,.47,0,1.61,.969,.792,.124));for(let j of [.124,.19])b(g,cream,0,j,.414,1.449,.026,.009)}
function tray(g){b(g,oak,0,.06,0,.758,.081,1.426);biscuits(group(g,0,.107,0))}
function mugset(g){for(let j=0;j<4;j++){cy(g,j%2?leaf:cream,j*.223,.126,0,.09,.241);cy(g,dark,j*.223,.245,0,.079,.009)}}
function pair(g){item(g,55);g.scale.multiplyScalar(.908)}

function suit(g){prop(g,'oneCase',0,0,0,.781,.634,.296)}
const placements=[
 [[-1.617,0,.16,32,.825],[-2.85,0,-.84,cases,.9],[.56,.562,.12,6,.76],[-1.67,1.36,-2.892,portrait,.72],[-2.88,.063,-2.562,38,1.56],[.061,.794,-1.59,pile,.684],[1.81,0,1.17,extra,1.12,-.78],[-2.97,1.26,-2.77,keys,1.22]],
 [[2.944,1.148,-1.67,22],[.396,.872,.046,34],[-.91,1.54,-2.426,2,.894],[-2.61,1.29,-2.035,1],[.937,.881,.159,29,1.14],[1.147,1.088,-2.257,triple,.918],[-.32,.872,.09,5],[2.56,0,.387,7]],
 [[-1.941,1.043,-2.797,35,1.218],[.051,.037,-1.858,33,1.4],[.686,1.003,-2.346,mugset,1.059],[-2.72,0,-2.295,cases,.892],[2.952,0,-1.851,32,.755],[-2.235,0,.203,extra,1.12,2.72],[.189,1.489,-2.718,portrait,1.216],[6.491,.67,.434,chip]],
 [[.422,.962,-.443,clocks],[-2.377,.611,-1.804,cloth,1.362],[.263,1.024,-.786,coat,1.46],[-2.187,0,.237,7],[.244,.957,-.623,pile,1.199],[-.732,1.602,-2.826,keys,1.445],[1.372,0,1.168,suit,.875,-.42],[1.862,1.448,-2.791,35]],
 [[-2.61,.664,-1.421,51],[1.193,.069,-.943,4],[-.89,.705,-1.746,27],[-2.715,1.504,-2.016,39,.805],[1.722,.905,-1.772,tray],[1.061,1.736,-2.707,cloth,.764],[-.242,.076,-.162,50],[1.758,0,.886,extra,1.053,.3]],
 [[.827,.9,-1.21,pair],[1.76,0,-.119,suit,.854],[.707,.896,-1.296,39,.85],[.803,.9,-1.324,plates],[-.036,.954,-1.19,33],[.65,.891,-1.416,desktopPhoto,.758,-.124],[.882,.902,-1.33,coat],[1.96,0,-.922,vase]],
 [[-1.105,.901,-1.352,coat],[-1.151,.902,-1.287,39,.91],[-1.032,.901,-1.256,pair],[-1.651,0,-.17,7],[.096,.895,-1.361,blanket],[-1.137,.914,-1.212,biscuits],[-1.446,0,.147,pile,.734],[-1.184,1.492,-1.556,35,1.264]]
]
placements.forEach((arr,z)=>arr.forEach(([x,y,d,obj,s,a],j)=>sceneObject(1+z*8+j,z,x,y,d,obj,s,a)))
let active=[]
export function setDay(list){active=list;for(let [id,g] of differences){if(changes.has(id))changes.get(id)[1](list.includes(id));else g.visible=list.includes(id)}}
export function tickObjects(t){
 for(let id of active){
 let g=differences.get(id)
 if(id===12)g.children.forEach((m,j)=>{if(m.name==="shutter")return;if(m.isLight){m.intensity=1.15+.7*Math.sin(t*11);return}
 let a=j*2.4,u=(t*1.8+j*.21)%1;m.position.set(-.06+Math.sin(a)*u*.45,.11+Math.cos(a)*u*.29,.09+u*.31);m.rotation.z=-a;m.scale.y=.13*(1-u)+.03})
 if(id===33)g.rotation.z=t*2.35
 if(id===11)g.children.forEach((m,i)=>{m.position.y=(t*.75+i*.15)%1.21;m.scale.setScalar(.128+m.position.y*.081)})
 }
}
export function target(id){
 let g=differences.get(id);g.updateWorldMatrix(true,true)
 return new T.Box3().setFromObject(g).getCenter(new V())
}
const ray=new T.Raycaster()
function visible(obj){
 for(let q=obj;q;q=q.parent)if(!q.visible)return false
 return true
}
export function photoHit(){
 cam.updateMatrixWorld();scene.updateMatrixWorld()
 const candidates=active.map(id=>differences.get(id))
 const points=[]
 for(let id of active){
 let c=target(id).project(cam)
 if(Math.abs(c.x)*cam.aspect<.35&&Math.abs(c.y)<.25&&c.z<1)points.push([c.x,c.y])
 }
 for(let y=-5;y<=5;y++)for(let x=-7;x<=7;x++)points.push([x*.05/cam.aspect,y*.05])
 points.sort((a,b)=>a[0]**2+a[1]**2-b[0]**2-b[1]**2)
 for(let [x,y] of points){
 ray.setFromCamera({x,y},cam)
 let hit=ray.intersectObjects(candidates,true).find(h=>visible(h.object)&&!h.object.material.transparent)
 if(!hit)continue
 let parent=hit.object
 while(parent&&!parent.userData.photoId)parent=parent.parent
 if(!parent)continue
 ray.far=hit.distance-.006
 const block=ray.intersectObjects(rooms,true).find(h=>visible(h.object)&&!h.object.material.transparent)
 ray.far=Infinity
 if(!block)return parent.userData.photoId
 }
 return 0
}
const hall=new T.Scene(),stands=[]
hall.background=new T.Color(0xeee7d9);hall.fog=new T.Fog(0xeee7d9,4,14)
hall.add(new T.HemisphereLight(0xffffff,0xffdfbf,2.3));let beam=new T.DirectionalLight(0xffeeba,2);beam.position.set(4,5,2);hall.add(beam)
b(hall,cream,0,-.06,0,20,.1,30)
for(let j=0;j<10;j++)for(let a of [-1,1])b(hall,cream,4.5*a,2.5,3-j*1.8,.43,5,.44)
for(let j=0;j<8;j++){
 let z=2-j*2
 for(let a of [-1,1]){
 b(hall,0xd0b88d,4.49*a,.15,z,.64,.3,.61)
 b(hall,0xd0b88d,4.49*a,4.37,z,.64,.3,.61)
 }
 b(hall,0xfdf5de,0,4.64,z,9.65,.358,.676)
 b(hall,0xdfd2b8,0,.001,z,8.62,.002,.018)
}
for(let i=-1;i<=1;i++){let p=group(hall,i*2.6,0,0);cy(p,0xcfaf89,0,.41,0,.82,.82);cy(p,cream,0,.86,0,.89,.12);cy(p,gold,0,.776,0,.841,.034,1,48);cy(p,gold,0,.126,0,.841,.034,1,48);shadow(p,0,0,2.76,2.25,.002)
 stands.push(group(p,0,.93))}
export function corridor(n,answer){
 let id=[-1,-2,37,39,35,34][n]
 stands.forEach((p,i)=>{p.clear();p.scale.setScalar(1);item(p,id);p.rotation.y=-.19*(i-1)
 if(i===answer){if(n===0)frame(p,.38,.18,.15,.27,.32,son);if(n===1)cord(p,0xd53f26,[[-.228,.07,0],[-.416,.154,.302],[-.29,.212,.395],[-.207,.047,.048]],.032);if(n===2){b(p,gold,-.404,.23,.12,.161,.16,.025);for(let k=0;k<3;k++)b(p,dark,-.404,.189+k*.039,.137,.147,.009,.013)}if(n===3)b(p,rust,.22,.18,.36,.22,.16,.012);if(n===4)item(group(p,.19,.49,.06),35)}
 else{if(n===5)p.children.slice((i<answer?i:i-1)===0?4:8).forEach(m=>m.visible=false);if(n===4)p.children.slice(i<answer?i+1:i).forEach(m=>m.visible=false);if(n===1)p.scale.setScalar(.75+i*.22);if(n===0||n===2||n===3)p.scale.setScalar(.81+i*.15)}
 })
 cam.position.set(0,1.78,Math.max(5,7.91/cam.aspect));cam.lookAt(0,1.27,0);cam.fov=47;cam.updateProjectionMatrix()
}
export function draw(memory=false){gl.render(memory?hall:scene,overhead&&!memory?mapCam:cam)}

