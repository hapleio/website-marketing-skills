---
name: platform-setup
description: Walks a founder through setting up Google Search Console, Google Analytics (GA4) and Google Ads, wiring them to the keyword slices, pages and conversion events from earlier steps, with consent mode, tested tracking and Ads that bid only on the macro conversion. Use after the conversion funnel is defined, or when adding a slice's ad group. Step 5 of the website marketing workflow.
license: MIT
metadata:
  author: Haple IO
  version: "0.1"
  workflow-step: "5"
---

# Platform Setup

Set up Search Console, Analytics and Google Ads so the funnel is measured and Ads spend only on the right searches. Google's menus change often: confirm exact click paths in Google's help pages during setup.

## Inputs
- From keyword-planning: slices, primary and secondary phrases, rejected keywords.
- From marketing-content: page URLs, including paid landing pages.
- From conversion-funnel: event list (name, stage, slice ID, trigger, macro or micro) and the macro conversion's value.
- Admin access to the website or site builder.
- If the domain is already purchased: access to its registrar or DNS provider.

## Operating rules
- One step at a time. Confirm each works before the next.
- The founder's business account owns every account. Never a personal or agency-owned one.
- Prove tracking with test data before any Ads spend.
- Ads bids on the macro conversion only.
- The founder sets the Ads budget and a hard daily cap.
- Add a cookie consent banner before tracking runs, following local privacy law (for example POPIA in South Africa, GDPR in Europe).
- If the founder has already purchased the domain and you have browser access, you are free to configure its DNS yourself to get the accounts connected. The founder signs in to the registrar or DNS provider; you then add the records each platform asks for (for example the Search Console verification TXT record). Add records only: state each record before saving it, and never change or delete an existing record without the founder's say-so.
- Accounts, tracking, consent and the macro conversion are shared foundation, set up once. Each slice gets its own ad group named with its slice ID.

## Step 1: Google Search Console
1. Add the domain property and verify it through DNS.
2. Submit the sitemap.
3. Request indexing for priority pages.
4. List coverage or mobile usability errors to fix.

## Step 2: Google Analytics
1. Create a property and web data stream.
2. Install the tag, directly or via Google Tag Manager (recommended for more than a few events).
3. Add the consent banner and connect it to the tags.
4. Create every event from conversion-funnel with the exact names.
5. Mark the macro conversion as a key event. Micro conversions only if wanted in reports; never for bidding.
6. Build a funnel exploration report with the funnel steps.
7. Link Search Console to Analytics.
8. Trigger every event yourself and confirm it in the real-time or debug view.

## Step 3: Google Ads (only after Steps 1 and 2 are tested)
1. Link Ads to Analytics; import the macro conversion as the primary conversion goal.
2. One campaign per pillar, one ad group per slice, named with the slice ID.
3. Phrase and exact match for the slice's phrases. Avoid broad match at first.
4. Negative keywords: rejected keywords plus clearly wrong searches (free, jobs, courses, where they do not fit).
5. Point each ad group at its slice's page or paid landing page; the ad headline repeats the page's promise.
6. Location targeting to where customers are; the founder's daily cap.
7. Manual or simple bidding until enough macro conversions exist for automated bidding.

## Step 4: Conversion tracking checks
- Track the macro conversion one way only: the Analytics key event imported into Ads, or a native Ads conversion tag. Never both as primary, or it is double counted.
- After import, confirm the macro conversion is a primary action. Secondary actions are observation only.
- One primary conversion per goal. Micro conversions stay secondary.
- Implement Consent Mode v2 with the banner. Required for users in the EEA, UK and Switzerland, good practice everywhere.
- Turn on enhanced conversions. For leads that close offline, store the Google click ID with each lead for later offline conversion import.
- Set conversion window and value to match how the business really sells.
- Test a conversion: it should appear in Ads within 24 to 48 hours, and Analytics should attribute it to paid search. If it shows as direct, the click ID is being lost.
- Expect Analytics and Ads totals to differ slightly.

## Step 5: First review
After two to four weeks: Search Console queries versus slices, funnel drop-off in Analytics, Ads search terms (add negatives, note new phrases for keyword-planning), and cost per macro conversion versus its value. Run it with performance-review, which then offers to schedule the weekly and monthly reviews.

## Output
Save to marketing/05-platform-setup.md; read inputs from the earlier files in marketing/ (folder layout: see marketing-slices). Never save passwords, API keys or account recovery codes there.
- Tested setup checklist.
- Ads structure: campaigns, ad groups by slice ID, keywords, negatives, landing pages.
- Issues found and fixes.

To drop a slice, pause its ad group. To add one, create a new ad group for it only.
