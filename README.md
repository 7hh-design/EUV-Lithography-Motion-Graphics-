# EUV Lithography — Motion Graphics

A vertical science explainer about the role of the CO₂ laser system in generating EUV light for advanced semiconductor lithography.

## Current deliverable: timed storyboard preview
- 9:16 composition target
- 1080 × 1920 delivery target
- 30 fps delivery target
- 100-second scene timeline
- Seven connected scenes with play/pause, previous/next and a timeline clock
- CSS/SVG motion graphics; no voice-over or third-party footage embedded

## Open the preview
After enabling GitHub Pages (steps below), the site will be available at:

`https://7hh-design.github.io/EUV-Lithography-Motion-Graphics-/`

## Enable GitHub Pages once
1. Open this repository on GitHub.
2. Open **Settings** → **Pages**.
3. Under **Build and deployment**, choose **GitHub Actions** as the source.
4. Return to **Actions** and wait for **Deploy motion graphics preview** to finish successfully.
5. Open the preview URL above on your iPhone.

Every push that changes `index.html` will redeploy the preview automatically.

## Project files
- `index.html` — timed browser storyboard preview
- `src/project.js` — project metadata and seven-scene plan
- `docs/SHOTLIST.md` — scene-by-scene production shot list
- `docs/SCIENCE_NOTES.md` — scientific accuracy guardrails
- `.github/workflows/pages.yml` — automatic preview deployment

## Scientific guardrails
1. The CO₂ laser does not directly draw transistor patterns; it is part of the EUV source system.
2. A pre-pulse conditions the tin droplet; a main pulse creates hot plasma.
3. The plasma emits EUV radiation; 13.5 nm is the lithography wavelength.
4. Specialized multilayer mirrors collect and guide EUV through the optical system.
5. The patterned mask/reticle is projected onto a silicon wafer.
6. Do not generalize equipment layout across all system generations.

## Important production status
This is a timed motion-graphics storyboard preview, **not a rendered MP4 master**. It does not yet contain verified ASML footage, final Iraqi Arabic voice-over, final sound mix, or an exported 1080×1920 30 fps video. Those stages must be completed and reviewed before publication.

## Credits
Concept and direction: Haider Naseer  
Laser Engineering & Optoelectronics
