---
name: marketing-content
description: Writes SEO and marketing pages from a keyword-to-page map, one slice at a time, with meta title, meta description, URL slug, share image brief, H1 and a seven-section page structure built to rank, hold attention and convert. Use after keyword planning, when building or rewriting landing pages, pillar pages or cluster pages. Step 3 of the website marketing workflow.
license: MIT
metadata:
  author: Haple IO
  version: "0.1"
  workflow-step: "3"
---

# Marketing Content

Turn each slice from keyword-planning into a page that ranks, keeps visitors interested and leads to one action. AI drafts; the structure is fixed; the client supplies the proof.

## Inputs
- From usp-builder: USP, customer words, competitive alternatives.
- From keyword-planning: the keyword-to-page map with slice IDs, page types, questions, pillar links and build order.
- The client's real proof: testimonials, numbers, case examples, logos, photos.

## Operating rules
- One page = one query cluster, one audience, one offer, one action.
- Write outcomes, not features. Specific numbers, customer language, no adjectives.
- Never invent testimonials, statistics, client names or results. Leave a clearly marked placeholder.
- A thin sales page will not rank; a bloated SEO page will not convert. Answer the cluster's questions, no more.
- Build one slice at a time, in the build order. Tag every page with its slice ID.
- Use the shared USP as given. If a page shows the USP is wrong, flag it for usp-builder instead of changing it here.

## Step 1: Page brief
Confirm page type, primary keyword, secondary phrases, questions to answer, intent seen in search results, and the one action.

## Step 2: Search appearance
| Element | Rule |
| --- | --- |
| Meta title | 50 to 60 characters, primary keyword near the front, says plainly what the page is |
| Meta description | 120 to 160 characters, states the outcome and the USP, invites the click |
| URL slug | Short, lowercase, primary keyword, hyphens |
| Share image (Open Graph) | Brief for a 1200 x 630 px image: what it shows, text on it, brand colours |
| H1 | One per page, matches or closely aligns with the meta title |

Offer two or three meta title and description options; the client picks.

## Step 3: Page structure
Use H2 and H3 headings in order:
1. Hero: headline matching the search promise, subheadline with the USP, primary call to action.
2. Social proof: logos, short testimonial or a result number.
3. Problem: the pain in the customer's words.
4. Solution: how the product solves it, as outcomes.
5. Proof: case examples, numbers, screenshots or a short demo.
6. Objections and FAQ: the cluster's questions and reasons people say no.
7. Final call to action: repeat the one action.
Internal links: cluster pages link to their pillar; the pillar links to each cluster page.

## Step 4: Make it interesting
- The first screen says what this is, who it is for and why it is different within seconds.
- Short, scannable sections. No walls of text.
- A suggested visual for every section.
- One call-to-action colour, one primary action, repeated.
- Fast and mobile-first.

## Step 5: Proof checkpoint
Before a page is done, list every placeholder and ask the client to fill it with real proof. Flag every claim with no evidence.

## Step 6: Paid traffic pages (optional)
If the slice runs Google Ads, create a separate, shorter landing page for paid traffic. Its headline repeats the ad's promise word for word.

## Output per page
Save each page to marketing/03-pages/<slice-id>.md; read inputs from marketing/01-usp.md and marketing/02-keyword-plan.md (folder layout: see marketing-slices).
- Search appearance: meta title, meta description, URL slug, share image brief, H1.
- Full copy on the seven-section spine, with visual suggestions.
- Internal link list.
- Open placeholders and unsupported claims.
- Slice register update: page URL, status Building, then Live when published.
