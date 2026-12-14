# IRONCROWN asset acquisition shortlist
Reviewed 14 December 2026. This is an acquisition and integration shortlist, not a claim that the files have been downloaded or shipped.

## Free animated character candidates

Source: [Vinish.dev Fantasy Heroes](https://vinish.dev/free-3d-models/fantasy-heroes)
Licence stated by the creator: CC BY 4.0; commercial use and modification allowed with attribution. GLB files include embedded materials and a shared 17-bone humanoid rig with Idle, Walk and Run clips. Each model is approximately 0.8–2.8 MB and 13.8k–29.1k triangles.

| IRONCROWN role | Candidate | Why it fits | Limitation |
|---|---|---|---|
| Dongkong — infantry commander | Paladin | Steel plate, gilt trim, white tabard, blue cape, star shield and warhammer; 29,108 triangles | Existing star heraldry is not IRONCROWN heraldry; recolour/replace insignia and add signature combat clips |
| Kondar — archer commander | Ranger | Green hood, leather jerkin, longbow, quiver and sword; 20,504 triangles | Generic ranger silhouette; custom palette, face/hood details and archery action clips needed |
| Mibu — cavalry commander | Knight Commander or Plate Armour Knight | Distinct armoured commander/knight base with Idle, Walk and Run | Neither is mounted; needs a separate rigged horse, rider attachment and mounted animation set |

Additional hero candidates from the same creator: Rogue, Fighting Monk, Wizard, Sorceress, Barbarian, Cleric, Bard, Druid, Elf Blademaster and Battlemage. These can support future roster expansion after the core three are validated.

Source: [Vinish.dev Knights](https://vinish.dev/free-3d-models/knights)
Licence stated by the creator: CC BY 4.0. Twelve rigged knight models share the same 17-bone humanoid skeleton and Idle, Walk and Run clips. Strong options include Plate Armour Knight (28,200 triangles), Black Knight (31,468), Knight Commander (24,752), Man-at-Arms (17,980) and Bannerman (20,952).

## Free environment candidates

- [Stuffin3D — Roman Medieval Castle](https://stuffin3d.com/en/model/medieval-castle-roman): creator listing states CC0, GLB, 29,902 triangles, embedded PBR maps up to 2K, 15.8 MB. A complete static castle model; not a modular settlement kit and has no animation.
- [Mint — Castles, Fortresses and Towers](https://mint.gg/free-3d-models/collection/castles-fortresses-and-towers): collection listing states CC0 and commercial use. It includes realistic, stylised and low-poly categories. Individual model inspection is required before selection; triangle counts range from 218 to 19,978.
- [Mint — RPG and Fantasy Models](https://mint.gg/free-3d-models/collection/rpg-and-fantasy-assets): collection listing states CC0 and includes castle gatehouse, castle ruins, castle with moat, dark fantasy castle and props. Inspect each model individually; collection-wide inclusion is not a quality guarantee.

## Production fit and missing pieces

These free sources are a credible starting point for animated humanoid heroes and a static fortress, but they do not yet constitute the complete production art set. In particular:

1. Mibu still needs a suitable rigged warhorse and mounted rider setup; a humanoid knight is not a cavalry hero.
2. The three commanders need custom identity work: original heraldry, faction palette, distinctive weapons/gear, portrait treatment and signature abilities. Idle/Walk/Run alone are not combat animation coverage.
3. Infantry, cavalry and archers need coherent multi-unit troop models and formation-ready assets; hero models should not simply be duplicated as an army.
4. A full city needs modular walls, gates, towers, keeps, houses, workshops, roads, terrain, foliage, props and lighting—not one castle dropped into a scene.
5. Every downloaded GLB must be checked for actual geometry, texture maps, skeleton, clip names, pivots, scale, mobile performance and licence metadata before acceptance.

## Integration gate

Do not replace the prototype fallback or label the game production-ready until the actual GLB files have been acquired, inspected and loaded in the browser build. Verify on iPhone Safari: model visibility, materials, animation playback, touch camera controls, memory use and frame rate. Keep third-party source assets out of the public repository where their terms prohibit source redistribution; use the existing packed-archive deployment pipeline where appropriate.

## Attribution drafts

Use the exact model-specific attribution supplied in each downloaded GLB/ZIP's metadata or CREDITS file. The creator's example format is: `"Model name" by vinish.dev (https://vinish.dev/free-3d-models/), CC BY 4.0`. For CC0 assets, retain the source and licence record even when attribution is not required.

## Cavalry mount candidate — free and animated

Source: [Vinish.dev Horses](https://vinish.dev/free-3d-models/horses)
Licence stated by the creator: CC BY 4.0. Twelve rigged horse GLBs are listed at 75,905–129,536 triangles and 3.3–5.6 MB each. Every horse includes Idle, Walk, Trot, Gallop, Graze and Rear clips. The creator documents a full horse skeleton and confirms a rider can be attached to the Chest or Spine bone.

**Preferred Mibu mount:** War Horse — 116,487 triangles, 4.4 MB, grey armoured horse with steel face plate, neck plates, breastplate and high war saddle. This is a much closer cavalry fit than the previous static mounted display model. The Bay Horse (103,646 triangles, 4.4 MB) is a secondary option if the armoured mount proves too visually heavy.

The horse is not a complete mounted champion by itself. A rider model must be fitted to the saddle, with seat/hand/foot alignment, reins and weapon attachment checked in all locomotion clips. The hero's legs and pelvis may need a dedicated riding pose/retargeting pass; simply parenting a standing humanoid to the horse will not be accepted as finished.

## Additional fortress/world source

Source: [Vinish.dev Fantasy Game Worlds](https://vinish.dev/free-3d-models/fantasy-game-worlds)
Licence stated by the creator: CC BY 4.0. The collection describes full GLB scenes and separately downloadable major pieces at real scale. The currently indexed example is Jungle Ruins Lost City, which is not the correct northern-medieval visual direction; use the collection to inspect castle/village assets rather than adopting that jungle scene.

Source: [Mint Medieval and Historic Buildings](https://mint.gg/free-3d-models/collection/medieval-and-historic-buildings)
The collection states CC0 and lists 220 GLB models with embedded PBR materials, spanning realistic, stylised and low-poly styles. Individual model inspection remains mandatory: collection membership alone does not qualify an asset for IRONCROWN.

## Revised free-first acquisition order

1. Inspect and download the Vinish Paladin, Ranger and War Horse GLBs, plus a knight variant suitable for Mibu's rider.
2. Inspect individual medieval fortress pieces from Mint and Vinish; select only models with sufficient geometry/material quality for the benchmark.
3. Test the actual GLBs in a separate asset-inspection scene before replacing any live game scene.
4. Build the Mibu rider/horse attachment and verify Idle, Walk, Trot, Gallop and Rear transitions.
5. Only after the core hero and environment assets pass inspection, assemble the in-game scene and tune mobile LODs/performance.

**Important:** These are newly verified candidate listings, not files already acquired. No binary asset has yet been imported or validated in the IRONCROWN runtime.
