# Step 5: platform-setup

**Connect and test the tracking.**

[← Back to the overview](../../README.md) · Previous: [conversion-funnel](../conversion-funnel/README.md) · Next: [performance-review](../performance-review/README.md)

| Rough time | Saves to | Shared or per slice |
| --- | --- | --- |
| 2–4 hours | `marketing/05-platform-setup.md` | Accounts and tracking are shared; each slice gets its own ad group |

## What happens
One platform at a time, each confirmed working before the next.

1. **Google Search Console.** Add your domain and verify it through DNS, submit the sitemap, request indexing for priority pages, and list any coverage or mobile errors to fix.
2. **Google Analytics (GA4).** Create the property, install the tag (directly or through Google Tag Manager), add a cookie consent banner and connect it, create every event from step 4 with the exact names, mark the macro conversion as a key event, build the funnel report, and link Search Console. Then trigger every event yourself and watch it arrive.
3. **Google Ads, only after steps 1 and 2 are tested.** Import the macro conversion as the main goal. One campaign per pillar, one ad group per slice named with its slice ID. Phrase and exact match, no broad match at first. Negative keywords from the rejected list plus obviously wrong searches. Each ad group points at its slice's page. Location targeting, your daily cap, and simple bidding until there are enough conversions for automated bidding.
4. **Conversion checks.** The macro conversion is counted one way only, so it isn't double counted. Consent Mode v2 is on (required in the EEA, UK and Switzerland, good practice elsewhere), enhanced conversions are on, and a test conversion shows up in Ads within 24 to 48 hours, attributed to paid search.
5. **First review** after two to four weeks: search queries against slices, funnel drop-off, new negative keywords, and cost per conversion against its value. This runs through [performance-review](../performance-review/README.md), which then offers to schedule the weekly and monthly reviews for you.

## What to bring
- Admin access to your website or site builder.
- Access to your domain's DNS, if the domain is already bought.
- Your Ads budget and a hard daily cap. You set these; the agent never does.

## What you get
- A tested setup checklist.
- The Ads structure: campaigns, ad groups by slice ID, keywords, negatives, landing pages.
- Issues found and their fixes.

## Doing it with a browser
Most of this step happens in Google's web consoles. With browser access, such as the Claude in Chrome extension, the agent can do the clicking alongside you, add the DNS records that verify your domain, and confirm events fire. You still sign in, enter billing details, accept Google's terms and set the budget yourself. Every account is owned by your business account, never a personal or agency one. See [Give your agent a browser](../../README.md#give-your-agent-a-browser-recommended).

Google's menus change often, so exact click paths are confirmed against Google's help pages during setup.
