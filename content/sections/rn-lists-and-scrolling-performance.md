---
id: rn-lists-and-scrolling-performance
title: Lists and scrolling performance
kind: learn
stage: foundations
baseHours: 6
prerequisites:
  - rn-core-components-and-styling
lastReviewed: "2026-12-21"
summary: "Lists and scrolling performance: FlatList, SectionList, FlashList, pagination. Feeds, chats and catalogues are lists. A badly built list is the most common reason a React Native app feels slow."
whyItMatters: Feeds, chats and catalogues are lists. A badly built list is the most common reason a React Native app feels slow.
whatToLearn:
  - Why `ScrollView` with `map` renders everything and `FlatList` virtualises
  - "`FlatList` props: `keyExtractor`, `renderItem`, `ItemSeparatorComponent`, `ListEmptyComponent`, `ListHeaderComponent`"
  - Pull-to-refresh with `refreshing`/`onRefresh`; infinite scroll with `onEndReached`
  - "`SectionList` for grouped data with sticky headers"
  - Shopify `FlashList` for faster recycling of large lists
  - Memoising row components with `React.memo` and stable callbacks
howToLearn:
  - mode: read
    guidance: Read "Optimizing FlatList configuration" in the RN docs and the FlashList docs.
  - mode: drill
    guidance: Render 5,000 rows with `ScrollView`, `FlatList` and `FlashList`; record memory and scroll smoothness for each.
  - mode: build
    guidance: A contacts list grouped A–Z with `SectionList`, a search filter and an alphabet side index.
proofOfSkill: A 10,000-item list with images scrolls without blank cells on a mid-range Android phone in a release build.
commonMistakes:
  - Inline arrow functions and objects in `renderItem` causing every row to re-render
  - Missing or unstable keys
  - Nesting a vertical `FlatList` inside a vertical `ScrollView`
resources:
  - title: Optimizing FlatList configuration
    url: https://reactnative.dev/docs/optimizing-flatlist-configuration
    type: read
    free: true
    checkedOn: 2026-12
  - title: FlashList documentation
    url: https://shopify.github.io/flash-list/
    type: read
    free: true
    checkedOn: 2026-12
  - title: FlatList API
    url: https://reactnative.dev/docs/flatlist
    type: read
    free: true
    checkedOn: 2026-12
---

Virtualised lists keep only the visible rows (plus a buffer) mounted. FlashList goes further by recycling row views instead of unmounting them, similar to Android's `RecyclerView` and iOS's `UICollectionView`.

```tsx
const Row = React.memo(({ item }: { item: Contact }) => (
  <View style={s.row}><Text>{item.name}</Text></View>
));

<FlashList
  data={contacts}
  keyExtractor={c => c.id}
  renderItem={({ item }) => <Row item={item} />}
  onEndReached={loadMore}
  onEndReachedThreshold={0.5}
  refreshing={isRefreshing}
  onRefresh={refresh}
  ListEmptyComponent={<EmptyState />}
/>
```

Focus on learning the core mental model first instead of memorizing every API option. A small working screen you build yourself and debug on a simulator teaches far more than skimming ten articles in a row.

Pay special attention to the common mistakes listed above—most bugs in production React Native apps come from state lifecycle timing, unguarded async calls, or skipping edge-case device sizes.

Once the proof task passes cleanly, keep the example in a scratch repository so you can revisit the exact pattern whenever you wire it into a larger project.

### Recap
- Never map long arrays into a ScrollView.
- Stable keys + memoised rows.
- FlashList for large, image-heavy lists.
