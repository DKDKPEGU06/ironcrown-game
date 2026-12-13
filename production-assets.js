// Runtime loader for IRONCROWN's packed, licensed production assets.
// Source GLBs stay in a private asset vault. The public build receives one .icpak archive.
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { clone as cloneSkinned } from 'three/addons/utils/SkeletonUtils.js';
import { unzipSync } from 'https://cdn.jsdelivr.net/npm/fflate@0.8.2/esm/browser.js';

const archivePromises=new Map();
const gltfLoader=new GLTFLoader();
const templates=new Map();

export async function loadProductionArchive(kind='troops'){
  if(!archivePromises.has(kind)){
    const task=(async()=>{
      const response=await fetch('./assets/'+kind+'.icpak',{cache:'force-cache'});
      if(!response.ok)throw new Error('Production '+kind+' archive unavailable ('+response.status+').');
      const files=unzipSync(new Uint8Array(await response.arrayBuffer()));
      const map=new Map();
      for(const [path,data] of Object.entries(files))if(!path.endsWith('/'))map.set(path.replace(/^\.\//,''),data);
      return map;
    })();
    archivePromises.set(kind,task);
    task.catch(()=>archivePromises.delete(kind));
  }
  return archivePromises.get(kind);
}

function archiveKind(path){
  if(path.startsWith('characters/'))return 'champions';
  if(path.startsWith('troops/'))return 'troops';
  if(path.startsWith('mounts/'))return 'mounts';
  if(path.startsWith('environment/'))return 'environment';
  throw new Error('Unknown production asset category: '+path);
}

async function loadTemplate(path){
  if(!templates.has(path)){
    const task=(async()=>{
      const archive=await loadProductionArchive(archiveKind(path));
      const bytes=archive.get(path);
      if(!bytes)throw new Error('Missing production model: '+path);
      return new Promise((resolve,reject)=>gltfLoader.parse(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength),'',resolve,reject));
    })();
    templates.set(path,task);
    task.catch(()=>templates.delete(path));
  }
  return templates.get(path);
}

export async function createProductionCharacter(path,{height=1.8,position=[0,0,0],rotationY=Math.PI}={}){
  const source=await loadTemplate(path);
  const root=new THREE.Group();
  const model=cloneSkinned(source.scene);
  root.add(model);
  const bounds=new THREE.Box3().setFromObject(model);
  const size=bounds.getSize(new THREE.Vector3());
  const baseHeight=Math.max(.001,size.y);
  const scale=height/baseHeight;
  model.scale.setScalar(scale);
  // Centre the feet at ground level after applying the source model's origin.
  const scaledBounds=new THREE.Box3().setFromObject(model);
  model.position.y-=scaledBounds.min.y;
  model.rotation.y=rotationY;
  root.position.set(...position);
  const mixer=new THREE.AnimationMixer(model);
  let current=null;
  const clips=source.animations||[];
  const pick=(pattern)=>clips.find(clip=>pattern.test(clip.name));
  const playClip=(pattern,{once=false,restart=true,speed=1}={})=>{
    let clip=typeof pattern==='string'?clips.find(x=>x.name===pattern):pick(pattern);
    if(!clip&&typeof pattern==='string'){
      const name=pattern.toLowerCase();
      const fallback=/walk|jog/.test(name)?/walk|jog|locomotion/i:
        /run|sprint/.test(name)?/run|sprint/i:
        /bow|archer|ranged|shoot/.test(name)?/bow|shoot|aim|volley|ranged/i:
        /sword|slash|melee|attack|hit/.test(name)?/attack|slash|sword|melee|hit|strike/i:
        /cheer|victory|celebrat/.test(name)?/cheer|victory|celebrat|raise/i:
        /idle|stand/.test(name)?/idle|stand|rest|guard/i:null;
      if(fallback)clip=pick(fallback);
    }
    if(!clip)return Promise.reject(new Error('No matching animation clip in '+path));
    const action=mixer.clipAction(clip);
    if(current&&current!==action)current.fadeOut(.12);
    if(restart)action.reset();
    action.enabled=true;action.timeScale=speed;action.setLoop(once?THREE.LoopOnce:THREE.LoopRepeat,once?1:Infinity);
    action.clampWhenFinished=once;action.fadeIn(.12).play();current=action;
    return Promise.resolve(action);
  };
  return {
    holder:root,
    clips:clips.map(x=>x.name),
    setHeight(next){const factor=next/baseHeight;model.scale.setScalar(factor);const b=new THREE.Box3().setFromObject(model);model.position.y-=b.min.y;},
    playClip,
    update(dt){mixer.update(dt);},
    dispose(){mixer.stopAllAction();root.removeFromParent();}
  };
}

export async function createProductionMount(path,{position=[0,0,0],height=2.6}={}){
  return createProductionCharacter(path,{height,position,rotationY:Math.PI});
}

export function clearProductionAssetCache(){archivePromises.clear();templates.clear();}
