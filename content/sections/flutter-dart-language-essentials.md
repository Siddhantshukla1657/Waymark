---
id: flutter-dart-language-essentials
title: Dart language essentials
kind: learn
stage: foundations
baseHours: 6
prerequisites:
  - flutter-environment-tooling-and-the-flutter-cli
lastReviewed: "2026-12-21"
summary: "Dart language essentials: Types, null safety, classes, records, patterns. Flutter is written in Dart and every widget is a Dart class. Weak Dart means you copy code you do not understand; strong Dart makes widgets, state and APIs read naturally."
whyItMatters: Flutter is written in Dart and every widget is a Dart class. Weak Dart means you copy code you do not understand; strong Dart makes widgets, state and APIs read naturally.
whatToLearn:
  - Variables (`var`, `final`, `const`), core types, type inference and string interpolation
  - "Sound null safety: `?`, `!`, `??`, `?.`, `late`, and flow analysis"
  - "Functions: named and optional parameters, `required`, arrow syntax, closures, functions as values"
  - "Collections: `List`, `Set`, `Map`, collection-if/for, spread, `map/where/fold`"
  - "Classes: constructors, named and factory constructors, initializer lists, getters, `extends`, `implements`, mixins, extension methods"
  - "Dart 3 features: records, pattern matching, `switch` expressions, `sealed` classes for exhaustive states"
howToLearn:
  - mode: read
    guidance: Work through the Dart language tour, then the null safety page. Skip nothing in the classes section.
  - mode: drill
    guidance: Solve 10 small problems in DartPad (FizzBuzz, word frequency map, filtering a list of objects) without using `!` once.
  - mode: build
    guidance: "Model a bank account in pure Dart: a `sealed class Transaction` with `Deposit` and `Withdrawal`, a balance computed with `fold`, and a `switch` expression that formats each transaction."
proofOfSkill: Write a `sealed` result type (`Success` / `Failure`) and a function that handles it with an exhaustive `switch`; delete one case and confirm the analyzer flags the missing case.
commonMistakes:
  - Sprinkling `!` to silence the analyzer instead of handling the null case
  - Using `var` everywhere and losing track of types; prefer `final` by default
  - Mutating lists passed into a class instead of copying them, causing surprise UI bugs later
resources:
  - title: Dart language tour
    url: https://dart.dev/language
    type: read
    free: true
    checkedOn: 2026-12
  - title: Understanding null safety
    url: https://dart.dev/null-safety/understanding-null-safety
    type: read
    free: true
    checkedOn: 2026-12
  - title: DartPad (in-browser editor)
    url: https://dartpad.dev
    type: read
    free: true
    checkedOn: 2026-12
---

Dart is statically typed with sound null safety: a variable of type `String` can never hold `null`; only `String?` can. The analyzer forces you to handle nulls before use, which removes a whole class of crashes.

Dart 3 added records (lightweight tuples), patterns and `sealed` classes. Together they make app states like loading / data / error explicit, and the compiler checks you handled every case.

```dart
sealed class Load<T> {}
class Loading<T> extends Load<T> {}
class Data<T> extends Load<T> { Data(this.value); final T value; }
class Failed<T> extends Load<T> { Failed(this.error); final Object error; }

String describe(Load<int> s) => switch (s) {
  Loading() => 'Loading…',
  Data(value: final v) => 'Got $v items',
  Failed(error: final e) => 'Error: $e',
};

(String, int) nameAndAge() => ('Asha', 21); // a record
```

`const` means a compile-time constant and is used heavily in Flutter so identical widgets are created once. `final` means assigned once at runtime.

Focus on learning the core mental model first instead of memorizing every API option. A small working screen you build yourself and debug on a simulator teaches far more than skimming ten articles in a row.

Pay special attention to the common mistakes listed above—most bugs in production Flutter apps come from state lifecycle timing, unguarded async calls, or skipping edge-case device sizes.

### Recap
- Non-nullable by default; `?` opts in to null.
- Prefer `final`, use `const` where values are known at compile time.
- Sealed classes + switch expressions give compiler-checked UI states.
