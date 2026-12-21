---
id: flutter-firebase-backend
title: Firebase backend
kind: learn
stage: core
baseHours: 8
prerequisites:
  - flutter-project3-movie-discovery-app
lastReviewed: "2026-12-21"
summary: "Firebase backend: Auth, Firestore, Storage, Cloud Messaging. Firebase gives you auth, a real-time database, file storage and push notifications without running servers. It is the fastest route from prototype to a multi-user app, and widely used in Indian startups and hackathons."
whyItMatters: Firebase gives you auth, a real-time database, file storage and push notifications without running servers. It is the fastest route from prototype to a multi-user app, and widely used in Indian startups and hackathons.
whatToLearn:
  - FlutterFire setup with the `flutterfire configure` CLI
  - "Firebase Auth: email/password, Google sign-in, auth state stream, password reset"
  - "Cloud Firestore: collections, documents, queries, indexes, real-time snapshots, offline persistence, batched writes and transactions"
  - "Security Rules: writing and testing rules so users only read/write their own data"
  - Cloud Storage for images, with upload progress
  - "Firebase Cloud Messaging: permissions, foreground/background handling, topics; Crashlytics and Analytics basics"
howToLearn:
  - mode: read
    guidance: Read "Add Firebase to your Flutter app", then the Firestore data model and Security Rules guides.
  - mode: drill
    guidance: Design a Firestore schema for a chat app on paper, then write security rules and test them in the Emulator Suite before writing any UI.
  - mode: build
    guidance: A login flow with Google sign-in that routes users to onboarding the first time and home afterwards, using an auth state stream with go_router redirects.
proofOfSkill: "Your rules unit tests pass in the emulator: a signed-in user cannot read another user's private documents, and an unauthenticated request is rejected."
commonMistakes:
  - Leaving Firestore in "test mode" rules in a shipped app
  - Modelling Firestore like SQL with lots of joins, causing many reads and high bills
  - Listening to whole collections instead of narrow, paginated queries
resources:
  - title: Add Firebase to your Flutter app
    url: https://firebase.google.com/docs/flutter/setup
    type: read
    free: true
    checkedOn: 2026-12
  - title: Cloud Firestore data model
    url: https://firebase.google.com/docs/firestore/data-model
    type: read
    free: true
    checkedOn: 2026-12
  - title: Get started with Security Rules
    url: https://firebase.google.com/docs/rules/get-started
    type: read
    free: true
    checkedOn: 2026-12
---

Firestore is a document database. You model data around the screens that read it, often duplicating fields so one query fills one screen. Security Rules run on Google's servers and are your real backend authorisation; client checks are only UX.

```dart
// Firestore rules
rules_version = '2';
service cloud.firestore {
  match /databases/{db}/documents {
    match /users/{uid} {
      allow read, write: if request.auth != null && request.auth.uid == uid;
    }
  }
}

// Dart: live query
final msgs = FirebaseFirestore.instance
    .collection('chats').doc(chatId).collection('messages')
    .orderBy('sentAt', descending: true).limit(30).snapshots();
```

Supabase (Postgres + auth + storage + realtime) is a good alternative if you prefer SQL; the Flutter SDK is mature.

Focus on learning the core mental model first instead of memorizing every API option. A small working screen you build yourself and debug on a simulator teaches far more than skimming ten articles in a row.

Pay special attention to the common mistakes listed above—most bugs in production Flutter apps come from state lifecycle timing, unguarded async calls, or skipping edge-case device sizes.

Once the proof task passes cleanly, keep the example in a scratch repository so you can revisit the exact pattern whenever you wire it into a larger project.

### Recap
- Auth state is a Stream; drive routing from it.
- Model Firestore around reads; paginate queries.
- Security Rules are mandatory, test them in the emulator.
