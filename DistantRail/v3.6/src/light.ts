import * as T from 'three'
// Each pair is the transmitted light through the glazing and the dimmer of that room.
// The aperture and ceiling emitter are evaluated in world coordinates, also in mirrors.
export const energy=Array.from({length:7},()=>new T.Vector2(1,0))
export const tint=new T.Color(0xfff8ed)
export function wireMaterials(scene){
 const done=new Set()
 scene.traverse(o=>{
  if(!o.isMesh)return
  for(const m of [].concat(o.material)){
   if(!m.isMeshStandardMaterial||done.has(m))continue
   done.add(m)
   m.customProgramCacheKey=()=> 'room-light-36'
   m.onBeforeCompile=s=>{
    s.uniforms.roomEnergy={value:energy};s.uniforms.skyHue={value:tint}
    s.vertexShader='varying vec3 homePos;\n'+s.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\n homePos=(modelMatrix*vec4(transformed,1.)).xyz;')
    s.fragmentShader='uniform vec2 roomEnergy[7]; uniform vec3 skyHue; varying vec3 homePos;\n'+s.fragmentShader.replace('#include <opaque_fragment>',`
      vec3 P=homePos;
      bool east=P.x>4.;
      bool rear=P.z>8.6;
      int zone=P.z<4.8?(east?1:0):rear?(east?4:3):P.x < -4.?5:P.x>12.?6:2;
      vec2 E=roomEnergy[zone];
      vec3 N=inverseTransformDirection(normal,viewMatrix);
      vec3 q=P-vec3(zone==5?-6.8:zone==6?14.8:zone==2?4.:east?8.:0.,0.,rear?13.4:zone==2||zone>4?6.7:0.);
      float signX=east?1.:-1.;
      float signZ=rear?-1.:1.;
      vec3 lamp=vec3(0.,3.33,zone==2||zone>4?0.:-.55*signZ)-q;
      if(zone==2)lamp.x+=clamp(q.x,-5.,5.);
      vec3 windowV=vec3(3.86*signX,zone==4?2.41:1.95,clamp(q.z,-1.55,1.55))-q;
      float d=length(windowV);
      float diffuse=clamp(dot(N,normalize(windowV)),0.,1.);
      float daylight=E.x*(.46+(.32+diffuse*1.62)/(1.+.104*d*d));
      float localLight=E.y*(.51+2.52*max(0.,dot(N,normalize(lamp)))/(1.+dot(lamp,lamp)*.27));
      float edge=1.-smoothstep(0.,.36,q.y);
      float wallDist=zone==2?min(8.-abs(q.x),1.9-abs(q.z)):zone>4?min(2.8-abs(q.x),1.9-abs(q.z)):min(4.-abs(q.x),3.9-abs(q.z-.9*signZ));
      float base=1.-.28*edge*(1.-smoothstep(0.,.4,wallDist));
      vec3 lum=vec3(.0028,.004,.0068)+skyHue*daylight+vec3(1.,.819,.605)*localLight;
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
  float z=distAt(v);
  float radius=clamp(.165*lens/z,3.,42.);
  float occ=0.;
  for(int i=0;i<8;i++){
    float a=float(i)*2.4;
    float r=(.13+.107*float(i))*radius;
    vec2 offset=vec2(cos(a),sin(a))*r/resolution;
    vec2 dz=z-vec2(distAt(v+offset),distAt(v-offset));
    vec2 pair=clamp(dz/max(.004,r*z/lens)-.105,-1.,1.)*(1.-smoothstep(.08,.38,abs(dz)));
    occ+=max(0.,pair.x+pair.y);
  }
  rgb*=clamp(1.-.085*occ,.52,1.);
  rgb*=1.-.13*dot(v-.5,v-.5);
  rgb=rgb/(1.+.23*rgb)*1.08;
  gl_FragColor=vec4(rgb,1.);
  #include <colorspace_fragment>
 }`})
 quad.add(new T.Mesh(new T.PlaneGeometry(2,2),mat))
 return ()=>{
  gl.getDrawingBufferSize(size)
  rt.setSize(size.x,size.y);u.lens.value=size.y*cam.projectionMatrix.elements[5]*.5
  gl.setRenderTarget(rt);gl.render(scene,cam);gl.setRenderTarget(null);gl.render(quad,camera)
 }
}
