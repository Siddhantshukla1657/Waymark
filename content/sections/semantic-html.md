---
id: semantic-html
title: Semantic HTML and document structure
kind: learn
stage: foundations
baseHours: 6
prerequisites:
  - http-and-the-web
lastReviewed: "2026-12-16"
summary: Structure web pages using meaningful landmarks, headings, forms, and native interactive elements instead of nested divs.
whyItMatters: Semantic HTML gives you keyboard navigation, screen-reader landmarks, and SEO structure for free before writing a single line of CSS or JavaScript.
whatToLearn:
  - Document landmarks (header, nav, main, article, aside, footer)
  - Logical heading hierarchy (one h1, never skipping levels for visual size)
  - Native forms, labels, fieldsets, and input types (email, number, date)
  - Links (<a>) for navigation vs buttons (<button>) for actions
howToLearn:
  - mode: read
    guidance: Read MDN's Structuring content with HTML guide and landmark element reference.
  - mode: build
    guidance: Build a multi-section personal CV or article page with zero CSS, confirming it reads clearly top-to-bottom.
proofOfSkill: Author a valid HTML5 page featuring a skip link, semantic landmarks, a form with explicit label associations, and a data table with thead/th scope attributes.
commonMistakes:
  - Using clickable div elements instead of native button or a tags, breaking keyboard Tab access
  - Choosing h2 or h4 purely for font size instead of document outline order
  - Putting placeholder text instead of a real label element
resources:
  - title: MDN — Structuring Content with HTML
    url: https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content
    type: read
    free: true
    checkedOn: "2026-12"
  - title: web.dev — Learn HTML
    url: https://web.dev/learn/html
    type: read
    free: true
    checkedOn: "2026-12"
---

HTML is not a styling language; it is the structural skeleton of every web page. Browsers, search engines, and screen readers rely on element tags to understand what a page contains. Using `<nav>`, `<main>`, `<article>`, and `<footer>` gives assistive technology instant jump points across your interface.

The single biggest habit to build early is picking the right interactive element. Use `<a href="...">` whenever activating it navigates to a URL; use `<button type="button">` whenever it triggers an in-page action like toggling a menu or submitting a form. Native buttons handle `Enter`, `Space`, `Tab` focus, and disabled states automatically without custom JavaScript.

Treat form inputs with equal care. Every `<input>` needs an explicit `<label for="...">` so clicking the label focuses the input and screen readers announce what the field expects.

```html
<label for="weekly-hours">Hours per week</label>
<input id="weekly-hours" type="number" min="1" max="80" required />
```

### Recap
- Use landmarks (`main`, `nav`, `header`, `footer`) and strict heading order (`h1` -> `h2` -> `h3`).
- Use `<a>` for navigation and `<button>` for actions—never `<div onClick>`.
- Pair every form control with an explicit `<label>` and native HTML validation attributes.
