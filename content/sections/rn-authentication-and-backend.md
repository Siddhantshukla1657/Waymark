---
id: rn-authentication-and-backend
title: Authentication and backend
kind: learn
stage: core
baseHours: 8
prerequisites:
  - rn-project3-local-events-explorer
lastReviewed: "2026-12-21"
summary: "Authentication and backend: Supabase or Firebase, OAuth, secure sessions. Multi-user apps need identity, data access rules and real-time updates. Supabase and Firebase let a solo developer ship that safely."
whyItMatters: Multi-user apps need identity, data access rules and real-time updates. Supabase and Firebase let a solo developer ship that safely.
whatToLearn:
  - "Auth flows: email/password, magic link/OTP, OAuth (Google, Apple) with `expo-auth-session` or native SDKs"
  - Session storage in SecureStore and token refresh
  - "Supabase: Postgres tables, Row Level Security policies, realtime subscriptions, storage buckets, edge functions"
  - Or Firebase with `@react-native-firebase` (Auth, Firestore, FCM) in a dev build
  - Sign in with Apple requirement when offering other social logins on iOS
  - Protected routes in Expo Router driven by session state
howToLearn:
  - mode: read
    guidance: Read the Supabase "Expo React Native" quickstart and the Row Level Security guide.
  - mode: drill
    guidance: Write RLS policies so users can read public profiles but only update their own; test them with two accounts in the SQL editor.
  - mode: build
    guidance: "Complete auth: sign up, verify email, Google sign-in, persistent session, logout, delete account."
proofOfSkill: With the anon key alone, a malicious client cannot read another user's private rows; you can demonstrate it with a failing query.
commonMistakes:
  - Shipping tables with RLS disabled
  - Putting the Supabase service-role key or Firebase admin credentials in the app bundle
  - Not handling expired sessions, leaving users stuck on a broken screen
resources:
  - title: "Supabase: Use with Expo React Native"
    url: https://supabase.com/docs/guides/getting-started/quickstarts/expo-react-native
    type: read
    free: true
    checkedOn: 2026-12
  - title: "Supabase: Row Level Security"
    url: https://supabase.com/docs/guides/database/postgres/row-level-security
    type: read
    free: true
    checkedOn: 2026-12
  - title: "Expo: Authentication guide"
    url: https://docs.expo.dev/develop/authentication/
    type: read
    free: true
    checkedOn: 2026-12
---

Your app bundle is public: anyone can extract keys from it. Security must live on the server: RLS policies in Supabase, Security Rules in Firebase. The client key is only an identifier.

```tsx
-- Supabase SQL
alter table profiles enable row level security;
create policy "read profiles" on profiles for select using (true);
create policy "update own" on profiles for update using (auth.uid() = id);

// client
const { data, error } = await supabase.auth.signInWithPassword({ email, password });
supabase.channel('room:42')
  .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'messages',
       filter: 'room_id=eq.42' }, p => addMessage(p.new))
  .subscribe();
```

Focus on learning the core mental model first instead of memorizing every API option. A small working screen you build yourself and debug on a simulator teaches far more than skimming ten articles in a row.

Pay special attention to the common mistakes listed above—most bugs in production React Native apps come from state lifecycle timing, unguarded async calls, or skipping edge-case device sizes.

Once the proof task passes cleanly, keep the example in a scratch repository so you can revisit the exact pattern whenever you wire it into a larger project.

### Recap
- Security lives on the server (RLS / rules).
- Store sessions in SecureStore.
- Offer Sign in with Apple if you offer other social logins on iOS.
