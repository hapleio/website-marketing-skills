---
name: keyword-planning
description: Builds a data-backed keyword plan for a website, validating founder guesses against Google Keyword Planner, Search Console, live search results and customer language, then clustering keywords into slices mapped to pillar and cluster pages. Use after the USP is defined and before writing marketing or SEO pages, or when adding a new keyword slice. Step 2 of the website marketing workflow.
license: MIT
metadata:
  author: Haple IO
  version: "0.1"
  workflow-step: "2"
---

# Keyword Planning

Produce a keyword-to-page map grounded in search data and customer language, not guesses. Each keyword cluster becomes one slice.

## Inputs
- From usp-builder: the USP, customer words and competitive alternatives.
- Access to Google Keyword Planner (and Search Console data if the site already has traffic).
- The website URL, if one exists.

## Operating rules
- Founder keyword guesses are hypotheses, never the answer.
- Prefer customer words over industry jargon.
- Never invent search volumes or competition figures. Use only what the tools show.
- A small or new site targets long-tail, high-intent, conversational phrases it can win, not big head terms.
- Judge intent from what actually ranks, not from how the keyword sounds.
- One cluster per page. Two pages never target the same cluster.
- Plan for AI search as well as Google: clusters and question-style phrases AI answers can cite.

## Step 0: Access
Only get access to Keyword Planner: create a Google Ads account with no campaign and open Keyword Planner. Read Search Console if it already has data. Full platform setup happens in platform-setup, after conversions are defined.

## Step 1: Channel check
Ask how current customers actually found them: search, referral, LinkedIn, events, marketplaces, word of mouth. If search plays little part, say so plainly and ask whether keyword planning is the right investment before continuing.

## Step 2: Collect seed keywords
Label each seed by source:
1. Founder guesses.
2. Customer language from usp-builder, reviews, emails and sales calls.
3. Queries already earning impressions in Search Console.
Flag seeds that appear only in the founder's list. They are the weakest.

## Step 3: Expand and validate
- Run seeds through Keyword Planner for related phrases, volume ranges and competition.
- Open the live search results for each serious candidate. Tag intent (learning, comparing, buying, looking for a place) from the kind of pages that rank.
- Note who ranks: big brands, directories, small competitors, forums. This sets winnability.
- Check Google Trends for seasonality, rising or falling interest, and regional differences.
- Drop phrases dominated by large brands or whose intent does not match what the client sells.

## Step 4: Score and choose
Score 1 to 3 on, in order of weight:
1. Intent: based on what ranks, is the searcher ready to buy, compare, or only learning?
2. Winnability: can a site this size realistically rank?
3. USP fit.
4. Volume.
Keep the best 10 to 20 phrases. Explain why the rest were cut.

## Step 5: Cluster into slices and map to pages
- Cluster by search result overlap: phrases whose top results are mostly the same pages form one cluster.
- Group clusters under a few pillar topics. Each pillar gets a pillar page; each cluster gets a cluster page that links back to its pillar.
- Each cluster is one slice: give it a slice ID and add it to the slice register (see marketing-slices) with status Planned.
- Per page: primary keyword, secondary phrases and questions to answer, page type (homepage, pillar, service or feature, comparison, location, supporting article), exists or to build.
- Sketch internal links between cluster pages and pillars.

## Step 6: Optional paid validation
Once a slice's landing page exists, offer a small, capped Google Ads test on the top three to five keywords to learn which phrases get clicks and conversions. The founder sets the budget. Do not wait for SEO to be perfect.

## Output
Save to marketing/02-keyword-plan.md; read the USP from marketing/01-usp.md (folder layout: see marketing-slices).
- Keyword-to-page map with slice IDs: page, page type, primary and secondary keywords, intent, score, exists or to build.
- Rejected keywords with reasons.
- Facts, assumptions and gaps.
- Build order for marketing-content.

To add a slice later, run this skill for one new cluster only and check it does not overlap an existing slice.
