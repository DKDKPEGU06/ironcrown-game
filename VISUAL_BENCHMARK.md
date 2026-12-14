# IRONCROWN Visual Benchmark and Production Acceptance Criteria

This document defines the visual bar for the next rebuild. It is an original northern-fantasy strategy game; references are quality and presentation benchmarks, not assets or designs to copy.

## Reference pillars

### Kingshot — a kingdom that feels inhabited
- Strong city-building readability: buildings have clear purpose, tier, silhouette and upgrade identity.
- Resource and progression UI stays legible over a detailed world.
- Town scenes should communicate activity and a lived-in settlement rather than a static toy diorama.
- Translate this into IRONCROWN: a layered isometric capital with working districts, roads, workshops, farms, guards, banners, smoke, water and environmental life.

### Evony: The King's Return — empire scale and strategic clarity
- Distinct architectural language between civilizations.
- Clear visual hierarchy between city, map, army formations and strategic interface.
- Troops and formations must read as an army at a distance, with individual detail when zoomed.
- Translate this into IRONCROWN: a coherent northern-imperial visual language, readable world map, large formations, siege equipment, alliance territory and battle staging.

### Mobile Legends: Bang Bang — hero identity and presentation
- Each hero needs a recognisable silhouette, face, equipment, colour language, animation personality and signature effects.
- Hero presentation should use deliberate camera framing, strong lighting, readable poses and polished animation transitions.
- Translate this into IRONCROWN: distinct character showcases for Mibu, Dongkong and Kondar; original lore, armour, weapons, idle loops, movement and signature abilities.


## Direct Kingshot mobile gameplay reference — user-provided screen recording

The 109-second user-provided recording was inspected directly. These observations are source-derived and should guide the next scene work.

### City / home view (approximately 00:00–00:07 and 01:22–01:29)
- The camera is a high three-quarter isometric view, not a low-angle castle showcase.
- The settlement fills the play area. Buildings have varied footprints, roof shapes, materials, trim and clear silhouettes; they sit on landscaped green ground with winding pale roads.
- Walls and gates divide districts. Buildings are placed with deliberate spacing and visible paths.
- Small troops, workers and environmental props provide scale and activity. Buildings have readable labels and level markers in the management view.
- The interface overlays a compact resource/status header and a dense but organised vertical action rail. Bottom navigation remains fixed and thumb-accessible.
- The scene uses a bright, saturated palette, strong daylight, soft shadows and clean material separation. It is stylised rather than photorealistic, but the assets are detailed and coherent. This is the important distinction from our current crude low-poly blockout.

### In-city activity / monster encounter (approximately 00:14–01:02)
- The camera moves closer to the action while retaining the same stylised world language.
- A large monster is substantially more detailed and visually distinct from tiny troop units; scale hierarchy is deliberate.
- Troops are grouped into readable formations, move along roads and converge on targets. Movement and effects communicate an actual encounter.
- Combat uses ground markers, impact flashes, smoke/dust and clear target indicators. The player can understand where forces are moving and what is being attacked.
- This should inform our battlefield staging, but IRONCROWN needs original creatures, effects, silhouettes and interface.

### Hero presentation (approximately 01:11–01:21)
- The hero is presented in a dedicated full-height character showcase, separate from the city camera.
- The character occupies most of the screen; the pose, silhouette, weapon and costume read immediately against a simple cinematic background.
- Rarity, name, level, troop capacity, upgrade action and Stats / Skills / Gear navigation are clearly organised around the character.
- The model is stylised, not photorealistic. Its quality comes from designed proportions, detailed costume layers, strong colour blocking, a confident pose and clean presentation—not from raw realism alone.
- IRONCROWN heroes should have this dedicated showcase treatment and distinct original identity. Mibu, Dongkong and Kondar must not be three generic armour swaps.

### World map / alliance territory (approximately 01:32–01:49)
- The world map shifts to a more open terrain view with a simplified strategic camera.
- Resource/monster nodes and alliance structures are placed directly in the landscape and can be selected for contextual information and actions.
- Alliance cities/structures cluster around a clearly marked territory/banner identity. Player names, levels and alliance marks are legible at the strategic zoom.
- This establishes a distinct map mode, rather than reusing the city scene or presenting a blank green plane.

### Concrete IRONCROWN translation
1. Build three separate camera-and-scene modes: isometric capital, hero showcase, strategic world map. Battlefield is a fourth dedicated mode.
2. Capital: create a dense but readable settlement with multiple districts, varied complete building assets, roads, walls, terrain, vegetation, NPC/troop life and a fixed mobile HUD.
3. Hero showcase: use a full-height rigged hero model, deliberate key/fill/rim lighting, animated idle pose and dedicated Stats / Skills / Equipment panels.
4. World map: use terrain with elevation, forests, roads, rivers, resource nodes, monster camps, alliance banners and selectable settlement markers.
5. Battle: keep troop formations readable at strategic zoom, then use close-up action staging with original VFX.
6. Do not equate "realistic" with making every surface photorealistic. The Kingshot reference is stylised 3D; the required target is its level of finish, coherent materials, scene density, character quality, animation and presentation.


## Direct Evony gameplay reference — user-provided 66-second screen recording

The supplied recording was inspected from beginning to end. It shows the city, general/hero screens and world map. The recording includes a promotional purchase panel at the beginning; this is not a visual feature to reproduce.

### City / home (approximately 00:04–00:32)
- Isometric three-quarter camera with a dense, carefully tiled city footprint.
- Buildings use varied silhouettes and believable architectural motifs: dark stone walls, pale stone towers, timber roofs, crenellations, gates, courtyards, paved roads and decorative landscaping.
- The city has strong environmental colour contrast: cool grey stone, warm roof tiles, saturated green planting, pink flowering trees and water.
- Buildings occupy a coherent grid/road network and are readable at the default zoom. Selected structures can be highlighted and labelled (example shown: Walls).
- The HUD is information-dense: resources and player status at the top, event shortcuts down the sides, and contextual navigation. IRONCROWN should learn its hierarchy, but retain a cleaner mobile-first layout and avoid copying Evony's exact iconography or monetisation panels.

### Generals / hero screens (approximately 00:36–00:53)
- A general roster screen shows a list of owned characters, rarity stars, troop-governor role and compact combat/stat information.
- Individual general detail screens show a near full-height character against a softly lit architectural backdrop.
- Equipment slots frame the character on both sides, with rarity/level and star progression above, and a clear lower action area.
- Models are stylised-realistic rather than toy-like: believable anatomy, facial features, layered armour, cloth, metallic highlights, detailed weapons and distinct silhouettes.
- Each general has a different identity and colour palette. The examples shown include mounted/troop-governor, armoured ruler/warrior and noble commander archetypes.
- IRONCROWN translation: a commander roster plus a dedicated showcase screen for Mibu, Dongkong and Kondar. Keep equipment, skills, stats and progression around the hero without obscuring the model. Use original character design and lore.

### World map / strategic play (approximately 00:56–01:06)
- The camera moves to a broad terrain view with a large navigable landscape.
- Terrain includes grasslands, forests, mountain/rock resource nodes, monster camps and settlements.
- Player and alliance structures are distributed across the landscape. March paths are visible as coloured dotted lines, with unit/target labels and estimated travel time/distance.
- Large monsters are clearly identifiable from the strategic zoom and visually dominate their local area.
- IRONCROWN translation: world map with distinct biomes, readable resource nodes, monster camps, player cities, alliance territory, march routes, travel estimates and selectable targets.

### Combined design implications from Kingshot + Evony
- Both use a clear isometric capital scene, but the environments have different art languages. Kingshot is brighter and more stylised; Evony leans into detailed medieval architecture and a more grounded, mature palette.
- IRONCROWN should combine Kingshot's lively settlement readability and approachable navigation with Evony's architectural richness, city density, strategic map scale and detailed general presentation.
- MLBB remains the hero-animation/presentation benchmark: expressive signature poses, high-quality animation, deliberate lighting and effects.
- These references should not be collapsed into one generic art style. City, hero showcase, world map and battlefield need distinct camera and UI modes while sharing one coherent northern-imperial art direction.

## Original IRONCROWN art direction
- Northern imperial fantasy: cold granite, weathered sandstone, dark timber, forged iron, deep crimson, glacier teal, muted navy and restrained antique gold.
- Original sun–mountain–wolf–crown heraldry.
- Architecture should feel engineered and inhabited: real wall thickness, buttresses, arcades, roof structures, stone courses, weathering, windows, gates, courtyards, stairs and believable scale.
- Avoid toy-like proportions, flat untextured surfaces, primitive cone roofs, box-built walls, mannequin characters and repeated cloned heroes.

## Production asset requirements

### Citadel and environment
- Prefer complete textured GLB/glTF architecture assets or modular authored architectural kits with PBR maps.
- Target a high-detail focal keep and a lighter, optimised surrounding settlement.
- Include terrain, roads, vegetation, props, banners, lighting, fog and environmental animation.
- Use LODs and texture-size budgets for mobile Safari.

### Heroes
- Unique rigged models for Mibu (mounted cavalry), Dongkong (infantry) and Kondar (archer).
- Proper anatomy, weighted skinning, facial/helmet detail, layered armour and cloth, weapons and equipment attachment points.
- Required clips: idle, walk, run, attack, hit reaction, ability, victory and defeat. Mounted cavalry additionally needs horse idle, walk, trot, gallop, turn and rear.
- Do not treat a static diorama or unrigged mesh as a production hero.

### Battlefield
- Grounded terrain, scale references, cover, fortifications, troop formations, mounted units, siege assets, dust, impact and projectile effects.
- Camera modes: strategic overview, formation view and cinematic close-up.
- Animation must communicate contact, attack, recoil, movement and victory—not just slide models across the floor.

## Acceptance gates (must pass before calling a milestone complete)
1. Asset provenance and licence are recorded; redistribution in a public browser game is permitted.
2. GLB loads without console errors and preserves materials/textures.
3. Model scale, orientation, pivots and ground contact are checked in-scene.
4. Rig and required animation clips are verified, not assumed.
5. iPhone Safari test confirms acceptable loading, frame rate, touch camera controls and memory use.
6. A screenshot or screen recording of the actual running build is captured for review.
7. No placeholder primitive model is described as realistic or production-ready.

## Current implementation warning
The existing procedural castle is a blockout-style prototype and does not meet this benchmark. The current hero/horse placeholders do not meet production requirements. The previous Citadel geometry patch must not be represented as a realistic asset replacement. The next implementation should import and test real licensed GLB assets before additional decorative procedural geometry is attempted.

## Research references
- Kingshot official game page: https://www.centurygames.com/games/kingshot
- Evony official game page: https://pc3.evony.com/
- MLBB official video library: https://www.mobilelegends.com/video
- MLBB official Dori cinematic trailer: https://www.youtube.com/watch?v=ECTjYKoNqnA
- CC0 Roman Medieval Castle candidate (30k triangles, 2K PBR): https://stuffin3d.com/en/model/medieval-castle-roman
- CC0 medieval asset catalog: https://mint.gg/free-3d-models/collection/medieval
- Free rigged Warhorse Lite candidate (9,938 triangles, 2K PBR, four clips): https://literock-studios.itch.io/warhorse-lite

References are inspiration and candidate sources only. Assets must be downloaded, inspected and tested before integration.
