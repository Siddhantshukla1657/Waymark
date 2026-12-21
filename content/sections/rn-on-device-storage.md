---
id: rn-on-device-storage
title: On-device storage
kind: learn
stage: core
baseHours: 8
prerequisites:
  - state-architecture-and-caching
lastReviewed: "2026-12-21"
summary: "On-device storage: AsyncStorage, MMKV, SQLite, SecureStore. Offline support, fast startup and remembering user preferences all depend on local storage. Using the wrong store leads to slow apps or leaked tokens."
whyItMatters: Offline support, fast startup and remembering user preferences all depend on local storage. Using the wrong store leads to slow apps or leaked tokens.
whatToLearn:
  - AsyncStorage for simple async key-value data
  - MMKV for very fast synchronous key-value storage (needs a dev build)
  - "`expo-sqlite` for relational data; Drizzle ORM for typed queries and migrations"
  - "`expo-secure-store` for tokens (Keychain/Keystore)"
  - "`expo-file-system` for files and downloads"
  - Migrations and versioning stored data
howToLearn:
  - mode: read
    guidance: Read the Expo SQLite and SecureStore docs and the Drizzle "Expo SQLite" guide.
  - mode: drill
    guidance: Store the same 1,000 notes in AsyncStorage (as JSON) and SQLite; measure read time for a filtered query.
  - mode: build
    guidance: A journal with entries and tags in SQLite via Drizzle, reactive queries driving the list, and a PIN stored in SecureStore.
proofOfSkill: Ship a migration adding a `mood` column; existing entries survive and the app works offline end to end.
commonMistakes:
  - Storing JWTs in AsyncStorage
  - One giant JSON blob for all data
  - No migration strategy, so updates crash or wipe data
resources:
  - title: Expo SQLite
    url: https://docs.expo.dev/versions/latest/sdk/sqlite/
    type: read
    free: true
    checkedOn: 2026-12
  - title: Expo SecureStore
    url: https://docs.expo.dev/versions/latest/sdk/securestore/
    type: read
    free: true
    checkedOn: 2026-12
  - title: Drizzle ORM with Expo SQLite
    url: https://orm.drizzle.team/docs/get-started/expo-new
    type: read
    free: true
    checkedOn: 2026-12
---

Pick storage by data type: preferences in key-value storage, records in SQLite, secrets in SecureStore, binary content on the file system.

```tsx
export const entries = sqliteTable('entries', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  title: text('title').notNull(),
  body: text('body').notNull(),
  createdAt: integer('created_at', { mode: 'timestamp' }).notNull(),
});

const db = drizzle(openDatabaseSync('journal.db'));
const { data } = useLiveQuery(db.select().from(entries).orderBy(desc(entries.createdAt)));

await SecureStore.setItemAsync('pin', hashedPin);
```

Focus on learning the core mental model first instead of memorizing every API option. A small working screen you build yourself and debug on a simulator teaches far more than skimming ten articles in a row.

Pay special attention to the common mistakes listed above—most bugs in production React Native apps come from state lifecycle timing, unguarded async calls, or skipping edge-case device sizes.

Once the proof task passes cleanly, keep the example in a scratch repository so you can revisit the exact pattern whenever you wire it into a larger project.

### Recap
- Key-value for prefs, SQLite for records, SecureStore for secrets.
- Typed ORM + migrations keep data safe across updates.
- Live queries keep UI in sync.
