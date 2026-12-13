# IRONCROWN Production Asset Pipeline

## Goal
Keep licensed source models out of this public source repository while producing a browser build that carries its game assets in one packed archive. The browser unpacks the archive in memory; it does not expose a directory of loose GLB files.

## Asset archive contract
The private source bundle is a ZIP archive containing smaller category archives: `champions.icpak`, `troops.icpak`, and optionally `mounts.icpak` and `environment.icpak`. This split lets mobile Safari download only the category needed rather than unzipping one huge 1 GB file. The category archives contain these paths:

- `characters/mibu.glb` — unique cavalry commander, rigged and animated
- `characters/dongkong.glb` — unique infantry commander, rigged and animated
- `characters/kondar.glb` — unique archer commander, rigged and animated
- `troops/cavalry.glb` — mounted cavalry unit with rider and horse, or a compatible mounted rider model
- `troops/infantry.glb` — infantry soldier
- `troops/archer.glb` — archer with bow, string and quiver
- `mounts/warhorse.glb` — rigged horse with saddle socket and locomotion clips
- `environment/...` — optional keep, terrain, trees, rocks, props and VFX

Use GLB/glTF 2.0 with embedded PBR textures. Preserve animation clips, skeletons, weapon attachments and material textures. The runtime will use LODs and lower-resolution texture variants where supplied.

## Licences and packaging
- Keep the downloaded source ZIPs and editable source files in a private asset store/repository.
- Do not commit paid or restricted source assets to this public repository.
- The public deployment receives only the packed `.icpak` runtime archive, not a loose GLB directory.
- Keep a copy of each asset's licence, receipt, author, version and attribution requirements in the private asset vault.
- Confirm each licence permits commercial browser-game distribution before shipping.
- Do not assume a free download permits redistribution.

## Candidate assets reviewed on 14 December 2026
1. **Dark Fantasy Knight — Darkplates**: free; single GLB archive approximately 146 MB, rigged skeleton, 313 clips and embedded 4K PBR textures. Its licence permits use in commercial end products but prohibits raw/extractable files being exposed loosely and prohibits re-sharing source files. It can be a hero/animation source, not a complete class roster.
2. **Warhorse Lite — Literock Studios**: free; 23 MB, rigged horse, rider socket, four clips and 2K PBR textures; commercial use permitted.
3. **Medieval Troop Pack — Literock Studios**: USD 29 minimum; six rigged medieval units, 50 clips, six team colours, three LODs and GLB/FBX. Its licence permits use in commercial games but not resale or redistribution of the models. Purchase is not yet made and files are not yet acquired.

The first free knight is not sufficient by itself to create three unique heroes and a complete army. The six-unit troop pack is the stronger basis for infantry, archers and cavalry, while unique commanders need their own distinct source models and custom equipment.

## Build/deploy setup
The workflow `.github/workflows/deploy-production.yml` is manual. Configure these repository Actions secrets:
- `IRONCROWN_ASSET_BUNDLE_URL`: private download URL for the packed archive (short-lived signed URL recommended).
- `IRONCROWN_ASSET_BUNDLE_TOKEN`: optional bearer token if the private endpoint requires it.

Then change **Settings → Pages → Build and deployment → Source** to **GitHub Actions** and run **Actions → Build and deploy production game**.

The workflow downloads the private outer ZIP, validates it, extracts only the packed category archives into the Pages build, validates the required champion and troop archives, and deploys the static game. The browser then unpacks one category at a time in memory. It does not upload private editable source files to Git.

## Current state
The pipeline contract and manual deployment workflow are prepared. The binary assets have **not** been downloaded, purchased, uploaded or integrated yet. The production GLB loader is now wired into the 3D scene and switches to the realistic model set only when all six required champion/troop models are present; otherwise it keeps the existing prototype fallback. This environment cannot authenticate to itch.io or a private asset vault to retrieve those files, and it cannot create repository Actions secrets. The live build remains the existing prototype until a real licensed archive is supplied to the private URL and the workflow is configured.
