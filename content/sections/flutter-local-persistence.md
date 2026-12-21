---
id: flutter-local-persistence
title: Local persistence
kind: learn
stage: core
baseHours: 8
prerequisites:
  - flutter-state-management
lastReviewed: "2026-12-21"
summary: "Local persistence: shared_preferences, SQLite with drift, files, secure storage. Users expect their data to survive an app restart and to work offline. Choosing the right storage for each kind of data avoids slow apps and data loss."
whyItMatters: Users expect their data to survive an app restart and to work offline. Choosing the right storage for each kind of data avoids slow apps and data loss.
whatToLearn:
  - Key-value settings with `shared_preferences`
  - "Relational data with SQLite: `sqflite` for raw SQL and `drift` for type-safe queries, migrations and reactive streams"
  - Files with `path_provider` (documents, cache, temp directories)
  - Secrets and tokens with `flutter_secure_storage` (Keychain / Keystore)
  - Schema migrations and versioning
  - "Choosing storage: settings vs structured records vs blobs vs secrets"
howToLearn:
  - mode: read
    guidance: Read the Flutter persistence cookbook pages, then the drift "Getting started" guide.
  - mode: drill
    guidance: 'Write the same notes table three ways: JSON file, sqflite with raw SQL, drift. Time how long each takes to add a "tags" column.'
  - mode: build
    guidance: A notes app with categories stored in drift, a search query, and a settings screen (sort order, theme) stored in shared_preferences.
proofOfSkill: Add a new column in a v2 schema, ship a migration, and show that notes from v1 survive the upgrade on a device.
commonMistakes:
  - Storing auth tokens in `shared_preferences` in plain text
  - Storing large lists as one JSON string in preferences
  - Shipping a schema change without a migration, wiping user data
resources:
  - title: Persistence cookbook
    url: https://docs.flutter.dev/cookbook/persistence
    type: read
    free: true
    checkedOn: 2026-12
  - title: drift documentation
    url: https://drift.simonbinder.eu
    type: read
    free: true
    checkedOn: 2026-12
  - title: flutter_secure_storage
    url: https://pub.dev/packages/flutter_secure_storage
    type: read
    free: true
    checkedOn: 2026-12
---

drift generates Dart code from table definitions, so queries are checked at compile time. Its `watch()` queries return Streams that emit whenever the table changes, which plugs straight into Riverpod's `StreamProvider` for live UI.

```dart
class Notes extends Table {
  IntColumn get id => integer().autoIncrement()();
  TextColumn get title => text().withLength(min: 1, max: 120)();
  TextColumn get body => text()();
  DateTimeColumn get createdAt => dateTime().withDefault(currentDateAndTime)();
}

@DriftDatabase(tables: [Notes])
class AppDb extends _$AppDb {
  AppDb(super.e);
  @override int get schemaVersion => 1;
  Stream<List<Note>> watchAll() =>
      (select(notes)..orderBy([(n) => OrderingTerm.desc(n.createdAt)])).watch();
}
```

Run code generation with `dart run build_runner watch` while you develop.

Focus on learning the core mental model first instead of memorizing every API option. A small working screen you build yourself and debug on a simulator teaches far more than skimming ten articles in a row.

Pay special attention to the common mistakes listed above—most bugs in production Flutter apps come from state lifecycle timing, unguarded async calls, or skipping edge-case device sizes.

Once the proof task passes cleanly, keep the example in a scratch repository so you can revisit the exact pattern whenever you wire it into a larger project.

### Recap
- Preferences for small settings, SQLite/drift for records, secure storage for secrets.
- Reactive queries keep UI in sync automatically.
- Every schema change needs a migration.
