import * as T from 'three'
import {prop} from './models'
export function workshop({group,mesh,b,cy,o,cord,ring,soft,tex,materialTex,textile,shadow}){
 const brass=0xb28b55,metal=0x919b9c,ink=0x272421,ivory=0xf1ecda,nut=0x563524
 function finish(m,rough=.26,metal=0){
  m.material=m.material.clone();m.material.roughness=rough;m.material.metalness=metal;return m
 }
 function lathe(p,c,x,y,z,profile,n=56){
  let m=mesh(p,new T.LatheGeometry(profile.map(a=>new T.Vector2(...a)),n),c,x,y,z,1,1,1)
  m.material.side=T.DoubleSide;return m
 }
 function band(p,c,x,y,z,r,t=.004){let q=ring(p,c,x,y,z,r,t);q.rotation.x=Math.PI/2;return q}
 function label(p,x,y,z,w,h,map){
  if(typeof map==='function')map=map(w/h)
  map.anisotropy=12
  return mesh(p,new T.PlaneGeometry(w,h),map,x,y,z,1,1,1)
 }
 function printMap(aspect,draw,caption=''){
  const canvas=document.createElement('canvas')
  const dim=aspect<.35?768:896
  canvas.width=Math.round(dim*Math.min(1,aspect));canvas.height=Math.round(dim/Math.max(1,aspect))
  draw(canvas.getContext('2d'),canvas.width,canvas.height)
  const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace;map.anisotropy=12;map.userData.text=caption
  return map
 }
 function tag(title,sub='',bg='#efe9d7',fg='#44392d'){
  return ratio=>printMap(ratio,(c,w,h)=>{
   c.fillStyle=bg;c.fillRect(0,0,w,h)
   c.textBaseline='middle';c.textAlign='center';c.fillStyle=fg;c.strokeStyle=fg
   let pad=Math.min(w,h)*.064
   c.lineWidth=pad*.2;c.strokeRect(pad,pad,w-2*pad,h-2*pad)
   function line(t,y,maxH){
    c.font='bold 100px "Songti SC",serif'
    const px=Math.min(maxH,w*.797/c.measureText(t).width*100)
    c.font='bold '+px+'px "Songti SC",serif';c.fillText(t,w*.5,y)
   }
   line(title,h*(sub?.363:.51),h*(sub?.4:.58))
   if(sub)line(sub,h*.72,h*.219)
  },[title,sub].filter(Boolean).join(' · '))
 }
 const paper=tex(c=>{c.fillStyle='#e4d6b8';c.fillRect(0,0,512,512);for(let i=0;i<512;i+=3){c.fillStyle='rgba(74,56,31,'+(.19+.13*Math.sin(i*67))+')';c.fillRect(0,i,512,1)}})
 const titles='南方花木 旧时光 家常菜谱 旅行札记 春日来信 草木集 缝纫手册 四季小食 庭院日记 布料与裁剪 百花图鉴 海边的夏天 一日三餐 山与海 旧城故事 本草图录 江南 山茶花谱 花鸟画法 昨夜星辰 岁月如歌 猫和小院 中国地理 秋日来信 幸福街 老照片 小城日记 春天与草木 家庭花艺 画报 月下海棠 荔枝红了 我的家乡 母亲的信 美术欣赏 旧物改造 茶与水 海边散步 工笔入门 剪纸集 夜色温柔 园艺手记 窗前的树 远山 青石路 乡土风物 南方故事 岭南建筑 云与雨 插花小记 人间烟火 风筝 烹饪入门 小小花园 饮茶 广州旧影 竹影 清晨 杂记 海上行 船与港 桥边人家 秋日山水 水彩入门 缝衣笔记 老相机 民间故事 灯下读书 北方来客 旧巷子 冬日小品 晚风 木棉花 日常生活 四季杂谈 布艺手册 城市地图 渔港 夏夜 雨后 远行 书画选 亲子手工 绿萝 日落之前 来自深圳 雪与松 果树栽培'.split(' ')
 const palette=[0x28483b,0x733b2c,0xdcceae,0x253b44,0x5b4b37,0xe3dbca,0x584044,0x65543a,0x344c53,0xd8c19c]
 const spines=titles.map((title,i)=>ratio=>printMap(ratio,(c,w,h)=>{
  const light=[2,5,9].includes(i%10)
  c.fillStyle='#'+palette[i%10].toString(16).padStart(6,'0');c.fillRect(0,0,w,h)
  const gr=c.createLinearGradient(0,0,w,0)
  for(let [x,y] of [[0,'#0006'],[.14,'#fff2'],[.65,'#fff0'],[1,'#0004']])gr.addColorStop(x,y)
  c.fillStyle=gr;c.fillRect(0,0,w,h);c.fillStyle=light?'#38281b':'#f7e4b9'
  c.textAlign='center';c.textBaseline='middle'
  let size=Math.min(w*.76,h*.626/(title.length*1.11))
  c.font='bold '+size+'px "Songti SC",serif'
  for(let [k,t] of Array.from(title).entries())c.fillText(t,w/2,h*.115+size*(k*1.11+.55))
  c.font='bold '+Math.min(w*.44,h*.063)+'px Georgia';c.fillText(String(i+1).padStart(2,'0'),w*.5,h*.864)
  for(let y of [.045,.058,.793,.927,.942])c.fillRect(w*.11,y*h,w*.78,h*.004)
 },title))
 const rowStart=new WeakMap()
 function volumes(p,x,y,z,seed,count=14){
  const start=rowStart.get(p)??(seed*13)%titles.length
  rowStart.set(p,start+count)
  let l=x
  for(let j=0;j<count;j++){
   const k=(start+j)%titles.length,u=.5+.5*Math.sin(17*k+seed),w=.042+.032*u,h=.257+.137*(.5+.5*Math.cos(k*27+seed)),d=h*.68
   let g=group(p,l+w/2,y,z-.027*u);g.userData.book=true
   b(g,palette[k%10],0,h*.5,-d*.5,w,h,d)
   b(g,paper,0,h-.002,-d*.51,w-.009,.005,d-.018)
   label(g,0,h/2,.0009,w,h,spines[k])
   if(j===count-1&&count>8)g.rotation.z=-.18
   l+=w+.003
  }
 }
 function stack(p){
  for(let j=0;j<3;j++){
   let q=group(p,-.397,.542+j*.047,.02);q.rotation.y=[.18,.32,.084][j]
   let w=.511-j*.042,d=w*.72,c=palette[j]
   for(let y of [0,.042])soft(q,c,0,y,0,w,.006,d,.002)
   b(q,paper,0,.021,0,w-.013,.037,d-.014)
   soft(q,c,0,.021,d*.5,w,.047,.015,.007)
   let spine=label(q,0,.021,d*.5+.008,.044,w,spines[j]);spine.rotation.z=Math.PI/2
   if(j===2){
    let cover=printMap((w-.008)/(d-.008),(c,W,H)=>{c.scale(H/512,H/512);c.translate((W/H-1)*256,0);
     c.fillStyle='#dec99f';c.fillRect(-160,0,832,512);c.strokeStyle='#714b39';c.lineWidth=3;c.strokeRect(-82,18,676,476)
     c.fillStyle='#473526';c.font='bold 62px "Songti SC",serif';c.fillText('家常菜谱',59,116)
     c.font='26px serif';c.fillText('一九八六年  ·  修订本',63,164)
     for(let i=0;i<13;i++){c.beginPath();c.ellipse(170+i*17,360-i*6,60,20,i*1.8,0,6.3);c.fillStyle=i%2?'#884524':'#516049';c.fill()}
     c.fillStyle='#6b352a';c.fillRect(27,20,7,471)
    })
    cover.userData.text="家常菜谱 · 一九八六年修订本";const face=label(q,0,.0455,0,w-.008,d-.008,cover);face.rotation.x=-Math.PI/2
   }
  }
  shadow(p,-.4,.02,.83,.56,.539)
 }
 function cup(p,x,y,z,s=1,c=ivory,full=true){
  let g=group(p,x,y,z);g.scale.setScalar(s)
  finish(lathe(g,c,0,0,0,[[0,.008],[.056,.008],[.057,0],[.072,0],[.074,.011],[.091,.026],[.099,.07],[.104,.19],[.106,.207],[.104,.211],[.098,.211],[.096,.203],[.092,.065],[.081,.039],[.067,.029],[0,.029]]),.18)
  finish(cord(g,c,[[.094,.173,0],[.157,.181,0],[.179,.147,0],[.158,.089,0],[.096,.057,0]],.013),.17)
  for(let y of [.041,.181,.189,.21])band(g,0x35556a,0,y,0,y<.05?.096:y<.2?.104:.102,.0024)
  if(full){finish(cy(g,0x371d0f,0,.17,0,.096,.004,1,64),.1);band(g,0x9a6134,0,.172,0,.093,.0025)}
  shadow(g,0,0,.36,.33,.002);return g
 }
 function lamp(p,x,y,z,h){
  const g=group(p,x,y,z),s=Math.min(1,h/.99)
  g.scale.setScalar(s);h/=s
  finish(lathe(g,brass,0,0,0,[[0,0],[.245,0],[.246,.023],[.232,.039],[.193,.043],[.183,.052],[.066,.079],[.04,.138],[.02,.17],[.02,h-.127],[.044,h-.121],[.042,h],[0,h]]),.32,.72)
  const shade=lathe(g,0xead9b7,0,h,0,[[.363,-.23],[.249,.224]],112)
  shade.material=shade.material.clone();shade.material.map=tex(c=>{c.fillStyle='#eee3ce';c.fillRect(0,0,512,512);for(let j=0;j<512;j+=4){c.fillStyle='#70533329';c.fillRect(j,0,1,512);c.fillRect(0,j,512,1)}})
  let geo=shade.geometry,v=geo.attributes.position
  for(let k=0;k<v.count;k++){let f=1+.009*(Math.floor(k/2)%2?1:-1);v.setXYZ(k,v.getX(k)*f,v.getY(k),v.getZ(k)*f)}
  geo.computeVertexNormals()
  for(let [y,r] of [[-.23,.363],[.224,.249]])band(g,0x896d48,0,h+y,0,r,.006)
  for(let j=0;j<3;j++)cord(g,brass,[[0,h-.01,0],[Math.cos(j*2.094)*.246,h+.211,Math.sin(j*2.094)*.246]],.004)
  cord(g,brass,[[.073,h,0],[.073,h-.38,0]],.003);o(g,brass,.073,h-.397,0,.012,.026,.012)
  if(h>1.4)cord(g,ink,[[.05,.009,0],[.392,.011,-.117],[.64,.014,-.52],[.62,.012,-.65]],.008)
  shadow(g,0,0,.8,.68,.004)
 }
 function hook(p,x,y,z){
  const g=group(p,x,y,z)
  finish(soft(g,brass,0,0,0,.083,.132,.028,.014),.34,.68)
  for(let a of [-1,1]){cy(g,ink,0,a*.045,.015,.009,.006).rotation.x=1.57;b(g,brass,0,.045*a,.019,.011,.002,.002)}
  finish(cord(g,brass,[[0,.021,0],[0,-.018,.07],[0,-.014,.123],[0,.049,.146]],.014),.3,.67)
  o(g,brass,0,.051,.146,.022)
 }
 const leather=tex(c=>{
  c.fillStyle='#ede1d6';c.fillRect(0,0,512,512)
  let seed=31
  const noise=()=>{seed=seed*16807%2147483647;return seed/2147483647}
  for(let j=0;j<37000;j++){
   c.fillStyle=j%3?'#ffe7b825':'#351c1248'
   c.fillRect(noise()*512,noise()*512,1+noise()*4,1+noise()*2)
  }
  for(let j=0;j<20;j++){
   c.beginPath();let y=269+noise()*69
   c.moveTo(61,y);c.quadraticCurveTo(258,y+noise()*34,454,y+noise()*12)
   c.strokeStyle=j%2?'#371a1226':'#fff4b63a';c.lineWidth=1.2;c.stroke()
  }
 })
 function shoe(p,x,y,z,s=1,c=0x4a3024){
  let g=group(p,x,y,z);g.scale.setScalar(s)
  let last=[[0,-.275,.073],[.079,-.245,.168],[.098,-.177,.206],[.095,-.055,.191],[.106,.042,.136],[.119,.138,.106],[.112,.211,.082],[.079,.255,.068],[0,.272,.052]]
  const curve=new T.CatmullRomCurve3(last.map(pt=>new T.Vector3(...pt)))
  last=curve.getPoints(40).map(v=>v.toArray())
  let shape=new T.Shape()
  shape.moveTo(0,-.275);for(let a of [-1,1])for(let [w,d] of a<0?last:last.slice().reverse())shape.lineTo(a*w,d)
  let sole=new T.ExtrudeGeometry(shape,{depth:.028,bevelSegments:3,bevelSize:.007,bevelThickness:.007})
  mesh(g,sole,ink,0,.036,0,1,1,1).rotation.x=1.571
  let vec=[],idx=[]
  for(let [j,[w,d,h]] of last.entries())for(let i=0;i<=24;i++){
   let a=i/24*Math.PI
   vec.push(w*Math.cos(a),.036+Math.sin(a)*h,d)
   if(i&&j){let k=j*25+i;idx.push(k,k-1,k-25,k-25,k-1,k-26)}
  }
  let geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(vec,3));geo.setIndex(idx);geo.computeVertexNormals()
  let uv=[]
  for(let j=0;j<=40;j++)for(let i=0;i<=24;i++)uv.push(i/24,j/40)
  geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  let upper=finish(mesh(g,geo,c,0,0,0,1,1,1),.36);upper.material.side=T.DoubleSide
  upper.material.map=upper.material.bumpMap=leather;upper.material.bumpScale=.002
  for(const a of [-1,1]){
   cord(g,0x996951,[[a*.062,.226,-.134],[a*.069,.177,-.044],[a*.081,.143,.018],[a*.093,.091,.075],[a*.096,.048,.104]],.0023)

  }
  // Rolled opening, tongue, leather toe seam and moulded sole.
  o(g,0x211c19,0,.223,-.142,.064,.029,.087)
  const rim=[]
  for(let j=0;j<=24;j++){
   let t=j*Math.PI/12
   rim.push([.065*Math.cos(t),.235-.015*Math.sin(t)**2,-.146+.086*Math.sin(t)])
  }
  cord(g,c,rim,.009)
  finish(o(g,c,0,.191,-.03,.058,.027,.102),.56).rotation.x=.402
  const seam=[]
  for(let i=0;i<=20;i++){
   let a=i*Math.PI/20
   seam.push([.116*Math.cos(a),.04+.116*Math.sin(a),.111+.017*Math.sin(a)])
  }
  cord(g,0x977354,seam,.002)
  for(let j=0;j<12;j++)for(let a of [-1,1]){
   const w=j<3?.062:j>9?.071:.084
   b(g,0x433831,a*w*.48,.006,-.219+.04*j,w,.009,.017).rotation.y=a*.22
  }
  for(let a of [-1,1]){
   cord(g,0x997a54,last.map(([w,d])=>[a*w,.043,d]),.0036)
   const holes=[.218,.213,.20,.184,.168]
   for(let j=0;j<5;j++)finish(band(g,brass,.045*a,holes[j],-.075+j*.029,.007,.0023),.37,.53)
   for(let i=0;i<4;i++){
    const z=-.075+i*.029,top=(holes[i]+holes[i+1])*.5+.023
    cord(g,0x261b16,[[a*.044,holes[i],z],[a*.023,top-.004,z+.007],[0,top+a*.004,z+.0145],[-a*.023,top-.009,z+.022],[-a*.044,holes[i+1],z+.029]],.0044)
   }
  }
  shadow(g,0,0,.371,.703,.003);return g
 }
 function dial(g,x,y,z,r){
  for(let [a,d,c] of [[1,0,ink],[.9,.015,metal],[.79,.026,0xc2c2bd]])finish(cy(g,c,x,y,z+d,r*a,.04,1,40),.25,.58).rotation.x=1.571
  b(g,ink,x,y+r*.51,z+.048,.006,r*.47,.005)
 }
 function refrigerator(p){
  const g=group(p,2.944,0,-2.35)
  const steel=0xb6bfbd
  const brushed=tex(ctx=>{
   ctx.fillStyle='#d2d5cc';ctx.fillRect(0,0,512,512)
   for(let i=0;i<512;i++){ctx.fillStyle=i%3?'#ffffff13':'#46525412';ctx.fillRect(0,i,512,1)}
   const shine=ctx.createLinearGradient(0,0,512,0)
   for(const [t,c] of [[0,'#222d3325'],[.163,'#faffff26'],[.38,'#9cb9c51a'],[.88,'#fff9dd33'],[1,'#393a3b36']])shine.addColorStop(t,c)
   ctx.fillStyle=shine;ctx.fillRect(0,0,512,512)
  })
  const doorFinish=new T.MeshPhysicalMaterial({map:brushed,metalness:.28,roughness:.37,clearcoat:.33,clearcoatRoughness:.205})
  for(let a of [-1,1])for(let z of [-.321,.342])cy(g,ink,a*.49,.034,z,.056,.068,.96,24)
  soft(g,ink,0,.079,.482,1.144,.089,.102,.012)
  for(let i=0;i<18;i++)soft(g,0x50504c,(i-8.5)*.059,.082,.536,.023,.063,.014,.007)
  soft(g,ink,0,.06,0,1.162,.114,.835,.03)
  finish(soft(g,steel,0,1.266,-.272,1.225,2.343,.526,.052),.43,.32)
  for(let a of [-1,1])finish(soft(g,steel,.591*a,1.266,.198,.043,2.333,.444,.014),.4,.29)
  for(let y of [.135,2.398])finish(soft(g,steel,0,y,.199,1.206,.07,.438,.019),.42,.3)
  let tray=group(g,0,0,.003)
  soft(tray,0x788884,0,1.648,0,1.141,1.426,.042,.014)
  for(let a of [-1,1])b(tray,ivory,a*.572,1.65,.201,.033,1.443,.409)
  for(let j=0;j<4;j++){
   let y=.988+j*.357
   soft(tray,0xd6e6e6,0,y,.188,1.105,.026,.358,.011)
   soft(tray,0x94aeac,0,y,.368,1.098,.032,.019,.006)
   if(j===2){
    const box=group(tray,-.38,y+.013,.187)
    soft(box,0xf5f1e6,0,.051,0,.271,.102,.213,.019)
    soft(box,0x668a86,0,.113,0,.279,.027,.218,.01)
   }
   for(let k=0;k<4;k++)if(j!==1&&k!==j&&!(j===3&&k===1)&&!(j===2&&k===0)){
    let q=group(tray,-.412+.214*k,y+.014,.168);q.scale.setScalar(.69)
    const r=k===3?.118:.092,h=k===2?.26:.321
    finish(lathe(q,[0xe8e2c5,0x68391f,0x993f22,0x485331][k],0,0,0,[[0,0],[r*.87,0],[r,.018],[r,h*.68],[r*.92,h*.78],[r*.6,h*.83],[r*.55,h],[0,h]]),.18)
    cy(q,k%2?0xb59964:0xb3482b,0,h+.01,0,r*.643,.036,1,32)
    mesh(q,new T.CylinderGeometry(r+.001,r+.001,.116,28,1,true,-1.1,2.2),tag(["牛奶","果茶","辣酱","青梅"][k],"","#efe5ce","#473425")(1.8),0,.121,0,1,1,1)
   }
  }
  function front(y,h){
   let q=group(g,.604,y,.552)
   if(h>1){
    soft(q,0xeeeae0,-.604,0,-.158,1.127,1.433,.057,.027)
    for(let a of [-.574,-.111,.351]){
     soft(q,0xc6d4d0,-.61,a,-.228,.984,.137,.116,.021)
     for(let j=0;j<(a<0?2:3);j++){
      const bottle=group(q,-.34-j*.237,a+.064,-.234)
      const height=.141+(j+1)*.023
      finish(lathe(bottle,[0x875331,0x515d34,0xc6a267][j],0,0,0,[[0,0],[.048,0],[.051,.013],[.051,height*.7],[.045,height*.75],[.024,height*.83],[.024,height],[0,height]],28),.2)
      mesh(bottle,new T.CylinderGeometry(.052,.052,.069,24,1,true,2.12,2.04),tag(['酱','醋','汁'][j])(1.5),0,.076,0,1,1,1)
      cy(bottle,ivory,0,height,0,.028,.027)
     }
    }
   }
   soft(q,0x43494a,-.604,0,-.085,1.184,h-.024,.113,.032)
   soft(q,steel,-.604,0,.009,1.216,h-.026,.135,.052).material=doorFinish
   for(let a of [-1,1]){
    finish(soft(q,metal,-1.074,a*.221,.105,.061,.069,.096,.017),.24,.66)
    soft(q,ink,-1.074,a*.221,.077,.066,.083,.009,.004)
   }
   finish(soft(q,metal,-1.074,0,.155,.05,.515,.049,.023),.24,.64)
   soft(q,0x414744,-1.074,0,.18,.023,.416,.004,.002)
   finish(soft(q,metal,-.064,h*.5-.022,-.022,.09,.042,.105,.018),.27,.37)
   if(h>1){
    const magnet=group(q,-.271,.395,.083);magnet.rotation.z=-.09
    label(magnet,0,0,.003,.245,.139,tag('南  街','春华裁缝铺','#465f55','#ead9ae'))
    soft(q,0x37474c,-.782,.52,.079,.273,.097,.017,.008)
    label(q,-.782,.52,.089,.247,.075,tag('04°   −18°','','#233234','#aec6bf'))
   }
   return q
  }
  const top=front(1.67,1.53);front(.494,.798)
  label(top,-.296,.595,.08,.259,.065,tag('霜  华','','#bfc6c1','#3a4244'))
  for(let j=0;j<2;j++){
   const bend=group(g,.558,.886+1.488*j,.431)
   finish(cy(bend,metal,0,0,0,.032,.086,1,28),.32,.6)
  }
  for(const x of [-.583,.583])soft(g,steel,x,1.255,.417,.026,2.309,.025,.009)
  let note=group(top,-.395,.166,.078);note.rotation.z=.103
  label(note,0,0,0,.368,.286,tag('记得关火','再出门','#ead997','#583633'))
  cy(note,0x9d4940,0,.131,.012,.032,.026).rotation.x=1.57

  shadow(g,0,0,1.891,1.61,.008)
  return active=>top.rotation.y=active?1.42:0
 }
 function washer(p){
  const g=group(p,-2.61,0,-2.27)
  // Solid side walls and a true opening in the fascia. The glass
  // is stationary while the rear plate and drum turn behind it.
  const china=0xe6e5dc
  for(const a of [-1,1])finish(soft(g,china,a*.643,.7,-.082,.048,1.31,1.108,.015),.32,.15)
  b(g,china,0,.69,-.61,1.25,1.28,.055)
  b(g,0x383f40,0,.693,.051,1.239,1.293,.041)
  const front=new T.Shape()
  front.moveTo(-.65,.065);front.lineTo(.65,.065);front.lineTo(.65,1.326);front.lineTo(-.65,1.326);front.closePath()
  const cut=new T.Path();cut.absarc(0,.647,.368,0,Math.PI*2,true);front.holes.push(cut)
  finish(mesh(g,new T.ExtrudeGeometry(front,{depth:.045,bevelSize:.012,bevelThickness:.011,bevelSegments:3,curveSegments:44}),china,0,0,.455,1,1,1),.32,.16)
  soft(g,0xefede5,0,1.342,-.047,1.366,.061,1.191,.017)
  b(g,0x494843,0,.052,0,1.245,.076,.965)
  soft(g,0xd6d5cc,0,1.22,.518,1.307,.192,.077,.007)
  soft(g,0xece9e4,-.431,1.229,.562,.412,.148,.024,.007)
  soft(g,0x656764,-.432,1.192,.579,.274,.023,.017,.008)
  label(g,-.451,1.25,.577,.187,.037,tag('洗涤剂','','#ebe9e4','#54504b'))
  dial(g,-.08,1.221,.584,.086)
  soft(g,ink,.342,1.225,.565,.532,.152,.041,.016)
  const idle=label(g,.338,1.237,.588,.458,.095,tag('电源     启动','','#1c2426','#a0c3c6'))
  const running=label(g,.338,1.237,.589,.458,.095,tag('轻柔    0:18','洗涤中    ▮▮','#111e21','#b0ecf3'))
  for(let j=0;j<11;j++){let a=j*.53;b(g,ink,-.08+Math.sin(a)*.114,1.222+Math.cos(a)*.089,.565,.016,.004,.005).rotation.z=-a}
  soft(g,0xeeeeeb,0,.169,.515,1.319,.206,.049,.016)
  dial(g,.499,.164,.528,.071)
  const rotor=group(g,0,.647,.089)
  const steel=0x7a8588
  const pattern=printMap(4.89,(c,w,h)=>{
   c.fillStyle='#7e888a';c.fillRect(0,0,w,h)
   for(let j=0;j<9;j++)for(let k=0;k<48;k++){
    const x=(k+.22+(j%2)*.5)*w/48,y=(j+.5)*h/9
    for(const [d,col] of [[2,'#bdc5c6'],[0,'#343c40']]){
     c.fillStyle=col;c.beginPath();c.arc(x,y+d,3.1,0,6.29);c.fill()
    }
   }
  })
  const barrel=mesh(rotor,new T.CylinderGeometry(.356,.356,.43,72,1,true),steel,0,0,.216,1,1,1)
  barrel.rotation.x=1.571;finish(barrel,.34,.46).material.side=T.DoubleSide;barrel.material.map=pattern
  for(let j=0;j<3;j++){
   const fin=group(rotor);fin.rotation.z=j*2.0944
   finish(soft(fin,0x8c999b,0,-.34,.22,.065,.04,.383,.016),.3,.25)
  }
  const seal=lathe(g,0x2f3638,0,.647,.49,[[.344,-.057],[.321,-.024],[.317,.052],[.329,.078],[.36,.09],[.425,.075],[.459,.054],[.476,.014],[.473,.002],[.419,-.006],[.357,-.01],[.344,-.057]],80)
  seal.rotation.x=1.571
  const drum=printMap(1,(c,w,h)=>{
   c.translate(w*.5,h*.5)
   const shade=c.createRadialGradient(0,-22,1,0,0,w*.51)
   shade.addColorStop(0,'#121719');shade.addColorStop(.69,'#252c2c')
   shade.addColorStop(.84,'#566160');shade.addColorStop(1,'#171817')
   c.fillStyle=shade;c.fillRect(-w/2,-h/2,w,h)
   c.scale(w/512,h/512)
   for(let j=0;j<6;j++)for(let i=0;i<72;i++){
    const a=(i+j*.5)*Math.PI/36,r=164+j*13,x=r*Math.cos(a),y=r*Math.sin(a)
    for(let k=1;k>=0;k--){c.beginPath();c.arc(x,y+2*k,3.7,0,Math.PI*2);c.fillStyle=k?'#787e7e':'#15191a';c.fill()}
   }
  })
  finish(mesh(rotor,new T.CircleGeometry(.357,72),drum,0,0,.002,1,1,1),.43,.29)
  for(let i=0;i<2;i++)ring(rotor,0x394242,0,0,.009,.317-i*.013,.006)
  for(let [r,z,c,t] of [[.433,.58,metal,.039],[.391,.602,ink,.036],[.344,.616,0x4f5755,.012]])finish(ring(g,c,0,.647,z,r,t),.194,.69)
  soft(g,ink,.415,.664,.618,.053,.229,.055,.024)
  let glass=mesh(g,new T.SphereGeometry(1,72,40,0,Math.PI*2,0,Math.PI/2),0x98abb1,0,.647,.617,.342,.087,.342)
  glass.rotation.x=Math.PI/2
  glass.name='washer-door';rotor.name='washer-drum'
  glass.material=new T.MeshPhysicalMaterial({clearcoat:.9,color:0xb3ced5,opacity:.125,transparent:true,metalness:.65,roughness:.13,depthWrite:false})
  for(const s of [-1,1]){
   for(const z of [-.47,.39])finish(cy(g,ink,.539*s,.029,z,.047,.057),.61)
   for(const y of [.244,.312,.38])soft(g,0xc6c6c0,s*.664,y,-.092,.008,.016,.685,.004)
   soft(g,0xb9b6aa,.635*s,1.119,.521,.012,.011,.033,.002)
  }
  for(const y of [.365,.955])finish(cy(g,metal,-.331,y,.593,.02,.026,1,24),.27,.63).rotation.x=1.57
  shadow(g,0,0,1.8,1.54,.005)
  return (t,on)=>{
   idle.visible=!on;running.visible=on
   rotor.rotation.z=on?t*(1.09/1.32):0
  }
 }
 function porcelain(p){
  const q=group(p,-.89,0,-1.811),c=0xf8f7ee
  const enamel=new T.MeshPhysicalMaterial({color:0xf6f5ed,roughness:.174,clearcoat:.85,clearcoatRoughness:.078,side:T.DoubleSide})
  function china(profile){
   const shape=lathe(q,c,0,0,0,profile,96)
   shape.material=enamel
   const geo=shape.geometry,v=geo.attributes.position
   for(let i=0;i<v.count;i++){
    const a=v.getZ(i),y=v.getY(i),k=T.MathUtils.smoothstep(y,.18,.55)
    v.setXYZ(i,v.getX(i)*(1-.14*a*k),y,a*(1.235+.174*k)-.099*(1-k))
   }
   geo.computeVertexNormals()
   return shape
  }
  china([[0,.003],[.204,.003],[.218,.011],[.222,.024],[.217,.075],[.187,.178],[.18,.252],[.197,.302],[.241,.34],[.313,.402],[.343,.45],[.36,.509],[.364,.558],[.364,.576],[.357,.589],[.337,.595],[.31,.59],[.297,.579],[.29,.54],[.251,.427],[.222,.383],[.153,.34],[.098,.319],[.095,.258],[.079,.226],[.002,.226]])
  china([[.256,.619],[.273,.609],[.352,.61],[.368,.62],[.371,.639],[.362,.652],[.346,.661],[.277,.661],[.258,.653],[.251,.643],[.25,.628],[.256,.619]])
  for(let a of [-1,1])soft(q,0xbdbeb9,.202*a,.603,.245,.047,.021,.081,.009)
  band(q,0xacaea6,0,.011,-.1,.217,.005).scale.y=1.24
  finish(soft(q,c,0,.61,-.623,.696,.724,.396,.097),.209)
  finish(soft(q,c,0,.301,-.561,.365,.596,.212,.073),.224)
  finish(cord(q,metal,[[.266,.39,-.725],[.337,.25,-.748],[.287,.161,-.872],[.32,.226,-1.152]],.014),.26,.54)
  finish(cy(q,metal,.32,.226,-1.15,.049,.094),.246,.6).rotation.x=1.57
  for(const a of [-1,1]){
   finish(cy(q,metal,a*.219,.054,-.065,.019,.018),.27,.64)
   o(q,0xd7d6ce,a*.218,.062,-.065,.021,.014,.021)
   soft(q,0xd1ccbf,a*.224,.596,.288,.043,.024,.049,.011)
  }
  soft(q,0xadafa8,0,.964,-.617,.692,.012,.381,.006)
  finish(soft(q,c,0,.993,-.617,.72,.073,.407,.036),.206)
  finish(cy(q,metal,0,1.032,-.691,.069,.009,1,48),.17,.71)
  finish(cy(q,0xbfc4c1,0,1.038,-.691,.056,.009,1,48),.23,.55)
  b(q,ink,.013,1.043,-.691,.002,.002,.107)
  let lid=finish(lathe(q,c,0,1.071,-.345,[[0,-.022],[.316,-.02],[.357,-.01],[.36,.009],[.348,.022],[.224,.031],[0,.032]]),.24)
  lid.material=enamel;lid.rotation.x=1.69;lid.scale.z=1.119
  const relief=band(q,0xd2d3ca,0,1.068,-.311,.314,.006)
  relief.rotation.x=.119;relief.scale.y=1.115
  for(let s of [-1,1])for(let y of [.867,1.275])soft(q,0xd6d7cf,s*.18,y,-.305-(y-1.071)*.119,.041,.063,.018,.008).rotation.x=.119
  for(let a of [-1,1]){
   finish(cy(q,metal,a*.181,.686,-.323,.032,.122,1,36),.22,.75).rotation.z=1.57
   finish(cy(q,metal,a*.186,.643,-.368,.018,.078),.31,.66)
   soft(q,c,a*.181,.745,-.312,.072,.121,.041,.014)
  }
  shadow(q,0,-.1,1.17,1.58,.009)
  let roll=group(p,-1.559,.99,-2.843);cord(roll,metal,[[.13,0,-.13],[.13,.016,.045],[-.133,0,.045]],.017)
  cy(roll,ivory,0,0,.045,.118,.197,1,36).rotation.z=1.571
  for(const s of [-1,1]){
   cy(roll,0x8f7157,s*.099,0,.045,.039,.003,1,36).rotation.z=1.571
   cy(roll,ink,s*.101,0,.045,.034,.003,1,36).rotation.z=1.571
  }
  textile(soft(roll,ivory,0,-.094,.162,.189,.192,.008,.003))
  shadow(q,0,-.203,.797,1.18,.008)
 }
 function basin(q,H){
  const stone=0xeee8da
  for(const a of [-1,1])soft(q,stone,a*.604,.935,0,.304,.086,.78,.01)
  b(q,stone,0,.935,-.292,.905,.086,.196)
  b(q,stone,0,.935,.347,.905,.086,.086)
  H.inset(q,0,.978,.055,1.012,.543,.175,false)
  b(q,stone,0,1.015,-.364,1.501,.08,.043)
  for(const a of [-1,1])band(q,0x847c71,.574*a,.981,-.096,.079,.003)
  for(let a of [-1,1]){
   let x=.574*a
   lathe(q,a<0?0x736049:0xe0d7c0,x,.979,-.096,[[0,0],[.077,0],[.082,.02],[.079,.194],[.07,.215],[.035,.22],[.033,.256]])
   cy(q,metal,x,1.244,-.096,.039,.045)
   b(q,metal,x,1.278,-.052,.028,.023,.125)
   label(q,x,1.097,-.015,.121,.092,tag(a<0?'洁面':'洗手液'))
  }
 }
 function sewing(q){
  const paint=0x182523
  finish(soft(q,paint,0,.058,0,1.51,.109,.583,.047),.245,.44)
  for(let a of [-1,1]){
   b(q,brass,a*.685,.114,0,.007,.002,.469);b(q,brass,0,.114,a*.235,1.37,.002,.008)
  }
  let path=new T.Shape()
  path.moveTo(.566,.113);path.bezierCurveTo(.474,.238,.649,.736,.392,.764);path.lineTo(-.478,.764)
  path.bezierCurveTo(-.63,.753,-.614,.413,-.54,.373);path.lineTo(-.431,.373)
  path.bezierCurveTo(-.43,.643,-.236,.509,.093,.55);path.bezierCurveTo(.33,.54,.30,.335,.194,.113);path.closePath()
  finish(mesh(q,new T.ExtrudeGeometry(path,{depth:.218,bevelThickness:.037,bevelSize:.034,bevelSegments:6,curveSegments:18}),paint,0,0,-.109,1,1,1),.23,.36)
  for(let y of [.581,.735])b(q,brass,-.074,y,.148,.744,.008,.004)
  for(const a of [-1,1]){
   const panel=group(q,-.067+a*.303,.656,.15)
   for(let k=0;k<6;k++){
    const angle=Math.PI*k/3
    const petal=o(panel,brass,.028*Math.sin(angle),.028*Math.cos(angle),0,.009,.021,.002)
    petal.rotation.z=-angle
   }
   o(panel,brass,0,0,0,.009,.009,.003)
   for(const k of [-1,1])finish(cy(q,brass,.576*a,.116,.178*k,.013,.004),.31,.57)
  }
  label(q,-.072,.659,.149,.449,.122,tag('金   燕','1958','#172321','#d9b97a'))
  soft(q,metal,-.481,.116,0,.295,.012,.31,.006)
  for(let j=0;j<7;j++)b(q,ink,-.411+j*.01,.123,0,.003,.002,.235)
  for(let x of [-.525,-.468])cy(q,metal,x,.278,0,.014,.248,1,20)
  cy(q,metal,-.468,.14,0,.003,.086)
  soft(q,metal,-.519,.133,.036,.038,.018,.119,.008)
  finish(soft(q,metal,-.59,.56,0,.067,.366,.234,.029),.27,.72)
  for(let z of [-.034,.034])cy(q,metal,.243,.862,z,.009,.225)
  cy(q,0x914234,.243,.882,.034,.057,.143,1,36)
  for(let y of [.804,.954])cy(q,nut,.243,y,.034,.066,.013)
  for(let j=0;j<14;j++)band(q,0xaf6653,.243,.818+j*.009,.034,.056,.002)
  dial(q,.39,.45,.153,.085);dial(q,-.494,.5,.155,.05)
  cord(q,0xa5694a,[[.251,.943,.096],[-.387,.814,.156],[-.533,.531,.19],[-.473,.392,.139],[-.468,.137,.023]],.0026)
  let wheel=group(q,.673,.605,0);wheel.rotation.y=1.57
  for(let z of [-.04,.04])finish(ring(wheel,paint,0,0,z,.244,.026),.234,.62)
  finish(ring(wheel,metal,0,0,0,.24,.023),.29,.75)
  for(let j=0;j<5;j++)soft(wheel,paint,0,0,0,.019,.478,.031,.008).rotation.z=j*.6283
  cy(wheel,metal,0,0,-.067,.043,.312).rotation.x=1.571
  dial(wheel,0,0,.081,.069)
 }
 return {printMap,lathe,band,label,tag,volumes,stack,cup,lamp,hook,shoe,refrigerator,washer,porcelain,basin,sewing,finish}
}
