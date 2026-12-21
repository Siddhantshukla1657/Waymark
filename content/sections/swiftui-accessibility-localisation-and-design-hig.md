---
id: swiftui-accessibility-localisation-and-design-hig
title: Accessibility, localisation and design (HIG)
kind: learn
stage: depth
baseHours: 8
prerequisites:
  - swiftui-performance-and-instruments
lastReviewed: "2026-12-21"
summary: "Accessibility, localisation and design (HIG): VoiceOver, Dynamic Type, String Catalogs, Liquid Glass. Apple features accessible, well-designed, localised apps, and reviewers check against the Human Interface Guidelines. These are also habits that senior iOS engineers are judged on."
whyItMatters: Apple features accessible, well-designed, localised apps, and reviewers check against the Human Interface Guidelines. These are also habits that senior iOS engineers are judged on.
whatToLearn:
  - "VoiceOver: `accessibilityLabel`, `accessibilityValue`, `accessibilityHint`, combining elements, custom actions, rotors"
  - Dynamic Type, `@ScaledMetric`, layouts that reflow at accessibility sizes
  - Colour contrast, Reduce Motion, Reduce Transparency, Bold Text
  - Localisation with String Catalogs, pluralisation, formatting dates/numbers/currency with `FormatStyle`, right-to-left
  - "Human Interface Guidelines: navigation patterns, typography, SF Symbols, app icons"
  - "The iOS 26 Liquid Glass design: system controls adopt it automatically; `.glassEffect()` for custom elements"
howToLearn:
  - mode: read
    guidance: Read the HIG sections on Accessibility, Layout and Materials, and Apple's "Localizing and varying text with a string catalog".
  - mode: drill
    guidance: Audit Project 3 with Accessibility Inspector and VoiceOver; fix every issue it reports.
  - mode: build
    guidance: Localise Project 2 into Hindi with plurals ("1 day streak" / "5 day streak") and test with a right-to-left pseudo-language.
proofOfSkill: A full VoiceOver walkthrough of your main flow works with the screen curtain on (three-finger triple tap), and the app is fully usable at the largest accessibility text size.
commonMistakes:
  - Images and icon buttons with no label
  - Concatenating translated strings instead of using format strings
  - Custom controls that ignore system accessibility settings
resources:
  - title: Human Interface Guidelines
    url: https://developer.apple.com/design/human-interface-guidelines
    type: read
    free: true
    checkedOn: 2026-12
  - title: Accessibility (SwiftUI)
    url: https://developer.apple.com/documentation/swiftui/accessibility-fundamentals
    type: read
    free: true
    checkedOn: 2026-12
  - title: Localizing with a string catalog
    url: https://developer.apple.com/documentation/xcode/localizing-and-varying-text-with-a-string-catalog
    type: read
    free: true
    checkedOn: 2026-12
---

SwiftUI views come with sensible accessibility by default; your job is to fill in meaning for custom visuals and group related elements so VoiceOver reads them as one item.

```swift
HStack {
  Image(systemName: "flame.fill").foregroundStyle(.orange)
  Text("\(streak) day streak")   // pluralised via String Catalog
}
.accessibilityElement(children: .combine)
.accessibilityValue(streak == 0 ? "No streak yet" : "Keep going")

@ScaledMetric(relativeTo: .body) private var iconSize = 24.0

Text(price, format: .currency(code: "INR"))
Text(date, format: .dateTime.day().month(.wide))
```

Focus on learning the core mental model first instead of memorizing every API option. A small working screen you build yourself and debug on a simulator teaches far more than skimming ten articles in a row.

Pay special attention to the common mistakes listed above—most bugs in production SwiftUI apps come from state lifecycle timing, unguarded async calls, or skipping edge-case device sizes.

Once the proof task passes cleanly, keep the example in a scratch repository so you can revisit the exact pattern whenever you wire it into a larger project.

### Recap
- Label everything visual; combine related elements.
- String Catalogs + FormatStyle for localisation.
- Follow the HIG; adopt system materials.
