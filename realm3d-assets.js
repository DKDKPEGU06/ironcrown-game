import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { Library, Character, catalogFromFiles } from 'https://cdn.jsdelivr.net/gh/NoLimitNexus/game-models@main/character.js';
import { loadProductionArchive, createProductionCharacter } from './production-assets.js';

const ASSET_BASE = 'https://cdn.jsdelivr.net/gh/NoLimitNexus/game-models@main/';
let active = null;

function material(color, roughness=.82, metalness=0) {
  return new THREE.MeshStandardMaterial({ color, roughness, metalness });
}
function addMesh(parent, geometry, mat, pos, scale) {
  const m = new THREE.Mesh(geometry, mat);
  if (pos) m.position.set(...pos);
  if (scale) m.scale.set(...scale);
  m.castShadow = true; m.receiveShadow = true; parent.add(m); return m;
}
function makeCastle(scene) {
  const castle=new THREE.Group();scene.add(castle);
  const stone=material(0x78827d),ash=material(0xaab0a4),roof=material(0x344650,.7),dark=material(0x29332f),gold=material(0xc9a75f,.35,.6);
  addMesh(castle,new THREE.BoxGeometry(10,.55,6),dark,[0,.28,-12]);
  addMesh(castle,new THREE.BoxGeometry(9.5,3.2,5.5),stone,[0,1.9,-12]);
  addMesh(castle,new THREE.BoxGeometry(9.8,.28,5.8),ash,[0,3.55,-12]);
  for(const x of [-4,4])for(const z of [-14.2,-9.8]){
    addMesh(castle,new THREE.BoxGeometry(1.8,5.2,1.8),ash,[x,2.8,z]);
    addMesh(castle,new THREE.CylinderGeometry(.95,1.08,.8,8),stone,[x,5.4,z]);
    addMesh(castle,new THREE.ConeGeometry(1.2,2,8),roof,[x,6.75,z]);
    for(let k=-1;k<=1;k++)addMesh(castle,new THREE.BoxGeometry(.34,.48,.35),ash,[x+k*.55,5.95,z]);
    addMesh(castle,new THREE.BoxGeometry(.16,.85,.06),dark,[x,2.8,z+.92]);
  }
  addMesh(castle,new THREE.BoxGeometry(4.2,2.3,3.1),ash,[0,4.65,-13.4]);
  addMesh(castle,new THREE.ConeGeometry(2.45,2.3,6),roof,[0,6.95,-13.4]);
  addMesh(castle,new THREE.BoxGeometry(1.55,2.35,.18),dark,[0,1.2,-9.2]);
  addMesh(castle,new THREE.BoxGeometry(.14,1.25,.08),gold,[0,1.3,-9.08]);
  for(const x of [-2.8,-1.4,1.4,2.8])addMesh(castle,new THREE.BoxGeometry(.22,.85,.12),dark,[x,2.45,-9.2]);
  const pole=addMesh(castle,new THREE.CylinderGeometry(.035,.035,2.2,8),gold,[1.5,7.6,-13.4]);
  const flag=new THREE.Mesh(new THREE.PlaneGeometry(1.2,.72),new THREE.MeshStandardMaterial({color:0x8f2939,side:THREE.DoubleSide}));flag.position.set(2.1,7.75,-13.4);castle.add(flag);
  castle.scale.setScalar(.62);castle.position.set(-1.5,0,-2.5);
}
function makeTree(scene,x,z,s=1) {
  const bark=material(0x59402d),leaves=[material(0x244c38),material(0x315d43),material(0x54734c)];
  addMesh(scene,new THREE.CylinderGeometry(.16*s,.25*s,1.5*s,9),bark,[x,.75*s,z]);
  for(let j=0;j<4;j++)addMesh(scene,new THREE.IcosahedronGeometry((.8-j*.1)*s,1),leaves[j%3],[x,(1.45+j*.45)*s,z],[1,.95,1]);
  for(let j=0;j<3;j++){const b=addMesh(scene,new THREE.ConeGeometry(.35*s,.8*s,7),leaves[1],[x+(j-1)*.55*s,1.45*s,z]);b.rotation.z=(j-1)*.45;}
}
function makeWarhorse(scene){
  const root=new THREE.Group();scene.add(root);root.position.set(0,0,1.55);root.scale.setScalar(1.08);
  const coat=material(0x5b3828,.82),coatLight=material(0x80543a,.8),dark=material(0x292522),steel=material(0x9ba6a7,.32,.68),gold=material(0xc8a45c,.32,.58),cloth=material(0x762638,.82);
  const body=new THREE.Group();root.add(body);
  addMesh(body,new THREE.SphereGeometry(1,20,14),coat,[0,1.48,0],[.72,.82,1.28]);
  addMesh(body,new THREE.SphereGeometry(.52,16,12),coatLight,[0,1.72,.82],[.55,.72,.72]);
  const neck=addMesh(body,new THREE.CylinderGeometry(.32,.48,1.25,12),coatLight,[0,2.05,.9]);neck.rotation.x=-.55;
  addMesh(body,new THREE.SphereGeometry(.32,16,12),coatLight,[0,2.62,1.38],[.34,.36,.52]);
  addMesh(body,new THREE.SphereGeometry(.22,14,10),dark,[0,2.48,1.77],[.28,.2,.34]);
  for(const x of [-.2,.2]){
    addMesh(body,new THREE.SphereGeometry(.045,8,6),dark,[x,2.69,1.72]);
    const ear=addMesh(body,new THREE.ConeGeometry(.11,.42,7),coat,[x,2.95,1.32]);ear.rotation.z=x*.7;
  }
  const mane=material(0x25272a,.95);
  for(let i=0;i<7;i++){const tuft=addMesh(body,new THREE.ConeGeometry(.13,.55,7),mane,[0,2.65-i*.16,1.1+i*.18]);tuft.rotation.x=.35;}
  const tail=new THREE.Group();tail.position.set(0,1.85,-1.12);body.add(tail);
  const tailMesh=addMesh(tail,new THREE.ConeGeometry(.2,.95,8),mane,[0,-.1,-.45]);tailMesh.rotation.x=Math.PI;
  const legs=[];
  for(const x of [-.48,.48])for(const z of [-.78,.78]){
    const leg=new THREE.Group();leg.position.set(x,1.28,z);body.add(leg);
    addMesh(leg,new THREE.CylinderGeometry(.14,.105,.78,9),coat,[0,-.32,0]);
    addMesh(leg,new THREE.CylinderGeometry(.09,.11,.62,9),coatLight,[0,-.95,.04]);
    addMesh(leg,new THREE.BoxGeometry(.2,.2,.34),dark,[0,-1.28,.1]);
    legs.push(leg);
  }
  // Saddle, blanket, reins and restrained metal barding make the mount read as the commander's warhorse.
  addMesh(body,new THREE.BoxGeometry(.94,.18,1.05),cloth,[0,2.16,-.02]);
  addMesh(body,new THREE.BoxGeometry(.78,.12,.72),dark,[0,2.28,-.02]);
  addMesh(body,new THREE.BoxGeometry(.92,.58,.12),steel,[0,1.8,.72]);
  addMesh(body,new THREE.BoxGeometry(.92,.58,.12),steel,[0,1.8,-.72]);
  addMesh(body,new THREE.BoxGeometry(.14,.18,.12),gold,[0,2.4,.08]);
  const reins=addMesh(body,new THREE.CylinderGeometry(.025,.025,1.0,6),dark,[0,2.15,.95]);reins.rotation.x=-.7;
  root.userData={legs,tail,body};return root;
}
function makeWolf(scene) {
  const wolf=new THREE.Group(); scene.add(wolf);
  const fur=material(0x626d70,.9), furLight=material(0x879092,.92), dark=material(0x343c40), eye=material(0xe5b85e,.35), black=material(0x171b1d);
  addMesh(wolf,new THREE.SphereGeometry(1,20,14),fur,[0,1.05,.15],[1.25,.68,.72]);
  addMesh(wolf,new THREE.SphereGeometry(1,16,12),furLight,[0,1.05,-.72],[.68,.72,.62]);
  addMesh(wolf,new THREE.SphereGeometry(.53,16,12),fur, [0,1.62,-1.0],[.58,.52,.58]);
  addMesh(wolf,new THREE.SphereGeometry(.35,14,10),furLight,[0,1.35,-1.48],[.42,.27,.52]);
  addMesh(wolf,new THREE.SphereGeometry(.16,10,8),black,[0,1.38,-1.91],[.2,.14,.17]);
  for(const x of [-.34,.34]) {
    const ear=addMesh(wolf,new THREE.ConeGeometry(.22,.65,7),fur,[x,2.12,-.95],[1,1,1]);
    ear.rotation.z=x<0?.18:-.18;
    addMesh(wolf,new THREE.SphereGeometry(.085,10,8),eye,[x*.92,1.72,-1.42],[1,1,.7]);
    addMesh(wolf,new THREE.SphereGeometry(.038,8,6),black,[x*.92,1.72,-1.47],[1,1,.7]);
  }
  const legs=[];
  for(const x of [-.78,.78]) for(const z of [-.38,.76]) {
    const leg=new THREE.Group();leg.position.set(x,.92,z);
    addMesh(leg,new THREE.CylinderGeometry(.13,.18,.78,9),fur,[0,-.35,0]);
    addMesh(leg,new THREE.SphereGeometry(.2,10,8),furLight,[0,-.72,-.06],[1,.55,1.3]);
    wolf.add(leg);legs.push(leg);
  }
  const tail=new THREE.Group();tail.position.set(0,1.28,.78);wolf.add(tail);
  addMesh(tail,new THREE.ConeGeometry(.22,1.05,9),fur,[0,0,.5]);
  tail.rotation.x=-.9;
  wolf.userData.legs=legs;wolf.userData.tail=tail;wolf.userData.head=wolf.children[4];
  const mane=material(0x48545a,.96), fang=material(0xe4dfca,.45);
  for(let i=0;i<7;i++){const tuft=addMesh(wolf,new THREE.ConeGeometry(.22,.72,7),mane,[-.72+i*.24,1.52,.45],[1,1.25,1]);tuft.rotation.z=-.28;}
  for(const x of [-.22,.22])addMesh(wolf,new THREE.ConeGeometry(.055,.22,7),fang,[x,1.17,-1.82]);
  wolf.position.set(0,0,8.4);wolf.scale.setScalar(1.38);
  return wolf;
}
function addGear(character, hero, tint) {
  const T=THREE, head=character.bones.get('head'), left=character.bones.get('handslotl'), right=character.bones.get('handslotr');
  const steel=material(hero?0xd7bd78:0x9aa8b0,.34,.68), trim=material(tint,.42,.35), dark=material(0x303b45);
  if(head) {
    const helm=new T.Group();
    addMesh(helm,new T.SphereGeometry(.29,14,10,0,Math.PI*2,0,Math.PI*.62),steel,[0,.12,0],[1,1,.95]);
    addMesh(helm,new T.BoxGeometry(.42,.12,.34),steel,[0,-.02,.04]);
    addMesh(helm,new T.ConeGeometry(.07,.48,6),trim,[0,.52,0]);
    addMesh(helm,new T.BoxGeometry(.28,.045,.035),dark,[0,.12,.27]);
    head.add(helm);
    if(hero){const plume=addMesh(helm,new T.ConeGeometry(.075,.72,7),material(0x9b2938,.6),[0,.72,-.02]);plume.rotation.z=.18;}
  }
  if(left) {
    const shield=new T.Group();
    addMesh(shield,new T.BoxGeometry(.42,.56,.09),trim,[0,0,0]);
    addMesh(shield,new T.BoxGeometry(.07,.42,.025),steel,[0,0,.06]);
    addMesh(shield,new T.BoxGeometry(.3,.07,.025),steel,[0,0,.06]);
    left.add(shield);shield.position.set(0,0,.22);
  }
  if(right) {
    const sword=new T.Group();
    addMesh(sword,new T.BoxGeometry(.065,.66,.035),steel,[0,.34,0]);
    addMesh(sword,new T.BoxGeometry(.34,.07,.08),trim,[0,.03,0]);
    addMesh(sword,new T.CylinderGeometry(.055,.055,.2,8),dark,[0,-.1,0]);
    right.add(sword);sword.position.set(0,-.05,.15);
  }
}
function addBow(character) {
  const bone=character.bones.get('handslotl');
  const bow=new THREE.Group(), wood=material(0x8a542b), string=material(0xe2d5ad);
  if(bone){
  const arc=new THREE.Mesh(new THREE.TorusGeometry(.3,.035,7,18,Math.PI),wood);arc.rotation.z=Math.PI/2;bow.add(arc);
  const line=new THREE.Mesh(new THREE.CylinderGeometry(.012,.012,.58,5),string);line.position.x=.29;line.rotation.z=Math.PI/2;bow.add(line);
  bone.add(bow);bow.position.set(0,0,.18);
  }
  const head=character.bones.get('head');
  if(head){
    const helm=new THREE.Group(),steel=material(0x9eabb0,.32,.65),trim=material(0x8eb5cc,.4,.4);
    addMesh(helm,new THREE.SphereGeometry(.29,14,10,0,Math.PI*2,0,Math.PI*.64),steel,[0,.12,0]);
    addMesh(helm,new THREE.BoxGeometry(.4,.12,.32),steel,[0,-.02,.05]);
    addMesh(helm,new THREE.ConeGeometry(.055,.34,7),trim,[0,.43,0]);
    head.add(helm);
  }
  const quiver=addMesh(character.holder,new THREE.CylinderGeometry(.105,.14,.62,9),material(0x62452d),[-.34,1.13,-.18]);
  quiver.rotation.z=-.18;
  for(let i=0;i<4;i++){const shaft=addMesh(character.holder,new THREE.CylinderGeometry(.012,.012,.48,5),material(0xe2d2ad),[-.4+i*.045,1.53,-.18]);shaft.rotation.z=-.08;}
}
function addWarriorSilhouette(holder,spec){
  const metal=material(spec.hero?0xd6bd83:0x8999a5,.34,.62),edge=material(spec.trim,.38,.42),leather=material(0x382d29,.82);
  const chest=addMesh(holder,new THREE.CapsuleGeometry(.34,.48,5,10),metal,[0,1.13,.12],[1,.92,.58]);
  addMesh(holder,new THREE.BoxGeometry(.62,.12,.2),edge,[0,1.42,.1]);
  for(const x of [-.39,.39]){
    addMesh(holder,new THREE.SphereGeometry(.22,12,9),metal,[x,1.43,.08],[1,.72,.82]);
    addMesh(holder,new THREE.CylinderGeometry(.105,.13,.38,10),metal,[x*1.15,.91,.12]);
    addMesh(holder,new THREE.BoxGeometry(.16,.42,.17),metal,[x*.62,.39,.1]);
  }
  addMesh(holder,new THREE.BoxGeometry(.62,.12,.24),leather,[0,.78,.08]);
  for(const x of [-.2,.2])addMesh(holder,new THREE.BoxGeometry(.2,.4,.2),metal,[x,.36,.08]);
  if(spec.hero){
    addMesh(holder,new THREE.BoxGeometry(.12,.52,.08),edge,[0,1.1,.245]);
    addMesh(holder,new THREE.SphereGeometry(.075,10,8),edge,[0,1.39,.25]);
  }
  if(spec.troopType==='Cavalry'){
    const lance=addMesh(holder,new THREE.CylinderGeometry(.035,.055,1.65,8),material(0x79502f),[.48,1.05,.22]);lance.rotation.z=-.12;
    addMesh(holder,new THREE.ConeGeometry(.09,.28,8),metal,[.58,1.88,.22]);
  }else if(spec.troopType==='Infantry'){
    const blade=addMesh(holder,new THREE.BoxGeometry(.075,.78,.055),metal,[.48,1.13,.22]);blade.rotation.z=-.12;
    addMesh(holder,new THREE.BoxGeometry(.28,.08,.1),edge,[.48,.75,.22]);
  }
}
function addSignatureHeroKit(holder,spec){
  const steel=material(spec.armour||0xb7c0c5,.3,.78),dark=material(0x252d33,.72,.12),gold=material(0xd0ad63,.28,.72),leather=material(0x493329,.82),cloth=material(spec.cloth||0x762638,.74);
  // Layered, class-specific plate, leather and heraldic cloth. These are authored as a hero-only kit.
  addMesh(holder,new THREE.BoxGeometry(.72,.16,.5),dark,[0,1.43,.1]);
  for(const side of [-1,1]){
    const pauldron=addMesh(holder,new THREE.SphereGeometry(.25,16,12),steel,[side*.43,1.48,.08],[1,.62,1.12]);
    pauldron.rotation.z=side*-.12;
    addMesh(holder,new THREE.BoxGeometry(.17,.34,.22),steel,[side*.42,1.12,.12]);
    addMesh(holder,new THREE.BoxGeometry(.22,.28,.2),dark,[side*.22,.62,.08]);
    addMesh(holder,new THREE.BoxGeometry(.19,.42,.22),steel,[side*.2,.34,.1]);
    addMesh(holder,new THREE.BoxGeometry(.22,.1,.24),gold,[side*.2,.13,.1]);
  }
  addMesh(holder,new THREE.BoxGeometry(.54,.12,.16),gold,[0,1.27,.34]);
  addMesh(holder,new THREE.BoxGeometry(.16,.42,.08),gold,[0,1.08,.37]);
  addMesh(holder,new THREE.BoxGeometry(.66,.12,.28),leather,[0,.83,.08]);
  for(let i=-1;i<=1;i++){
    const tasset=addMesh(holder,new THREE.BoxGeometry(.18,.38,.08),spec.heroId==='dongkong'?steel:cloth,[i*.22,.63,.25]);
    tasset.rotation.z=i*.1;
    addMesh(holder,new THREE.BoxGeometry(.19,.055,.1),gold,[i*.22,.44,.3]);
  }
  // Signature class equipment and heraldry.
  if(spec.heroId==='mibu'){
    // Crimson cavalry lancer: closed visor, long war-lance, and horse-side heraldic plate.
    addMesh(holder,new THREE.BoxGeometry(.34,.16,.32),steel,[0,1.78,.06]);
    addMesh(holder,new THREE.ConeGeometry(.09,.34,8),gold,[0,1.99,.06]);
    const lance=addMesh(holder,new THREE.CylinderGeometry(.035,.05,2.05,9),material(0x68452c),[.58,1.48,.2]);
    lance.rotation.z=-.16;
    addMesh(holder,new THREE.ConeGeometry(.105,.34,8),steel,[.75,2.55,.2]);
    addMesh(holder,new THREE.BoxGeometry(.34,.44,.09),cloth,[-.45,1.14,.2]);
    addMesh(holder,new THREE.BoxGeometry(.08,.36,.11),gold,[-.45,1.14,.26]);
  }else if(spec.heroId==='dongkong'){
    // Northern bulwark: broad tower shield, layered gorget and heavy longsword.
    addMesh(holder,new THREE.BoxGeometry(.46,.5,.13),steel,[-.56,1.02,.28]);
    addMesh(holder,new THREE.BoxGeometry(.08,.42,.04),gold,[-.56,1.02,.36]);
    addMesh(holder,new THREE.BoxGeometry(.34,.07,.04),gold,[-.56,1.02,.36]);
    const sword=addMesh(holder,new THREE.BoxGeometry(.09,.94,.06),steel,[.57,1.18,.2]);
    sword.rotation.z=-.1;
    addMesh(holder,new THREE.BoxGeometry(.36,.09,.1),gold,[.57,.71,.2]);
    addMesh(holder,new THREE.CylinderGeometry(.065,.065,.22,8),leather,[.57,.55,.2]);
    addMesh(holder,new THREE.BoxGeometry(.58,.18,.14),steel,[0,1.58,.18]);
  }else{
    // Kondar the Greywind: layered scout leathers, hood, recurved bow and high quiver.
    addMesh(holder,new THREE.SphereGeometry(.31,16,12),cloth,[0,1.86,-.02],[1,1.05,1]);
    addMesh(holder,new THREE.BoxGeometry(.4,.12,.34),steel,[0,1.69,.12]);
    const bow=new THREE.Group();
    const arc=new THREE.Mesh(new THREE.TorusGeometry(.48,.035,8,24,Math.PI),material(0x79502d));
    arc.rotation.z=Math.PI/2;bow.add(arc);
    const string=new THREE.Mesh(new THREE.CylinderGeometry(.012,.012,.92,6),material(0xe5d8b7));
    string.position.x=.46;string.rotation.z=Math.PI/2;bow.add(string);
    bow.position.set(.58,1.2,.32);holder.add(bow);
    addMesh(holder,new THREE.CylinderGeometry(.12,.15,.62,10),leather,[-.38,1.26,-.2]);
    for(let i=0;i<5;i++){
      const shaft=addMesh(holder,new THREE.CylinderGeometry(.012,.012,.52,5),material(0xe1d3b2),[-.49+i*.05,1.65,-.2]);
      shaft.rotation.z=-.08;
    }
    addMesh(holder,new THREE.BoxGeometry(.12,.38,.12),gold,[.36,.78,.22]);
  }
  // Unique faction medallion, shoulder studs and cloak clasp.
  for(const side of [-1,1])addMesh(holder,new THREE.SphereGeometry(.055,10,8),gold,[side*.43,1.5,.29]);
  addMesh(holder,new THREE.SphereGeometry(.095,12,10),gold,[0,1.48,.39]);
}
async function buildCharacter(lib, spec) {
  if(spec.productionKey){
    try{return await createProductionCharacter(spec.productionKey,{height:spec.hero?2.0:1.72,position:spec.position,rotationY:Math.PI});}
    catch(error){if(productionAssetsAvailable)throw error;console.warn('Production model unavailable; using prototype fallback:',spec.productionKey,error);}
  }
  const c=await Character.create(lib,{parts:{top:'top_tunic',bottom:'bottom_trousers',boots:'boots_tall',hair:'hair_short'},colors:{shirt:spec.shirt,trousers:spec.trousers,linen:spec.trim,boots:'#3a2d27',belt:'#6b4a30'}});
  c.setHeight(spec.hero?2.0:1.72);
  if(!spec.hero){if(spec.archer)addBow(c); else addGear(c,false,spec.trim);}
  addWarriorSilhouette(c.holder,spec);
  if(spec.commander){const capeShape=new THREE.Shape();capeShape.moveTo(-.22,.12);capeShape.lineTo(.22,.12);capeShape.lineTo(.43,-.92);capeShape.lineTo(-.43,-.92);capeShape.closePath();const cape=new THREE.Mesh(new THREE.ShapeGeometry(capeShape),new THREE.MeshStandardMaterial({color:0x8e1f2d,roughness:.78,side:THREE.DoubleSide}));cape.position.set(0,1.38,.19);cape.castShadow=true;c.holder.add(cape);}
  c.holder.position.set(...spec.position); c.holder.rotation.y=0;
  return c;
}
async function start() {
  const host=document.getElementById('realm3d-stage'); if(!host)return;
  if(active?.host===host)return;
  if(active?.dispose)active.dispose();
  host.innerHTML='<div class="realm3d-loading">Loading detailed 3D heroes, armour and animation library…</div>';
  const renderer=new THREE.WebGLRenderer({antialias:true,alpha:false});
  renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.35));renderer.setSize(host.clientWidth,host.clientHeight);
  renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
  renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.05;
  host.innerHTML='';host.appendChild(renderer.domElement);
  const scene=new THREE.Scene();scene.background=new THREE.Color(0x9eb4a2);scene.fog=new THREE.Fog(0x9eb4a2,55,105);
  scene.add(new THREE.HemisphereLight(0xdce9f2,0x42533d,1.15));
  const sun=new THREE.DirectionalLight(0xffe1b5,2.4);sun.position.set(-9,18,8);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);scene.add(sun);
  const camera=new THREE.PerspectiveCamera(48,host.clientWidth/host.clientHeight,.1,180);camera.position.set(0,12,24);camera.lookAt(0,1.2,-.2);
  const ground=addMesh(scene,new THREE.PlaneGeometry(38,38),material(0x66805b),[0,-.08,0]);ground.rotation.x=-Math.PI/2;

  makeCastle(scene);
  for(let i=0;i<16;i++){makeTree(scene,-13+(i%4)*2.1,-5+Math.floor(i/4)*5,.8+(i%3)*.12);makeTree(scene,8+(i%4)*1.8,-8+Math.floor(i/4)*5,.9);}
  for(let i=0;i<8;i++)addMesh(scene,new THREE.SphereGeometry(.5,8,6),material(0x818a78),[-10+(i%4)*5,.2,5+Math.floor(i/4)*3],[1,.4,.8]);
  const wolf=makeWolf(scene);
  let productionAssetsAvailable=false;
  try{
    const [champions,troops]=await Promise.all([loadProductionArchive('champions'),loadProductionArchive('troops')]);
    const heroFiles=['characters/mibu-mounted.glb','characters/dongkong.glb','characters/kondar.glb'];
    const troopFiles=['troops/cavalry.glb','troops/infantry.glb','troops/archer.glb'];
    productionAssetsAvailable=heroFiles.every(path=>champions.has(path))&&troopFiles.every(path=>troops.has(path));
    if(!productionAssetsAvailable)console.info('Production archive found, but the complete Northern Host model set is not present yet.');
  }catch(error){console.info('Packed production assets not installed yet; prototype fallback remains active.',error);}
  const mounts=[];
  function addMount(x,z,scale=.9){const m=makeWarhorse(scene);m.position.set(x,0,z);m.scale.setScalar(scale);mounts.push(m);return mounts.length-1;}
  addMount(-4.2,1.55,.9);
  let lib,chars=[],arrows=[],huntStart=0,mode='idle',last=performance.now(),raf=0,drag=false,lastX=0,lastY=0,targetZ=-1;
  const base=ASSET_BASE;
  try {
    const catalog=await catalogFromFiles(base); lib=new Library(catalog);
    const specs=[];
    const troopLanes=[
      {type:'Cavalry',heroId:'mibu',heroName:'Mibu',title:'The Crimson Lance',heroKey:'characters/mibu-mounted.glb',troopKey:'troops/cavalry.glb',center:-4.2,heroShirt:'#7f2633',troopShirt:'#963b36',trousers:'#343744',trim:'#d5b66d',armour:0x9ca8ad,cloth:0x8f2334},
      {type:'Infantry',heroId:'dongkong',heroName:'Dongkong',title:'The Iron Bastion',heroKey:'characters/dongkong.glb',troopKey:'troops/infantry.glb',center:0,heroShirt:'#8b6a32',troopShirt:'#a17a3e',trousers:'#343744',trim:'#d8bd7b',armour:0xb2b9bd,cloth:0x6d7479},
      {type:'Archers',heroId:'kondar',heroName:'Kondar',title:'The Greywind',heroKey:'characters/kondar.glb',troopKey:'troops/archer.glb',center:4.2,heroShirt:'#315a83',troopShirt:'#376d91',trousers:'#303744',trim:'#a9c5d6',armour:0x718d9b,cloth:0x284c68}
    ];
    for(let lane=0;lane<troopLanes.length;lane++){
      const group=troopLanes[lane];
      specs.push({hero:true,commander:true,heroId:group.heroId,heroName:group.heroName,heroTitle:group.title,productionKey:productionAssetsAvailable?group.heroKey:undefined,armour:group.armour,cloth:group.cloth,troopType:group.type,shirt:group.heroShirt,trousers:'#303744',trim:group.trim,archer:lane===2,mountIndex:!productionAssetsAvailable&&lane===0?0:undefined,position:[group.center,!productionAssetsAvailable&&lane===0?1.8:0,1.55]});
      for(let n=0;n<6;n++){
        const x=group.center+((n%3)-1)*.9,z=-2.15-Math.floor(n/3)*1.8;
        const troop={troopType:group.type,productionKey:productionAssetsAvailable?group.troopKey:undefined,shirt:group.troopShirt,trousers:group.trousers,trim:group.trim,archer:lane===2,position:[x,0,z]};
        if(lane===0&&!productionAssetsAvailable){troop.mountIndex=mounts.length;addMount(x,z,.62);troop.position[1]=1.42;}
        specs.push(troop);
      }
    }
    for(const spec of specs){const c=await buildCharacter(lib,spec);scene.add(c.holder);chars.push({c,spec,home:c.holder.position.clone()});if(spec.mountIndex!==undefined)mounts[spec.mountIndex].position.x=spec.position[0];}
    for(const item of chars)if(item.spec.hero)item.c.holder.scale.setScalar(.9);
    const clips=await lib.clips();const names=[...clips.keys()];
    const find=(re)=>names.find(n=>re.test(n));
    const walk=find(/walk|jog/i)||'Walking_A', run=find(/run|sprint/i), melee=find(/sword|slash|melee|attack/i), ranged=find(/bow|archer|ranged|shoot/i), cheer=find(/cheer|victory|celebrat/i);
    for(const item of chars) await item.c.playClip(item.spec.commander?(find(/idle|stand/i)||walk):walk,{speed:1});
    window.__ironAnimNames={walk,run,melee,ranged,cheer};
    host.dataset.assets='loaded';
  } catch(e) {
    host.innerHTML='<div class="realm3d-loading">3D character assets could not load. Check the connection and reload this page.<br><small>'+String(e.message||e)+'</small></div>';
    console.error(e);return;
  }
  function setStatus(s){const n=document.getElementById('hunt-status');if(n)n.textContent=s;}
  function setView(v){if(v==='castle'){camera.position.set(7,8,3);camera.lookAt(-1.5,2,-10)}else if(v==='battle'){camera.position.set(0,13,25);camera.lookAt(0,1.2,3.2)}else{camera.position.set(0,12,24);camera.lookAt(0,1.2,-.2)}}
  document.querySelectorAll('[data-3d-view]').forEach(b=>b.onclick=()=>setView(b.dataset['3dView']==='reset'?'reset':b.dataset['3dView']));
  document.querySelector('[data-3d-hunt]')?.addEventListener('click',()=>{mode='march';huntStart=performance.now()/1000;targetZ=2;setStatus('Mibu leads the crimson cavalry; Dongkong holds the centre with the Iron Bastion; Kondar commands the Greywind archers.');});
  renderer.domElement.addEventListener('pointerdown',e=>{drag=true;lastX=e.clientX;lastY=e.clientY;});
  window.addEventListener('pointerup',()=>drag=false);
  window.addEventListener('pointermove',e=>{if(!drag)return;const dx=e.clientX-lastX,dy=e.clientY-lastY;lastX=e.clientX;lastY=e.clientY;camera.position.x=THREE.MathUtils.clamp(camera.position.x-dx*.018,-18,18);camera.position.y=THREE.MathUtils.clamp(camera.position.y-dy*.014,3,15);camera.lookAt(0,1,1.8);});
  renderer.domElement.addEventListener('wheel',e=>{camera.position.multiplyScalar(e.deltaY>0?1.045:.955);camera.position.clampLength(12,32);camera.lookAt(0,1,1.8);});
  function shootArrow(from){const g=new THREE.Group(),shaft=material(0x8a633c),tip=material(0xc4cbd0,.3,.65);addMesh(g,new THREE.CylinderGeometry(.025,.025,.72,6),shaft,[0,0,0]);const head=new THREE.Mesh(new THREE.ConeGeometry(.085,.2,6),tip);head.rotation.x=-Math.PI/2;head.position.z=-.42;g.add(head);g.rotation.x=Math.PI/2;g.position.copy(from);scene.add(g);arrows.push({g,start:performance.now()/1000});}
  let lastShot=0;
  function tick(now){if(!document.getElementById('realm3d-stage')){renderer.dispose();for(const x of chars)x.c.dispose();return;}
    raf=requestAnimationFrame(tick);const t=now/1000,dt=Math.min(.05,(now-last)/1000);last=now;
    for(let i=0;i<chars.length;i++){const item=chars[i];item.c.update(dt);
      if(mode==='march'){const p=Math.min(1,(t-huntStart)/6);item.c.holder.position.z=item.home.z+p*(item.spec.mountIndex!==undefined?3.0:2.0);if(item.spec.mountIndex!==undefined)mounts[item.spec.mountIndex].position.z=(item.spec.hero?1.65:item.home.z)+p*3.0;item.c.holder.position.x=item.home.x+Math.sin(t*5+i)*.035;}
      else if(mode==='fight'){item.c.holder.position.z=item.home.z+(item.spec.mountIndex!==undefined?3.0:2.0);if(item.spec.mountIndex!==undefined)mounts[item.spec.mountIndex].position.z=(item.spec.hero?4.65:item.home.z+3.0);item.c.holder.rotation.y=Math.sin(t*7+i)*.12;}
      else if(mode==='victory'){item.c.holder.position.z=item.home.z+(item.spec.mountIndex!==undefined?5.0:4.0);if(item.spec.mountIndex!==undefined)mounts[item.spec.mountIndex].position.z=(item.spec.hero?6.65:item.home.z+5.0);}
    }
    const elapsed=t-huntStart;
    if(mode==='march'&&elapsed>6){mode='fight';setStatus('The wolf attacks! Infantry engage while archers release volleys.');for(let i=0;i<chars.length;i++){const item=chars[i];const clip=item.spec.troopType==='Archers'?window.__ironAnimNames.ranged:window.__ironAnimNames.melee;item.c.playClip(clip||'Hit_A',{once:true,restart:true}).catch(()=>{});}}
    if(mode==='fight'){
      for(const mount of mounts){mount.userData.legs.forEach((leg,i)=>leg.rotation.x=Math.sin(t*8+i*Math.PI)*.18);mount.userData.tail.rotation.x=Math.sin(t*3)*.12;}
      wolf.position.z=8.4-(elapsed>7?Math.min(1.1,(elapsed-7)*.6):0);
      wolf.rotation.x=Math.sin(t*8)*.06;wolf.userData.legs.forEach((leg,i)=>leg.rotation.x=Math.sin(t*9+i*Math.PI)*.24);
      wolf.userData.tail.rotation.x=-.9+Math.sin(t*4)*.16;
      if(t-lastShot>.55){for(const item of chars.filter(x=>x.spec.troopType==='Archers'&&!x.spec.hero))shootArrow(item.c.holder.position.clone().add(new THREE.Vector3(0,1.25,.2)));lastShot=t;}
      for(let i=arrows.length-1;i>=0;i--){const a=arrows[i],p=Math.min(1,(t-a.start)/.8);a.g.position.lerpVectors(a.g.position,new THREE.Vector3(0,1.2,7.3),p*.35);a.g.position.z+=.12;if(p>=1){scene.remove(a.g);arrows.splice(i,1);}}
      if(elapsed>10){mode='victory';setStatus('Victory! The wolf retreats. The heroes raise their weapons over the frontier.');for(const item of chars.filter(x=>x.spec.hero))item.c.playClip(window.__ironAnimNames.cheer||'Cheering',{once:true,restart:true}).catch(()=>{});}
    }
    if(mode==='victory'&&elapsed>14){mode='idle';setStatus('Mission demonstration complete. Tap Play monster hunt to replay.');}
    if(mode==='idle'){for(const mount of mounts){mount.userData.legs.forEach((leg,i)=>leg.rotation.x=Math.sin(t*1.5+i*Math.PI)*.025);mount.userData.tail.rotation.x=Math.sin(t*1.2)*.08;}wolf.position.x=Math.sin(t*.7)*.22;wolf.userData.legs.forEach((leg,i)=>leg.rotation.x=Math.sin(t*1.8+i)*.025);}
    renderer.render(scene,camera);
  }
  setView('reset');last=performance.now();raf=requestAnimationFrame(tick);
  const resize=()=>{if(!document.getElementById('realm3d-stage'))return;camera.aspect=host.clientWidth/host.clientHeight;camera.updateProjectionMatrix();renderer.setSize(host.clientWidth,host.clientHeight);};
  window.addEventListener('resize',resize);
  active={host,dispose(){cancelAnimationFrame(raf);renderer.dispose();for(const x of chars)x.c.dispose();window.removeEventListener('resize',resize);active=null;}};
}
window.startIroncrown3D=()=>{start().catch(e=>{const h=document.getElementById('realm3d-stage');if(h)h.textContent='3D realm could not start: '+e.message;});};
if(document.getElementById('realm3d-stage'))window.startIroncrown3D();
