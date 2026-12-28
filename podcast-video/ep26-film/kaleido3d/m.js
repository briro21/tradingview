import * as T from 'three';import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
const W=1920,H=1080,r=new T.WebGLRenderer({antialias:false,preserveDrawingBuffer:true});r.setSize(W,H);document.body.style.margin=0;document.body.append(r.domElement);
const s=new T.Scene();s.background=new T.Color('#0B1430');s.environment=new T.PMREMGenerator(r).fromScene(new RoomEnvironment(),.03).texture;s.environmentIntensity=.55;
const cam=new T.PerspectiveCamera(38,1,.1,50);cam.position.set(0,0,9);
const k=new T.DirectionalLight('#FFE2A8',3.6);k.position.set(3,5,6);k.castShadow=true;k.shadow.mapSize.set(1024,1024);k.shadow.radius=5;Object.assign(k.shadow.camera,{left:-5,right:5,top:5,bottom:-5});k.shadow.bias=-.0008;s.add(k);const rim=new T.PointLight('#5AA0FF',60);rim.position.set(-4,-3,3);s.add(rim);const core=new T.PointLight('#FFB23A',16);core.position.set(0,0,1);s.add(core);
r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap;
let q=7;const R=()=>(q=(q*16807)%2147483647)/2147483647;
const mat=(c,m,ro,e=0)=>new T.MeshPhysicalMaterial({color:c,metalness:m,roughness:ro,clearcoat:.8,clearcoatRoughness:.15,emissive:c,emissiveIntensity:e});
const M=[mat('#F5B92E',1,.22),mat('#2F63C4',.1,.12,.12),mat('#17305F',.3,.25),mat('#CFC6B4',0,.5),mat('#E8772E',.1,.18,.15),mat('#4FA3D9',.1,.08,.2)];
const G=[];const add=(g,m,x,y,z,sc)=>{const o=new T.Mesh(g,m);o.position.set(x,y,z);o.rotation.set(R()*.9-.45,R()*.9-.45,R()*6.3);o.scale.setScalar(sc);o.castShadow=o.receiveShadow=true;s.add(o);G.push({o,x,y,z,a:R()*6.3,v:.3+R()*.7,r:o.rotation.clone()});return o};
const tri=()=>{const h=new T.Shape(),n=3+(R()*3|0);for(let i=0;i<n;i++){const a=i/n*6.283+R()*.5,d=.6+R()*.5;h[i?'lineTo':'moveTo'](Math.cos(a)*d,Math.sin(a)*d)}h.closePath();return new T.ExtrudeGeometry(h,{depth:.14,bevelEnabled:true,bevelSize:.06,bevelThickness:.06,bevelSegments:3})};
for(let i=0;i<110;i++)add(tri(),M[R()*6|0],R()*7-3.5,R()*7-3.5,R()*2.2-2.4,.45+R()*.5);
const coin=new T.CylinderGeometry(.5,.5,.1,48),ring=new T.TorusGeometry(.4,.05,10,48);
for(let i=0;i<14;i++){const c=add(coin,M[0],R()*6-3,R()*6-3,R()*1.2-.2,.6);c.rotation.x=1.2;G.at(-1).r=c.rotation.clone();const t=new T.Mesh(ring,M[0]);t.rotation.x=Math.PI/2;t.position.y=.05;c.add(t)}
const pin=new T.BoxGeometry(.05,.16,.04);
for(let i=0;i<12;i++){const c=add(new RoundedBoxGeometry(1,1,.16,3,.05),M[2],R()*6-3,R()*6-3,R()*1.2,.62);const d=new T.Mesh(new RoundedBoxGeometry(.5,.5,.1,3,.04),M[0]);d.position.z=.1;c.add(d);for(let j=0;j<20;j++){const p=new T.Mesh(pin,M[0]),e=j>>2>>0,sd=j%4,u=(e-2)*.18;p.position.set([u,u,-.56,.56][sd],[.56,-.56,u,u][sd],0);if(sd>1)p.rotation.z=1.57;c.add(p)}}
const rt=new T.WebGLRenderTarget(1080,1080,{samples:4,type:T.HalfFloatType,generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter});
const fs=new T.Scene(),fc=new T.OrthographicCamera(-1,1,1,-1,0,1),U={t:{value:rt.texture},rot:{value:0},seg:{value:6},rad:{value:0}};
fs.add(new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({uniforms:U,vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:`varying vec2 v;uniform sampler2D t;uniform float rot,seg,rad;
vec3 Q(vec2 p,float l){float r=length(p),a=atan(p.y,p.x)+rot*.35,w=6.28318/seg;a=mod(a,w);a=abs(a-w*.5);vec2 q=r*vec2(cos(a+rot),sin(a+rot));q=abs(mod(q*.62+1.,2.)-1.);return textureLod(t,q*.94+.03,l).rgb*.52;}
vec3 S(vec2 p){return Q(p,0.);}
void main(){vec2 p=(v-.5)*vec2(1.7778,1.)*1.55;vec3 c=S(p);vec3 b=max(Q(p,3.)-.42,0.)*.5+max(Q(p,4.5)-.34,0.)*.5+max(Q(p,6.)-.28,0.)*.5;c+=b*.7;
float r=length(p);float ab=.004*r;c.r=mix(c.r,S(p*(1.+ab)).r,.7);c.b=mix(c.b,S(p*(1.-ab)).b,.7);
float A=atan(p.y,p.x)+rot*.35,w=6.28318/seg,e=abs(mod(A,w)-w*.5);float seam=smoothstep(w*.5-.012/max(r,.05),w*.5,e);c+=seam*.10*vec3(1.,.85,.55);
c+=vec3(1.,.68,.25)*.09/(r*r*9.+.18);c*=1.-smoothstep(.75,1.75,r)*.75;
c=(c*(2.51*c+.03))/(c*(2.43*c+.59)+.14);c=pow(clamp(c,0.,1.),vec3(.4545));gl_FragColor=vec4(c,1.);}`})));
window.draw=t=>{const turn=t/4;const ez=x=>x<.5?8*x**4:1-(-2*x+2)**4/2;U.rot.value=ez(Math.min(1,Math.max(0,turn)))*1.5708+t*.03;
for(const g of G){const a=g.a+t*g.v*.5+U.rot.value*1.2;g.o.position.set(g.x+Math.cos(a)*.35,g.y+Math.sin(a)*.35,g.z+Math.sin(a*.7)*.2);g.o.rotation.set(g.r.x+Math.sin(a)*.4,g.r.y+Math.cos(a)*.4,g.r.z+a*.35)}
r.toneMapping=T.NoToneMapping;r.setRenderTarget(rt);r.render(s,cam);r.setRenderTarget(null);r.render(fs,fc)};draw(0);window.ok=1;
