---
id: swiftui-lists-forms-and-controls
title: Lists, forms and controls
kind: learn
stage: foundations
baseHours: 6
prerequisites:
  - swiftui-state-and-data-flow
lastReviewed: "2026-12-21"
summary: "Lists, forms and controls: List, ForEach, Form, pickers, search, swipe actions. Settings, inboxes, contacts and to-do apps are built from `List` and `Form`. They give you native look, accessibility and editing behaviour almost for free."
whyItMatters: Settings, inboxes, contacts and to-do apps are built from `List` and `Form`. They give you native look, accessibility and editing behaviour almost for free.
whatToLearn:
  - "`List` with static and dynamic rows, `Section`, list styles"
  - "`Identifiable` and why stable IDs matter"
  - "Editing: `onDelete`, `onMove`, `swipeActions`, `EditButton`, selection"
  - "`Form` with `TextField`, `SecureField`, `Toggle`, `Picker`, `Stepper`, `DatePicker`, `@FocusState`"
  - "`.searchable`, `.refreshable`, `ContentUnavailableView`"
  - Alerts, confirmation dialogs and sheets
howToLearn:
  - mode: read
    guidance: Read Apple's "Lists" and "Forms" documentation pages and the "Building a list" tutorial section.
  - mode: drill
    guidance: Clone the iOS Settings app's first two levels in one hour using `Form`, `Section` and pickers.
  - mode: build
    guidance: A contacts list with sections by first letter, search, swipe to favourite/delete, and an add-contact form with focus handling.
proofOfSkill: Your list supports VoiceOver actions for swipe actions, search works with Dynamic Type at the largest size, and the form moves focus with the keyboard return key.
commonMistakes:
  - Using `ForEach(0..<items.count)` with indices on changing data
  - Building custom row designs that break native accessibility
  - Validation that only runs when the user taps save
resources:
  - title: Lists
    url: https://developer.apple.com/documentation/swiftui/lists
    type: read
    free: true
    checkedOn: 2026-12
  - title: Form
    url: https://developer.apple.com/documentation/swiftui/form
    type: read
    free: true
    checkedOn: 2026-12
  - title: Adding a search interface
    url: https://developer.apple.com/documentation/swiftui/adding-a-search-interface-to-your-app
    type: read
    free: true
    checkedOn: 2026-12
---

`List` is backed by native collection views, so it is lazy, supports editing and swipe actions, and adapts its look per platform.

```swift
struct ContactsView: View {
  @State private var contacts = Contact.samples
  @State private var query = ""
  var filtered: [Contact] {
    query.isEmpty ? contacts : contacts.filter { $0.name.localizedCaseInsensitiveContains(query) }
  }
  var body: some View {
    List {
      ForEach(filtered) { c in
        Text(c.name)
          .swipeActions { Button("Delete", role: .destructive) { remove(c) } }
      }
    }
    .searchable(text: $query)
    .overlay { if filtered.isEmpty { ContentUnavailableView.search(text: query) } }
  }
  func remove(_ c: Contact) { contacts.removeAll { $0.id == c.id } }
}
```

Focus on learning the core mental model first instead of memorizing every API option. A small working screen you build yourself and debug on a simulator teaches far more than skimming ten articles in a row.

Pay special attention to the common mistakes listed above—most bugs in production SwiftUI apps come from state lifecycle timing, unguarded async calls, or skipping edge-case device sizes.

Once the proof task passes cleanly, keep the example in a scratch repository so you can revisit the exact pattern whenever you wire it into a larger project.

### Recap
- Stable `Identifiable` IDs for dynamic rows.
- List and Form give native behaviour and accessibility.
- Use `ContentUnavailableView` for empty states.
