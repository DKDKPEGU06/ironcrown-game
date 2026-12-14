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
