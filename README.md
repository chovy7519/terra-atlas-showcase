# Terra Atlas · 泰拉巨构 — Showcase

> [!NOTE]
> **Public Showcase & Technical Case Study.** The full source code, PCG generators, Blender scripts, and active Godot 4.8 / Web builds are maintained in a **private repository**. This repository documents the spatial architecture, offline PCG pipeline, real-time engine milestones, and original 3D renders. *(Non-commercial fan-inspired prototype / portfolio showcase; zero third-party character portraits, Spine sprites, or game rips are redistributed here.)*

![Terra Atlas — Lungmen Mobile Metropolis in the Yellow River Valley at Dusk](assets/01-hero-lungmen-valley-dusk.jpg)

## Overview

**Terra Atlas (泰拉巨构)** is a **3D mobile-city grand strategy sandbox & procedural worldbuilding pipeline** exploring how **deployable industrial megacities** operate across real-geography terrain — combining deterministic offline Python/Taichi/Blender procedural generation (**ADR-004**), a custom **Godot 4.8 Forward+** renderer, and a **Web 3D Core Circle MVP** (`React 19 + TypeScript + Three.js`).

**中文简介**：《泰拉巨构》（Terra Atlas）是一个围绕「可停泊 / 可迁徙移动城邦」展开的 3D 大战略沙盘与程序化世界构建工程。项目采用 **离线确定性 PCG（Python + Taichi CUDA + Blender 5.3 无头套件）+ Godot 4.8 Forward+ 实机渲染 + Web 3D 核心圈沙盘原型** 的分层架构，目前已跑通真实 DEM 地形与自研 GPU Clipmap、4,239 栋程序化建筑的龙门全城与三级 LOD、重型履带底盘与全城起航编排、乌萨斯切尔诺伯格双城跨文法验证，以及声明式 3D 导演系统与 5 分钟 4K 剧情试点样片。

### Highlights at a Glance

| Milestone | Scope & Key Deliverables | Verified Benchmark (RTX 4060 Ti, Forward+) |
| --- | --- | --- |
| **Phase 3 · Web MVP** | `React 19 + TypeScript + Three.js` 500-hex (`20×25`) Core Circle sandbox, dual-mode Diorama / PRTS tactical view, Vitest + Playwright suite | ~0.35 s dual-mode transition · 4-faction loop |
| **G0 · Foundation** | Copernicus GLO-30 `30 m` DEM (`28×28 km` Yellow River valley), **Custom GPU Clipmap** vs. Terrain3D benchmark, Art Bible v0 | **827.2 FPS** avg · 1% low **613.5 FPS** · 35 DC · 326 MB VRAM |
| **G1 · Macro Terrain** | Taichi CUDA hydraulic erosion, D8 11-river network, 8-layer RGBA8 biome splat, slope-cost A\* highway viaducts, `45,611` scatter, day/night vol. fog & tilt-shift | **108.3 FPS** avg (1080p) · 1% low 85.0 FPS · 20 s `4K@60` flythrough |
| **G2 · Lungmen City** | Dual-state 9-plate mobile city + fixed riverside dock, tensor-field roads, `4,239` procedural buildings, `9` hero landmarks, WFC slums, OFL neon signage, **3-tier L5 LOD + 1-DC Impostor** | **66.4 FPS** avg (`2560×1415`) · 13.19M static tris · 1-DC LOD2 impostor |
| **G3-A/B · Chassis & Departure** | 15-kit Blender 5.3 tracked chassis (`15/15` QA pass), `90` hydraulic jacks across 9 plates, reversible offline departure choreography + `57` track trails | 20 s `4K@60` full-city departure sequence · animated bogies & dust wakes |
| **G3-C · Chernobog** | Second full civilization on the **same PCG engine** via YAML grammar swap: `10`-plate armored catamaran hull, `41` original Blender GLBs, `23` procedural PBR maps | `1,131` buildings · `11,870` instances · 2.88M tris · 638 MB VRAM |
| **G4 · 3D Director & Pilot** | Declarative YAML→JSON cinematic director (`SWOOP / PUSH / ORBIT / FOLLOW / PULL`), `.r16` camera clearance solver, 5-Act / 20-Beat narrative pilot | **5-min `4K@30`** pilot (`9,000` frames) · max 2,653 DC / 9.77M prims |

---

## Visual Progression & Showcase

### 1. Real-Geography Terrain & Custom GPU Clipmap (G0 – G1)

Starting from real **Copernicus DEM GLO-30** elevation data (`28 × 28 km` Lanzhou Yellow River valley reference, `4096²` headless `.r16` heightfield), a custom 7-level **GPU Clipmap** outperformed Terrain3D by **2.9× average FPS** and **10× 1% low FPS** while cutting cold load time from `774.8 ms` to `64.5 ms`. Offline Python/Taichi CUDA erosion, D8 river extraction, 8-layer biome splatting, slope-cost A\* intercity highways, and `45,611` Poisson-disk scatter instances then transform the clay heightfield into a full dawn/dusk/night landscape with a toggleable `48×56` gameplay hex projection shader.

![G0-D Terrain Engine Benchmark — Terrain3D (285 FPS) vs. Custom GPU Clipmap (827 FPS)](assets/02-g0-terrain3d-vs-clipmap.jpg)

![G0 to G1 Terrain Evolution — Raw DEM Clay Mesh vs. Eroded Rivers, 8-Layer Biomes & Tilt-Shift Dusk](assets/03-g0-to-g1-terrain-evolution.jpg)

| Eroded Ridges, D8 River & A\* Highway Viaduct (Dusk) | 3D Tactical Hex Projection Overlay (Dawn) |
| --- | --- |
| ![G1 Dusk Close-Up](assets/04-g1-low-dusk-highway.jpg) | ![G1 Hex Overlay Dawn](assets/05-g1-hex-overlay-dawn.jpg) |

---

### 2. Lungmen Mobile City — Offline PCG, Modular Kits & 3-Tier LOD (G2)

Following **ADR-004** (*all world generation runs offline into versioned, SHA-256-verified artifacts; Godot only loads, renders, and stages*), the city pipeline compiles a declarative blueprint (`3×3` mobile plates + fixed riverside dock) through symmetric tensor-field road synthesis (`4,939` edges), rotating-caliper OBB parcel subdivision, architectural grammar evaluation (`yan_lungmen.yaml`), WFC dense slum generation, and headless **Blender 5.3** modular kit instancing (`4,239` buildings, `9` hero landmarks, `87,109` scatter props).

![ADR-004 Pipeline — Python 2D Tensor-Field Roads & OBB Parcels vs. Godot 4.8 MultiMesh 3D](assets/06-g2-blueprint-to-greybox.jpg)

| Blender 5.3 Procedural Modular Architectural Kit Catalog | Victoria Harbour Night Skyline & Procedural Reflections |
| --- | --- |
| ![Lungmen Modular Kit Catalog](assets/07-g2-lungmen-kit-catalog.jpg) | ![Victoria Harbour Night Skyline](assets/08-g2-night-harbour-skyline.jpg) |

| Socio-Spatial Stratification (WFC Slums → 56m Steam Trench → CBD) | Centered Core CBD, LGD Twin Towers & Ring Canal | 5th-Ring Quarantine Gate & 32m Highway (OFL LED Sign) |
| --- | --- | --- |
| ![Slums to CBD](assets/09-g2-slums-trench-to-cbd.jpg) | ![Uptown LGD CBD](assets/10-g2-uptown-lgd-cbd.jpg) | ![Quarantine Gate](assets/11-g2-quarantine-gate-highway.jpg) |

To hold **`66.4 FPS`** at `2560×1415` across a 13.19M-triangle metropolis, the offline **L5 LOD Baker** builds per-zone merged hull proxies (`3,306` hulls / `39.7K` tris), `153` occlusion-culling boxes, and an 8-azimuth day/night panoramic impostor that renders the entire distant city in **1 Draw Call**.

![G2-E L5 3-Tier LOD & Impostor Comparison — LOD0 Full vs. LOD1 Merged Proxy vs. LOD2 1-Draw-Call Impostor](assets/12-g2-l5-lod-impostor.jpg)

---

### 3. Parametric Mobile Chassis & Full-City Departure Choreography (G3-A / G3-B)

Every mobile plate rests on a parametric heavy tracked chassis generated from **15 Blender 5.3 hard-surface kits** (`15/15` GLB round-trip QA pass) featuring twin-track bogies, retractable hydraulic anchoring jacks (`90` jacks across Lungmen's 9 mobile plates), 28m load-bearing pillar halls, scrolling grouser treads, persistent track imprint decals, and volumetric dust plumes.

![G3-A Blender 5.3 Mobile Chassis Kits — Cycles Studio QA Sheet (15/15 Interchange PASS)](assets/13-g3a-chassis-cycles-qa.jpg)

| Mobile Plate Chassis Anchored on Terrace Apron (Godot 4.8) | Cruise Mode — Retracted Jacks, Track Decals & Desert Dust Wakes |
| --- | --- |
| ![Chassis Anchored](assets/14-g3a-chassis-anchored-hero.jpg) | ![Chassis Desert Travel](assets/15-g3a-chassis-desert-cruise.jpg) |

An offline choreography compiler (`lungmen_departure.yaml` + `.r16` terrain/riverbank clearance sampling) drives a reversible **6-phase departure sequence** captured at `4K@60`: docked alert → rail-lock release & bridge retraction → staggered hydraulic jack lift with venting steam → waterfront chasm & 9-plate contraction → ESE convoy cruise leaving **57 persistent track trails** across the valley floor.

![G3-B Lungmen Full-City Departure Sequence — 20s 4K60 Decoded Storyboard](assets/16-g3b-departure-storyboard.jpg)

![G3-B Full 9-Plate Lungmen Convoy Cruising ESE Beyond the Fixed Riverside Dock](assets/17-g3b-convoy-cruise-valley.jpg)

---

### 4. Cross-Civilization Grammar Proof — Chernobog vs. Lungmen (G3-C)

To verify that the PCG architecture generalizes across distinct factions without code forks, **Chernobog (切尔诺伯格)** was generated on the exact same pipeline purely by swapping YAML blueprints, architectural grammars (`ursus_chernobog.yaml`), and parametric chassis configs (`armored_catamaran` 40° glacis hull) alongside **41 original procedural Blender 5.3 GLB assets** and **23 procedural PBR/stencil maps** (`10` mobile plates, `80` bogies, `100` hydraulic jacks, `1,131` buildings, `638 MB` VRAM).

![G3-C Cross-Faction Comparison — Yan/Lungmen Hybrid Harbour City vs. Ursus/Chernobog Armored Catamaran Core](assets/18-g3c-lungmen-vs-chernobog.jpg)

| Detached 2-Plate Chernobog Core City (Isometric) | Full 10-Plate Overcast Skyline (Panelka, Core Blade & Ferris Wheel) |
| --- | --- |
| ![Chernobog Core Isometric](assets/19-g3c-chernobog-core-isometric.jpg) | ![Chernobog Overcast Skyline](assets/20-g3c-chernobog-skyline.jpg) |

---

### 5. Declarative 3D Cinematic Director & 5-Minute 4K Narrative Pilot (G4)

Human-authored story scripts (`YAML`) are compiled offline into `schemaVersion: 1` timelines that resolve named 3D landmarks, validate `.r16` terrain camera clearance, synchronize time-of-day and city departure animations, and render 3D-projected tactical callouts with Open Font License typography. The system powered both a `30s 4K@60` director benchmark (G4-A) and a complete **5-Act / 20-Beat 5-minute `4K@30` narrative pilot** (`9,000` frames, *Chernobog Approaching Lungmen*).

![G4-A Declarative 3D Director — 6-Beat 30s 4K60 Camera Choreography](assets/21-g4a-director-beats-3x2.jpg)

| G4-C Narrative Pilot · Act I Valley Overture (3D-Projected Callout & HUD) | G4-C Narrative Pilot · Act V Epilogue Panorama |
| --- | --- |
| ![Pilot Act I Overture](assets/22-g4c-pilot-act1-overture.jpg) | ![Pilot Act V Finale](assets/23-g4c-pilot-act5-finale.jpg) |

---

### 6. Earlier Foundations — Web 3D Core Circle MVP & Pre-Production Concepts

Before transitioning into the Godot 4.8 high-density visual pipeline, the strategic ruleset was validated in a runnable **Web 3D Core Circle MVP** (`React 19 + TypeScript + Three.js` with `Vitest` & `Playwright` verification) featuring a 500-hex (`20×25`) 4-faction loop and a ~0.35 s transition between the **miniature 3D diorama** and the **PRTS holographic tactical view**.

![Phase 3 Web 3D Core Circle MVP — Miniature 3D Diorama vs. PRTS Holographic Tactical Table](assets/24-web-mvp-diorama-vs-prts.jpg)

> *Pre-production visual direction studies below are AI-assisted chassis mood/scale references used solely for early art direction — not in-engine renders.*

| Docking Scale Study *(Pre-Vis Ref)* | Tracked City Diorama *(Pre-Vis Ref)* | Structural Cutaway *(Pre-Vis Ref)* |
| --- | --- | --- |
| ![Concept Hero Docking](assets/25-concept-hero-docking.jpg) | ![Concept Tracked Diorama](assets/26-concept-tracked-diorama.jpg) | ![Concept Cutaway](assets/27-concept-cutaway.jpg) |

---

## Technical Architecture (ADR-004)

All terrain synthesis, city layout, architectural grammar evaluation, LOD baking, chassis assembly, departure choreography, and narrative script compilation execute **offline and deterministically** (verified by `seed=1097` regression snapshots & SHA-256 manifests). Runtime engines remain strictly decoupled from generation logic.

```mermaid
flowchart TD
    Inputs["Declarative Specs & Real Data<br/>Copernicus 30m DEM · Blueprints / Grammars / Director YAML"]
    TerrainPCG["Offline Terrain PCG (Python + Taichi CUDA)<br/>4096² .r16 heightfield · erosion · D8 rivers · A* highways · 8-layer biomes · scatter"]
    CityPCG["Offline City & Chassis PCG (Python + Blender 5.3 Headless)<br/>tensor roads · OBB parcels · WFC · modular GLB kits · L5 LOD / Impostor"]
    NarrativePCG["Offline Choreography & Director Compiler<br/>reversible departure timelines · .r16 camera clearance · schemaVersion JSON"]
    Artifacts["Versioned Artifact Layer (SHA-256 Manifests)<br/>.r16 · mipmapped .dds · .glb · .bin · schemaVersion: 1 JSON"]
    Godot["Godot 4.8 Forward+ Runtime<br/>GPU Clipmap · MultiMesh L5 LOD · Dynamic Chassis · 4K Movie Maker · gdUnit4"]
    Web["Web 3D Core Circle MVP<br/>React 19 · TypeScript · Three.js · Dual Diorama/PRTS · Vitest / Playwright"]

    Inputs --> TerrainPCG --> Artifacts
    Inputs --> CityPCG --> Artifacts
    Inputs --> NarrativePCG --> Artifacts
    Artifacts --> Godot
    Inputs -. "Shared Rules Schema" .-> Web
```

---

## Attribution & Public Compliance

- **Non-Commercial Fan-Inspired Showcase**: Original engineering, procedural urban design, and 3D assets inspired by the *Terra* mobile-city setting; undocumented structural specifications (plate counts, propulsion bogies, chassis dimensions, departure choreography) are original derivative designs.
- **Zero Third-Party Character Redistribution**: No official character portraits, Spine models, or ripped game CGs are included in this public repository.
- **Geospatial Data**: Elevation reference derived from Copernicus DEM GLO-30 — *© DLR e.V. 2010–2014 and © Airbus Defence and Space GmbH 2014–2018, provided under COPERNICUS by the EU and ESA*.
- **Open Assets & Toolchain**: Powered by **Godot Engine 4.8** (MIT), **GdUnit4** (MIT), **Blender 5.3** (GPL-3.0-or-later), **Poly Haven** CC0 1.0 PBR textures/HDRIs/props, and **SIL OFL 1.1** open fonts (`Noto Sans CJK Regular`, `Inter Variable`).

---

## Feedback & Inquiries

For portfolio/interview walkthroughs, spatial PCG discussions, or technical breakdowns, feel free to open an Issue or reach out via my [GitHub profile](https://github.com/chovy7519).
