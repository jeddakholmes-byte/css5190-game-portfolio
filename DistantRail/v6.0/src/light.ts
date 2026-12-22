import * as T from 'three'
// Each pair is the transmitted light through the glazing and the dimmer of that room.
// The aperture and ceiling emitter are evaluated in world coordinates, also in mirrors.
export const energy=Array.from({length:7},()=>new T.Vector2(1,0))
export const tint=new T.Color(0xfff8ed)
// Four window projections share an atlas. Render once on a change of
// furnishings, never per camera or per reflection.
const atlas=new T.WebGLRenderTarget(2048,2048,{depthTexture:new T.DepthTexture(2048,2048)})
atlas.depthTexture.compareFunction=T.LessEqualCompare
atlas.depthTexture.minFilter=atlas.depthTexture.magFilter=T.LinearFilter
const windows=[0,1,3,4],projections=windows.map(()=>new T.Matrix4())
const maskScene=new T.Scene(),sun=new T.OrthographicCamera(-5.7,5.7,5.7,-5.7,.2,25)
maskScene.matrixWorldAutoUpdate=false
maskScene.overrideMaterial=new T.MeshBasicMaterial({side:T.DoubleSide,colorWrite:false})
export function bake(gl,contents){
 const prev=gl.getRenderTarget(),auto=gl.autoClear
 gl.autoClear=false;gl.setRenderTarget(atlas);gl.clear()
 try{
  windows.forEach((i,j)=>{
   const root=contents[i],hidden=[],was=root.visible
   root.visible=true;root.updateWorldMatrix(true,true)
   const omit=m=>{if(m.visible){m.visible=false;hidden.push(m)}}
   omit(root.children[0])
   root.traverseVisible(m=>{if(m.isReflector||m.isSprite||m.material?.transparent||m.name==='plume'||m.userData.photoId===33)omit(m)})
   const center=new T.Vector3(i%2?8:0,1,i>=3?12.8:.6)
   sun.position.copy(center).add(new T.Vector3(i%2?10:-10,5.7,i>=3?-3.5:3.5))
   sun.lookAt(center);sun.updateMatrixWorld()
   projections[j].multiplyMatrices(sun.projectionMatrix,sun.matrixWorldInverse)
   maskScene.children[0]=root
   atlas.viewport.set(j%2*1024,(j>>1)*1024,1024,1024)
   gl.setRenderTarget(atlas);gl.render(maskScene,sun)
   for(const m of hidden)m.visible=true
   root.visible=was
  })
 }finally{
  atlas.viewport.set(0,0,2048,2048);gl.autoClear=auto;gl.setRenderTarget(prev)
 }
}
export function wireMaterials(scene){
 const done=new Set()
 scene.traverse(o=>{
  if(!o.isMesh)return
  for(const m of [].concat(o.material)){
   if(!m.isMeshStandardMaterial||done.has(m))continue
   done.add(m)
   m.customProgramCacheKey=()=> 'room-light-38'
   m.onBeforeCompile=s=>{
    s.uniforms.sunDepth={value:atlas.depthTexture};s.uniforms.fromWindow={value:projections}
    s.uniforms.roomEnergy={value:energy};s.uniforms.skyHue={value:tint}
    s.vertexShader='varying vec3 homePos;\n'+s.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\n vec4 localPos=vec4(transformed,1.);\n#ifdef USE_INSTANCING\n localPos=instanceMatrix*localPos;\n#endif\n homePos=(modelMatrix*localPos).xyz;')
    s.fragmentShader=`
    uniform highp sampler2DShadow sunDepth;
    uniform mat4 fromWindow[4];
    float shade(vec3 p,vec3 n,int zone){
      int j=zone<2?zone:zone-1;
      vec3 pos=(fromWindow[j]*vec4(p+n*.028,1.)).xyz*.5+.5;
      vec2 uv=.5*(pos.xy+vec2(float(j%2),float(j/2)));
      vec2 d=vec2(.00031,.00015);
      vec2 h=vec2(-d.y,d.x);
      float z=pos.z-.00093;
      return .25*(texture(sunDepth,vec3(uv+d,z))+texture(sunDepth,vec3(uv-d,z))
           +texture(sunDepth,vec3(uv+h,z))+texture(sunDepth,vec3(uv-h,z)));
    }
    uniform vec2 roomEnergy[7];
    uniform vec3 skyHue;
    varying vec3 homePos;
    vec3 illumination(vec3 p, vec3 n, int zone, vec3 center, float side, float dir){
      vec3 q=p-center;
      vec2 e=roomEnergy[zone];
      vec3 ceiling=vec3(0.,3.43,-.55*dir)-q;
      if(zone==2) ceiling.x+=clamp(q.x,-4.72,4.72);
      vec3 windowV=vec3(3.79*side,zone==4?2.41:1.95,clamp(q.z,-1.53,1.53))-q;
      float d2=dot(windowV,windowV);
      float incident=max(0.,dot(n,normalize(windowV)));
      float day=e.x*(.35+(.42+incident*1.44)/(1.+.102*d2));
      float bulb=e.y*(.423+2.18*max(0.,dot(n,normalize(ceiling)))/(1.+dot(ceiling,ceiling)*.25));
      float bounced=zone>4?.054*roomEnergy[2].y:0.;
      float sill=1.-smoothstep(.08,1.64,abs(q.z+.18*dir));
      float sheer=smoothstep(3.34,3.71,q.x*side)*smoothstep(zone==4?1.56:.44,zone==4?1.94:.93,q.y)*(1.-smoothstep(2.83,3.22,q.y));
      day+=e.x*(.28+.43*sill)*sheer;
      if(zone!=2 && zone<5 && e.x>.01 && abs(q.x)<4. && q.z*dir<4.8 && q.z*dir> -3.08){
        float clear=shade(p,n,zone);
        float path=3.82-q.x*side;
        vec2 uv=vec2(q.z*dir+path*.35+.18,q.y+path*.57);
        float edge=.022+.015*max(path,0.);
        float pane=(1.-smoothstep(1.94,2.02,abs(uv.x)))*smoothstep(zone==4?1.74:.54,zone==4?1.81:.64,uv.y)*(1.-smoothstep(2.95,3.06,uv.y));
        pane*=smoothstep(.01,edge+.035,abs(abs(uv.x)-.665))*smoothstep(.009,edge+.024,abs(uv.y-2.42));
        vec3 dirLight=normalize(vec3(side,.57,.35*dir));
        float ray=max(dot(dirLight,n),0.);
        day*=.72+.28*mix(.56,clear,smoothstep(.08,.38,ray));
        day+=pane*clear*ray*2.15*smoothstep(.17,.71,e.x);
      }
      float seam=min(min(q.y,3.60-q.y),zone==2?5.:min(4.-abs(q.x),min(3.+q.z*dir,4.8-q.z*dir)));
      float contact=.83+.17*smoothstep(-.02,.38,seam);
      return contact*(mix(skyHue,vec3(.67,.76,.9),.23)*(day+bounced)+vec3(1.,.844,.682)*bulb);
    }
    `+s.fragmentShader.replace('#include <opaque_fragment>',`
      vec3 P=homePos;
      float x=P.x,z=P.z;
      vec3 N=inverseTransformDirection(normal,viewMatrix);
      vec3 warm=z>4.19&&z<9.21?illumination(P,N,2,vec3(4.,0.,6.7),0.,1.):vec3(0.);
      float right=smoothstep(3.22,4.78,x);
      vec3 front=z<5.41?mix(illumination(P,N,0,vec3(0.),-1.,1.),illumination(P,N,1,vec3(8.,0.,0.),1.,1.),right):vec3(0.);
      vec3 rear=z>7.99?mix(illumination(P,N,3,vec3(0.,0.,13.4),-1.,-1.),illumination(P,N,4,vec3(8.,0.,13.4),1.,-1.),right):vec3(0.);
      vec3 lum=mix(front,warm,smoothstep(4.19,5.41,z));
      lum=mix(lum,rear,smoothstep(7.99,9.21,z));
      // Wall planes at the annex ends remain part of their own rooms. Blend only at portals.
      float aperture=smoothstep(4.1,5.57,z)*(1.-smoothstep(7.51,9.1,z));
      float edgeWidth=.12+.81*aperture;
      vec3 study=x< -3.?illumination(P,N,5,vec3(-6.8,0.,6.7),0.,1.):vec3(0.);
      vec3 sewing=x>11.?illumination(P,N,6,vec3(14.8,0.,6.7),0.,1.):vec3(0.);
      lum=mix(study,lum,smoothstep(-4.-edgeWidth,-4.+edgeWidth,x));
      lum=mix(lum,sewing,smoothstep(12.-edgeWidth,12.+edgeWidth,x));
      float base=.94+.06*smoothstep(0.,.35,P.y);
      lum+=vec3(.006,.008,.011);
      outgoingLight=(outgoingLight-totalEmissiveRadiance)*base*lum+totalEmissiveRadiance;
      #include <opaque_fragment>
    `)
   }
   m.needsUpdate=true
  }
 })
}
// Small-radius depth obscurance. Samples beyond the contact radius are ignored,
// so a wall never receives a projection from furniture in a neighbouring room.
export function compose(gl,scene,cam){
 const size=new T.Vector2(),rt=new T.WebGLRenderTarget(1,1,{type:T.HalfFloatType,depthTexture:new T.DepthTexture(1,1),samples:2})
 const quad=new T.Scene(),camera=new T.OrthographicCamera(-1,1,1,-1,0,1)
 const u={frame:{value:rt.texture},depths:{value:rt.depthTexture},resolution:{value:size},lens:{value:1}}
 const mat=new T.ShaderMaterial({uniforms:u,depthTest:false,depthWrite:false,
 vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',
 fragmentShader:`varying vec2 v; uniform sampler2D frame,depths; uniform vec2 resolution;uniform float lens;
 float distAt(vec2 uv){return 2.17/(62.-texture2D(depths,uv).x*61.965);}
 void main(){
  vec3 rgb=texture2D(frame,v).rgb;
  // Small bounded local contrast boost. Suppress outlines across hard edges.
  vec2 dx=vec2(1./resolution.x,0.),dy=vec2(0.,1./resolution.y);
  vec3 a=texture2D(frame,v+dx).rgb,b=texture2D(frame,v-dx).rgb;
  vec3 c=texture2D(frame,v+dy).rgb,d=texture2D(frame,v-dy).rgb;
  vec3 span=max(max(a,b),max(c,d))-min(min(a,b),min(c,d));
  vec3 detail=rgb-.25*(a+b+c+d);
  rgb=max(vec3(0.),rgb+.37*detail/(1.+8.*span));
  float z=distAt(v);
  float radius=clamp(.105*lens/z,2.,25.);
  float occ=0.;
  for(int i=0;i<8;i++){
    float a=float(i)*2.4;
    float r=(.13+.107*float(i))*radius;
    vec2 offset=vec2(cos(a),sin(a))*r/resolution;
    vec2 dz=z-vec2(distAt(v+offset),distAt(v-offset));
    vec2 pair=clamp(dz/max(.004,r*z/lens)-.105,-1.,1.)*(1.-smoothstep(.08,.38,abs(dz)));
    occ+=max(0.,pair.x+pair.y);
  }
  rgb*=clamp(1.-.064*occ,.6,1.);
  rgb*=1.-.13*dot(v-.5,v-.5);
  rgb=max(vec3(0.),rgb-.005);
  rgb=rgb/(1.+.47*rgb)*1.21;
  rgb=mix(vec3(dot(rgb,vec3(.21,.72,.07))),rgb,.94);
  gl_FragColor=vec4(rgb,1.);
  #include <colorspace_fragment>
 }`})
 quad.add(new T.Mesh(new T.PlaneGeometry(2,2),mat))
 return (replay=false)=>{
  if(replay){gl.render(quad,camera);return}
  gl.getDrawingBufferSize(size)
  rt.setSize(size.x,size.y);u.lens.value=size.y*cam.projectionMatrix.elements[5]*.5
  gl.setRenderTarget(rt);gl.render(scene,cam);gl.setRenderTarget(null);gl.render(quad,camera)
 }
}
