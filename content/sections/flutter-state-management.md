---
id: flutter-state-management
title: State management
kind: learn
stage: core
baseHours: 8
prerequisites:
  - flutter-navigation-and-routing
lastReviewed: "2026-12-21"
summary: "State management: setState → InheritedWidget → Provider → Riverpod (and Bloc). As soon as two screens share data (a cart, the logged-in user, settings), passing values through constructors breaks down. Every Flutter job interview asks about state management."
whyItMatters: As soon as two screens share data (a cart, the logged-in user, settings), passing values through constructors breaks down. Every Flutter job interview asks about state management.
whatToLearn:
  - Ephemeral vs app state, and where each belongs
  - "`InheritedWidget` and `ChangeNotifier` + `ListenableBuilder` to understand the mechanism"
  - "Provider basics: `ChangeNotifierProvider`, `context.watch`/`read`"
  - "Riverpod: `Provider`, `NotifierProvider`, `AsyncNotifierProvider`, `ref.watch` vs `ref.read`, `family`, `autoDispose`"
  - Rendering async state with `AsyncValue.when` (loading/data/error)
  - Overview of Bloc/Cubit (events → states) so you can read codebases that use it
howToLearn:
  - mode: read
    guidance: Read Flutter's "State management" intro and simple app state guide, then the Riverpod "Getting started" and "Essentials" pages.
  - mode: drill
    guidance: Build the same counter + todo list with `setState`, Provider and Riverpod. Compare how much code each needs and how testable each is.
  - mode: build
    guidance: A shopping cart shared across product list, product detail and a cart badge in the app bar, using a Riverpod `Notifier`.
proofOfSkill: Write a unit test for your cart notifier using a `ProviderContainer` with no widgets involved, and explain the difference between `ref.watch` and `ref.read`.
commonMistakes:
  - Putting every `TextField` value and animation flag into global state
  - Calling `ref.read` in `build` so the UI never updates
  - Learning four libraries shallowly instead of one deeply
resources:
  - title: State management intro
    url: https://docs.flutter.dev/data-and-backend/state-mgmt/intro
    type: read
    free: true
    checkedOn: 2026-12
  - title: Riverpod documentation
    url: https://riverpod.dev
    type: read
    free: true
    checkedOn: 2026-12
  - title: Bloc library
    url: https://bloclibrary.dev
    type: read
    free: true
    checkedOn: 2026-12
---

State management is about two questions: where does a piece of state live, and how do widgets get notified when it changes? Riverpod answers with providers declared outside the widget tree, which makes them easy to override in tests and safe from `BuildContext` issues.

```dart
class Cart extends Notifier<List<Product>> {
  @override
  List<Product> build() => [];
  void add(Product p) => state = [...state, p];
  void remove(String id) => state = state.where((p) => p.id != id).toList();
}
final cartProvider = NotifierProvider<Cart, List<Product>>(Cart.new);
final cartTotal = Provider((ref) =>
    ref.watch(cartProvider).fold<double>(0, (t, p) => t + p.price));

// widget
class CartBadge extends ConsumerWidget {
  const CartBadge({super.key});
  @override
  Widget build(BuildContext context, WidgetRef ref) =>
      Badge(label: Text('${ref.watch(cartProvider).length}'),
            child: const Icon(Icons.shopping_cart));
}
```

Note the state is replaced with a new list, never mutated in place. Immutability is what lets Riverpod (and Bloc) detect changes.

Focus on learning the core mental model first instead of memorizing every API option. A small working screen you build yourself and debug on a simulator teaches far more than skimming ten articles in a row.

Pay special attention to the common mistakes listed above—most bugs in production Flutter apps come from state lifecycle timing, unguarded async calls, or skipping edge-case device sizes.

Once the proof task passes cleanly, keep the example in a scratch repository so you can revisit the exact pattern whenever you wire it into a larger project.

### Recap
- Keep ephemeral state local; lift shared state into providers.
- `watch` in build, `read` in callbacks.
- Replace state immutably so listeners are notified.
