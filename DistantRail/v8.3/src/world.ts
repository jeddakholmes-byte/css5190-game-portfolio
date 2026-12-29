import {interior} from './interior'
import {craft} from './craft'
import {evidence} from './evidence'
import {roomMask} from './visibility'
import {workshop} from './detail'
import {bake,energy,tint,wireMaterials,compose} from './light'
import {loaded} from './models'
import {prop} from './models'
import {RoomEnvironment} from 'studio'
import {Reflector} from 'mirror'
import {motor,nodes,links} from './motion'
import {RoundedBoxGeometry} from 'rounded'
import * as T from 'three'
export const scene=new T.Scene(),cam=new T.PerspectiveCamera(54,1,.035,62),gl=new T.WebGLRenderer({antialias:false})
document.body.prepend(gl.domElement)
export let economical=false
export function toggleDetail(){economical=!economical;resize()}
const resize=()=>{cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix();gl.setPixelRatio(Math.min(economical?Math.min(devicePixelRatio,1):Math.max(1,devicePixelRatio),Math.sqrt((economical?1320000:4320000)/(innerWidth*innerHeight))));gl.setSize(innerWidth,innerHeight)}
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
 if(!rounds.has(key))rounds.set(key,new RoundedBoxGeometry(w,h,d,Math.min(w,h,d)<.053?1:2,r))
 return mesh(p,rounds.get(key),c,x,y,z,1,1,1)
}
const shade=tex(c=>{let v=c.createRadialGradient(256,256,0,256,256,256);v.addColorStop(0,'#23132699');v.addColorStop(.6,'#24121944');v.addColorStop(1,'#22182500');c.fillStyle=v;c.fillRect(0,0,512,512)})
const plane=new T.PlaneGeometry(),shadowMat=new T.MeshBasicMaterial({color:0x000000,map:shade,transparent:true,depthWrite:false})
function shadow(p,x,z,w,d,y=.045){let m=new T.Mesh(plane,shadowMat);m.rotation.x=-Math.PI/2;m.scale.set(w,d,1);m.position.set(x,y,z);p.add(m)}
const grain=tex(c=>{c.fillStyle='#fbe7d8';c.fillRect(0,0,512,512)
 for(let j=0;j<560;j++){c.strokeStyle=j%2?'#70391f19':'#ffffff4a';c.lineWidth=1+Math.random()*3;c.beginPath();let y=Math.random()*512;for(let x=0;x<=512;x+=8)c.lineTo(x,y+Math.sin(x*.024+j)*4+Math.sin(x*.05)*2);c.stroke()}})
const weave=tex(c=>{c.fillStyle='#fcf4ee';c.fillRect(0,0,512,512);for(let j=0;j<512;j+=3){c.fillStyle='#56352220';c.fillRect(j,0,1,512);c.fillRect(0,j,512,1)}})
// Wait for all image sources before setting up the first camera pass.
const textures=new Map(),images=[]
function loadImage(key,ready){
 if(!textures.has(key)){
  const m=new T.TextureLoader()
  let tex
  images.push(new Promise((ok,fail)=>{
   tex=m.load(window.__fabric[key],t=>{ready?.(t);ok(t)},undefined,fail)
  }))
  textures.set(key,tex)
 }
 return textures.get(key)
}
const newFrames=[]
const moments=loadImage('moments',tex=>{for(let m of newFrames){m.image=tex.image;m.needsUpdate=true}})
moments.colorSpace=T.SRGBColorSpace
function moment(j,ratio=1){
 const m=moments.clone(),w=.326*Math.min(1,ratio),h=.326/Math.max(1,ratio)
 m.repeat.set(w,h);m.offset.set((j%3+.5)/3-w/2,(2.5-Math.floor(j/3))/3-h/2)
 m.anisotropy=8;newFrames.push(m);m.needsUpdate=true;return m
}
const albumFrames=[];const atlas=loadImage('family',tex=>{for(let m of albumFrames){m.image=tex.image;m.needsUpdate=true}});atlas.colorSpace=T.SRGBColorSpace
const art=loadImage('venice_sunset')
art.anisotropy=8;art.colorSpace=T.SRGBColorSpace;art.repeat.set(.31,.393);art.offset.set(.413,.304)
function frame(p,x,y,z,w,h,t=art){soft(p,dark,x,y,z,w,h,.07,.009);b(p,cream,x,y,z+.04,w-.055,h-.055,.02);flat(p,t,x,y,z+.055,w*.84,h*.84,.015)}
// Heights refer to the supporting face, including the raised loggia deck.
// The saucer, drainage ridge, planter and contact patch share a single origin.
function planter(p,x,base,z,h,angle=0){
 const q=group(p,x,base,z),r=.173*h;q.name="planter"
 const dish=group(q);dish.scale.setScalar(r)
 D.finish(D.lathe(dish,0x794934,0,0,0,[[0,0],[.89,0],[1.04,.12],[1.06,.18],[1,.187],[.93,.092],[0,.092]],40),.57)
 D.band(dish,0x9f6952,0,.164,0,1.03,.021)
 prop(q,'potted_plant_01',0,r*.089,0,0,h,0,angle)
 shadow(q,0,0,3*r,3*r,.0018)
 return q
}
function vaseAt(p,x,base,z,h){
 const q=group(p,x,base,z);q.name="vase"
 prop(q,'ceramic_vase_01',0,0,0,0,h)
 shadow(q,0,0,h*.78,h*.78,.0015)
 return q
}
function legs(p,x,z,w,d,h,c=dark){for(let a of [-1,1])for(let j of [-1,1])b(p,c,x+a*w*.43,h/2,z+j*d*.4,.07,h,.07)}
function table(p,x,z,w,d,h,c=oak){legs(p,x,z,w,d,h);soft(p,c,x,h,z,w,.09,d,.036);shadow(p,x,z,w*1.5,d*1.6,.003)}
function chair(p,x,z,a=0){
 const g=group(p,x,0,z);g.rotation.y=a
 prop(g,'painted_wooden_chair_01',0,0,0,.584,1.127,.581)
 shadow(g,0,0,.846,.832,.003)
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
 [-.091,-2.779,.367,.073,'生抽','酿造酱油',0x38271c,0xba3525,'#562015','#ebd99f'],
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
const screens=[],roof=[],track=group(scene)
// Straight sections share closed cylinders. Joint collars cover the inside
// corners seen from below in the bathroom mirror. One hanger per junction.
function buildRails(){
 const spans=links.map(([a,b])=>new T.LineCurve3(nodes[a],nodes[b]))
 const mounts=[...nodes,...spans.map(line=>line.getPoint(.5))]
 const axis=new V(0,1,0),piece=new T.Object3D()
 function batch(geometry,color,list,pose){
  const material=new T.MeshStandardMaterial({color,metalness:.34,roughness:.44})
  const parts=new T.InstancedMesh(geometry,material,list.length)
  list.forEach((item,i)=>{
   piece.quaternion.identity();piece.scale.setScalar(1)
   pose(item);piece.updateMatrix();parts.setMatrixAt(i,piece.matrix)
  })
  parts.computeBoundingSphere();track.add(parts)
 }
 for(const [radius,y,color] of [[.06,3.28,0x454944],[.034,3.217,0xb5a287]]){
  batch(new T.CylinderGeometry(radius,radius,1,20),color,spans,line=>{
   piece.position.copy(line.getPoint(.5));piece.position.y=y
   piece.quaternion.setFromUnitVectors(axis,line.getTangent(0))
   piece.scale.y=line.getLength()
  })
  batch(new T.SphereGeometry(radius*1.035,18,12),color,nodes,v=>piece.position.set(v.x,y,v.z))
 }
 batch(new T.CylinderGeometry(.034,.034,.28,16),dark,mounts,v=>piece.position.set(v.x,3.44,v.z))
}
buildRails()
const D=workshop({group,mesh,b,cy,o,cord,ring,soft,tex,materialTex,textile,shadow})
const ivory=0xe5ded0,device=group(scene),swivel=group(device),pivot=group(swivel)
const barrel=group(pivot),iris=group(barrel)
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
  metal(cy(z<-.2?barrel:pivot,c,0,0,z,r,h,1,64)).rotation.x=1.571
 }
 for(let i=0;i<40;i++){let a=i*Math.PI/20;b(pivot,0x34383a,Math.sin(a)*.105,Math.cos(a)*.105,-.19,.005,.006,.023).rotation.z=-a}
 metal(cy(barrel,anodised,0,0,-.166,.086,.084,1,48)).rotation.x=1.571
 for(let j=0;j<4;j++)metal(ring(barrel,j===0?0x9e865d:0x515554,0,0,-.205+j*.009,.086,.0019))
 for(let r of [.061,.053,.043,.027])ring(barrel,0x354049,0,0,-.246,r,.0012)
 let lens=o(barrel,0x0d1822,0,0,-.246,.061,.061,.014)
 lens.material=new T.MeshPhysicalMaterial({color:0x071421,clearcoat:1,roughness:.073,metalness:.32,envMapIntensity:1.3})
 D.finish(cy(iris,0x03090e,0,0,-.26,.031,.002,1,48),.135,.31).rotation.x=1.571
 ring(iris,0x405767,0,0,-.261,.032,.0013)
 o(iris,0x91b4bb,.024,.028,-.262,.011,.004,.001).rotation.z=-.52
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
 const travel=T.MathUtils.clamp(Math.log(67/cam.fov)/2.06,0,1)
 barrel.position.z=-.064*travel
 iris.scale.set(1.14-.42*travel,1.14-.42*travel,1)
 iris.rotation.z=-.47*travel
 led.material.color.set(Math.sin(t*3)>-.8?0x56ffca:0x247361)
 if(overhead){let h=Math.max(10.8,15.3/cam.aspect);mapCam.left=-h*cam.aspect;mapCam.right=h*cam.aspect;mapCam.top=h;mapCam.bottom=-h;mapCam.updateProjectionMatrix()}
}
const surface=new Map()
function materialTex(n,s=1,t=1){
 const key=n+s+','+t
 if(surface.has(key))return surface.get(key)
 const m=loadImage(n).clone()
 m.colorSpace=/_(nor_gl|rough)_1k$/.test(n)?T.NoColorSpace:T.SRGBColorSpace
 m.wrapS=m.wrapT=T.RepeatWrapping;m.repeat.set(s,t);m.anisotropy=m.colorSpace?12:4
 m.userData.surface=n;surface.set(key,m);return m
}
// Independent linear-space maps give wood, stone and fabric different responses
// to the window and ceiling lights. Match the repeat of each diffuse texture.
function finishSurfaces(){
 const seen=new Set()
 scene.traverse(o=>{
  const m=o.material,n=m?.map?.userData.surface
  if(!n||!m.isMeshStandardMaterial||seen.has(m))return
  seen.add(m)
  const {x,y}=m.map.repeat,normal=n+'_nor_gl_1k',rough=n+'_rough_1k'
  if(window.__fabric[normal]){
   m.normalMap=materialTex(normal,x,y)
   m.normalScale.setScalar(n==='marble_01'?.38:n==='wool_boucle'?.68:.55)
   m.bumpMap=null
  }
  if(window.__fabric[rough]){
   m.roughnessMap=materialTex(rough,x,y)
   m.roughness=n==='marble_01'?.75:1
  }
 })
}
function flooring(p,w,d,z,stone=false){
 const pl=b(p,0xffffff,0,-.047,z,w,.092,d)
 let map=materialTex(stone?'marble_01':'wood_floor_worn',w/4,d/4)
 pl.material=new T.MeshStandardMaterial({map,roughness:stone?.31:.52,bumpMap:map,bumpScale:.016,color:stone?0xe1e5e2:0xfff9f0})
 pl.castShadow=false
}
device.traverse(m=>m.layers.set(1))
const allGlass=[],contents=[],rockers=[]
function showContents(mask){for(let i=0;i<contents.length;i++)contents[i].visible=!!(mask&(1<<i))}
let mainMask=127
const normal=new V(),offset=new V(),eye=new V(),bounds=new T.Box3(),frustum=new T.Frustum(),clip=new T.Matrix4()
const cones=Array.from({length:7},()=>[])
function throughDoor(m){
 const list=cones[m.owner],{center,extent,water}=m.opening
 const x=center.x-cam.position.x,z=center.z-cam.position.z,d=Math.hypot(x,z)
 if(water||d<=extent)return true
 const angle=Math.atan2(x,z),radius=Math.asin(extent/d)+.03
 for(let i=0;i<list.length;i+=2){
  const a=angle-list[i]
  if(Math.abs(Math.atan2(Math.sin(a),Math.cos(a)))<=list[i+1]+radius)return true
 }
 return false
}
function prepareView(){
 cam.updateMatrixWorld()
 for(const list of cones)list.length=0
 mainMask=roomMask(cam,-1,null,cones);showContents(mainMask)
 frustum.setFromProjectionMatrix(clip.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse))
 for(let m of allGlass){
  m.visible=false
  if(!(mainMask&(1<<m.owner))||m.owner===3&&active.includes(26))continue
  m.updateWorldMatrix(true,false)
  bounds.copy(m.geometry.boundingBox).applyMatrix4(m.matrixWorld)
  if(!frustum.intersectsBox(bounds))continue
  bounds.getCenter(m.opening.center)
  if(!throughDoor(m))continue
  normal.set(0,0,1).transformDirection(m.matrixWorld)
  let distance=offset.subVectors(cam.position,m.opening.center).dot(normal)
  if(distance<=.001)continue
  m.visible=true
  eye.copy(cam.position).addScaledVector(normal,-2*distance)
  m.mask=roomMask({position:eye},m.owner,m.opening)
 }
}
let waterUniform={value:0},bathWater,bowlWater
function glass(p,x,y,z,width,height,water=false){
 let m=new Reflector(new T.PlaneGeometry(width,height),{textureWidth:water===2?208:water?640:width>1.8?512:1536,textureHeight:water===2?256:water?384:width>1.8?288:960,clipBias:.0006,color:0xb9babc,multisample:0})
 m.position.set(x,y,z);p.add(m)
 const run=m.onBeforeRender
 m.owner=rooms.length-1
 m.geometry.computeBoundingBox()
 m.opening={center:new V(),extent:width*.505,water}
 gl.initRenderTarget(m.getRenderTarget())
 m.getReflectionCamera(cam).layers.enable(1)
 m.onBeforeRender=function(renderer,scene,viewer,...args){
  if(viewer!==cam||overhead)return
  const others=allGlass.filter(g=>g!==m&&g.visible)
  for(let g of others)g.visible=false
  showContents(m.mask)
  try{run.call(this,renderer,scene,viewer,...args)}
  finally{showContents(mainMask);for(let g of others)g.visible=true}
 }
 allGlass.push(m)
 if(water){
 m.rotation.x=-Math.PI/2
 let mat=m.material;mat.transparent=true;mat.depthWrite=false;mat.side=T.FrontSide
 mat.uniforms.uTime=waterUniform
 mat.vertexShader='varying vec2 flow;\n'+mat.vertexShader.replace('vUv = textureMatrix','flow=uv;vUv = textureMatrix')
 mat.uniforms.bathLux={get value(){return energy[4].x+energy[4].y}};mat.fragmentShader='uniform float bathLux;uniform float uTime; varying vec2 flow;\n'+mat.fragmentShader.replace('vec4 base = texture2DProj( tDiffuse, vUv );',`
 vec2 st=(flow-.5)*2.;
 float d=${water===2?'length(st)':'pow(pow(abs(st.x),4.)+pow(abs(st.y),4.),.25)'};
 if(d>1.) discard;
 float time=uTime*.6;
 vec2 p=flow*${water===2?'vec2(3.,4.)':'vec2(17.,9.)'};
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
 bathWater=glass(bath,0,.689,0,2.403,1.056,true)
 const chrome=new T.MeshPhysicalMaterial({color:0xbfc9ca,metalness:.643,roughness:.18,clearcoat:1})
 for(let a of [-1,1]){
 let x=-.38+a*.176
 cy(bath,0x77827d,x,.901,-.616,.068,.083).material=chrome
 b(bath,0x77827d,x,.967,-.616,.163,.032,.044).material=chrome
 o(bath,a>0?0x397792:rust,x,.988,-.616,.018,.006,.018)
 }
 cord(bath,0x77827d,[[-.38,.849,-.62],[-.38,1.185,-.61],[-.38,1.236,-.396],[-.38,1.141,-.289]],.042).material=chrome
 cy(bath,black,-.38,1.11,-.289,.048,.036)
 // Wall-mounted rail, clear of both the taps and the bottles.
 for(const x of [1.93,2.85]){
  const mount=cy(p,0x959f99,x,1.48,-2.932,.09,.094,1,32)
  mount.rotation.x=Math.PI/2;mount.material=chrome
 }
 cord(p,0xe2dfd3,[[1.93,1.48,-2.92],[1.93,1.48,-2.8],[1.99,1.48,-2.743],[2.79,1.48,-2.743],[2.85,1.48,-2.8],[2.85,1.48,-2.92]],.036)
}
function ring(p,c,x,y,z,r,t=.012){
 if(!mats.has(c))mats.set(c,new T.MeshStandardMaterial({color:c}))
 return mesh(p,new T.TorusGeometry(r,t,10,r>.25?80:32),c,x,y,z,1,1,1)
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
 for(let [r,d,h] of [[.042,.054,.011],[.017,.076,.035],[.033,.097,.017],[.028,.109,.008]])
 D.finish(cy(p,0x98774d,x,y,z+d,r,h,1,24),.325,.67).rotation.x=1.57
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
 ['家里的相机','出门前告诉小远。','在家想关就关。','小远上班也能看。'],
 ['钥匙','小远上学那年，','在门口等到天黑。','给他系条红绳吧。'],
 ['四点半','接小远，带把伞。','校门口那棵榕树，','他喜欢在树下等。'],
 ['又破了','老陈的右袖口，','三回都磨在一处。','他爱用右手抱儿子。'],
 ['烧汤','小远不吃葱。','阿宁喜欢胡椒。','老陈那碗少放盐。'],
 ['写大一点','关火，关窗，锁门。','写下来就不怕忘。','今天我自己记住了。'],
 ['停一会儿','我想安静做条裤子。','我把相机关了。','等做完再开。'],
 ['等他','今天小远说要回来。','汤在小锅里。','给他留一盏灯。']
]
const memoText=[
 ['给儿子','把家里的照片','也发我一份。'],
 ['小远','钥匙放在','书包侧袋里。'],
 ['备忘','四点半放学，','出门带伞。'],
 ['工服','右边袖口','再补两针。'],
 ['今晚','四双筷子，','四个碗。'],
 ['出门前','灯关了吗？','再看一遍。'],
 ['找照片','相册第二页，','蓝衬衫那张。'],
 ['等你回家','今天不加班。','这次说好了。']
]
const stitch=[
 ['蓝布','校服两套','小远和阿宁'],['红棉线','给钥匙打结','多绕两圈'],['量衣长','小远又长高了','袖子放两寸'],['右手边','袖口磨破了','用藏蓝线'],['桌布','沿白线裁开','留两指宽'],['针线盒','针放上层','线放下层'],['白衬衫','领口的扣子','换成白色'],['围巾','最后两行','留给小远织']
]
const recipes=[
 ['今天的菜','番茄炒蛋','小远不吃葱'],['煲汤','玉米两根','排骨一斤'],['下午茶','热牛奶','两片饼干'],['清蒸鱼','少放盐','多放姜'],['一桌四人','再加个菜','阿宁爱吃藕'],['小纸条','关火以后','再去接电话'],['出门买菜','米和鸡蛋','红糖一包'],['晚饭','小远回来','一起吃']
]
function dailyPaper(type,offset=0){
 const t=tex(()=>{});t.image.width=t.image.height=1024;t.anisotropy=8
 pages.push({t,type,offset});return t
}
const F=craft({D,group,mesh,b,o,soft,cy,ring,cord,shadow,tex,textile,linen,grain,weave,materialTex})
const H=interior({D,group,mesh,b,o,soft,cy,ring,cord,shadow,tex,textile,grain,weave})
const E=evidence({D,group,mesh,b,o,soft,cy,ring,cord,shadow,tex,textile,linen,grain,weave,prop})
const letter=dailyPaper('kitchen'),calendar=dailyPaper('date'),deskPage=dailyPaper('desk')
export function updateDay(d){
 // Time, light and housekeeping change daily. They never count as photographic targets.
 for(let {t,type,offset} of pages){
 let idx=(d-offset+8)%8,c=t.image.getContext('2d')
 const ratio=type==='desk'?.493/.593:type==='date'?.949/1.069:type==='kitchen'?.609/.94:.466/.494
 c.setTransform(1,0,0,ratio,0,0)
 c.fillStyle=type==='date'?'#f9efd7':type==='sew'?'#f3d8aa':'#fff4d9'
 c.fillRect(0,0,1024,1024/ratio);c.translate(0,(1/ratio-1)*512)

 let lines=offset>d?(type==='memo'?[[],['电费','票据放抽屉','下周一去交'],['买菜','小远不吃葱','买点茄子'],['借书','陈姨借了两本','月底来还']][offset]:[['',''],['备料','线头收到盒里','剪子挂回去'],['菜市场','买半斤莲藕','姜还有半块'],['电话','陈姨来换拉链','留黑色的']][offset]):(type==='desk'?journal:type==='kitchen'?recipes:type==='sew'?stitch:memoText)[idx]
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
const readingRay=new T.Raycaster(),readable=[]
export function handwriting(){
 readingRay.far=Infinity
 readingRay.setFromCamera({x:0,y:0},cam)
 const paper=readingRay.intersectObjects(readable,false).find(hit=>visible(hit.object))
 if(!paper)return ''
 readingRay.far=paper.distance+.002
 for(let h of readingRay.intersectObjects(rooms.filter((_,i)=>mainMask&(1<<i)),true)){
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
 let m=mesh(parent,geo,c,0,0,0,1,1,1);m.material=new T.MeshStandardMaterial({color:c,side:T.DoubleSide,map:materialTex("wool_boucle",3,2),roughness:.91,bumpMap:weave,bumpScale:.013})
 }
 drape(g,[[0,.09,.077,0],[.038,.128,.091,0],[.087,.243,.105,0],[.16,.258,.121,0],[.28,.223,.135,.004],[.457,.214,.129,.012],[.568,.21,.126,.015],[.792,.244,.143,.024],[1.041,.268,.169,.006],[1.161,.289,.183,.003],[1.174,.282,.175,.004],[1.162,.253,.158,.004]],0x675145,.013)
 for(let a of [-1,1]){
 let sleeve=group(g,a*.218,-.101,.012);sleeve.rotation.z=a*.092
 drape(sleeve,[[0,.024,.03,0],[.058,.08,.093,0],[.193,.093,.099,a*.009],[.344,.078,.089,a*.013],[.377,.086,.094,a*.011],[.403,.069,.087,a*.012],[.541,.076,.08,.001],[.702,.073,.079,-a*.018],[.73,.068,.071,-a*.019],[.73,.029,.037,-a*.018]],0x624a3e,.008)
 let lapel=group(g,0,0,.137),shape=new T.Shape()
 shape.moveTo(.056,0);shape.lineTo(.173,-.089);shape.lineTo(.118,-.139);shape.lineTo(.19,-.164);shape.lineTo(.012,-.433);shape.lineTo(.069,-.159);shape.closePath()
 let piece=mesh(lapel,new T.ExtrudeGeometry(shape,{depth:.006,bevelSize:.005,bevelThickness:.004,bevelSegments:2}),0x806353,0,0,0,a,1,1)
 textile(piece,materialTex('wool_boucle',1.8,1.8))
 cord(g,0x493930,[[a*.111,-.591,.128],[a*.176,-.668,.101],[a*.205,-.722,.077]],.013)
 cord(g,0x866552,[[a*.088,-.019,.052],[a*.147,-.052,.016],[a*.234,-.093,.019]],.006)
 }
 cord(g,0x49352a,[[.01,-.389,.135],[.02,-.65,.136],[.014,-.944,.169],[.023,-1.162,.19]],.006)
 for(let j=0;j<5;j++)cy(g,0x332520,.048,-.425-j*.137,.154+.009*j,.018,.012,1,24).rotation.x=1.57
 cord(g,gold,[[0,-.01,0],[0,.061,0],[.046,.126,0],[-.018,.16,0],[-.044,.116,0]],.009)
 return g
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
let fridgeOpen=()=>{},washerDrive=(t,on)=>{}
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

 F.rug(p)
 for(let s of [-1,1])drawer(p,.08+s*.41,.386,.482,.785,.187,0xb27755)
 const low=H.sideboard(p)
 vaseAt(low,.554,.705,-.021,.343)
 }else if(i===1){
 let back=flat(p,cream,-.47,1.48,-2.98,5.68,.88,.024)
 const tilemap=tiles.clone();tilemap.wrapS=tilemap.wrapT=T.RepeatWrapping;tilemap.repeat.set(3,.5);tilemap.needsUpdate=true;textile(back,tilemap)

 let utensils=group(p,-3.81,0,-.731);utensils.rotation.y=Math.PI/2
 F.tools(utensils)

 soft(p,oak,-3.737,2.01,-.767,.466,.066,1.763,.009)
 for(const z of [-1.481,-.082])cord(p,0x676153,[[-3.947,1.786,z],[-3.914,1.8,z],[-3.562,1.966,z],[-3.562,1.982,z]],.013)
 for(let j=0;j<5;j++){
  const jar=group(p,-3.701,2.043,-1.39+j*.31),r=[.117,.103,.119,.106,.124][j],h=[.26,.214,.297,.297,.345][j]
  jar.rotation.y=1.571+.11*Math.sin(j*5)
  const gold=0xb5905b,porcelain=j<2
  const fill=[0x5b7367,0xf3e7cf,0xdbc8a1,0xd3a65a,0xe9dbbc][j]
  D.finish(D.lathe(jar,fill,0,0,0,[[0,.002],[r*.82,0],[r*.98,.012],[r,.026],[r,h*.78],[r*.967,h*.845],[r*.81,h*.89],[r*.803,h*.94],[0,h*.94]]),porcelain?.205:.39)
  if(!porcelain){
   const shell=D.lathe(jar,0xffffff,0,0,0,[[r,.006],[r+.005,.024],[r+.005,h*.803],[r*.87,h*.91],[r*.867,h*.968]])
   shell.material=new T.MeshPhysicalMaterial({color:0xc5ede5,roughness:.118,transparent:true,opacity:.215,depthWrite:false,clearcoat:1})
   const grains=new T.InstancedMesh(orb,new T.MeshStandardMaterial({color:j===3?0xeacd87:0xf6ecdb}),j===4?0:210)
   const d=new T.Object3D()
   for(let i=0;i<grains.count;i++){
    const a=i*2.3999
    d.position.set((r-.002)*Math.sin(a),.03+(h*.714)*(i/210),(r-.002)*Math.cos(a))
    d.rotation.set(a,0,i*5.2);d.scale.setScalar(j===2?.004:.0025);d.updateMatrix();grains.setMatrixAt(i,d.matrix)
   }
   if(grains.count)jar.add(grains)
  }
  const rim=porcelain?gold:0x885136
  for(let k=0;k<3;k++)D.band(jar,rim,0,h*.975+(k-1)*.008,0,r*.961,.0017)
  D.band(jar,gold,0,.022,0,r,.0026)
  D.finish(cy(jar,rim,0,h*.974,0,r*.956,.032,1,44),.37,.15)
  D.band(jar,0x49392b,0,h*.973-.017,0,r*.89,.002)
  if(porcelain)o(jar,rim,0,h+.024,0,.029,.022,.029)
  const txt=D.tag(['红茶','精盐','冰糖','小米','面粉'][j],['南街茶行','细盐','黄冰糖','粥料','中筋'][j],'#f7edd7','#4b3325')(1.5)
  mesh(jar,new T.CylinderGeometry(r+.007,r+.007,.102,36,1,true,-.73,1.46),txt,0,h*.473,0,1,1,1)
  shadow(jar,0,0,.32,.32,.002)
 }
 frame(group(p,-3.9,0,1.08),0,1.72,0,.609,.94,letter)
 p.children.at(-1).rotation.y=Math.PI/2

 }else if(i===2){
 for(let a of [-1,1]){
 let r=group(p,a*6.53,0,.48);r.rotation.y=Math.PI
 H.bench(r)
 b(r,oak,0,1.892,-.193,1.86,.154,.069)
 for(let j=-2;j<=2;j++)D.hook(r,.348*j,1.892,-.15)
 H.print(p,a*6.254,1.987,-2.95,1.089,.884,moment(a<0?5:6,1.089/.884))
 }
 }else if(i===3){
 quilt(p);quilt(p,true)
 for(let a of [-1,1]){
 D.finish(cy(p,0xae854a,-2.802+a*.115,1.25,-1.826,.016,.247,1,32),.26,.52)
 }
 for(let j=-2;j<=2;j++)soft(p,0xa57851,.44+j*.473,1.006,-2.57,.462,.63,.09,.041)
 for(let x of [-3.23,-2.38]){
  trim(p,x,1.4,-1.89,.746,2.56,0x80502f)
  for(const side of [-1,1])b(p,oak,x+side*.366,1.54,-1.849,.045,2.787,.138)
 }
 soft(p,oak,-2.808,2.997,-2.4,1.783,.085,1.126,.015)
 soft(p,dark,-2.808,.071,-2.4,1.722,.142,1.066,.012)
 for(const x of [-2.917,-2.687])for(const h of [1.142,1.358])D.finish(cy(p,0xae854a,x,h,-1.87,.014,.096),.26,.52).rotation.x=1.571
 let r=group(p,2.56,0,4.42);r.rotation.y=Math.PI
 b(r,dark,0,.539,0,2.021,1.06,.66)
 for(let k=0;k<3;k++)drawer(r,0,.194+k*.341,.32,1.966,.313,oak)
 frame(r,0,2.04,-.289,1.227,1.46,moment(0,1.227/1.46));lamp(r,-.636,1.08,.025,.578)
 }else{
 let r=group(p,3.58,0,1.95);r.rotation.y=-Math.PI/2
 soft(r,0x5b7866,0,.394,0,1.396,.76,.697)
 for(const a of [-1,1])b(r,0x5b7866,.674*a,.831,0,.046,.158,.69)
 D.basin(r,H)
 for(let a of [-1,1])drawer(r,.346*a,.463,.355,.668,.793,0x759989)
 D.finish(cord(r,0xbab8b4,[[0,.981,-.243],[0,1.276,-.243],[0,1.316,-.203],[0,1.327,-.058],[0,1.229,.04]],.026),.18,.63)
 for(let y of [.987,1.017])cy(r,0xbab8b4,0,y,-.243,.048,.028)
 cy(r,0x777c7c,0,1.231,.04,.031,.028)
 for(let a of [-1,1]){
  cy(r,0xbab8b4,.177*a,1.016,-.246,.052,.08)
  soft(r,0xbab8b4,.206*a,1.06,-.246,.139,.022,.041,.006)
  o(r,a>0?0x3484a5:0xb6483c,.177*a,1.074,-.246,.009,.003,.009)
 }
 b(r,dark,0,2.076,-.314,1.512,1.773,.081)
 glass(r,0,2.076,-.264,1.414,1.695)
 for(let side of [-1,1]){b(r,gold,side*.78,2.077,-.266,.036,1.71,.089);cy(r,cream,side*.78,2.077,-.171,.04,1.27).material=new T.MeshStandardMaterial({color:0xfff7d8})}
 D.finish(cord(p,0x9aa2a5,[[1.31,1.552,-2.824],[1.286,1.092,-2.681],[1.482,.97,-2.627],[1.757,1.191,-2.67],[1.52,2.115,-2.73]],.013),.34,.61)
 for(let [x,y,z] of [[1.31,1.532,-2.823],[1.52,2.11,-2.731]])cy(p,0x9aa2a5,x,y,z,.023,.073,1,20)
 }
}
function outlet(p,x,y,z,angle=0){
 const base=group(p,x,y,z);base.rotation.y=angle;base.name="socket"
 const abs=0xe5ded0
 soft(base,0x857e70,0,0,.001,.147,.147,.015,.008)
 D.finish(soft(base,abs,0,0,.011,.144,.144,.013,.007),.36)
 soft(base,0xaca698,0,0,.017,.118,.117,.003,.005)
 soft(base,0xece7dc,0,0,.019,.116,.115,.004,.004)
 for(const [u,v,turn] of [[0,-.002,0],[-.021,.033,0],[.021,.033,0],[-.025,-.032,-.52],[.025,-.032,.52]]){
  let r=group(base,u,v,.021);r.rotation.z=turn
  soft(r,0x9f9589,0,0,0,.0085,.023,.0018,.001)
  soft(r,0x211f1a,0,0,.001,.0058,.019,.001,.0004)
  b(r,0x786851,.002,0,.0017,.0007,.015,.0002)
 }
 D.label(base,0,-.064,.018,.054,.009,D.tag('10A   250V','','#e5ded0','#8a8477'))
}
function wallUnit(p,i,x,y,z,angle){
 const plate=group(p,x,y,z);plate.rotation.y=angle;plate.name="switch"
 D.finish(soft(plate,0x625b50,0,0,-.005,.142,.143,.024,.009),.42)
 D.finish(soft(plate,0xe2ded2,0,0,.006,.145,.146,.019,.01),.28)
 soft(plate,0x545451,0,.003,.015,.109,.114,.006,.007)
 const rocker=group(plate,0,.003,.019)
 D.finish(soft(rocker,0xf1eee5,0,0,0,.105,.11,.013,.006),.22)
 soft(rocker,0x85877b,0,.035,.0066,.028,.003,.002,.001)
 for(let a of [-1,1]){
  D.finish(cy(plate,0xb7b5ac,.063*a,0,.016,.004,.002,1,12),.36,.47).rotation.x=1.571
  b(plate,0x615d58,.063*a,0,.017,.006,.001,.001).rotation.z=.36*a
 }
 rockers.push([i,rocker])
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
 // Leave a slot for the moving gimbal and its overhead mount.
 for(const side of [-1,1])b(p,oak,a*7.96,3.04,-1.25+side*.688,.13,.084,.554)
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
 p=group(p);contents.push(p)
 let exterior=group(p);exterior.scale.x=side[i]||1;exterior.visible=i!==2
 for(let [z,w] of [[-2.62,.76],[3.33,2.94]])b(exterior,wall,3.97,1.8,z,.074,3.6,w)
 let sill=i===4?1.72:.56
 b(exterior,wall,3.97,sill/2,-.18,.08,sill,4.15);b(exterior,wall,3.97,3.32,-.18,.08,.56,4.15)
 b(exterior,cream,3.87,sill,-.18,.25,.1,4.18)
 // sunlit window with courtyard trees
 let view=flat(exterior,0xffffff,3.9,(3.04+sill)/2,-.18,.018,3.04-sill,4.1);view.material=new T.MeshBasicMaterial({color:0xffefc5});view.receiveShadow=false
 if(i!==4){
 let panorama=materialTex(i===1?'courtyard':'street')
 view.material.map=panorama
 view.material.onBeforeCompile=shader=>{
 shader.vertexShader='varying vec3 windowDir;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n windowDir = (modelMatrix*vec4(position,1.)).xyz-cameraPosition;')
 shader.fragmentShader='varying vec3 windowDir;\n'+shader.fragmentShader.replace('#include <map_fragment>',`
 vec3 wd=normalize(windowDir);
  float lateral=atan(wd.z*sign(wd.x),abs(wd.x));
  float vertical=atan(wd.y,length(wd.xz));
  vec2 center=vec2(${i===0?'.39':i===1?'.535':'.6'},.65);
  vec2 outside=center+vec2(lateral*.305,vertical*.604);
  outside.x+=.006*(cameraPosition.z-${i>=3?'12.6':'0.'})*sign(wd.x);
  outside.y+=(cameraPosition.y-2.65)*.011;
  outside=clamp(outside,vec2(.002),vec2(.998));
  vec3 sky=texture2D(map,outside).rgb;
  float glare=pow(clamp(1.-abs(wd.x),0.,1.),3.);
  diffuseColor.rgb*=sky*1.41+vec3(.03,.042,.05)+glare*.145;`)
 view.material.customProgramCacheKey=()=> 'street'+i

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
 const backing=null,folds=i===2?[]:[F.cloth(exterior,i,-1),F.cloth(exterior,i,1)]

 let bulb=cy(p,0xe4e0d6,0,3.462,-.55,.376,.09,1,64);bulb.material=bulb.material.clone()
 D.band(p,0x656259,0,3.508,-.55,.381,.016);cy(p,0x77766e,0,3.554,-.55,.32,.087,1,48)
 if(i===2)for(let a of [-1,1])cy(p,bulb.material.color.getHex(),a*4.72,3.503,-1.15,.32,.132,1,44).material=bulb.material
 let day=null
 curtains.push({backing,folds,view,f:0,to:0,bulb,on:0,day})

 if(i!==2)b(p,cream,0,3.39,-2.94,8,.12,.1)
 if(i!==0&&i!==2)b(p,cream,0,.18,-2.959,8,.039,.048)
 if(i!==0&&i!==2)for(let j=0;j<6;j++){b(p,0xc4a48a,-3.85+j*1.45,.52,-2.977,.023,.74,.034)}
 if(i!==0&&i!==2)b(p,0xc4a48a,0,.88,-2.972,8,.04,.04)
 if(i===0||i===3)outlet(p,1.228,.368,4.744,Math.PI)
 if(i===1)outlet(p,-1.843,1.475,-2.962)
 // Solid wall between the lounge and kitchen jambs. Neither fixture
 // belongs to the furnishings of the room that may be culled behind it.
 if(i===2)outlet(rooms[2],2.42,.342,-2.944)
 if(i!==2)wallUnit(rooms[i],i,1.18,1.235,4.744,Math.PI)
 else wallUnit(rooms[2],i,7.916,1.23,.053,-Math.PI/2)
 if(!i){
 entry(p)

 shadow(p,.22,-1.62,4.5,2.03)

 prop(p,'sofa_03',.22,.011,-1.84,3.41,1.319,1.253)
 prop(p,'throw_pillows_01',.779,.604,-1.633,1.001,.555,.316,-.19)
 let print=group(p,.24,2.16,-2.93);frame(print,0,0,0,1.97,1.23);changes.set(4,[print,on=>print.rotation.z=on?-.081:0]);clock(p,-1.512,2.427,-2.921,.307)
 lamp(p,2.16,0,-2.32,1.69);planter(p,2.882,0,-1.83,1.53,.53)
 table(p,.08,.07,1.83,.94,.49)
 D.stack(p);D.cup(p,.548,.54,.179,.954).rotation.y=-.39
 planter(p,.025,.535,-.226,.363,-1.2)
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
 vaseAt(shelf,.683,2.1655,.01,.352)
 D.volumes(shelf,-1.192,1.6635,.169,23,8)
 const rack=group(p,-1.895,0,-2.39)
 const walnut=0x885136
 D.lathe(rack,walnut,0,0,0,[[0,.086],[.046,.086],[.064,.15],[.054,.261],[.041,.337],[.038,1.43],[.059,1.506],[.044,1.59],[.042,1.836],[.056,1.863],[.026,1.911],[0,1.915]])
 for(let i=0;i<4;i++){
  const q=group(rack);q.rotation.y=Math.PI*.5*i+.61
  cord(q,walnut,[[0,.32,0],[.052,.206,0],[.18,.132,0],[.316,.089,0],[.35,.032,0]],.029)
  D.finish(cy(q,0x8e7449,.35,.019,0,.035,.038,.86,24),.27,.5)
  cord(q,walnut,[[0,1.418,0],[.058,1.533,0],[.231,1.702,0],[.264,1.848,0],[.224,1.875,0]],.022)
  o(q,walnut,.224,1.875,0,.033)
  cord(q,walnut,[[0,1.563,0],[.073,1.424,0],[.168,1.409,0],[.193,1.468,0]],.018)
 }
 for(let y of [.317,1.44,1.526,1.804])D.finish(cy(rack,0xb08d5b,0,y,0,.052,.023,1,36),.3,.45)
 const worn=jacket(rack,.167,1.622,.207,.92);worn.rotation.y=.332
 shadow(rack,0,0,1.126,1.08,.003)
 television(p)
 // Keep the path to the front door clear.

 }else if(i===1){
 F.cupboards(p)
 H.kitchen(p)
 prop(p,'vintage_microwave',-2.621,1.058,-2.482,1.074,.676,.728)
 shadow(p,-2.621,-2.482,1.424,.973,1.059)

 D.finish(soft(p,0xabb4b2,-.91,1.914,-2.61,1.584,.112,.744,.024),.33,.46)
 for(let k=-8;k<=8;k++)b(p,0x42494b,-.91+.063*k,1.856,-2.56,.031,.007,.384)
 for(let j=0;j<12;j++)b(p,0x293736,-1.298+.081*j,1.924,-2.236,.049,.044,.012)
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
 if(a===-1&&j===-1)changes.set(16,[q,on=>{q.position.set(...(on?[-3.139,0,-.662]:[-.21,0,-.91]));q.rotation.y=on?-1.51:0}])
 if(a===1&&j===1)changes.set(14,[q,on=>{q.rotation.y=on?1.57:Math.PI;q.position.x=on?2.016:1.01}])
 }
 shadow(p,.4,0,3.1,2.7,.003)
 pantry(p)
 }else if(i===2){
 table(p,.78,-2.45,2.92,.6,.94);b(p,dark,.78,.432,-2.708,2.88,.82,.033);vaseAt(p,1.865,.985,-2.462,.443)
 H.print(p,-.841,2.096,-2.95,.708,.708,photo(4));H.print(p,1.253,2.096,-2.95,.708,.708,photo(2))
 D.volumes(p,-.552,.989,-2.347,4,12)
 for(let j=0;j<6;j++){
 let sh=D.shoe(p,-.32+j*.336,.014,-2.455,.947,[0x583b2e,0x603e2a,0x282728][Math.floor(j/2)])
 sh.rotation.y=(j%2?1:-1)*.087
 }
 soft(p,oak,.78,.41,-2.45,2.92,.054,.59,.025)
 for(let k=0;k<3;k++)drawer(p,-.138+.918*k,.665,-2.185,.902,.436,0x996e51)

 H.print(p,.2,2.051,-2.95,.949,1.069,calendar)
 for(let a of [-1,1])ring(p,dark,.2+a*.263,2.578,-2.921,.043,.009).rotation.y=1.57
 // Keep both ends of the narrow hall clear for the two doorways.
 }else if(i===3){
 soft(p,dark,.44,.69,-2.7,2.59,1.395,.14,.051)
 soft(p,oak,.44,.241,-1,2.466,.252,3.248,.044)
 for(let x of [-.65,1.53])for(let z of [-2.399,.424])cy(p,dark,x,.08,z,.073,.16)
 textile(soft(p,0xe3d7bf,.44,.584,-1,2.419,.442,3.181,.109),materialTex('wool_boucle',2,2))
 shadow(p,.44,-.9,3.7,4.9)
 for(let a of [-1,1]){
 let pillow=group(p,.44+a*.57,.924,-2.143);pillow.rotation.x=.115
 E.wrinkled(pillow,0xf9efdd,1.031,.654,.308,0,-.154,0)
 if(a===1)changes.set(30,[pillow,on=>{pillow.position.set(1.01,on?1.106:.92,on?.212:-2.12);pillow.rotation.y=on?.21:0}])
 }
 prop(p,'drawer_cabinet',2.28,0,-2.22,.91,.698,.74)
 // Folded reading glasses on the felt pad beside the alarm.
 const specs=group(p,2.005,.652,-2.005)
 specs.rotation.y=-.19
 b(specs,0x5d6862,0,.005,0,.312,.01,.212)
 for(const side of [-1,1]){
  const rim=ring(specs,0x4d2f21,side*.069,.02,.03,.06,.006)
  rim.scale.y=.75;rim.rotation.x=Math.PI/2
  cord(specs,gold,[[side*.128,.02,.03],[side*.13,.029,-.008],[side*.082,.032,-.037],[-side*.102,.035,-.067+side*.012]],.004)
 }
 cord(specs,gold,[[-.014,.02,.032],[0,.027,.024],[.014,.02,.032]],.005)
 const alarm=group(p)
 prop(alarm,'alarm_clock_01',0,0,0,.278,.341,.124)
 shadow(alarm,0,0,.44,.27,.005)
 changes.set(25,[alarm,on=>{alarm.position.set(...(on?[.432,.941,-.714]:[2.293,.652,-2.081]));alarm.rotation.y=on?.33:-.369}])
 prop(p,'drawer_cabinet',-1.38,0,-2.22,.91,.698,.74)
 vaseAt(p,-1.424,.6513,-2.345,.354)
 H.print(p,.44,2.21,-3,1.157,1.157,photo(3))
 for(let a of [-3.23,-2.38])b(p,oak,a,1.489,-2.41,.83,2.978,1)
 glass(p,-2.38,1.558,-1.874,.736,2.735);b(p,oak,-2.38,2.866,-2.41,.831,.214,1)
 // Low bench under the sill, out of the circulation path.
 const ledge=group(p,3.104,0,-.737)
 soft(ledge,oak,0,.391,0,.634,.058,1.743,.018)
 for(const a of [-1,1])for(const s of [-1,1])cy(ledge,oak,a*.239,.181,s*.754,.027,.362,1.26)
 planter(ledge,.026,.42,-.426,.93,.87)
 for(let k=0;k<2;k++)E.wrinkled(ledge,k?0xaf795f:0x767d77,.496,.617,.117,0,.421+.116*k,.417,.024*k)
 shadow(ledge,0,0,.872,2,.003)
 D.lamp(p,-1.69,.652,-2.37,.52)
 }else{
 // Recessed linen storage on the dry side of the washroom.
 const dry=group(p,-2.416,0,4.397);dry.rotation.y=Math.PI
 b(dry,0x726451,0,.577,0,2.11,1.103,.556)
 soft(dry,0xe0d7c6,0,1.161,0,2.203,.072,.634,.019)
 for(let n=-1;n<2;n++){
  soft(dry,0xe2daca,n*.695,.626,.29,.683,1.003,.038,.012)
  D.finish(cy(dry,0xa59d85,n*.695,.998,.34,.022,.238),.31,.6).rotation.z=1.57
  for(let a of [-1,1])cy(dry,0xa59d85,n*.695+a*.088,.998,.32,.012,.055).rotation.x=1.571
 }
 for(let k=0;k<3;k++)E.wrinkled(dry,k===1?0x879c95:0xdbcab1,.76,.44,.114,-.422,1.199+k*.11,0,.04*k)
 planter(dry,.645,1.198,.03,.642,-.27)
 shadow(dry,0,0,2.653,1.006,.004)

 for(let j=0;j<3;j++){
 E.wrinkled(p,[0xc2a489,0x859289,0xebe1cf][j],.941,.599,.124,-2.66,1.372+j*.12,-2.241,(j-1)*.048)
 }
 bath(p)
 // The riser sits on the mixing valve. A separate cradle holds the hand shower.
 const plate=0xbab8b4
 D.finish(cord(p,plate,[[1.08,1.637,-2.806],[1.08,2.54,-2.806],[1.08,2.71,-2.793],[1.08,2.781,-2.704],[1.08,2.781,-2.392],[1.08,2.753,-2.33],[1.08,2.696,-2.33]],.021),.2,.72)
 for(let y of [1.76,2.478]){
  cy(p,plate,1.08,y,-2.97,.067,.064,1,36).rotation.x=1.57
  cy(p,plate,1.08,y,-2.885,.015,.155).rotation.x=1.57
  cy(p,plate,1.08,y,-2.805,.034,.042)
 }
 for(let x of [1.166,1.523]){
  cy(p,plate,x,1.61,-2.971,.087,.073,1,36).rotation.x=1.571
  cy(p,plate,x,1.61,-2.905,.036,.149).rotation.x=1.571
 }
 cy(p,plate,1.51,2.155,-2.872,.029,.268).rotation.x=1.57
 cy(p,plate,1.51,2.155,-2.97,.059,.061).rotation.x=1.57
 D.band(p,plate,1.51,2.155,-2.731,.033,.011)
 // Supply, waste hose and inlet valve in the service gap.
 for(const x of [-2.51,-2.27]){
  cy(p,plate,x,1.616,-2.956,.055,.098).rotation.x=1.57
  cy(p,plate,x,1.58,-2.875,.028,.124)
  soft(p,0x496164,x,1.663,-2.875,.126,.028,.041,.012)
  cord(p,0x747975,[[x,1.591,-2.875],[x,1.476,-2.89],[x-.072,1.22,-2.954],[x-.072,.74,-2.807]],.023)
 }
 // Slatted shelf for folded linens and spare rolls.
 const shelf=group(p,-.91,1.817,-2.813)
 for(let i=0;i<5;i++)soft(shelf,oak,0,0,-.141+.07*i,1.19,.036,.059,.009)
 for(let x of [-.46,.46]){
  soft(shelf,plate,x,-.121,-.174,.041,.246,.024,.006)
  cord(shelf,plate,[[x,-.231,-.17],[x,-.039,.095],[x,-.026,.161]],.012)
 }
 for(let j=0;j<2;j++)E.wrinkled(shelf,j?0xcfb599:0x8c9b97,.487,.312,.078,-.218,.018+.077*j,0,.05*j)
 // Spare toilet rolls on the shelf, with open cardboard cores.
 for(let j=0;j<2;j++){
  const roll=group(shelf,.122+.26*j,.019,0)
  D.lathe(roll,0xf4f1e7,0,0,0,[[.043,.001],[.116,.001],[.12,.005],[.12,.177],[.117,.181],[.042,.181],[.042,.001]])
  D.lathe(roll,0x886344,0,0,0,[[.041,0],[.041,.181],[.044,.182]])
  for(let i=1;i<=7;i++)D.band(roll,0xe3ded0,0,.181,0,.042+.009*i,.0007)
  textile(soft(roll,0xfffcf0,0,.09,.118,.044,.176,.004,.001),weave)
 }
 washerDrive=D.washer(p);D.porcelain(p)
 bowlWater=glass(p,-.89,.423,-1.811,.479,.667,2)
 let matGroup=group(p,1.52,.022,-.27)
 textile(soft(matGroup,0x62918c,0,0,0,2,.039,.9,.018))
 for(const a of [-1,1]){
  for(let t of [.836,.881,.938])textile(soft(matGroup,0xb7c4aa,a*t,.02,0,.016,.005,.871,.002),weave)
  cord(matGroup,0x466664,[[-.967,.017,a*.43],[0,.018,a*.431],[.967,.017,a*.43]],.006)
  for(let j=0;j<27;j++)cy(matGroup,0x8caa9e,a*1.01,.009,-.402+j*.031,.008,.054).rotation.z=1.571
 }
 shadow(matGroup,0,0,2.48,1.28,-.021)
 changes.set(40,[matGroup,on=>{matGroup.rotation.y=on?.248:0;matGroup.position.x=on?.61:1.52;matGroup.position.z=on?1.937:-.27}])
 // The bottles sit in a drained wall caddy above the tub rim.
 for(const x of [2.211,2.745]){
  b(p,plate,x,1.059,-2.954,.035,.227,.052)
  cord(p,plate,[[x,1.14,-2.943],[x,.99,-2.917],[x,.957,-2.694]],.013)
 }
 for(let j=0;j<5;j++)b(p,0x996e51,2.478,.97,-2.914+.049*j,.648,.033,.04)
 for(const z of [-2.699,-2.94])b(p,plate,2.478,1.072,z,.613,.014,.012)
 for(const x of [2.17,2.786])for(const z of [-2.699,-2.94])cy(p,plate,x,1.029,z,.009,.099)
 const bottles=group(p,0,.1215,-.482)
 for(let j=0;j<3;j++){
 let x=2.29+j*.18,h=.201+.035*j
 let bot=D.finish(D.lathe(bottles,[0x325249,0xf2e4cd,0x9a5f38][j],x,.865,-2.331,[[0,0],[.063,0],[.073,.009],[.074,h-.039],[.07,h-.019],[.052,h-.005],[.028,h],[.028,h+.018],[0,h+.018]]),.212)
 D.band(bottles,0x3a342f,x,.883+h,-2.331,.036,.004)
 cy(bottles,0x554941,x,.901+h,-2.331,.036,.081)
 cy(bottles,0xf4efd7,x,.968+h,-2.331,.018,.066)
 soft(bottles,0xeee7cc,x-.028,1.001+h,-2.331,.115,.029,.034,.01)
 D.label(bottles,x,.859+h*.496,-2.253,.107,.121,D.tag(['洗发','护发','沐浴'][j],['茶树','丝柏','柚子'][j]))
 }
 for(let a of [-1,1])o(p,a>0?0x41869e:0xc25331,1.356+a*.24,1.646,-2.685,.011)
 soft(p,0x777c7c,1.351,1.61,-2.846,.709,.156,.129,.048)
 for(let x of [1.116,1.596])cy(p,0xbab8b4,x,1.61,-2.741,.074,.109,1,24).rotation.x=1.57
 D.lathe(p,0x99a2a3,1.08,2.631,-2.33,[[0,0],[.251,0],[.253,.022],[.201,.034],[.103,.051],[.048,.09],[.027,.098]])
 for(const r of [.067,.129,.197])for(let j=0;j<Math.round(r*138);j++){
  const t=6.283*j/Math.round(r*138)
  cy(p,0x344347,1.08+r*Math.sin(t),2.629,-2.33+r*Math.cos(t),.006,.009)
 }
 D.finish(D.band(p,plate,1.08,2.64,-2.33,.251,.008),.21,.67)
 cord(p,0x9aa2a5,[[1.52,2.109,-2.729],[1.5,2.229,-2.692],[1.47,2.302,-2.639]],.026)
 let head=cy(p,0xa7ada6,1.472,2.303,-2.633,.093,.046,1,40);head.rotation.x=2.077
 for(let k=0;k<12;k++){let a=k*.524;o(p,0x383f41,1.472+.065*Math.cos(a),2.289+.057*Math.sin(a),-2.61+.032*Math.sin(a),.007)}

 // Clear the space between the bath and the vanity.
 }
 furnish(p,i)
}
for(let i of [5,6]){
 let study=i===5,a=study?-1:1,p=group(scene,origins[i][0],0,6.7);rooms.push(p)
 const wall=study?0xa7bcb0:0xe6bca3
 flooring(p,5.6,3.8,0)
 for(let s of [-1,1]){
 b(p,wall,0,1.8,s*1.965,5.6,3.6,.13)
 b(p,oak,0,.09,s*1.87,5.6,.18,.08)
 b(p,cream,0,3.39,s*1.865,5.6,.12,.095)
 }
 b(p,wall,2.845*a,1.8,0,.09,3.6,3.82)
 roof.push(flat(p,cream,0,3.62,0,5.6,.05,3.92))
 p=group(p);contents.push(p)
 outlet(p,a*1.257,1.157,-1.895)
 wallUnit(rooms[i],i,-a*2.796,1.23,1.11,a*Math.PI/2)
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
 else F.fabrics(rack,s*.68,y,j+(s<0?0:4))

 }}
 table(p,0,-1.343,3.78,.988,.84,0xb47a50)
 for(let s of [-1,1]){
 b(p,dark,1.47*s,.422,-1.33,.754,.79,.765)
 for(let j=0;j<3;j++)drawer(p,1.47*s,.176+.253*j,-.921,.73,.231,oak)
 }
 if(study)clock(p,-1.83,2.323,-1.801,.28)
 else{
 b(p,oak,1.947,1.986,-1.724,1.061,.058,.33)
 F.notions(p)
 for(let x of [1.562,2.328])cord(p,0x504634,[[x,1.739,-1.89],[x,1.771,-1.867],[x,1.94,-1.657],[x,1.957,-1.606]],.013)

 }
 let pin=group(p,-a*.386,2.1,-1.836)
 if(!study)changes.set(56,[pin,on=>pin.rotation.z=on?.089:0])
 const cork=tex(c=>{
  let n=419
  const rand=()=>((n=n*16807%2147483647)/2147483647)
  c.fillStyle='#bb8a61';c.fillRect(0,0,512,512)
  for(let k=0;k<46000;k++){
   c.fillStyle=k%2?'#673d2040':'#f6d2aa4a'
   c.fillRect(512*rand(),512*rand(),rand()*3+.6,rand()*3+.4)
  }
 })
 b(pin,0x885136,0,0,-.01,2.18,1.38,.078)
 const board=b(pin,cork,0,0,.037,2.1,1.3,.025)
 board.material.bumpMap=cork;board.material.bumpScale=.008
 for(const a of [-1,1]){
  b(pin,oak,a*1.072,0,.037,.04,1.384,.052)
  b(pin,oak,0,a*.67,.037,2.107,.041,.052)
  for(const h of [-.642,.642])D.finish(cy(pin,0xb5a181,a*1.072,h,.065,.009,.005),.39,.56).rotation.x=1.571
 }
 if(study){
  const slip=group(pin,-.49,-.286,.053)
  slip.rotation.z=-.054
  b(slip,0xffedc9,0,0,0,.712,.361,.004)
  D.label(slip,0,0,.003,.704,.355,D.tag('南街 · 春华裁缝铺','改裤脚    换拉链    订做校服','#f3ddb2','#803b28'))
  o(slip,rust,-.302,.14,.018,.018)
  const old=group(pin,.063,-.301,.059);old.rotation.z=.116
  b(old,0xf5ecdb,0,0,0,.432,.372,.006)
  D.label(old,0,.017,.005,.388,.295,moment(0,1.31))
  o(old,leaf,0,.163,.016,.018)
 }
 for(let j=0;j<6;j++){
 if(j===4||j===3)continue
 let x=(j%3-1)*.618,y=j<3?.293:-.308
 flat(pin,j%3===1?(study?photo(1):moment(1,.466/.494)):dailyPaper(study?'memo':'sew',j===0?0:j===2?1:j===3?2:3),x,y,.052,.466,.494,.004).rotation.z=Math.sin(j+1)*.073
 o(pin,j%2?rust:leaf,x,y+.213,.067,.018)}
 if(study)planter(p,-1.615,.885,-1.521,.55,1.44)
 let stool=group(p,study?-.84:.044,0,study?.24:-.32);stool.rotation.y=.3
 prop(stool,study?'chinese_stool':'wooden_stool_01',0,.001,0,.61,.586,.555)
 shadow(stool,0,0,.93,.8,.004)
 if(!study)changes.set(52,[stool,on=>{stool.position.set(...(on?[-1.906,0,.022]:[.044,0,-.32]));stool.rotation.y=on?-.38:.3}])
 if(study){
 cy(p,0x413c37,-.816,.909,-1.416,.161,.042)
 prop(p,'desk_lamp_arm_01',-.951,.919,-1.356,0,.903,0,-.997)
 cord(p,black,[[-.813,.914,-1.416],[-1.021,.896,-1.649],[-1.241,.896,-1.778],[-1.386,.79,-1.864]],.007)
 for(let j=0;j<3;j++)b(p,j===2?deskPage:cream,-.19,.898+j*.016,-1.23,.493,.014,.593).rotation.y=.067*j
 let pen=group(p,.152,.928,-1.135)
 pen.rotation.set(0,-.42,1.571)
 cy(pen,0x30494a,0,0,0,.016,.281);cy(pen,gold,0,.168,0,.016,.056,.103)
 cy(pen,gold,0,-.076,0,.017,.007);b(pen,gold,0,-.103,.017,.006,.075,.005)
 F.pens(p)

 }else{
 const machine=group(p,.105,.885,-1.31)
 // Treadle linkage, belt and footplate share the same axis.
 const treadle=group(p,.102,.128,-1.123)
 for(const a of [-1,1]){
  b(treadle,black,.441*a,.267,-.102,.041,.719,.061)
  soft(treadle,black,.441*a,-.11,-.102,.121,.036,.596,.012)
  cord(treadle,black,[[a*.441,.559,-.103],[a*.441,.148,.065],[a*.441,-.099,.121]],.016)
 }
 cy(treadle,black,0,0,0,.022,.942).rotation.z=1.571
 for(let j=-5;j<=5;j++)b(treadle,black,.049*j,0,0,.023,.023,.346).rotation.x=.239
 for(const a of [-1,1])b(treadle,black,0,-a*.04,a*.169,.53,.023,.023)
 const wheel=group(treadle,.477,.321,-.163)
 ring(wheel,black,0,0,0,.246,.017).rotation.y=1.571
 for(let j=0;j<4;j++)cy(wheel,black,0,0,0,.008,.488).rotation.x=j*.7854
 cy(wheel,black,0,0,0,.041,.143).rotation.z=1.571
 cord(treadle,black,[[.266,.042,-.164],[.346,.067,-.176],[.477,.218,-.277],[.477,.321,-.163]],.011)
 // Angle lamp throws light across the needle from the left.
 D.lamp(p,-1.65,.885,-1.589,.826)
 for(let j=0;j<3;j++)E.wrinkled(p,[0x496759,0xdfbd91,0x923f31][j],.623,.469,.064,1.411,.885+.064*j,-1.149,.031*j)
 D.sewing(machine)
 // A tailor’s rule hangs on the cork board below the old photograph.
 const ruler=tex(c=>{
  c.fillStyle='#ecc581';c.fillRect(0,0,512,512);c.fillStyle='#57381e'
  c.font='bold 136px Georgia';c.textAlign='center'
  for(let i=0;i<=60;i++){
   const x=16+i*8
   c.fillRect(x,0,2,i%5?95:195)
   if(!(i%5)){c.save();c.translate(x,405);c.scale(.15,1);c.fillText(String(i),0,0);c.restore()}
  }
 })
 flat(pin,ruler,-.345,-.325,.072,1.18,.139,.014)
 for(const x of [-.88,.19])o(pin,rust,x,-.285,.092,.018)
 const box=group(p,-.18,0,-.476);box.name="thread tray"
 b(box,oak,1.34,.8935,-1.22,.78,.017,.251)
 for(let j=0;j<4;j++){
 let x=1.062+.185*(j%4),z=-1.204-.31*Math.floor(j/4)
 let thread=textile(cy(box,[0x92372b,0x395c50,cream,0xc69652,dark][j],x,1.005,z,.065,.185,1,32),weave)
 cy(box,black,x,1.117,z,.022,.008)
 for(let k=0;k<5;k++)D.band(box,[0x853023,0x365548,0xe6ccac,0xb88945,0x49312a][j],x,.93+k*.038,z,.065,.002)
 for(let y of [.911,1.106])cy(box,oak,1.062+.185*(j%4),y,-1.204-.31*Math.floor(j/4),.085,.018)
 }
 }
}
for(let c of [dark,oak,0xb47a50,0x885136,0x996e51,0xa66749])if(mats.has(c)){let m=mats.get(c);m.map=grain;m.bumpMap=grain;m.bumpScale=.015}
for(let c of [gold,0xa4a295,0x536568,0x243535])if(mats.has(c)){let m=mats.get(c);m.roughness=.29;m.metalness=.34}
for(const key of [0x4e685d,0xd5c3a6]){
 const finish=mats.get(key);finish.map=grain;finish.bumpMap=grain;finish.bumpScale=.003
 finish.color.multiplyScalar(key===0x4e685d?1.63:1.09);finish.roughness=.43
}
const cycle=[
 [0xfff4e9,0xffdfaf,2.31,0xfff5e4],[0xfff8f2,0xffecc9,2.62,0xfffaf1],[0xf2f8ff,0xfff7df,2.79,0xffffff],[0xfff3e5,0xffdbaa,2.48,0xffedd8],
 [0xffdec0,0xffaa65,2.24,0xffbe83],[0xe5c9c6,0xff8640,1.86,0xdb997e],[0xbed4ff,0xabc3e6,.92,0x557b9e],[0xadc3e6,0xa0b9ef,.72,0x37507c]]
for(let c of [0xe1cfb9,0xc5d5c8,0xf1d7bb,0xbecdc4,0xa2c6c4,0xa7bcb0,0xe6bca3]){
 const m=mats.get(c);if(c===0xa2c6c4)m.color.set(0x91d9df);m.map=materialTex(c===0xa2c6c4?'marble_01':'plastered_wall_02',2,1);m.bumpMap=m.map;m.bumpScale=.017;m.color.multiplyScalar(1.35)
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
 for(let [i,q] of rockers)q.rotation.x+=((curtains[i].on?-.093:.093)-q.rotation.x)*(1-Math.exp(-dt*23))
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
 if(delta)for(const fold of c.folds)fold.drape(f)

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
 const m=atlas.clone();m.anisotropy=8
 const j=({1:3,2:1,3:0,4:2})[count]||0
 m.repeat.set(.483,.483);m.offset.set(.008+(j%2)*.5,j>1?.008:.509)
 albumFrames.push(m)
 m.needsUpdate=true;return m
}
const family=materialTex('shop'),son=photo(1)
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
function item(g,id){
 if(id===22){
 const lip=soft(g,0xc0cdca,0,.014,.223,1.09,.052,.022,.005)
 lip.material=new T.MeshStandardMaterial({color:0xbdd1ce,transparent:true,opacity:.42,depthWrite:false,roughness:.22})
 for(let a of [-1,1])D.shoe(g,a*.115,0,.003,.701).rotation.y=a*.103
 }
 else if(id===-1)frame(g,0,.35,0,.95,.633,family)
 else if(id===-2){
  const q=group(g,0,.04,.05);q.scale.setScalar(3.45);q.rotation.x=.48
  q.userData.stringColor=[0x163f95,0xfaf8e9,0xb82d1b][g.userData.choice];E.key(q)
 }
 else if(id===37){
  const q=group(g,0,.419,0);q.rotation.x=1.31;q.scale.setScalar(1.13)
  q.userData.patchSide=[1,0,-1][g.userData.choice];E.coat(q)
 }
 else if(id===39){prop(g,'alarm_clock_01',0,0,0,.539,.66,.223)}
 else if(id===35){
  const choice=g.userData.choice
  for(const x of choice===2?[-.238,.238]:[0]){
   const note=group(g,x,.24,0)
   note.rotation.z=x*.33
   b(note,0xffda69,0,0,0,.435,.455,.022)
   const paper=choice===2?writing[0]:D.tag(...(choice?['取衣','周三下午']:['买菜','藕、姜、鸡蛋']))
   D.label(note,0,0,.014,.421,.442,paper)
   b(note,0xdbc7a1,0,.227,.02,.142,.045,.007)
  }
 }
 else if(id===34&&g.userData.photoId===10){
  for(const x of [-.65,.65])for(const a of [-1,1]){
   china(g,x,a*.358)
   for(const k of [0,.043])cy(g,dark,x+.233+k,.013,a*.36,.009,.39,.57).rotation.x=1.571
  }
  D.lathe(g,ivory,0,0,0,[[0,0],[.191,0],[.26,.036],[.257,.044],[.188,.018],[0,.018]])
  D.band(g,0x385265,0,.038,0,.258,.004)
 }
 else if(id===34){
  const bowl=group(g);bowl.scale.setScalar(2.24);china(bowl,0,0)
  for(const x of [.48,.54])cy(g,dark,x,.018,0,.015,.78,.66).rotation.x=1.57
  const card=group(g,0,.131,.485)
  card.rotation.x=-.26
  b(card,oak,0,0,0,.54,.254,.034)
  D.label(card,0,0,.019,.516,.234,D.tag(['阿宁','小远','老陈'][g.userData.choice]))
 }
 else if(id===5){prop(g,'multi_cleaner_bottle',0,0,0,.157,.292,.141);shadow(g,0,0,.235,.18,.002)}
 else if(id===4){
 // A thin film runs over the front lip before collecting on the tile.
 const curve=new T.CatmullRomCurve3([[.832,-.267],[.85,-.189],[.847,-.122],[.813,-.078],[.644,-.052],[.35,-.042],[.033,-.034],[-.015,-.014],[-.016,.032]].map(([y,z])=>new V(.44,y,z)))
 const film=new T.PlaneGeometry(1,1,42,40),p=film.attributes.position
 for(let j=0;j<p.count;j++){
  const t=.5-p.getY(j),a=curve.getPoint(t),x=p.getX(j)
  const w=.238-.106*Math.sin(t*2.8)+.021*Math.cos(t*16)+.094*Math.max(0,t-.83)*5
  p.setXYZ(j,a.x+x*w+.008*Math.sin(t*5),Math.max(-.016,a.y),a.z+.005*Math.sin(17*x+4*t))
 }
 film.computeVertexNormals()
 const spill=mesh(g,film,0xc0d8da,0,0,0,1,1,1)
 spill.material=new T.ShaderMaterial({transparent:true,side:T.DoubleSide,depthWrite:false,uniforms:{time:waterUniform,lux:{get value(){return Math.min(1,energy[4].x+energy[4].y)}}},
 vertexShader:'varying vec2 flow;void main(){flow=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:`varying vec2 flow;uniform float time,lux;
 void main(){
  float y=flow.y;
  float f=y*13.+time*11.;
  float x=flow.x+.018*sin(y*18.+sin(f))+.013*cos(f*.78);
  float m=sin(46.*x+sin(f+4.*x))+cos(83.*x+.35*sin(f*2.37))+sin(73.*x+f)*.34;
  float a=smoothstep(.01,.16,min(x,1.-x))*smoothstep(.0,.08,min(y,1.-y));
  float glint=pow(max(0.,m*.43),5.);
  float stream=smoothstep(-.83,.49,m+sin(19.*x));
  gl_FragColor=vec4(vec3(.23,.29,.31)*(.6+.21*m+glint*3.5)*lux,a*(.09+.38*stream+.4*glint));
 }`})
 for(let j=0;j<27;j++){
  let theta=j*2.41,r=.046+.069*Math.sin(j*.81)**2
  let drop=o(g,0xeeffff,.44+Math.cos(theta)*r,-.011+Math.sin(j*4.41)**2*.014,.015+Math.sin(theta)*r,.004+.006*Math.cos(theta)**2,.004,.007)
  drop.material=new T.MeshStandardMaterial({color:0xddecee,metalness:.31,roughness:.07,transparent:true,opacity:.4,depthWrite:false})
 }
 let sheet=new T.Shape()
 for(let i=0;i<=120;i++){let t=i*.05236,r=1+.069*Math.sin(8*t)+.083*Math.cos(7*t);let x=.42+.724*Math.cos(t)*r,z=.558+.844*Math.sin(t)*r
 if(i)sheet.lineTo(x,-z);else sheet.moveTo(x,-z)}
 let puddle=mesh(g,new T.ShapeGeometry(sheet),0x719997,0,-.02,0,1,1,1)
 puddle.rotation.x=-1.571
 puddle.material=new T.MeshStandardMaterial({color:0x5e5348,metalness:.33,roughness:.08,transparent:true,opacity:.36,depthWrite:false});puddle.material.alphaTest=.01
 for(let j=0;j<21;j++){
  const r=.009+.015*(1+Math.sin(7.19*j)),a=j*2.4
  let drop=o(g,0x978b76,.418+(.864+.124*Math.sin(41*j))*Math.cos(a),-.019,.59+(.956+.124*Math.sin(j*1.2))*Math.sin(a),r,.004,r*.79)
  drop.material=puddle.material
 }
 for(let k=0;k<3;k++){
 let edge=D.band(g,0xc4d2ce,.44,-.014,.018,.149,.0016);edge.material=edge.material.clone();edge.material.transparent=true;edge.material.depthWrite=false;edge.material.opacity=.25
 ;(g.userData.ripples??=[]).push(edge)}
 }
 else if(id===50){
 const sole=tex(c=>{
  c.clearRect(0,0,512,512)
  c.fillStyle='#67574e'
  c.beginPath();c.moveTo(150,63);c.bezierCurveTo(269,-22,482,75,396,228)
  c.bezierCurveTo(334,310,403,447,294,466);c.bezierCurveTo(95,505,176,323,99,202);c.quadraticCurveTo(71,109,150,63);c.fill()
  c.globalCompositeOperation='destination-out'
  for(let y=50;y<480;y+=21){c.beginPath();c.moveTo(60,y-24);c.lineTo(255,y+3);c.lineTo(451,y-29);c.lineWidth=5;c.stroke()}
  for(let j=0;j<11000;j++)c.clearRect(256+Math.cos(j*3.72)*239,256+Math.sin(j*9.86)*238,4,4)
 })
 for(let j=0;j<5;j++){
 let step=group(g,(j%2?.105:-.105)+.157*Math.sin(j*.75),0,j*.337);step.rotation.y=(j%2?.1:-.1)
 let m=mesh(step,plane,sole,0,0,0,.203,.396,1)
 m.rotation.x=-Math.PI/2;m.scale.x*=j%2?1:-1
 m.material=new T.MeshStandardMaterial({map:sole,side:T.DoubleSide,alphaTest:.18,roughness:.19,metalness:.16})
 m.material.color.multiplyScalar(.81+.075*j);m.material.transparent=true;m.material.opacity=.71-j*.072
 }}
 else if(id===51){
  g.userData.pair=[0,1].map(j=>{
   const boot=group(g,0,0,j?-.179:-.017)
   const q=D.shoe(boot,0,-.068,0,.65,j?0x88462a:0x643521)
   q.rotation.y=j?1.40:-1.59
   return boot
  })
 }
 else if(id===2){
  let smoke=tex(c=>{let gr=c.createRadialGradient(256,256,2,256,256,250);gr.addColorStop(0,'#b4aa95c9');gr.addColorStop(.42,'#ada7989c');gr.addColorStop(1,'#44444200');c.fillStyle=gr;c.fillRect(0,0,512,512)})
  for(let i=0;i<13;i++){let puff=new T.Sprite(new T.SpriteMaterial({map:smoke,transparent:true,depthWrite:false}));g.add(puff)}
  let hit=b(g,0x333434,.01,.27,.186,.48,.52,.291)
  hit.material=new T.MeshBasicMaterial({colorWrite:false,depthWrite:false});hit.name='plume'
 }
}
// Physical changes are instantiated once, then switched as a set at the start of each day.
// Keep the standing frame behind the near place setting, on the runner.
const endPhoto=group(contents[1],-.491,.866,.055)
frame(endPhoto,0,.219,0,.434,.434,moment(3))
soft(endPhoto,dark,0,.009,0,.422,.018,.084,.006)
soft(endPhoto,dark,0,.105,-.098,.067,.237,.018,.006).rotation.x=.49
endPhoto.rotation.y=-.366;endPhoto.visible=false
export function reunion(visible){endPhoto.visible=visible}
const differences=new Map()
function sceneObject(id,zone,x,y,z,asset,s=1,angle=0){
 if(changes.has(id)){
 const [q]=changes.get(id);q.userData.photoId=id;q.traverse(m=>m.castShadow=false);differences.set(id,q);return
 }
 const g=group(contents[zone],x,y,z)
 g.userData.photoId=id;g.rotation.y=angle;g.scale.setScalar(s)
 if(typeof asset==='number')item(g,asset)
 else asset(g)
 g.traverse(q=>{q.castShadow=false})
 g.visible=false;differences.set(id,g)
}

function portrait(g){
 // The family print is tucked under a strip of paper tape on the calendar.
 if(g.userData.photoId===23){
  const q=group(g,0,.43,0);q.rotation.z=.043
  b(q,0xfaf4e3,0,0,0,1.1,.864,.009)
  D.label(q,0,0,.005,1.043,.801,moment(8,1.043/.801))
  for(const a of [-1,1])b(q,0xd8cda9,a*.448,.412,.007,.226,.067,.004).rotation.z=-a*.528
 }else frame(g,0,.43,0,1.1,.864,moment(4,1.1/.864))
}
function desktopPhoto(g){
 let f=group(g);f.rotation.x=-.22
 frame(f,0,.412,0,.824,.824,moment(7))
 b(g,dark,0,.2,-.221,.249,.499,.038).rotation.x=.621
}
function extra(g){chair(g,0,0)}
function cases(g){shadow(g,0,0,1.97,.57,.003);prop(g,'vintage_suitcase',0,0,0,1.52,.625,.294)}
function plates(g){for(let a of [-1,1])china(g,.242*a,0)}
function vase(g){
 planter(g,0,0,0,1.138,-1.217)
 cy(g,0x8d6845,-.085,.515,.131,.008,.601)
 const tag=group(g,-.091,.777,.153);tag.rotation.y=-.853;tag.rotation.x=-.4;tag.rotation.z=.093
 D.label(tag,0,0,0,.173,.109,D.tag('给妈','阿宁','#e0d7bd','#534735'))
}
function mugset(g){for(let j=0;j<3;j++)D.cup(g,j*.226,0,.035*Math.sin(j*4),.77,j===2?0x7c917d:ivory,false).rotation.y=.56+j*.91}
function suit(g){shadow(g,0,0,1.17,.47,.003);prop(g,'oneCase',0,0,0,.781,.634,.296)}
// Slots with a null builder move existing props (see changes).
const placements=[
 [[.165,.643,-1.421,E.umbrella,.908,-.091],[-2.798,0,-1.559,cases,.769,.1],[.307,.537,-.097,E.pills], [0,0,0,null],[-2.93,.003,-2.762,E.notes],[-.499,.631,-1.509,E.clothes,.84,.099],[2.236,0,1.924,extra,1,-.648],[-2.433,1.394,-2.875,E.key]],
 [[2.944,1.359,-2.136,22],[.396,.862,.046,34,.89],[-.954,1.474,-2.46,2,.814],[-2.621,1.735,-2.439,E.tin,1,.147],[.937,.867,.137,E.soap,1,-.2],[0,0,0,null],[-.32,.867,.09,5,1,-.278],[0,0,0,null]],
 [[-1.837,1.569,-2.947,E.reminder],[.003,.004,-1.818,E.notes],[.664,.987,-2.369,mugset],[-2.265,0,-2.601,cases,.718,-.039],[2.752,0,-2.715,E.umbrella,1,-1.572],[-2.129,0,.301,extra,1,2.979],[.201,1.874,-2.909,portrait,.444,0],[6.491,.662,.473,E.cushion,1,.086]],
 [[0,0,0,null],[-2.377,.368,-1.785,E.drape],[.263,.932,-.786,E.coat,1.145,.12],[-2.379,0,-1.284,E.stool],[.244,.937,-.623,E.clothes,1.03,.16],[0,0,0,null],[1.372,0,1.168,suit,.875,-.42],[1.876,1.52,-2.998,E.reminder]],
 [[-2.61,.647,-1.82,51],[1.193,.023,-.943,4],[-.89,.514,-1.746,E.paper],[-2.653,1.737,-2.204,E.clock],[1.805,.869,-1.726,E.tray],[1.078,1.819,-2.661,E.drape],[-.242,.002,.452,50],[0,0,0,null]],
 [[.696,.885,-1.21,E.key,1,-.27],[1.459,0,-.353,suit,.854,-.134],[.707,.888,-1.296,E.clock],[.803,.889,-1.324,plates,.744],[.591,.888,-1.351,E.notes],[.65,.89,-1.416,desktopPhoto,.419,-.124],[.882,.887,-1.33,E.coat,.973,-.098],[2.32,0,-1.29,vase]],
 [[-1.105,.887,-1.352,E.coat,1,.146],[-1.151,.888,-1.287,E.clock],[-1.032,.885,-1.256,E.key,1,.395],[0,0,0,null],[.096,.909,-.954,E.drape],[-1.137,.888,-1.212,E.biscuits],[-1.446,0,.147,E.clothes,.824],[0,0,0,null]]
]
placements.forEach((arr,z)=>arr.forEach(([x,y,d,obj,s,a],j)=>sceneObject(1+z*8+j,z,x,y,d,obj,s,a)))
let active=[],lastBake=null
export function setDay(list){fridgeOpen(list.includes(9));washerDrive(0,list.includes(33));active=list;for(let [id,g] of differences){if(changes.has(id))changes.get(id)[1](list.includes(id));else g.visible=list.includes(id)}
 bathWater.position.y=list.includes(34)?.855:.689
 bathWater.scale.set(list.includes(34)?1.045:1,list.includes(34)?1.064:1,1)
 bowlWater.position.y=list.includes(35)?.574:.423
 bowlWater.scale.setScalar(list.includes(35)?1.26:1)
 const key=list.join(',')
 if(lastBake!==key){bake(gl,contents);lastBake=key}
}
export function tickObjects(t,seconds=0){
 for(let id of active){
 let g=differences.get(id)
 if(g.userData.timerHand)g.userData.timerHand.rotation.z=-Math.max(0,(id===36?1200:600)-Math.floor(seconds))*Math.PI/1800
 if(id===34)g.userData.ripples.forEach((r,i)=>{const f=(t*1.08+i/3)%1;r.scale.set(.21+f,.21+f*.81,1);r.material.opacity=.49*(1-f)})
 if(id===33){
  // The lifter carries a shoe up the side. At release its centre follows
  // a ballistic arc, then rolls back down the curved drum with a short bounce.
  washerDrive(t,true)
  g.userData.pair.forEach((boot,j)=>{
   const u=(t+j*.73)%2.4,rad=j?.191:.198
   const release=1.09,speed=release/1.32,fall=u-1.32
   const a=Math.min(u*speed,release)
   let x=rad*Math.sin(a),y=-rad*Math.cos(a),turn=a
   if(fall>0){
    const dt=Math.min(.224,fall)
    const slip=Math.min(1,dt/.224)
    x+=rad*Math.cos(a)*speed*dt-.191*slip*slip
    y+=rad*Math.sin(a)*speed*dt-4.9*dt*dt
    const floor=-Math.sqrt(Math.max(0,rad*rad-x*x))
    y=Math.max(y,floor)
    turn*=1-slip
    if(fall>.224){
     const rest=fall-.224
     x*=Math.exp(-7*rest)*Math.cos(13*rest)
     y=-Math.sqrt(rad*rad-x*x)+.029*Math.abs(Math.sin(24*rest))*Math.exp(-9*rest)
     turn=.09*Math.sin(18*rest)*Math.exp(-8*rest)
    }
   }
   boot.position.x=x;boot.position.y=y;boot.rotation.z=turn
  })
 }
 if(id===11)g.children.forEach((m,i)=>{if(!m.isSprite)return
 let f=(t*.58+i/13)%1
 m.position.set(.04+Math.sin(7*f+t)*f*.117,.016+f*.54,.028+Math.sin(f*3)*.143)
 m.scale.setScalar(.103+.324*f);m.material.opacity=.36*(1-f*f)})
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
 if(Math.abs(c.x)*cam.aspect<.35&&Math.abs(c.y)<.25&&c.z<1){
   points.push([c.x,c.y])
   // Open rings, narrow key blades and separated notes can straddle a ray.
   for(const dx of [-.011,0,.011])for(const dy of [-.012,0,.012])if(dx||dy)points.push([c.x+dx/cam.aspect,c.y+dy])
  }
 }
 for(let y=-5;y<=5;y++)for(let x=-7;x<=7;x++)points.push([x*.05/cam.aspect,y*.05])
 points.sort((a,b)=>a[0]**2+a[1]**2-b[0]**2-b[1]**2)
 for(let [x,y] of points){
 ray.setFromCamera({x,y},cam)
 ray.camera=cam;let hit=ray.intersectObjects(candidates,true).find(h=>visible(h.object)&&(!h.object.material.transparent||h.object.material.alphaTest>0))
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
// Build each answer once. Rearranging the stands must not register clock
// hands, upload duplicate portraits or compile a shader during a question.
const keepsakes=new Map()
export function corridor(n,answer){
 let id=[-1,-2,37,39,35,34][n]
 stands.forEach((stand,i)=>{
 stand.clear()
 const choice=i===answer?2:i<answer?i:i-1,key=3*n+choice
 if(keepsakes.has(key)){stand.add(keepsakes.get(key));stand.rotation.y=-.19*(i-1);return}
 const p=group(stand);p.userData.choice=choice
 keepsakes.set(key,p)
 if(n===0){
  if(choice===2){item(p,id);frame(p,.294,.19,.081,.169,.207,son)}
  else frame(p,0,.35,0,.83,.65,moment(choice===0?0:7,.83/.65))
 }else item(p,id)
 if(n===3)D.label(p,.22,.18,.16,.39,.215,D.tag(['收衣服','买菜','放学'][choice],'16:30'))
 stand.rotation.y=-.19*(i-1)
 })
 cam.position.set(0,2.07,Math.max(5.28,8.33/cam.aspect));cam.lookAt(0,1.27,0);cam.fov=47;cam.updateProjectionMatrix()
}
const renderFeed=compose(gl,scene,cam)
export function replayFeed(){renderFeed(true)}
// Instance only repeated, rigid parts. Never merge an animated parent or
// photo target with other props. A book may tilt, but its boards and pages
// stay in the same shelf coordinate system for the lifetime of the room.
function batchHardware(){
 const fixed=new Set([cube,orb,...cyls.values()])
 const skip=new Set([...roof,...curtains.flatMap(c=>c.folds.flatMap(f=>[f.m,f.ring]))])
 const pools=new Map()
 for(let r of contents)r.traverse(m=>{
  if(!m.isMesh||!fixed.has(m.geometry)||skip.has(m)||m.material.transparent||!m.visible)return
  const host=m.parent.userData.book?m.parent.parent:m.parent
  const id=host.id+'-'+m.geometry.id+'-'+m.material.id
  if(!pools.has(id))pools.set(id,{host,list:[]})
  pools.get(id).list.push(m)
 })
 const matrix=new T.Matrix4()
 for(const {host,list} of pools.values()){
  if(list.length<4)continue
  const base=list[0],batch=new T.InstancedMesh(base.geometry,base.material,list.length)
  for(let [i,m] of list.entries()){
   m.updateMatrix();matrix.copy(m.matrix)
   if(m.parent!==host){m.parent.updateMatrix();matrix.premultiply(m.parent.matrix)}
   batch.setMatrixAt(i,matrix);m.removeFromParent()
  }
  batch.computeBoundingSphere()
  host.add(batch)
 }
}
loaded.then(()=>{
 batchHardware();finishSurfaces();wireMaterials(scene)
 scene.traverse(m=>{if(m.material?.map&&(m.material.map.userData.text||pages.some(p=>p.t===m.material.map)))readable.push(m)})
 // Reflections share the same world matrices for this entire frame.
 scene.updateMatrixWorld(true);scene.matrixWorldAutoUpdate=false
})
export async function warmup(){
 await Promise.all(images)
 for(const t of surface.values())t.needsUpdate=true
 window.__fabric=null
 const target=new T.WebGLRenderTarget(96,60,{type:T.HalfFloatType}),previous=gl.getRenderTarget(),save=cam.clone(),origin=motor.clone()
 try{
  // The memory hall has a separate lighting and fog program. Warm the
  // actual output color space as well as the offscreen reflection variants.
  for(let n=0;n<6;n++){
   corridor(n,1)
   gl.setRenderTarget(null)
   const scissor=gl.getScissorTest()
   gl.setScissorTest(true);gl.setScissor(0,0,2,2)
   gl.render(hall,cam);gl.setScissorTest(scissor)
   await new Promise(resolve=>requestAnimationFrame(resolve))
  }
  // Upload textures and compile reflection variants before the first crossing.
  setDay([...differences.keys()])
  gl.setRenderTarget(target)
  await gl.compileAsync(scene,cam)
  // Force image uploads while loading, including changes invisible in the
  // first room. Several fabric maps share their source despite different UVs.
  const pending=new Set()
  scene.traverse(o=>{
   for(const k of ['map','normalMap','roughnessMap','metalnessMap','bumpMap']){
    const t=o.material?.[k]
    if(t?.image&&!t.isRenderTargetTexture)pending.add(t)
   }
  })
  let batch=0
  for(const t of pending){
   gl.initTexture(t)
   if(++batch%32===0)await new Promise(resolve=>requestAnimationFrame(resolve))
  }
  // Exercise transparent effects and material variants in the reflection pass.
  setDay([3,11,20,27,34,41,50])
  for(const [i,x,y,z] of [[0,0,1,-2],[1,8,1,-2],[7,12,1,6.6],[27,2.38,2.65,15.26],[44,4.67,2.65,11.45],[9,9,.6,15],[31,-7,1,4],[35,15,1,4]]){
   motor.copy(nodes[i]);cam.position.copy(motor);cam.lookAt(x,y,z);cam.fov=78;cam.updateProjectionMatrix()
   const angles=new T.Euler().setFromQuaternion(cam.quaternion,'YXZ')
   rig(0,0,angles.y,angles.x,'lens')
   scene.updateMatrixWorld();prepareView();gl.setRenderTarget(target);gl.render(scene,cam)
   await new Promise(resolve=>requestAnimationFrame(resolve))
   if(i===27||i===44){
    cam.fov=15;cam.updateProjectionMatrix()
    rig(0,0,angles.y,angles.x,'lens')
    draw()
    await new Promise(resolve=>requestAnimationFrame(resolve))
   }
  }
 }finally{
  motor.copy(origin);rig(0,0,0,0,'lens')
  setDay([]);cam.copy(save);gl.setRenderTarget(previous);target.dispose();showContents(127)
  for(let m of allGlass)m.visible=true
 }
}
export function draw(memory=false){if(!memory)scene.updateMatrixWorld();if(memory||overhead)gl.render(memory?hall:scene,overhead&&!memory?mapCam:cam);else{
 prepareView()
 try{renderFeed()}finally{showContents(127);for(let m of allGlass)m.visible=true}
}}
