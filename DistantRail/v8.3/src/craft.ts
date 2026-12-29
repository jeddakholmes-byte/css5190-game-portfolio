import * as T from 'three'
export function craft({D,group,mesh,b,o,soft,cy,ring,cord,shadow,tex,textile,linen,grain,weave,materialTex}){
 const wood=0x996e51,brass=0xb39767,steel=0xbfc1bd,iron=0x393730
 const metal=m=>D.finish(m,.28,.52)
 function cloth(p,i,a){
  const h=i===4?1.67:i===1?2.51:3.07
  const geo=new T.PlaneGeometry(1,1,96,32),v=geo.attributes.position,uv=geo.attributes.uv
  const m=mesh(p,geo,[0xd4c4a9,0x9ba99a,0,0x83938c,0xdad7be][i],0,0,0,1,1,1)
  const color=new Float32Array(v.count*3)
  geo.setAttribute('color',new T.BufferAttribute(color,3))
  textile(m,weave);m.material.side=T.DoubleSide;m.material.vertexColors=true
  m.material.roughness=.96;m.castShadow=false
  const rings=Array.from({length:9},()=>metal(ring(p,brass,3.62,3.261,0,.049,.006)))
  for(let j=0;j<v.count;j++){
   const u=uv.getX(j),t=uv.getY(j)
   let y=(u<.018||u>.982||t<.04||t>.96?.76:1)*(.85+.15*Math.cos(50.265*u))
   color.set([y,y,y],3*j)
  }
  function drape(f){
   const steps=8,stretch=.56+f*1.64
   for(let j=0;j<v.count;j++){
    const u=uv.getX(j),t=1-uv.getY(j),angle=steps*6.283*u
    const phase=angle+.67*t*Math.sin(11*u+2*t+i+a)+t*t*.32*Math.sin(36*u)
    const x=3.62-(.071+.03*t-.029*f)*Math.sin(phase)-.009*Math.cos(2*phase+t)+.034*t*Math.sin(10*u+4*t)
    const y=3.235-h*t-.013*Math.sin(angle*.5)**2-.021*t*t*Math.cos(phase+.2)+.029*t*t*Math.sin(15*u+i)
    const z=-.18+a*(2.16-u*stretch-(1-f)*t*(.19*u+.048*Math.cos(3*t+u*7))+.003*Math.sin(phase))
    v.setXYZ(j,x,y,z)
   }
   rings.forEach((q,j)=>q.position.z=-.18+a*(2.16-j/8*stretch))
   v.needsUpdate=true;geo.computeVertexNormals();geo.computeBoundingSphere()
  }
  drape(0)
  return {m,drape}
 }
 function rug(p){
  const map=tex(c=>{
   c.canvas.width=2048;c.canvas.height=1300
   const rect=(d,col)=>{c.fillStyle=col;c.fillRect(d,d,2048-2*d,1300-2*d)}
   const ink='#353937',brick='#934837',sand='#d6ba8d',jade='#577372'
   ;[ink,sand,brick,ink,sand,ink,brick,sand,ink,brick].forEach((s,i)=>rect([0,9,17,50,58,65,122,151,161,166][i],s))
   function petal(x,y,r,fill,n=8){
    c.beginPath()
    for(let j=0;j<n*2;j++){
     const a=Math.PI*j/n,d=r*(j%2?.56:1)
     c.lineTo(x+d*Math.sin(a),y+d*Math.cos(a))
    }
    c.closePath();c.fillStyle=fill;c.fill()
   }
   function star(x,y,r){
    petal(x,y,r,sand);petal(x,y,r*.91,ink);petal(x,y,r*.72,jade);petal(x,y,r*.43,sand,4);petal(x,y,r*.23,brick)
   }
   for(let j=0;j<=26;j++)for(let y of [93,1207])star(93+j*71.61,y,29)
   for(let j=1;j<=15;j++)for(let x of [93,1955])star(x,93+j*69.63,28)
   for(let j=0;j<23;j++)for(let k=0;k<13;k++){
    const x=210+74*j,y=206+74*k
    petal(x,y,(k+j)%2?24:20,(k+j)%2?'#aa674b':'#703c32',4)
    petal(x,y,8,sand,4)
   }
   for(let x of [481,1024,1567]){
    star(x,650,277)
    for(let i=0;i<8;i++)star(x+156*Math.sin(.7854*i),650+156*Math.cos(.7854*i),44)
    for(let a of [-1,1])for(let j=-2;j<3;j++)star(x+j*103,650+a*(340+25*(j%2)),j?35:69)
   }
   const pic=c.getImageData(0,0,2048,1300),data=pic.data
   let seed=313
   for(let j=0;j<data.length;j+=4){
    seed=(Math.imul(seed,1664525)+1013904223)>>>0
    const value=(seed>>>24)*.162-19+(j%12===0?-11:0)+((j>>13)%3===1?13:0)
    for(let k=0;k<3;k++)data[j+k]+=value
   }
   c.putImageData(pic,0,0)
  })
  const geo=new T.PlaneGeometry(4.5,2.86,96,48),v=geo.attributes.position
  for(let j=0;j<v.count;j++){
   const x=v.getX(j),y=v.getY(j)
   v.setZ(j,.014+.005*Math.sin(x*13+y*11)*Math.pow(Math.abs(y/1.43),8)+.006*Math.sin(6*y+2*x)*Math.pow(Math.abs(x/2.25),8))
  }
  geo.computeVertexNormals()
  const m=mesh(p,geo,map,.2,0,.12,1,1,1)
  m.rotation.x=-Math.PI/2;m.material.roughness=1;m.material.bumpMap=weave;m.material.bumpScale=.006
  const fringe=new T.InstancedMesh(new T.CylinderGeometry(.003,.0045,1,5),new T.MeshStandardMaterial({color:0xdec7a2}),640)
  const q=new T.Object3D()
  for(let j=0;j<640;j++){
   const a=j<320?1:-1,t=j%320
   q.rotation.set(0,.1*Math.sin(t*7)+.06*Math.cos(t),1.57)
   q.position.set(.2+a*2.286,.008,-1.301+.00891*t+.001*(t%4))
   q.scale.y=.1+.023*Math.sin(t*88);q.updateMatrix();fringe.setMatrixAt(j,q.matrix)
  }
  p.add(fringe)
 }
 function cupboards(p){
  b(p,0x393933,-.455,.077,-2.57,5.42,.147,.728)
  b(p,0x30342f,-.455,.465,-2.568,5.46,.666,.83)
  const green=0x4e685d
  function panel(x,y,w,h,z,tint,handle){
   const front=group(p,x,y,z)
   soft(front,tint,0,0,0,w,h,.055,.007)
   for(let s of [-1,1]){
    soft(front,tint,s*(w/2-.036),0,.028,.072,h,.033,.007)
    soft(front,tint,0,s*(h/2-.036),.028,w-.144,.072,.033,.006)
   }
   let cy=handle||0
   for(let a of [-1,1])metal(soft(front,brass,a*.077,cy,.068,.015,.021,.051,.005))
   metal(soft(front,brass,0,cy,.097,.205,.019,.018,.007))
  }
  for(let j=-3;j<=2;j++){
   let x=j*.91
   b(p,0xb49c7d,x,2.414,-2.753,.91,.89,.44)
   for(let a of [-1,1])panel(x+a*.228,2.412,.447,.882,-2.507,0xd5c3a6,-.327)
   if(j===-1){
    metal(soft(p,steel,x,.822,-2.119,.901,.242,.085,.012))
    for(let k=-1;k<=1;k++){
     const xx=x+.234*k
     for(let [z,r,h,c] of [[-2.071,.064,.015,iron],[-2.04,.049,.055,steel]])metal(cy(p,c,xx,.82,z,r,h,1,32)).rotation.x=1.57
     b(p,iron,xx,.849,-2.011,.006,.033,.003)
    }
    panel(x,.418,.9,.539,-2.119,green,.144)
   }else if(j===-3||j===0){
    for(let k=0;k<3;k++)panel(x,.277+.268*k,.899,.258,-2.119,green,0)
   }else for(let a of [-1,1])panel(x+.227*a,.544,.445,.791,-2.119,green,.278)
  }
 }
 function tools(p){
  metal(cy(p,steel,0,1.726,.053,.019,1.71,1,28)).rotation.z=1.571
  for(let a of [-1,1])metal(cy(p,steel,a*.796,1.726,-.033,.035,.179)).rotation.x=1.571
  for(let j=0;j<5;j++){
   const q=group(p,-.631+j*.31,1.674,.106)
   q.rotation.z=.025*Math.sin(j*17)
   metal(cord(q,steel,[[0,.022,.016],[0,.069,-.041],[0,.049,-.079],[0,-.031,-.037],[0,-.034,.008],[0,-.011,.009]],.007))
   metal(ring(q,steel,0,-.042,0,.022,.005))
   for(const h of [-.071,-.211])metal(cy(q,brass,0,h,0,.026,.008,1,24))
   for(const h of [-.09,-.178])metal(cy(q,brass,0,h,.025,.005,.006)).rotation.x=1.571
   D.lathe(q,j%2?iron:wood,0,-.238,0,[[0,0],[.019,0],[.026,.022],[.023,.115],[.028,.158],[.022,.18],[0,.18]])
   metal(cy(q,steel,0,-.249,0,.024,.032))
   metal(cy(q,steel,0,-.342,0,.011,.184))
   if(j===0||j===4){
    const scoop=D.lathe(q,steel,0,-.5,0,[[0,-.062],[.046,-.051],[.081,-.026],[.097,0],[.093,.005],[.078,-.022],[.045,-.046],[0,-.057]])
    metal(scoop);scoop.scale.x=j?.75:1;scoop.rotation.x=j?1.43:1.13
    metal(cord(q,steel,[[0,-.393,0],[0,-.424,-.014],[0,-.453,-.032],[0,-.487,-.058]],.01))
    const lip=metal(ring(q,steel,0,-.5,0,.096,.0035));lip.scale.x=scoop.scale.x;lip.rotation.x=scoop.rotation.x-Math.PI/2
   }else if(j===2){
    for(let k=0;k<6;k++){
     const a=k*.524
     metal(cord(q,steel,[[0,-.408,0],[.052*Math.sin(a),-.531,.052*Math.cos(a)],[0,-.589,0],[-.052*Math.sin(a),-.531,-.052*Math.cos(a)],[0,-.408,0]],.003))
    }
   }else{
    let s=new T.Shape()
    s.moveTo(-.015,-.389);s.lineTo(.015,-.389);s.quadraticCurveTo(.021,-.425,.075,-.444);s.lineTo(.079,-.594);s.lineTo(-.079,-.594);s.lineTo(-.075,-.444);s.quadraticCurveTo(-.021,-.425,-.015,-.389)
    if(j===1)for(let k=-2;k<=2;k++){let h=new T.Path();h.absellipse(k*.025,-.517,.007,.059,0,6.283185307);s.holes.push(h)}
    const m=mesh(q,new T.ExtrudeGeometry(s,{depth:.004,bevelThickness:.001,bevelSize:.001,bevelSegments:2}),j===1?steel:wood,0,0,0,1,1,1)
    if(j===1)metal(m)
    else{m.material=m.material.clone();m.material.map=grain}
    m.rotation.x=-.018
    for(const h of [-.429,-.452])metal(cy(q,brass,0,h,.015,.006,.006)).rotation.x=1.571
    soft(q,j===1?steel:wood,0,-.404,.005,.024,.087,.016,.005).rotation.x=-.084
   }
  }
 }
 const calico=['#425d61','#a46248','#baa07d','#39465a','#968475'].map((c,j)=>tex(ctx=>{
  ctx.fillStyle=c;ctx.fillRect(0,0,512,512)
  if(j%2){
   for(let i=0;i<512;i+=32){
    ctx.fillStyle='#fff3d65c';ctx.fillRect(i,0,8,512);ctx.fillRect(0,i,512,8)
    ctx.fillStyle='#2d1c2a55';ctx.fillRect(i+13,0,3,512);ctx.fillRect(0,i+13,512,3)
   }
  }else for(let k=0;k<64;k++){
   let x=k%8*64+17+(k%3)*8,y=Math.floor(k/8)*64+32
   ctx.save();ctx.translate(x,y);ctx.rotate(k*19.3)
   for(let a=0;a<5;a++){ctx.rotate(1.25664);ctx.fillStyle='#f0e1c8c9';ctx.beginPath();ctx.ellipse(0,7,3.5,6,0,0,6.283);ctx.fill()}
   ctx.fillStyle='#ba653d';ctx.fillRect(-3,-3,6,6);ctx.restore()
  }
 }))
 function fabrics(rack,x,y,k){
  const p=group(rack,x,y+.03,.034)
  if(k%3===1){
   for(let j=0;j<5;j++){
    let q=group(p,(j-2)*.231,.114,.004)
    q.rotation.x=1.571;q.rotation.z=.024*Math.cos(34*j)
    const t=calico[(k+j)%5]
    textile(cy(q,0xffffff,0,0,0,.112,.355,1,40),t)
    cy(q,0xa27950,0,.184,0,.039,.034,1,28);cy(q,0x3c251c,0,.202,0,.028,.004)
    for(let d of [.063,.082,.101])D.band(q,0xede0ca,0,.178,0,d,.0014)
   }
  }else for(let j=0;j<3;j++){
   const height=.127,w=.98-.053*j+.036*Math.cos(23*k)
   let q=group(p,.04*Math.cos(k*31+j*13),.064+height*j,0)
   q.rotation.y=.05*Math.cos(k*25+j)
   const map=calico[(j+k)%5]
   for(let n=0;n<2;n++){
    const geo=new T.CylinderGeometry(1,1,1,32,32),v=geo.attributes.position
    for(let l=0;l<v.count;l++){
     const x=v.getY(l),y=v.getX(l),z=v.getZ(l)
     const ripple=Math.sin(37*x+j+k)+.75*Math.cos(59*x+k*.43)
     v.setXYZ(l,x*w,.032*Math.sign(y)*Math.pow(Math.abs(y),.56)+.005*ripple+.003*Math.sin(11*x),.179*Math.sign(z)*Math.pow(Math.abs(z),.34)+.006*ripple+.016*n)
    }
    geo.computeVertexNormals()
    textile(mesh(q,geo,0xffffff,0,n*.062-.031,0,1,1,1),map)
   }
   cord(q,0xdec999,Array.from({length:18},(_,l)=>[w*(l/17-.5),.007*Math.cos(l*2),.196+.004*Math.sin(l*2)]),.0022)
  }
 }
 function notions(p){
  for(let j=0;j<5;j++){
   const q=group(p,1.551+.191*j,2.015,-1.696)
   const h=.138+.032*(j%3)
   for(let y of [.012,h])cy(q,wood,0,y,0,.087,.02,1,32)
   textile(cy(q,[0x4f515f,0x913936,0xe6d3b2,0x3c5e54,0xb68a54][j],0,h*.5,0,.069,h-.01,1,40),weave)
   for(let k=1;k<=7;k++)D.band(q,0xdec9ad,0,.02+(h-.027)*k/8,0,.069,.001)
   cy(q,iron,0,h+.011,0,.019,.002)
  }
  const q=group(p,1.63,1.633,-1.827)
  metal(cy(q,brass,-.067,.276,-.031,.017,.109)).rotation.x=1.571
  for(let a of [-1,1]){
   let m=metal(ring(q,iron,a*.062,.21,0,.054,.013));m.scale.y=1.39
   metal(soft(q,steel,a*.034,.093,0,.029,.135,.014,.005)).rotation.z=-a*.39
   metal(cy(q,steel,-a*.009,-.077,.009*a,.002,.233,11,5))
  }
  metal(cy(q,brass,0,.036,.016,.017,.026)).rotation.x=1.571
 }
 function pens(p){
  let q=group(p,1.55,.905,-1.65)
  const cup=D.lathe(q,0x3f5a56,0,0,0,[[0,0],[.094,0],[.104,.008],[.115,.221],[.116,.234],[.105,.236],[.094,.022],[0,.022]])
  D.finish(cup,.28,.24)
  for(let y of [.014,.028,.218,.234])metal(D.band(q,brass,0,y,0,.105+.052*y,.003))
  shadow(q,0,0,.392,.354,.001)
  for(let j=0;j<6;j++){
   let a=j*1.047,r=group(q,.04*Math.sin(a),.02,.04*Math.cos(a))
   r.rotation.y=a;r.rotation.x=.19+.025*Math.cos(7*j)
   const h=.32+.081*(j%3)/2+.025*Math.sin(j*8)
   if(j===4){
    soft(r,0xd8c39d,0,.207,0,.069,.419,.008,.001)
    for(let i=0;i<20;i++)b(r,iron,-.029+(i%5?0:.007),.255+i*.008,.005,i%5?.012:.026,.0015,.001)
   }else if(j%2===0){
    cy(r,j?0xc89644:0x994333,0,h/2,0,.013,h,1,6)
    cy(r,0xe3b880,0,h+.018,0,.013,.036,.24,18);cy(r,iron,0,h+.04,0,.003,.01,.01)
   }else{
    cy(r,j===3?0x3e3948:0x243336,0,h/2,0,.015,h,1,24)
    metal(cy(r,brass,0,h-.075,0,.016,.009))
    metal(soft(r,brass,0,h-.046,.017,.008,.077,.006,.003))
    cy(r,0x232126,0,h+.007,0,.01,.015)
   }
  }
 }
 return {rug,cloth,cupboards,tools,fabrics,notions,pens}
}
