---
id: flutter-layout-and-responsive-design
title: Layout and responsive design
kind: learn
stage: foundations
baseHours: 6
prerequisites:
  - flutter-widgets-and-the-widget-tree
lastReviewed: "2026-12-21"
summary: 'Layout and responsive design: Constraints, Row/Column/Stack, scrolling, slivers. Most beginner Flutter bugs are layout errors: yellow-black overflow stripes and "unbounded height" exceptions. Once you understand constraints, layout stops being trial and error.'
whyItMatters: 'Most beginner Flutter bugs are layout errors: yellow-black overflow stripes and "unbounded height" exceptions. Once you understand constraints, layout stops being trial and error.'
whatToLearn:
  - "The rule: constraints go down, sizes go up, parent sets position"
  - "`Row`, `Column`, `Stack`, `Positioned`, `Expanded`, `Flexible`, `Spacer`, alignment axes"
  - "`Container`, `Padding`, `SizedBox`, `ConstrainedBox`, `AspectRatio`"
  - "Scrolling: `ListView.builder`, `GridView`, `SingleChildScrollView`, and `CustomScrollView` with slivers (`SliverAppBar`, `SliverList`)"
  - "Responsive: `MediaQuery.sizeOf`, `LayoutBuilder`, breakpoints, `SafeArea`, orientation"
howToLearn:
  - mode: read
    guidance: Read "Understanding constraints" twice. It is the single most valuable page in the Flutter docs.
  - mode: drill
    guidance: Rebuild five screenshots of real apps (a profile header, a chat bubble, a product grid) using only layout widgets, no images.
  - mode: build
    guidance: "A responsive product grid: 2 columns on phones, 4 on tablets via `LayoutBuilder`, with a collapsing `SliverAppBar`."
proofOfSkill: Put a `ListView` inside a `Column`, read the "unbounded height" error, and fix it two different ways while explaining why each fix works.
commonMistakes:
  - Wrapping everything in `Container` when `Padding` or `SizedBox` is enough
  - "Using `ListView(children: ...)` for long lists instead of `ListView.builder`"
  - Hardcoding pixel widths that break on small phones and tablets
resources:
  - title: Understanding constraints
    url: https://docs.flutter.dev/ui/layout/constraints
    type: read
    free: true
    checkedOn: 2026-12
  - title: Layouts in Flutter
    url: https://docs.flutter.dev/ui/layout
    type: read
    free: true
    checkedOn: 2026-12
  - title: Adaptive and responsive design
    url: https://docs.flutter.dev/ui/adaptive-responsive
    type: read
    free: true
    checkedOn: 2026-12
---

Every widget receives min/max width and height constraints from its parent, picks a size within them, and reports it back. The parent then decides where to place it. A `Column` gives its children unbounded height, which is why a scrolling list inside it must be wrapped in `Expanded` or given a fixed height.

```dart
LayoutBuilder(builder: (context, c) {
  final cols = c.maxWidth > 900 ? 4 : c.maxWidth > 600 ? 3 : 2;
  return GridView.builder(
    padding: const EdgeInsets.all(12),
    gridDelegate: SliverGridDelegateWithFixedCrossAxisCount(
      crossAxisCount: cols, mainAxisSpacing: 12,
      crossAxisSpacing: 12, childAspectRatio: 0.75),
    itemCount: items.length,
    itemBuilder: (_, i) => ProductCard(item: items[i]),
  );
});
```

Slivers are scrollable pieces that a `CustomScrollView` stitches together, which is how you get collapsing headers, sticky sections and mixed grids and lists in one scroll.

Focus on learning the core mental model first instead of memorizing every API option. A small working screen you build yourself and debug on a simulator teaches far more than skimming ten articles in a row.

Pay special attention to the common mistakes listed above—most bugs in production Flutter apps come from state lifecycle timing, unguarded async calls, or skipping edge-case device sizes.

### Recap
- Constraints down, sizes up, parent positions.
- `Expanded` shares remaining space inside Row/Column.
- Use builders for long lists and `LayoutBuilder` for breakpoints.
