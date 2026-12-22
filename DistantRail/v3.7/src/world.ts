import {workshop} from './detail'
import {energy,tint,wireMaterials,compose} from './light'
import {loaded} from './models'
import {prop} from './models'
import {RoomEnvironment} from 'studio'
import {Reflector} from 'mirror'
import {motor,nodes,links} from './motion'
import {RoundedBoxGeometry} from 'rounded'
import * as T from 'three'
export const scene=new T.Scene(),cam=new T.PerspectiveCamera(54,1,.035,62),gl=new T.WebGLRenderer({antialias:true})
document.body.prepend(gl.domElement)
const resize=()=>{cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix();gl.setPixelRatio(Math.min(1.6,devicePixelRatio));gl.setSize(innerWidth,innerHeight)}
resize();window.addEventListener('resize',resize)
scene.background=new T.Color(0xffe3ac)
const studio=new RoomEnvironment(),pmrem=new T.PMREMGenerator(gl)
scene.environment=pmrem.fromScene(studio,.045).texture;scene.environmentIntensity=.174
studio.dispose();pmrem.dispose()
scene.add(new T.HemisphereLight(0xfffafa,0xc8c2bd,2.44))
scene.environmentIntensity=.255
const cube=new T.BoxGeometry(),orb=new T.SphereGeometry(1,18,14),mats=new Map(),cyls=new Map()
const cream=0xffebcb,oak=0xac6947,dark=0x57382f,black=0x292c31,leaf=0x427966,gold=0xe4a14c,rust=0xad5043
function group(p,x=0,y=0,z=0){let g=new T.Group();p.add(g);g.position.set(x,y,z);return g}
function mesh(p,geo,c,x,y,z,w,h,d){
 if(!mats.has(c))mats.set(c,c.isTexture?new T.MeshStandardMaterial({map:c,roughness:.78}):new T.MeshStandardMaterial({color:c,roughness:.76}))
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
 let a=document.createElement('canvas');a.width=a.height=512;draw(a.getContext('2d'));let t=new T.CanvasTexture(a);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t
}
const rounds=new Map()
function soft(p,c,x,y,z,w,h,d,r=.06){
 const key=[w,h,d,r].join('/')
 if(!rounds.has(key))rounds.set(key,new RoundedBoxGeometry(w,h,d,2,r))
 return mesh(p,rounds.get(key),c,x,y,z,1,1,1)
}
const shade=tex(c=>{let v=c.createRadialGradient(256,256,0,256,256,256);v.addColorStop(0,'#23132699');v.addColorStop(.6,'#24121944');v.addColorStop(1,'#22182500');c.fillStyle=v;c.fillRect(0,0,512,512)})
const plane=new T.PlaneGeometry(),shadowMat=new T.MeshBasicMaterial({color:0x000000,map:shade,transparent:true,depthWrite:false})
function shadow(p,x,z,w,d,y=.045){let m=new T.Mesh(plane,shadowMat);m.rotation.x=-Math.PI/2;m.scale.set(w,d,1);m.position.set(x,y,z);p.add(m)}
const grain=tex(c=>{c.fillStyle='#fbe7d8';c.fillRect(0,0,512,512)
 for(let j=0;j<560;j++){c.strokeStyle=j%2?'#70391f19':'#ffffff4a';c.lineWidth=1+Math.random()*3;c.beginPath();let y=Math.random()*512;for(let x=0;x<=512;x+=8)c.lineTo(x,y+Math.sin(x*.024+j)*4+Math.sin(x*.05)*2);c.stroke()}})
const weave=tex(c=>{c.fillStyle='#fcf4ee';c.fillRect(0,0,512,512);for(let j=0;j<512;j+=3){c.fillStyle='#56352220';c.fillRect(j,0,1,512);c.fillRect(0,j,512,1)}})
const newFrames=[]
const moments=new T.TextureLoader().load(window.__fabric.moments,tex=>{for(let m of newFrames){m.image=tex.image;m.needsUpdate=true}})
moments.colorSpace=T.SRGBColorSpace
function moment(j,ratio=1){
 const m=moments.clone(),w=.326*Math.min(1,ratio),h=.326/Math.max(1,ratio)
 m.repeat.set(w,h);m.offset.set((j%3+.5)/3-w/2,(2.5-Math.floor(j/3))/3-h/2)
 m.anisotropy=8;newFrames.push(m);m.needsUpdate=true;return m
}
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
 prop(g,'painted_wooden_chair_01',0,0,0,.584,1.127,.581)
 shadow(g,0,0,.79,.697)
 return g
}
function lamp(...args){D.lamp(...args)}
function clock(p,x,y,z,r){
 prop(p,'wall_clock',x,y-r,z,r*2,r*2,.091)
}
function entry(p){
 // Full cut-out including baseboard and wall mouldings. The slab sits inside its jamb.
 const x=-2.93,half=.772,wall=0xe1cfb9
 for(let [left,right] of [[-4,x-half],[x+half,4]]){
  let mid=(left+right)*.5,w=right-left
  b(p,wall,mid,1.8,-3.08,w,3.6,.16)
  b(p,oak,mid,.075,-2.97,w,.15,.06)
  for(let y of [.18,.88])b(p,cream,mid,y,-2.964,w,.038,.037)
 }
 b(p,wall,x,3.016,-3.08,half*2,1.168,.16)
 const jamb=group(p,x,0,-3.034)
 b(jamb,0x281f1c,0,1.205,-.078,1.553,2.423,.071)
 soft(jamb,0x885136,0,1.211,-.014,1.373,2.328,.071,.009)
 for(let a of [-1,1]){
  b(jamb,dark,a*.741,1.213,-.012,.088,2.426,.198)
  soft(jamb,0x805438,a*.759,1.213,.087,.115,2.427,.044,.007)
  b(jamb,0x51382c,a*.71,1.203,.112,.015,2.403,.021)
 }
 b(jamb,dark,0,2.427,-.01,1.605,.111,.213)
 soft(jamb,0x805438,0,2.463,.093,1.632,.119,.047,.007)
 D.finish(soft(jamb,0x77746b,0,.022,.023,1.446,.045,.288,.007),.31,.48)
 for(let z of [.089,.121,.14])b(jamb,0x403931,0,.045,z,1.356,.002,.008)
 for(let y of [.26,1.17,2.094])D.finish(cy(jamb,0x736552,-.689,y,.038,.017,.141,1,28),.29,.62)
 for(let [y,h] of [[.51,.67],[1.618,1.211]]){
  soft(jamb,0x885136,0,y,.026,1.129,h,.013,.004)
  trim(jamb,0,y,.044,1.118,h,dark)
  trim(jamb,0,y,.044,1.06,h-.058,0x865539)
 }
 for(let [r,z,c] of [[.029,.048,0xa9906a],[.018,.061,0x232725]])D.finish(cy(jamb,c,0,1.698,z,r,.021,1,36),.25,.61).rotation.x=1.571
 let lock=group(jamb,.589,1.03,.064)
 D.finish(soft(lock,0x605a50,0,0,0,.116,.299,.042,.019),.234,.69)
 D.finish(cy(lock,0xb89a65,0,-.071,.023,.031,.023,1,32),.27,.63).rotation.x=1.57
 b(lock,black,0,-.071,.037,.005,.03,.004)
 D.finish(cord(lock,0xa8a49b,[[0,.057,0],[0,.057,.085],[-.056,.057,.106],[-.201,.057,.105]],.019),.205,.75)
 shadow(p,x,-2.899,2.164,.469,.004)
 D.hook(jamb,.497,1.45,.067)
 for(let j=0;j<8;j++)b(p,0x483c33,x,.026,-2.536+j*.084,1.281,.004,.014)
 textile(soft(p,0x573e2d,x,.012,-2.247,1.351,.024,.737,.011),materialTex('wool_boucle',1.53,.79))
}
function television(p){
 let tv=group(p,2.355,0,4.369);tv.rotation.y=Math.PI
 table(tv,0,0,2.32,.609,.488)
 soft(tv,dark,0,.315,0,2.254,.322,.538,.018)
 for(let a of [-1,1]){
  drawer(tv,a*.796,.315,.259,.638,.29,0x885136)
  b(tv,0x251f1d,0,.323,.271,.919,.286,.018)
  soft(tv,0x2f3435,0,.236,.288,.601,.079,.127,.008)
  for(let j of [-1,1])D.finish(cord(tv,black,[[a*.661,.696,0],[a*.707,.571,.012],[a*.813,.543,j*.18]],.016),.3,.44)
 }
 let set=group(tv,0,1.188,-.035)
 soft(set,0x202427,0,0,0,1.891,1.094,.073,.018)
 soft(set,0x080e11,0,.009,.036,1.873,1.061,.014,.008)
 const screen=glass(set,0,.009,.046,1.846,1.036)
 screen.material.fragmentShader=screen.material.fragmentShader.replace('gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );','gl_FragColor=vec4(vec3(.003,.005,.006)+base.rgb*vec3(.057,.066,.078),1.);')
 D.finish(b(set,0x5b5f60,0,-.532,.042,1.871,.021,.014),.28,.58)
 D.label(set,0,-.531,.05,.089,.016,D.tag('LUMEN','','#373737','#ddddcf'))
 let dot=o(set,0xbc3217,-.844,-.529,.053,.004);dot.material=new T.MeshBasicMaterial({color:0x8c2414})
 cord(tv,black,[[.429,.916,-.083],[.425,.661,-.196],[.389,.524,-.314],[.196,.309,-.326]],.009)
 let remote=group(tv,-.177,.551,.19);remote.rotation.y=-.24
 soft(remote,0x303131,0,0,0,.262,.029,.076,.013)
 for(let k=0;k<8;k++)for(let a of [-1,1])cy(remote,k===0&&a===1?0x953229:0x666769,-.101+k*.029,.015,a*.014,.007,.004)
 let photoStand=group(tv,1.011,.541,.123);photoStand.rotation.y=-.238
 frame(photoStand,0,.155,0,.238,.282,moment(2,.238/.282))
 b(photoStand,oak,0,.113,-.077,.101,.231,.026).rotation.x=.37
}
function pantry(p){
 soft(p,0x77523c,.194,1.426,-2.815,.947,.034,.301,.008)
 for(let x of [-.211,.604]){
  b(p,0x4a4b47,x,1.361,-2.952,.035,.153,.032)
  cord(p,0x525554,[[x,1.291,-2.94],[x,1.396,-2.796],[x,1.412,-2.705]],.01)
 }

 for(let [j,[x,z,h,r,title,sub,color,cap,fg,bg]] of [
 [-.117,-2.779,.429,.073,'生抽','酿造酱油',0x38271c,0xba3525,'#562015','#ebd99f'],
 [.062,-2.797,.362,.069,'陈醋','三年陈酿',0x29211d,0x2b2724,'#ecc991','#752e23'],
 [.266,-2.806,.247,.094,'白糖','细砂糖',0xe8dfce,0x966441,'#5c412a','#f3e9d2'],
 [.486,-2.791,.269,.097,'茉莉','花茶',0x415c4c,0xa37f40,'#f5db93','#354c40']
 ].entries()){
  let g=group(p,x,1.444,z);g.rotation.y=[.061,-.114,.087,-.156][j]
  let neck=j<2?.446:.873
  D.finish(D.lathe(g,color,0,0,0,[[0,0],[r*.86,0],[r,.018],[r,h*.65],[r*.96,h*.7],[neck*r,h*.79],[neck*r,h*.934],[0,h*.934]]),j<2?.148:.32,j===3?.32:.064)
  D.finish(cy(g,cap,0,h*.95,0,r*neck*1.11,h*.117,1,48),.298,j===3?.54:.093)
  for(let k of [.889,.902])D.band(g,cap,0,h*k,0,r*neck*1.045,.0024)
  const angle=2.79,hh=h*(j<2?.344:.426)
  const map=D.tag(title,sub,bg,fg)(angle*r/hh)
  let wrap=mesh(g,new T.CylinderGeometry(r+.0015,r+.0015,hh,48,1,true,-angle/2,angle),map,0,h*.396,0,1,1,1)
  shadow(g,0,0,r*3.92,r*3.92,.003)
 }
}
const changes=new Map(),rooms=[],curtains=[],lights=[]
const origins=[[0,0],[8,0],[4,7.8],[0,13.4],[8,13.4],[-6.8,6.7],[14.8,6.7]]
export const side=[-1,1,0,1,-1,0,0]
const V=T.Vector3
export function place(i,x,y,z){let [a,b]=origins[i],s=i===3||i===4?-1:1;return new V(a+s*x,y,b+s*z)}
const paths=links.map(([a,b])=>new T.LineCurve3(nodes[a],nodes[b]))
const screens=[],roof=[],track=group(scene)
for(let [i,route] of paths.entries()){
 for(let [r,y,c] of [[.06,3.28,0x454944],[.034,3.217,0xb5a287]]){
 let bar=new T.Mesh(new T.TubeGeometry(route,1,r,8,false),new T.MeshStandardMaterial({color:c,metalness:.24}));bar.position.y=y-2.65;track.add(bar)}
 for(let j=0;j<2;j++){let v=route.getPointAt(j/2);cy(track,dark,v.x,3.44,v.z,.034,.28)}
}
const D=workshop({group,mesh,b,cy,o,cord,ring,soft,tex,materialTex,textile,shadow})
const ivory=0xe5ded0,device=group(scene),swivel=group(device),pivot=group(swivel)
function surveillance(){
 const shell=0xc4c4ba,alloy=0x7c8180,anodised=0x242829
 const metal=m=>D.finish(m,.29,.64)
 // The rail carriage stays on the track while its slip ring and tilt motor turn.
 metal(soft(device,anodised,0,.494,0,.388,.132,.439,.021))
 for(let a of [-1,1]){
  metal(soft(device,alloy,.181*a,.548,0,.04,.161,.403,.014))
  for(let z of [-.133,.133]){
   metal(cy(device,anodised,.108*a,.563,z,.046,.126,1,32)).rotation.z=1.57
   metal(cy(device,alloy,.204*a,.563,z,.023,.012,1,6)).rotation.z=1.57
  }
 }
 for(let [r,y,h,c] of [[.119,.418,.023,alloy],[.104,.378,.059,anodised],[.134,.339,.018,alloy],[.175,.318,.019,anodised],[.19,.282,.053,shell],[.187,.249,.01,anodised],[.173,.234,.023,alloy]]){
  metal(cy(swivel,c,0,y,0,r,h,1,64))
 }
 metal(soft(swivel,shell,0,.209,0,.43,.043,.164,.018))
 for(let a of [-1,1]){
  metal(soft(swivel,shell,.199*a,.106,0,.041,.241,.147,.02))
  for(let [r,x,c] of [[.073,.199,shell],[.059,.222,anodised],[.044,.233,alloy],[.028,.243,anodised]])metal(cy(swivel,c,x*a,0,0,r,.019,1,44)).rotation.z=1.57
  for(let j of [-1,1])metal(cy(swivel,anodised,.221*a,.184,.042*j,.009,.006,1,6)).rotation.z=1.57
 }
 cord(swivel,anodised,[[0,.391,.096],[.082,.365,.196],[.166,.151,.258],[.147,.039,.211],[.064,.027,.197]],.009)
 metal(soft(pivot,shell,0,0,.04,.346,.266,.338,.036))
 metal(soft(pivot,anodised,0,0,-.103,.352,.26,.061,.029))
 soft(pivot,0x101415,0,0,-.134,.33,.241,.015,.024)
 for(let j=0;j<9;j++)for(let a of [-1,1])soft(pivot,anodised,a*.173,.086,.007+j*.018,.004,.048,.006,.002)
 for(let a of [-1,1])for(let j of [-1,1]){
  metal(cy(pivot,alloy,.146*a,.096*j,-.145,.008,.008,1,16)).rotation.x=1.57
  b(pivot,anodised,.146*a,.096*j,-.15,.011,.002,.002).rotation.z=a*.63
 }
 for(let [r,z,h,c] of [[.115,-.148,.023,anodised],[.102,-.172,.031,alloy],[.105,-.192,.026,anodised],[.091,-.21,.012,alloy],[.088,-.221,.022,0x13171b],[.073,-.236,.011,0x32393b],[.068,-.241,.009,0x0b151c]]){
  metal(cy(pivot,c,0,0,z,r,h,1,64)).rotation.x=1.571
 }
 for(let i=0;i<40;i++){let a=i*Math.PI/20;b(pivot,0x34383a,Math.sin(a)*.105,Math.cos(a)*.105,-.19,.005,.006,.023).rotation.z=-a}
 for(let r of [.061,.053,.043,.027])ring(pivot,0x354049,0,0,-.246,r,.0012)
 let lens=o(pivot,0x0d1822,0,0,-.246,.061,.061,.014)
 lens.material=new T.MeshPhysicalMaterial({color:0x071421,clearcoat:1,roughness:.073,metalness:.32,envMapIntensity:1.3})
 o(pivot,0x7e9ba8,.024,.028,-.258,.011,.004,.001).rotation.z=-.52
 for(let j=0;j<4;j++)for(let a of [-1,1]){
  let y=(j-1.5)*.032
  metal(ring(pivot,0x515b58,.138*a,y,-.144,.011,.002))
  D.finish(o(pivot,0x251b20,.138*a,y,-.144,.01,.01,.004),.087,.51)
 }
 const badge=group(swivel,0,.278,-.193);badge.rotation.y=Math.PI
 D.label(badge,0,0,0,.139,.032,D.tag('R  ·  7     PTZ','','#343939','#d1d4c4'))
 const led=o(pivot,leaf,-.113,.088,-.145,.005)
 led.material=new T.MeshBasicMaterial({color:0x80cfba})
 return led
}
const led=surveillance()
const mapCam=new T.OrthographicCamera(-11,11,11,-11,.1,60)
mapCam.position.set(4,31,6.7);mapCam.up.set(0,0,-1);mapCam.lookAt(4,0,6.7)
let overhead=false,rigPos=new V()
export function rig(t,x,yaw,pitch,style){
 overhead=style==='map';device.visible=true;track.visible=!overhead;mapCam.layers.disable(1)
 roof.forEach(m=>m.visible=!overhead)
 device.position.copy(motor);rigPos.copy(device.position);swivel.rotation.y=yaw;pivot.rotation.x=pitch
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
 mat.uniforms.bathLux={get value(){return energy[4].x+energy[4].y}};mat.fragmentShader='uniform float bathLux;uniform float uTime; varying vec2 flow;\n'+mat.fragmentShader.replace('vec4 base = texture2DProj( tDiffuse, vUv );',`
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
 `).replace('gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );','gl_FragColor=vec4(result*min(1.,.005+bathLux),.797);')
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
 for(let {t,type,offset} of pages){
 let idx=(d+offset)%8,c=t.image.getContext('2d')
 const ratio=type==='desk'?.493/.593:type==='date'?.949/1.069:type==='kitchen'?.609/.94:.466/.494
 c.setTransform(1,0,0,ratio,0,0)
 c.fillStyle=type==='date'?'#f9efd7':type==='sew'?'#f3d8aa':'#fff4d9'
 c.fillRect(0,0,1024,1024/ratio);c.translate(0,(1/ratio-1)*512)
 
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
 if(c.measureText(line).width>852)c.font=c.font.replace(/(\d+)px/,(_,v)=>Math.floor(Number(v)*852/c.measureText(line).width)+'px');c.fillText(line,0,319+k*176)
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

let fridgeOpen=()=>{}
function quilt(p,runner=false){
 let m=mesh(p,new T.PlaneGeometry(1,1,100,68),runner?0x465d56:0xc8ad88,.44,0,runner?.178:-.421,1,1,1)
 let geo=m.geometry,v=geo.attributes.position
 for(let j=0;j<v.count;j++){
  let u=v.getX(j)*2,z=v.getY(j)*2,edge=Math.max(0,Math.abs(u)-.732),end=Math.max(0,z-.819)
  let fold=Math.cos(36*z+u*4)*.5+.37*Math.sin(z*17+u*6)+.46*Math.sin(63*z+8*u)
  let x=u*1.624+Math.sign(u)*edge*(-1.42+fold*.086)
  let wrinkle=.009*Math.sin(u*19+z*4)+.006*Math.sin(z*29-u*6)+.009*Math.cos(23*u+z*7)
  let y=(runner?.968:.924)+wrinkle-edge*1.78-(runner?0:end*2.07)+edge*fold*.114+.019*Math.cos(u*23)*Math.pow(Math.abs(z),4)
  if(!runner)y+=.052*Math.exp(-((z+.85)**2)*290)
  v.setXYZ(j,x,y,z*(runner?.293:1.273)-(runner?0:end*1.16))
 }
 geo.computeVertexNormals()
 let map=runner?materialTex("wool_boucle",2.65,.58):linen
 m.material=new T.MeshStandardMaterial({map,color:runner?0x75978b:0xd3c3a6,bumpMap:map,bumpScale:.011,side:T.DoubleSide})
 for(let a of [-1,1]){
  let points=[];for(let j=0;j<=50;j++){
   let k=(a<0?0:68)*101+j*2
   points.push([.44+v.getX(k),v.getY(k),m.position.z+v.getZ(k)])
  }
  cord(p,runner?0x97a397:0xc2a87d,points,.009)
 }
}
function furnish(p,i){
 if(i===0){
 for(let a of [-1,1]){
 let bag=group(p,-1.863+a*.133,1.568,-2.429);bag.rotation.z=-a*.45
 cord(bag,dark,[[0,0,0],[0,.136,0],[.069,.133,0],[.071,.04,0]])
 }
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
 let utensils=group(p,-3.84,0,-.731);utensils.rotation.y=Math.PI/2
 b(utensils,dark,0,1.681,-.046,1.771,.147,.065)
 for(let j=0;j<4;j++){
 let x=-.609+j*.403;D.hook(utensils,x,1.686,-.016)
 ring(utensils,0x8e8881,x,1.664,.109,.038,.008)
 D.finish(cy(utensils,0x646c6d,x,1.435,.109,.013,.402),.25,.65)
 cy(utensils,oak,x,1.545,.109,.029,.168,1,28)
 if(j%2){
 soft(utensils,0x626767,x,1.183,.114,.144,.181,.021,.01)
 for(let i=-1;i<=1;i++)soft(utensils,0x292728,x+i*.03,1.18,.128,.014,.116,.006,.003)
 }else{
 let scoop=D.lathe(utensils,0xb9b9b3,x,1.175,.116,[[.001,-.054],[.055,-.043],[.09,-.027],[.102,0],[.099,.004],[.089,-.022],[.052,-.038],[0,-.049]])
 scoop.scale.z=1.155;scoop.rotation.x=1.44
 }
 }
 b(p,oak,-3.734,2.01,-.767,.48,.064,1.73)
 for(let j=0;j<5;j++){
 let z=-1.34+j*.29
 D.lathe(p,j%2?0x879b87:cream,-3.71,2.043,z,[[0,0],[.093,0],[.107,.014],[.109,.212],[.094,.259],[.092,.273]])
 cy(p,oak,-3.71,2.337,z,.105,.046,1,36)
 let jar=group(p,-3.71,2.177,z);jar.rotation.y=1.571+.078*Math.sin(34*j)
 let map=D.tag(['红茶','精盐','冰糖','小米','面粉'][j],'','#e9e3d5','#453c32')(1.38)
 mesh(jar,new T.CylinderGeometry(.111,.111,.105,28,1,true,-.652,1.304),map,0,0,0,1,1,1)
 }
 frame(group(p,-3.9,0,1.08),0,1.72,0,.609,.94,letter)
 p.children.at(-1).rotation.y=Math.PI/2
 
 }else if(i===2){
 for(let a of [-1,1]){
 let r=group(p,a*6.53,0,.48);r.rotation.y=Math.PI
 table(r,0,0,1.84,.53,.468);textile(soft(r,0x55847a,0,.576,0,1.8,.17,.56,.081))
 b(r,oak,0,1.892,-.193,1.86,.154,.069)
 for(let j=-2;j<=2;j++)D.hook(r,.348*j,1.892,-.15)
 frame(p,a*6.254,1.987,-2.935,1.089,.884,moment(a<0?5:6,1.089/.884))
 }
 }else if(i===3){
 quilt(p);quilt(p,true)
 for(let a of [-1,1]){
 cy(p,gold,-2.8+a*.117,1.25,-1.826,.018,.281)
 }
 for(let j=-2;j<=2;j++)soft(p,0xa57851,.44+j*.473,1.006,-2.57,.462,.63,.09,.041)
 for(let x of [-3.23,-2.38])trim(p,x,1.4,-1.89,.746,2.56,0x80502f)
 let r=group(p,2.56,0,4.42);r.rotation.y=Math.PI
 b(r,dark,0,.539,0,2.021,1.06,.66)
 for(let k=0;k<3;k++)drawer(r,0,.194+k*.341,.32,1.966,.313,oak)
 frame(r,0,2.04,-.289,1.227,1.46,moment(0,1.227/1.46));lamp(r,-.636,1.08,.025,.578)
 }else{
 let r=group(p,3.58,0,1.95);r.rotation.y=-Math.PI/2
 soft(r,0x5b7866,0,.46,0,1.396,.903,.59)
 D.basin(r)
 for(let a of [-1,1])drawer(r,.346*a,.463,.288,.668,.793,0x759989)
 cord(r,0x536568,[[0, .979,-.25],[0,1.37,-.23],[0,1.37,.018],[0,1.28,.034]],.029)
 b(r,dark,0,2.076,-.314,1.512,1.773,.081)
 glass(r,0,2.076,-.264,1.414,1.695)
 for(let side of [-1,1]){b(r,gold,side*.78,2.077,-.266,.036,1.71,.089);cy(r,cream,side*.78,2.077,-.171,.04,1.27).material=new T.MeshStandardMaterial({color:0xfff7d8})}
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
 }else{
 flooring(p,8,7.8,.9,i===4)
 if(i!==0){b(p,wall,0,1.8,-3.08,8,3.6,.16);b(p,oak,0,.075,-2.97,8,.15,.06)}
 for(let a of [-1,1]){
 b(p,wall,a*2.48,1.8,4.8,3.04,3.6,.1)
 b(p,oak,a*.955,1.53,4.8,.09,3.06,.18)
 }
 for(let a of [-1,1])b(p,wall,.69*a,3.52,4.8,.61,.16,.1)
 for(let a of [-1,1])b(p,oak,.69*a,3.036,4.8,.6,.062,.13)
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
 let backing=b(exterior,0x51665c,3.714,i===4?2.42:1.762,-.18,.026,i===4?1.72:2.916,4.26)
 backing.visible=false
 let folds=[]
 for(let a of [-1,1])for(let j=0;j<16;j++){
 let m=cy(exterior,[0x648986,0x73958c,0x628480,0x77978d][j%4],3.66,i===4?2.52:1.76,0,.11,i===4?1.46:2.96,.9)
 m.material.map=weave
 let ring=cy(exterior,gold,3.64,3.25,0,.026,.09)
 folds.push({m,a,j,ring})
 }
 
 let bulb=cy(p,0xe4e0d6,0,3.462,-.55,.376,.09,1,64);bulb.material=bulb.material.clone()
 D.band(p,0x656259,0,3.508,-.55,.381,.016);cy(p,0x77766e,0,3.554,-.55,.32,.087,1,48)
 if(i===2)for(let a of [-1,1])cy(p,bulb.material.color.getHex(),a*4.72,3.503,-1.15,.32,.132,1,44).material=bulb.material
 let day=null
 curtains.push({backing,folds,view,f:0,to:0,bulb,on:0,day})
 
 if(i!==2)b(p,cream,0,3.39,-2.94,8,.12,.1)
 if(i!==0&&i!==2)b(p,cream,0,.18,-2.959,8,.039,.048)
 if(i!==0&&i!==2)for(let j=0;j<6;j++){b(p,0xc4a48a,-3.85+j*1.45,.52,-2.977,.023,.74,.034)}
 if(i!==0&&i!==2)b(p,0xc4a48a,0,.88,-2.972,8,.04,.04)
 if(i!==2){
 let sw=group(p,1.181,1.21,4.719);sw.rotation.y=3.142
 soft(sw,0xe1e0d1,0,0,0,.173,.185,.038,.018);soft(sw,0xf2efe4,0,.006,.024,.113,.126,.029,.011)
 for(let a of [-1,1])cy(sw,0x878683,.07*a,0,.025,.005,.004).rotation.x=1.571
 }
 if(!i){
 entry(p)
 for(let [w,d,c,y] of [[4.5,2.86,0xc4784a,.009],[4.34,2.7,0xf5ce95,.015],[4.19,2.56,0xb95e39,.02],[4.1,2.46,0xf2c38d,.024]])b(p,c,.2,y,.12,w,.009,d)
 for(let j=-4;j<=4;j++)for(let a of [-1,1])b(p,0xc9835b,.2+j*.44,.033,.12+a*.99,.16,.006,.16).rotation.y=.785
 shadow(p,.22,-1.62,4.5,2.03)
 for(let a of [-1,1])for(let j=0;j<38;j++)b(p,cream,-1.96+j*.117,.02,.12+a*1.475,.035,.018,.104)
 
 
 prop(p,'sofa_03',.22,.011,-1.84,3.41,1.319,1.253)
 prop(p,'throw_pillows_01',.779,.604,-1.633,1.001,.555,.316,-.19)
 let print=group(p,.24,2.16,-2.93);frame(print,0,0,0,1.97,1.23);changes.set(4,[print,on=>print.rotation.z=on?-.281:0]);clock(p,-1.512,2.427,-2.921,.307)
 lamp(p,2.16,0,-2.32,1.69);prop(p,'potted_plant_01',2.986,0,-1.887,0,1.831)
 table(p,.08,.07,1.83,.94,.49)
 D.stack(p);D.cup(p,.548,.54,.179,.954).rotation.y=-.39
 prop(p,'potted_plant_01',.04,.54,-.211,0,.395)
 let shelf=group(p,3.62,0,.31);shelf.rotation.y=-Math.PI/2
 for(let a of [-1,1])b(shelf,oak,a*1.31,1.36,0,.074,2.72,.46)
 for(let j=0;j<6;j++)b(shelf,oak,0,.13+j*.502,0,2.69,.055,.45)
 b(shelf,dark,0,1.386,-.207,2.66,2.586,.037)
 for(let j=0;j<5;j++){
  let y=.158+j*.502
  if(j===0||j===3)prop(shelf,'book_encyclopedia_set_01',j===3?.66:-.662,y,.024,1.102,.393,.293)
  else D.volumes(shelf,j%2?.07:-1.191,y,.187,j+1,17)
  if(j!==3&&j!==4)D.volumes(shelf,j%2?-1.195:.14,y,.196,j+8,14)
 }
 prop(shelf,'potted_plant_01',.677,2.167,.001,0,.377)
 prop(shelf,'ceramic_vase_01',-.75,1.665,.032,0,.37)
 let rack=group(p,-1.863,0,-2.429);cy(rack,dark,0,.9,0,.039,1.8);cy(rack,dark,0,.045,0,.29,.09)
 for(let a of [-1,1])b(rack,dark,.12*a,1.56,0,.05,.52,.05).rotation.z=-a*.63
 jacket(rack,.154,1.596,.083,.951).rotation.y=.213
 cord(rack,dark,[[.014,1.571,0],[.143,1.692,.065],[.19,1.715,.084],[.24,1.778,.095]],.025)
 for(let j of [.108,.16,1.416,1.838])cy(rack,gold,0,j,0,.046,.018)
 o(rack,dark,0,1.814,0,.058,.081,.058)
 television(p)
 prop(p,'potted_plant_01',-3.18,0,.965,0,1.359,0,2)
 }else if(i===1){
 for(let j=-3;j<=2;j++){let x=j*.91;b(p,0x548076,x,.48,-2.53,.89,.95,.86);b(p,gold,x,.81,-2.08,.32,.04,.05);b(p,cream,x,2.39,-2.72,.89,.91,.52)}
 soft(p,cream,-1.419,1,-2.5,3.642,.11,.97,.015)
 soft(p,cream,2.077,1,-2.5,.486,.11,.97,.015)
 for(let z of [-2.891,-2.071])b(p,cream,1.118,1,z,1.432,.11,.154)
 D.finish(soft(p,0x737c7d,1.118,1.029,-2.482,1.434,.059,.773,.028),.315,.58)
 for(let j=0;j<7;j++)soft(p,0xb6b8b2,.505+j*.055,1.069,-2.474,.021,.019,.505,.009)
 let sink=D.lathe(p,0xb5bbb8,1.328,1.051,-2.433,[[0,0],[.391,0],[.484,.079],[.495,.107],[.488,.119],[.453,.124],[.445,.092],[.357,.017],[0,.016]])
 sink.scale.z=.593;D.finish(sink,.212,.74)
 for(let j=0;j<8;j++)cy(p,black,1.328+.044*Math.sin(j*.785),1.083,-2.433+.044*Math.cos(j*.785),.009,.008)
 b(p,black,-.91,1.07,-2.46,1.3,.06,.71);D.finish(D.lathe(p,0x79362d,-.91,1.096,-2.46,[[0,0],[.266,0],[.301,.023],[.318,.083],[.318,.329],[.33,.345],[.33,.361],[.306,.363],[.304,.033],[0,.031]]),.254,.225)
 D.band(p,0xc9bfb1,-.91,1.453,-2.46,.329,.008)
 prop(p,'vintage_microwave',-2.621,1.058,-2.482,1.074,.676,.728)
 shadow(p,-2.621,-2.482,1.424,.973,1.059)
 for(let a of [-1,1])soft(p,dark,-.91+a*.37,1.33,-2.45,.21,.063,.13,.023)
 D.finish(D.lathe(p,0x60625e,-.91,1.455,-2.46,[[.34,0],[.34,.014],[.298,.017],[.215,.043],[.092,.059],[0,.059]]),.237,.694)
 cy(p,black,-.91,1.54,-2.46,.068,.058,1.25,32)
 for(let j=0;j<3;j++)cy(p,dark,-1.19+j*.26,.856,-2.06,.048,.08).rotation.x=1.57
 cord(p,0x728180,[[1.27,1.22,-2.77],[1.27,1.68,-2.74],[1.27,1.72,-2.489],[1.27,1.52,-2.389]],.028)
 cy(p,0x728180,1.27,1.476,-2.389,.043,.091)
 cy(p,0x728180,1.328,1.076,-2.433,.074,.009,1,32)
 for(let x of [1.15,1.39])cy(p,0x728180,x,1.17,-2.77,.052,.188)
 
 ring(p,0x3a3433,-.91,1.118,-2.455,.373,.021).rotation.x=1.57
 soft(p,0x808883,-.82,1.94,-2.713,1.639,.108,.765,.04)
 for(let j=0;j<12;j++)b(p,0x293736,-1.298+.081*j,1.943,-2.321,.049,.044,.012)
 for(let j=0;j<4;j++){
 let x=2.061+.087*Math.cos(j*1.57),z=-2.395+.087*Math.sin(j*1.57)
 o(p,j%2?0xad3623:0xcb922a,x,1.207,z,.073,.067,.077)
 cy(p,dark,x,1.273,z,.004,.027)
 }
 D.lathe(p,0x597367,2.061,1.056,-2.395,[[0,0],[.111,0],[.195,.131],[.185,.131],[.108,.016],[0,.016]])
 
 prop(p,'vintage_electric_kettle',-.038,1.058,-2.343,.439,.431,.385,.47);
 fridgeOpen=D.refrigerator(p)
 table(p,.4,.05,2.34,1.21,.81,oak)
 let runner=textile(soft(p,0x78877b,.4,.86,.05,2.319,.009,.522,.004),materialTex('wool_boucle',3,.7))
 for(let j of [-1,1])for(let k of [.192,.216])b(p,0xe6dbbb,.4,.865,.05+j*k,2.316,.002,.009)
 for(let a of [-1,1])for(let j of [-1,1]){
 let q=chair(p,.4+j*.61,.05+a*.96,a>0?Math.PI:0)
 if(a===1&&j===1)changes.set(14,[q,on=>{q.rotation.y=on?1.57:Math.PI;q.position.x=on?2.016:1.01}])
 }
 shadow(p,.4,0,3.1,2.7)
 pantry(p)
 }else if(i===2){
 table(p,.78,-2.45,2.92,.6,.94);prop(p,'potted_plant_01',1.722,.99,-2.44,0,.718)
 frame(p,-.841,2.096,-2.935,.788,.788,photo(4));frame(p,1.253,2.096,-2.935,.788,.788,photo(2))
 D.volumes(p,-.552,.989,-2.347,4,12)
 for(let j=0;j<6;j++){
 let sh=D.shoe(p,-.32+j*.336,.014,-2.455,.947,[0x583b2e,0x603e2a,0x282728][Math.floor(j/2)])
 sh.rotation.y=(j%2?1:-1)*.087
 }
 soft(p,oak,.78,.41,-2.45,2.92,.054,.59,.025)
 
 frame(p,.2,2.051,-2.91,.949,1.069,calendar)
 for(let a of [-1,1])ring(p,dark,.2+a*.263,2.578,-2.837,.058,.009).rotation.y=1.57
 prop(p,'potted_plant_01',-6.91,0,-2.31,0,1.077,0,.441);prop(p,'ceramic_vase_01',6.91,0,-2.31,0,.659)
 }else if(i===3){
 soft(p,dark,.44,.69,-2.7,2.59,1.395,.14,.051)
 soft(p,oak,.44,.241,-1,2.466,.252,3.248,.044)
 for(let x of [-.65,1.53])for(let z of [-2.399,.424])cy(p,dark,x,.08,z,.073,.16)
 textile(soft(p,0xe3d7bf,.44,.584,-1,2.419,.442,3.181,.109),materialTex('wool_boucle',2,2))
 shadow(p,.44,-.9,3.7,4.9)
 for(let a of [-1,1]){
 let pillow=group(p,.44+a*.57,.924,-2.143);pillow.rotation.x=.115
 let cover=textile(soft(pillow,0xf9efdd,0,0,0,1.031,.286,.654,.135),linen)
 let v=cover.geometry.attributes.position;cover.geometry=cover.geometry.clone();v=cover.geometry.attributes.position
 for(let j=0;j<v.count;j++){let x=v.getX(j),y=v.getY(j),z=v.getZ(j)
 v.setY(j,y*(1.26-1.06*x*x-1.75*z*z)+.013*Math.sin(46*x)*Math.abs(z)*2)}
 cover.geometry.computeVertexNormals()
 let edge=[]
 for(let j=0;j<=60;j++){let a=j*.10472;let f=x=>Math.sign(x)*Math.sqrt(Math.abs(x));edge.push([.517*f(Math.sin(a)),0,.33*f(Math.cos(a))])}
 cord(pillow,0xbfad8d,edge,.008)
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
 b(p,0x757776,-2.619,1.55,.42,.022,3.1,.032)
 b(p,cream,-2.65,3.06,.42,2.58,.08,.08)
 let pane=b(p,leaf,-3.24,1.5,.42,1.26,2.96,.042)
 pane.material=new T.MeshStandardMaterial({color:0xb2d3cc,transparent:true,opacity:.23,depthWrite:false})
 prop(p,'potted_plant_01',-3.18,.06,3.24,0,1.304);prop(p,'ceramic_vase_01',-2.494,.06,3.32,0,.566)
 
 
 for(let j=0;j<3;j++){let fold=group(p,-2.66,1.433+j*.12,-2.241);fold.rotation.y=(j-1)*.048
 textile(soft(fold,[0xc2a489,0x859289,0xebe1cf][j],0,0,0,.941,.124,.599,.051),linen)
 for(let a of [.311,.343])b(fold,0xe1dac9,a,0,.301,.011,.065,.003)
 }
 bath(p)
 cy(p,dark,1.08,1.92,-2.8,.024,1.78);cy(p,black,1.08,2.77,-2.58,.027,.5).rotation.x=1.57;cy(p,black,1.08,2.71,-2.34,.19,.068)
 D.washer(p);D.porcelain(p)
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
 D.label(p,x,.859+h*.496,-2.253,.107,.121,D.tag(['洗发','护发','沐浴'][j],['茶树','丝柏','柚子'][j]))
 }
 for(let j=0;j<3;j++)cy(p,0xa7ada6,1.081,1.19+.77*j,-2.91,.069,.176,1,24).rotation.x=1.57
 soft(p,0x777c7c,1.351,1.61,-2.846,.709,.156,.129,.048)
 for(let x of [1.116,1.596])cy(p,0xbab8b4,x,1.61,-2.741,.074,.109,1,24).rotation.x=1.57
 D.lathe(p,0x99a2a3,1.08,2.631,-2.33,[[0,0],[.251,0],[.253,.022],[.201,.034],[.103,.051],[.048,.09],[.027,.098]])
 for(let a of [.071,.139,.201])D.band(p,0x3f494b,1.08,2.632,-2.33,a,.006)
 cord(p,0x9aa2a5,[[1.52,2.109,-2.729],[1.5,2.229,-2.692],[1.47,2.302,-2.639]],.026)
 let head=cy(p,0xa7ada6,1.472,2.303,-2.633,.093,.046,1,40);head.rotation.x=2.077
 for(let k=0;k<12;k++){let a=k*.524;o(p,0x383f41,1.472+.065*Math.cos(a),2.289+.057*Math.sin(a),-2.61+.032*Math.sin(a),.007)}
 
 
 prop(p,'potted_plant_01',2.73,0,1.26,0,.988)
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
 curtains.push({folds:[],view:null,bulb,f:0,to:0,on:0,day:null})
 let rack=group(p,a*2.53,0,.19);rack.rotation.y=-a*Math.PI/2
 b(rack,dark,0,1.33,-.18,2.74,2.66,.075)
 for(let k of [-1,0,1])b(rack,oak,k*1.34,1.34,0,.065,2.68,.43)
 for(let j=0;j<=5;j++){
 let y=.13+j*.5;b(rack,oak,0,y,0,2.75,.057,.45)
 if(j===5)break
 for(let s of [-1,1]){
 if((j+s*2+5)%4===1){drawer(rack,s*.674,y+.244,.164,1.265,.41,0xa66749);continue}
 if(study){
 if(j===0||j===3&&s<0)prop(rack,'book_encyclopedia_set_01',s*.674,y+.032,.042,1.095,.392,.295)
 else D.volumes(rack,s*.674-.542,y+.03,.17,j*3+s+2,16)
 }
 else for(let k=0;k<3;k++){
 let fabric=group(rack,s*.68,y+.1+k*.133,0);fabric.rotation.y=Math.sin(j*7+k*2+s)*.042
 textile(soft(fabric,[0x526960,0xc8b699,0x8b513e,0xa08259,0x485762][(j+k)%5],0,0,0,1.03-k*.066,.134,.392,.043),k===1&&j%2?materialTex('wool_boucle'):linen)
 for(let a of [0,.038])b(fabric,0xb1a28b,.281+a,0,.198,.011,.067,.005)
 b(fabric,0x594539,0,.001,.199,.888-k*.063,.009,.006)
 }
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
 for(let j=0;j<3;j++)textile(soft(p,j===1?cream:leaf,1.698,2.057+j*.089,-1.704,.372,.083,.293,.04))
 }
 let pin=group(p,-a*.386,2.1,-1.836)
 if(!study)changes.set(56,[pin,on=>pin.rotation.z=on?.243:0]);b(pin,dark,0,0,0,2.18,1.38,.07);b(pin,0xc5895a,0,0,.037,2.1,1.3,.025)
 for(let j=0;j<6;j++){
 if(j===4||j===3)continue
 let x=(j%3-1)*.618,y=j<3?.293:-.308
 flat(pin,j%3===1?(study?photo(1):moment(1,.466/.494)):dailyPaper(study?'memo':'sew',j===0?0:j===2?1:j===3?2:3),x,y,.061,.466,.494,.014).rotation.z=Math.sin(j+1)*.073
 o(pin,j%2?rust:leaf,x,y+.213,.084,.026)}
 prop(p,'potted_plant_01',a*1.594,.89,-1.51,0,.709)
 let stool=group(p,a*.84,0,.24);stool.rotation.y=.3
 prop(stool,study?'chinese_stool':'wooden_stool_01',0,.001,0,.61,.586,.555)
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
 D.sewing(machine)
 for(let j=0;j<5;j++){
 let x=1.062+.185*(j%4),z=-1.068-.31*Math.floor(j/4)
 let thread=textile(cy(p,[0x92372b,0x395c50,cream,0xc69652,dark][j],x,1.005,z,.065,.185,1,32),weave)
 cy(p,black,x,1.117,z,.022,.008)
 for(let k=0;k<5;k++)D.band(p,[0x853023,0x365548,0xe6ccac,0xb88945,0x49312a][j],x,.93+k*.038,z,.065,.002)
 for(let y of [.911,1.106])cy(p,oak,1.062+.185*(j%4),y,-1.068-.31*Math.floor(j/4),.085,.018)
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
const eggshell=tex(c=>{
 c.fillStyle="#e5e4dc";c.fillRect(0,0,512,512)
 let seed=3935
 for(let i=0;i<512*512;i++){
 seed=(1664525*seed+1013904223)>>>0
 c.fillStyle=seed%5===0?"#4e4f4513":"#ffffff19"
 c.fillRect(i%512,i>>9,1,1)
 }
})
eggshell.wrapS=eggshell.wrapT=T.RepeatWrapping;eggshell.repeat.set(3,2)
for(let id of [0xa7bcb0,0xe6bca3]){
 let m=mats.get(id);m.map=m.bumpMap=eggshell;m.bumpScale=.003;m.color.multiplyScalar(.91)
}
for(let c of [dark,oak,0xb47a50,0x885136,0x996e51,0xa66749,0x548076]){
 let m=mats.get(c);if(m){m.map=materialTex(c===dark?'wood_table_001':'wood_planks_grey');m.bumpMap=m.map;m.bumpScale=.012;m.color.multiplyScalar(c===dark?6.7:3.48);m.roughness=.5}
}
for(let c of [0x598787,0x416e70,0x42736b,0x355e59,0xb56346,0x4a716c]){
 let m=mats.get(c);if(m){m.map=materialTex('wool_boucle',1.3,1.15);m.bumpMap=m.map;m.bumpScale=.017;m.color.multiplyScalar(1.35)}
}
for(let c of [0x728180,0xa7ada6,0x777c7c,0xbab8b4,0x9aa2a5,0x808883,0x77827d]){let m=mats.get(c);if(m){m.metalness=.73;m.roughness=.204;m.envMapIntensity=1.37}}
let daylight=2.4
const daylightKeys=[[0,.08,0x8da6d7,0x273252],[6,.17,0x9dafde,0x505e7d],[7,1.18,0xffdbb5,0xffc397],[9,2.37,0xfff4e4,0xfbf3df],[12.5,2.73,0xfffaff,0xffffff],[15,2.38,0xfff7dc,0xfff1d8],[16.5,1.92,0xffecd2,0xffdab6],[17.4,1.26,0xffcdab,0xffb281],[18,.52,0xc8cbe9,0x889aca],[18.6,.226,0xb2c3f1,0x526082],[21,.078,0x869aca,0x293251],[24,.08,0x8da6d7,0x273252]]
export function solar(s){
 let t=(s%86400)/3600,j=daylightKeys.findIndex(k=>k[0]>t)
 let [a,l,c,w]=daylightKeys[j-1],[b,ll,cc,ww]=daylightKeys[j],u=(t-a)/(b-a)
 daylight=l+(ll-l)*u;skyTone.set(c).lerp(solarColor.set(cc),u);windowTone.set(w).lerp(solarColor.set(ww),u)
}
const solarColor=new T.Color()
const skyTone=new T.Color(),windowTone=new T.Color()
export function lighting(zone,r,on,closed){
 const [sk,sn,l,w]=cycle[r]
 skyTone.set(sk);daylight=l;windowTone.set(w)
 curtains.forEach((c,i)=>{c.to=closed[i]?1:0;c.on=on[i]?1:0})
 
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
 tint.lerp(skyTone,blend)
 for(let {m,i} of screens){
 let state=!cut[i]
 m.material.emissive.set(0x619079).multiplyScalar(.05*energy[i].y)
 }
 for(let [i,c] of curtains.entries()){
 let delta=c.to-c.f
 c.f+=Math.sign(delta)*Math.min(Math.abs(delta),dt*.76)
 let f=c.f*c.f*(3-2*c.f)
 if(c.backing)c.backing.visible=f>=.997
 c.folds.forEach(({m,a,j,ring})=>{
 m.position.z=-.18+a*(2.12-j*(.029+f*.1095))
 m.position.x=3.607+.055*Math.cos(j*3.14)+Math.sin(4*t+j*.48)*.062*Math.sin(Math.PI*c.f)
 m.scale.z=.054+.066*f
 m.rotation.x=.022*a*Math.sin(Math.PI*c.f)*Math.sin(5*t+j*.23)
 ring.position.z=m.position.z
 })
 const dimmer=energy[i]
 dimmer.y+=((c.on?1:0)-dimmer.y)*(1-Math.exp(-dt*9))
 // Woven curtains transmit diffuse daylight even at full draw.
 const transmission=i===4?.20:.145
 dimmer.x=c.view?(1-(1-transmission)*f)*daylight/2.52:0
 c.bulb.material.emissive.set(0xffe8b6).multiplyScalar(dimmer.y*1.55)
 if(c.view)c.view.material.color.lerp(windowTone,blend)
 }
 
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
function china(g,x,z){
 let q=group(g,x,0,z)
 D.finish(D.lathe(q,0xf2efe2,0,0,0,[[0,.012],[.072,.012],[.073,0],[.088,0],[.089,.024],[.122,.045],[.156,.087],[.172,.134],[.17,.142],[.163,.141],[.143,.089],[.115,.057],[.07,.035],[0,.035]]),.17)
 for(let y of [.117,.131])D.band(q,0x284968,0,y,0,y===.117?.167:.17,.003)
 shadow(q,0,0,.537,.521,.001)
}
function canopy(g){
 let geo=new T.PlaneGeometry(1,1,96,18),v=geo.attributes.position
 function point(a,r){
  let f=.031*(1-Math.cos(a*8))*r*r
  return [r*(.94-f)*Math.sin(a),1.438-.365*r*r+f,r*(.94-f)*Math.cos(a)]
 }
 for(let k=0;k<v.count;k++)v.setXYZ(k,...point((.5+v.getX(k))*Math.PI*2,v.getY(k)+.501))
 geo.computeVertexNormals()
 let canopy=mesh(g,geo,0x293e43,0,0,0,1,1,1);canopy.material.side=T.DoubleSide
 for(let j=0;j<8;j++){
 let a=j*Math.PI/4
 cord(g,0x181e23,Array.from({length:9},(_,i)=>point(a,i/8)),.008)
 cord(g,0x989284,Array.from({length:9},(_,i)=>point(a+i*Math.PI/32,1)),.006)
 }
 cy(g,0x4b514e,0,.807,0,.013,1.34)
 cord(g,dark,[[0,.32,0],[0,.094,0],[.07,.035,0],[.134,.114,0]],.026)
 cy(g,black,0,1.464,0,.021,.09)
}
function item(g,id){
 if(id===55){
 item(group(g),-2)
 cord(g,0xc23627,[[-.22,.103,0],[-.43,.031,-.11],[-.62,.03,-.04],[-.55,.032,.104],[-.27,.106,.011]],.024)
 }else if(id===56){
 let coat=group(g);coat.rotation.x=-Math.PI/2;coat.scale.setScalar(.93);item(coat,37)
 for(let j=0;j<3;j++)b(coat,j%2?gold:cream,-.306,.342+j*.03,.086,.15,.012,.014).rotation.z=-.39
 }else if(id===22){
 for(let a of [-1,1])D.shoe(g,a*.129,.216,-.154,.876).rotation.y=a*.103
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
 else if(id===34){
 for(let a of [-1,1])for(let j of [-1,1]){
 china(g,a*.59,j*.346)
 for(let k of [0,.039])cy(g,dark,a*.59+.221+k,.012,j*.346,.009,.391,.58).rotation.x=1.57}
 D.lathe(g,ivory,0,0,0,[[0,.004],[.232,.004],[.308,.044],[.305,.049],[.221,.018],[0,.018]])
 D.band(g,0x385265,0,.048,0,.301)
 }
 else if(id===32)canopy(g)
 else if(id===5){prop(g,'multi_cleaner_bottle',0,0,0,.316,.589,.284)}
 else if([20,27,31].includes(id)){cy(g,id===27?cream:0x2fada5,0,.31,0,.19,.61,.79);cy(g,cream,0,.66,0,.093,.14)}
 else if([30,36,45,25,22,38].includes(id)){b(g,oak,0,.28,0,.74,.55,.34);b(g,dark,0,.58,0,.25,.07,.09);for(let a of [-1,1])b(g,dark,a*.22,.28,0,.064,.58,.36)}
 else if(id===23||id===7||id===54){chair(g,0,0);if(id!==54){let upper=chair(g,0,.016);upper.rotation.z=Math.PI;upper.position.y=1.632}}
 else if(id===49){cy(g,0xd89241,0,.26,0,.29,.08).rotation.x=1.57;for(let j=0;j<7;j++)o(g,dark,.19*Math.sin(j*4),.26+.18*Math.cos(j*4),.05,.03)}
 else if(id===4){
 let sheet=new T.Shape()
 for(let i=0;i<=120;i++){let t=i*.05236,r=1+.069*Math.sin(8*t)+.083*Math.cos(7*t);let x=.42+.724*Math.cos(t)*r,z=.558+.844*Math.sin(t)*r
 if(i)sheet.lineTo(x,-z);else sheet.moveTo(x,-z)}
 let puddle=mesh(g,new T.ShapeGeometry(sheet),0x719997,0,-.02,0,1,1,1)
 puddle.rotation.x=-1.571
 puddle.material=new T.MeshStandardMaterial({color:0x719498,metalness:.23,roughness:.063,transparent:true,opacity:.63,depthWrite:false})
 for(let j=0;j<13;j++)D.finish(o(g,0x7e9394,.57+.618*Math.cos(3*j),-.018,.633+.862*Math.sin(3*j),.044,.007,.024),.05,.24)
 for(let k=0;k<3;k++){
 let edge=D.band(g,0xc4d2ce,.51,-.015,.201,.099+.061*k,.003);edge.scale.y=.51}
 }
 else if(id===50){for(let j=0;j<6;j++){
 let step=group(g,j%2?.114:-.114,-.069,j*.267);step.rotation.y=(j%2?.1:-.1)
 o(step,0xecebe2,0,.001,-.084,.047,.004,.053);o(step,0xecebe2,0,0,.049,.062,.005,.074)
 for(let k=0;k<5;k++)o(step,0xf6efe4,(k-2)*.022*(j%2?1:-1),0,.126-.005*k,.013,.004,.017)
 }}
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
 for(let a of [-1,1]){
 let boot=group(g,a*.113,0,-.172);boot.rotation.x=1.57;boot.rotation.y=a*.217;boot.scale.y=.311;D.shoe(boot,0,0,0,.791,0x75472e)
 }
 }
 else if(id===2){
  let smoke=tex(c=>{let gr=c.createRadialGradient(256,256,2,256,256,250);gr.addColorStop(0,'#252623db');gr.addColorStop(.42,'#2d312f9c');gr.addColorStop(1,'#44444200');c.fillStyle=gr;c.fillRect(0,0,512,512)})
  for(let i=0;i<13;i++){let puff=new T.Sprite(new T.SpriteMaterial({map:smoke,transparent:true,depthWrite:false}));g.add(puff)}
  let hit=b(g,0x333434,.01,.27,.186,.48,.52,.291)
  hit.material=new T.MeshBasicMaterial({colorWrite:false,depthWrite:false});hit.name='plume'
 }
 else if([3,28].includes(id)){for(let i=0;i<9;i++)o(g,id===1?0x65dfff:id===3?0x473e42:0xe5ded2,Math.sin(i*5)*.23,i*.14,Math.cos(i)*.18,.1+i*.019)}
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
frame(endPhoto,0,.28,0,.51,.51,moment(3))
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
function portrait(g){frame(g,0,.43,0,1.1,.864,moment(g.userData.photoId===4?4:8,1.1/.864))}
function desktopPhoto(g){
 let f=group(g);f.rotation.x=-.22
 frame(f,0,.412,0,.824,.824,moment(7))
 b(g,dark,0,.2,-.221,.249,.499,.038).rotation.x=.621
}
function extra(g){chair(g,0,0)}
function cases(g){prop(g,'vintage_suitcase',0,0,0,1.52,.625,.294)}
function triple(g){for(let i=-1;i<=1;i++){let q=group(g,i*.516);q.scale.setScalar(.64);item(q,39)}}
function plates(g){for(let a of [-1,1])china(g,.242*a,0)}
function biscuits(g){cy(g,cream,0,.023,0,.318,.046);for(let j=0;j<4;j++){let q=group(g,.127*Math.sin(1.57*j),.075,.127*Math.cos(1.57*j));cy(q,0xc47634,0,0,0,.115,.059);for(let k=0;k<5;k++)o(q,dark,.066*Math.sin(k*1.26),.032,.066*Math.cos(k*1.26),.011)}}
function vase(g){prop(g,'potted_plant_01',0,0,0,0,1.049)}
function clocks(g){for(let a=-2;a<=2;a++){let q=group(g,a*.41);q.scale.setScalar(.55);item(q,39)}}
function chip(g){textile(soft(g,0xbc6641,0,.154,0,.93,.29,.463,.13))}
function blanket(g){textile(soft(g,0xc98045,0,.47,0,1.61,.969,.792,.124));for(let j of [.124,.19])b(g,cream,0,j,.414,1.449,.026,.009)}
function tray(g){b(g,oak,0,.06,0,.758,.081,1.426);biscuits(group(g,0,.107,0))}
function mugset(g){for(let j=0;j<4;j++)D.cup(g,j*.254,0,0,.91,j%2?0x7c917d:cream,false).rotation.y=.99}
function pair(g){item(g,55);g.scale.multiplyScalar(.908)}

function suit(g){prop(g,'oneCase',0,0,0,.781,.634,.296)}
const placements=[
 [[-1.617,0,.16,32,.825],[-2.85,0,-.84,cases,.9],[.3,.545,-.172,6,.52],[-1.67,1.36,-2.892,portrait,.72],[-2.91,.052,-2.789,38,1.317],[.061,.794,-1.59,pile,.684],[1.81,0,1.17,extra,1.12,-.78],[-2.43,1.04,-2.826,keys,1.1]],
 [[2.944,1.148,-1.67,22],[.396,.872,.046,34],[-.91,1.54,-2.426,2,.894],[-2.767,1.302,-2.084,1,.788],[.937,.881,.159,29,1.14],[1.147,1.088,-2.257,triple,.918],[-.32,.872,.09,5],[2.56,0,.387,7]],
 [[-1.941,1.043,-2.797,35,1.218],[.051,.037,-1.858,33,1.4],[.686,1.003,-2.346,mugset,1.059],[-2.72,0,-2.295,cases,.892],[2.952,0,-1.851,32,.755],[-2.235,0,.203,extra,1.12,2.72],[.189,1.489,-2.718,portrait,1.216],[6.491,.67,.434,chip]],
 [[.422,.962,-.443,clocks],[-2.377,.611,-1.804,cloth,1.362],[.263,1.024,-.786,coat,1.46],[-2.187,0,.237,7],[.244,.957,-.623,pile,1.199],[-.732,1.602,-2.826,keys,1.445],[1.372,0,1.168,suit,.875,-.42],[1.862,1.448,-2.791,35]],
 [[-2.61,.664,-1.501,51],[1.193,.069,-.943,4],[-.89,.705,-1.746,27],[-2.653,1.736,-2.204,39,.652],[1.722,.905,-1.772,tray],[1.061,1.736,-2.707,cloth,.764],[-.242,.076,.452,50],[1.758,0,.886,extra,1.053,.3]],
 [[.827,.9,-1.21,pair],[1.76,0,-.119,suit,.854],[.707,.896,-1.296,39,.85],[.803,.9,-1.324,plates],[-.036,.954,-1.19,33],[.65,.891,-1.416,desktopPhoto,.758,-.124],[.882,.902,-1.33,coat],[1.96,0,-.922,vase]],
 [[-1.105,.901,-1.352,coat],[-1.151,.902,-1.287,39,.91],[-1.032,.901,-1.256,pair],[-1.651,0,-.17,7],[.096,.895,-1.361,blanket],[-1.137,.914,-1.212,biscuits],[-1.446,0,.147,pile,.734],[-1.184,1.492,-1.556,35,1.264]]
]
placements.forEach((arr,z)=>arr.forEach(([x,y,d,obj,s,a],j)=>sceneObject(1+z*8+j,z,x,y,d,obj,s,a)))
let active=[]
export function setDay(list){fridgeOpen(list.includes(9));active=list;for(let [id,g] of differences){if(changes.has(id))changes.get(id)[1](list.includes(id));else g.visible=list.includes(id)}}
export function tickObjects(t){
 for(let id of active){
 let g=differences.get(id)
 if(id===12)g.children.forEach((m,j)=>{if(m.name==="shutter")return;if(m.isLight){m.intensity=1.15+.7*Math.sin(t*11);return}
 let a=j*2.4,u=(t*1.8+j*.21)%1;m.position.set(-.06+Math.sin(a)*u*.45,.11+Math.cos(a)*u*.29,.09+u*.31);m.rotation.z=-a;m.scale.y=.13*(1-u)+.03})
 if(id===33)g.rotation.z=t*1.34
 if(id===11)g.children.forEach((m,i)=>{if(!m.isSprite)return
 let f=(t*.58+i/13)%1
 m.position.set(.04+Math.sin(7*f+t)*f*.216,.056+f*.84,.028+Math.sin(f*3)*.286)
 m.scale.setScalar(.261+.607*f);m.material.opacity=.79*(1-f*f)})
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
 ray.camera=cam;let hit=ray.intersectObjects(candidates,true).find(h=>visible(h.object)&&!h.object.material.transparent)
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
 stands.forEach((p,i)=>{p.clear();p.scale.setScalar(1);if(n===0&&i!==answer)frame(p,0,.35,0,.83,.65,moment((i<answer?i:i-1)===0?0:7,.83/.65));else item(p,id);p.rotation.y=-.19*(i-1)
 if(i===answer){if(n===0)frame(p,.38,.18,.15,.27,.32,son);if(n===1)cord(p,0xd53f26,[[-.228,.07,0],[-.416,.154,.302],[-.29,.212,.395],[-.207,.047,.048]],.032);if(n===2){b(p,gold,-.404,.23,.12,.161,.16,.025);for(let k=0;k<3;k++)b(p,dark,-.404,.189+k*.039,.137,.147,.009,.013)}if(n===3)b(p,rust,.22,.18,.36,.22,.16,.012);if(n===4)item(group(p,.19,.49,.06),35)}
 else{if(n===5)p.children.slice((i<answer?i:i-1)===0?4:8).forEach(m=>m.visible=false);if(n===4)p.children.slice(i<answer?i+1:i).forEach(m=>m.visible=false);if(n===1)p.scale.setScalar(.75+i*.22);if(n===0||n===2||n===3)p.scale.setScalar(.81+i*.15)}
 })
 cam.position.set(0,1.78,Math.max(5,7.91/cam.aspect));cam.lookAt(0,1.27,0);cam.fov=47;cam.updateProjectionMatrix()
}
const renderFeed=compose(gl,scene,cam)
loaded.then(()=>wireMaterials(scene))
export function draw(memory=false){if(memory||overhead)gl.render(memory?hall:scene,overhead&&!memory?mapCam:cam);else renderFeed()}
