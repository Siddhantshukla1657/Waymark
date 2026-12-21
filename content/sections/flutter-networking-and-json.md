---
id: flutter-networking-and-json
title: Networking and JSON
kind: learn
stage: core
baseHours: 8
prerequisites:
  - flutter-project2-expense-tracker
  - http-and-the-web
lastReviewed: "2026-12-21"
summary: "Networking and JSON: http/dio, serialization, errors, caching. Almost every production app talks to a server. Robust networking means handling slow connections, errors and bad data without crashing or confusing the user."
whyItMatters: Almost every production app talks to a server. Robust networking means handling slow connections, errors and bad data without crashing or confusing the user.
whatToLearn:
  - "REST basics: methods, status codes, headers, query params, pagination"
  - "`http` package, then `dio` with interceptors (auth headers, logging, retries)"
  - "JSON serialization: manual `fromJson`, then `json_serializable` and `freezed` for immutable models"
  - "Error handling: timeouts, no internet, 4xx vs 5xx, mapping to user-friendly messages"
  - Infinite scroll pagination and pull-to-refresh
  - Caching responses and showing stale data while refreshing
howToLearn:
  - mode: read
    guidance: Read the "Fetch data from the internet" cookbook and the JSON serialization guide; then the dio README section on interceptors.
  - mode: drill
    guidance: Call a public API (e.g. JSONPlaceholder) and write the model by hand, then regenerate it with `freezed`; compare the two.
  - mode: build
    guidance: A GitHub user search screen with debounced search, paginated results, error and empty states, and pull-to-refresh.
proofOfSkill: "Turn on airplane mode mid-scroll: the app shows a clear retry state, keeps already-loaded items, and recovers when the network returns."
commonMistakes:
  - Parsing JSON with `dynamic` map lookups scattered across the UI
  - Swallowing errors so the spinner spins forever
  - Putting API keys in source code and committing them
resources:
  - title: Fetch data from the internet
    url: https://docs.flutter.dev/cookbook/networking/fetch-data
    type: read
    free: true
    checkedOn: 2026-12
  - title: JSON and serialization
    url: https://docs.flutter.dev/data-and-backend/serialization/json
    type: read
    free: true
    checkedOn: 2026-12
  - title: dio package
    url: https://pub.dev/packages/dio
    type: read
    free: true
    checkedOn: 2026-12
---

Keep network code out of widgets. A small API client returns typed models or throws typed errors; the UI only ever sees `AsyncValue` states. `freezed` generates `copyWith`, equality and JSON for immutable models.

```dart
@freezed
class Repo with _$Repo {
  const factory Repo({
    required int id,
    required String name,
    @JsonKey(name: 'stargazers_count') required int stars,
    String? description,
  }) = _Repo;
  factory Repo.fromJson(Map<String, dynamic> json) => _$RepoFromJson(json);
}

final dio = Dio(BaseOptions(baseUrl: 'https://api.github.com',
    connectTimeout: const Duration(seconds: 8)))
  ..interceptors.add(LogInterceptor(responseBody: false));
```

Focus on learning the core mental model first instead of memorizing every API option. A small working screen you build yourself and debug on a simulator teaches far more than skimming ten articles in a row.

Pay special attention to the common mistakes listed above—most bugs in production Flutter apps come from state lifecycle timing, unguarded async calls, or skipping edge-case device sizes.

Once the proof task passes cleanly, keep the example in a scratch repository so you can revisit the exact pattern whenever you wire it into a larger project.

### Recap
- Typed models at the boundary, never raw maps in the UI.
- Interceptors handle cross-cutting concerns like auth.
- Design loading, error, empty and offline states up front.
