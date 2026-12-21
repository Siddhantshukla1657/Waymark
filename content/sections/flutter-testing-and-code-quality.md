---
id: flutter-testing-and-code-quality
title: Testing and code quality
kind: learn
stage: depth
baseHours: 8
prerequisites:
  - flutter-firebase-backend
  - testing-fundamentals
lastReviewed: "2026-12-21"
summary: "Testing and code quality: Unit, widget, integration, golden tests, lints. Tests let you refactor and add features without fear, and they are one of the clearest signals of seniority in a portfolio or interview."
whyItMatters: Tests let you refactor and add features without fear, and they are one of the clearest signals of seniority in a portfolio or interview.
whatToLearn:
  - Unit tests with `package:test` for models, repositories and notifiers
  - Mocking with `mocktail`; faking providers with overrides
  - "Widget tests: `pumpWidget`, finders, `tester.tap`, `pumpAndSettle`"
  - Integration tests with `integration_test` on a real device
  - Golden (screenshot) tests for UI regressions
  - Stricter lints (`flutter_lints` or `very_good_analysis`) and coverage reports
howToLearn:
  - mode: read
    guidance: Read the Flutter testing overview and the three cookbook sections (unit, widget, integration).
  - mode: drill
    guidance: "Write 10 widget tests for Project 2: empty state, add flow, validation errors, delete with undo."
  - mode: build
    guidance: "A CI-ready test suite for Project 3: repository tests with fake API, view model tests, two golden tests and one integration test of search → detail."
proofOfSkill: "`flutter test --coverage` reports at least 70% on your data and view-model layers, and a deliberately broken repository makes a test fail with a clear message."
commonMistakes:
  - Testing implementation details (private methods) instead of behaviour
  - Only writing tests at the end, when code is hard to test
  - Flaky tests from real network calls or `DateTime.now()`
resources:
  - title: Testing Flutter apps
    url: https://docs.flutter.dev/testing/overview
    type: read
    free: true
    checkedOn: 2026-12
  - title: Widget testing cookbook
    url: https://docs.flutter.dev/cookbook/testing/widget/introduction
    type: read
    free: true
    checkedOn: 2026-12
  - title: mocktail package
    url: https://pub.dev/packages/mocktail
    type: read
    free: true
    checkedOn: 2026-12
---

The testing pyramid: many fast unit tests, a solid layer of widget tests (which run without a device and are very fast in Flutter), and a few integration tests for critical flows.

```dart
testWidgets('shows error when amount is empty', (tester) async {
  await tester.pumpWidget(const ProviderScope(child: MaterialApp(home: AddExpenseScreen())));
  await tester.tap(find.text('Save'));
  await tester.pump();
  expect(find.text('Enter an amount'), findsOneWidget);
});
```

Focus on learning the core mental model first instead of memorizing every API option. A small working screen you build yourself and debug on a simulator teaches far more than skimming ten articles in a row.

Pay special attention to the common mistakes listed above—most bugs in production Flutter apps come from state lifecycle timing, unguarded async calls, or skipping edge-case device sizes.

Once the proof task passes cleanly, keep the example in a scratch repository so you can revisit the exact pattern whenever you wire it into a larger project.

### Recap
- Most tests should be unit and widget tests.
- Inject fakes through providers or constructors.
- Run tests in CI on every push.
