---
id: photo-raw-editing-workflow
title: Non-destructive RAW editing and colour balance
kind: learn
stage: core
baseHours: 10
prerequisites:
  - photo-understanding-light
lastReviewed: "2026-12-16"
summary: Develop RAW exposures cleanly in Darktable, RawTherapee, or Lightroom with honest white balance, tone curves, and subtle colour grading.
whyItMatters: Good editing brings a RAW file back to what the scene actually felt like—while heavy over-processing ruins skin tones and skies instantly.
whatToLearn:
  - RAW vs JPEG dynamic range and non-destructive sidecar edits
  - Exposure, white balance, highlight/shadow recovery, and black/white point setting
  - Tone curve S-curve contrast and HSL skin-tone protection
  - Consistent colour grading across a multi-photo set and export sizing (sRGB)
howToLearn:
  - mode: read
    guidance: Study Darktable (free open-source) or Lightroom RAW tone-curve and white-balance workflows.
  - mode: drill
    guidance: Edit 10 RAW photos from one afternoon walk so their skin tones, whites, and shadows match cohesively as one set.
proofOfSkill: Deliver 5 before/after RAW-to-sRGB exports showing recovered highlights, natural skin tones, level horizons, and consistent colour across the set.
commonMistakes:
  - Pushing clarity, dehaze, and saturation sliders to +60, creating crunchy halos around trees and orange skin
  - Editing on a 100%-brightness night-shift screen so exported photos print way too dark
resources:
  - title: darktable Official User Manual (Free Open-Source RAW Editor)
    url: https://docs.darktable.org/usermanual/stable/en/
    type: read
    free: true
    checkedOn: "2026-12"
  - title: Cambridge in Colour — Digital Photo Editing & Tone Curves
    url: https://www.cambridgeincolour.com/tutorials/photoshop-curves.htm
    type: read
    free: true
    checkedOn: "2026-12"
---

Think of a **RAW** file like an undeveloped negative—it captures far more highlight and shadow detail than a camera-baked JPEG, giving you clean room to correct white balance and contrast without banding.

Follow a calm, fixed editing order in **darktable** (free and open-source) or Lightroom: (1) straighten horizons and crop distracting edges; (2) balance overall **exposure** and **white balance**; (3) pull down bright **highlights** and lift deep **shadows** gently; (4) set crisp black and white points via a subtle tone curve; and (5) dial back oversaturated neon colours rather than cranking vibrancy up.

Always step away for 15 minutes and view exports on your phone before publishing—oversaturated edits look obvious the moment you return with fresh eyes.

```text
Edit order: Straighten/Crop -> White Balance & Exposure -> Highlights/Shadows -> Gentle S-curve -> Export sRGB
```

### Recap
- Shoot RAW whenever lighting is tricky so white balance and highlight recovery stay clean.
- Work in a consistent order (crop -> white balance -> tone -> subtle colour) and keep clarity/saturation restrained.
- Export web images in `sRGB` colour space and check them on a phone screen before sharing.
