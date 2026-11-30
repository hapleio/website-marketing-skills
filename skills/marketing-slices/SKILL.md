---
name: marketing-slices
description: Defines the modular slice model for website marketing (shared foundation versus slices of keyword cluster, page, events, ad group, performance and scores), the slice ID format and the slice register. Use whenever creating, adding, fixing, dropping or tracking a keyword slice, or when any other website marketing workflow skill refers to the slice register.
license: MIT
metadata:
  author: Haple IO
  version: "0.1"
---

# Marketing Slices

Organise all marketing work in modular slices, so one slice can be fixed, dropped or added without touching the rest.

## Two layers
| Layer | Holds | Owned by | Changing it affects |
| --- | --- | --- | --- |
| Shared foundation | USP, competitive alternatives, macro conversion and its value, account ownership, tracking and consent setup | usp-builder, conversion-funnel, platform-setup | Every slice |
| Slice | One keyword cluster, its page, its micro events, its ad group, its performance and its scores | keyword-planning to performance-review | Only that slice |

A change to the shared foundation is never made inside a slice session. Flag it and handle it as its own session.

## A slice contains
- Keywords: primary and secondary phrases, intent, score (keyword-planning).
- Page: URL, page type, pillar, meta title and description (marketing-content).
- Events: micro conversion events on that page (conversion-funnel).
- Ads: ad group, keywords, negatives, landing page (platform-setup).
- Performance: impressions, clicks, micro and macro conversions, cost (performance-review).
- Scores: latest rubric scores (marketing-reviewer).

## Slice ID
Pillar short name, then cluster short name, lowercase, joined by hyphens, for example pricing-compare-agencies. Every skill tags its output with it. The ID never changes; a dropped slice is marked Retired, not deleted.

## Slice register
Keep one register file (for example slice-register.md or a spreadsheet) in the project, one row per slice:

| Slice ID | Pillar | Primary keyword | Page URL | Funnel stage | Micro events | Ad group | Status | Latest scores | Last reviewed |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |

Status values: Planned, Building, Live, Needs fix, Retired.

## Add, fix, drop
- Add: run keyword-planning for one new cluster, then marketing-content, conversion-funnel (micro events only) and platform-setup (ad group only) for that slice, then add the row.
- Fix: performance-review generates a slice fix prompt that starts at the skill where the problem began and runs forward.
- Drop: mark Retired, pause its ad group, redirect or remove its page, keep the row for history.
