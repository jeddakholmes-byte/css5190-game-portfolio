import * as T from 'three'

// All coordinates are local to a room. Surfaces that receive an object use
// the same datum as the object, including the lip of an inset sink.
export function interior({D,group,mesh,b,o,soft,cy,ring,cord,shadow,tex,textile,grain,weave}){
 const walnut=0x885136,oak=0xac6947,dark=0x57382f,ink=0x282828,brass=0xb79051,chrome=0xbcc6c5
 const metal=m=>D.finish(m,.23,.63)
 function print(p,x,y,z,w,h,pic){
  const q=group(p,x,y,z)
  soft(q,walnut,0,0,.011,w,h,.022,.005)
  b(q,0xefe5cc,0,0,.023,w-.038,h-.038,.003)
  D.label(q,0,0,.025,w-.117,h-.117,pic)
  for(const a of [-1,1]){
   b(q,dark,0,a*(h-.03)/2,.023,w,.03,.012)
   b(q,dark,a*(w-.03)/2,0,.023,.03,h-.06,.012)
  }
  return q
 }
 function sideboard(p){
  const q=group(p,-2.63,0,4.43);q.rotation.y=Math.PI
  for(const a of [-1,1])for(const k of [-1,1]){
   const leg=group(q,a*.842,.09,k*.181)
   leg.rotation.z=a*.092
   cy(leg,walnut,0,0,0,.035,.183,1.45,16)
   metal(cy(leg,brass,0,-.071,0,.036,.034,1.02))
  }
  soft(q,dark,0,.407,0,1.88,.487,.48,.014)
  soft(q,walnut,0,.674,0,1.966,.062,.534,.016)
  for(const a of [-1,1]){
   const door=group(q,a*.622,.404,.25)
   soft(door,walnut,0,0,0,.599,.441,.033,.008)
   for(let j=-8;j<=8;j++)soft(door,0xa66749,j*.031,0,.018,.022,.361,.018,.008)
   metal(cy(door,brass,-a*.257,.054,.047,.013,.121,1,20))
   for(const y of [.009,.099])metal(cy(door,brass,-a*.257,y,.031,.008,.035)).rotation.x=1.571
  }
  for(const y of [.292,.516]){
   soft(q,0xa66749,0,y,.25,.622,.212,.037,.007)
   metal(soft(q,brass,0,y+.031,.293,.178,.022,.042,.008))
  }
  for(let i=0;i<2;i++){
   const book=group(q,-.53,.711+.044*i,-.016)
   book.rotation.y=i?.12:-.05
   b(book,0xede4c9,0,.015,0,.427,.032,.294)
   for(const y of [-.003,.034])b(book,i?0x4c6359:0x88372c,0,y,0,.44,.007,.31)
   soft(book,i?0x4c6359:0x88372c,0,.016,.15,.44,.043,.021,.007)
  }
  shadow(q,0,0,2.48,1.06,.004)
  const bin=group(p,-3.425,0,3.742)
  D.finish(D.lathe(bin,0x50635f,0,0,0,[[0,.004],[.156,.004],[.166,.012],[.203,.426],[.202,.44],[.19,.44],[.151,.022],[0,.022]]),.39,.21)
  cy(bin,0x252828,0,.024,0,.151,.009)
  for(const y of [.025,.412,.438])D.band(bin,y>.43?0xd0b47f:0x394941,0,y,0,.166+y*.085,.007)
  for(let i=0;i<36;i++){
   const rib=group(bin);rib.rotation.y=i*Math.PI/18
   const fin=soft(rib,0x617670,0,.22,.187,.013,.365,.012,.005);fin.rotation.x=.088
  }
  shadow(bin,0,0,.75,.75,.003)
  return q
 }
 function bench(q){
  for(const s of [-1,1]){
   for(const a of [-1,1])cy(q,walnut,s*.817,.227,a*.19,.036,.454,1.16,16)
   b(q,walnut,s*.817,.158,0,.059,.072,.44)
  }
  for(let j=-2;j<=2;j++)soft(q,walnut,0,.2,j*.091,1.713,.027,.072,.009)
  soft(q,walnut,0,.461,0,1.85,.075,.535,.018)
  const cover=tex(c=>{
   c.fillStyle='#759688';c.fillRect(0,0,512,512)
   for(let i=0;i<512;i+=4){c.fillStyle='#15383222';c.fillRect(i,0,2,512);c.fillStyle='#fffdec25';c.fillRect(0,i,512,2)}
  })
  const pad=textile(soft(q,0xffffff,0,.578,0,1.785,.158,.51,.071),cover)
  pad.material.roughness=.98
  for(let s of [-1,1]){
   cord(q,0x48675a,[[-.888,.571,s*.169],[-.863,.571,s*.24],[-.788,.571,s*.253],[.79,.571,s*.253],[.86,.571,s*.239],[.888,.571,s*.169]],.006)
  }
  shadow(q,0,0,2.38,1.04,.002)
  const mat=group(q,0,0,.745)
  textile(soft(mat,0xa6805b,0,.011,0,1.502,.021,.672,.009),weave)
  for(const s of [-1,1]){
   for(let j=0;j<22;j++)b(mat,0x886645,(j-10.5)*.055,.022,s*.224,.024,.002,.045).rotation.y=.62*s
   for(const a of [.307,.284])b(mat,0x62463a,0,.022,a*s,1.4,.002,.009)
   for(const a of [.7,.677])b(mat,0x62463a,a*s,.022,0,.009,.002,.62)
  }
 }
 // Four rounded corners lofted through a rolled rim into the bowl.
 function inset(p,x,y,z,w,d,depth,kitchen){
  const q=group(p,x,y,z),vs=[],idx=[],n=52
  const loops=[[1,1,0],[1,1,.008],[.991,.989,.014],[.91,.88,.014],[.888,.85,.004],[.878,.836,-.021],[.82,.78,-depth+.065],[.79,.73,-depth+.027],[.71,.65,-depth+.01],[.15,.2,-depth],[.003,.004,-depth]]
  for(const [j,[a,b,h]] of loops.entries()){
   const u=w*a/2,v=d*b/2,r=Math.min(u,v)*.29
   for(let i=0;i<n;i++){
    const k=Math.floor(i/13),t=(k+i%13/12)*Math.PI/2
    vs.push((k===0||k===3?1:-1)*(u-r)+r*Math.cos(t),h,(k<2?1:-1)*(v-r)+r*Math.sin(t))
    if(j){const l=(j-1)*n+i,m=(j-1)*n+(i+1)%n;idx.push(l,l+n,m,m,l+n,m+n)}
   }
  }
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(vs,3));geo.setIndex(idx);geo.computeVertexNormals()
  const shell=mesh(q,geo,kitchen?chrome:0xf5f1e8,0,0,0,1,1,1)
  shell.material=new T.MeshPhysicalMaterial({color:kitchen?0xb3bdbd:0xf8f7ef,metalness:kitchen?.58:0,roughness:kitchen?.29:.16,clearcoat:.35,side:T.DoubleSide})
  metal(cy(q,chrome,0,.005-depth,0,.071,.009,1,48))
  D.band(q,ink,0,.01-depth,0,.063,.002)
  for(let j=0;j<10;j++)cy(q,ink,.043*Math.cos(.628*j),.01-depth,.043*Math.sin(.628*j),.006,.002)
  metal(cy(q,chrome,0,.013-depth,0,.023,.013))
 }
 function kitchen(p){
  const stone=0xdfd7c4
  b(p,stone,-1.178,1,-2.5,4.124,.11,.97)
  b(p,stone,2.036,1,-2.5,.568,.11,.97)
  for(const [z,d] of [[-2.895,.18],[-2.0625,.095]])b(p,stone,1.318,1,z,.868,.11,d)
  inset(p,1.318,1.055,-2.457,.94,.707,.214,true)
  metal(soft(p,chrome,.635,1.059,-2.457,.453,.013,.697,.005))
  for(let j=0;j<6;j++)metal(soft(p,chrome,.452+j*.064,1.071,-2.457,.024,.017,.619,.008))
  const tap=group(p,1.318,1.055,-2.85)
  for(const [y,r,h] of [[.01,.078,.02],[.077,.057,.119],[.148,.046,.026]])metal(cy(tap,chrome,0,y,0,r,h,1,40))
  metal(cord(tap,chrome,[[0,.15,0],[0,.46,0],[0,.557,.038],[0,.601,.14],[0,.6,.301],[0,.55,.401],[0,.423,.414]],.023))
  metal(cy(tap,chrome,0,.418,.414,.032,.092,1,32))
  D.band(tap,ink,0,.38,.414,.032,.003)
  metal(cy(tap,chrome,.059,.083,0,.037,.072)).rotation.z=1.571
  metal(soft(tap,chrome,.092,.145,0,.022,.164,.039,.009)).rotation.x=.24
  const hob=group(p,-.91,1.055,-2.46)
  D.finish(soft(hob,0x222625,0,.018,0,1.326,.045,.755,.02),.16,.32)
  for(const [x,r] of [[-.229,.297],[.361,.191]]){
   D.band(hob,0x777d74,x,.043,0,r,.003)
   D.band(hob,0x777d74,x,.043,0,r*.8,.002)
  }
  for(const a of [-1,1])for(const k of [0,1])b(hob,0xbbbcb3,.361+a*.069,.043,k*.019-.011,.055,.002,.003)
  const pot=group(hob,-.229,.042,0)
  D.finish(D.lathe(pot,0x8d3022,0,0,0,[[0,0],[.221,0],[.258,.01],[.284,.04],[.291,.09],[.295,.293],[.304,.308],[.304,.319],[.281,.319],[.274,.065],[0,.039]],80),.22,.28)
  for(const y of [.022,.308,.322])metal(D.band(pot,chrome,0,y,0,y<.1?.272:.303,.006))
  for(const a of [-1,1]){
   for(const k of [-1,1])metal(cy(pot,chrome,a*.306,.237,k*.079,.023,.052)).rotation.z=1.571
   cord(pot,ink,[[a*.318,.237,-.079],[a*.408,.265,-.087],[a*.424,.269,0],[a*.408,.265,.087],[a*.318,.237,.079]],.019)
  }
  metal(D.lathe(pot,chrome,0,.327,0,[[0,.061],[.123,.057],[.227,.033],[.276,.008],[.307,.003],[.307,-.004],[.276,-.009],[0,.052]],80))
  cy(pot,ink,0,.402,0,.033,.041,1.24,32)
  D.finish(cy(pot,ink,0,.431,0,.069,.031,.94,40),.34)
  metal(D.band(pot,chrome,.185,.372,0,.014,.003))
  cy(pot,ink,.185,.371,0,.011,.006)
 }
 return {print,sideboard,bench,kitchen,inset}
}
