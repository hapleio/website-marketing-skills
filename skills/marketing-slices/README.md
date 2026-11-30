# marketing-slices

**The model that keeps the work modular.**

[← Back to the overview](../../README.md)

Every other skill refers to this one. It doesn't produce a deliverable of its own; it defines how the work is organised so one part can change without breaking the rest.

## Two layers
| Layer | Holds | Changing it affects |
| --- | --- | --- |
| Shared foundation | USP, competitive alternatives, macro conversion and its value, account ownership, tracking and consent | Every slice |
| Slice | One keyword cluster, its page, its micro events, its ad group, its performance and its scores | Only that slice |

A change to the shared foundation is never made inside a slice session. It's flagged and handled in its own session.

## Slice IDs
Pillar short name, then cluster short name, lowercase, joined by hyphens: for example `pricing-compare-agencies`. Every skill tags its output with it. The ID never changes, and a dropped slice is marked Retired rather than deleted.

## The slice register
One file, `marketing/slice-register.md`, with one row per slice: slice ID, pillar, primary keyword, page URL, funnel stage, micro events, ad group, status, latest scores, last reviewed.

Statuses: Planned, Building, Live, Needs fix, Retired.

## Add, fix, drop
- **Add:** run keyword-planning for one new cluster, then marketing-content, conversion-funnel (micro events only) and platform-setup (ad group only) for that slice, then add the row.
- **Fix:** performance-review writes a fix prompt that starts at the step where the problem began and runs forward.
- **Drop:** mark it Retired, pause its ad group, redirect or remove its page, and keep the row for history.

## Where files live
All outputs go in `marketing/` at your project root; see the [folder layout in the README](../../README.md#getting-started). If your project already keeps these files elsewhere, or you name another folder, the skills use that instead.
