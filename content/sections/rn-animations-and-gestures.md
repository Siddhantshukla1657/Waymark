---
id: rn-animations-and-gestures
title: Animations and gestures
kind: learn
stage: core
baseHours: 8
prerequisites:
  - rn-networking-and-server-state
lastReviewed: "2026-12-21"
summary: "Animations and gestures: Reanimated, Gesture Handler, layout animations, Lottie. Smooth 60–120fps motion and native-feeling gestures are where React Native apps are judged against fully native ones. Reanimated runs animations on the UI thread so they stay smooth even when JavaScript is busy."
whyItMatters: Smooth 60–120fps motion and native-feeling gestures are where React Native apps are judged against fully native ones. Reanimated runs animations on the UI thread so they stay smooth even when JavaScript is busy.
whatToLearn:
  - The `Animated` API basics and why Reanimated replaced it for serious work
  - "Reanimated: `useSharedValue`, `useAnimatedStyle`, `withTiming`/`withSpring`, worklets"
  - Layout animations (`entering`, `exiting`, `LinearTransition`)
  - "Gesture Handler: `Gesture.Pan`, `Tap`, `Pinch`, composing gestures, `GestureDetector`"
  - Scroll-driven animations with `useAnimatedScrollHandler`
  - Lottie for designer animations; React Native Skia for custom drawing
howToLearn:
  - mode: read
    guidance: Read the Reanimated "Getting started" and "Your first animation", then Gesture Handler "Quick start".
  - mode: drill
    guidance: "Build 5 interactions: press-scale button, swipe-to-delete row, pull-down header stretch, draggable card, animated tab indicator."
  - mode: build
    guidance: "A Tinder-style card stack: pan to swipe, cards rotate with drag distance, spring back if released early, fly off and remove if past a threshold."
proofOfSkill: "Block the JS thread with a 2-second loop while dragging: your Reanimated gesture still tracks the finger smoothly."
commonMistakes:
  - Driving animations from React state, causing re-renders every frame
  - Calling JS functions from worklets without `runOnJS`/`scheduleOnRN`
  - Ignoring the reduce-motion setting
resources:
  - title: React Native Reanimated
    url: https://docs.swmansion.com/react-native-reanimated/
    type: read
    free: true
    checkedOn: 2026-12
  - title: React Native Gesture Handler
    url: https://docs.swmansion.com/react-native-gesture-handler/
    type: read
    free: true
    checkedOn: 2026-12
  - title: React Native Skia
    url: https://shopify.github.io/react-native-skia/
    type: read
    free: true
    checkedOn: 2026-12
---

A shared value lives on the UI thread. Animated styles are worklets: small JS functions that Reanimated runs on the UI thread every frame, so no message has to cross to the JS thread during the animation.

```tsx
const x = useSharedValue(0);
const pan = Gesture.Pan()
  .onChange(e => { x.value += e.changeX; })
  .onEnd(() => {
    if (Math.abs(x.value) > 140) {
      x.value = withTiming(Math.sign(x.value) * 500, {}, () => runOnJS(onSwiped)());
    } else {
      x.value = withSpring(0);
    }
  });
const style = useAnimatedStyle(() => ({
  transform: [{ translateX: x.value }, { rotate: x.value / 20 + 'deg' }],
}));
return <GestureDetector gesture={pan}><Animated.View style={[s.card, style]} /></GestureDetector>;
```

Focus on learning the core mental model first instead of memorizing every API option. A small working screen you build yourself and debug on a simulator teaches far more than skimming ten articles in a row.

Pay special attention to the common mistakes listed above—most bugs in production React Native apps come from state lifecycle timing, unguarded async calls, or skipping edge-case device sizes.

Once the proof task passes cleanly, keep the example in a scratch repository so you can revisit the exact pattern whenever you wire it into a larger project.

### Recap
- Shared values + worklets run on the UI thread.
- Gestures and animations compose without touching React state.
- Respect reduce motion.
