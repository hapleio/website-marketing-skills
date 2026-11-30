# Step 4: conversion-funnel

**Decide what counts as success.**

[← Back to the overview](../../README.md) · Previous: [marketing-content](../marketing-content/README.md) · Next: [platform-setup](../platform-setup/README.md)

| Rough time | Saves to | Shared or per slice |
| --- | --- | --- |
| 30–60 minutes | `marketing/04-conversion-funnel.md` | Macro conversion is shared; micro events belong to slices |

## What happens
1. **Define the macro conversion.** Exactly one: the action on your site that leads to revenue, such as a paid sign-up, booked call, quote request or purchase. Vague answers like "engagement" or "traffic" are challenged. You also give a rough value for one conversion, so ad spend can be judged later.
2. **Map the three stages.**

   | Stage | Purpose | Typical pages | Example micro conversions |
   | --- | --- | --- | --- |
   | Problem | Attract the right people | Guides, checklists, problem articles | Lead magnet download, newsletter sign-up |
   | Solution | Show the product as the answer | Solution and comparison pages, case examples, demo | Video play, pricing view, CTA click |
   | Conversion | Turn interest into the macro conversion | Pricing, sign-up, booking or quote page | Form start, then the macro conversion |

   Each page goes into one stage based on its keyword intent: learning, comparing or buying.
3. **Choose micro conversions.** Two or three per stage, each showing real progress. Vanity actions are cut.
4. **Name the events.** Lowercase with underscores, such as `pricing_view` or `booking_complete`, each with its stage, slice ID and trigger.
5. **Define how success is read.** A funnel report from first visit to macro conversion, and the number that matters most: macro conversions per month, then cost per macro conversion once ads run.

## What you get
- The macro conversion and its rough value.
- A funnel map: stages, pages, micro conversions.
- The event list that [platform-setup](../platform-setup/README.md) configures: name, stage, slice ID, trigger, macro or micro.
- Open questions and assumptions to test.

## Why only one macro conversion
Google Ads optimises for whatever you tell it counts. Feed it weak signals and it learns to chase easy actions instead of paying customers, so ads bid on the macro conversion only. Micro conversions are leading signals, never business results.
