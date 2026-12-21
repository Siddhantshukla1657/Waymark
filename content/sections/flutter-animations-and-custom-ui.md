---
id: flutter-animations-and-custom-ui
title: Animations and custom UI
kind: learn
stage: core
baseHours: 8
prerequisites:
  - flutter-app-architecture-and-dependency-injection
lastReviewed: "2026-12-21"
summary: "Animations and custom UI: Implicit, explicit, Hero, CustomPainter, Lottie/Rive. Motion is what makes an app feel native and premium. It also communicates state changes: what moved, what appeared, what is loading."
whyItMatters: "Motion is what makes an app feel native and premium. It also communicates state changes: what moved, what appeared, what is loading."
whatToLearn:
  - "Implicit animations: `AnimatedContainer`, `AnimatedOpacity`, `AnimatedSwitcher`, `TweenAnimationBuilder`"
  - "Explicit animations: `AnimationController`, `Tween`, `CurvedAnimation`, `AnimatedBuilder`, staggered sequences"
  - "`Hero` transitions and custom page transitions"
  - Drawing with `CustomPainter` and `Canvas` (charts, progress rings)
  - "Gestures: `GestureDetector`, `Dismissible`, `Draggable`"
  - Lottie and Rive for designer-made animations
howToLearn:
  - mode: read
    guidance: Read the Flutter animations overview and the implicit animations codelab.
  - mode: drill
    guidance: Recreate 5 micro-interactions from Dribbble or a real app (like button burst, expanding FAB, skeleton shimmer).
  - mode: build
    guidance: A circular progress ring with `CustomPainter` that animates to a new value with a curve.
proofOfSkill: Your animation runs at 60fps in profile mode (check DevTools frame chart) and is disabled when the system "reduce motion" setting is on (`MediaQuery.disableAnimationsOf`).
commonMistakes:
  - Using explicit controllers where an implicit widget would do
  - Forgetting `dispose()` on controllers
  - Animations so long they slow down the user
resources:
  - title: Introduction to animations
    url: https://docs.flutter.dev/ui/animations
    type: read
    free: true
    checkedOn: 2026-12
  - title: Implicit animations codelab
    url: https://docs.flutter.dev/codelabs/implicit-animations
    type: drill
    free: true
    checkedOn: 2026-12
  - title: CustomPainter API
    url: https://api.flutter.dev/flutter/rendering/CustomPainter-class.html
    type: read
    free: true
    checkedOn: 2026-12
---

Start with implicit animations: change a property and the widget animates to it. Reach for an `AnimationController` only when you need to control playback (loop, reverse, chain, drive from a gesture).

```dart
class Ring extends CustomPainter {
  Ring(this.progress, this.color);
  final double progress; final Color color;
  @override
  void paint(Canvas c, Size s) {
    final p = Paint()..style = PaintingStyle.stroke..strokeWidth = 10
      ..strokeCap = StrokeCap.round..color = color;
    c.drawArc(Offset.zero & s, -pi / 2, 2 * pi * progress, false, p);
  }
  @override
  bool shouldRepaint(Ring old) => old.progress != progress;
}

TweenAnimationBuilder<double>(
  tween: Tween(end: value), duration: const Duration(milliseconds: 600),
  curve: Curves.easeOutCubic,
  builder: (_, v, __) => CustomPaint(size: const Size(120, 120), painter: Ring(v, cs.primary)),
);
```

Focus on learning the core mental model first instead of memorizing every API option. A small working screen you build yourself and debug on a simulator teaches far more than skimming ten articles in a row.

Pay special attention to the common mistakes listed above—most bugs in production Flutter apps come from state lifecycle timing, unguarded async calls, or skipping edge-case device sizes.

Once the proof task passes cleanly, keep the example in a scratch repository so you can revisit the exact pattern whenever you wire it into a larger project.

### Recap
- Implicit first, explicit when you need control.
- `shouldRepaint` keeps custom painting cheap.
- Respect reduce-motion settings.
