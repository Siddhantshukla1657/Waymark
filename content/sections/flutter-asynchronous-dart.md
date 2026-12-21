---
id: flutter-asynchronous-dart
title: Asynchronous Dart
kind: learn
stage: foundations
baseHours: 6
prerequisites:
  - flutter-dart-language-essentials
lastReviewed: "2026-12-21"
summary: "Asynchronous Dart: Future, async/await, Stream, isolates. Network calls, database reads and file access are all asynchronous. If you do not understand the event loop, your UI will freeze, flicker or show stale data."
whyItMatters: Network calls, database reads and file access are all asynchronous. If you do not understand the event loop, your UI will freeze, flicker or show stale data.
whatToLearn:
  - The single-threaded event loop, microtasks vs events
  - "`Future`, `async`/`await`, `then`, `Future.wait`, timeouts"
  - Error handling with `try`/`catch`/`finally` around awaits
  - "`Stream`: single vs broadcast, `listen`, `await for`, `StreamController`, cancelling subscriptions"
  - Isolates and `Isolate.run` / `compute` for CPU-heavy work like parsing big JSON
howToLearn:
  - mode: read
    guidance: Read the Dart async/await tutorial and the Streams article; note how errors travel through a Future.
  - mode: drill
    guidance: "Write five functions that simulate network calls with `Future.delayed`: run them in sequence, in parallel with `Future.wait`, and with a 2-second timeout."
  - mode: build
    guidance: A console stopwatch that emits ticks from a `Stream.periodic`, supports pause/resume via the subscription, and parses a 5 MB JSON string in `Isolate.run`.
proofOfSkill: Explain why `await` inside a `for` loop is slower than `Future.wait` for independent calls, and show the timing difference with a `Stopwatch`.
commonMistakes:
  - Forgetting to `await` a Future so errors are silently lost
  - Never cancelling stream subscriptions, leaking memory when screens close
  - Doing heavy parsing on the main isolate, causing dropped frames
resources:
  - title: "Asynchronous programming: futures, async, await"
    url: https://dart.dev/libraries/async/async-await
    type: read
    free: true
    checkedOn: 2026-12
  - title: "Asynchronous programming: streams"
    url: https://dart.dev/libraries/async/using-streams
    type: read
    free: true
    checkedOn: 2026-12
  - title: Concurrency in Dart (isolates)
    url: https://dart.dev/language/concurrency
    type: read
    free: true
    checkedOn: 2026-12
---

Dart runs your code on one thread with an event loop. `await` does not block that thread; it pauses the function and lets other events (taps, frames) run until the Future completes. This is why a slow network call does not freeze the UI, but a slow *synchronous* loop does.

```dart
Future<List<User>> loadAll() async {
  try {
    final results = await Future.wait([api.users(), api.admins()])
        .timeout(const Duration(seconds: 5));
    return [...results[0], ...results[1]];
  } on TimeoutException {
    return cache.users();
  }
}

final big = await Isolate.run(() => jsonDecode(hugeString));
```

A `Stream` is a sequence of async events over time: Firestore snapshots, location updates, WebSocket messages. In widgets you usually consume them with `StreamBuilder` or a state-management provider.

Focus on learning the core mental model first instead of memorizing every API option. A small working screen you build yourself and debug on a simulator teaches far more than skimming ten articles in a row.

Pay special attention to the common mistakes listed above—most bugs in production Flutter apps come from state lifecycle timing, unguarded async calls, or skipping edge-case device sizes.

### Recap
- Futures are one value later; Streams are many values over time.
- Run independent work in parallel with `Future.wait`.
- Move CPU-heavy work to another isolate.
