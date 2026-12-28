# EUV Lithography — Motion Graphics

A vertical Arabic science explainer preview about the role of the CO₂ drive-laser system in generating EUV light for advanced semiconductor lithography.

## Current repository deliverable
- Responsive 9:16 browser-based motion-graphics storyboard
- 1080 × 1920 composition target
- 30 fps production target
- 100-second timeline across seven connected scenes
- Play/pause, previous/next scene controls, and timeline clock
- Arabic RTL explanatory copy with English technical labels
- Original CSS/SVG explanatory graphics; no ASML footage or third-party video embedded
- A visible label identifies the visuals as illustrations, not actual equipment footage

## Open the preview
https://7hh-design.github.io/EUV-Lithography-Motion-Graphics-/

If Pages has not yet been enabled, open Settings → Pages, choose GitHub Actions as the source, then run or wait for the workflow Deploy motion graphics preview.

## Project files
- index.html — interactive timed storyboard preview
- src/project.js — project metadata and seven-scene plan
- docs/SHOTLIST.md — English scene-by-scene production shot list
- docs/SHOTLIST_AR.md — Arabic production shot list and visual rules
- docs/NARRATION_AR.md — Iraqi Arabic narration draft
- docs/SCIENCE_NOTES.md — scientific accuracy guardrails
- docs/PRODUCTION_MASTER_AR.md — full Arabic production master: scene timing, visual direction, audio, export settings, QC checklist, and references

## Scientific guardrails
1. The CO₂ laser is part of the EUV source; it does not directly draw transistor patterns.
2. A pre-pulse reshapes a molten tin droplet; the main pulse creates hot plasma.
3. The tin plasma emits EUV radiation, including the 13.5 nm wavelength used for lithography.
4. EUV is strongly absorbed by air and most materials; the optical path operates in vacuum.
5. Specialized multilayer mirrors guide EUV to the reflective reticle and through projection optics to the wafer.
6. Do not generalize equipment layout or unverified performance specifications across system generations.

## Production status — important

The detailed Arabic production master is now included at `docs/PRODUCTION_MASTER_AR.md`. It defines the intended finished deliverable and the acceptance checklist, but it does not imply that the audio recording or MP4 export has already been completed.
This repository currently contains an interactive storyboard preview, not a rendered MP4 master. It does not include a recorded Iraqi Arabic voice-over, a final sound mix, licensed ASML footage, or a verified 1080×1920 30 fps export. The narration and shot-list documents are production materials, not embedded audio/video. Review and render those stages separately before publication.

## Credits
Concept and direction: Haider Naseer
Laser Engineering & Optoelectronics
