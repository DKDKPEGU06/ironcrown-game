# IRONCROWN — Visual Direction & Production Roadmap

## Creative north star

IRONCROWN is an original northern-fantasy strategy world. Kingshot and Evony are references for the clarity of a living capital, strategic map readability, and army movement. MLBB is a reference for hero identity, animation readability, and combat impact. These references are quality benchmarks only: do not reproduce their maps, UI, characters, names, models, effects, or compositions.

## Original identity

- **Setting:** The Northern Realms — ancient stone keeps, pine forests, glacial ridges, ruined watchtowers, ironwork, crimson banners, and warm hearth-lit settlements.
- **Palette:** deep pine, weathered slate, cold blue-grey, muted earth, crimson heraldry, and restrained antique gold. Avoid a large beige/brown ground plane.
- **Faction identity:** The Crimson Warden and the Northern Host. New hero silhouettes, armour language, heraldry, creatures, architecture, and lore must be designed specifically for IRONCROWN.
- **Camera language:** deliberate isometric/three-quarter framing for the capital; readable strategic overhead framing for the world map; closer cinematic framing for hero and monster encounters. Always keep the primary subject inside the frame.
- **Combat readability:** commander is visibly ahead of the formation; infantry, ranged units, cavalry, and target occupy distinct spatial layers. Effects must clarify actions, not obscure the characters.

## Visual acceptance criteria

1. The castle reads as a fortified keep, not a stack of generic boxes.
2. Terrain has texture, material variation, vegetation, elevation and landmarks; no dominant blank beige strip.
3. The hero is unmistakably the leader through silhouette, placement, scale, heraldry and animation.
4. Monsters have a clear anatomy and silhouette, readable face, limbs, attack anticipation, impact reaction and defeat/victory state.
5. At default camera distance, all key combatants remain visible. Zoom and drag controls must be bounded so the scene cannot disappear into fog or leave the playable area.
6. The scene must remain responsive on mobile Safari; reduce pixel ratio, shadow quality, draw calls and optional effects on constrained devices.
7. Every third-party asset must have verified usage rights and be credited. Do not assume an asset is free because it is publicly downloadable.

## Staged implementation

### Phase 1 — Browser scene foundation (current prototype work)
- Improve scene framing, lighting, camera bounds, castle silhouette, forest shapes and ground presentation.
- Verify on a real iPhone Safari session before calling the visual changes accepted.
- Keep the 3D scene optional and retain a graceful loading/error state.

### Phase 2 — Production asset pack
Create or license:
- Modular keep kit: walls, towers, gates, battlements, roofs, banners, doors, windows and props.
- Environment kit: terrain materials, cliffs, rocks, pines, shrubs, snow, roads, bridges, ruins and ambient props.
- Character set: commander, infantry, archers, cavalry and distinct hero archetypes with consistent scale and rigging.
- Creature set: wolf-like frontier beast, larger boss creature and attack/impact animations.
- Animation set: idle, walk, run, formation march, attack, block, hit reaction, skill, death/retreat and victory.
- Audio: footsteps, weapons, creature calls, impacts, ambience and UI feedback.

### Phase 3 — Capital and strategic map
- Build the capital as a navigable isometric settlement with upgradeable buildings and ambient life.
- Build a separate strategic world map with readable terrain, settlements, resource sites, monster lairs, marches and territory.
- Preserve a clear transition between capital, map and battle.

### Phase 4 — Combat experience
- Hero-led formations, troop roles, enemy telegraphs, attack timing, projectiles, hit reactions, health feedback and satisfying encounter conclusions.
- Add hero-specific abilities only after the base animation and camera systems are stable.

### Phase 5 — Performance, accessibility and release quality
- Test on iPhone Safari and desktop browsers at multiple viewport sizes.
- Profile load time, memory, frame rate, touch controls and thermal behaviour.
- Add reduced-motion support and low/medium/high graphics settings.
- Validate licenses, credits, save migration and deployment before public release.

## Current limitations

The current GitHub Pages build is a single-player browser prototype. The procedural 3D castle, trees and creature are interim placeholders, not final production art. The external humanoid kit and animations are runtime dependencies. This update improves the composition and foundational scene presentation, but does not make the game graphically equivalent to a commercial mobile title. That requires a deliberate art pipeline, production-quality assets, animation work, and device testing.
