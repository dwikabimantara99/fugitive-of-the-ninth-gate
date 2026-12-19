/* District construction (ENV): textures, palettes, placement. */
"use strict";
(function(){const{PI,sin,cos,atan2,hypot,abs,floor,max,min,round}=Math;function seeded(seed){let s=seed>>>0;return function(){s=(s*1664525+1013904223)>>>0;return s/4294967296;};}function ct(T,w,h,draw){
const c=document.createElement("canvas");c.width=w;c.height=h;draw(c.getContext("2d"),w,h);const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=4;if(T.sRGBEncoding!==undefined)t.encoding=T.sRGBEncoding;
return t;}function spk(c,w,h,n,colors,rMax,R,alpha){for(let i=0;i<n;i++){c.globalAlpha=alpha*(.35+R()*.65);c.fillStyle=colors[floor(R()*colors.length)];const r=.6+R()*rMax;c.beginPath();c.arc(R()*w,R()*h,r,0,6.2832);c.fill();}

/* -- Canvas textures and district palettes -- */
c.globalAlpha=1;}let texC=null;const proto={};function textures(T){if(texC)return texC;const R=seeded(4711);
const tiles=(base,tones,rows,cols)=>ct(T,256,256,(c,w,h)=>{c.fillStyle=base;c.fillRect(0,0,w,h);
const rh=h/rows,cw=w/cols;for(let r=0;r<rows;r++)for(let q=-1;q<cols+1;q++){const x=q*cw+(r%2)*cw/2+2,y=r*rh+2;
c.fillStyle=tones[floor(R()*tones.length)];c.fillRect(x,y,cw-4,rh-4);
c.globalAlpha=.32;c.fillStyle="#e8dcc6";c.fillRect(x+3,y+2,cw-10,3);
c.fillStyle="#2e271e";c.fillRect(x+3,y+rh-7,cw-10,3);c.globalAlpha=1;}
spk(c,w,h,700,tones,1.5,R,.45);});
const stone=tiles("#3d342a",["#6d5c46","#7a6750","#5f5142","#837257","#75624c"],9,7);
const roof=tiles("#574c42",["#b9a894","#a8977f","#c4b29c","#9c8a72"],7,8);
const wood=ct(T,256,256,(c,w,h)=>{const tones=["#86603c","#75502f","#8f6a42","#6d4a2c","#7f5a36"],pw=w/5;
for(let q=0;q<5;q++){c.fillStyle=tones[q];c.fillRect(q*pw+1,0,pw-2,h);
for(let i=0;i<15;i++){c.globalAlpha=.16+R()*.22;c.strokeStyle=R()>.5?"#4e351d":"#a37c4e";
const x=q*pw+3+R()*(pw-6);c.beginPath();c.moveTo(x,0);c.quadraticCurveTo(x+(R()-.5)*9,h/2,x,h);c.stroke();}
c.globalAlpha=1;c.fillStyle="rgba(40,26,14,.85)";c.fillRect(q*pw-1,0,2,h);}
spk(c,w,h,420,["#54381e","#9c7448"],1.3,R,.4);});
const crate=ct(T,128,128,(c,w,h)=>{c.fillStyle="#8a653e";c.fillRect(0,0,w,h);
for(let i=0;i<4;i++){c.fillStyle=["#93703f","#7f5c36","#8a653e","#86603c"][i];c.fillRect(0,i*32+1,w,30);}
c.strokeStyle="#5d4023";c.lineWidth=13;c.strokeRect(7,7,w-14,h-14);
c.beginPath();c.moveTo(10,h-10);c.lineTo(w-10,10);c.stroke();spk(c,w,h,260,["#5d4023","#a87f4f"],1.4,R,.45);});
const grass=ct(T,256,256,(c,w,h)=>{c.fillStyle="#75855a";c.fillRect(0,0,w,h);
for(let i=0;i<90;i++){const x=R()*w,y=R()*h,r=8+R()*30,g=c.createRadialGradient(x,y,2,x,y,r);
g.addColorStop(0,"rgba(70,88,48,.16)");g.addColorStop(1,"rgba(70,88,48,0)");c.fillStyle=g;
c.beginPath();c.arc(x,y,r,0,6.2832);c.fill();}
for(let i=0;i<2400;i++){c.globalAlpha=.1+R()*.18;c.strokeStyle=["#4c6034","#98a878","#687a48"][i%3];
const x=R()*w,y=R()*h;c.beginPath();c.moveTo(x,y);c.lineTo(x+(R()-.5)*3,y-2-R()*4);c.stroke();}
spk(c,w,h,500,["#4a3d28","#8a945f"],1.8,R,.5);});
const fadeTex=radial=>ct(T,256,256,(c,w,h)=>{c.drawImage(stone.image,0,0,w,h);
c.globalCompositeOperation="destination-in";
const g=radial?c.createRadialGradient(128,128,40,128,128,128):c.createLinearGradient(0,0,w,0);
for(const[o,a]of radial?[[0,1],[.72,1],[1,0]]:[[0,0],[.2,1],[.8,1],[1,0]])g.addColorStop(o,"rgba(0,0,0,"+a+")");
c.fillStyle=g;c.fillRect(0,0,w,h);});
texC={stone,roof,wood,crate,grass,road:fadeTex(false),plaza:fadeTex(true)};return texC;}
const THEMES=[
[[0x7a4a38,0x33524c,0x6e3540,0x8a5c34],0x5a3d24,0xc9a24d,[0x4a7a72,0xb06a48,0xc2a15c,0x9a5a68,0x5a6a8a],0xffb85c,0x8f9484,0],
[[0x175e5a,0x2a6f5e,0x3d5a4c,0x1d7874],0x43301e,0x8a6d3b,[0xf2c14e,0x2a9d8f,0xe9c46a,0x7fb069],0xffb703,0x8fa393,0],
[[0xb5502e,0xc65f36,0xa8482a,0xbf6a3d],0x6b4426,0x2a9d8f,[0xffffff,0xf4a261,0x2a9d8f,0xe76f51,0xe9c46a],0xffd98a,0x96754f,0],
[[0x2b3a67,0x36477a,0x24365e,0x3d4f80],0x3d2f22,0x8ecae6,[0x8ecae6,0xffd166,0x4361ee,0xffffff],0xffc46b,0x93a7ba,1],
[[0x4a2d6b,0x5c3a80,0x3b2457,0x53317a],0x38284a,0xc9a24d,[0xc9a24d,0x7b2cbf,0x53e6d4,0xb8a9e8],0x9bf6ff,0xa79bb8,0]];function theme(L){const over=[{},{},{},{roofs:[0x3d5a6b,0x2b4a5e,0x54626e,0x71563a],roadTint:0x8a7a5e},
{roofs:[0x8a4a2a,0x6b3a24,0x9a5a30,0x7a4a34]},{roofs:[0x4a6b7a,0x3d5a6b,0x5a7d8c,0x46626e],snow:false},{},{roofs:[0x5a4a3a,0x4a3d30,0x6b5540,0x54443a],roadTint:0x7d7264},{},{}];
const i=typeof L==="number"?L:0,a=THEMES[[0,1,2,1,0,3,3,0,4,4][i]]||THEMES[0];return Object.assign({roofs:a[0],timber:a[1],trim:a[2],flags:a[3],flowers:a[3],lantern:a[4],roadTint:a[5],snow:!!a[6]},over[i]||{});}

/* -- addDistrict: builders, instancing, model placement -- */
function addDistrict(T,world,L,R,H,S){R=typeof R==="function"?R:seeded(20261218);H=H||{};const TH=theme(L);const tex=textures(T);const C={houses:0,barrels:0,crates:0,flags:0,lanterns:0,trees:0,cover:0,veg:0};
const G=new T.Group();G.name="env-district";world.add(G);const std=(o)=>new T.MeshStandardMaterial(o);const tt=(base,color,rx,ry,rough)=>{const t=base.clone();t.needsUpdate=true;t.repeat.set(rx||1,ry||1);
return std({map:t,color:color===undefined?0xffffff:color,roughness:rough===undefined?.9:rough,metalness:.02});};
const M=(color,rough)=>H.mat?H.mat(color,rough===undefined?.85:rough):std({color,roughness:rough===undefined?.85:rough});const roM=TH.roofs.map((c)=>tt(tex.roof,c,1,1,.92));const tiM=tt(tex.wood,0x9a7a58,1,1,.9);
const dTim=M(TH.timber,.9);const stM=tt(tex.stone,0xcfc4b2,1,1,.98);const woM=tt(tex.wood,0xffffff,1,1,.9);const trM=M(TH.trim,.55);const irM=M(0x272d36,.6);
const apM=tt(tex.plaza,0x9a8a72,6,6,.98);apM.transparent=true;apM.opacity=.5;apM.depthWrite=false;const uB=new T.BoxGeometry(1,1,1);const uC=new T.CylinderGeometry(1,1,1,10);
const uN=new T.ConeGeometry(1,1,9);const uS=new T.SphereGeometry(1,12,9);function mk(geo,material,x,y,z){const m=new T.Mesh(geo,material);m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;G.add(m);return m;}
function B(w,h,d,material,x,y,z,rx,ry,rz){const m=mk(uB,material,x,y,z);m.scale.set(w,h,d);m.rotation.set(rx||0,ry||0,rz||0);return m;}
function CY(r,h,material,x,y,z){const m=mk(uC,material,x,y,z);m.scale.set(r,h,r);return m;}function SP(r,material,x,y,z,sy){const m=mk(uS,material,x,y,z);m.scale.set(r,r*(sy||1),r);return m;}
function CN(r,h,material,x,y,z){const m=mk(uN,material,x,y,z);m.scale.set(r,h,r);return m;}const dummy=new T.Object3D();const tmpC=new T.Color();function inst(geo,material,list,shadow){if(!list.length)return null;
const m=new T.InstancedMesh(geo,material,list.length);list.forEach((tr,i)=>{dummy.position.set(...tr.p);dummy.rotation.set(...(tr.r||[0,0,0]));dummy.scale.set(...(tr.s||[1,1,1]));
dummy.updateMatrix();m.setMatrixAt(i,dummy.matrix);if(tr.c!==undefined&&m.setColorAt)m.setColorAt(i,tmpC.set(tr.c));});if(m.instanceMatrix)m.instanceMatrix.needsUpdate=true;
if(m.instanceColor)m.instanceColor.needsUpdate=true;m.castShadow=shadow!==false;m.receiveShadow=true;G.add(m);return m;}const FA=window.FUGITIVE_ASSETS,FG=window.FUGITIVE_GLB;const hasA=(k)=>FA&&FA[k]&&FG;
const pick=(arr)=>arr[floor(R()*arr.length)%arr.length];const ac=(x,z,hw,hd,h)=>{if(H.addCollider)H.addCollider(x,z,hw,hd,h);};
const mute=(m,f)=>{m.userData.mute=f;m.onBeforeCompile=q=>{q.fragmentShader=q.fragmentShader.replace("#include <color_fragment>","#include <color_fragment>\ndiffuseColor.rgb=mix(vec3(dot(diffuseColor.rgb,vec3(.333))),diffuseColor.rgb,"+f+");")};m.customProgramCacheKey=()=>"m"+f};
const block=[],plots=[];const hAt=(x,z)=>{const b=L===5||L===6||L===9?min(3,max(0,(34-z)/26))*.55:L===1||L===8?-.25+.2*sin(x*.08):L===7?min(1,max(0,1-abs(z+x*.55)/30))*.7:.2+.18*sin(x*.09+z*.06);let rd=1e9;
for(const r of S.roads)rd=min(rd,seg(x,z,r).d-r[4]/2);const lf=min(1,max(0,(rd-1.5)/12));return max(-.3,b*lf+lf*(.26+.2*sin(x*.11+z*.07)+.15*sin(-x*.05+z*.13)));};
const place=(root,x,z,yaw)=>{root.position.set(x,root.position.y+hAt(x,z)-.04,z);root.rotation.y=yaw;G.add(root);return root;};function model(key,h,fx){let p=proto[key];if(!p){const root=FG.buildModel(FA[key],1).root;
let sk=false;const noCast=/bush|shrub|fern|grass|rocks|log|pathstone|reeds|stall|cart|crates|hay|fence|board|well|fountain|lantern|signpost/.test(key);
root.traverse((o)=>{if(o.isMesh){o.castShadow=!noCast;o.receiveShadow=true;if(o.isSkinnedMesh)sk=true;}});if(fx)fx(root);p=proto[key]={root,sk};}
const root=p.sk?FG.buildModel(FA[key],1).root:p.root.clone(true);root.scale.multiplyScalar(h);root.position.y*=h;return root;}function house(x,z,yaw,variant,scale){
const root=model(["house","houseb","housec","housed"][variant%4],8.4*(scale||1),(r)=>r.traverse((o)=>{if(!o.isMesh||!o.material)return;const m=o.material;if(m.color){m.color.lerp(new T.Color(0x8a8d90),.3).multiplyScalar(.58);
if(/Wall|Accent/.test(m.name||""))mute(m,.3);}if(/Glass|LampGlow/.test(m.name||"")){m.emissive=new T.Color(0xffb45e);m.emissiveIntensity=.55;}}));place(root,x,z,yaw);
const cs=abs(cos(yaw)),sn=abs(sin(yaw)),sc=(scale||1)*.8;ac(x,z,(7.68*cs+7.9*sn)/2*sc,(7.68*sn+7.9*cs)/2*sc,7*sc);block.push([x,z,7.6]);C.houses++;return root;}

const fL=[],buL=[],caL=[],coL=[],apL=[],poL=[],tuL=[];const lamp=(x,y,z,cord)=>{buL.push({p:[x,y,z],s:[.17,.2,.17]});caL.push({p:[x,y+.24,z],s:[.3,.22,.3]});
caL.push({p:[x,y-.24,z],s:[.2,.07,.2]});if(cord)coL.push({p:[x,y+.24+cord/2,z],s:[.022,cord,.022]});C.lanterns++;};function ropeSeg(a,b,r,material){
const va=new T.Vector3(a[0],a[1],a[2]),vb=new T.Vector3(b[0],b[1],b[2]);const dir=vb.clone().sub(va),len=dir.length();const m=new T.Mesh(uC,material);m.scale.set(r,len,r);
m.position.copy(va.clone().add(vb).multiplyScalar(.5));m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),dir.normalize());G.add(m);return m;}function bunt(a,b,sag,faceYaw,withLanterns){const steps=14;let prev=null;
for(let i=0;i<=steps;i++){const t=i/steps;const p=[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t-sin(t*PI)*sag,a[2]+(b[2]-a[2])*t];if(prev)ropeSeg(prev,p,.022,dTim);if(i>0&&i<steps){
const slope=atan2(cos(t*PI)*sag*PI,hypot(b[0]-a[0],b[2]-a[2]));const big=L===2;fL.push({p:[p[0],p[1]-(big?.48:.32),p[2]],r:[0,faceYaw,slope*(faceYaw?0:1)+3.1416],s:big?[.85,1.3,.04]:[.36,.66,.04],c:pick(TH.flags)});
C.flags++;}if(withLanterns&&(i===4||i===10))lamp(p[0],p[1]-.62,p[2],.38);prev=p;}}function tree(x,z,s,pine){const key=pine?"treepine":["treeoak","treemaple","treewillow","treeblossom","treebirch"][abs(round(x*7+z*13))%5];
if(!hasA(key))return;const root=model(key,6.4*s,(r)=>r.traverse((o)=>{if(o.isMesh&&o.material){const m=o.material;m.alphaTest=.7;m.transparent=false;
if(/maple|blossom/.test(key)&&m.color){mute(m,.5);m.color.multiplyScalar(.72);}}}));place(root,x,z,(x*1.7+z)%6.28);ac(x,z,.34*s,.34*s,3.2);block.push([x,z,3.2]);C.trees++;}
const baP=[[.01,0],[.3,0],[.39,.2],[.43,.46],[.39,.72],[.3,.92],[.01,.92]]
.map((p)=>new T.Vector2(p[0],p[1]));const baL=[],hoL=[],crL=[];const barrels=(x,z,n)=>{for(let i=0;i<n;i++){const bx=x+(R()-.5)*1.15,bz=z+(R()-.5)*1.15;const stacked=i===n-1&&n>3;
const by=stacked?.92:0,bs=.92+R()*.16;baL.push({p:[bx,by,bz],r:[0,R()*3,0],s:[bs,bs,bs],c:pick([0xffffff,0xe8d8c0,0xd8c4a8])});for(const hy of [.18,.74])
hoL.push({p:[bx,by+hy*bs,bz],r:[PI/2,0,0],s:[bs,bs,bs]});C.barrels++;}ac(x,z,.62,.62,1.);};const crates=(x,z,n)=>{for(let i=0;i<n;i++){const layer=floor(i/2);
crL.push({p:[x+(i%2)*1.02-.5,.48+layer*.97,z+(R()-.5)*.3],r:[0,(R()-.5)*.35,0],s:[.96,.96,.96]});C.crates++;}ac(x,z,.95,.55,1.9);};function prop(key,x,z,yaw,h,hw,hd){if(!hasA(key))return;
const root=model(key,h,(r)=>r.traverse((o)=>{if(!o.isMesh||!o.material)return;const m=o.material,n=m.name||"";if(/bush|shrub|grass|fern|reeds|log|rocks|pathstone/.test(key)){m.alphaTest=.7;m.transparent=false;}
if(key!=="ansel"&&/Lamp|Glow|Glass/.test(n)){m.emissive=new T.Color(0xffb45e);m.emissiveIntensity=.9;}if(!m.color)return;if(key==="pathstone")m.color.setHex(0x565a52);if(key==="rocks")m.color.multiplyScalar(.72);
if(/stall|fountain/.test(key)){mute(m,.5);m.color.multiplyScalar(.82);}if(/bush|shrub/.test(key)){mute(m,.62);m.color.multiplyScalar(.74);}if(/towngate|bridge/.test(key))m.color.multiplyScalar(.62);
if(!/Lamp|Glow|Glass/.test(n))m.color.multiplyScalar(.86);if(/Stone|Cobble/.test(n))m.color.multiplyScalar(.68);}));if(/bush|shrub/.test(key))root.scale.set(root.scale.x*1.3,root.scale.y*.8,root.scale.z*1.15);
if(L===0&&key==="well"&&x>17&&x<18)root.name="menuWell";place(root,x,z,yaw);if(hw){const cs=abs(cos(yaw)),sn=abs(sin(yaw));ac(x,z,(hw*cs+hd*sn)*.78,(hw*sn+hd*cs)*.78,h);
block.push([x,z,max(hw,hd)+3.2]);C.props=(C.props||0)+1;}}S=S||{spawn:[0,50],portal:[0,-50],npc:[0,40],land:[0,-44,"court"],districts:[[0,0,10]],roads:[[0,52,0,-52,8]],points:[]};const seg=(x,z,r)=>{
const dx=r[2]-r[0],dz=r[3]-r[1],L2=dx*dx+dz*dz||1;const t=max(0,min(1,((x-r[0])*dx+(z-r[1])*dz)/L2));return{d:hypot(x-(r[0]+dx*t),z-(r[1]+dz*t)),x:r[0]+dx*t,z:r[1]+dz*t};};const near=(a,x,z,d)=>a.some((q)=>hypot(x-q[0],z-q[1])<d);
const roadNear=(x,z,d)=>S.roads.some((r)=>seg(x,z,r).d<r[4]/2+d);const KO=[S.spawn,S.portal,S.npc,[S.land[0],S.land[1]]]
.concat((S.points||[]).flat());const wet=(x,z,pad)=>(S.water||[]).some((w)=>
abs(x-w[0])<w[2]/2+(pad||0)&&abs(z-w[1])<w[3]/2+(pad||0));const clear=(x,z,roadPad,pointPad)=>
abs(x)<50&&abs(z)<50&&!wet(x,z,2)&&
S.roads.every((r)=>seg(x,z,r).d>r[4]/2+roadPad)&&
KO.every((q)=>hypot(x-q[0],z-q[1])>pointPad)&&
S.districts.every((d)=>hypot(x-d[0],z-d[1])>d[2]*.72);const waM=new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{uTime:{value:0}},

vertexShader:"varying vec3 vW;varying vec2 vUv;void main(){vUv=uv;vec4 wp=modelMatrix*vec4(position,1.0);vW=wp.xyz;gl_Position=projectionMatrix*viewMatrix*wp;}",fragmentShader:"varying vec3 vW;varying vec2 vUv;uniform float uTime;void main(){vec2 p=vW.xz*.55;"+
"float w=sin(p.x*1.7+uTime*.9)*sin(p.y*1.4-uTime*.7)+sin(p.x*4.3-uTime*1.6+p.y*3.1)*.6;"+
"vec3 n=normalize(vec3(w*.06,1.,w*.045)),v=normalize(cameraPosition-vW);"+
"float f=pow(1.-max(dot(v,n),0.),3.);"+
"vec3 c=mix(vec3(.05,.23,.24),vec3(.16,.38,.4),.12+.5*f);"+
"c+=vec3(1.,.78,.45)*pow(max(dot(n,normalize(v+normalize(vec3(-.45,.4,-.7)))),0.),140.)*1.6;"+
"float e=min(min(vUv.x,1.-vUv.x),min(vUv.y,1.-vUv.y));c+=vec3(.72,.88,.86)*smoothstep(.012,.0,e)*(.3+.22*sin(uTime*2.+p.x*7.));gl_FragColor=vec4(c,.9);}"});G.userData.waterMat=waM;for(const w of S.water||[]){const m=new T.Mesh(new T.PlaneGeometry(w[2],w[3]),waM);m.rotation.x=-PI/2;m.position.set(w[0],.06,w[1]);m.receiveShadow=true;G.add(m);}const bkL=[],cpL=[];for(const w of S.water||[]){const segB=(x,z,ry)=>{if(roadNear(x,z,.3)||near(KO,x,z,3))return;bkL.push({p:[x,.3,z],r:[0,ry,0],s:[2.05,.62,.72]});cpL.push({p:[x,.66,z],r:[0,ry,0],s:[2.15,.12,.86]});ac(x,z,ry?.36:1.02,ry?1.02:.36,.72);};for(let x=w[0]-w[2]/2+1;x<w[0]+w[2]/2;x+=2.05){segB(x,w[1]-w[3]/2,0);segB(x,w[1]+w[3]/2,0);}for(let z=w[1]-w[3]/2+1;z<w[1]+w[3]/2;z+=2.05){segB(w[0]-w[2]/2,z,1.57);segB(w[0]+w[2]/2,z,1.57);}}inst(uB,stM,bkL);inst(uB,trM,cpL);
for(const r of S.roads){const len=hypot(r[2]-r[0],r[3]-r[1]);const rm=L===1?woM:tt(tex.stone,TH.roadTint,max(2,r[4]/1.7),len/1.7,.98);
const m=new T.Mesh(new T.PlaneGeometry(r[4]*1.12,len+r[4]*.5),rm);m.rotation.x=-PI/2;m.rotation.z=atan2(r[2]-r[0],r[3]-r[1])+PI;m.position.set((r[0]+r[2])/2,.06,(r[1]+r[3])/2);m.receiveShadow=true;G.add(m);}
for(const d of S.districts){const pm=tt(tex.stone,0xa89474,d[2]*1.15,d[2]*1.15,.98);pm.transparent=true;pm.opacity=.95;pm.depthWrite=false;const m=new T.Mesh(new T.CircleGeometry(d[2]*.98,28),pm);
m.rotation.x=-PI/2;m.position.set(d[0],.045,d[1]);m.receiveShadow=true;G.add(m);}if(S.rails){const r=S.roads[1],dx=r[2]-r[0],dz=r[3]-r[1],len=hypot(dx,dz);const yaw=atan2(dx,dz),px=dz/len,pz=-dx/len,ties=[];
for(const side of [-.75,.75]){const rail=B(.12,.14,len+46,irM,
(r[0]+r[2])/2+px*side+dx/len*8,.12,(r[1]+r[3])/2+pz*side+dz/len*8,0,yaw,0);rail.castShadow=false;}for(let t=-22;t<len+24;t+=1.6)
ties.push({p:[r[0]+dx/len*t,.06,r[1]+dz/len*t],r:[0,yaw,0],s:[2.3,.1,.42]});inst(uB,dTim,ties,false);}const [lx,lz,kind]=S.land;const pillar=(x,z,h)=>{B(.8,h,.8,stM,x,h/2,z);ac(x,z,.5,.5,h);};
if(kind==="pavilion"){const px=lx+13,pz=lz-3;for(const sx of [-2.5,2.5])for(const sz of [-1.9,1.9]){B(.34,3.3,.34,tiM,px+sx,1.65,pz+sz);ac(px+sx,pz+sz,.24,.24,3.3);}B(6.2,.18,3,pick(roM),px,3.95,pz-1.15,.55,0,0);B(6.2,.18,3,pick(roM),px,3.95,pz+1.15,-.55,0,0);B(3.4,.92,1.15,woM,px-.4,.46,pz+.9);B(3.65,.09,1.35,tiM,px-.4,.97,pz+.9);ac(px-.4,pz+.9,1.85,.7,1.05);for(let i=0;i<5;i++)SP(.13,M(pick(TH.flowers),.8),px-1.7+i*.65,1.13,pz+.9,.75);for(const sx of [-2.5,2.5])lamp(px+sx,2.85,pz+1.9,.35);bunt([px-2.5,3.15,pz+1.95],[px+2.5,3.15,pz+1.95],.34,0,false);crates(px+2.9,pz+1.6,3);barrels(px+3.4,pz-1.2,3);}
else if(kind==="barge"){B(5,1.6,11,dTim,lx,.8,lz);B(4.2,1.8,3,woM,lx,2.2,lz+3);CY(.16,8,dTim,lx,5,lz-1);ac(lx,lz,2.6,5.6,2.4);}
else if(kind==="press"){house(lx,lz,0,1,.9);}
else if(kind==="crane"){for(const sx of [-2.4,2.4])pillar(lx+sx,lz,9);B(.5,.5,12,dTim,lx,9.2,lz+3);B(6,.4,.4,dTim,lx,9.2,lz);ropeSeg([lx,9.2,lz+8],[lx,4.4,lz+8],.035,irM);crates(lx,lz+8,3);}
else if(kind==="grove"){for(let i=0;i<7;i++){const a=i/7*6.283;tree(lx+cos(a)*6.5,lz+sin(a)*6.5,1.25,false);}}
else if(kind==="abbey"||kind==="beacon"){B(4.6,13,4.6,stM,lx,6.5,lz);ac(lx,lz,2.5,2.5,13);CN(3.6,4.6,pick(roM),lx,15.2,lz);SP(kind==="beacon"?1.15:.7,
std({color:0xffd166,emissive:0xffb703,emissiveIntensity:1.8}),lx,11.6,lz).castShadow=false;}
else if(kind==="checkpoint"){for(const sx of [-5,5])pillar(lx+sx,lz,6);B(11.5,.7,.8,dTim,lx,6.2,lz);for(const sx of [-3,0,3]){B(2.6,1.25,.45,woM,lx+sx,.62,lz+3.4);ac(lx+sx,lz+3.4,1.4,.35,1.3);}}
else if(kind==="shrine"){for(const sx of [-2.6,2.6])pillar(lx+sx,lz,5.2);B(6.4,.6,.8,trM,lx,5.5,lz);SP(.85,stM,lx,2.1,lz,1.5);B(1.6,1.2,1.6,stM,lx,.6,lz);ac(lx,lz,.9,.9,2.6);}
else{for(const sx of [-9,-4.5,4.5,9]){CY(.7,7.5,stM,lx+sx,3.75,lz+6);ac(lx+sx,lz+6,.7,.7,7.5);}B(21,.8,1.2,stM,lx,7.9,lz+6);}if(L===1){const reeds=[];for(let i=0;i<70;i++){const w=pick(S.water||[[0,0,80,8]]);
reeds.push({p:[w[0]+(R()-.5)*w[2],.55,w[1]+(R()>.5?1:-1)*w[3]/2],r:[(R()-.5)*.3,R()*3,(R()-.5)*.3],s:[.09,1.1+R()*.7,.09]});}inst(uN,M(0x2d7a4f,1),reeds,false);}

/* Authored placements per district: [level, assetKey, x, z, yaw, */
[[0,"countint",41.6,24,-1.57,3.2,2.7,2],[1,"bargeint",32.5,-30.5,.8,2.9,2.5,1.7],
[4,"cottage",30,-34,.4,6.5,3.4,3.4],[4,"forge",-26,-30,-.3,5.5,3,3],[4,"barn",38,16,.7,7,4,4],
[4,"horse",12,-20,.9,2.1,1.6,.7],[4,"patrolcart",15,-17,.9,1.8,1.4,2],
[3,"ship",34,-38,.6,7.5,3,5.2],[3,"crane",18,-30,-.4,11,2.2,2.2],
[3,"searchlight",-28,-34,.3,10.5,1.6,1.6],[3,"crates",8,-22,.5,1.7,1.1,.8],
[2,"press",-30,34,.4,3.2,2.2,1.6],[2,"watertower",-26,-36,.2,10.5,2.4,2.4],
[2,"coop",36,14,-.5,5.2,1.9,1.9],[2,"bush",18,-20,.6,1.3],
[1,"barge",30,-34,.5,4.2,3.2,5.5],[1,"belltower",-24,-28,.3,9.5,1.8,1.8],
[1,"hut",36,18,-.6,4.6,2.6,2.6],[1,"reeds",24,-26,.4,1.8],[1,"reeds",-18,-20,1.2,1.8],
[5,"chapel",32,-40,-.5,10.5,3.2,4.3],[5,"bell",-30,-36,.5,6.9,2.7,1.7],[5,"archive",30,22,-.7,3.2,2.8,1.4],
[6,"lighthouse",36,-44,-.4,11.7,3.4,3.1],[6,"lens",24,-32,.3,5.6,3.2,3.3],[6,"keeper",-38,33,.6,9,4.1,4.1],
[7,"loco",24,2,2,5,2.4,5.3],[7,"railgate",30,-24,-.6,7.8,5.7,3.7],[7,"crystal",13,-3,.4,9.8,3.5,3.9],
[8,"alcove",30,14,-.5,5.6,3.4,2.4],[8,"sluice",-38,-20,.5,5.1,2.7,2.7],[8,"stage",34,-34,-.4,4.7,3.2,2.5],
[9,"facade",-36,-32,.6,10,5.3,3.3],[9,"throne",32,-32,-.6,7.4,4.1,3.3],[9,"monument",20,-46,-.3,10.4,5.8,5.5]].forEach(a=>{if(L===a[0])prop(...a.slice(1));});const houseCap=[54,30,54,48,46,42,32,46,54,42][L]||28;
const houseScale=L===3?1.02:L===5||L===9?.94:L===6?.82:.88;if(L===0){prop("counting",45,24,-1.57,9.5,3.6,3.4);C.houses++;block.push([45,-47,6],[44,-52,6],[17,-52,5],[43,-52,5],[36,-38,5]);}const cand=[];
S.roads.forEach((r,ri)=>{const dx=r[2]-r[0],dz=r[3]-r[1],len=hypot(dx,dz)||1;for(let row=0;row<2;row++){const n=max(1,floor(len/7.3));for(let i=0;i<n;i++){const t=(i+.5+row*.5)/n;if(t>.97)continue;
for(const side of [-1,1]){const off=r[4]/2+4.4+row*7.4;cand.push([(ri<4?0:2)+row*3,r[0]+dx*t-dz/len*off*side,r[1]+dz*t+dx/len*off*side]);}}}});
S.districts.forEach((d)=>{for(let i=0;i<8;i++){const a=i/8*6.283;cand.push([1,d[0]+cos(a)*(d[2]+3.6),d[1]+sin(a)*(d[2]+3.6)]);}});cand.sort((a,b)=>a[0]-b[0]);for(const c of cand){if(plots.length>=houseCap)break;const x=c[1],z=c[2];if(abs(x)>48.5||abs(z)>48.5||wet(x,z,3.2))continue;
if(L===0&&x>11&&z<-31&&x<39&&z>-45)continue;if(L===0&&hypot(x-13,z+25)<9.5)continue;if(near(KO,x,z,10.2))continue;if(block.some((q)=>hypot(x-q[0],z-q[1])<q[2]))continue;
if(S.districts.some((d)=>hypot(x-d[0],z-d[1])<d[2]*.78))continue;if(S.roads.some((r)=>seg(x,z,r).d<r[4]/2+2.9))continue;if(plots.some((q)=>hypot(x-q[0],z-q[1])<7.8))continue;plots.push([x,z]);}
plots.forEach(([x,z],i)=>{let best=null;for(const r of S.roads){const q=seg(x,z,r);if(!best||q.d<best.d)best=q;}house(x,z,atan2(best.x-x,best.z-z),i,houseScale*(.97+R()*.06));
});let coverN=0;S.roads.forEach((r,ri)=>{const dx=r[2]-r[0],dz=r[3]-r[1],len=hypot(dx,dz)||1;
for(let s=6;s<len-4;s+=8.4){const side=(coverN+ri)%2?1:-1,t=s/len,off=r[4]/2+2.4;const x=r[0]+dx*t-dz/len*off*side,z=r[1]+dz*t+dx/len*off*side;if(abs(x)>51||abs(z)>51||wet(x,z,.5))continue;if(near(KO,x,z,5.5))continue;
if(S.districts.some((d)=>hypot(x-d[0],z-d[1])<d[2]*.8))continue;if(S.roads.some((q,qi)=>qi!==ri&&seg(x,z,q).d<q[4]/2+1.1))continue;if(near(plots,x,z,4.6))continue;const yaw=atan2(r[0]+dx*t-x,r[1]+dz*t-z),k=coverN++%8;if(k===0)prop("stall",x,z,yaw,2.9,1.9,1.1);
else if(k===1)crates(x,z,4);
else if(k===2)prop("cart",x,z,yaw,1.5,1.2,.7);
else if(k===3)barrels(x,z,4);
else if(k===4)prop("hay",x,z,yaw,1.4,1.1,.8);
else if(k===5){B(3.6,1.5,.55,stM,x,.75,z,0,yaw,0);const cs=abs(cos(yaw)),sn=abs(sin(yaw));ac(x,z,1.8*cs+.28*sn,1.8*sn+.28*cs,1.5);}
else if(k===6)prop("fence",x,z,yaw,2.4,1.8,.4);
else prop("board",x,z,yaw,2.05,.85,.32);C.cover++;}});S.districts.forEach((d,i)=>{const x=d[0]+d[2]*.62,z=d[1]-d[2]*.45;if(!wet(x,z,0)){tree(x,z,1.05,TH.snow);lamp(x-1.6,2.5,z+1.2,.4);
B(1.9,.45,.55,woM,x-1.8,.45,z-.6,0,i*.7,0);}const bx=d[0]-d[2]*.66,bz=d[1]+d[2]*.4;if(!near(plots,bx,bz,4))
if(!roadNear(bx,bz,1.2))prop("board",bx,bz,atan2(d[0]-bx,d[1]-bz),2.05,.85,.32);if(!near(KO,d[0],d[1],6)&&!wet(d[0],d[1],0)){if(L===0||L===2||L===8)prop("fountain",d[0],d[1],i,2.6,1.6,1.6);
else if(L===4||L===5)prop("well",d[0],d[1],i,1.85,.6,.6);}for(const a of [.6,2.7,4.8]){const px=d[0]+cos(a+i)*d[2]*.78,pz=d[1]+sin(a+i)*d[2]*.78;if(wet(px,pz,0)||near(KO,px,pz,5))continue;
if((L===0&&px>4&&pz<-26)||near(plots,px,pz,5.5)||roadNear(px,pz,1.4))continue;prop(a<2?"stall":"crates",px,pz,atan2(d[0]-px,d[1]-pz),a<2?2.9:1.4,1.9,1.1);C.cover++;}});S.roads.forEach((r,ri)=>{const dx=r[2]-r[0],dz=r[3]-r[1],len=hypot(dx,dz)||1;
for(let s=7;s<len;s+=9.6){const side=((s/9.6|0)+ri)%2?1:-1,t=s/len,off=r[4]/2+.9;const x=r[0]+dx*t-dz/len*off*side,z=r[1]+dz*t+dx/len*off*side;if(abs(x)>52||abs(z)>52||wet(x,z,0))continue;
poL.push({p:[x,1.7,z],s:[.09,3.4,.09]});lamp(x,3.55,z,.25);ac(x,z,.14,.14,3.4);}if(ri<6&&L!==1&&L!==6){const mx=(r[0]+r[2])/2,mz=(r[1]+r[3])/2,off=r[4]/2+3.2;if(!(L===0&&mx>4&&mz<-26))
bunt([mx-dz/len*off,5.6,mz+dx/len*off],[mx+dz/len*off,5.6,mz-dx/len*off],.7,atan2(dx,dz),true);}});
prop("signpost",S.spawn[0]+(block.some((q)=>hypot(S.spawn[0]+3.4-q[0],S.spawn[1]-3.4-q[1])<q[2])?-3.4:3.4),S.spawn[1]-3.4,.6,3,.4,.4);if(L===0){[["bush",12.5,-30,.4,1.1],["shrub",33,-33,-.6,1.2],["grass",16,-20,.2,.8],
["grass",28,-18,1.1,.8],["fern",12,-36,.7,.9],["rocks",38,-28,.3,1],["log",10,-26,1.2,.9],
["pathstone",22,-24,.1,.5],["reeds",42,-20,-.4,1.6],["fountain",36,-38,0,2.6,1.6,1.6],
["lantern",18,-24,.3,3.4,.3,.3],["lantern",32,-20,-.4,3.4,.3,.3],["signpost",14,-16,.5,3,.4,.4],
["towngate",44,-52,.3,7.5,3.2,1],["bush",3,-29,2.1,1.4],["stall",7,-40,.7,2.9,1.9,1.1],
["stall",39,-35,-.7,2.7,1.9,1.1],["cart",28,-26,.8,1.5,1.2,.7],["crates",8,-42,.3,1,1.1,.8],
["hay",39,-19,-.4,1.4,1.1,.8],["well",17.5,-35,0,1.85,.6,.6],["fence",14,-19,.2,2.4,1.8,.4],
["fence",38,-44,1.2,2.4,1.8,.4],["board",20,-44.5,-.6,2.05,.85,.32],["fence",43,-52,0,2.4,1.8,.4]
].forEach((a)=>prop(...a));house(-2,-47,.9,1,.95);house(45,-47,-.8,3,.66);tree(6,-48,1.05);tree(40,-26,.9);tree(8,-50,.8);tree(47,-33,.85);tree(4,-53,.9,true);tree(48,-49,1,true);tree(-12,-52,.95,true);tree(9,-53.4,.7,true);
crates(8.5,-46,4);barrels(38,-40,4);for(const [x,z]of [[12,-39],[27,-38.5]]){CY(.1,2.5,dTim,x,1.25,z);lamp(x,2.65,z,.25);ac(x,z,.2,.2,2.5);}}
if(L===0){const plaza=B(38,.08,30,tt(tex.stone,0x5d564c,28,22,.98),25,.02,-36);plaza.castShadow=false;house(7,-24,1.1,2,.92);house(44,-24,-1.1,1,.9);house(6,-43,.7,3,.88);house(45,-42,-.7,0,.86);
[["stall",13,-31,.8,2.9,1.9,1.1],["stall",38,-31,-.8,2.9,1.9,1.1],["board",16,-39,.5,2.05,.85,.32],
["lantern",12,-32,.3,3.4,.3,.3],["lantern",34,-40,-.4,3.4,.3,.3]].forEach(a=>prop(...a));crates(15,-44,4);barrels(37,-45,4);}if(L===1)prop("bridge",34.5,46,-2.2,2.6);
if(L===8){prop("bridge",23,26,2.82,2.6);prop("bridge",-2,-12,1.57,2.6);}if(L===2||L===8){const d=S.districts[0];bunt([d[0]-d[2],6.2,d[1]-4],[d[0]+d[2],6.2,d[1]-4],1.,0,true);}
for(let x=-52;x<=52;x+=9){if(abs(x-S.portal[0])>7)
tree(x+(R()-.5)*2,-53.6,1.1+R()*.35,R()>.45);if(abs(x-S.spawn[0])>7)tree(x+(R()-.5)*2,53.6,1.1+R()*.35,R()>.45);}for(let z=-46;z<=46;z+=14){tree(-53.6,z,1.15+R()*.35,R()>.5);tree(53.6,z+3,1.15+R()*.35,R()>.5);}

const treeCap=[16,20,14,10,28,18,22,14,14,16][L]||8;let treesPlaced=0;for(let i=0;i<140&&treesPlaced<treeCap;i++){const x=(R()-.5)*100,z=(R()-.5)*100;if(!clear(x,z,3.4,8)||(L===0&&x>4&&z<-26)||
near(plots,x,z,6.5))continue;tree(x,z,.95+R()*.5,TH.snow||L===4);treesPlaced++;}const vegKeys=["bush","shrub","fern","grass","rocks","log","shrub","bush"];for(let i=0;i<220&&C.veg<46;i++){const x=(R()-.5)*102,z=(R()-.5)*102;
if(!clear(x,z,2.8,6.5)||(L===0&&x>11&&z<-31&&x<39&&z>-45)||
near(plots,x,z,5.5))continue;prop(vegKeys[C.veg%8],x,z,R()*6.28,1+R()*.5);C.veg++;for(let k=0;k<16;k++)tuL.push({p:[x+(R()-.5)*4.6,.3,z+(R()-.5)*4.6],
r:[(R()-.5)*.3,R()*3,(R()-.5)*.3],s:[.2,.07+R()*.05,.2]});}S.roads.forEach((r,ri)=>{const dx=r[2]-r[0],dz=r[3]-r[1],len=hypot(dx,dz)||1;for(let s=2;s<len;s+=2.3){const side=((s/2.3|0)+ri)%2?1:-1,t=s/len,off=r[4]/2+.85+R()*.8;
const x=r[0]+dx*t-dz/len*off*side,z=r[1]+dz*t+dx/len*off*side;if(abs(x)>53||abs(z)>53||wet(x,z,0))continue;tuL.push({p:[x,.07,z],r:[(R()-.5)*.35,R()*3,(R()-.5)*.35],s:[.13,.05+R()*.04,.13]});}});
const riL=[],piL=[],waL=[],roL=[],wiL=[],trL=[];const riM=tt(tex.plaza,TH.roadTint,2.4,1.2,.98);riM.transparent=true;riM.depthWrite=false;
for(const sd of [-1,1])for(const ew of [0,1])for(let t=-45;t<46;t+=9){const x=ew?sd*47.8:t,z=ew?t:sd*47.8;
(wet(x,z,0)?piL:riL).push({p:[x,hAt(x,z)+.07,z],r:[-1.5708,0,ew?1.5708:0],s:[9.4,4.9,1]});const lx=ew?sd*49.7:t,lz=ew?t:sd*49.7;if(!near(KO,lx,lz,3.4)&&!near(plots,lx,lz,3.2)){const y=hAt(lx,lz);
poL.push({p:[lx,y+1.7,lz],s:[.09,3.4,.09]});lamp(lx,y+3.55,lz,.25);ac(lx,lz,.14,.14,3.4);}const fx=ew?sd*52.6:t+4.5,fz=ew?t+4.5:sd*52.6;if(t>40||near(KO,fx,fz,8.6)||near(plots,fx,fz,11)||
block.some((q)=>hypot(fx-q[0],fz-q[1])<q[2]*.72)||wet(fx,fz,.5)||roadNear(fx,fz,1.6))continue;const h=(5.2+R()*1.9)*(L===9?1.18:L===6?.9:1),y0=hAt(fx,fz)-.3;const nx=ew?-sd:0,nz=ew?0:-sd;
waL.push({p:[fx,y0+h/2,fz],s:ew?[5,h,7.4]:[7.4,h,5],c:pick([0xe6d7c3,0xdcc7b4,0xcfd4cf,0xe2cdb8,0xd8c9d4,0xc9d2dc])});roL.push({p:[fx,y0+h+1.35,fz],r:[0,.785,0],s:ew?[3.9,2.8,5.4]:[5.4,2.8,3.9],
c:TH.snow?pick([0xdfe9f2,0xcdd9e8]):pick(TH.roofs)});for(const off of [-1.9,1.9])for(const ry of [2.1,4.3])if(ry<h-.8){trL.push({p:[fx+nx*2.52-nz*off,y0+ry,fz+nz*2.52+nx*off],s:ew?[.07,1.32,1.02]:[1.02,1.32,.07],c:TH.timber});wiL.push({p:[fx+nx*2.57-nz*off,y0+ry,fz+nz*2.57+nx*off],s:ew?[.08,1.12,.82]:[.82,1.12,.08],c:R()<.72?TH.lantern:0x33404f});}trL.push({p:[fx+nx*2.53,y0+1.15,fz+nz*2.53],s:ew?[.1,2.3,1.15]:[1.15,2.3,.1],c:TH.timber});
trL.push({p:[fx-nz*2.4,y0+h+2,fz+nx*2.4],s:[.62,1.5,.62],c:0x8a7a68});ac(fx,fz,ew?2.6:3.8,ew?3.8:2.6,h);C.houses++;}for(const sx of [-1,1])for(const sz of [-1,1]){const x=sx*50.8,z=sz*50.8;
if(near(KO,x,z,9.5)||near(plots,x,z,10)||
wet(x,z,1)||roadNear(x,z,2))continue;house(x,z,atan2(-sx,-sz),sx+sz+2,.68);}const plG=new T.PlaneGeometry(1,1),whM=tt(tex.wood,0xe6d9c4,1,1,.92);mute(whM,.6);inst(plG,riM,riL,false);
inst(plG,tt(tex.wood,0xbfae94,3,1.6,.95),piL,false);inst(uB,whM,waL);const rfM=tt(tex.roof,0xffffff,1,1,.92);mute(rfM,.55);inst(new T.ConeGeometry(1,1,4),rfM,roL);
inst(uB,new T.MeshBasicMaterial({color:0xffffff}),wiL,false);inst(uB,whM,trL,false);const pp=S.portal,pg=new T.Group();pg.position.set(pp[0],hAt(pp[0],pp[1]),pp[1]);
pg.rotation.y=atan2(S.spawn[0]-pp[0],S.spawn[1]-pp[1]);G.add(pg);const pMat=new T.ShaderMaterial({transparent:true,side:T.DoubleSide,depthWrite:false,uniforms:{uTime:waM.uniforms.uTime,uOpen:{value:.3}},
vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
fragmentShader:"varying vec2 v;uniform float uTime,uOpen;void main(){vec2 p=v-.5;float r=length(p)*2.,a=atan(p.y,p.x);"+
"float sw=sin(a*4.+r*10.-uTime*2.6)*.5+.5;"+
"vec3 c=mix(vec3(.01,.09,.36),vec3(.04,.42,.95),sw*.6+r*.3);"+
"c+=vec3(.25,.85,1.)*pow(sw,3.)*(.4+.75*uOpen);"+
"c+=vec3(.75,.93,1.)*pow(max(0.,1.-r),3.)*.5*uOpen;"+
"c+=vec3(.35,.8,1.)*smoothstep(.84,.99,r)*(.45+.75*uOpen);"+
"c+=vec3(.8,.95,1.)*pow(max(sin(a*9.),0.),24.)*smoothstep(.16,.04,abs(r-.94))*(.4+.9*uOpen);"+
"gl_FragColor=vec4(c,(.9+.1*uOpen)*smoothstep(1.,.985,r));}"});const pdisc=new T.Mesh(new T.CircleGeometry(1.97,48),pMat);pdisc.position.set(0,3.77,-.06);pg.add(pdisc);const prim=new T.Mesh(new T.TorusGeometry(1.94,.055,8,56),
new T.MeshBasicMaterial({color:0x54c8ff,transparent:true,opacity:.4,depthWrite:false,blending:T.AdditiveBlending}));prim.position.set(0,3.77,.5);pg.add(prim);const haloMat=prim.material.clone();haloMat.opacity=.22;
for(let i=0;i<9;i++){const a=i/9*6.2832,halo=new T.Mesh(uS,haloMat);halo.scale.setScalar(.34);halo.position.set(sin(a)*2.42,3.77+cos(a)*2.42,.58);pg.add(halo);}const pool=new T.Mesh(new T.CircleGeometry(4.4,36),
new T.MeshBasicMaterial({color:0x1e7fd9,transparent:true,opacity:.15,depthWrite:false,blending:T.AdditiveBlending}));pool.rotation.x=-1.5708;pool.scale.set(1,.72,1);pool.position.set(0,.09,1.6);pg.add(pool);let pRef=null;
pdisc.onBeforeRender=(renderer,scene)=>{if(!pRef)scene.traverse((o)=>{if(o.userData&&o.userData.disc)pRef=o;});if(pRef){const u=pRef.userData.disc.material.uniforms.uOpen.value;
pMat.uniforms.uOpen.value=u;prim.material.opacity=.22+.5*u;haloMat.opacity=.14+.34*u;pool.material.opacity=.08+.16*u;}};inst(new T.CircleGeometry(.5,20),apM,apL,false);inst(uC,dTim,poL,false);

inst(uS,M(0x24351f,1),tuL,false);G.userData.counts=C;inst(new T.LatheGeometry(baP,11),woM,baL);inst(new T.TorusGeometry(.415,.028,6,18),irM,hoL,false);
inst(uB,std({map:tex.crate,roughness:.92}),crL);inst(uN,std({color:0xb8b0a4,roughness:.95,side:T.DoubleSide}),fL,false);inst(uS,new T.MeshBasicMaterial({color:TH.lantern}),buL,false);
inst(uS,new T.MeshBasicMaterial({color:TH.lantern,transparent:true,opacity:.13,depthWrite:false}),buL.map((b)=>({p:b.p,s:[.52,.52,.52]})),false);inst(uN,irM,caL,false);
inst(uC,irM,coL,false);return{group:G,counts:C,waterMat:waM};}window.ENV={textures,addDistrict};if(typeof module!=="undefined"&&module.exports)module.exports=window.ENV;})();
