# Brand Studio decisions

This is the durable agreement between the learner and agent. Keep it concise and update it only with agreed choices or actual evidence. `Not chosen yet` is a valid status. Persona cards are hypotheses unless supported by real research.

[LEARNING.md](LEARNING.md) holds the short, reviewable record of learner explanations and help received. Keep the brand decisions and implementation evidence here; link rather than duplicate them.

## Current stage

- Stage: Baseline ready to try; brand decisions pending.
- Current feature: `BRAND-001` — first branded storefront and live style guide.
- Status: Pending learner scope agreement.
- Next small decision: Confirm the first slice after trying the neutral storefront.

## Product boundary

The product is the same white T-shirt throughout the comparison. The baseline offers a size selector and temporary demo bag. No real orders, payment, accounts, or persistence. Keep product facts stable between directions; do not add unsupported claims about materials, manufacturing, sustainability, fit, delivery, scarcity, reviews, or sales.

## Audience hypotheses

The primary need guides the page. Give the secondary card one contrasting need to check that same page; keep both cards brief.

| Tiny card                             | Primary audience          | Secondary audience        |
| ------------------------------------- | ------------------------- | ------------------------- |
| Person in a concrete situation        | Not chosen yet            | Not chosen yet            |
| Goal or meaning they seek             | Not chosen yet            | Not chosen yet            |
| Concern before choosing               | Not chosen yet            | Not chosen yet            |
| What the page should help them decide | Not chosen yet            | Not chosen yet            |
| Evidence or assumption                | Assumption; not validated | Assumption; not validated |

## Early brand brief

| Decision                                 | Agreement      |
| ---------------------------------------- | -------------- |
| Brand name                               | 809            |
| One-sentence promise                     | Not chosen yet |
| Primary archetype: the brand's character | Not chosen yet |
| Three voice traits                       | Not chosen yet |
| One example line in this voice           | Not chosen yet |
| Learner's predicted audience effect      | Not chosen yet |

## Visual decision

Compare two small hero previews before building the whole page. Hold the product, headline, supporting copy, and action identical. Use specific real design references and annotate visual choices, intended effect, and risk.

A simple original SVG wordmark is enough. Show small-size and one-color presentations; they may use the same asset when it works.

| Item                                              | Agreement or evidence |
| ------------------------------------------------- | --------------------- |
| Shared headline / support / action                | Not chosen yet        |
| Modernist preview, reference, and annotations     | Not chosen yet        |
| Postmodernist preview, reference, and annotations | Not chosen yet        |
| Chosen direction and reason                       | Not chosen yet        |
| Original SVG logo                                 | Not chosen yet        |
| Monochrome and small-size variants                | Not chosen yet        |
| Logo review at actual use size                    | Not checked yet       |
| Shared palette, typography, spacing, and assets   | Not chosen yet        |

## Ethical persuasion

Choose two applications that help the visitor make a voluntary, informed decision. Record their real implementation and mechanism rather than a principle name alone. Required size selection or validation alone does not establish consistency. Do not invent social proof, scarcity, authority, or product facts.

| Principle      | Actual copy or interaction | Visitor benefit / factual support |
| -------------- | -------------------------- | --------------------------------- |
| Not chosen yet | Not chosen yet             | Not chosen yet                    |
| Not chosen yet | Not chosen yet             | Not chosen yet                    |

## BRAND-001 — first branded storefront and live style guide

**Scope:** turn the working neutral storefront into the chosen brand's first coherent page. Keep the existing size selector and demo bag usable. Do not add checkout or all future features.

Keep when:

- The learner has chosen the audience hypotheses, brief, visual direction, and logo; the page visibly expresses those choices.
- Two annotated hero directions compare modernist/postmodernist thinking with the same content and real source links.
- The selected SVG logo works at small size and in one color; the presentations may share one asset.
- The storefront and live style guide share CSS variables, typography, components, and assets; they do not drift into separate identities.
- Two ethical persuasion applications are visible and their claims are supportable.
- Prepared checks pass, the agent has reviewed the slice and discussed one actual check, and the learner has reported a browser impression plus keyboard/mobile observations.
- The issue, branch, commit, and PR explain this feature in the learner's repository; agreed decisions and actual evidence are saved here. The learner has approved keeping and merging the change, and the merge into `main` is verified. Publishing is a separate choice.

## Evidence

Write a short result and link only evidence that exists. A passing browser check is evidence for its assertions, not customer research or proof of full accessibility.

| Spec ID   | Files           | Issue / PR      | Actual checks and observations            |
| --------- | --------------- | --------------- | ----------------------------------------- |
| BRAND-001 | Not changed yet | Not created yet | Not run yet; learner observations pending |

## Later

No follow-up is selected. After keeping `BRAND-001`, choose one next cycle: perhaps a brand story, a supported fit guide, or richer demo-bag behavior. Agree its scope and add one new spec ID at that time.

## SIZE-001 — provisional size finder

- Issue: [#10 — Replace the style guide nav with a size finder](https://github.com/GuilbertH19/is117-brand-studio/issues/10).
- Customer-facing navigation now links to `public/size-finder.html` instead of the live style guide. The live style guide file remains in the project as an internal course artifact.
- The helper asks for a shopper's usual T-shirt size and preferred fit (closer, regular, or relaxed). It suggests a one-step adjustment within the available S–XL range and can carry the suggestion back to the product size selector without adding anything to the demo bag.
- Height and weight are not collected or used. They do not establish garment dimensions, and the 809 demo has no verified garment size chart. The result is explicitly a general starting point, not an official 809 fit recommendation.
- Files: `public/size-finder.html`, `public/size-finder.js`, `public/styles.css`, `public/index.html`, `public/shop.js`, `public/research.html`, `public/studio.html`, `public/styleguide.html`, and `tests/browser/studio.spec.js`.
- Checks: Full `npm run check` passed in GitHub Actions run [#26](https://github.com/GuilbertH19/is117-brand-studio/actions/runs/48569535153). The feature was merged in PR [#11](https://github.com/GuilbertH19/is117-brand-studio/pull/11) and published by Actions run [#27](https://github.com/GuilbertH19/is117-brand-studio/actions/runs/48569938279).

## DESIGN-002 — 809 retail redesign

- Issue: [#12 — Redesign the 809 storefront as a polished retail experience](https://github.com/GuilbertH19/is117-brand-studio/issues/12).
- Storefront direction: restrained editorial retail layout, open white space, black typography, fine neutral dividers, oversized sans-serif headline with a serif italic accent, and a custom transparent white-shirt illustration.
- Customer-facing navigation is limited to Shop and Find your size; the course Studio, Research, and style-guide pages remain in the repository but are not presented as shopping destinations.
- The product remains a single white T-shirt with S–XL demo choices, a clearly labeled fictional sample price, and no checkout/payment. The bag still resets when the page reloads.
- The size helper matches the new visual system and retains the provisional usual-size/preferred-fit suggestion. It does not collect weight or claim an official 809 size fit because verified garment measurements are unavailable.
- Files: `public/index.html`, `public/storefront.css`, `public/size-finder.html`, `public/assets/white-shirt.svg`, `public/shop.js`, `tests/browser/studio.spec.js`, and `tests/browser/development.spec.js`.
- Validation and deployment: Pending on branch `design-002-809-editorial-refresh`.

## Review 1 — T-shirt research record

- Research page: [public/research.html](public/research.html) (linked from the demo storefront navigation).
- Research stylesheet: [public/research.css](public/research.css).
- Storefront: [public/index.html](public/index.html). This is a classroom demo only; it does not take orders or payments.
- Repository: https://github.com/GuilbertH19/is117-brand-studio.
- Research issue: [#5 — Verify competitor research and publish the research page](https://github.com/GuilbertH19/is117-brand-studio/issues/5).
- Related decision issue: [#1 — Confirm the target audience and early brand brief](https://github.com/GuilbertH19/is117-brand-studio/issues/1).
- Pull request: [#6 — Add T-shirt competitor research page](https://github.com/GuilbertH19/is117-brand-studio/pull/6).
- Sources checked: official UNIQLO, Hanes, and Everlane product pages on December 2, 2026. The research page records the displayed price/stock snapshots and links each original source.
- Design connection: the comparison proposes a clear, practical product layout with visible sizing and verified product details. The two audience profiles and recommended everyday-student direction remain hypotheses, not confirmed learner choices or customer findings.
- Peer response: not yet received. Dedicated peer-review issue: [#7 — Record an actual classmate review of the T-shirt research](https://github.com/GuilbertH19/is117-brand-studio/issues/7). A classmate still needs to open an original source, explain who they think the page serves, and provide actual feedback.
- Publication: not yet verified. PR #6 is open for review; GitHub Pages publication depends on review, merge, and the repository's Pages configuration.
- AI use: this page and its first draft were prepared with AI assistance. The learner should review the sources, correct the wording, and add their own observations before submission.
