---
id: flutter-widgets-and-the-widget-tree
title: Widgets and the widget tree
kind: learn
stage: foundations
baseHours: 6
prerequisites:
  - flutter-asynchronous-dart
lastReviewed: "2026-12-21"
summary: "Widgets and the widget tree: Stateless, Stateful, BuildContext, keys. In Flutter everything on screen is a widget. Knowing how widgets rebuild, where state lives and what `BuildContext` really is decides whether your app stays simple or turns into a tangle."
whyItMatters: In Flutter everything on screen is a widget. Knowing how widgets rebuild, where state lives and what `BuildContext` really is decides whether your app stays simple or turns into a tangle.
whatToLearn:
  - "`StatelessWidget` vs `StatefulWidget` and the `State` lifecycle (`initState`, `didUpdateWidget`, `dispose`)"
  - "`build()` and `setState`: what triggers a rebuild and how far it reaches"
  - "The three trees: widget, element and render object"
  - "`BuildContext` as a location in the tree; `Theme.of(context)`, `MediaQuery.of(context)`"
  - Keys (`ValueKey`, `ObjectKey`, `GlobalKey`) and when list items need them
  - Composing small widgets instead of helper methods
howToLearn:
  - mode: read
    guidance: Read "Introduction to widgets" and the "Flutter architectural overview" section on widgets, elements and render objects.
  - mode: drill
    guidance: Take one 200-line build method and split it into 5 small widgets with `const` constructors; check in DevTools that fewer widgets rebuild.
  - mode: build
    guidance: A like-button card list where each card has its own like state; reorder the list and observe the bug without keys, then fix it with `ValueKey`.
proofOfSkill: Without looking, write a `StatefulWidget` that starts an `AnimationController` or timer in `initState` and correctly disposes it, and explain why calling `setState` after dispose throws.
commonMistakes:
  - Putting all UI in one giant `build` method so a single tap rebuilds the whole screen
  - Calling `setState` in `build`, creating infinite rebuild loops
  - Using a `BuildContext` after an `await` without checking `mounted`
resources:
  - title: Introduction to widgets
    url: https://docs.flutter.dev/ui
    type: read
    free: true
    checkedOn: 2026-12
  - title: Flutter architectural overview
    url: https://docs.flutter.dev/resources/architectural-overview
    type: read
    free: true
    checkedOn: 2026-12
  - title: Widget catalog
    url: https://docs.flutter.dev/ui/widgets
    type: read
    free: true
    checkedOn: 2026-12
---

A widget is an immutable description of part of the UI. When state changes, Flutter calls `build` again to produce new widget objects, compares them with the previous ones through the element tree, and updates only the render objects that actually changed. Rebuilding widgets is cheap; relayout and repaint are what cost.

```dart
class LikeButton extends StatefulWidget {
  const LikeButton({super.key});
  @override
  State<LikeButton> createState() => _LikeButtonState();
}

class _LikeButtonState extends State<LikeButton> {
  bool liked = false;
  @override
  Widget build(BuildContext context) => IconButton(
        icon: Icon(liked ? Icons.favorite : Icons.favorite_border),
        color: liked ? Colors.red : null,
        onPressed: () => setState(() => liked = !liked),
      );
}
```

Rule of thumb: keep state as low in the tree as possible, and lift it up only when two widgets need to share it. When state must cross many levels, that is the signal for a state-management solution (module 9).

Focus on learning the core mental model first instead of memorizing every API option. A small working screen you build yourself and debug on a simulator teaches far more than skimming ten articles in a row.

### Recap
- Widgets are cheap immutable blueprints; elements hold identity; render objects do layout and paint.
- `setState` rebuilds only that widget and its subtree.
- Use keys when list items with state can move.
