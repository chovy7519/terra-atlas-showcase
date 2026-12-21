# Terra Atlas — Showcase

> [!NOTE]
> **Public Showcase & Design Overview.** The full source code, worldbook data, and active Godot/Web builds are maintained in a **private repository**. This repository shares original concepts, procedural terrain reviews, and high-level architecture notes. *(Non-commercial fan-inspired prototype / portfolio showcase; no third-party character assets are redistributed here.)*

![Terra Atlas — Mobile City Docking Concept](assets/concept-hero-docking.jpg)

## High Concept

A **3D grand strategy sandbox** combining **deployable / mobile city-building** with **hex-grid territorial strategy**:

- **Mobile Industrial City-States**: Cities operate in dual states — *Deployed* (extending functional modules, territory, and production) and *Cruising* (packing up and migrating along trade corridors when hazards approach).
- **Dynamic Hazard Loop**: Pollution escalation, early-warning catastrophe zones, and high-risk post-disaster crystal clusters force meaningful *relocate vs. endure* trade-offs.
- **Dual-Mode 3D Tactical Table**: Seamless ~0.35s camera & shader transition between an industrial **miniature 3D diorama** and a holographic **PRTS tactical table** with toggleable spatial overlays (corridors, radiation, hazards, range, territory).
- **Compact 48–60 Turn Pacing**: Modern starting era on a **20 × 25 (500-hex)** regional sandbox designed for 30–60 minute sessions.

## Visual Gallery

### 1. Mobile City Concepts (Chassis & Scale Studies)

| Tracked City Diorama | Skyline Silhouette | Structural Cutaway |
| --- | --- | --- |
| ![Tracked Diorama](assets/concept-tracked-diorama.jpg) | ![Skyline](assets/concept-skyline.jpg) | ![Cutaway](assets/concept-cutaway.jpg) |

### 2. Terrain, Hex Overlay & PCG Prototypes

| 500-Hex Tactical Overlay (`20×25`) | Terrain3D Overview |
| --- | --- |
| ![Hex Overlay ON](assets/hex-overlay-on.png) | ![Terrain3D Overview](assets/terrain3d-overview.png) |

| Terrain3D Canyon Study | Clipmap Terrain Overview | PCG Regional Hillshade |
| --- | --- | --- |
| ![Terrain3D Canyon](assets/terrain3d-canyon.png) | ![Clipmap Overview](assets/clipmap-overview.png) | ![PCG Hillshade](assets/pcg-terrain-hillshade.png) |

## Technical Architecture

The simulation rules and JSON/YAML scenario schema are intentionally decoupled from rendering so the **Web 3D MVP** (`React 19 + TypeScript + Three.js`) and the **Godot 4** target share the same deterministic data layer.

```mermaid
flowchart TD
    Data["Scenario Schema (YAML / JSON)<br/>500 hexes · cities · corridors · hazards"]
    PCG["PCG Terrain Pipeline<br/>blueprints · grammars · heightfields / hillshade"]
    Core["Engine-Agnostic Core Rules<br/>hex topology · movement · resource & hazard simulation"]
    Web["Web 3D Core Circle MVP<br/>React 19 · TypeScript · Three.js · Vitest / Playwright"]
    Godot["Godot 4 Target<br/>Terrain3D / Clipmap · shaders · gdUnit4"]

    PCG --> Data
    Data --> Core
    Core --> Web
    Core --> Godot
```

## Status & Milestones

- **Design**: Core Circle MVP GDD, ADRs, and Art Bible complete.
- **Web 3D MVP**: Interactive dual-state camera/overlay sandbox with unit (`Vitest`) and browser (`Playwright`) verification harnesses.
- **PCG & Godot Track**: Heightmap/hillshade generation and `Terrain3D` vs. `Clipmap` terrain evaluation with hex-grid projection overlay.

## Feedback & Inquiries

For portfolio/interview walkthroughs or architecture discussions, feel free to open an Issue or reach out via my [GitHub profile](https://github.com/chovy7519).
