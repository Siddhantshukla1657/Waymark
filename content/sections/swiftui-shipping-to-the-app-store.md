---
id: swiftui-shipping-to-the-app-store
title: Shipping to the App Store
kind: learn
stage: depth
baseHours: 8
prerequisites:
  - swiftui-accessibility-localisation-and-design-hig
lastReviewed: "2026-12-21"
summary: "Shipping to the App Store: Signing, TestFlight, App Store Connect, StoreKit, Xcode Cloud. Shipping is the final, often hardest step. A live App Store or TestFlight app is the strongest proof you can put on a CV."
whyItMatters: Shipping is the final, often hardest step. A live App Store or TestFlight app is the strongest proof you can put on a CV.
whatToLearn:
  - Apple Developer Program (paid, yearly), certificates, identifiers, provisioning profiles, automatic signing
  - Archiving and uploading with Xcode Organizer; build numbers vs version
  - TestFlight internal and external testing, beta review
  - "App Store Connect: metadata, screenshots, privacy nutrition labels, privacy manifest, age rating"
  - App Review Guidelines and common rejection reasons
  - StoreKit 2 in-app purchases and subscriptions; Xcode Cloud or GitHub Actions + fastlane for CI/CD; crash reports in Organizer
howToLearn:
  - mode: read
    guidance: Read the App Review Guidelines in full once, and the "Distributing your app for beta testing and releases" guide.
  - mode: drill
    guidance: Archive and upload a build to TestFlight, invite two friends, and collect one crash or feedback report.
  - mode: build
    guidance: Add a StoreKit 2 "Pro" unlock to Project 2, tested locally with a StoreKit configuration file and in the sandbox.
proofOfSkill: One of your apps is live on the App Store or in public TestFlight, with a privacy label that matches what the app actually collects.
commonMistakes:
  - Leaving placeholder content or broken links in a submitted build (Guideline 2.1 rejection)
  - Requiring sign-in for features that do not need an account, with no demo account for reviewers
  - Mismatched privacy labels and actual data collection
resources:
  - title: App Review Guidelines
    url: https://developer.apple.com/app-store/review/guidelines/
    type: read
    free: true
    checkedOn: 2026-12
  - title: Distributing your app for beta testing and releases
    url: https://developer.apple.com/documentation/xcode/distributing-your-app-for-beta-testing-and-releases
    type: read
    free: true
    checkedOn: 2026-12
  - title: StoreKit
    url: https://developer.apple.com/documentation/storekit
    type: read
    free: true
    checkedOn: 2026-12
---

Distribution needs a paid Apple Developer Program membership. Free provisioning is enough for running on your own device while learning, so you only need to pay when you are ready for TestFlight or the App Store.

```swift
// StoreKit 2: buy and verify
let products = try await Product.products(for: ["com.shubh.habits.pro"])
guard let pro = products.first else { return }
let result = try await pro.purchase()
if case .success(let verification) = result,
   case .verified(let transaction) = verification {
  unlockPro()
  await transaction.finish()
}
// Listen for renewals/refunds at app start
for await update in Transaction.updates { /* verify and apply */ }
```

Focus on learning the core mental model first instead of memorizing every API option. A small working screen you build yourself and debug on a simulator teaches far more than skimming ten articles in a row.

Pay special attention to the common mistakes listed above—most bugs in production SwiftUI apps come from state lifecycle timing, unguarded async calls, or skipping edge-case device sizes.

Once the proof task passes cleanly, keep the example in a scratch repository so you can revisit the exact pattern whenever you wire it into a larger project.

### Recap
- Paid membership only when you distribute.
- TestFlight before release, always.
- Know the review guidelines before you build features.
