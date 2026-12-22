import {motor,nodes,links,walkRoute} from './motion'
import {RoundedBoxGeometry} from 'rounded'
import * as T from 'three'
export const scene=new T.Scene(),cam=new T.PerspectiveCamera(54,1,.035,62),gl=new T.WebGLRenderer({antialias:true})
document.body.prepend(gl.domElement)
gl.shadowMap.enabled=true;gl.shadowMap.type=T.PCFShadowMap;gl.shadowMap.autoUpdate=false
const resize=()=>{cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix();gl.setPixelRatio(Math.min(1.6,devicePixelRatio));gl.setSize(innerWidth,innerHeight)}
resize();window.addEventListener('resize',resize)
scene.background=new T.Color(0xffe3ac)
const sky=new T.HemisphereLight(0xfff5e6,0xd4b5ac,1.65),sun=new T.DirectionalLight(0xffdfaa,2.4)
scene.add(sky,sun,sun.target);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048)
Object.assign(sun.shadow.camera,{left:-14,right:14,top:14,bottom:-14,near:.1,far:60});sun.shadow.normalBias=.012;sun.shadow.bias=-.00018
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
const art=tex(c=>{
 c.fillStyle='#ffe3b0';c.fillRect(0,0,512,512);c.fillStyle='#ef7850';c.beginPath();c.arc(320,166,87,0,7);c.fill()
 for(let j=0;j<4;j++){c.fillStyle=['#dcab70','#a4a478','#4b8175','#285058'][j];c.beginPath();for(let x=-5;x<=520;x++)c.lineTo(x,245+j*60+Math.sin(x/105+j*2)*50+Math.sin(x/42)*15);c.lineTo(520,520);c.lineTo(0,520);c.fill()}
})
function frame(p,x,y,z,w,h,t=art){b(p,dark,x,y,z,w,h,.07);b(p,cream,x,y,z+.04,w-.055,h-.055,.02);flat(p,t,x,y,z+.055,w*.84,h*.84,.015)}
function pot(p,x,y,z,s){
 shadow(p,x,z,s,s,y+.012)
 let g=group(p,x,y,z);g.scale.setScalar(s);cy(g,0xc76c45,0,.21,0,.19,.42,1.32);cy(g,dark,0,.425,0,.21,.02)
 for(let i=0;i<13;i++){let a=i*2.4,h=.38+i%5*.15,r=.15+i%3*.12
 let branch=group(g);branch.rotation.y=a;b(branch,leaf,r/2,.42+h/2,0,.015,h,.016).rotation.z=-r/h
 o(branch,[leaf,0x71944d,0x305d43,0xa7ad53][i%4],r,.42+h,0,.14,.32,.1).rotation.z=-.5-i%3*.29}
}
function legs(p,x,z,w,d,h,c=dark){for(let a of [-1,1])for(let j of [-1,1])b(p,c,x+a*w*.43,h/2,z+j*d*.4,.07,h,.07)}
function table(p,x,z,w,d,h,c=oak){legs(p,x,z,w,d,h);soft(p,c,x,h,z,w,.09,d,.036);shadow(p,x,z,w*1.5,d*1.6)}
function chair(p,x,z,a=0){let g=group(p,x,0,z);g.rotation.y=a;table(g,0,0,.51,.48,.46);b(g,oak,0,.73,-.21,.49,.52,.065);b(g,cream,0,.5,0,.46,.06,.42);return g}
function lamp(p,x,y,z,h){cy(p,dark,x,y+.04,z,.23,.08);cy(p,gold,x,y+h*.48,z,.026,h*.94);cy(p,0xffdfa2,x,y+h,z,.32,.39,.63,10)}
function clock(p,x,y,z,r){for(let [dz,c,s] of [[0,dark,1],[.025,cream,.89]])cy(p,c,x,y,z+dz,r*s,.04,1,32).rotation.x=Math.PI/2
 for(let a of [-.8,1.45])b(p,black,x+Math.sin(a)*r*.3,y+Math.cos(a)*r*.3,z+.057,.025,r*.69,.02).rotation.z=-a}
function door(p,x,c){b(p,dark,x,1.17,-2.96,1.51,2.36,.09);b(p,c,x,1.15,-2.9,1.4,2.3,.06);o(p,gold,x+.52,1,-2.81,.065)}
const rooms=[],curtains=[],lights=[]
const origins=[[0,0],[8,0],[4,7.8],[0,13.4],[8,13.4]]
export const side=[-1,1,0,1,-1]
const V=T.Vector3
export function place(i,x,y,z){let [a,b]=origins[i],s=i>=3?-1:1;return new V(a+s*x,y,b+s*z)}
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
let overhead=false,storm=false,rigPos=new V()
export function rig(t,x,yaw,pitch,style){
 overhead=style==='map';device.visible=style!=='lens';track.visible=true
 roof.forEach(m=>m.visible=!overhead)
 device.position.copy(style==="title"?nodes[0]:motor);rigPos.copy(device.position);device.rotation.y=yaw;device.scale.setScalar(style==='title'?.72:1);pivot.rotation.x=pitch
 led.material.color.set(Math.sin(t*3)>-.8?0x56ffca:0x247361)
 if(overhead){let h=10.8*Math.max(1,1/cam.aspect);mapCam.left=-h*cam.aspect;mapCam.right=h*cam.aspect;mapCam.top=h;mapCam.bottom=-h;mapCam.updateProjectionMatrix()}
 if(style==='rig'){
 const offset=new V(.76,-.59,-1.42).applyAxisAngle(new V(0,1,0),yaw)
 cam.position.copy(device.position).add(offset);cam.lookAt(device.position.clone().add(new V(0,.14,0)));cam.fov=43;cam.updateProjectionMatrix()
 }
}
for(let i=0;i<5;i++){
 let p=group(scene,origins[i][0],0,origins[i][1]);rooms.push(p)
 if(i>=3)p.rotation.y=Math.PI
 let wall=[0xe1cfb9,0xc5d5c8,0xf1d7bb,0xbecdc4,0xa2c6c4][i]
 if(i===2){
 for(let j=0;j<13;j++)b(p,0xc59879,0,-.06,-2.86+j*.291,16,.11,.288).material.map=grain
 for(let a of [-1,1])b(p,wall,a*7.96,1.8,-1.1,.08,3.6,3.8)
 for(let a of [-1,1]){let fill=new T.PointLight(0xffddb3,4,7);p.add(fill);fill.position.set(a*4,3,-1.2)}
 }else{
 for(let j=0;j<26;j++)b(p,i===4?0x94ada6:[0xb38a70,0xb1886f,0xc29675,0xb78d75,0xc59776][j%5],0,-.045,-2.85+.3*j,8,.09,.298).material.map=grain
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
 const vista=tex(c=>{
 let grad=c.createLinearGradient(0,0,0,512);grad.addColorStop(0,'#8bccdc');grad.addColorStop(.53,'#fff6cf');grad.addColorStop(1,'#adc69c');c.fillStyle=grad;c.fillRect(0,0,512,512)
 for(let k=0;k<15;k++){let h=180+Math.sin(k*37)*82;c.fillStyle=k%2?'#b3cacf':'#c4ccc4';c.fillRect(k*39,512-h,37,h);c.fillStyle='#e8e8d1';for(let j=0;j<h/18;j++)for(let l=0;l<3;l++)c.fillRect(k*39+l*11+3,520-h+j*18,6,10)}
 for(let j=0;j<450;j++){c.fillStyle=['#799f80','#aac183','#577f70','#ccce8a'][j%4];c.beginPath();let x=Math.random()*512;c.arc(x,448+Math.sin(x*.021)*48+Math.random()*118,Math.random()*35,0,7);c.fill()}
 })
 if(i!==4)view.material.map=vista
 for(let z of [-2.18,-.85,.48,1.82])b(exterior,cream,3.83,1.8,z,.08,2.5,.065)
 b(exterior,cream,3.83,2.42,-.18,.08,.05,4.1)
 b(exterior,dark,3.62,3.27,-.18,.07,.06,4.62)
 let folds=[]
 for(let a of [-1,1])for(let j=0;j<16;j++){
 let m=cy(exterior,[0x648986,0x73958c,0x628480,0x77978d][j%4],3.66,i===4?2.52:1.76,0,.11,i===4?1.46:2.96,.9)
 m.material.map=weave
 let ring=cy(exterior,gold,3.64,3.25,0,.026,.09)
 folds.push({m,a,j,ring})
 }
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
 for(let j=0;j<4;j++)b(p,0x996e51,-2.93,1.76-j*.408,-2.849, .96,.022,.033)
 soft(p,0xe8dabc,-2.93,.94,-2.84,.39,.069,.1)
 let sofa=0x42736b
 soft(p,sofa,.22,.38,-1.77,3.26,.52,1.07);soft(p,0x355e59,.22,.77,-2.21,3.24,.91,.29)
 for(let j=-1;j<=1;j++){soft(p,0x598787,.22+j*.94,.63,-1.7,.925,.24,.8,.109);soft(p,0x416e70,.22+j*.94,.97,-2,.91,.64,.29,.13).rotation.x=-.15}
 for(let a of [-1,1]){soft(p,sofa,.22+a*1.55,.71,-1.75,.27,.55,1.05);let cushion=soft(p,a<0?gold:rust,.22+a*1.04,.97,-1.67,.58,.55,.25,.12);cushion.rotation.set(-.24,0,.23*a)}
 frame(p,.24,2.16,-2.93,1.97,1.23);clock(p,-1.51,2.38,-2.91,.31)
 lamp(p,2.16,0,-2.32,1.69);pot(p,3.05,0,-1.86,1.13)
 table(p,.08,.07,1.83,.94,.49);soft(p,leaf,-.37,.57,.05,.58,.07,.4).rotation.y=.24
 cy(p,cream,.49,.65,.14,.104,.22);cy(p,dark,.49,.763,.14,.09,.01);pot(p,.06,.55,-.17,.31)
 for(let c of [sofa,0x598787,0x416e70,0xf2c38d])mats.get(c).map=weave
 for(let j=0;j<3;j++)soft(p,[cream,0x607180,0xa2644b][j],-.4,.63+j*.046,.05,.51,.045,.33,.012).rotation.y=.29-j*.09
 let loop=new T.Mesh(new T.TorusGeometry(.065,.014,8,24),mats.get(cream));p.add(loop);loop.position.set(.59,.66,.14)
 for(let j=0;j<2;j++)frame(p,1.76+j*.52,2.43-j*.38,-2.927,.45,.62,photo(j?1:3))
 let shelf=group(p,3.62,0,.31);shelf.rotation.y=-Math.PI/2
 for(let a of [-1,1])b(shelf,oak,a*1.31,1.36,0,.074,2.72,.46)
 for(let j=0;j<6;j++)b(shelf,oak,0,.13+j*.502,0,2.69,.055,.45)
 for(let j=0;j<5;j++)for(let k=0;k<10;k++){
 let h=.26+.12*Math.abs(Math.sin(j*9+k));let x=-1.17+k*.13+(j%2)*1.19
 b(shelf,[rust,dark,leaf,cream,0x90674a,0x354854][(k+3*j)%6],x,.16+j*.502+h/2,.02,.109,h,.26)
 b(shelf,gold,x,.26+j*.502,.16,.1,.015,.01)}
 pot(shelf,.69,2.17,.01,.3);frame(shelf,-.63,1.86,.03,.39,.34)
 let rack=group(p,-2,0,-1.51);cy(rack,dark,0,.9,0,.044,1.8);cy(rack,dark,0,.045,0,.29,.09)
 for(let a of [-1,1])b(rack,dark,.12*a,1.56,0,.05,.52,.05).rotation.z=-a*.63
 cy(rack,0x493c40,.15,1.1,0,.24,.95,.55)
 let tv=group(p,2.34,0,4.39);tv.rotation.y=Math.PI;table(tv,0,0,1.75,.52,.52);soft(tv,black,0,1.16,0,1.67,.98,.12);b(tv,0x203348,0,1.16,.066,1.6,.89,.018);frame(tv,.61,.79,.17,.36,.4,photo(3))
 pot(p,-3.15,0,.83,.84)
 }else if(i===1){
 for(let j=-3;j<=2;j++){let x=j*.91;b(p,0x548076,x,.48,-2.53,.89,.95,.86);b(p,gold,x,.81,-2.08,.32,.04,.05);b(p,cream,x,2.39,-2.72,.89,.91,.52)}
 b(p,cream,-.46,1,-2.5,5.56,.11,.97);b(p,black,-.91,1.07,-2.46,1.3,.06,.71);cy(p,rust,-.91,1.28,-2.46,.32,.37)
 b(p,black,-2.62,1.42,-2.5,1.01,.69,.71);soft(p,0x253741,-2.71,1.41,-2.13,.71,.53,.05)
 for(let j=0;j<2;j++)cy(p,cream,-2.232,1.32+j*.22,-2.12,.062,.081).rotation.x=1.57
 for(let a of [-1,1])soft(p,dark,-.91+a*.37,1.33,-2.45,.21,.063,.13,.023)
 cy(p,dark,-.91,1.476,-2.46,.341,.054);cy(p,oak,-.91,1.531,-2.46,.078,.074)
 for(let j=0;j<3;j++)cy(p,dark,-1.19+j*.26,.856,-2.06,.048,.08).rotation.x=1.57
 b(p,black,1.27,1.53,-2.58,.057,.056,.38);cy(p,black,1.27,1.46,-2.41,.033,.161)
 for(let j=0;j<5;j++)o(p,j%2?rust:gold,.25+.18*Math.sin(j*3),1.026,.04+.18*Math.cos(j*3),.115)
 cy(p,leaf,.25,.927,.04,.216,.131,1.5)
 
 cy(p,cream,.18,1.29,-2.4,.18,.46,.7);b(p,0x709599,1.27,1.06,-2.48,.92,.025,.5);b(p,black,1.27,1.29,-2.77,.05,.54,.05)
 for(let a of [2.63,3.26]){b(p,0xdde4d9,a,1.23,-2.35,.614,2.46,1.09);b(p,black,2.945+(a-2.945)*.29,1.27,-1.77,.05,.69,.05)}
 table(p,.4,.05,2.34,1.21,.81,cream)
 for(let a of [-1,1])for(let j of [-1,1])chair(p,.4+j*.61,.05+a*.96,a>0?Math.PI:0)
 shadow(p,.4,0,3.1,2.7)
 for(let j=0;j<5;j++){let h=.23+j%3*.09;cy(p,[oak,cream,leaf][j%3],-.48+j*.28,1.06+h/2,-2.78,.098,h);cy(p,dark,-.48+j*.28,1.07+h,-2.78,.102,.04)}
 for(let j=0;j<5;j++)soft(p,[gold,leaf,rust][j%3],2.49+j%3*.22,2-j*.16,-1.79,.15,.15,.03,.012).rotation.z=Math.sin(j)*.23
 for(let j=0;j<8;j++)for(let k=0;k<4;k++)cy(p,0xe4a183,-.6+j*.28,.86,-.36+k*.27,.041,.01,1,6)
 b(p,leaf,1.31,.92,.11,.34,.12,.24)
 }else if(i===2){
 table(p,.78,-2.45,2.92,.6,.94);pot(p,1.7,.99,-2.44,.63)
 for(let j=0;j<4;j++)frame(p,-1.4+j*.68+(j>=2?1.2:0),2.13+Math.sin(j)*.25,-2.935,.49,.59,photo(1+j%3))
 for(let j=0;j<6;j++)soft(p,[rust,leaf,cream][j%3],-.3+j*.15,1.23,-2.43,.13,.48,.31,.02)
 for(let j=0;j<6;j++){let x=-.32+j*.37
 o(p,j<2?dark:j<4?rust:leaf,x,.12,-2.41,.14,.13,.28);o(p,0x322d30,x,.212,-2.49,.08,.046,.14);o(p,cream,x,.058,-2.41,.15,.044,.286)}
 soft(p,oak,.78,.41,-2.45,2.92,.054,.59,.025)
 
 frame(p,.2,2,-2.91,1.02,1.24,tex(c=>{c.fillStyle='#fff7de';c.fillRect(0,0,512,512);c.fillStyle='#a73824';c.font='bold 70px Arial';c.fillText('DEC',177,100);c.font='270px Arial';c.fillText('20',108,386)}))
 pot(p,-6.91,0,-1.83,1.25);pot(p,6.91,0,-1.83,.96)
 }else if(i===3){
 b(p,dark,.44,.68,-2.7,2.5,1.36,.14);b(p,cream,.44,.43,-1,2.43,.72,3.18);soft(p,0xb56346,.44,.79,-.47,2.46,.23,2.24,.11).material.map=weave;soft(p,0x4a716c,.44,.92,.16,2.5,.085,.62,.038);shadow(p,.44,-.9,3.7,4.9)
 for(let a of [-1,1])soft(p,cream,.44+a*.57,.92,-2.12,1,.26,.59,.13)
 table(p,2.28,-2.22,.87,.7,.67);clock(p,2.33,.98,-2.16,.23);table(p,-1.38,-2.22,.89,.7,.67);b(p,oak,-1.38,.92,-2.22,.66,.42,.31);clock(p,-1.48,.94,-2.04,.125)
 frame(p,.44,2.18,-2.91,1.6,1.12)
 for(let a of [-3.23,-2.38])b(p,oak,a,1.4,-2.41,.83,2.8,1)
 b(p,0xaac4c9,-2.38,1.39,-1.89,.7,2.43,.04);pot(p,3,0,.37,1)
 }else{
 // A screened utility loggia, separated from the wet area.
 for(let j=0;j<10;j++)b(p,0x4b6869,-3.01+j*.244,.61,3.96,.034,1.22,.035)
 b(p,0x435756,-1.92,1.24,3.96,2.33,.065,.07)
 for(let j=0;j<9;j++)b(p,0xd1b695,-3.88+j*.31,.025,2.24,.29,.05,3.49)
 for(let a of [-1,1]){b(p,cream,-2.65+a*1.26,1.55,.42,.072,3.1,.08)}
 b(p,cream,-2.65,3.06,.42,2.58,.08,.08)
 let pane=b(p,leaf,-3.24,1.5,.42,1.26,2.96,.042)
 pane.material=new T.MeshStandardMaterial({color:0xb2d3cc,transparent:true,opacity:.23,depthWrite:false})
 pot(p,-3.18,.06,3.24,1.15);pot(p,-2.49,.06,3.36,.77)
 for(let j=0;j<14;j++)b(p,0xe8eee1,-3.96+j*.61,1.56,-2.985,.019,3.1,.014)
 for(let j=0;j<7;j++)b(p,0xe8eee1,0,.31+j*.49,-2.985,8,.014,.016)
 for(let j=0;j<3;j++)soft(p,[cream,leaf,0xc69074][j],-2.72,1.43+j*.13,-2.16,1.02,.14,.67,.069)
 soft(p,cream,1.7,.42,-1.73,2.82,.84,1.4);soft(p,0x79c3c6,1.7,.85,-1.73,2.58,.03,1.19);cy(p,black,.5,1,-2.28,.04,.64)
 b(p,black,.5,1.29,-2.12,.074,.07,.31);cy(p,black,.5,1.24,-1.98,.043,.135)
 cy(p,dark,1.08,1.92,-2.8,.024,1.78);cy(p,black,1.08,2.77,-2.58,.027,.5).rotation.x=1.57;cy(p,black,1.08,2.71,-2.34,.19,.068)
 soft(p,cream,-2.61,.68,-2.27,1.43,1.36,1.33,.073);soft(p,black,-2.34,1.237,-1.589,.68,.147,.054,.022);cy(p,oak,-3.08,1.22,-1.58,.102,.064).rotation.x=1.57;for(let [r,z,c] of [[.51,-1.59,black],[.41,-1.56,0x507580]])cy(p,c,-2.61,.66,z,r,.06).rotation.x=1.57
 cy(p,cream,-.89,.24,-1.86,.24,.48,1.44,32);soft(p,cream,-.89,.79,-2.26,.77,.83,.28)
 o(p,cream,-.89,.54,-1.78,.409,.164,.54);o(p,0x94b4b0,-.89,.662,-1.78,.288,.054,.395)
 soft(p,cream,-.89,.94,-2.068,.68,.83,.096,.048)
 cy(p,black,-.89,1.218,-2.26,.058,.013)
 b(p,0x62918c,1.52,.02,-.27,2,.039,.9)
 for(let j=0;j<12;j++)b(p,0x8bb6ad,.68+j*.15,.042,-.27,.02,.01,.81)
 for(let j=0;j<3;j++){cy(p,[leaf,cream,rust][j],2.29+j*.18,1.012,-2.31,.077,.328);cy(p,dark,2.29+j*.18,1.2,-2.31,.046,.078)}
 
 pot(p,2.71,0,1.26,.74)
 }
}
let daylight=2.4,activeRoom=0,night=false
export function lighting(zone,r,on,closed){
 activeRoom=zone;night=r>5
 sky.color.set(night?0xabc5fb:r>=4?0xffd5b3:0xfff9f1)
 sun.color.set(night?0xadcaff:r>=4?0xff9949:0xffe4bd);daylight=night?.73:r>=4?2.55:2.36
 let center=new V(4,0,6.7)
 sun.position.copy(center).add(new V(-21,14,9));sun.target.position.copy(center)
 curtains.forEach((c,i)=>{c.to=closed[i]?1:0;c.on=on[i]?1:0;c.view.material.color.set(night?0x486183:r>=4?0xffb165:0xfff9ed)})
 gl.shadowMap.needsUpdate=true
}
let lastShade=0,seen=0,cut=Array(5).fill(false),song=false,gesture=0,care=true
export function feedback(i,music,power,at,kind){
 song=music;cut[i]=power
 if(kind){gesture=at;care=kind==='care'}
}
export function resetPower(){cut.fill(false);song=false}

export function animate(t,dt){
 for(let {i,a,leafDoor} of panels){
 let dist=Math.min(rigPos.distanceTo(place(i,0,2.65,4.8)),actor.distanceTo(place(i,0,0,4.8)))
 let u=storm?1:T.MathUtils.smoothstep(3.15-dist,0,1.47)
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
 lights[i].intensity+=((c.on?14:night?3.5:i===2?3:0)-lights[i].intensity)*(1-Math.exp(-dt*6))
 c.bulb.material.emissive.set(0xffcf8c).multiplyScalar(lights[i].intensity*.13)
 if(i===0){sun.intensity=daylight;sky.intensity=night?1.07:1.39}
 if(c.day)c.day.intensity=(night?1.1:7.8)*(1-.96*f)
 }
 if(t-lastShade>.12){gl.shadowMap.needsUpdate=true;lastShade=t}
}
const mom=group(scene),body=group(mom,0,.66),skin=0xe4a47d,hair=0x6b6466,arms=[],feet=[]
for(let a of [-1,1]){
 let leg=group(mom,.115*a,.71);feet.push(leg);cy(leg,0x454453,0,-.32,0,.1,.6,1.12);o(leg,dark,0,-.63,.053,.12,.09,.18)
 let arm=group(body,.257*a,.55);arms.push(arm);cy(arm,rust,0,-.19,0,.091,.4,1.1);o(arm,skin,0,-.45,.06,.083,.115,.092)
}
cy(body,rust,0,.23,0,.314,.69,.74,32);cy(body,0x394d57,0,-.18,0,.33,.31,.83);o(body,rust,0,.503,0,.29,.137,.26);cy(body,0xcd754c,0,.59,0,.158,.095,.7);cy(body,skin,0,.65,0,.115,.1)
for(let i=0;i<4;i++)o(body,gold,0,.42-i*.117,.26+i*.015,.023)
shadow(mom,0,0,.85,.62,.052)
let eyes=[];let head=group(body,0,.91,.035)
o(head,skin,0,0,0,.257,.277,.239);o(head,hair,0,.107,-.086,.301,.26,.27);o(head,hair,0,.21,-.25,.167)
for(let a of [-1,1]){
 o(head,skin,a*.24,-.019,.024,.042,.07,.052);o(head,0x96908b,a*.154,.182,.084,.151,.115,.126).rotation.z=a*-.59;o(head,0x96908b,a*.238,.074,.03,.058,.125,.108);o(head,gold,a*.254,-.08,.041,.022);o(head,0xd78069,a*.141,-.066,.188,.052,.024,.021)
 eyes.push(o(head,black,a*.093,0,.218,.018,.028,.017));o(head,cream,a*.093+.003,.01,.235,.005);o(head,hair,a*.092,.076,.219,.044,.008,.009).rotation.z=a*.13
 let ring=new T.Mesh(new T.TorusGeometry(.078,.009,6,18),mats.get(dark));head.add(ring);ring.position.set(a*.094,0,.24)
}
b(head,dark,0,0,.24,.039,.012,.011);o(head,skin,0,-.042,.239,.029);b(head,0x994c3a,0,-.103,.21,.075,.013,.014)
export const actor=new V()
let route:V[]=[],facing=0,lastEvent=null,stride=0
export const walking=()=>route.length>0
export function moveMother(e,instant=false){
 route=walkRoute(instant?null:lastEvent,e);lastEvent=e
 if(instant){actor.copy(route.pop());facing=e.zone>=3?Math.PI:0}
}
export function mother(id,t,dt,title=false,pace=1){
 let walk=walking()
 if(walk&&!title){
 let amount=dt*1.52*pace
 while(route.length&&amount>0){
 let d=route[0].clone().sub(actor),len=d.length()
 if(len<.001){route.shift();continue}
 let dist=Math.min(amount,len)
 actor.addScaledVector(d,dist/len);amount-=dist;stride+=dist*5.7
 let a=Math.atan2(d.x,d.z)-facing
 facing+=Math.atan2(Math.sin(a),Math.cos(a))*(1-Math.exp(-dt*14))
 if(dist===len)route.shift()
 }
 }
 if(title){mom.position.set(1.25,0,-.42);mom.rotation.y=-.68;walk=false}
 else {
 mom.position.copy(actor)
 if(!walk){
 let a=(lastEvent?.zone>=3?Math.PI:0)+(id===11?1.34:id===19?1.33+.66*Math.sin(t*1.4):id===35?-.59:[1,2,3,22].includes(id)?-1.39:lastEvent?.zone===1?.72:-.58)
 facing+=Math.atan2(Math.sin(a-facing),Math.cos(a-facing))*(1-Math.exp(-dt*5))
 }
 mom.rotation.y=facing
 }
 const panic=!walk&&[13,14,40,41,47,48].includes(id),cook=!walk&&[2,3,5,10,17,26].includes(id)
 let phase=Math.sin(walk?stride:t*(panic?7:3))
 feet.forEach((f,i)=>{f.rotation.x=walk?phase*(i?1:-1)*.46:0;f.position.y=.71+(walk?.04*Math.max(0,(i?1:-1)*Math.cos(stride)):0)})
 body.rotation.x=cook?.24:.07;body.position.y=.66+(walk?.035*Math.abs(phase):.01*Math.sin(t*2))
 head.rotation.x=id===11?.31:walk?.09:.063*Math.sin(t*1.73)+(title?.18:-.12)
 eyes.forEach(m=>m.scale.y=.028*(1-.94*Math.pow(Math.max(0,Math.cos(t*1.74)),160)))
 head.rotation.y=.15*Math.sin(t)
 arms.forEach((a,i)=>{a.rotation.x=walk?phase*(i?.45:-.45):panic?-1.61+phase*.3:id===49&&i===0?-2.15:id===37?-1.15:id===32&&i===0?-1.8:cook?-1.2+phase*(i?.3:-.2):-.36+.1*Math.sin(t+i);a.rotation.z=(i?1:-1)*.19})
 body.rotation.z=song||title?.034*Math.sin(t*2.2):0;head.rotation.z=body.rotation.z*2
 if(!walk&&t-gesture<1.9&&!title&&gesture>0){
 let f=Math.sin((t-gesture)*Math.PI/1.9)
 head.rotation.x+=f*(care?.22:.45);arms[0].rotation.x-=f*(care?1.32:.38)
 }
 return mom.position.clone().add(new V(0,1.51,0))
}
const props=group(scene),pool=new Map()
function photo(count){
 return tex(c=>{
 c.fillStyle='#e5bb88';c.fillRect(0,0,512,512)
 c.fillStyle='#829b85';c.fillRect(0,0,512,265)
 for(let j=0;j<count;j++){
 let x=count===1?255:102+j*149,y=211+j%2*63
 c.fillStyle=['#295758','#dec47e','#a85335'][j];c.beginPath();c.ellipse(x,y+222,105,160,0,0,7);c.fill()
 c.fillStyle=j==2?'#c6c2ae':'#3e332e';c.beginPath();c.arc(x,y,72,0,7);c.fill()
 c.fillStyle='#f3c694';c.beginPath();c.arc(x,y+18,61,0,7);c.fill()
 for(let a of [-1,1]){c.fillStyle='#483332';c.fillRect(x+a*22,y+12,7,9)}
 }
 })
}
const family=photo(3),son=photo(1)
const writing=['关火','吃药','钥匙'].map((label,i)=>tex(c=>{
 c.fillStyle=['#f9db92','#ffe9b5','#f6bf9c'][i];c.fillRect(0,0,512,512)
 c.font='bold 205px STKaiti,serif';c.fillStyle=i===0?'#9f2919':'#372b22';c.textAlign='center';c.fillText(label,256,303)
 c.font='bold 56px Arial';c.fillText(['STOVE','PILLS','KEYS'][i],256,408)}))
function item(g,id){
 if(id===22){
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
 else if(id===-2){cy(g,gold,-.22,.06,0,.14,.08);b(g,gold,.12,.06,0,.53,.08,.083);b(g,gold,.33,.06,.093,.075,.08,.2)}
 else if(id===37){b(g,leaf,0,.37,0,.57,.74,.14);for(let a of [-1,1])b(g,leaf,a*.37,.52,0,.21,.42,.16).rotation.z=a*.4;b(g,cream,.13,.44,.08,.15,.1,.01)}
 else if(id===39){clock(g,0,.33,0,.32);for(let a of [-1,1])o(g,rust,a*.24,.6,0,.126,.095,.09)}
 else if(id===35){for(let j=0;j<6;j++){
 let note=group(g,(j%3-1)*.28,.25+Math.floor(j/3)*.3,.01+j*.002)
 note.rotation.z=Math.sin(j*3.71)*.14
 b(note,0xffda69,0,0,0,.27,.28,.022)
 flat(note,writing[j%3],0,0,.014,.251,.262,.005)
 b(note,0xdbc7a1,0,.139,.02,.084,.03,.007)
 }}
 else if(id===34){for(let a of [-1,1])for(let j of [-1,1]){cy(g,cream,a*.59,.093,j*.378,.122,.151,1.56);cy(g,0xe6b563,a*.59,.172,j*.378,.16,.017);for(let k of [0,.044])b(g,dark,a*.59+.24+k,.035,j*.378,.019,.019,.33)}cy(g,rust,0,.05,0,.31,.1)}
 else if(id===32){cy(g,black,0,1.25,0,.94,.39,.11,10);cy(g,dark,0,.54,0,.024,1.09)}
 else if([5,20,27,31].includes(id)){cy(g,id===27?cream:0x2fada5,0,.31,0,.19,.61,.79);cy(g,cream,0,.66,0,.093,.14)}
 else if([30,36,45,25,22,38].includes(id)){b(g,oak,0,.28,0,.74,.55,.34);b(g,dark,0,.58,0,.25,.07,.09);for(let a of [-1,1])b(g,dark,a*.22,.28,0,.064,.58,.36)}
 else if(id===23||id===7||id===54){chair(g,0,0);if(id!==54)chair(g,0,.05).position.y=.54}
 else if(id===49){cy(g,0xd89241,0,.26,0,.29,.08).rotation.x=1.57;for(let j=0;j<7;j++)o(g,dark,.19*Math.sin(j*4),.26+.18*Math.cos(j*4),.05,.03)}
 else if([4,50].includes(id)){for(let j=0;j<11;j++)o(g,id===4?0x80cacf:cream,Math.sin(j)*.21,.01,j*.24,id===4?.61:.09,.018,.17)}
 else if(id===1){
 for(let j=0;j<15;j++){
 let ray=b(g,cream,0,0,0,.014,.15,.012);ray.material=new T.MeshBasicMaterial({color:j%3?0xffe592:0xc3f4ff});ray.castShadow=false
 }
 let electric=new T.PointLight(0x85dfff,1.7,1.8);electric.position.set(-.11,.14,.21);g.add(electric)
 }
 else if(id===51){
 for(let j=0;j<2;j++){let boot=group(g);boot.rotation.z=j*Math.PI;o(boot,dark,.18,0,0,.09,.21,.087);o(boot,black,.18,-.04,.04,.083,.16,.065)}
 }
 else if([2,3,28].includes(id)){for(let i=0;i<9;i++)o(g,id===1?0x65dfff:id===3?0x473e42:0xe5ded2,Math.sin(i*5)*.23,i*.14,Math.cos(i)*.18,.1+i*.019)}
 else if([6,24,29,33,46].includes(id)){for(let i=0;i<21;i++)b(g,id===33?rust:[cream,gold,leaf,rust][i%4],Math.sin(i*4)*.56,.05+i*.004,Math.cos(i)*.32,.11,.048,.087).rotation.y=i}
 else if(id===13||id===41||id===48){b(g,id===48?0xb5a693:0xb2cdd0,0,.5,0,.69,.95,.046)}
 else if(id===12){o(g,0xffe5ad,0,0,0,1.15,.014,.69)}
 else if(id===17){for(let a of [-1,1])o(g,0x403931,a*.14,.025,0,.046)}
 else if(id===14){o(g,0x45302c,0,.02,0,.31,.014,1.32).rotation.y=-.65}
 else if(id===10){b(g,0xbbbdb8,0,.19,0,.39,.24,.046);b(g,dark,.34,.28,0,.3,.06,.056)}
 else if([15,18,26,42,44].includes(id)){cy(g,cream,0,.15,0,.14,.29,1.24);cy(g,oak,0,.3,0,.16,.02)}
 else if(id===16||id===21||id===47)b(g,0xe6aa77,0,.47,0,1.2,.96,.22).rotation.z=.1
}
export function show(list,t){
 storm=list.some(e=>e.id===54)
 for(let g of pool.values())g.visible=false
 for(let e of list){
 let {id,zone}=e,g=pool.get(id)
 if(!g){g=group(props);if(id===39){for(let a=-2;a<=2;a++){let q=group(g,a*.409);q.scale.setScalar(.55);item(q,id)}}else item(g,id);pool.set(id,g)}
 g.visible=true
 let pos=({22:[2.94,1.18,-1.69],30:[-1.51,0,1.13],36:[-3.18,.59,3.24],38:[-3.18,0,-2.74],27:[-.89,.71,-1.74],16:[-2.38,.84,-1.78],4:[.74,.03,-1.38],20:[-.96,.72,-1.43],26:[-.91,1.48,-2.43],48:[1.2,.76,.79],12:[.31,.05,1.41],13:[-2.4,.93,-1.81],19:[4,.07,-.02],1:[-2.61,1.29,-2.035],2:[-.91,1.49,-2.43],3:[-.91,1.49,-2.43],7:[-1.64,0,0],14:[-1.53,0,-.43],23:[-2.81,0,-1.75],32:[1.7,1.18,.4],35:[-1.97,1.12,-2.77],37:[2.03,.84,-.15],39:[.4,.96,-.39],49:[1.21,1.52,.88],51:[-2.61,.36,-1.43]})[id]||[[0,.55,.04],[.41,.87,.06],[0,.014,-.52],[.4,.94,-.31],[0,.02,-.24]][zone]
 if(id!==49&&g.parent!==rooms[zone])rooms[zone].add(g);g.position.set(pos[0],pos[1],zone===2&&pos[2]>-1?-1.54:pos[2])
 if(id===1)g.children.forEach((m,j)=>{
 let a=j*2.4,u=(t*1.8+j*.21)%1
 if(m.isLight){m.intensity=1.15+.7*Math.sin(t*11);return}
 m.position.set(-.06+Math.sin(a)*u*.45,.11+Math.cos(a)*u*.29,.09+u*.31)
 m.rotation.z=-a;m.scale.y=.13*(1-u)+.03
 })
 if(id===51){g.rotation.z=t*3;g.position.y=.68}
 if(id===4)g.scale.setScalar(.87+.08*Math.sin(t*1.5))
 if(id===32){g.position.set(1.39,1.05,.43);g.scale.set(.78,.85,.78);g.rotation.z=.21}
 if(id===35)g.position.x=-1.86
 if(id===37){g.position.set(1.68,.83,.21);g.scale.setScalar(.83);g.rotation.y=-.52}
 if(id===21){g.position.set(2,.49,.08);g.scale.set(.65,1,.83);g.rotation.z=0}
 if(id===48){g.position.set(1.19,1.5,.64);g.rotation.z=.32}
 if(id===41)g.visible=false
 if(id===49){
 let hand=arms[0]
 if(g.parent!==hand)hand.add(g)
 g.position.set(0,-.47,.148);g.rotation.x=2.15;g.scale.setScalar(.42)
 }
 if([2,3,28].includes(id))g.children.forEach((m,i)=>{m.position.y=(t*(id===1?3:.71)+i*.15)%1.37;m.scale.setScalar(id===1?.062:.16+m.position.y*.1)})
 e.point=g.position.clone();e.point.y+=id===35?.47:.31
 if(id===19)e.point.set(3.82,1.18,.15)
 else if(id===11)e.point.set(-2.96,.19,-2.1)
 else if(!g.children.length)e.point.set((id===8?-2.64:zone===1?-1.47:1.4),1.16,id===8?-2:.05)
 if(zone===2&&id!==19&&e.point.z>-.5)e.point.z=-1.3
 if(id===9)e.point.set(-2.91,1.18,1.63)
 e.point=place(zone,e.point.x,e.point.y,e.point.z)
 }
}
const hall=new T.Scene(),stands=[]
hall.background=new T.Color(0xeee7d9);hall.fog=new T.Fog(0xeee7d9,4,14)
hall.add(new T.HemisphereLight(0xffffff,0xffdfbf,2.3));let beam=new T.DirectionalLight(0xffeeba,2);beam.position.set(4,5,2);hall.add(beam)
b(hall,cream,0,-.06,0,20,.1,30)
for(let j=0;j<10;j++)for(let a of [-1,1])b(hall,cream,4.5*a,2.5,3-j*1.8,.43,5,.44)
for(let i=-1;i<=1;i++){let p=group(hall,i*2.6,0,0);cy(p,0xcfaf89,0,.41,0,.82,.82);cy(p,cream,0,.86,0,.89,.12);stands.push(group(p,0,.93))}
export function corridor(n,answer){
 let id=[-1,-2,37,39,35,34][n]
 stands.forEach((p,i)=>{p.clear();p.scale.setScalar(1);item(p,id);p.rotation.y=i===answer?-.21:.09*i
 if(i===answer){if(n===0)frame(p,.38,.18,.15,.27,.32,son);if(n===1)b(p,rust,-.34,.07,.16,.065,.065,.48);if(n===2)b(p,gold,-.14,.23,.09,.15,.16,.025);if(n===3)b(p,rust,.22,.18,.36,.22,.16,.012);if(n===4)item(group(p,.19,.49,.06),35)}
 else{if(n===5)p.children.slice((i<answer?i:i-1)===0?4:8).forEach(m=>m.visible=false);if(n===4)p.children.slice(4+i*4).forEach(m=>m.visible=false);if(n===1)p.scale.setScalar(.75+i*.22);if(n===0||n===2||n===3)p.scale.setScalar(.81+i*.15)}
 })
 cam.position.set(0,1.62,5);cam.lookAt(0,1.27,0);cam.fov=47;cam.updateProjectionMatrix()
}
export function draw(memory=false){gl.render(memory?hall:scene,overhead&&!memory?mapCam:cam)}

