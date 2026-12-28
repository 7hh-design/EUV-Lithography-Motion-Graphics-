export const project = {
  title: "The Light Behind the Chips",
  subject: "EUV lithography and the role of laser engineering",
  format: { width: 1080, height: 1920, aspectRatio: "9:16", fps: 30 },
  targetDurationSeconds: 100,
  language: "Iraqi Arabic narration; English technical labels",
  voiceoverEmbedded: false,
  deliverableStatus: "interactive storyboard preview; final MP4 and recorded voice-over not yet delivered",
  productionMaster: "docs/PRODUCTION_MASTER_AR.md",
  scenes: [
    { id: 1, title: "The Microchip", seconds: 12, purpose: "Hook: lithography patterns advanced chips." },
    { id: 2, title: "EUV Lithography", seconds: 13, purpose: "Introduce 13.5 nm extreme ultraviolet light." },
    { id: 3, title: "CO2 Laser System", seconds: 15, purpose: "Seed pulses and multi-stage amplification." },
    { id: 4, title: "Tin Droplets", seconds: 13, purpose: "Droplet stream and pre-pulse conditioning." },
    { id: 5, title: "Plasma Generation", seconds: 15, purpose: "Main pulse creates hot plasma that emits EUV." },
    { id: 6, title: "Optical Path", seconds: 17, purpose: "Multilayer mirrors, reticle, projection optics, wafer." },
    { id: 7, title: "Laser Engineering", seconds: 15, purpose: "Conclude with the role of laser engineering." }
  ],
  visualPolicy: {
    style: "cinematic scientific motion graphics, dark navy, cyan and restrained gold",
    distinguishIllustrationFromFootage: true,
    noFakeAsmlFootage: true,
    noUnverifiedPerformanceClaims: true
  }
};
