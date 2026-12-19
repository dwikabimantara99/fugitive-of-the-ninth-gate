/* Embedded GLB runtime: offline base64 models. */
(function (){
"use strict";
const cache=new Map();
function decodeBase64(text){
const bin=atob(text),bytes=new Uint8Array(bin.length);
for (let i=0;i<bin.length;i++)bytes[i]=bin.charCodeAt(i);
return bytes.buffer;
}
function parseGLB(buffer){
const view=new DataView(buffer);
if (view.getUint32(0,true)!==0x46546c67)throw new Error("not a GLB");
const jsonLen=view.getUint32(12,true);
const json=JSON.parse(new TextDecoder().decode(new Uint8Array(buffer,20,jsonLen)));
const binOff=20+jsonLen+8;
return {json,bin:new Uint8Array(buffer,binOff),tex:[],geo:{},clips:null};
}
function readAccessor(g,ai){
const a=g.json.accessors[ai],bv=g.json.bufferViews[a.bufferView];
const comps={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT4:16}[a.type];
const Type={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array}[a.componentType];
const start=(bv.byteOffset||0)+(a.byteOffset||0);
return new Type(g.bin.buffer,g.bin.byteOffset+start,a.count*comps).slice();
}
function embeddedTexture(g,index,srgb){
if (index===undefined)return null;
if (g.tex[index])return g.tex[index];
const img=g.json.images[index],bv=g.json.bufferViews[img.bufferView];
const bytes=g.bin.slice(bv.byteOffset||0,(bv.byteOffset||0)+bv.byteLength);
const url=URL.createObjectURL(new Blob([bytes],{type:img.mimeType||"image/jpeg"}));
const tex=new THREE.TextureLoader().load(url,()=>URL.revokeObjectURL(url));
tex.flipY=false;tex.anisotropy=4;
if (srgb&&THREE.sRGBEncoding!==undefined)tex.encoding=THREE.sRGBEncoding;
g.tex[index]=tex;return tex;
}
function pbrMaterial(g,mi){
const m=(g.json.materials||[])[mi]||{},pbr=m.pbrMetallicRoughness||{};
const out=new THREE.MeshStandardMaterial({
map:embeddedTexture(g,pbr.baseColorTexture&&pbr.baseColorTexture.index,true),
color:new THREE.Color(...(pbr.baseColorFactor||[1,1,1]).slice(0,3)),
roughness:0.86,metalness:0.06,transparent:(pbr.baseColorFactor||[])[3]<1,opacity:(pbr.baseColorFactor||[0,0,0,1])[3],
side:m.doubleSided?THREE.DoubleSide:THREE.FrontSide
});
out.name=m.name||"";return out;
}
function primitiveGeometry(g,prim,key){
if (key&&g.geo[key])return g.geo[key];
const geo=new THREE.BufferGeometry(),at=prim.attributes;
geo.setAttribute("position",new THREE.BufferAttribute(readAccessor(g,at.POSITION),3));
for (const [a,name,size]of [["NORMAL","normal",3],["TEXCOORD_0","uv",2],["COLOR_0","color",3],["JOINTS_0","skinIndex",4],["WEIGHTS_0","skinWeight",4]]){
if (at[a]===undefined)continue;
let arr=readAccessor(g,at[a]);
if (g.json.accessors[at[a]].normalized){
const div=arr instanceof Int8Array?127:arr instanceof Uint8Array?255:arr instanceof Int16Array?32767:65535;
arr=Float32Array.from(arr,(v)=>v/div);
}
geo.setAttribute(name,new THREE.BufferAttribute(arr,size));
}
if (prim.indices!==undefined)geo.setIndex(new THREE.BufferAttribute(readAccessor(g,prim.indices),1));
geo.computeBoundingSphere();geo.boundingSphere.radius*=1.35;
if (key)g.geo[key]=geo;
return geo;
}
function mergedGeometry(g,prims,key){
if (g.geo[key])return g.geo[key];
const geos=prims.map((p,i)=>primitiveGeometry(g,p,key+"."+i));
let geo=geos[0];
if (geos.length>1){
geo=new THREE.BufferGeometry();
const names=new Set(geos.flatMap((q)=>Object.keys(q.attributes)));
for (const name of names){
const size=geos.find((q)=>q.attributes[name]).attributes[name].itemSize;
const arr=new Float32Array(geos.reduce((t,q)=>t+q.attributes.position.count,0)*size);let off=0;
for (const q of geos){
const a=q.attributes[name],n=q.attributes.position.count;
if (a)arr.set(a.array.subarray(0,n*size),off);
else if (name==="color")arr.fill(1,off,off+n*size);
off+=n*size;
}
geo.setAttribute(name,new THREE.BufferAttribute(arr,size));
}
const idx=[];let base=0;
for (const q of geos){
if (q.index)for (let i=0;i<q.index.count;i++)idx.push(q.index.getX(i)+base);
else for (let i=0;i<q.attributes.position.count;i++)idx.push(i+base);
base+=q.attributes.position.count;
}
geo.setIndex(idx);geo.computeBoundingSphere();geo.boundingSphere.radius*=1.35;
}
g.geo[key]=geo;return geo;
}
function groupByMaterial(prims){
const groups=new Map();
for (const p of prims){const mi=p.material||0;
if (!groups.has(mi))groups.set(mi,[]);groups.get(mi).push(p);}
return groups;
}
function buildSegmentedModel(g,height){
const mats=(g.json.materials||[]).map((m,i)=>pbrMaterial(g,i));
const parts={},root=new THREE.Group();root.name="EmbeddedHierarchy";
function build(ni){
const n=g.json.nodes[ni],o=new THREE.Group();o.name=n.name||("node"+ni);
if (n.translation)o.position.set(...n.translation);
if (n.rotation)o.quaternion.set(...n.rotation);
if (n.scale)o.scale.set(...n.scale);
if (n.mesh!==undefined)for (const [mi,prims]of groupByMaterial(g.json.meshes[n.mesh].primitives)){
const geo=mergedGeometry(g,prims,"s"+n.mesh+":"+mi),mat=mats[mi].clone();
if (geo.attributes.color)mat.vertexColors=true;
const mesh=new THREE.Mesh(geo,mat);
mesh.castShadow=true;mesh.receiveShadow=true;o.add(mesh);
}
parts[o.name]=o;
for (const c of n.children||[])o.add(build(c));
return o;
}
for (const ni of g.json.scenes[0].nodes)root.add(build(ni));
const box=new THREE.Box3().setFromObject(root),size=new THREE.Vector3();
box.getSize(size);
const scale=height&&size.y>0?height/size.y:1;
root.scale.setScalar(scale);root.position.y=-box.min.y*scale;
return {root,mesh:null,bones:[],parts,clips:[],mixer:null,actions:{},
play:()=>{},update:()=>{}};
}
function buildModel(base64,height){
let g=cache.get(base64);
if (!g){g=parseGLB(decodeBase64(base64));cache.set(base64,g);}
if (!(g.json.skins&&g.json.skins.length)&&g.json.meshes.length>1)return buildSegmentedModel(g,height);
const prims=g.json.meshes.flatMap((m)=>m.primitives);
const root=new THREE.Group();root.name="EmbeddedModel";
let mesh,bones=[],skeleton=null;
if (g.json.skins&&g.json.skins.length){
const skin=g.json.skins[0],nodes=g.json.nodes;
const boneOf=new Map();
for (const ni of skin.joints){
const bone=new THREE.Bone(),node=nodes[ni];
bone.name=node.name||("joint"+ni);
if (node.matrix)new THREE.Matrix4().fromArray(node.matrix).decompose(bone.position,bone.quaternion,bone.scale);
else {
if (node.translation)bone.position.set(...node.translation);
if (node.rotation)bone.quaternion.set(...node.rotation);
if (node.scale)bone.scale.set(...node.scale);
}
boneOf.set(ni,bone);bones.push(bone);
}
skin.joints.forEach((ni)=>{
for (const child of nodes[ni].children||[])if (boneOf.has(child))boneOf.get(ni).add(boneOf.get(child));
});
const ibm=readAccessor(g,skin.inverseBindMatrices),inverses=[];
for (let i=0;i<bones.length;i++)inverses.push(new THREE.Matrix4().fromArray(ibm,i*16));
skeleton=new THREE.Skeleton(bones,inverses);
root.add(boneOf.get(skin.skeleton===undefined?skin.joints[0]:skin.skeleton));
}
for (const [mi,group]of groupByMaterial(prims)){
const geo=mergedGeometry(g,group,"m"+mi);
const m=skeleton?new THREE.SkinnedMesh(geo,pbrMaterial(g,mi)):new THREE.Mesh(geo,pbrMaterial(g,mi));
if (geo.attributes.color)m.material.vertexColors=true;
m.castShadow=true;m.receiveShadow=true;
if (skeleton)m.bind(skeleton,new THREE.Matrix4());
root.add(m);if (!mesh)mesh=m;
}
const bbox=new THREE.Box3();
root.traverse((o)=>{if (o.isMesh){o.geometry.computeBoundingBox();bbox.union(o.geometry.boundingBox);}});
const size=new THREE.Vector3();bbox.getSize(size);
const scale=height&&size.y>0?height/size.y:1;
root.scale.setScalar(scale);
if (!g.clips)g.clips=(g.json.animations||[]).map((anim)=>{
const tracks=anim.channels.map((ch)=>{
const s=anim.samplers[ch.sampler];
const times=readAccessor(g,s.input),values=readAccessor(g,s.output);
const name=g.json.nodes[ch.target.node].name;
return ch.target.path==="rotation"
?new THREE.QuaternionKeyframeTrack(name+".quaternion",times,values)
:new THREE.VectorKeyframeTrack(name+".position",times,values);
});
return new THREE.AnimationClip(anim.name,-1,tracks);
});
const clips=g.clips;
const mixer=clips.length?new THREE.AnimationMixer(root):null;
const actions={};
if (mixer)for (const clip of clips)actions[clip.name]=mixer.clipAction(clip);
let current=null;
function play(name,fade=0.18){
const next=actions[name];if (!next||next===current)return;
next.reset().fadeIn(fade).play();
if (current)current.fadeOut(fade);
current=next;
}
return {root,mesh,bones,clips,mixer,actions,play,
update:(dt)=>{if (mixer)mixer.update(dt);}};
}
window.FUGITIVE_GLB={buildModel};
if (typeof module!=="undefined"&&module.exports)module.exports=window.FUGITIVE_GLB;
})();
