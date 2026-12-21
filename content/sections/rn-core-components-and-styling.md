---
id: rn-core-components-and-styling
title: Core components and styling
kind: learn
stage: foundations
baseHours: 6
prerequisites:
  - rn-environment-expo-and-how-react-native-works
lastReviewed: "2026-12-21"
summary: "Core components and styling: View, Text, Image, Pressable, StyleSheet, Flexbox. There is no HTML in React Native. Every screen is built from a small set of core components and Flexbox styles, so mastering them is the base for every layout."
whyItMatters: There is no HTML in React Native. Every screen is built from a small set of core components and Flexbox styles, so mastering them is the base for every layout.
whatToLearn:
  - "`View`, `Text`, `Image`/`expo-image`, `ScrollView`, `Pressable`, `TextInput`, `Switch`, `Modal`, `ActivityIndicator`"
  - "`StyleSheet.create`, style arrays, units (density-independent pixels)"
  - "Flexbox in RN: column by default, `flex: 1`, `justifyContent`, `alignItems`, `gap`, absolute positioning"
  - Safe areas with `react-native-safe-area-context`, status bar
  - "`useWindowDimensions`, `Platform.OS` and `.ios.tsx`/`.android.tsx` files"
  - Text must be inside `<Text>`; styles do not cascade except within nested Text
howToLearn:
  - mode: read
    guidance: Read the RN "Core Components and APIs" page, "Style" and "Layout with Flexbox".
  - mode: drill
    guidance: Clone the layouts of 5 screens from apps you use daily (Instagram profile header, Swiggy restaurant card, WhatsApp chat row).
  - mode: build
    guidance: A profile screen with avatar, stats row, bio, action buttons and a 3-column photo grid that adapts on tablets.
proofOfSkill: Your screens render correctly on a small Android phone, an iPhone with a notch and an iPad, with nothing hidden behind the status bar or home indicator.
commonMistakes:
  - "Expecting web CSS: there is no cascade, no `display: grid`, and `flexDirection` defaults to column"
  - Using `TouchableOpacity` everywhere instead of the more flexible `Pressable`
  - Putting raw strings directly inside `View`, which crashes
resources:
  - title: Core Components and APIs
    url: https://reactnative.dev/docs/components-and-apis
    type: read
    free: true
    checkedOn: 2026-12
  - title: Layout with Flexbox
    url: https://reactnative.dev/docs/flexbox
    type: read
    free: true
    checkedOn: 2026-12
  - title: react-native-safe-area-context
    url: https://docs.expo.dev/versions/latest/sdk/safe-area-context/
    type: read
    free: true
    checkedOn: 2026-12
---

Each core component maps to a native view: `View` becomes a `UIView` on iOS and a `ViewGroup` on Android. Layout is computed by Yoga, a C++ Flexbox engine, so the same styles produce the same layout on both platforms.

```tsx
export function StatRow({ stats }: { stats: { label: string; value: number }[] }) {
  return (
    <View style={s.row}>
      {stats.map(st => (
        <View key={st.label} style={s.cell}>
          <Text style={s.value}>{st.value}</Text>
          <Text style={s.label}>{st.label}</Text>
        </View>
      ))}
    </View>
  );
}
const s = StyleSheet.create({
  row: { flexDirection: 'row', justifyContent: 'space-around', paddingVertical: 12, gap: 8 },
  cell: { alignItems: 'center', flex: 1 },
  value: { fontSize: 20, fontWeight: '700' },
  label: { fontSize: 13, opacity: 0.7 },
});
```

Focus on learning the core mental model first instead of memorizing every API option. A small working screen you build yourself and debug on a simulator teaches far more than skimming ten articles in a row.

Pay special attention to the common mistakes listed above—most bugs in production React Native apps come from state lifecycle timing, unguarded async calls, or skipping edge-case device sizes.

Once the proof task passes cleanly, keep the example in a scratch repository so you can revisit the exact pattern whenever you wire it into a larger project.

### Recap
- Core components map to real native views.
- Flexbox via Yoga, column by default.
- Handle safe areas and screen sizes from day one.
