// Production asset archive loader for IRONCROWN.
// The packed ZIP is fetched as one file and decoded in memory; individual GLBs
// are never published as a loose directory in the public source repository.
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { unzipSync } from 'https://cdn.jsdelivr.net/npm/fflate@0.8.2/esm/browser.js';

let archivePromise = null;
const gltfLoader = new GLTFLoader();

export async function loadProductionArchive(url = './assets/ironcrown-assets.icpak') {
  if (!archivePromise) {
    archivePromise = (async () => {
      const response = await fetch(url, { cache: 'force-cache' });
      if (!response.ok) throw new Error('Production asset archive unavailable (' + response.status + ').');
      const bytes = new Uint8Array(await response.arrayBuffer());
      const files = unzipSync(bytes);
      const normalized = new Map();
      for (const [path, data] of Object.entries(files)) {
        if (!path.endsWith('/')) normalized.set(path.replace(/^\\.\\//, ''), data);
      }
      return normalized;
    })().catch(error => { archivePromise = null; throw error; });
  }
  return archivePromise;
}

export async function loadProductionGLTF(path) {
  const archive = await loadProductionArchive();
  const bytes = archive.get(path);
  if (!bytes) throw new Error('Missing production model: ' + path);
  return new Promise((resolve, reject) => {
    // GLB files are self-contained; parse directly from the archive bytes.
    gltfLoader.parse(bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength), '', resolve, reject);
  });
}

export function clearProductionArchiveCache() {
  archivePromise = null;
}
