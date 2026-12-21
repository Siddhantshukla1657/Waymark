---
id: swiftui-apple-system-frameworks
title: Apple system frameworks
kind: learn
stage: core
baseHours: 8
prerequisites:
  - swiftui-project3-weather-dashboard
lastReviewed: "2026-12-21"
summary: "Apple system frameworks: Location, MapKit, Photos, notifications, widgets, App Intents, Live Activities. Deep platform integration is SwiftUI's biggest advantage. Widgets, Siri/Shortcuts, Live Activities and maps make apps feel native and keep them on the user's Home Screen."
whyItMatters: Deep platform integration is SwiftUI's biggest advantage. Widgets, Siri/Shortcuts, Live Activities and maps make apps feel native and keep them on the user's Home Screen.
whatToLearn:
  - "Privacy: usage descriptions in Info.plist, asking at the right time, privacy manifests"
  - CoreLocation (`CLLocationUpdate.liveUpdates()`) and MapKit for SwiftUI (`Map`, markers, annotations)
  - "`PhotosPicker`, camera via UIKit bridge, `ShareLink`"
  - "UserNotifications: local and push notifications, categories and actions"
  - "WidgetKit: timeline providers, App Groups to share data, interactive widgets"
  - App Intents for Shortcuts/Siri/Spotlight; ActivityKit Live Activities and Dynamic Island
howToLearn:
  - mode: read
    guidance: Read Apple's WidgetKit "Creating a widget extension", App Intents overview and "Meet MapKit for SwiftUI" docs.
  - mode: drill
    guidance: "One feature per day for a week: map with markers, photo picker, local notification, widget, App Intent, Live Activity."
  - mode: build
    guidance: A widget extension for Project 2 that shows today's habit progress and has an interactive button to check off a habit via App Intents.
proofOfSkill: Your widget updates when data changes in the app (shared via App Group), and "Hey Siri, log my water habit" or the Shortcuts app triggers your App Intent.
commonMistakes:
  - Requesting location "Always" without real need (rejection risk)
  - Expecting widgets to refresh like live views; they follow a timeline budget
  - Forgetting App Groups so the widget cannot read app data
resources:
  - title: WidgetKit
    url: https://developer.apple.com/documentation/widgetkit
    type: read
    free: true
    checkedOn: 2026-12
  - title: App Intents
    url: https://developer.apple.com/documentation/appintents
    type: read
    free: true
    checkedOn: 2026-12
  - title: MapKit for SwiftUI
    url: https://developer.apple.com/documentation/mapkit/mapkit-for-swiftui
    type: read
    free: true
    checkedOn: 2026-12
---

Widgets are not mini apps. They are SwiftUI views rendered from a timeline of entries that the system snapshots. Interactivity in widgets goes through App Intents, which the system runs without opening your app.

```swift
struct CheckHabitIntent: AppIntent {
  static let title: LocalizedStringResource = "Check off habit"
  @Parameter(title: "Habit") var habitID: String
  init() {}
  init(habitID: String) { self.habitID = habitID }
  func perform() async throws -> some IntentResult {
    try await HabitStore.shared.complete(id: habitID)
    return .result()
  }
}

// inside the widget view
Button(intent: CheckHabitIntent(habitID: habit.id)) {
  Label(habit.name, systemImage: habit.done ? "checkmark.circle.fill" : "circle")
}
```

Focus on learning the core mental model first instead of memorizing every API option. A small working screen you build yourself and debug on a simulator teaches far more than skimming ten articles in a row.

Pay special attention to the common mistakes listed above—most bugs in production SwiftUI apps come from state lifecycle timing, unguarded async calls, or skipping edge-case device sizes.

Once the proof task passes cleanly, keep the example in a scratch repository so you can revisit the exact pattern whenever you wire it into a larger project.

### Recap
- Ask for permissions in context with clear reasons.
- Widgets = timelines + App Groups + App Intents.
- App Intents power Siri, Shortcuts, Spotlight and widgets.
