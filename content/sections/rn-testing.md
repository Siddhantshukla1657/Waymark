---
id: rn-testing
title: Testing
kind: learn
stage: depth
baseHours: 8
prerequisites:
  - rn-native-modules-and-the-new-architecture
  - testing-fundamentals
lastReviewed: "2026-12-21"
summary: "Testing: Jest, React Native Testing Library, MSW, Maestro. Tests let you upgrade Expo SDKs and refactor with confidence. Companies hiring React Native developers expect component tests and at least a few end-to-end flows."
whyItMatters: Tests let you upgrade Expo SDKs and refactor with confidence. Companies hiring React Native developers expect component tests and at least a few end-to-end flows.
whatToLearn:
  - Jest with `jest-expo` preset; unit testing hooks and utilities
  - "React Native Testing Library: render, `screen.getByRole`, `userEvent`, async queries"
  - Mocking modules and native APIs; mocking network with MSW
  - Testing TanStack Query and Zustand logic
  - End-to-end tests with Maestro (YAML flows) or Detox
  - Running tests in CI
howToLearn:
  - mode: read
    guidance: Read the RN "Testing overview", RNTL "Getting started", and the Maestro quickstart.
  - mode: drill
    guidance: Write 10 component tests for Project 2 that query by role and text, never by test ID unless unavoidable.
  - mode: build
    guidance: "A Maestro flow: launch → log in → create item → see it in the list → log out, running on an emulator."
proofOfSkill: CI runs lint, typecheck, Jest and one Maestro flow on every pull request, and a deliberately broken form validation fails the build.
commonMistakes:
  - Snapshot-testing everything instead of asserting behaviour
  - Testing implementation details like state variable names
  - Real network calls in unit tests
resources:
  - title: "React Native: Testing"
    url: https://reactnative.dev/docs/testing-overview
    type: read
    free: true
    checkedOn: 2026-12
  - title: React Native Testing Library
    url: https://callstack.github.io/react-native-testing-library/
    type: read
    free: true
    checkedOn: 2026-12
  - title: Maestro docs
    url: https://docs.maestro.dev
    type: read
    free: true
    checkedOn: 2026-12
---

Test what users see and do: find elements by role and label (which also proves accessibility), press them, and assert visible results.

```tsx
test('shows validation error', async () => {
  const user = userEvent.setup();
  render(<LoginScreen />);
  await user.press(screen.getByRole('button', { name: 'Sign in' }));
  expect(await screen.findByText('Enter a valid email')).toBeOnTheScreen();
});

# maestro/login.yaml
appId: com.shubh.app
---
- launchApp
- tapOn: "Email"
- inputText: "test@example.com"
- tapOn: "Sign in"
- assertVisible: "Home"
```

Focus on learning the core mental model first instead of memorizing every API option. A small working screen you build yourself and debug on a simulator teaches far more than skimming ten articles in a row.

Pay special attention to the common mistakes listed above—most bugs in production React Native apps come from state lifecycle timing, unguarded async calls, or skipping edge-case device sizes.

Once the proof task passes cleanly, keep the example in a scratch repository so you can revisit the exact pattern whenever you wire it into a larger project.

### Recap
- Query by role and text.
- Mock network at the HTTP layer.
- A few E2E flows protect critical paths.
