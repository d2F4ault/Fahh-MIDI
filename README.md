<div align="center">

# Fahh MIDI — Concert-Grand 112-Key Piano Visualization & Frame-Exact Rendering Engine

**The Official Open-Source Software Engine Behind the [Fahh MIDI YouTube Channel](https://www.youtube.com/channel/UCYlPp_fCuTcI9FQvBgiryqw)**

[![Official YouTube Channel](https://img.shields.io/badge/Official%20Channel-Subscribe%20to%20Fahh%20MIDI-FF0000?style=for-the-badge&logo=youtube&logoColor=white)](https://www.youtube.com/channel/UCYlPp_fCuTcI9FQvBgiryqw?sub_confirmation=1)
[![Engine](https://img.shields.io/badge/Engine-12%2C037%20LOC%20Custom%20TypeScript-d4a24c?style=for-the-badge&logo=typescript&logoColor=white)](#system-architecture--pipeline)
[![Keyboard Range](https://img.shields.io/badge/Range-25%E2%80%93112%20Keys%20(A%E2%88%921%E2%80%93C9)-b68d40?style=for-the-badge)](#1-physically-based-25112-key-acoustics-optics--sprite-synthesis)
[![WebCodecs MP4](https://img.shields.io/badge/Export-4K%20H.264%20%2F%20WebCodecs-59c4a8?style=for-the-badge)](#4-zero-drift-video-sync-c%C2%B9-outro-physics--webcodecs-exporter)
[![License: MIT](https://img.shields.io/badge/Code%20License-MIT-blue?style=for-the-badge)](./LICENSE)
[![Terms of Use](https://img.shields.io/badge/Channel%20Archive-All%20Rights%20Reserved-critical?style=for-the-badge)](./TERMS_OF_USE.md)

*Bespoke physics-inspired keyboard rendering, computational music theory analysis, customizable micro-particle strike optics, and deterministic sub-frame 4K video synchronization — built from scratch for classical piano study.*

[**Subscribe to Fahh MIDI on YouTube →**](https://www.youtube.com/channel/UCYlPp_fCuTcI9FQvBgiryqw?sub_confirmation=1) · [**4K Showcase**](#visual-showcase-4k) · [**What's New**](#highlights--recent-engine-upgrades) · [**Architecture**](#system-architecture--pipeline) · [**Controls**](#keyboard-shortcuts--stage-controls) · [**Licensing**](#creator-authorship-licensing--monetization-statement)

</div>

---

## About the Official Channel (`Fahh MIDI`)

**[Fahh MIDI](https://www.youtube.com/channel/UCYlPp_fCuTcI9FQvBgiryqw)** is dedicated to building an authoritative, educational, high-craftsmanship visual archive of the classical piano repertoire — presenting masterworks by Bach, Beethoven, Mozart, Chopin, Debussy, Liszt, Rachmaninoff, and beyond with frame-exact synchronization, physical key kinematics, dynamic harmonic analysis, and clean concert-stage presentation.

> **This repository is the official custom rendering engine engineered and owned by the Fahh MIDI YouTube channel.**  
> Every falling note beam, acoustic key shadow, damper rail reflection, micro-ember strike particle, local modulation readout, and analog film grade seen on our channel is computed by **12,037 lines of original TypeScript, HTML5 2D Canvas math, computational musicology, and WebCodecs video pipelines** authored specifically for this project — with **zero third-party MIDI visualizer wrappers or generic video templates**.

<p align="center">
  <a href="https://www.youtube.com/channel/UCYlPp_fCuTcI9FQvBgiryqw">
    <img src="./assets/screenshots/01-moonlight-presto-climax-4k.png" alt="4K Fahh MIDI render of Beethoven Moonlight Sonata Op. 27 No. 2, III. Presto agitato climax on a 112-key concert grand" width="100%" />
  </a>
  <br />
  <sub><b>Pure 4K Concert Stage View (3840×2160 · Beethoven — <i>Moonlight Sonata</i>, Op. 27 No. 2, III. <i>Presto agitato</i>, m. 115 · G♯ minor):</b> Full 112-key extended concert grand (<code>C0–C9</code>), endless ivory keys, refined true-gold measure lines, ultra-fine asymmetric ember strike particles, velocity-coupled inner key glow, and live harmonic HUD. Extended outer-octave voicings are harmonically derived from Beethoven's chord tones to showcase the full 112-key range.</sub>
</p>

---

## Visual Showcase (4K)

All showcase frames below are captured at native **4K UHD (`3840×2160`)** directly from the built `dist/index.html` engine performing **Beethoven — Sonata No. 14 in C♯ minor, Op. 27 No. 2 (*Moonlight*), III. *Presto agitato***.

<table>
  <tr>
    <td width="50%">
      <img src="./assets/screenshots/03-moonlight-presto-coda-4k.png" alt="4K C# minor coda of Beethoven Moonlight Sonata III. Presto agitato with cascading arpeggios and glowing embers" width="100%" />
      <p align="center"><sub><b>Explosive Coda in C♯ minor (4K · m. 208–209):</b> Rapid treble cascades across the upper register with balanced sub-bass resonance, fine true-gold barlines, engraved brass rail plate, and warm rising strike embers.</sub></p>
    </td>
    <td width="50%">
      <img src="./assets/screenshots/02-player-hud-view-4k.png" alt="4K minimalist auto-hiding player bar and top-right studio pill over Moonlight Sonata coda" width="100%" />
      <p align="center"><sub><b>Minimalist Auto-Hiding Player &amp; Controls (4K):</b> Compact note-density waveform scrubber, floating <code>Open / Studio / Fullscreen</code> console, and subtle channel pill — fades away automatically during playback.</sub></p>
    </td>
  </tr>
  <tr>
    <td width="50%">
      <img src="./assets/screenshots/04-studio-settings-4k.png" alt="4K Studio Settings drawer displaying theme presets, audio selector, and live configuration controls" width="100%" />
      <p align="center"><sub><b>Schema-Driven Studio Suite (4K · Press <code>H</code>):</b> Instant theme presets, Salamander/FluidR3 soundfont picker, selectable <code>25–112</code> key range, 4 strike particle styles with intensity sliders, and JSON import/export.</sub></p>
    </td>
    <td width="50%">
      <img src="./assets/screenshots/05-sync-proof-inspector-4k.png" alt="4K Sync Proof Inspector showing deterministic sync law, 1,223 tempo zones, and 7,049 Moonlight Sonata note events" width="100%" />
      <p align="center"><sub><b>Interactive Sync Proof Inspector (4K):</b> Verifies <code>t_video = t_midi + 2.000000s</code> across all <b>1,223 tempo zones</b> and <b>7,049 note events</b> with clickable exact frame addresses (<code>f#120 → f#24741</code>).</sub></p>
    </td>
  </tr>
</table>

---

## Highlights & Recent Engine Upgrades

- **Selectable Extended Keyboard Range (`25–112` Keys):** Switch seamlessly between `112` (`A−1–C9`, default concert-grand stage with +1 octave on each side), `97` (`C0–C8` Imperial), `88` (`A0–C8` standard), `76`, `61`, `49`, `37`, and `25` keys with proportional white- and black-key scaling.
- **4 Customizable Micro-Particle Strike Styles:** Replace chunky bubbles with ultra-fine, non-symmetrical, glow-blended strike optics — **`embers`** (default), **`mist`**, **`glint`**, and **`wisps`** — tuned directly inside Settings with spread and per-style intensity sliders.
- **Refined Concert-Stage Craftsmanship:**
  - **Endless white keys** extending cleanly to the bottom frame edge (`frontBoardHeight = 0`)
  - **Proportional black keys** tuned `−2 px` shorter (`blackHeightRatio = 0.652`) for balanced silhouette
  - **Clean unobstructed falling beams** (`noteLabelMode = "none"` default, fingering & pitch labels still one click away)
  - **Clean octave markers** (`C0–C9` labels with outer `A−1`/`A0` clutter removed)
  - **Flush gold rail hairline** and **thinner, richer glowing true-gold guide & measure lines**
- **Faster 4K Offline Rendering (Zero Quality Loss):**
  - Offscreen static keyboard, damper rail, cheek block, and vignette caching
  - Dirty-mask partial key redrawing (only pressed, glowing, or previewed keys re-composite per frame)
  - `renderOverride` automation hook enabling FFmpeg post-LUT offloading during headless 4K renders

---

## Creator Authorship, Licensing & Monetization Statement

> [!IMPORTANT]
> **Notice for YouTube Reviewers, Rights Holders, and Third-Party Creators**
>
> 1. **Sole Original Authorship:** The **Fahh MIDI Visualizer** codebase in this repository was designed, written, and maintained by the creator of the **[Fahh MIDI YouTube Channel](https://www.youtube.com/channel/UCYlPp_fCuTcI9FQvBgiryqw)** (`© 2026 Fahh MIDI`).
> 2. **Genuine High-Effort Original Production:** Videos on the official **Fahh MIDI** YouTube channel are not low-effort screen captures or automated third-party templates — they are original educational and artistic productions powered by custom-built rendering physics, musicological key/tempo modeling, bespoke typography, and curated audio-visual mastering documented across this repository.
> 3. **Source Code vs. Official Channel Productions (Clear Legal Separation):**
>    - **Source Code (`MIT License`):** The visualizer source code is openly published under the [MIT License](./LICENSE) for transparency, technical review, education, and community use. Third-party users may build personal or commercial videos with the software provided they use their own independent branding.
>    - **Published Channel Videos, Masters & Identity (`All Rights Reserved`):** The MIT License applies **strictly to the software code**. All videos, custom thumbnails, audio-visual masters, and editorial presentations published on the official **Fahh MIDI** YouTube channel remain the **exclusive copyrighted property of Fahh MIDI** ([TERMS_OF_USE.md](./TERMS_OF_USE.md) · [NOTICE](./NOTICE)). No third party may clone, re-upload, or impersonate the official channel.

---

## System Architecture & Pipeline

Unlike conventional browser visualizers that draw flat rectangles on a DOM timer, **Fahh MIDI** is architected as a **pure, stateless, frame-deterministic audiovisual simulation engine**. Every pixel at any video timestamp $t$ is an invariant mathematical function $\mathcal{F}(\text{Song}, t, \text{RenderSettings})$, guaranteeing that live browser playback, interactive frame-stepping, and multi-pass WebCodecs/headless 4K MP4 exports produce bit-consistent output with **zero accumulated drift**.

```mermaid
flowchart LR
    A["Standard MIDI Input<br/>Format 0 / 1 Binary Stream"] --> B["SMF Parser &amp; Indexer<br/>(src/engine/midi.ts)"]
    B --> C["Musicological Analysis Suite"]
    subgraph C["Computational Musicology &amp; DSP"]
        C1["Hand Splitter &amp;<br/>Sustain CC64 Solver"]
        C2["DP Biomechanical<br/>Fingering Graph"]
        C3["Temperley + Krumhansl<br/>O(1) Local Key Model"]
        C4["100 Hz Onset Envelope<br/>Tempo &amp; Beat Recovery"]
    end
    C --> D["Deterministic Sync Clock<br/>t_video = t_midi + offset<br/>&amp; C1 Outro Kinematics"]
    D --> E["Physically-Based 2D Engine<br/>(renderer / keyboard / keypress)"]
    D --> F["WebAudio Scheduler<br/>(Salamander / FluidR3_GM)"]
    E --> G["Live 60+ fps Stage<br/>&amp; Auto-Hiding HUD"]
    E --> H["4K H.264 / WebCodecs Muxer<br/>+ .mp4.sync.json Proof"]
```

---

## Engine Subsystems

### 1. Physically-Based `25–112`-Key Acoustics, Optics & Sprite Synthesis
**Modules:** [`src/engine/keyboard.ts`](src/engine/keyboard.ts) (`1,406 LOC`) · [`src/engine/keypress.ts`](src/engine/keypress.ts) (`203 LOC`)

- **Analytic Stateless Key Depression (`keyDepressAt`):** Rather than running fragile stateful spring integrators that drift depending on frame rate, each key's physical travel $d \in [-0.03, 1.06]$ is solved analytically in closed form for any timestamp $t$:
  - **Velocity-Scaled Attack & Felt Compression:** Scales hold depth from $pp$ (`~0.72` travel) to $ff$ (`1.0` full travel) with logarithmic attack times (`110 ms` soft down to `18 ms` fortissimo), damped keybed felt bottom-out compression (`~70 ms` sinusoidal decay), cubic ease-in-out spring return overshoot, and seamless re-strike catch from intermediate return heights.
  - **Deterministic Key-to-Key Micro-Variation:** Uses an integer bit-mixing hash (`ihash`) so individual keys exhibit subtle mechanical tolerances with zero `Math.random()` nondeterminism across machines or passes.
- **Separate Optical Emission Envelope (`keyLightAt`):** Models key illumination independently from mechanical motion — computing a sharp strike-ignition flash synchronized to waterfall impact, velocity-coupled sustained luminance, and exponential filament afterglow cooling curves long after key release.
- **Cached Physical Light Transport (`drawKeysPhysical`):** Computes specular highlights, neighbor-key wall exposure, front-nose shading, black-key multi-layer cast shadows, subsurface translucent ivory glow, procedural RGBA dithered sprites, wooden cheek blocks, and the engraved **`FAHH · MIDI`** brass maker's plate. Static unpressed keys and rail layers cache offscreen so each frame redraws only active/dirty keys.

---

### 2. Multi-Pass Deterministic 2D Canvas Pipeline & Film Grading
**Module:** [`src/engine/renderer.ts`](src/engine/renderer.ts) (`2,451 LOC`)

Each invocation of `drawFrame(ctx, song, t, settings, opts)` executes a deterministic layered compositing pipeline:

1. **Off-Screen Procedural Timber & Vignette Caching:** Pre-renders resolution-aware walnut/ebony grain textures and radial vignette overlays once per geometry so animated frames composite in $\mathcal{O}(1)$ blit time.
2. **Spatial Window Queries (`firstVisibleIndex`):** Uses binary search over a precomputed monotonic `prefixMaxEnd` `Float64Array` in [`midi.ts`](src/engine/midi.ts) to isolate only active and damper-held notes in $\mathcal{O}(\log N)$ time, sustaining smooth playback even on dense orchestral reductions.
3. **Rapid-Repeat Visual Release & Damper Tails:** Automatically trims `visEnd` gaps (`35 ms` separation threshold) on rapid note repetitions so repeated chords read cleanly instead of merging into indistinct pillars, while optionally rendering sustain pedal resonance washes (`showSustainPedal`).
4. **Micro-Particle Strike Optics:** Renders seeded, asymmetric glow-blended strike particles (`embers`, `mist`, `glint`, `wisps`) scaled proportionally to note velocity, stage width, and customizable spread/intensity settings.
5. **Score Placard HUD (`drawHud`) & Typography:** Displays piece title, composer/subtitle, instantaneous beat BPM, current measure & beat (`m. 115 · b. 1/4`), live modulating key signature, and sustain indicator (`PED`) in concert serif typography.
6. **Analog Cinema Post-Processing (`applyFilmLook` & `pixelGrade`):** Optional film finishing chain — optical glow bloom, lens softness diffusion, warm red-orange highlight halation bleed, amber-highlight/teal-shadow split toning, lifted vintage blacks, LUT-accelerated contrast/brightness/sepia/saturation grading, and deterministic 24 fps cadence grain (with `renderOverride` offloading supported for headless FFmpeg pipelines).

---

### 3. Computational Musicology & Performance DSP Suite
**Modules:** [`src/engine/midi.ts`](src/engine/midi.ts) (`760 LOC`) · [`src/engine/harmony.ts`](src/engine/harmony.ts) (`250 LOC`) · [`src/engine/tempo.ts`](src/engine/tempo.ts) (`369 LOC`) · [`src/engine/metadata.ts`](src/engine/metadata.ts) (`161 LOC`)

- **Dynamic-Programming Fingering Graph Solver (`assignFingers`):** Groups chord strikes within `40 ms` windows, filters anatomically feasible hand spans per chord cardinality, and runs shortest-path dynamic programming across the piece — penalizing thumb/fifth-finger black-key placement, thumb-under/finger-over crossings (`Math.sign(d) !== Math.sign(df)`), excessive lateral stretch relative to note velocity, and repeated same-finger transitions on disjoint pitches.
- **Dual-Profile Global & Local Key Analyzer (`buildKeyModel`):** Correlates duration-and-velocity weighted pitch-class histograms against blended **Temperley (CBMS)** (`60%`) and **Krumhansl-Schmuckler** (`40%`) tonal profiles plus cadential tonic weighting (`15%`), backed by **`1s` `Float32Array` prefix sums for $\mathcal{O}(1)$ local window queries** and canonical piano circle-of-fifths enharmonic spelling (e.g., selecting $E\flat$ minor over $D\sharp$ minor and $D\flat$ major over $C\sharp$ major).
- **100 Hz Performance Tempo & Beat Recovery (`estimatePerformanceTempoAndBeats`):** Detects live unquantized recordings carrying dummy `120 BPM 4/4` MIDI headers via sub-grid entropy scoring (`computeGridShare < 0.45`), builds a **`100 Hz` onset strength envelope** using `42 ms` chord macro-clustering, bass accent prioritization (`midi < 54`), ornament attenuation, and Gaussian spread to reconstruct realistic rubato tempo curves and measure barlines.

---

### 4. Zero-Drift Video Sync, `C¹` Outro Physics & WebCodecs Exporter
**Modules:** [`src/engine/sync.ts`](src/engine/sync.ts) (`90 LOC`) · [`src/engine/outro.ts`](src/engine/outro.ts) (`83 LOC`) · [`src/engine/exporter.ts`](src/engine/exporter.ts) (`171 LOC`)

- **Closed-Form Synchronization Law:**
  ```text
  t_video = t_midi + midiToVideoOffsetSeconds
  frame   = round((t_midi + leadInSeconds) * fps)
  ```
  Guarantees zero cumulative timing skew across hour-long recordings. Exports a companion `.mp4.sync.json` timing manifest detailing exact first-strike/last-release frames, tempo checkpoints, and sample-exact `ffmpeg -itsoffset` FLAC/WAV audio mux commands.
- **$C^1$ Raised-Cosine Outro Kinematics (`computeOutroState`):** Appends a seamless visual tail (`3.0 s` default: `2.0 s` coast + `1.0 s` static hold) governed analytically by velocity curve $v(u) = \frac{1}{2}(1 + \cos(\pi u))$ and its closed-form displacement integral, bringing falling visual elements to rest with **zero jerk** at entry and zero velocity at rest without altering MIDI timestamps.
- **Browser Hardware MP4 Pipeline (`exportMp4`):** Drives HTML5 `VideoEncoder` (WebCodecs H.264 High/Main profiles up to 4K `3840×2400` at `24–120 fps`) paired with [`mp4-muxer`](https://github.com/Vanilagy/mp4-muxer), supporting direct streaming via `FileSystemWritableFileStream` to bypass in-memory RAM limits on long 4K renders.

---

### 5. WebAudio Scheduler, Unified Schema & Stage-First Controls
**Modules:** [`src/engine/audio.ts`](src/engine/audio.ts) (`452 LOC`) · [`src/engine/settings.ts`](src/engine/settings.ts) (`746 LOC`) · [`src/ui/CleanHud.tsx`](src/ui/CleanHud.tsx) (`309 LOC`) · [`src/ui/SettingsPanel.tsx`](src/ui/SettingsPanel.tsx) (`481 LOC`)

- **Lookahead WebAudio Synthesizer:** Streams Salamander Grand Piano V3 or FluidR3_GM instrument banks with polyphony capping (`MAX_VOICES = 110`), pedal-honoring note release envelopes, lookahead scheduling (`180 ms`), and graceful silent fallback when offline.
- **Single-Source Declarative Schema (`settings.ts`):** One centralized typed schema validates defaults, URL overrides, JSON import/export, live UI sliders/color pickers across 17 grouped sections, 7 full-app theme presets, and the programmatic `window.FahhMIDI` inspection surface.
- **Single-File Production Build:** Compiles all TypeScript modules, Tailwind CSS v4 themes, fonts, and bundled assets via `vite-plugin-singlefile` into one self-contained portable `dist/index.html`.

---

## Codebase Inventory & Verification

| Subsystem | Module Paths | Verified LOC | Key Responsibility |
| --- | --- | ---: | --- |
| **Renderer, Particles & Post** | [`src/engine/renderer.ts`](src/engine/renderer.ts) | `2,451` | Multi-pass frame renderer, 4 particle styles, grain/vignette caches, HUD, film grading |
| **Physical Keyboard Optics** | [`src/engine/keyboard.ts`](src/engine/keyboard.ts), [`src/engine/keypress.ts`](src/engine/keypress.ts) | `1,609` | `25–112` key geometry, analytic travel & afterglow, dirty-mask cache, cheeks & brass plate |
| **MIDI, Harmony & Tempo** | [`src/engine/midi.ts`](src/engine/midi.ts), [`tempo.ts`](src/engine/tempo.ts), [`harmony.ts`](src/engine/harmony.ts), [`metadata.ts`](src/engine/metadata.ts) | `1,540` | Binary SMF parser, DP fingering solver, O(1) key tracker, 100 Hz rubato beat recovery |
| **Sync, Outro & MP4 Export** | [`src/engine/sync.ts`](src/engine/sync.ts), [`outro.ts`](src/engine/outro.ts), [`exporter.ts`](src/engine/exporter.ts) | `344` | Exact frame math, $C^1$ outro kinematics, WebCodecs H.264 muxing & sync manifests |
| **Playback, Audio & API** | [`src/engine/player.ts`](src/engine/player.ts), [`audio.ts`](src/engine/audio.ts), [`automation.ts`](src/engine/automation.ts) | `1,300` | Transport loop, WebAudio Salamander/FluidR3 voices, `window.FahhMIDI` & `renderOverride` |
| **Studio UI & Stage HUD** | [`src/App.tsx`](src/App.tsx), [`CleanHud.tsx`](src/ui/CleanHud.tsx), [`chrome.tsx`](src/ui/chrome.tsx), [`SettingsPanel.tsx`](src/ui/SettingsPanel.tsx), [`ExportModal.tsx`](src/ui/ExportModal.tsx), [`panels.tsx`](src/ui/panels.tsx), [`primitives.tsx`](src/ui/primitives.tsx), [`ErrorBoundary.tsx`](src/ui/ErrorBoundary.tsx) | `2,890` | Stage-first HUD, Seek OSD, Settings drawer, Sync Proof Inspector, MP4 exporter modal |
| **Schemas, Tests & Styles** | [`settings.ts`](src/engine/settings.ts), [`types.ts`](src/engine/types.ts), [`*.test.ts`](src/engine/sync.test.ts), [`index.css`](src/index.css), [`theme.ts`](src/engine/theme.ts), [`songs.ts`](src/engine/songs.ts), etc. | `1,903` | Centralized schema, 12 unit tests (`tsx --test`), bundled typography & theme CSS |
| **Total Source Code** | **34 files (`src/`)** | **`12,037`** | Zero external visualizer dependencies |

All core mathematical invariants are verified by unit tests (`npm test` — `12/12` passing across tempo recovery, key estimation, sync inverse precision, outro kinematics, metadata normalization, and schema validation) plus strict TypeScript compilation (`npm run lint`).

---

## Keyboard Shortcuts & Stage Controls

The visualizer launches directly into **Clean Stage View** so the piano stage commands full attention. Controls fade away automatically while playing and return on mouse movement or pause.

| Input | Action | Visual Feedback |
| --- | --- | --- |
| `Space` · `Enter` · `K` · Stage Click | Play / Pause toggle | Center `Playing` / `Paused` OSD pill |
| `←` / `→` | Seek `-5s` / `+5s` | Directional `-5s` / `+5s` OSD indicator |
| `J` / `L` | Seek `-10s` / `+10s` | Directional `-10s` / `+10s` OSD indicator |
| `Shift + ←` / `Shift + →` | Step back / forward `1` exact video frame | Precision frame scrub |
| `F` | Enter / Exit true browser fullscreen | Full-viewport concert presentation |
| `H` | Toggle Clean Stage View ↔ Full Studio Suite | Reveals Header, Settings, Sync Proof & MP4 Export |
| `M` | Mute / Unmute piano audio | Transport & HUD audio indicator |
| `Home` | Return to start of lead-in | Resets transport clock |

---

## Quick Start & Self-Hosting

### Run Locally in Development
```bash
git clone https://github.com/d2F4ault/Fahh-MIDI.git
cd Fahh-MIDI
npm install
npm run dev
```

### Verify & Build Standalone Bundle
```bash
npm run lint     # TypeScript strict typecheck (tsc --noEmit)
npm test         # 12 unit tests (sync math, tempo, harmony, outro, metadata)
npm run build    # Compiles single-file standalone app to dist/index.html
```

Drop any `.mid` / `.midi` file (or exported `fahh-midi-settings.json`) directly onto the stage — all parsing, audio scheduling, rendering, and MP4 encoding happen **100% locally in your browser**.

---

## Commercial Use & Recommended Attribution

You are free to use this software under the **[MIT License](./LICENSE)** to visualize and publish your own original MIDI recordings — **personal, educational, and commercial use (including monetized YouTube channels, tutorials, and courses) is explicitly allowed**, provided you use your own channel branding and do not mirror or impersonate the official **Fahh MIDI** YouTube channel.

If you publish videos rendered with this engine, attribution is strongly recommended:

```text
Piano Visualization Engine: Fahh MIDI (Custom 25–112 Key Open-Source Renderer)
Official YouTube Channel: https://www.youtube.com/channel/UCYlPp_fCuTcI9FQvBgiryqw
```

---

<div align="center">

**Official YouTube Channel:** [https://www.youtube.com/channel/UCYlPp_fCuTcI9FQvBgiryqw](https://www.youtube.com/channel/UCYlPp_fCuTcI9FQvBgiryqw)  
**Engineered & Maintained by Fahh MIDI** · Code licensed under [MIT](./LICENSE) · Channel Productions & Branding All Rights Reserved · See [TERMS_OF_USE.md](./TERMS_OF_USE.md) & [NOTICE](./NOTICE)

Business & Partnerships: fahhmidi@gmail.com

</div>
