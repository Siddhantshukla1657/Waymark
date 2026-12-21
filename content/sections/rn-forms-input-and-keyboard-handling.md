---
id: rn-forms-input-and-keyboard-handling
title: Forms, input and keyboard handling
kind: learn
stage: core
baseHours: 8
prerequisites:
  - rn-project1-travel-bucket-list
lastReviewed: "2026-12-21"
summary: "Forms, input and keyboard handling: TextInput, react-hook-form, zod. Login, sign-up, checkout and profile screens are forms. On mobile, the keyboard covering fields is a classic bug, and good validation is the difference between a usable and a frustrating app."
whyItMatters: Login, sign-up, checkout and profile screens are forms. On mobile, the keyboard covering fields is a classic bug, and good validation is the difference between a usable and a frustrating app.
whatToLearn:
  - Controlled vs uncontrolled `TextInput`; `keyboardType`, `secureTextEntry`, `autoComplete`, `textContentType`
  - "`returnKeyType` and moving focus with refs"
  - "`KeyboardAvoidingView` and `react-native-keyboard-controller`; dismissing the keyboard"
  - "`react-hook-form` with `Controller` for RN inputs"
  - Schema validation with `zod` and `@hookform/resolvers`, sharing types with `z.infer`
  - Pickers, switches, date pickers, bottom sheets
howToLearn:
  - mode: read
    guidance: Read the react-hook-form "Get started" (React Native section) and zod basics.
  - mode: drill
    guidance: Build login, sign-up and OTP screens in one sitting; each must work with only the keyboard's return key.
  - mode: build
    guidance: A 3-step booking form (traveller details → dates → review) keeping state across steps, validated by one zod schema per step.
proofOfSkill: On a small Android phone with the keyboard open, every field is visible as you move through the form, errors show inline, and the submit button is disabled while sending.
commonMistakes:
  - Re-rendering the whole form on every keystroke by keeping each field in parent state
  - Validation messages that only appear after submit
  - Forgetting `autoComplete`/`textContentType`, so password managers do not work
resources:
  - title: react-hook-form
    url: https://react-hook-form.com/get-started
    type: read
    free: true
    checkedOn: 2026-12
  - title: Zod
    url: https://zod.dev
    type: read
    free: true
    checkedOn: 2026-12
  - title: TextInput API
    url: https://reactnative.dev/docs/textinput
    type: read
    free: true
    checkedOn: 2026-12
---

react-hook-form keeps field values in refs, so typing does not re-render the whole form. zod describes the shape and rules once and gives you both runtime validation and the TypeScript type.

```tsx
const schema = z.object({
  email: z.string().email('Enter a valid email'),
  password: z.string().min(8, 'At least 8 characters'),
});
type FormData = z.infer<typeof schema>;

const { control, handleSubmit, formState: { errors, isSubmitting } } =
  useForm<FormData>({ resolver: zodResolver(schema) });

<Controller control={control} name="email" render={({ field }) => (
  <TextInput value={field.value} onChangeText={field.onChange} onBlur={field.onBlur}
    keyboardType="email-address" autoCapitalize="none" autoComplete="email" />
)} />
{errors.email && <Text style={s.err}>{errors.email.message}</Text>}
```

Focus on learning the core mental model first instead of memorizing every API option. A small working screen you build yourself and debug on a simulator teaches far more than skimming ten articles in a row.

Pay special attention to the common mistakes listed above—most bugs in production React Native apps come from state lifecycle timing, unguarded async calls, or skipping edge-case device sizes.

Once the proof task passes cleanly, keep the example in a scratch repository so you can revisit the exact pattern whenever you wire it into a larger project.

### Recap
- Schema first; types come from it.
- Plan keyboard type, return key and focus order.
- Keep fields visible above the keyboard.
