---
id: swiftui-networking
title: Networking
kind: learn
stage: core
baseHours: 8
prerequisites:
  - swiftui-swift-concurrency
  - http-and-the-web
lastReviewed: "2026-12-21"
summary: "Networking: URLSession, Codable, errors, caching, pagination, images. Most apps fetch data from an API. Clean, typed networking with proper error states is what makes apps feel reliable instead of fragile."
whyItMatters: Most apps fetch data from an API. Clean, typed networking with proper error states is what makes apps feel reliable instead of fragile.
whatToLearn:
  - "`URLSession` with async APIs; building requests, headers, query items"
  - "`Codable`: `JSONDecoder`, `CodingKeys`, date strategies, nested containers"
  - Typed API clients and error enums; status code handling
  - Loading states with an enum; retry and offline messages
  - "`AsyncImage` and its limits; caching with `URLCache` or your actor"
  - Pagination and pull-to-refresh with `.refreshable`
howToLearn:
  - mode: read
    guidance: Read Apple's "Fetching website data into memory" and "Encoding and decoding custom types".
  - mode: drill
    guidance: Decode 5 messy real JSON payloads (snake_case keys, ISO dates, nested arrays, optional fields) without force unwrapping.
  - mode: build
    guidance: "A generic `APIClient` with a `send<T: Decodable>(_ endpoint:)` method, typed errors and a mock for tests."
proofOfSkill: With Network Link Conditioner set to "100% loss", your app shows a clear error with retry and keeps previously loaded content.
commonMistakes:
  - Decoding with `try?` and silently showing empty screens
  - Doing network calls directly in view bodies
  - Not checking the HTTP status code before decoding
resources:
  - title: Fetching website data into memory
    url: https://developer.apple.com/documentation/foundation/fetching-website-data-into-memory
    type: read
    free: true
    checkedOn: 2026-12
  - title: Encoding and decoding custom types
    url: https://developer.apple.com/documentation/foundation/encoding-and-decoding-custom-types
    type: read
    free: true
    checkedOn: 2026-12
  - title: URLSession
    url: https://developer.apple.com/documentation/foundation/urlsession
    type: read
    free: true
    checkedOn: 2026-12
---

Make `Codable` models match the API exactly at the edge, then map to app models if they differ. Use `keyDecodingStrategy = .convertFromSnakeCase` to avoid writing `CodingKeys` by hand.

```swift
enum APIError: Error { case badStatus(Int), decoding(Error), transport(Error) }

struct APIClient {
  var session: URLSession = .shared
  let decoder: JSONDecoder = {
    let d = JSONDecoder()
    d.keyDecodingStrategy = .convertFromSnakeCase
    d.dateDecodingStrategy = .iso8601
    return d
  }()

  func get<T: Decodable>(_ url: URL) async throws(APIError) -> T {
    let data: Data, response: URLResponse
    do { (data, response) = try await session.data(from: url) }
    catch { throw .transport(error) }
    let code = (response as? HTTPURLResponse)?.statusCode ?? 0
    guard (200..<300).contains(code) else { throw .badStatus(code) }
    do { return try decoder.decode(T.self, from: data) }
    catch { throw .decoding(error) }
  }
}
```

`throws(APIError)` is typed throws (Swift 6). On older toolchains, use plain `throws`.

Focus on learning the core mental model first instead of memorizing every API option. A small working screen you build yourself and debug on a simulator teaches far more than skimming ten articles in a row.

Pay special attention to the common mistakes listed above—most bugs in production SwiftUI apps come from state lifecycle timing, unguarded async calls, or skipping edge-case device sizes.

Once the proof task passes cleanly, keep the example in a scratch repository so you can revisit the exact pattern whenever you wire it into a larger project.

### Recap
- Typed clients and errors at the boundary.
- Always check status codes.
- Model loading/loaded/failed explicitly.
