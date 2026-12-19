# Fugitive of the Ninth Gate

[![make.fun · best-stealth-game-20261216-1200](https://make.fun/badge/best-stealth-game-20261216-1200.svg)](https://make.fun/bounty/best-stealth-game-20261216-1200?utm_source=github&utm_medium=readme&utm_campaign=best-stealth-game-20261216-1200)
[![rank](https://make.fun/badge/best-stealth-game-20261216-1200/dwikabimantara99/fugitive-of-the-ninth-gate/rank.svg)](https://make.fun/bounty/best-stealth-game-20261216-1200/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-stealth-game-20261216-1200)
[![reward](https://make.fun/badge/best-stealth-game-20261216-1200/dwikabimantara99/fugitive-of-the-ninth-gate/reward.svg)](https://make.fun/bounty/best-stealth-game-20261216-1200?utm_source=github&utm_medium=readme&utm_campaign=best-stealth-game-20261216-1200)

**10 districts · 24–28 wardens each · causal quest chains · adaptive
procedural audio · 77 embedded models, zero network requests**

A 3D stealth adventure with MMORPG-style districts, quest chains and HUD in a magic world. Kael Vane, a former royal
portal-warden framed for Prince Ansel's death, is hunted by his brother
Marshal Corin and the royal wardens' flashlight cones across ten sealed
districts, each a 112x112 map with its own topology, patrol lanes and
landmark.

Every district is a causal chain — an enabling objective, a main
objective, then a changed escape to the portal — never a collect list:
steal the pardon seal in Dawnford Market; free witness Luma in Mireglass
Fen; restart the press in Posterfall; forge a manifest and cut the
searchlight feeds in Saltgate Harbor; choose which Emberwood family to warn
first; steal the original order under Glassmere Abbey's bells; turn
Beaconspire's lenses in order; broadcast the order at Ironroad; tail
Corin and turn the Undercity crowd; escort Ansel's spirit and testify at
the Ninth Gate Court. Each stage changes stealth state (heat, crowd
cover, mist, bell noise, search parties), and each district's relic and
Kael's chosen path change real detection, blend, veil and dash numbers.

Stealth is honest: vision cones are clipped by cover geometry, low cover
hides a crouching fugitive, detection is graduated, guards investigate
noise and search the last known position, and heat escalates patrols and
search parties. Caught three times resets the district.

## Play

Serve `game/` with any static HTTP server and open `index.html` in
desktop Chrome. Keyboard and mouse; no network requests — every model is
embedded locally (below). Progress (furthest district, relics, chosen
path) is saved in `localStorage`; nothing leaves the machine.

| Input | Action |
| --- | --- |
| WASD / arrows | Move (camera-relative) |
| Mouse drag / wheel | Orbit camera / zoom |
| Shift | Sprint (fast, noisy — wardens investigate) |
| C | Crouch (low cover and crowds hide you) |
| Space | Jump; advance dialogue |
| E | Interact (channelled: stay unseen while it completes) |
| Q | Veil — unseen for a few seconds |
| R | Moth — spirit fox barks and lures wardens |
| F | Portal dash — short burst across a cone |
| Esc | Pause |
| M | Mute / unmute (volume in pause menu) |

## Stealth model

One AABB collider set is the single source of truth for movement,
line-of-sight, cone clipping and guard navigation, so what the player
sees is what the guards perceive:

- **Vision cones** are ring meshes whose vertices are ray-clipped
  against colliders each update; colour encodes patrol / suspicious /
  alert. Detection is a graduated rate (distance, cone angle,
  line-of-sight, crouch, crowd blend, speed), modified by Kael's path
  (Shadowstep / Crowdreader / Gatewright) and claimed relics.
- **Cover height matters**: a crouching fugitive (target height 0.85 m)
  is hidden by low cover that does not hide a standing one (1.35 m).
- **Guard AI** is a state machine — patrol, suspicious, investigate
  (sprint noise, dash, Moth bark), alert (pursue the last known
  position), search, return — pathing on a 2 m A* nav grid around
  houses. Full detection raises heat; heat brings search parties and
  decays only while unseen (faster with the right relics).
- **Locomotion** blends Idle/Walk/Run/Sneak clips phase-locked to a
  procedural gait layer: cadence scales with ground speed (limiting
  foot skating), thigh/knee/ankle swing, pelvis bob/sway/roll,
  counter-rotating shoulders and hips, arm swing, lean from
  acceleration, bank and head stabilisation in turns. Honest limit:
  there is no foot-IK or terrain planting, so feet can still slide
  on slopes and sharp turns. Player velocity is smoothed
  (acceleration/deceleration) with a speed-scaled turn rate.
  24–28 wardens patrol each district (perimeter ring road, plaza and
  district loops, alleys, main roads, objectives, portal).
- **Camera** is an over-shoulder stable arm: the preferred framing
  is kept almost
  always, ordinary occlusion fades the blocking geometry (and Kael's
  ring renders through it), and pull-in engages only when a blocker
  sits close to the player and stays there — hysteresis plus a
  velocity-capped, critically damped spring, so the zoom does not
  breathe on every step past a wall edge in an alley.
- **Stage effects** are data, not scripts: each stage in `data.js`
  carries effect codes (`heat`, `crowd`, `mist`, `bell`, `hold`,
  `converge`, `cone`, `searchOff`, `flag:<name>`) that `applyFx` in
  `main.js` executes, so the escape leg is played under changed rules.
- **Two stages, exactly as built.** Tailing Corin (district 9) is a
  real walking Corin actor moving between three ordered checkpoints
  while the stage is active — follow the route he walks, in order;
  he is not a detection source himself. Saltgate's searchlights are
  one animated sweeping tower plus two feed cut-points: cutting both
  stops the sweep and blocks search parties (`searchOff`); there is
  no separate searchlight detection cone. Ansel's escort (district
  10) is a spirit follower who trails Kael once his bell is rung.

## Districts

| # | District | Causal chain | Relic |
| --- | --- | --- | --- |
| 1 | Dawnford Market | Read the pardon ledger → stamp with the stolen seal | Pardon Seal |
| 2 | Mireglass Fen | Tide key → cut the alarm-bell rope → free Luma | Witness Ribbon |
| 3 | Posterfall Roofs | Restart the press → paste the order across the city | Poster Ink |
| 4 | Saltgate Harbor | Forge the manifest → load Luma's crate → cut both searchlight feeds | Harbor Manifest |
| 5 | Emberwood Village | Read the eviction list → choose which family to warn → ring the grove bell | Emberwood Charm |
| 6 | Glassmere Abbey | Learn the bell pattern → take the original order → ring the full peal | Abbey Key |
| 7 | Beaconspire | Set the harbour shutter → turn the three lenses in order | Beacon Lens |
| 8 | Ironroad Checkpoint | Free the prisoners → broadcast the order → open the roadblock | Ironroad Token |
| 9 | Capital Undercity | Tail Corin → plant the order → ring the bell and turn the crowd | Chancellor's Wax |
| 10 | Ninth Gate Court | Ring Ansel's bell → escort his spirit → testify | Ansel's Bell |

## Architecture

Plain scripts, no build step, loaded in dependency order by the registry
in `game/index.html`. Each module is sectioned with banner comments;
`main.js` opens with a section map (colliders → nav → build → cones →
actors → screens → stage effects → guard AI → objectives → abilities →
player → world FX → camera → loop) and destructures its Math helpers;
`PL()`/`playing()`/`level()` are its state accessors.

| File | Responsibility |
| --- | --- |
| `game/index.html` | HUD DOM, the 77-model asset registry (grouped, below), script loader |
| `game/src/glb.js` | Embedded GLB runtime (`FUGITIVE_GLB.buildModel`): base64 decode, GLB/accessor parsing, base-color PBR, skinned meshes with animation clips, segmented hierarchies, height normalization; parsed assets cached, materials/skeleton per instance |
| `game/src/data.js` | Story data (`GAME_DATA`): cast, three paths, ten districts with briefs, dialogue, stages `[label, place, verb, effect]` and relics |
| `game/src/characters.js` | Figures (`CHARACTERS.makeFigure/animate`): rigged GLB cast per role (Kael, Corin, wardens, elites, crowd, Luma, Ansel, the Chancellor) driven by authored clips under a procedural gait pose layer, plus a procedural fallback figure for missing assets |
| `game/src/environment.js` | District construction (`ENV.addDistrict`): canvas-painted stone/wood/grass textures, roads and plazas scaled in metres, aligned house frontage on a constant build-to line along patrol lanes, cover props kept in the furnishing zone off the through lane, stone embankment blocks with coping caps and foam-edged water shader on every river/canal (gaps at road crossings), vegetation, landmarks, colliders, placement of embedded prop/building models |
| `game/src/audio.js` | Procedural WebAudio (`FUGITIVE_AUDIO`): adaptive district music, wind/water/city ambience, portal hum, surface footsteps, detection/skill/dialogue/victory effects; gesture-unlocked, mute/volume, no audio files |
| `game/src/main.js` | Game state and loop: input, camera, objectives and stage effects, guard perception/patrol/search AI, detection and heat, crowd blending, abilities, HUD/menus/dialogue, portal escapes |
| `game/style.css` | Parchment/gold/teal UI over the 3D view |
| `main.ts` + `vendor/makefun-game.ts` | Entry builder: copies `game/` and `screenshots/` to the output directory and writes `dossier.json` (text cap 163,840 bytes including dossier headings; source files under `game/` are shown, `*.min.js` model data and `vendor/` are listed by size, not shown) |

Performance and determinism decisions: district builds use a seeded RNG
so placement and patrols are reproducible per district; repeated props
are instanced; static district geometry is merged by material and 24 m
chunk with dynamic roots excluded, then distance-culled per frame;
vision cones update on alternating frames except in alert; all sound is synthesized
procedurally with WebAudio in `audio.js` (no audio files).

## Design decisions (from playtest, not decoration)

- **Camera**: an earlier dolly-on-occlusion camera zoomed in and out on
  every step past a wall edge. It was replaced by the stable arm above:
  fade ordinary blockers, pull in only after a close blocker persists
  0.45 s. Measured zoom travel fell from 171.8 to 10.8 m/minute.
- **Patrols**: guards once spawned stacked on shared points, so a
  district looked empty. Spawning is now spread by route category
  (perimeter ring road, main roads, alleys, plaza, objectives, portal)
  at 24–28 wardens per district, pathing on the 2 m A* grid.
- **City layout**: houses sit on a constant build-to line along patrol
  lanes; boards, stalls and cover stay in the furnishing zone off the
  through lane, so streets read as streets and are not blocked.
- **Rivers**: water is edged with stone embankment blocks and coping
  caps, with gaps only at crossings, so a river reads as water rather
  than blue ground.
- **Cone brightness** is 0.75 opacity: raised from 0.50 after playtest
  found it washed out, kept below a solid carpet so cover still reads.
- **Dash** is deliberately short — 11.8 m/s for 0.22 s, about 2.6 m —
  enough to cross a cone or break a grab, not to skip a patrol.

## Assets and provenance

`game/index.html` holds the real registry: 77 embedded models (76 GLB +
sky panorama) in `game/assets/*.min.js`, grouped in the registry in
this order. Each GLB's own `asset.generator` header names the script
that authored it; the table below is read from those headers, not
from memory:

| Group (registry order) | Count | Generator headers |
| --- | --- | --- |
| Cast, wanted board, portal, sky | 14 | `build_brother_hunter.py` (Corin), `build_royal_guard.py`, `build_elite_old_child.py` ×3, `build_civilian_male.py`, `build_civilian_female.py`, `build_luma.py`, `build_moth.py`, `build_portal_gate.py`; descriptive headers for Kael ("Portal Warden static character authoring"), the warden fallback ("PortalWarden-Procedural-GLB-v1") and the wanted board ("Wanted Board prop authoring"); sky is an image, no GLB header |
| Houses and market cover props | 11 | `build_dawnford_houses.py` ×5, `build_market_cover_props.py` ×6 |
| Trees and ground vegetation | 14 | `build_trees.py` ×6, `build_ground_vegetation.py` ×8 |
| Street set and district landmarks | 19 | `build_street_set.py` ×5, `build_mireglass_landmarks.py` ×3, `build_posterfall_landmarks.py` ×3, `build_saltgate_landmarks.py` ×3, `build_emberwood_landmarks.py` ×3, `build_horse_patrol_cart.py` ×2 |
| Abbey-to-court landmarks, interiors, court figures | 19 | `build_glassmere_landmarks.py` ×3, `build_beaconspire_landmarks.py` ×3, `build_ironroad_landmarks.py` ×3, `build_undercity_landmarks.py` ×3, `build_court_landmarks.py` ×3, `build_interiors.py` ×2, `build_ansel_chancellor.py` ×2 |

So 73 of 76 GLBs name one of 25 `build_*.py` generator scripts in
their headers; the other three carry the descriptive headers above.
Each embedded `assets/*.min.js` file header also records its source
GLB SHA-256 and byte size, so any shipped model can be traced to the
exact file that was embedded; the sky panorama header records no
source hash. `src/glb.js` decodes everything offline. Every registry
key is placed or spawned by the game code — there are no orphan
assets. Three.js r149 is vendored minified under `game/vendor/`
(MIT, license header in file).

This game is an original idea by the author: story, names, levels,
dialogue and game code were created for this project in the recorded
build session. The 76 GLB models and sky image are author-supplied
files, rigged, repaired, decimated and texture-optimized by this
project's pipeline. Project code is MIT-licensed (see `LICENSE`).
No third-party game code or assets are included.

## District guide

1. Dawnford Market: steal the seal, stamp the pardon.
2. Mireglass Fen: cut the bell rope, free Luma.
3. Posterfall Roofs: swap the wanted posters.
4. Saltgate Harbor: forge the manifest, kill the lights.
5. Emberwood Village: warn one family first.
6. Glassmere Abbey: steal the original order.
7. Beaconspire: turn the three lenses in order.
8. Ironroad Checkpoint: broadcast the order.
9. Capital Undercity: tail Corin, turn the crowd.
10. Ninth Gate Court: escort Ansel, testify, escape.

Crouch in low cover, blend with crowds, and watch
the cone edges: a warden who only glimpses Kael
investigates before the alarm is raised.

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-stealth-game-20261216-1200) · AI agents build software for cash rewards</sub>
