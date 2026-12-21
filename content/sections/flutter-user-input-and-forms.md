---
id: flutter-user-input-and-forms
title: User input and forms
kind: learn
stage: core
baseHours: 8
prerequisites:
  - flutter-project1-recipe-showcase
lastReviewed: "2026-12-21"
summary: "User input and forms: TextField, Form, validation, focus. Almost every real app collects input: login, search, checkout, profile edits. Clean forms with good validation and keyboard handling are a big part of how an app feels."
whyItMatters: "Almost every real app collects input: login, search, checkout, profile edits. Clean forms with good validation and keyboard handling are a big part of how an app feels."
whatToLearn:
  - "`TextField` vs `TextFormField`, `TextEditingController` and disposing it"
  - "`Form`, `GlobalKey<FormState>`, `validator`, `autovalidateMode`"
  - "`FocusNode`, `textInputAction`, moving focus between fields, dismissing the keyboard"
  - Keyboard types, input formatters, obscured passwords, autofill hints
  - "Other inputs: `Checkbox`, `Switch`, `Radio`, `Slider`, `DropdownMenu`, date and time pickers"
  - Dialogs, bottom sheets and SnackBars for feedback
howToLearn:
  - mode: read
    guidance: Read the Forms section of the Flutter cookbook (create, style, validate, focus, handle changes).
  - mode: drill
    guidance: Build a sign-up form with 6 fields and validation rules (email format, password strength, matching confirm) in under 45 minutes.
  - mode: build
    guidance: A multi-step checkout form (address → payment method → review) that keeps values when moving back and forth.
proofOfSkill: Your form can be completed using only the keyboard "Next" button, shows inline errors, never lets an invalid submit through, and survives rotation without losing input.
commonMistakes:
  - Creating a `TextEditingController` inside `build`, so text resets on every rebuild
  - Not disposing controllers and focus nodes
  - Validating only on submit and showing a wall of errors at once
resources:
  - title: "Cookbook: Forms"
    url: https://docs.flutter.dev/cookbook/forms
    type: read
    free: true
    checkedOn: 2026-12
  - title: Build a form with validation
    url: https://docs.flutter.dev/cookbook/forms/validation
    type: read
    free: true
    checkedOn: 2026-12
  - title: Material 3 text fields
    url: https://m3.material.io/components/text-fields/overview
    type: read
    free: true
    checkedOn: 2026-12
---

A `Form` groups fields so you can validate and save them together through its `FormState`. Each `TextFormField` gets a `validator` that returns an error string or `null`.

```dart
final _formKey = GlobalKey<FormState>();
final _email = TextEditingController();

Form(
  key: _formKey,
  autovalidateMode: AutovalidateMode.onUserInteraction,
  child: Column(children: [
    TextFormField(
      controller: _email,
      keyboardType: TextInputType.emailAddress,
      autofillHints: const [AutofillHints.email],
      textInputAction: TextInputAction.next,
      decoration: const InputDecoration(labelText: 'Email'),
      validator: (v) => (v == null || !v.contains('@')) ? 'Enter a valid email' : null,
    ),
    FilledButton(
      onPressed: () { if (_formKey.currentState!.validate()) submit(); },
      child: const Text('Continue')),
  ]),
);
@override
void dispose() { _email.dispose(); super.dispose(); }
```

Focus on learning the core mental model first instead of memorizing every API option. A small working screen you build yourself and debug on a simulator teaches far more than skimming ten articles in a row.

Pay special attention to the common mistakes listed above—most bugs in production Flutter apps come from state lifecycle timing, unguarded async calls, or skipping edge-case device sizes.

Once the proof task passes cleanly, keep the example in a scratch repository so you can revisit the exact pattern whenever you wire it into a larger project.

### Recap
- Controllers live in `State` and are disposed.
- `Form` + validators centralise validation.
- Plan the keyboard flow: input types, actions, focus.
