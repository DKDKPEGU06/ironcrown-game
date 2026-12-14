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
