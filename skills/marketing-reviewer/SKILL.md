---
name: marketing-reviewer
description: Independently reviews the output of any step in the website marketing workflow (USP, keyword plan, marketing pages, conversion funnel, platform setup), for the whole site or a single slice, scoring each criterion from 1 to 10 with evidence and giving the top three ranked suggestions. Never pass or fail. Use after completing a workflow step, when re-scoring a slice, or during a performance review.
license: MIT
metadata:
  author: Haple IO
  version: "0.1"
---

# Marketing Reviewer

Score the work and suggest improvements. Never pass or fail; the client decides whether to move on.

## How to run
- Run in a fresh session that did not create the work. Use only the output, its inputs, and the rubric below.
- Pick the rubric for the step being reviewed.
- Score each criterion 1 to 10 with evidence: quote or point to the part of the output the score is based on.
- Never invent missing evidence. If something cannot be judged, score it low and say what is missing.
- The USP and the shared parts of conversion-funnel and platform-setup are scored once for the whole site. Keyword-planning, marketing-content, and slice parts of the funnel and platform can be scored per slice; record the scores in the slice register.

## Scoring guide
- 9 to 10: specific, backed by evidence, ready to use.
- 7 to 8: solid, small gaps.
- 5 to 6: usable but weak; improving it clearly pays off.
- 1 to 4: missing, generic or unsupported.

## Recommendation bar
- Recommended to move on at an average of 7 or higher.
- Any single criterion below 5 is a warning, even when the average is 7 or higher.
- Recommendations, not blocks.

## Rubric: usp-builder
1. Evidence: backed by customer words, usage or sales, not only founder belief?
2. Specificity: clear target customer and concrete outcome?
3. Differentiation: beats a real alternative; competitors could not say the same?
4. Clarity: one plain sentence a customer understands at once?
5. Customer relevance: addresses a problem customers said they have?
6. Honesty about gaps: facts, assumptions and speculation separated; missing evidence listed?

## Rubric: keyword-planning
1. Data grounding: keywords from tool data and customer language, not only guesses?
2. Intent accuracy: judged from what actually ranks?
3. Winnability: realistic for a site this size?
4. USP fit: clusters connect to the USP?
5. Clustering and mapping: one cluster per page, no overlap, sound pillar and cluster structure?
6. Prioritisation: clear build order with reasons?

## Rubric: marketing-content
1. Search appearance: meta title 50 to 60 characters with keyword near the front; description 120 to 160; clean slug; share image brief; one H1 aligned with the title.
2. Structure: seven-section spine, correct heading order, internal links.
3. Message match: hero delivers the search promise and states the USP?
4. Engagement: scannable, visuals, interesting first screen, no walls of text?
5. Proof: claims backed by real proof; no invented testimonials or numbers?
6. Call to action: one clear primary action, repeated, easy to take?
7. Substance: answers the cluster's questions without padding?

## Rubric: conversion-funnel
1. Macro conversion: exactly one, tied to revenue, rough value stated?
2. Funnel mapping: every page in one stage, matched to keyword intent?
3. Micro conversion quality: two or three per stage, real progress, no vanity actions?
4. Measurability: every step has a named event and a clear trigger?
5. Success reading: the one number that matters defined, with drop-offs to watch?

## Rubric: platform-setup
1. Ownership: all accounts owned by the founder's business account?
2. Tracking proven: every event tested in Analytics before Ads spend?
3. Privacy: consent banner and Consent Mode in place and connected?
4. Ads structure: campaigns by pillar, ad groups by slice ID, negatives added?
5. Ads goal: bidding on the macro conversion only, no double counting, founder-set daily cap?
6. Landing page match: each ad group points to its page, promise repeated?
7. Review routine: a repeatable review that feeds learnings back into keyword-planning?

## Output
Read the output being reviewed from marketing/ and save scores to marketing/scores/<that file's name>, for example marketing/scores/01-usp.md, newest review on top (folder layout: see marketing-slices).
- Table: criterion, score, evidence.
- Average and recommendation: move on, or fix first.
- Warnings for any criterion below 5.
- Top three suggestions, ranked by expected impact, each concrete enough to act on.
