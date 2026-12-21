---
id: rn-networking-and-server-state
title: Networking and server state
kind: learn
stage: core
baseHours: 8
prerequisites:
  - rn-project2-workout-logger
lastReviewed: "2026-12-21"
summary: "Networking and server state: fetch, TanStack Query, caching, optimistic updates. Most apps are views over remote data. TanStack Query handles caching, deduping, retries, background refresh and pagination, which otherwise takes thousands of lines of fragile code."
whyItMatters: Most apps are views over remote data. TanStack Query handles caching, deduping, retries, background refresh and pagination, which otherwise takes thousands of lines of fragile code.
whatToLearn:
  - REST basics, status codes, auth headers; an API client wrapper around `fetch` or axios
  - "TanStack Query: `useQuery`, query keys, `staleTime` vs `gcTime`, refetch on focus and reconnect"
  - "`useMutation`, invalidation and optimistic updates with rollback"
  - "`useInfiniteQuery` for pagination"
  - Online/offline awareness with `@react-native-community/netinfo`; persisting the query cache
  - Validating responses with zod at the boundary
howToLearn:
  - mode: read
    guidance: Read the TanStack Query "Overview", "Important Defaults" and "React Native" pages.
  - mode: drill
    guidance: Convert a screen that uses `useEffect` + `useState` for fetching into `useQuery`; delete every loading/error flag you wrote by hand.
  - mode: build
    guidance: A Hacker News reader with infinite scroll, pull-to-refresh, a detail view prefetched on press-in, and an optimistic "save" mutation.
proofOfSkill: "Toggle airplane mode: cached data stays visible, mutations queue or roll back with a clear message, and data refreshes automatically when you come back online."
commonMistakes:
  - Fetching in `useEffect` with no cancellation or caching
  - Copying query data into Zustand/Redux
  - Unstable query keys that cause refetch loops
resources:
  - title: TanStack Query overview
    url: https://tanstack.com/query/latest/docs/framework/react/overview
    type: read
    free: true
    checkedOn: 2026-12
  - title: "TanStack Query: React Native"
    url: https://tanstack.com/query/latest/docs/framework/react/react-native
    type: read
    free: true
    checkedOn: 2026-12
  - title: React Native networking
    url: https://reactnative.dev/docs/network
    type: read
    free: true
    checkedOn: 2026-12
---

Server state is a cache of data owned by someone else. A query key identifies a piece of it; TanStack Query decides when it is stale, refetches in the background, and shares one request between every component that asks for the same key.

```tsx
const usePost = (id: string) =>
  useQuery({
    queryKey: ['post', id],
    queryFn: () => api.get('/posts/' + id).then(PostSchema.parse),
    staleTime: 60_000,
  });

const qc = useQueryClient();
const save = useMutation({
  mutationFn: (id: string) => api.post('/saved', { id }),
  onMutate: async id => {
    await qc.cancelQueries({ queryKey: ['saved'] });
    const prev = qc.getQueryData<string[]>(['saved']);
    qc.setQueryData<string[]>(['saved'], old => [...(old ?? []), id]);
    return { prev };
  },
  onError: (_e, _id, ctx) => qc.setQueryData(['saved'], ctx?.prev),
  onSettled: () => qc.invalidateQueries({ queryKey: ['saved'] }),
});
```

Focus on learning the core mental model first instead of memorizing every API option. A small working screen you build yourself and debug on a simulator teaches far more than skimming ten articles in a row.

Pay special attention to the common mistakes listed above—most bugs in production React Native apps come from state lifecycle timing, unguarded async calls, or skipping edge-case device sizes.

Once the proof task passes cleanly, keep the example in a scratch repository so you can revisit the exact pattern whenever you wire it into a larger project.

### Recap
- Query keys identify cached server data.
- Mutations + invalidation keep it fresh.
- Optimistic updates need a rollback path.
