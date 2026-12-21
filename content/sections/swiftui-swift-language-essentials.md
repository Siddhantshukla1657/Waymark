---
id: swiftui-swift-language-essentials
title: Swift language essentials
kind: learn
stage: foundations
baseHours: 6
prerequisites:
  - swiftui-xcode-and-the-apple-toolchain
lastReviewed: "2026-12-21"
summary: "Swift language essentials: Optionals, value types, enums, protocols, closures, generics. SwiftUI leans heavily on Swift features: value types, protocols, result builders, generics and property wrappers. Without them SwiftUI code looks like magic."
whyItMatters: "SwiftUI leans heavily on Swift features: value types, protocols, result builders, generics and property wrappers. Without them SwiftUI code looks like magic."
whatToLearn:
  - "`let`/`var`, type inference, strings, collections, control flow, `switch` with pattern matching"
  - "Optionals: `if let`, `guard let`, `??`, optional chaining; why force unwrap is a crash"
  - "Structs vs classes: value vs reference semantics, `mutating`, copy-on-write"
  - Enums with associated values and raw values; `CaseIterable`
  - Protocols, extensions, protocol-oriented design; `some` vs `any`
  - Closures, trailing closure syntax, `@escaping`, capture lists
  - Generics; error handling with `throws`, `do/try/catch`, `Result`
howToLearn:
  - mode: read
    guidance: Read "A Swift Tour" and the chapters on Optionals, Structures and Classes, Enumerations, Protocols in The Swift Programming Language.
  - mode: drill
    guidance: Do 20 exercises in a Swift Playground (or Swift Playgrounds on iPad) with zero force unwraps.
  - mode: build
    guidance: "A command-line library manager in Swift: `Book` struct, `Genre` enum, a `Library` with filtering, sorting and a throwing `checkout` function."
proofOfSkill: Explain with a code example why changing a copy of a struct does not affect the original but a class does, and when you would choose each.
commonMistakes:
  - Using `!` to unwrap optionals from user input or network data
  - Defaulting to classes like in Java; Swift prefers structs
  - Strong reference cycles from closures capturing `self` in classes
resources:
  - title: The Swift Programming Language
    url: https://docs.swift.org/swift-book/documentation/the-swift-programming-language/
    type: read
    free: true
    checkedOn: 2026-12
  - title: "Hacking with Swift: 100 Days of SwiftUI"
    url: https://www.hackingwithswift.com/100/swiftui
    type: drill
    free: true
    checkedOn: 2026-12
  - title: Swift.org Getting started
    url: https://www.swift.org/getting-started/
    type: read
    free: true
    checkedOn: 2026-12
---

Swift prefers value types. Structs and enums are copied on assignment, so state cannot be changed behind your back. SwiftUI views are structs for exactly this reason: they are cheap descriptions you recreate freely.

```swift
enum Status { case idle, loading, loaded([Book]), failed(Error) }

struct Book: Identifiable, Hashable {
  let id = UUID()
  var title: String
  var rating: Int?
}

func average(_ books: [Book]) -> Double? {
  let ratings = books.compactMap(\.rating)
  guard !ratings.isEmpty else { return nil }
  return Double(ratings.reduce(0, +)) / Double(ratings.count)
}

if let avg = average(shelf) { print("Average \(avg)") }
```

Focus on learning the core mental model first instead of memorizing every API option. A small working screen you build yourself and debug on a simulator teaches far more than skimming ten articles in a row.

Pay special attention to the common mistakes listed above—most bugs in production SwiftUI apps come from state lifecycle timing, unguarded async calls, or skipping edge-case device sizes.

Once the proof task passes cleanly, keep the example in a scratch repository so you can revisit the exact pattern whenever you wire it into a larger project.

### Recap
- Unwrap optionals safely; never assume.
- Structs by default, classes when you need shared identity.
- Enums with associated values model state precisely.
