import * as T from 'three'
export const scene=new T.Scene(),cam=new T.PerspectiveCamera(54,1,.035,62),gl=new T.WebGLRenderer({antialias:true})
document.body.prepend(gl.domElement)
gl.shadowMap.enabled=true;gl.shadowMap.type=T.PCFShadowMap;gl.shadowMap.autoUpdate=false
const resize=()=>{cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix();gl.setPixelRatio(Math.min(1.6,devicePixelRatio));gl.setSize(innerWidth,innerHeight)}
resize();window.addEventListener('resize',resize)
scene.background=new T.Color(0xffe3ac)
const sky=new T.HemisphereLight(0xfff5e6,0xffc9ae,1.65),sun=new T.DirectionalLight(0xffdfaa,2.4)
scene.add(sky,sun,sun.target);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048)
Object.assign(sun.shadow.camera,{left:-6,right:6,top:6,bottom:-6,near:.1,far:28});sun.shadow.normalBias=.012;sun.shadow.bias=-.00018
const cube=new T.BoxGeometry(),orb=new T.DodecahedronGeometry(1,0),mats=new Map(),cyls=new Map()
const cream=0xffebcb,oak=0xac6947,dark=0x57382f,black=0x292c31,leaf=0x427966,gold=0xe4a14c,rust=0xb95232
function group(p,x=0,y=0,z=0){let g=new T.Group();p.add(g);g.position.set(x,y,z);return g}
function mesh(p,geo,c,x,y,z,w,h,d){
 if(!mats.has(c))mats.set(c,c.isTexture?new T.MeshBasicMaterial({map:c}):new T.MeshStandardMaterial({color:c,flatShading:true}))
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
const art=tex(c=>{
 c.fillStyle='#ffe3b0';c.fillRect(0,0,512,512);c.fillStyle='#ef7850';c.beginPath();c.arc(320,166,87,0,7);c.fill()
 for(let j=0;j<4;j++){c.fillStyle=['#dcab70','#a4a478','#4b8175','#285058'][j];c.beginPath();for(let x=-5;x<=520;x++)c.lineTo(x,245+j*60+Math.sin(x/105+j*2)*50+Math.sin(x/42)*15);c.lineTo(520,520);c.lineTo(0,520);c.fill()}
})
function frame(p,x,y,z,w,h,t=art){b(p,dark,x,y,z,w,h,.07);b(p,cream,x,y,z+.04,w-.055,h-.055,.02);flat(p,t,x,y,z+.055,w*.84,h*.84,.015)}
function pot(p,x,y,z,s){
 let g=group(p,x,y,z);g.scale.setScalar(s);cy(g,0xc76c45,0,.21,0,.19,.42,1.32);cy(g,dark,0,.425,0,.21,.02)
 for(let i=0;i<13;i++){let a=i*2.4,h=.38+i%5*.15,r=.15+i%3*.12
 let branch=group(g);branch.rotation.y=a;b(branch,leaf,r/2,.42+h/2,0,.015,h,.016).rotation.z=-r/h
 o(branch,[leaf,0x71944d,0x305d43,0xa7ad53][i%4],r,.42+h,0,.14,.32,.1).rotation.z=-.5-i%3*.29}
}
function legs(p,x,z,w,d,h,c=dark){for(let a of [-1,1])for(let j of [-1,1])b(p,c,x+a*w*.43,h/2,z+j*d*.4,.07,h,.07)}
function table(p,x,z,w,d,h,c=oak){legs(p,x,z,w,d,h);b(p,c,x,h,z,w,.09,d)}
function chair(p,x,z,a=0){let g=group(p,x,0,z);g.rotation.y=a;table(g,0,0,.51,.48,.46);b(g,oak,0,.73,-.21,.49,.52,.065);b(g,cream,0,.5,0,.46,.06,.42);return g}
function lamp(p,x,y,z,h){cy(p,dark,x,y+.04,z,.23,.08);cy(p,gold,x,y+h*.48,z,.026,h*.94);cy(p,0xffdfa2,x,y+h,z,.32,.39,.63,10)}
function clock(p,x,y,z,r){for(let [dz,c,s] of [[0,dark,1],[.025,cream,.89]])cy(p,c,x,y,z+dz,r*s,.04,1,32).rotation.x=Math.PI/2
 for(let a of [-.8,1.45])b(p,black,x+Math.sin(a)*r*.3,y+Math.cos(a)*r*.3,z+.057,.025,r*.69,.02).rotation.z=-a}
function door(p,x,c){b(p,dark,x,1.17,-2.96,1.51,2.36,.09);b(p,c,x,1.15,-2.9,1.4,2.3,.06);o(p,gold,x+.52,1,-2.81,.065)}
const rooms=[],curtains=[],lights=[]
export const rail=new T.CatmullRomCurve3([0,1,2,3,4].map(i=>new T.Vector3(i*8,2.65,3.32)))
for(let i=0;i<5;i++){
 let p=group(scene,i*8);rooms.push(p)
 let wall=[0xeac59a,0xdad6ad,0xf1d7bb,0xc1c3ac,0xa2c6c4][i]
 for(let j=0;j<26;j++)b(p,[0xbd8057,0xbe8054,0xd39865,0xc68b5b,0xc28a62][(j*7)%5],0,-.045,-2.85+.3*j,8,.09,.298)
 b(p,wall,0,1.8,-3.08,8,3.6,.16);b(p,wall,0,1.8,4.82,8,3.6,.16);b(p,oak,0,.075,-2.97,8,.15,.06)
 flat(p,cream,0,3.62,.86,8,.05,7.8)
 for(let side of [-1,1]){
 let x=side*3.97
 for(let [z,w] of [[-2.62,.76],[2.18,.62],[4.46,.68]])b(p,wall,x,1.8,z,.07,3.6,w)
 b(p,wall,x,.28,-.18,.08,.56,4.15);b(p,wall,x,3.32,-.18,.08,.56,4.15)
 for(let z of [-2.23,-.9,.45,1.86])b(p,cream,x,1.78,z,.1,2.5,.065)
 b(p,cream,x,.56,-.18,.25,.1,4.18)
 if(i===0&&side<0||i===4&&side>0)b(p,wall,x,1.8,3.3,.1,3.6,1.7)
 }
 // sunlit window with courtyard trees
 let view=flat(p,0xffffff,3.9,1.8,-.18,.018,2.5,4.1);view.material=new T.MeshBasicMaterial({color:0xffefc5});view.receiveShadow=false
 for(let j=0;j<10;j++){let m=o(p,j%2?0xb8bd66:0x93a964,3.85,.57+.25*Math.sin(j*4),-2+j*.4,.07,.6,.46);m.castShadow=false}
 let folds=[]
 for(let a of [-1,1])for(let j=0;j<7;j++){let m=b(p,j%2?0xb1623d:0xcb7950,3.74-j%2*.058,1.76,0,.09,2.93,.15);folds.push({m,a,j})}
 curtains.push({folds,view})
 let light=new T.PointLight(0xffda98,0,8,1.5);p.add(light);light.position.set(0,3,.2);lights.push(light)
 if(!i){
 door(p,-2.93,0x885136);b(p,black,-2.93,.018,-2,1.4,.036,.79)
 for(let [w,d,c,y] of [[4.5,2.86,0xc4784a,.009],[4.34,2.7,0xf5ce95,.015],[4.19,2.56,0xb95e39,.02],[4.1,2.46,0xf2c38d,.024]])b(p,c,.2,y,.12,w,.009,d)
 for(let j=-4;j<=4;j++)for(let a of [-1,1])b(p,0xc9835b,.2+j*.44,.033,.12+a*.99,.16,.006,.16).rotation.y=.785
 let sofa=0x42736b
 b(p,sofa,.22,.38,-1.77,3.26,.52,1.07);b(p,0x355e59,.22,.77,-2.21,3.24,.91,.29)
 for(let j=-1;j<=1;j++){b(p,0x669487,.22+j*.94,.63,-1.7,.925,.2,.8);b(p,0x548578,.22+j*.94,.97,-2,.91,.61,.23).rotation.x=-.15}
 for(let a of [-1,1]){b(p,sofa,.22+a*1.55,.71,-1.75,.27,.55,1.05);let cushion=b(p,a<0?gold:rust,.22+a*1.04,.97,-1.67,.57,.53,.21);cushion.rotation.set(-.24,0,.23*a)}
 frame(p,.24,2.16,-2.93,1.97,1.23);clock(p,-1.51,2.38,-2.91,.31)
 lamp(p,2.16,0,-2.32,1.69);pot(p,3.05,0,-1.86,1.13)
 table(p,.08,.07,1.83,.94,.49);b(p,leaf,-.37,.57,.05,.58,.07,.4).rotation.y=.24
 cy(p,cream,.49,.65,.14,.104,.22);cy(p,dark,.49,.763,.14,.09,.01);pot(p,.06,.55,-.17,.31)
 let rack=group(p,-2,0,-1.51);cy(rack,dark,0,.9,0,.044,1.8);cy(rack,dark,0,.045,0,.29,.09)
 for(let a of [-1,1])b(rack,dark,.12*a,1.56,0,.05,.52,.05).rotation.z=-a*.63
 cy(rack,0x493c40,.15,1.1,0,.24,.95,.55)
 let tv=group(p,-3.39,0,.23);tv.rotation.y=Math.PI/2;table(tv,0,0,1.75,.52,.52);b(tv,black,0,1.16,0,1.67,.98,.12);frame(tv,.61,.79,.17,.36,.4)
 pot(p,3.15,0,1.57,.83)
 }else if(i===1){
 for(let j=-3;j<=2;j++){let x=j*.91;b(p,0x548076,x,.48,-2.53,.89,.95,.86);b(p,gold,x,.81,-2.08,.32,.04,.05);b(p,cream,x,2.39,-2.72,.89,.91,.52)}
 b(p,cream,-.46,1,-2.5,5.56,.11,.97);b(p,black,-.91,1.07,-2.46,1.3,.06,.71);cy(p,rust,-.91,1.28,-2.46,.32,.37)
 b(p,black,-2.62,1.42,-2.5,1.01,.69,.71);b(p,0x6a8988,-2.71,1.41,-2.13,.71,.53,.05)
 cy(p,cream,.18,1.29,-2.4,.18,.46,.7);b(p,0x709599,1.27,1.06,-2.48,.92,.025,.5);b(p,black,1.27,1.29,-2.77,.05,.54,.05)
 for(let a of [2.63,3.26]){b(p,0xdde4d9,a,1.23,-2.35,.614,2.46,1.09);b(p,black,2.945+(a-2.945)*.29,1.27,-1.77,.05,.69,.05)}
 table(p,.4,.05,2.34,1.21,.81,cream)
 for(let a of [-1,1])for(let j of [-1,1])chair(p,.4+j*.61,.05+a*.96,a>0?Math.PI:0)
 for(let j=0;j<8;j++)for(let k=0;k<4;k++)cy(p,0xe4a183,-.6+j*.28,.86,-.36+k*.27,.041,.01,1,6)
 b(p,leaf,1.31,.92,.11,.34,.12,.24)
 }else if(i===2){
 door(p,-2,wall);table(p,.78,-2.45,2.92,.6,.94);pot(p,1.7,.99,-2.44,.63)
 for(let j=0;j<7;j++)o(p,j%2?dark:rust,-.34+j*.36,.12,-2.41,.14,.13,.28)
 frame(p,.2,2,-2.91,1.02,1.24,tex(c=>{c.fillStyle='#fff7de';c.fillRect(0,0,512,512);c.fillStyle='#a73824';c.font='bold 70px Arial';c.fillText('DEC',177,100);c.font='270px Arial';c.fillText('20',108,386)}))
 pot(p,2.86,0,-.86,1.4)
 }else if(i===3){
 b(p,dark,.44,.68,-2.7,2.5,1.36,.14);b(p,cream,.44,.43,-1,2.43,.72,3.18);b(p,0xb56346,.44,.79,-.47,2.46,.23,2.24)
 for(let a of [-1,1])b(p,cream,.44+a*.57,.92,-2.12,1,.26,.59)
 table(p,2.28,-2.22,.87,.7,.67);clock(p,2.33,.98,-2.16,.23);table(p,-1.38,-2.22,.89,.7,.67);b(p,oak,-1.38,.92,-2.22,.66,.42,.31);clock(p,-1.48,.94,-2.04,.125)
 frame(p,.44,2.18,-2.91,1.6,1.12)
 for(let a of [-3.23,-2.38])b(p,oak,a,1.4,-2.41,.83,2.8,1)
 b(p,0xaac4c9,-2.38,1.39,-1.89,.7,2.43,.04);pot(p,3,0,.37,1)
 }else{
 b(p,cream,1.7,.42,-1.73,2.82,.84,1.4);b(p,0x79c3c6,1.7,.85,-1.73,2.58,.03,1.19);cy(p,black,.5,1,-2.28,.04,.64)
 b(p,cream,-2.61,.68,-2.27,1.43,1.36,1.33);for(let [r,z,c] of [[.51,-1.59,black],[.41,-1.56,0x507580]])cy(p,c,-2.61,.66,z,r,.06).rotation.x=1.57
 cy(p,cream,-.89,.35,-1.86,.29,.7,1.5);b(p,cream,-.89,.79,-2.26,.77,.83,.28)
 for(let j=0;j<12;j++)b(p,dark,3.21,.62,-2+j*.34,.049,1.25,.05);b(p,dark,3.21,1.26,-.13,.09,.08,4);pot(p,2.71,0,1.26,.74)
 }
}
export function lighting(zone,r,on,closed){
 sky.intensity=[1.68,1.8,1.94,1.72,1.48,1.36,1.29,1.25][r]
 sky.color.set(r>5?0xaccbff:r>=4?0xffd5b3:0xfff5e6)
 sun.color.set(r>5?0xadcaff:r>=4?0xff9949:0xffdfa9);sun.intensity=r>5?.85:r>=4?2.5:2.14
 sun.position.set(zone*8+8,4.6,3.9);sun.target.position.set(zone*8,0,-.4)
 rooms.forEach((p,i)=>{p.visible=Math.abs(i-zone)<=1;lights[i].intensity=on[i]?9:r>5?3:0
 curtains[i].view.material.color.set(r>5?0x486183:r>=4?0xffb165:0xffefc5)
 curtains[i].folds.forEach(({m,a,j})=>{m.position.z=-.18+a*(2-j*(closed[i]?.305:.073));m.scale.z=closed[i]?.33:.15})})
 gl.shadowMap.needsUpdate=true
}
const mom=group(scene),body=group(mom,0,.66),skin=0xe4a47d,hair=0x736963,arms=[],feet=[]
for(let a of [-1,1]){
 let leg=group(mom,.115*a,.71);feet.push(leg);cy(leg,0x454453,0,-.32,0,.1,.6,1.12);o(leg,dark,0,-.63,.053,.12,.09,.18)
 let arm=group(body,.257*a,.55);arms.push(arm);cy(arm,rust,0,-.19,0,.091,.4,1.1);o(arm,skin,0,-.45,.06,.083,.115,.092)
}
cy(body,rust,0,.23,0,.314,.69,.74);cy(body,0xcd754c,0,.59,0,.158,.095,.7);cy(body,skin,0,.65,0,.115,.1)
for(let i=0;i<4;i++)o(body,gold,0,.42-i*.117,.26+i*.015,.023)
let head=group(body,0,.91,.035)
o(head,skin,0,0,0,.257,.277,.239);o(head,hair,0,.107,-.086,.301,.26,.27);o(head,hair,0,.21,-.25,.167)
for(let a of [-1,1]){
 o(head,skin,a*.24,-.019,.024,.042,.07,.052);o(head,0xbfb2a2,a*.187,.15,.092,.116,.134,.109)
 o(head,black,a*.093,0,.218,.018,.028,.017)
 let ring=new T.Mesh(new T.TorusGeometry(.078,.009,6,18),mats.get(dark));head.add(ring);ring.position.set(a*.094,0,.24)
}
b(head,dark,0,0,.24,.039,.012,.011);o(head,skin,0,-.042,.239,.029);b(head,0x994c3a,0,-.103,.21,.075,.013,.014)
export function mother(zone,id,t,title=false){
 mom.visible=true
 let walk=[8,19,32,40,50].includes(id),sit=[30,37,43,53].includes(id),panic=[13,14,40,41,47,48].includes(id),still=[11,44].includes(id),cook=[2,3,5,10,17,26].includes(id)
 let phase=Math.sin(t*(panic?9:4))
 mom.position.set(zone*8+(zone===0?1.69:zone===1?-1.47:zone===3?2.18:1.21)+(walk?.48*Math.sin(t*1.9):0),sit?-.21:0,zone===0?.41:zone===1?-.49:-.68)
 if(title)mom.position.set(1.49,0,.1)
 if(id===11)mom.position.set(-2.49,0,-.75)
 if(id===8)mom.position.set(-2.7,0,-1.92+.41*Math.sin(t))
 mom.rotation.y=title?-.68:walk?.94*Math.cos(t*1.9):zone===1?.53:-.52
 feet.forEach((f,i)=>f.rotation.x=sit?-1.17:walk?phase*(i?1:-1)*.48:0)
 body.rotation.x=cook||id===50?.34:.09;body.position.y=.66+(walk?.043*Math.abs(phase):.009*Math.sin(t*2))
 head.rotation.x=still?0:.075*Math.sin(t*1.73)+(title?.18:-.13)
 head.rotation.y=still?0:.19*Math.sin(t)
 arms.forEach((a,i)=>{a.rotation.x=panic?-1.92+phase*.36:id===49?-2.32:cook?-1.2+phase*(i?.3:-.2):walk?phase*(i?.48:-.48):-.38+.1*Math.sin(t+i);a.rotation.z=(i?1:-1)*.19})
 return mom.position.clone().add(new T.Vector3(0,1.98,0))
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
function item(g,id){
 if(id===-1)frame(g,0,.35,0,.83,.65,family)
 else if(id===-2){cy(g,gold,-.22,.06,0,.14,.08);b(g,gold,.12,.06,0,.53,.08,.083);b(g,gold,.33,.06,.093,.075,.08,.2)}
 else if(id===37){b(g,leaf,0,.37,0,.57,.74,.14);for(let a of [-1,1])b(g,leaf,a*.37,.52,0,.21,.42,.16).rotation.z=a*.4;b(g,cream,.13,.44,.08,.15,.1,.01)}
 else if(id===39){clock(g,0,.33,0,.32);for(let a of [-1,1])o(g,rust,a*.24,.6,0,.126,.095,.09)}
 else if(id===35){for(let j=0;j<5;j++){let m=b(g,0xffda69,(j%3-1)*.27,.26+Math.floor(j/3)*.3,0,.26,.27,.024);m.rotation.z=Math.sin(j)*.12;for(let k=0;k<3;k++)b(g,rust,m.position.x,m.position.y+k*.05,.02,.135,.016,.02)}}
 else if(id===34){for(let a of [-1,1])for(let j of [-1,1]){cy(g,cream,a*.59,.093,j*.378,.122,.151,1.56);cy(g,0xe6b563,a*.59,.172,j*.378,.16,.017);for(let k of [0,.044])b(g,dark,a*.59+.24+k,.035,j*.378,.019,.019,.33)}cy(g,rust,0,.05,0,.31,.1)}
 else if(id===32){cy(g,black,0,1.25,0,.94,.39,.11,10);cy(g,dark,0,.54,0,.024,1.09)}
 else if([5,20,27,31].includes(id)){cy(g,id===27?cream:0x2fada5,0,.31,0,.19,.61,.79);cy(g,cream,0,.66,0,.093,.14)}
 else if([30,36,45,25,22,38].includes(id)){b(g,oak,0,.28,0,.74,.55,.34);b(g,dark,0,.58,0,.25,.07,.09);for(let a of [-1,1])b(g,dark,a*.22,.28,0,.064,.58,.36)}
 else if(id===23||id===7||id===54){chair(g,0,0);if(id!==54)chair(g,0,.05).position.y=.54}
 else if(id===49){cy(g,0xd89241,0,.26,0,.29,.08).rotation.x=1.57;for(let j=0;j<7;j++)o(g,dark,.19*Math.sin(j*4),.26+.18*Math.cos(j*4),.05,.03)}
 else if([4,50].includes(id)){for(let j=0;j<11;j++)o(g,id===4?0x80cacf:cream,Math.sin(j)*.21,.01,j*.24,id===4?.61:.09,.018,.17)}
 else if([1,2,3,51,28].includes(id)){for(let i=0;i<9;i++)o(g,id===1?0x65dfff:id===3?0x473e42:0xe5ded2,Math.sin(i*5)*.23,i*.14,Math.cos(i)*.18,.1+i*.019)}
 else if([6,24,29,33,46].includes(id)){for(let i=0;i<21;i++)b(g,id===33?rust:[cream,gold,leaf,rust][i%4],Math.sin(i*4)*.56,.05+i*.004,Math.cos(i)*.32,.11,.048,.087).rotation.y=i}
 else if(id===13||id===41||id===48){b(g,id===48?0xb5a693:0xb2cdd0,0,.5,0,.69,.95,.046)}
 else if(id===12){o(g,0xffe5ad,0,0,0,1.15,.014,.69)}
 else if(id===17||id===19){for(let a of [-1,1])o(g,0x403931,a*.14,.025,0,.046)}
 else if(id===14){o(g,0x45302c,0,.02,0,.31,.014,1.32).rotation.y=-.65}
 else if(id===10){b(g,0xbbbdb8,0,.19,0,.39,.24,.046);b(g,dark,.34,.28,0,.3,.06,.056)}
 else if([15,18,26,42,44].includes(id)){cy(g,cream,0,.15,0,.14,.29,1.24);cy(g,oak,0,.3,0,.16,.02)}
 else if(id===16||id===21||id===47)b(g,0xe6aa77,0,.47,0,1.2,.96,.22).rotation.z=.1
}
export function show(list,t){
 for(let g of pool.values())g.visible=false
 for(let e of list){
 let {id,zone}=e,g=pool.get(id)
 if(!g){g=group(props);if(id===39){for(let a=-2;a<=2;a++){let q=group(g,a*.4);q.scale.setScalar(.58);item(q,id)}}else item(g,id);pool.set(id,g)}
 g.visible=true
 let pos=({12:[.31,.05,1.41],13:[-2.4,.93,-1.81],19:[-2,.07,-2.52],48:[1.2,.76,.79],1:[-2.61,1.29,-2],2:[-.91,1.49,-2.43],3:[-.91,1.49,-2.43],4:[.74,.03,-1.38],7:[-1.64,0,0],14:[-1.53,0,-.43],23:[-2.81,0,-1.75],32:[1.7,1.18,.4],35:[-1.97,1.12,-2.77],37:[2.03,.84,-.15],39:[.4,.96,-.39],49:[1.21,1.52,.88],51:[-2.61,.36,-1.43]})[id]||[[0,.55,.04],[.41,.87,.06],[0,.014,-.52],[.4,.94,-.31],[0,.02,-.24]][zone]
 g.position.set(zone*8+pos[0],pos[1],pos[2])
 if([1,2,3,28,51].includes(id))g.children.forEach((m,i)=>{m.position.y=(t*(id===1?3:.71)+i*.15)%1.37;m.scale.setScalar(id===1?.062:.16+m.position.y*.1)})
 e.point=g.position.clone();e.point.y+=id===35?.47:.31
 if(id===19)e.point.set(-2,1,-2.7)
 else if(id===11)e.point.set(-2.96,.19,-2.1)
 else if(!g.children.length)e.point.set(zone*8+(id===8?-2.64:zone===1?-1.47:1.4),1.16,id===8?-2:.05)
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
export function draw(memory=false){gl.render(memory?hall:scene,cam)}

