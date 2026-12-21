---
id: flutter-app-architecture-and-dependency-injection
title: App architecture and dependency injection
kind: learn
stage: core
baseHours: 8
prerequisites:
  - flutter-networking-and-json
lastReviewed: "2026-12-21"
summary: "App architecture and dependency injection: Layers, repositories, feature-first structure. Small apps survive any structure; real apps with teams do not. A clear architecture makes features testable, replaceable and easy for others to navigate, and it is what reviewers look for in portfolio code."
whyItMatters: Small apps survive any structure; real apps with teams do not. A clear architecture makes features testable, replaceable and easy for others to navigate, and it is what reviewers look for in portfolio code.
whatToLearn:
  - "Flutter's recommended layering: UI (views + view models), data (repositories + services), optional domain layer"
  - "Repository pattern: one source of truth combining API and local cache"
  - Dependency injection with Riverpod providers (or `get_it`) and overriding them in tests
  - Feature-first folder structure vs layer-first
  - Result/Either types for errors instead of throwing across layers
  - "Environment config: dev/staging/prod with `--dart-define`"
howToLearn:
  - mode: read
    guidance: Read the official "Guide to app architecture" on docs.flutter.dev and its case study.
  - mode: drill
    guidance: Refactor Project 2 so no widget imports drift or dio directly; everything goes through a repository.
  - mode: build
    guidance: "An offline-first repository: read from the database immediately, fetch from the network, write the result to the database, and let the UI stream update."
proofOfSkill: Swap your real API service for a fake one by overriding a single provider, and run the whole app against fake data without touching UI code.
commonMistakes:
  - Copying a heavy "clean architecture" template with 6 layers for a 5-screen app
  - Repositories that just forward calls with no caching or mapping logic
  - Business logic hidden inside widgets
resources:
  - title: Guide to app architecture
    url: https://docs.flutter.dev/app-architecture
    type: read
    free: true
    checkedOn: 2026-12
  - title: Architecture case study
    url: https://docs.flutter.dev/app-architecture/case-study
    type: read
    free: true
    checkedOn: 2026-12
  - title: "Riverpod: testing and overrides"
    url: https://riverpod.dev/docs/how_to/testing
    type: read
    free: true
    checkedOn: 2026-12
---

Data flows one way: services talk to the outside world, repositories turn that into app models and own caching, view models expose UI state, and views render it. Each layer depends only on the one below, which is what makes it testable.

```dart
lib/
  core/            # theme, router, env, shared widgets
  features/
    movies/
      data/        # movie_api.dart, movie_dao.dart, movie_repository.dart
      ui/          # movies_screen.dart, movies_view_model.dart
    favorites/
  main_dev.dart / main_prod.dart

final movieRepoProvider = Provider<MovieRepository>((ref) =>
    MovieRepository(api: ref.watch(movieApiProvider), db: ref.watch(dbProvider)));
```

Focus on learning the core mental model first instead of memorizing every API option. A small working screen you build yourself and debug on a simulator teaches far more than skimming ten articles in a row.

Pay special attention to the common mistakes listed above—most bugs in production Flutter apps come from state lifecycle timing, unguarded async calls, or skipping edge-case device sizes.

Once the proof task passes cleanly, keep the example in a scratch repository so you can revisit the exact pattern whenever you wire it into a larger project.

### Recap
- UI → view model → repository → service.
- Repositories own the single source of truth.
- DI makes fakes and environments trivial.
