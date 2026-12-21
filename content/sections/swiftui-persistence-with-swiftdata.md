---
id: swiftui-persistence-with-swiftdata
title: Persistence with SwiftData
kind: learn
stage: core
baseHours: 8
prerequisites:
  - swiftui-navigation
lastReviewed: "2026-12-21"
summary: "Persistence with SwiftData: @Model, ModelContainer, @Query, relationships, migrations. Apps must remember data. SwiftData is Apple's modern Swift-native persistence framework (built on Core Data) and integrates directly with SwiftUI views."
whyItMatters: Apps must remember data. SwiftData is Apple's modern Swift-native persistence framework (built on Core Data) and integrates directly with SwiftUI views.
whatToLearn:
  - "`@AppStorage` and `UserDefaults` for small preferences"
  - "`@Model` classes, attributes (`.unique`), relationships and delete rules"
  - "`.modelContainer`, `ModelContext`, insert/delete/save, undo"
  - "`@Query` with `#Predicate`, sort descriptors and dynamic filters"
  - Schema versioning and `SchemaMigrationPlan`
  - In-memory containers for previews and tests; CloudKit sync basics; when Core Data or GRDB is a better fit
howToLearn:
  - mode: read
    guidance: Read Apple's SwiftData documentation and "Preserving your app's model data across launches".
  - mode: drill
    guidance: Build a model with a one-to-many relationship (Trip → Expenses), insert sample data in a preview container, and write three queries with predicates.
  - mode: build
    guidance: A notes app where notes have tags (many-to-many), a filter by tag, sort options, and an in-memory preview container.
proofOfSkill: Ship a v2 schema that renames a property using a migration plan, and show that v1 data loads correctly after the upgrade.
commonMistakes:
  - Storing images as large blobs without `.externalStorage`
  - Building predicates the compiler cannot translate, crashing at runtime
  - No preview container, so previews crash or touch real data
resources:
  - title: SwiftData
    url: https://developer.apple.com/documentation/swiftdata
    type: read
    free: true
    checkedOn: 2026-12
  - title: Preserving model data across launches
    url: https://developer.apple.com/documentation/swiftdata/preserving-your-apps-model-data-across-launches
    type: read
    free: true
    checkedOn: 2026-12
  - title: AppStorage
    url: https://developer.apple.com/documentation/swiftui/appstorage
    type: read
    free: true
    checkedOn: 2026-12
---

`@Model` turns a class into a persisted, observable model. `@Query` in a view fetches and keeps results in sync automatically: insert a note anywhere and every list showing notes updates.

```swift
@Model final class Note {
  var title: String
  var body: String
  var created: Date = Date.now
  @Relationship(deleteRule: .nullify, inverse: \Tag.notes) var tags: [Tag] = []
  init(title: String, body: String) { self.title = title; self.body = body }
}

struct NotesList: View {
  @Query(sort: \Note.created, order: .reverse) private var notes: [Note]
  @Environment(\.modelContext) private var context
  var body: some View {
    List(notes) { Text($0.title) }
      .toolbar { Button("Add") { context.insert(Note(title: "New", body: "")) } }
  }
}
// App: WindowGroup { NotesList() }.modelContainer(for: [Note.self, Tag.self])
```

Focus on learning the core mental model first instead of memorizing every API option. A small working screen you build yourself and debug on a simulator teaches far more than skimming ten articles in a row.

Pay special attention to the common mistakes listed above—most bugs in production SwiftUI apps come from state lifecycle timing, unguarded async calls, or skipping edge-case device sizes.

Once the proof task passes cleanly, keep the example in a scratch repository so you can revisit the exact pattern whenever you wire it into a larger project.

### Recap
- `@AppStorage` for prefs, SwiftData for records.
- `@Query` keeps views in sync.
- Version schemas and plan migrations.
