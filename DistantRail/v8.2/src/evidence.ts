import * as T from 'three'
// Dimensions use the same room units, finishes and material lighting as the furniture.
// Everything in this module rests on a local y=0 surface unless wall-mounted.
export function evidence({D,group,mesh,b,o,soft,cy,ring,cord,shadow,tex,textile,linen,grain,weave,prop}){
 const ivory=0xece6d6,ink=0x332d29,steel=0x9b9990,brass=0xb89b6b
 const metal=m=>D.finish(m,.32,.68)
 function print(p,x,y,z,w,d,title,detail='',color='#e3dab9',angle=0){
  const q=group(p,x,y,z);q.rotation.y=angle
  b(q,ivory,0,.001,0,w,.002,d)
  const t=D.printMap(w/d,(c,W,H)=>{
   c.fillStyle=color;c.fillRect(0,0,W,H)
   c.strokeStyle='#78624455';c.lineWidth=1.5
   for(let i=1;i<6;i++){c.beginPath();c.moveTo(W*.07,H*i/6);c.lineTo(W*.93,H*i/6);c.stroke()}
   c.fillStyle='#483732';c.textAlign='center'
   for(let [s,r] of [[title,.46],[detail,.75]]){
    c.font='bold '+Math.min(W*.84/Math.max(1,s.length),H*.24)+'px STKaiti,KaiTi,serif'
    c.fillText(s,W*.5,H*r)
   }
  },title+' '+detail)
  D.label(q,0,.0023,0,w,d,t).rotation.x=-Math.PI/2
  return q
 }
 function reminder(g){
  let hall=g.userData.photoId===17
  const rows=hall?[['关火','再出门'],['带钥匙','右边口袋'],['关火','锁门']]:[['夜灯','床头右边'],['起夜','先开灯']]
  rows.forEach(([title,detail],i)=>{
   let q=group(g,(i-.5)*.252,Math.sin(i*3.8)*.105,.003*i)
   q.rotation.x=Math.PI/2;q.rotation.y=(i===1?-.08:.062)
   print(q,0,0,0,.262,.268,title,detail,['#d9cb9e','#ede6cb','#e1d39e'][i])
   b(q,0xbdaa83,0,.004,-.129,.092,.002,.028).rotation.y=.17
  })
 }
 function notes(g){
  if(g.userData.photoId===5){
   print(g,-.046,0,-.032,.213,.151,'请敲门','门铃坏了','#dbd1b9',-.14)
   print(g,.059,.003,.019,.232,.141,'请敲门','我在家','#eadbbc',.096)
  }else if(g.userData.photoId===18){
   for(let j=0;j<4;j++){
    let p=print(g,[0,-.25,.246,.097][j],j*.0025,[0,.123,-.012,.186][j],.187,.229,'十二月',String(j+3)+' 日','#e5d9bd',.84*Math.sin(j*7.24))
    for(let k of [-1,1])cy(p,0xa28e74,k*.046,.003,-.099,.007,.001)
   }
  }else{
   for(let j=0;j<4;j++){
    const q=print(g,(j%2-.5)*.232,.002*j,(j>1?.112:-.119),.189,.179,['小远收','南街旧址','搬走了','再问阿宁'][j],['写给小远','十四号','信退回了','新门牌'][j],'#dcd1b6',.44*Math.sin(j*4))
    for(let i=0;i<13;i++)b(q,ivory,(i-6)*.014,.001,.089,.014,.002,.005+.004*Math.sin(i*7)).rotation.y=i*.72
   }
  }
 }
 function pills(g){
  const q=group(g,.018,.007,-.015);q.rotation.y=.29
  const foil=metal(soft(q,0xb0b4b4,0,0,0,.159,.006,.086,.003))
  foil.material.bumpMap=weave;foil.material.bumpScale=.0007
  for(let j=0;j<4;j++)b(q,0x818788,(j-1.5)*.028,.0031,0,.0006,.0002,.081)
  for(let i=0;i<10;i++){
   let x=(i%5-2)*.028,z=i<5?-.02:.02
   D.band(q,steel,x,.003,z,.011,.0017)
   if(i>2){
    o(q,ivory,x,.006,z,.01,.007,.01)
    const cap=o(q,0xcedbde,x,.006,z,.011,.009,.011)
    cap.material=new T.MeshStandardMaterial({color:0xe9eff0,transparent:true,opacity:.27,depthWrite:false,roughness:.19})
   }
   else {
    cy(q,0x4a4641,x,.003,z,.009,.001)
    for(let j=0;j<7;j++){
     const a=j*.898+i*.69
     const torn=metal(soft(q,0xc7c8c6,x+.008*Math.sin(a),.005,z+.008*Math.cos(a),.006,.001,.004,.0004))
     torn.rotation.set(.45*Math.cos(j),a,.54*Math.sin(j))
    }
   }
  }
  for(let [x,z] of [[-.08,.059],[-.032,.081],[.059,.062]]){
   D.finish(cy(g,ivory,x,.005,z,.013,.009,1,24),.66)
   b(g,0xb4a790,x,.0096,z,.019,.0006,.001).rotation.y=x*51
  }
  shadow(g,0,0,.248,.196,.001)
 }
 // A double split ring, grooved shank and individually cut teeth.
 function key(g){
  const hanging=g.userData.photoId===8
  const q=group(g,0,hanging?0:.011,0)
  if(hanging){q.rotation.x=Math.PI/2;q.rotation.y=.07;soft(q,0x6e4933,0,-.002,.089,.039,.008,.074,.004)}
  for(let y of [0,.004])metal(D.band(q,steel,0,y,0,.039,.003))
  for(let i=0;i<(hanging?3:1);i++){
   const a=group(q,0,.005*i,0);a.rotation.y=hanging?(i-1)*.49+.12:1.24
   const c=i===1?steel:brass
   metal(D.band(a,c,0,.003,.058,.023,.006))
   metal(soft(a,c,0,.003,.117,.024,.006,.096,.002))
   metal(soft(a,c,0,.003,.081,.039,.008,.019,.004))
   for(let j=0;j<3;j++)b(a,0x736043,0,.0072,.076+j*.004,.026,.0005,.001)
   metal(soft(a,c,-.01,.006,.127,.004,.002,.071,.001))
   b(a,0x796948,-.005,.006,.12,.002,.001,.077)
   for(let k=0;k<5;k++)metal(b(a,c,.012,.003,.12+k*.009,[.007,.017,.008,.014,.006][k],.006,.008))
  }
  if(!hanging){
   cord(q,g.userData.stringColor??0x862e21,[[-.021,0,.034],[-.088,0,.081],[-.186,-.006,.065],[-.21,-.006,.024],[-.155,-.005,-.003],[-.068,0,.016],[-.028,.005,.032]],.005)
   for(let j=0;j<5;j++)cy(q,g.userData.stringColor??0x9c4433,-.047-j*.005,0,.036,.009,.007).rotation.z=Math.PI/2
   shadow(g,0,.027,.476,.152,.001)
  }
 }
 function bowl(g,r=.145){
  const q=group(g);q.scale.setScalar(r)
  D.finish(D.lathe(q,ivory,0,0,0,[[0,.03],[.42,.03],[.44,0],[.54,0],[.56,.09],[.88,.149],[1,.232],[.986,.25],[.62,.128],[0,.093]]),.22)
  D.band(q,0x3f525d,0,.235,0,.976,.012)
  shadow(q,0,0,2.5,2.5,.006)
 }
 function soap(g){
  bowl(g,.153)
  const q=group(g,0,.048,0);q.rotation.y=-.32
  D.finish(soft(q,0xdab095,0,0,0,.169,.069,.102,.023),.44)
  const crest=D.band(q,0xca947a,0,.0345,0,.032,.0017)
  crest.scale.x=1.63;crest.scale.y=.71
  D.label(q,0,.0349,0,.069,.028,D.tag('玉 兰','','#dab095','#b58066')).rotation.x=-1.571
 }
 const crust=tex(c=>{
  c.fillStyle='#ba7e44';c.fillRect(0,0,512,512)
  for(let i=0;i<7200;i++){
   c.fillStyle=i%3?'#efcb8652':'#67371170'
   c.fillRect(256+256*Math.sin(i*19.64),256+256*Math.sin(i*13.652),2+i%6,3)
  }
 })
 function biscuits(g){
  bowl(g,.189)
  for(let j=0;j<5;j++){
   const [x,y,z,a]=[[-.082,.04,.056,.83],[.06,.04,.063,-.23],[.033,.04,-.074,.32],[-.082,.04,-.08,-.5],[-.016,.062,.012,1.3]][j]
   const q=group(g,x,y,z);q.rotation.y=a;q.rotation.z=-x*.92
   let m=soft(q,crust,0,0,0,.093,.022,.116,.01)
   m.material.bumpMap=crust;m.material.bumpScale=.003
   for(let k=0;k<6;k++)cy(q,0x845327,k%2?.022:-.022,.011,Math.floor(k/2)*.031-.03,.003,.001)
  }
 }
 function tin(g){
  for(let [w,h,y,c] of [[.37,.144,.078,steel],[.383,.007,.151,ink],[.389,.023,.166,0xb1b5af]]){
   metal(soft(g,c,0,y,0,w,h,w*.66,.012))
  }
  metal(cord(g,steel,[[-.059,.177,0],[-.045,.208,0],[.045,.208,0],[.059,.177,0]],.006))
  for(let a of [-1,1])metal(soft(g,0x787d78,.19*a,.131,0,.014,.065,.072,.004))
  for(const a of [-1,1]){
   metal(soft(g,steel,0,.177,a*.089,.294,.004,.005,.002))
   metal(soft(g,steel,.193*a,.122,0,.012,.048,.044,.004))
   metal(cy(g,brass,.199*a,.115,0,.005,.005)).rotation.z=1.57
   cy(g,ink,.059*a,.177,0,.012,.003)
  }
  D.label(g,0,.078,.123,.139,.054,D.tag('陈 小 远','三年二班','#e0d6ba','#453837'))
  shadow(g,0,0,.489,.337,.003)
 }
 function wrinkled(g,c,w,d,h,x,y,z,turn=0){
  let q=group(g,x,y,z);q.rotation.y=turn
  // Closed, rounded cross sections. Keep the underside on the support.
  const pos=[],uv=[],index=[],around=56,steps=36
  const pillow=h>.12,power=pillow?.46:.32,seed=31*x+8*z+9*d
  const curve=t=>Math.sign(t)*Math.abs(t)**power
  const seam=[[],[]]
  for(let j=0;j<=steps;j++){
   const t=(j/steps-.5)*Math.PI,f=curve(Math.sin(t)),z0=d*f*.5
   const edge=Math.max(.0001,Math.cos(t)),span=Math.pow(edge,power),puff=Math.pow(edge,pillow?.7:.49)
   for(let i=0;i<=around;i++){
    const a=i/around*2*Math.PI,lateral=curve(Math.cos(a)),up=curve(Math.sin(a))
    const x0=lateral*span*w*.5,phase=seed+13*z0
    const crease=.46*Math.sin(47*x0+phase)+.32*Math.cos(73*x0-16*z0+seed)+.22*Math.cos(41*z0+13*x0)
    const lip=Math.min(.009,h*.14)
    const dx=x0*(1+.022*Math.sin(phase)+.017*crease)+lip*Math.sin(phase)
    const dy=h*.5*(1+up*puff)+Math.min(h*.205,.011)*crease*(.55+.45*up)
    const dz=z0+lip*Math.sin(31*x0+f*2)+lip*.35*crease
    pos.push(dx,dy,dz);uv.push(.5+x0/w,.5+z0/d)
    if((i===0||i===around/2)&&j%2===0)seam[i?1:0].push([dx,dy,dz])
    if(i&&j){const k=j*(around+1)+i;index.push(k-around-2,k-around-1,k,k-around-2,k,k-1)}
   }
  }
  const shape=new T.BufferGeometry()
  shape.setAttribute('position',new T.Float32BufferAttribute(pos,3))
  shape.setAttribute('uv',new T.Float32BufferAttribute(uv,2));shape.setIndex(index);shape.computeVertexNormals()
  const body=textile(mesh(q,shape,c,0,0,0,1,1,1),linen)
  body.material.roughness=.93
  if(w>.08)cord(q,pillow?0x966e54:c,seam[0].concat(seam[1].slice(1,-1).reverse(),[seam[0][0]]),Math.min(h*.08,.0038))
  return q
 }
 function coat(g){
  // Sections of pressed twill. The shoulder and bent elbow control the
  // grain direction. Anchor accessories to the same folded surface.
  const c=0x465764,hem=0x607583,thread=0xc1aa80
  const sample=(curve,t)=>curve.getPoint(Math.max(0,Math.min(1,t)))
  function cut(points,seed,colour){
   const curve=new T.CatmullRomCurve3(points.map(([x,z,w])=>new T.Vector3(x,z,w)))
   const top=(u,t,f=1)=>{
    const p=sample(curve,t),x=u*p.z,z=p.y
    const crease=.0034*Math.sin(33*z+7*u+seed)+.0025*Math.cos(11*u-5*t)+.002*Math.sin(48*x+6*t)
    const bent=seed?.006*Math.cos(85*z+u*2)*Math.exp(-((t-.55)**2)/.025):.003*Math.cos(37*z+5*u)
    const h=.043+.006*Math.cos(4*u+seed)+crease+bent
    return [p.x+x,.003+(h-.003)*f,z+.0035*Math.cos(8*u+seed+t*6)]
   }
   const xyz=[],uv=[],ind=[],n=72
   for(let j=0;j<=56;j++)for(let i=0;i<=n;i++){
    const a=Math.PI*2*i/n,v=Math.sin(a),k=xyz.length/3
    const u=Math.sign(Math.cos(a))*Math.abs(Math.cos(a))**.34
    xyz.push(...top(u,j/56,.5+.5*Math.sign(v)*Math.abs(v)**.5))
    uv.push(.5+.48*u,j/56)
    if(i&&j)ind.push(k-n-2,k-n-1,k,k-n-2,k,k-1)
   }
   for(let i=1;i<n;i++){ind.push(0,i+1,i);const k=56*(n+1);ind.push(k,k+i,k+i+1)}
   const geo=new T.BufferGeometry()
   geo.setAttribute('position',new T.Float32BufferAttribute(xyz,3));geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
   geo.setIndex(ind);geo.computeVertexNormals()
   const fabric=textile(mesh(g,geo,colour,0,0,0,1,1,1),linen)
   fabric.material.side=T.DoubleSide;fabric.material.roughness=.91
   const face=(u,t,h=.001)=>{const p=top(u,t,.5+.5*Math.max(0,1-Math.abs(u)**(2/.34))**.25);p[1]+=h;return p}
   for(let n of [.957,.976])cord(g,hem,Array.from({length:17},(_,i)=>face(i/8-1,n)),.00125)
   for(let sign of [-1,1])cord(g,hem,Array.from({length:20},(_,i)=>face(.92*sign,i/19)),.0014)
   return face
  }
  function piece(path,color,fold=.006){
   const xyz=[],uv=[],ind=[],middle=new T.Vector3()
   for(const p of path)middle.add(new T.Vector3(...p))
   middle.divideScalar(path.length);middle.y+=fold
   for(const p of [middle.toArray(),...path]){xyz.push(...p);uv.push(3*p[0],3*p[2])}
   for(let j=1;j<=path.length;j++)ind.push(0,j,j%path.length+1)
   const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(xyz,3));geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.setIndex(ind);geo.computeVertexNormals()
   const m=textile(mesh(g,geo,color,0,0,0,1,1,1),linen);m.material.side=T.DoubleSide
   for(let i=0;i<path.length;i++){
    const p=path[i],q=path[(i+1)%path.length]
    cord(g,hem,[p,p.map((x,j)=>(x+q[j])/2),q],.00165)
   }
  }
  function stud(x,y,z){
   cy(g,0x2d2923,x,y,z,.011,.006,1,24)
   D.band(g,0x95794e,x,y+.003,z,.008,.0014)
   b(g,thread,x,y+.004,z,.008,.0015,.0018)
  }
  for(let a of [-1,1]){
   const sleeve=cut([[.19*a,-.278,.045],[.24*a,-.207,.087],[.314*a,-.055,.081],[.354*a,.033,.078],[.32*a,.168,.068],[.278*a,.259,.065],[.267*a,.302,.064]],a,c)
   function panel(u0,u1,t0,t1,color){
    const geom=new T.PlaneGeometry(1,1,22,22),v=geom.attributes.position
    for(let j=0;j<v.count;j++){
     const u=u0+(u1-u0)*(.5+v.getX(j)),t=t0+(t1-t0)*(.5-v.getY(j))
     v.setXYZ(j,...sleeve(u,t,.0028))
    }
    geom.computeVertexNormals()
    const m=textile(mesh(g,geom,color,0,0,0,1,1,1),linen)
    m.material.side=T.DoubleSide
    for(let u of [u0,u1])cord(g,hem,Array.from({length:12},(_,i)=>sleeve(u,t0+(t1-t0)*i/11,.003)),.0013)
    for(let t of [t0,t1])cord(g,hem,Array.from({length:16},(_,i)=>sleeve(u0+(u1-u0)*i/15,t,.003)),.0014)
   }
   panel(-.966,.966,.86,.999,0x303e48)
   stud(...sleeve(-a*.54,.926,.006))
   if(a===(g.userData.patchSide??-1)){
    panel(-.76,.74,.48,.71,0x7089a5)
    for(let j=0;j<4;j++)for(let i=0;i<10;i++){
     const v=(i+.5)/10,side=j%2?1:-1
     const xyz=j<2?sleeve(side*.7,.491+v*.205,.0045):sleeve(1.4*v-.7,j===2?.49:.7,.0045)
     b(g,0xe6c58f,...xyz,j<2?.007:.002,.0015,j<2?.002:.007).rotation.y=Math.sin(j+i)*.16
    }
   }
  }
  const body=cut([[0,-.33,.095],[0,-.312,.157],[0,-.271,.225],[0,-.15,.207],[0,-.047,.221],[0,.192,.232],[0,.336,.235]],0,c)
  o(g,0x1e2e37,0,.047,-.26,.086,.009,.079)
  cord(g,c,[[-.102,.072,-.286],[-.073,.081,-.328],[0,.081,-.34],[.073,.081,-.328],[.102,.072,-.286]],.019)
  print(g,0,.058,-.297,.066,.029,'陈','46','#ceb792')
  for(let a of [-1,1]){
   piece([[.005*a,.066,-.177],[.036*a,.093,-.281],[.081*a,.105,-.333],[.141*a,.073,-.27],[.093*a,.067,-.172]],hem,.013)
   cord(g,0x91a1a1,[[.008*a,.069,-.182],[.094*a,.072,-.176],[.137*a,.076,-.269]],.0017)
   cord(g,hem,[[.086*a,.051,-.304],[.154*a,.05,-.282],[.219*a,.044,-.23]],.0025)
  }
  const flap=Array.from({length:17},(_,i)=>body(.064,.267+i*.045,.007))
  piece([...flap,...flap.map(([x,y,z])=>[-x,y,z]).reverse()],0x394d5b,.001)
  for(let i=0;i<6;i++)stud(...body(0,.309+i*.119,.016))
  piece([[.059,.053,-.117],[.189,.05,-.117],[.185,.052,-.011],[.12,.055,.009],[.057,.053,-.015]],0x3f525f,.008)
  if(g.userData.photoId===47)print(g,.124,.058,-.144,.108,.087,'留饭','小远','#edd4a4',.08)
  piece([[.055,.063,-.135],[.192,.061,-.135],[.192,.065,-.101],[.126,.071,-.08],[.055,.063,-.101]],hem)
  stud(.126,.074,-.096)
  shadow(g,0,0,1.07,.931,.003)
 }
 function clothes(g){
  const floor=g.userData.photoId===55
  for(let j=0;j<3;j++){
   const q=group(g,-.21,.074*j,0);q.rotation.y=[-.09,.05,.165][j]
   const c=[0x704d3f,0xaaa188,0x37516b][j]
   for(let f=0;f<3;f++){
    const dz=[-.017,.011,0][f]
    wrinkled(q,c,.455-.014*f,.366,.031,.009*Math.sin(3*j+5*f),.023*f,dz,.044*Math.cos(f*4+j))
    const front=.17+dz
    cord(q,c,[[-.176,.013+.023*f,front-.016],[-.12,.015+.023*f,front+.009],[0,.016+.023*f,front+.014],[.13,.014+.023*f,front+.006],[.178,.013+.023*f,front-.02]],.005)
   }
   if(j===2){
    wrinkled(q,0x364e66,.408,.068,.019,0,.071,-.133)
    for(const x of [-.141,.083])wrinkled(q,0x435e76,.033,.092,.016,x,.084,-.129)
    wrinkled(q,0x48647b,.172,.155,.013,-.052,.076,.017,-.07)
    const seam=[[-.132,.09,-.05],[-.126,.09,.067],[-.052,.091,.095],[.025,.09,.063],[.03,.09,-.05]]
    for(const offset of [0,.005])cord(q,0xc89760,seam.map(([x,y,z])=>[x+offset,y,z]),.001)
    cord(q,0xce9a60,[[-.13,.092,-.03],[-.046,.092,-.03],[.03,.092,-.039]],.0012)
    for(const x of [-.13,.03])cy(q,0xb37446,x,.092,-.03,.005,.002)
    print(q,.149,.092,-.132,.076,.042,'远','校服','#b07c4f')
   }
  }
  let q=group(g,.284,0,.023);q.rotation.y=-.273
  if(floor){
    for(let j=0;j<6;j++){
     const rem=mesh(q,new T.PlaneGeometry(.152,.198,14,17),j%2?0x425d75:0xb79665,j*.094-.204,.04+j*.003,.136*Math.sin(j),1,1,1)
     rem.rotation.set(-1.57,0,j*2.884);const v=rem.geometry.attributes.position
     for(let i=0;i<v.count;i++){
      const u=v.getX(i),w=v.getY(i)
      v.setXYZ(i,u*(1+w*1.78),w+.004*Math.cos(240*u),.006*Math.sin(52*u+27*w)+.012*Math.cos(31*w))
     }
     rem.geometry.computeVertexNormals();textile(rem,linen);rem.material.side=T.DoubleSide
    }
   for(let i=0;i<3;i++)wrinkled(q,[0x90816d,0x506568,0x9e9277][i],.42,.312,.025,i*.089,i*.018,i*.086,i*.42)
   for(let i=0;i<3;i++)wrinkled(q,0x9e9277,.1,.189,.034,.193+.072*i,.053,.162+i*.025,.36+i*.37)
  }else{
   wrinkled(q,0x9d4936,.395,.452,.077,0,0,0)
    for(let a of [-1,1]){
    const cuff=wrinkled(q,0x6e302a,.112,.065,.022,a*.047,.115,.164,-a*.38)
    for(let k=0;k<9;k++)cord(cuff,0xc28561,[[k*.011-.044,.02,-.026],[k*.011-.044,.023,0],[k*.011-.044,.02,.025]],.0015)
   }
   for(let j=0;j<3;j++)cord(q,0xc27758,[[-.116,.08+j*.004,-.215],[-.07,.093+j*.004,-.142],[0,.094+j*.004,-.113],[.071,.095+j*.004,-.14],[.114,.081+j*.004,-.213]],.0028)
   for(let i=0;i<3;i++)cord(q,0xca8261,[[-.157,.071,.175+i*.005],[0,.077,.175+i*.005],[.157,.072,.175+i*.005]],.0014)
   cord(q,0x593630,[[-.098,.082,-.215],[-.067,.086,-.14],[0,.083,-.116],[.067,.087,-.14],[.098,.08,-.215]],.014)
   for(let a of [-1,1])wrinkled(q,0x913f32,.105,.32,.052,a*.096,.067,.048,-a*.38)

  }
  shadow(g,0,0,1.39,.673,.004)
 }
 function drape(g){
  const id=g.userData.photoId,cover=id===53,wardrobe=id===26
  let w=cover?1.69:wardrobe?.83:.448,h=cover?1.014:wardrobe?2.417:.74
  const geo=new T.PlaneGeometry(1,1,64,48),v=geo.attributes.position
  for(let j=0;j<v.count;j++){
   const x=v.getX(j),f=.5-v.getY(j),a=x*34+f*1.7
   const fold=(Math.sin(a)+.29*Math.sin(80*x-f*6))*(.009+f*.024)
   v.setXYZ(j,x*w*(.98+.054*f),h*(1-f)+.015*f*Math.sin(a),fold+.015*f)
  }
  geo.computeVertexNormals()
  const sheet=mesh(g,geo,wardrobe?0x948d78:cover?0x566668:0xb8ab8c,0,0,0,1,1,1)
  textile(sheet,material(cover));sheet.material.side=T.DoubleSide
  function material(dark){return dark?weave:linen}
  for(let row of [45,47]){
   const edge=[];for(let i=0;i<=64;i++){const k=row*65+i;edge.push([v.getX(k),v.getY(k),v.getZ(k)+.002])}
   cord(g,cover?0x929980:0x5f665e,edge,.004)
  }
  if(cover){
   wrinkled(g,0x586768,w,.696,.041,0,h-.034,-.339)
   for(let a of [-1,1]){
    const geo=new T.PlaneGeometry(.69,1,32,30),v=geo.attributes.position
    for(let i=0;i<v.count;i++){
     const z=v.getX(i)-.338,t=.5-v.getY(i)
     const ripple=(.008+.025*t)*Math.sin(z*26+2*t)
     v.setXYZ(i,a*(w*(.488+.027*t)+ripple),h*(1-t)+t*ripple,z)
    }
    geo.computeVertexNormals()
    const side=textile(mesh(g,geo,0x506063,0,0,0,1,1,1),weave)
    side.material.side=T.DoubleSide
    cord(g,0xb0aa8d,[[a*.823,h,-.67],[a*.835,h-.009,-.35],[a*.822,h,.005],[a*.856,.501,.027],[a*.871,.014,.021]],.004)
   }
   D.label(g,-.551,h-.105,.042,.235,.073,D.tag('春华裁缝铺','','#d7c9ac','#514638'))
  }else{
   const depth=wardrobe?.087:.082
   cy(g,steel,0,h-.014,-depth/2,.014,w+.045,1,24).rotation.z=1.57
   if(wardrobe){
    for(let a of [-1,1])cy(g,steel,a*w*.401,h-.014,-depth,.012,depth*1.39).rotation.x=1.57
   }else{
    metal(cy(g,steel,0,h-.015,-.094,.017,.122)).rotation.x=1.57
    metal(cy(g,steel,0,h-.015,-.139,.033,.05))
   }
   wrinkled(g,0x978f7d,w,.09,.027,0,h-.023,-.046)
  }
 }
 function paper(g){
  // The seat is 0.145 above this group's origin. Clear the outer lip
  // before descending outside and curl down inside the bowl.
  const path=[[-.083,-.084,.532],[-.062,.084,.519],[-.038,.153,.481],[-.015,.16,.411],[0,.16,.317],[.011,.158,.234],[.026,.089,.164],[.068,.146,.066],[.126,.181,-.061],[.146,.201,-.176]]
  const line=new T.CatmullRomCurve3(path.map(a=>new T.Vector3(...a)))
  const geo=new T.PlaneGeometry(1,1,14,56),v=geo.attributes.position
  for(let j=0;j<v.count;j++){
   let x=v.getX(j),f=v.getY(j)+.5,p=line.getPoint(f)
   v.setXYZ(j,p.x+x*.189,p.y+.005*Math.cos(15*x+17*f),p.z+x*.024)
  }
  geo.computeVertexNormals()
  const m=mesh(g,geo,0xece7d9,0,0,0,1,1,1);textile(m,weave);m.material.side=T.DoubleSide

  const pulp=tex(c=>{
   c.fillStyle='#fffefa';c.fillRect(0,0,512,512)
   c.fillStyle='#c0b6a1'
   for(let i=0;i<512;i+=13){c.fillRect(i,154,7,2);c.fillRect(i,341,7,2)}
   for(let y=0;y<512;y+=8)for(let x of [14,22,490,498])c.fillRect(x,y,3,3)
  })
  m.material.map=pulp
  for(let j=0;j<8;j++){
   const q=group(g,.112*Math.sin(j*2.41),.063+.010*j,-.091+.177*Math.cos(j*2.41))
   q.rotation.y=j*1.24
   const sheet=new T.PlaneGeometry(.188,.296,30,46),v=sheet.attributes.position
   for(let k=0;k<v.count;k++){
    const x=v.getX(k),z=v.getY(k),t=12*x+16*z+j
    const r=.012*Math.sin(t*1.8)+.006*Math.sin(t*3.6+18*z)+.003*Math.cos(78*x-48*z)+.002*Math.sin(97*x+93*z)
    v.setXYZ(k,x*.92+.009*Math.sin(43*z)+.005*Math.cos(58*x),r+.019*Math.sin(z*25+j)+.012*Math.cos(x*26),z*.73+.009*Math.cos(t*2.8))
   }
   sheet.computeVertexNormals()
   const t=textile(mesh(q,sheet,j%2?0xedeade:0xcdd7cf,0,0,0,1,1,1),pulp);t.material.side=T.DoubleSide
  }
 }
 function umbrella(g){
  g.rotation.z=g.userData.photoId===1?1.491:.203
  const geo=new T.CylinderGeometry(.081,.014,.856,72,25),v=geo.attributes.position
  for(let j=0;j<v.count;j++){
   let a=Math.atan2(v.getX(j),v.getZ(j)),r=1+.162*Math.sin(a*9+v.getY(j)*6)
   v.setXYZ(j,v.getX(j)*r,v.getY(j),v.getZ(j)*r)
  }
  geo.computeVertexNormals()
  textile(mesh(g,geo,0x273d48,0,.486,0,1,1,1),weave)
  cy(g,0x292f30,0,.494,0,.012,.982)
  cord(g,0x553828,[[0,.913,0],[0,1.034,0],[.065,1.094,0],[.126,1.056,0],[.126,.993,0]],.021)
  textile(cy(g,0x243b43,0,.66,0,.077,.056,1,48),weave)
  for(let y of [.638,.682])D.band(g,0x425656,0,y,0,.077,.001)
  metal(cy(g,brass,0,.66,.078,.01,.004,1,24)).rotation.x=1.57
  for(let i=0;i<9;i++){
   const a=i*2*Math.PI/9
   metal(cy(g,steel,.079*Math.sin(a),.915,.079*Math.cos(a),.003,.023))
  }
  for(let i=0;i<9;i++){
   const a=i*2*Math.PI/9
   cord(g,0x405460,[.089,.324,.512,.656,.837,.898].map(y=>{
    const r=(.014+.067*(y-.058)/.856)*(1+.162*Math.sin(a*9+(y-.486)*6))+.001
    return [Math.sin(a)*r,y,Math.cos(a)*r]
   }),.0013)
  }
  cy(g,brass,0,.953,0,.016,.026)
 }
 function stool(g){prop(g,'wooden_stool_01',0,0,0,.477,.509,.459,.31);shadow(g,0,0,.708,.691,.004)}
 function cushion(g){
  wrinkled(g,0xc8b9a5,.675,.409,.168,0,0,0)
  for(const a of [-1,1]){
   cord(g,0x655341,[[.219*a,.08,-.189],[.236*a,.041,-.224],[.235*a,-.025,-.237],[.228*a,-.065,-.222]],.006)
   for(const j of [-1,1])o(g,0xa08a6e,.153*a,.16,j*.073,.016,.006,.016)
  }
 }
 function tray(g){
  let m=soft(g,0x956446,0,.027,0,.474,.054,1.466,.017);m.material.map=grain
  for(let a of [-1,1])soft(g,0x86533a,.214*a,.075,0,.037,.048,1.462,.006)
  D.cup(g,0,.055,.145,.82,ivory,false)
  print(g,0,.055,-.193,.219,.186,'厨房','记得收杯子')
 }
 function clock(g){
  let id=g.userData.photoId
  if(id===36||id===50){
   // A fitted, brushed-metal wind-up timer, not another copy of the bedside alarm.
   const face=group(g,0,.109,0);face.rotation.x=-.18;face.rotation.y=id===36?-.34:.24
   for(let [r,z,c,d] of [[.106,0,id===36?0x728080:0x755543,.077],[.101,.041,steel,.012],[.092,.046,ivory,.011]]){
    D.finish(cy(face,c,0,0,z,r,d,1,64),.32,c===steel?.64:.18).rotation.x=Math.PI/2
   }
   const dial=D.printMap(1,(c,w,h)=>{
    c.fillStyle='#e4dfcc';c.fillRect(0,0,w,h)
    c.translate(w/2,h/2);c.scale(w/512,h/512);c.fillStyle='#333337';c.textAlign='center';c.textBaseline='middle';c.font='bold 37px Georgia'
    for(let i=0;i<60;i++){
     c.fillRect(-2,-248,4,i%5?16:29)
     if(i%5===0)c.fillText(String(i),0,-186)
     c.rotate(Math.PI/30)
    }
   })
   const m=mesh(face,new T.CircleGeometry(.09,64),dial,0,0,.052,1,1,1)
   metal(ring(face,steel,0,0,.054,.093,.003))
   for(const a of [-1,1]){
    metal(cy(face,steel,.077*a,-.042,.054,.004,.003,1,16)).rotation.x=1.571
    b(face,ink,.077*a,-.042,.056,.005,.001,.001).rotation.z=a*.8
   }
   const hand=group(face,0,0,.056);hand.rotation.z=id===36?-2.09:-1.047
   g.userData.timerHand=hand
   for(let i=0;i<24;i++){
    const a=i*Math.PI/12
    b(face,0x8c8376,.037*Math.sin(a),.037*Math.cos(a),.068,.002,.003,.015).rotation.z=-a
   }
   soft(hand,0x784537,0,.029,0,.007,.094,.006,.002)
   D.finish(cy(face,steel,0,0,.064,.037,.025,1,42),.26,.55).rotation.x=1.57
   for(let i=0;i<16;i++){
    const a=i*.3927
    b(face,0xbec1bd,.037*Math.sin(a),.037*Math.cos(a),.069,.002,.002,.011).rotation.z=-a
   }
   soft(g,ink,0,.008,0,.133,.016,.094,.007)
  }else prop(g,'alarm_clock_01',0,0,0,.246,.294,.118,.29)
  shadow(g,0,0,.337,.187,.004)
  if(id!==36)print(g,-.141,.002,.126,.168,.106,id===43?'四点半':'歇一歇',id===43?'接小远':'别熬夜','#e1d5af',-.196)
 }
 return {wrinkled,key,pills,reminder,notes,soap,biscuits,tin,coat,clothes,drape,paper,umbrella,stool,cushion,tray,clock}
}
