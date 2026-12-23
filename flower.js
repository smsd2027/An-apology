// 3D bouquet: petals, leaves and wrap are curved surfaces covered in words
var Bloom=(()=>{
const R=new THREE.WebGLRenderer({canvas:c,antialias:true,alpha:true});
const scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(40,1,.05,60),V=(x,y,z)=>new THREE.Vector3(x,y,z),U={t:{value:0},tex:{value:null}};
const M={p:[],b:[],s:[],col:[],d:[],idx:[]},W={p:[],b:[],s:[],ax:[],ay:[],col:[],d:[],row:[]};
let ratio=[],bouquet=new THREE.Group(),built=false,front,rnd=Math.random;scene.add(bouquet);
function atlas(){const k=document.createElement('canvas');k.width=1024;k.height=64*F.length;const g=k.getContext('2d');g.fillStyle='#fff';g.textBaseline='middle';
 F.forEach((w,i)=>{g.font="600 44px 'Playfair Display',serif";ratio[i]=Math.min(g.measureText(w).width+16,1024)/64;g.fillText(w,8,i*64+32,1008)});
 U.tex.value=new THREE.CanvasTexture(k);U.tex.value.anisotropy=8}
const scatter=()=>V((rnd()-.5)*9,(rnd()-.5)*12,(rnd()-.5)*6);
let n=0;
// f(u,v,open) -> point. u,v in 0..1
function surface(f,dark,light,delay,rows,h){
 const nu=12,nv=8,base=M.p.length/3,s=scatter().multiplyScalar(.6),A=new THREE.Color(dark),B=new THREE.Color(light),C=new THREE.Color();
 for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){const u=i/nu,v=j/nv,p=f(u,v,1),b=f(u,v,0);
  M.p.push(...p);M.b.push(...b);M.s.push(...s);M.d.push(delay);
  C.copy(A).lerp(B,v*v*.75);if(j==nv)C.lerp(new THREE.Color('#ffe3ef'),.55);M.col.push(C.r,C.g,C.b)}
 for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const a=base+j*(nu+1)+i,d=a+nu+1;M.idx.push(a,a+1,d,a+1,d+1,d)}
 for(let r=0;r<rows;r++){const v=1-r*(.92/rows)-.03;let u=rnd()*.05;
  const pts=[...Array(21)].map((_,i)=>f(i/20,v,1));let len=0;for(let i=1;i<=20;i++)len+=pts[i].distanceTo(pts[i-1]);
  while(u<.97){const row=n++%F.length,w=h*ratio[row],du=Math.min(w/len,1-u);if(du<.06)break;const m=u+du/2;
   const at=o=>{const p=f(m,v,o),ax=f(Math.min(1,m+.02),v,o).sub(f(Math.max(0,m-.02),v,o)).normalize(),ay=f(m,Math.min(1,v+.03),o).sub(f(m,v-.03,o)).normalize();return{p,ax,ay}};
   const o=at(1),b=at(0),out=o.ax.clone().cross(o.ay).normalize().multiplyScalar(.006);
   W.p.push(...o.p);W.b.push(...b.p);W.s.push(...scatter());W.ax.push(...o.ax.multiplyScalar(Math.min(w,du*len)));W.ay.push(...o.ay.multiplyScalar(h));
   const col=new THREE.Color(light).lerp(new THREE.Color('#fff6fa'),r?.45+rnd()*.5:1);W.col.push(col.r,col.g,col.b);W.d.push(delay+rnd()*1.2);W.row.push(row);u+=du+.012/len}}
}
function rose(center,dir,size,delay){
 const q=new THREE.Quaternion().setFromUnitVectors(V(0,1,0),dir.normalize());
 // petals: [count, radius, height, flare, span]
 [[3,.16,.5,-.06,2.6],[3,.27,.52,0,2.5],[4,.4,.5,.07,2.0],[5,.56,.44,.16,1.6],[5,.74,.34,.3,1.55],[6,.95,.2,.42,1.3]].forEach(([count,r,h,flare,span],l)=>{
  for(let k=0;k<count;k++){const a0=k*6.283/count+l*1.1+rnd()*.25;
   surface((u,v,o)=>{const side=u*2-1,a=a0+side*span/2,edge=1-.3*side**4;
    const rad=size*(o?r*Math.sin(Math.min(1,v*1.25)*1.45)+flare*v**4:(.06+r*.42)*Math.sin(.25+v*2.5));
    const y=size*(o?h*v*edge-l*.025+.03*Math.sin(side*7+k)*v**3:(.75-l*.03)*v*edge);
    return V(Math.cos(a)*rad,y,Math.sin(a)*rad).applyQuaternion(q).add(center)},
   l<2?'#4a1f38':'#63304d',['#b96f93','#c57d9f','#ce8cab','#d697b5','#dea6c0','#e3b0c8'][l],delay+(5-l)*.25,l<2?3:4,size*.082)}});
}
function leaf(a,dir,len,wid,delay){const side=dir.clone().cross(V(0,0,1)).normalize();
 surface((u,v,o)=>{const t=u,s=(v*2-1)*Math.sin(Math.PI*(t*.94+.03))*wid;return a.clone().addScaledVector(dir,t*len*(o?1:.3)).addScaledVector(side,s*(o?1:.2)).add(V(0,0,Math.sin(t*3)*.18-Math.abs(s)*.4))},'#1f4a3a','#79c29c',delay,4,.06)}
function build(){
 if(built)return;built=true;atlas();
 const base=V(0,-1.35,0),heads=[[0,.55,.55,.66],[-.72,.72,.15,.52],[.72,.74,.15,.52],[-.34,1.3,-.1,.5],[.42,1.33,-.15,.5],[-.62,.08,.3,.43],[.64,.08,.3,.43]];
 heads.forEach(([x,y,z,s],i)=>{const p=V(x,y,z),dir=V(x*.55,(y-.4)*.6+.25,1);rose(p,dir,s,1.6+i*.35);
  surface((u,v)=>{const a=u*6.283,m=base.clone().lerp(p,v);m.x*=1+.15*(1-v);return m.add(V(Math.cos(a)*.022,0,Math.sin(a)*.022-.05*Math.sin(v*3.14)))},'#234f39','#5c9f7a',.6,0,.03)});
 [[-.5,.55,-.9,.5],[.5,.55,.9,.5],[-.3,1,-.55,.83],[.3,1,.55,.83],[-.4,.1,-1,-.15],[.4,.1,1,-.15],[0,1.1,0,1]].forEach(([x,y,dx,dy],i)=>leaf(V(x,y,-.25),V(dx,dy,0).normalize(),.85,.24,1+i*.1));
 // wrapping paper: back sheet, two folded front flaps
 const paper=(a0,a1,top,depth,d,dark,light)=>surface((u,v,o)=>{const a=a0+(a1-a0)*u,r=(.14+v**.8*1.02)*(o?1:.35),y=-1.55+v*(top+1.55+.2*Math.abs(Math.sin(a*3))*v);return V(Math.sin(a)*r,y,Math.cos(a)*r*depth)},dark,light,d,11,.075);
 paper(1.7,4.58,.95,.6,.1,'#3d2036','#a9728f');paper(-1.75,.25,.05,.75,.3,'#5a2f4c','#c995b1');paper(-.25,1.75,-.05,.82,.5,'#66364f','#d9abc3');
 // ribbon and bow
 surface((u,v)=>{const a=u*6.283;return V(Math.sin(a)*.42,-1.03+v*.12,Math.cos(a)*.34)},'#d98fb0','#ffe0ee',2.5,1,.05);
 [-1,1].forEach(s=>{surface((u,v)=>{const a=u*6.283;return V(s*(.22-.22*Math.cos(a)),-.97+Math.sin(a)*.13+(v-.5)*.08,.36+.03*Math.sin(a))},'#c8769b','#ffd5e8',3,1,.035);
  surface((u,v)=>V(s*u*.3+(v-.5)*.08,-.98-u*.55,.37+u*.08),'#c8769b','#ffd5e8',3.1,1,.035)});
 meshes();
}
const move=`uniform float t;attribute vec3 bud,start,tint;attribute float delay;varying vec3 vC;varying float vK;
vec3 place(vec3 open){float k=clamp((t-delay)/2.4,0.,1.);k=1.-pow(1.-k,3.);vK=k;float o=smoothstep(0.,1.,clamp((t-4.6-delay*.35)/3.,0.,1.));
vec3 q=mix(start,mix(bud,open,o),k);float a=(1.-k)*4.;q.xz=mat2(cos(a),-sin(a),sin(a),cos(a))*q.xz;return q;}`;
function meshes(){
 const g=new THREE.BufferGeometry(),set=(g,k,a,s,T=THREE.BufferAttribute)=>g.setAttribute(k,new T(new Float32Array(a),s));
 set(g,'position',M.p,3);set(g,'bud',M.b,3);set(g,'start',M.s,3);set(g,'tint',M.col,3);set(g,'delay',M.d,1);g.setIndex(M.idx);
 const mat=(vertexShader,fragmentShader,extra)=>new THREE.ShaderMaterial({uniforms:U,vertexShader,fragmentShader,side:THREE.DoubleSide,...extra});
 const a=new THREE.Mesh(g,mat(move+`varying vec3 vP;void main(){vC=tint;vec4 m=modelViewMatrix*vec4(place(position),1.);vP=m.xyz;gl_Position=projectionMatrix*m;}`,
  `varying vec3 vC,vP;varying float vK;void main(){if(vK<.6)discard;vec3 N=normalize(cross(dFdx(vP),dFdy(vP)));float l=.62+.5*abs(dot(N,normalize(vec3(.3,.7,.65))));gl_FragColor=vec4(vC*l*.78,1.);}`,{polygonOffset:true,polygonOffsetFactor:2,polygonOffsetUnits:2}));
 const q=new THREE.InstancedBufferGeometry(),pl=new THREE.PlaneGeometry(1,1);q.index=pl.index;q.attributes.position=pl.attributes.position;q.attributes.uv=pl.attributes.uv;
 const I=THREE.InstancedBufferAttribute;[['offset',W.p,3],['bud',W.b,3],['start',W.s,3],['ax',W.ax,3],['ay',W.ay,3],['tint',W.col,3],['delay',W.d,1],['row',W.row,1]].forEach(([k,v,s])=>set(q,k,v,s,I));q.instanceCount=W.d.length;
 const b=new THREE.Mesh(q,mat(move+`attribute vec3 offset,ax,ay;attribute float row;varying vec2 vU;varying float vR,vW;void main(){vC=tint;vU=uv;vR=row;vW=length(ax)/length(ay);
  vec3 p=place(offset)+ax*position.x+ay*position.y;vec4 m=modelViewMatrix*vec4(p,1.);m.xyz*=.975;gl_Position=projectionMatrix*m;}`,
  `uniform sampler2D tex;varying vec3 vC;varying vec2 vU;varying float vR,vW,vK;void main(){float x=gl_FrontFacing?vU.x:1.-vU.x;vec2 st=vec2(x*vW*64./1024.,1.-(vR+1.-vU.y)/${F.length}.);
  float al=texture2D(tex,st).a*vK;if(al<.18)discard;gl_FragColor=vec4(vC,al);}`,{transparent:true}));
 a.frustumCulled=b.frustumCulled=false;bouquet.add(a,b);
}
const N=350,sp=new THREE.BufferGeometry(),pos=new Float32Array(N*3);for(let i=0;i<N*3;i+=3){pos[i]=(rnd()-.5)*7;pos[i+1]=(rnd()-.5)*10;pos[i+2]=(rnd()-.5)*4-.5}
sp.setAttribute('position',new THREE.BufferAttribute(pos,3));
const dot=document.createElement('canvas');dot.width=dot.height=32;{const g=dot.getContext('2d'),r=g.createRadialGradient(16,16,0,16,16,16);r.addColorStop(0,'#fff');r.addColorStop(.2,'#ffd6e8aa');r.addColorStop(1,'#0000');g.fillStyle=r;g.fillRect(0,0,32,32)}
const stars=new THREE.Points(sp,new THREE.PointsMaterial({map:new THREE.CanvasTexture(dot),size:.09,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending}));scene.add(stars);
const ease=v=>{v=Math.max(0,Math.min(1,v));return v*v*(3-2*v)};
function draw(now,t){
 stars.position.y=Math.sin(now/4000)*.3;stars.rotation.z=Math.sin(now/9000)*.08;stars.material.opacity=.7+.3*Math.sin(now/600);
 bouquet.visible=t!==null;const T=t||0;U.t.value=T;
 bouquet.rotation.y=Math.sin((T-8)*.6)*.32*ease((T-4)/3)*(1-ease((T-11)/2));
 const d=Math.max(3/ (2*Math.tan(.349)*cam.aspect),5.6),z=ease((T-11.5)/6.5);
 const front=V(0,.66,.7),from=V(0,-.02,d),to=V(0,1.18,2.15);
 cam.position.lerpVectors(from,to,z);cam.lookAt(V(0,-.02,0).lerp(front,z));
 R.render(scene,cam);return z;
}
function size(){R.setPixelRatio(Math.min(devicePixelRatio||1,2));R.setSize(innerWidth,innerHeight,false);cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix()}
return{build,draw,size};
})();
