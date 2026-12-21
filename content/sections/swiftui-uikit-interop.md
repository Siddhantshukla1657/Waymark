---
id: swiftui-uikit-interop
title: UIKit interop
kind: learn
stage: core
baseHours: 8
prerequisites:
  - swiftui-apple-system-frameworks
lastReviewed: "2026-12-21"
summary: "UIKit interop: UIViewRepresentable, UIViewControllerRepresentable, UIHostingController. Some APIs still only exist in UIKit (advanced text views, camera, some third-party SDKs), and many company codebases are mixed. Bridging both ways is an expected skill in iOS jobs."
whyItMatters: Some APIs still only exist in UIKit (advanced text views, camera, some third-party SDKs), and many company codebases are mixed. Bridging both ways is an expected skill in iOS jobs.
whatToLearn:
  - "`UIViewRepresentable`: `makeUIView`, `updateUIView`, sizing"
  - Coordinators for delegates and target-action
  - "`UIViewControllerRepresentable` for controllers like the camera or document scanner"
  - Embedding SwiftUI in UIKit with `UIHostingController`
  - Lifecycle and state sync between the two worlds
  - "Reading basic UIKit code: view controllers, Auto Layout, delegates"
howToLearn:
  - mode: read
    guidance: Read Apple's "Interfacing with UIKit" tutorial and the `UIViewRepresentable` docs.
  - mode: drill
    guidance: "Wrap three UIKit components: `UITextView` with attributed text, `UIActivityIndicatorView`, and `VNDocumentCameraViewController`."
  - mode: build
    guidance: A document scanner screen that uses VisionKit through a representable and shows scanned pages in a SwiftUI grid.
proofOfSkill: Your wrapped text view keeps cursor position and binding in sync while typing, with no update loops.
commonMistakes:
  - Recreating the UIKit view in `updateUIView` instead of updating it
  - Forgetting a coordinator, so delegates never fire
  - Updating bindings synchronously inside update methods, causing loops
resources:
  - title: Interfacing with UIKit
    url: https://developer.apple.com/tutorials/swiftui/interfacing-with-uikit
    type: drill
    free: true
    checkedOn: 2026-12
  - title: UIViewRepresentable
    url: https://developer.apple.com/documentation/swiftui/uiviewrepresentable
    type: read
    free: true
    checkedOn: 2026-12
  - title: UIHostingController
    url: https://developer.apple.com/documentation/swiftui/uihostingcontroller
    type: read
    free: true
    checkedOn: 2026-12
---

A representable is a SwiftUI view that owns a UIKit view. SwiftUI calls `make` once and `update` whenever inputs change. A `Coordinator` object acts as the UIKit delegate and pushes changes back into SwiftUI bindings.

```swift
struct ScannerView: UIViewControllerRepresentable {
  @Binding var pages: [UIImage]
  @Environment(\.dismiss) private var dismiss

  func makeUIViewController(context: Context) -> VNDocumentCameraViewController {
    let vc = VNDocumentCameraViewController(); vc.delegate = context.coordinator; return vc
  }
  func updateUIViewController(_ vc: VNDocumentCameraViewController, context: Context) {}
  func makeCoordinator() -> Coordinator { Coordinator(self) }

  final class Coordinator: NSObject, VNDocumentCameraViewControllerDelegate {
    let parent: ScannerView
    init(_ p: ScannerView) { parent = p }
    func documentCameraViewController(_ c: VNDocumentCameraViewController,
                                      didFinishWith scan: VNDocumentCameraScan) {
      parent.pages = (0..<scan.pageCount).map(scan.imageOfPage(at:))
      parent.dismiss()
    }
  }
}
```

Focus on learning the core mental model first instead of memorizing every API option. A small working screen you build yourself and debug on a simulator teaches far more than skimming ten articles in a row.

Pay special attention to the common mistakes listed above—most bugs in production SwiftUI apps come from state lifecycle timing, unguarded async calls, or skipping edge-case device sizes.

Once the proof task passes cleanly, keep the example in a scratch repository so you can revisit the exact pattern whenever you wire it into a larger project.

### Recap
- Make once, update many times.
- Coordinators bridge delegates back to SwiftUI.
- `UIHostingController` goes the other way.
