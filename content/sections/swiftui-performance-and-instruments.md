---
id: swiftui-performance-and-instruments
title: Performance and Instruments
kind: learn
stage: depth
baseHours: 8
prerequisites:
  - swiftui-testing
lastReviewed: "2026-12-21"
summary: "Performance and Instruments: View identity, body cost, lazy loading, memory, launch time. SwiftUI is fast by default but easy to make slow with heavy bodies, unstable identity or huge images. Instruments shows exactly where time and memory go."
whyItMatters: SwiftUI is fast by default but easy to make slow with heavy bodies, unstable identity or huge images. Instruments shows exactly where time and memory go.
whatToLearn:
  - View identity (structural vs explicit with `.id`) and why unstable identity resets state and kills performance
  - Keeping `body` cheap; moving work to models and `.task`
  - "`Self._printChanges()` to see why a view updated"
  - "Instruments: SwiftUI template, Time Profiler, Allocations, Leaks, Hangs"
  - Image downsampling; lazy containers; `Equatable` views
  - App launch time and binary size
howToLearn:
  - mode: read
    guidance: Watch WWDC sessions "Demystify SwiftUI" and "Demystify SwiftUI performance", then read Apple's "Improving app responsiveness".
  - mode: drill
    guidance: Profile Project 3 with the SwiftUI instrument; list the five views with the most body updates and reduce them.
  - mode: build
    guidance: A 10,000-row list with images and filters that stays smooth on an older iPhone, with a short write-up of what you changed and why.
proofOfSkill: No hangs over 250ms in the Hangs instrument during a 2-minute session, and no leaks reported.
commonMistakes:
  - Formatting dates or sorting arrays inside `body`
  - Using `.id(UUID())`, which recreates the view every update
  - Loading full-resolution photos into thumbnails
resources:
  - title: Demystify SwiftUI performance (WWDC23)
    url: https://developer.apple.com/videos/play/wwdc2023/10160/
    type: watch
    free: true
    checkedOn: 2026-12
  - title: Improving app responsiveness
    url: https://developer.apple.com/documentation/xcode/improving-app-responsiveness
    type: read
    free: true
    checkedOn: 2026-12
  - title: Instruments help
    url: https://developer.apple.com/documentation/xcode/instruments
    type: read
    free: true
    checkedOn: 2026-12
---

SwiftUI decides whether to update a view by comparing its inputs. If a view reads a value that changes often, its body runs often. Smaller views that read only what they need limit the blast radius of each change.

```swift
struct RowView: View {
  let item: Item
  var body: some View {
    let _ = Self._printChanges()   // debug only: logs why body re-ran
    HStack { Text(item.title); Spacer(); Text(item.formattedDate) } // precomputed
  }
}
// Downsample once, off the main actor
func thumbnail(from url: URL, maxPixel: CGFloat) -> CGImage? {
  guard let src = CGImageSourceCreateWithURL(url as CFURL, nil) else { return nil }
  let opts = [kCGImageSourceCreateThumbnailFromImageAlways: true,
              kCGImageSourceThumbnailMaxPixelSize: maxPixel] as CFDictionary
  return CGImageSourceCreateThumbnailAtIndex(src, 0, opts)
}
```

Focus on learning the core mental model first instead of memorizing every API option. A small working screen you build yourself and debug on a simulator teaches far more than skimming ten articles in a row.

Pay special attention to the common mistakes listed above—most bugs in production SwiftUI apps come from state lifecycle timing, unguarded async calls, or skipping edge-case device sizes.

Once the proof task passes cleanly, keep the example in a scratch repository so you can revisit the exact pattern whenever you wire it into a larger project.

### Recap
- Stable identity, cheap bodies.
- Measure with Instruments, not guesses.
- Downsample images to display size.
