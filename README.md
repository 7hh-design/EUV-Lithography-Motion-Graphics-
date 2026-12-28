# EUV Lithography — Motion Graphics

A vertical, science-first motion-graphics explainer about the role of high-power CO₂ lasers in generating EUV light for advanced semiconductor lithography.

## Project targets
- 9:16 vertical composition (1080 × 1920)
- 30 fps target
- 100-second editorial timeline
- Seven connected scenes
- No voice-over embedded; narration is added in post
- On-screen labels are concise and technically qualified
- Visuals are clearly illustrative; no synthetic shot is presented as real ASML footage

## Scientific guardrails
1. The CO₂ laser does not directly draw transistor patterns. It is part of the EUV source system.
2. A pre-pulse conditions the tin droplet; a main pulse creates hot plasma.
3. The plasma emits EUV radiation; the useful lithography wavelength is 13.5 nm.
4. Special multilayer mirrors collect and guide EUV light through the illumination and projection optics.
5. The patterned mask (reticle) is projected onto a silicon wafer.
6. The source architecture and physical layout vary by system generation; avoid universal claims about equipment placement.

## Preview
Open `index.html` in a modern browser. The preview is self-contained and uses CSS/SVG animation.

## Structure
- `index.html` — interactive vertical storyboard preview
- `src/project.js` — timeline, scene copy and technical metadata
- `docs/SHOTLIST.md` — scene-by-scene production plan
- `docs/SCIENCE_NOTES.md` — factual checks and wording guardrails

## Rendering
This repository currently contains a browser preview, not a rendered MP4. A final MP4 export requires a rendering environment and a separate review pass. Do not describe the preview as final footage.

## Credits
Concept and direction: Haider Naseer  
Laser Engineering & Optoelectronics
