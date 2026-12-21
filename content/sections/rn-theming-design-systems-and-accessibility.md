---
id: rn-theming-design-systems-and-accessibility
title: Theming, design systems and accessibility
kind: learn
stage: foundations
baseHours: 6
prerequisites:
  - rn-lists-and-scrolling-performance
lastReviewed: "2026-12-21"
summary: "Theming, design systems and accessibility: Tokens, dark mode, fonts, icons, a11y props. Consistent spacing, colour and type make apps look professional, and a token-based theme makes dark mode and rebrands cheap. Accessibility is also a store and legal expectation."
whyItMatters: Consistent spacing, colour and type make apps look professional, and a token-based theme makes dark mode and rebrands cheap. Accessibility is also a store and legal expectation.
whatToLearn:
  - Design tokens (colours, spacing, radius, type scale) in one theme file
  - Dark mode with `useColorScheme` and a theme context
  - Custom fonts with `expo-font`, icons with `@expo/vector-icons`
  - "Styling options: StyleSheet, NativeWind (Tailwind classes) or Tamagui/Unistyles; pick one"
  - "Building reusable primitives: `Button`, `Card`, `Screen`, `TextField`"
  - "Accessibility props: `accessibilityLabel`, `accessibilityRole`, `accessibilityState`, hit slop, font scaling"
howToLearn:
  - mode: read
    guidance: Read the RN Accessibility guide and the Expo "Color themes" and "Fonts" guides.
  - mode: drill
    guidance: Extract every hardcoded colour and size from your Phase 1 code into tokens; aim for zero literals in components.
  - mode: build
    guidance: A mini component library (Button with variants, Card, Badge, TextField) with light/dark support and a showcase screen.
proofOfSkill: "Navigate your showcase with TalkBack and VoiceOver: every control announces a sensible name, role and state, and the layout holds at 200% font size."
commonMistakes:
  - Hardcoded colours that become invisible in dark mode
  - Icon-only buttons with no accessibility label
  - Mixing three styling libraries in one project
resources:
  - title: Accessibility in React Native
    url: https://reactnative.dev/docs/accessibility
    type: read
    free: true
    checkedOn: 2026-12
  - title: "Expo: Color themes"
    url: https://docs.expo.dev/develop/user-interface/color-themes/
    type: read
    free: true
    checkedOn: 2026-12
  - title: "Expo: Fonts"
    url: https://docs.expo.dev/develop/user-interface/fonts/
    type: read
    free: true
    checkedOn: 2026-12
---

A theme object plus a `useTheme()` hook means components ask for `colors.surface` instead of `#fff`. Switching scheme swaps the object and every component follows.

```tsx
const palette = {
  light: { bg: '#FFFFFF', text: '#111418', primary: '#0B6E4F', muted: '#5B6670' },
  dark:  { bg: '#0E1114', text: '#EEF1F3', primary: '#4CC79B', muted: '#9AA5AF' },
};
export const space = { xs: 4, sm: 8, md: 16, lg: 24 };

export function useTheme() {
  const scheme = useColorScheme() ?? 'light';
  return { colors: palette[scheme], space };
}

<Pressable accessibilityRole="button" accessibilityLabel="Add to favourites"
  hitSlop={8} onPress={onFav}>
  <Ionicons name="heart-outline" size={24} color={colors.primary} />
</Pressable>
```

Focus on learning the core mental model first instead of memorizing every API option. A small working screen you build yourself and debug on a simulator teaches far more than skimming ten articles in a row.

Pay special attention to the common mistakes listed above—most bugs in production React Native apps come from state lifecycle timing, unguarded async calls, or skipping edge-case device sizes.

Once the proof task passes cleanly, keep the example in a scratch repository so you can revisit the exact pattern whenever you wire it into a larger project.

### Recap
- Tokens over literals.
- One styling approach per project.
- Label, role and state on every interactive element.
