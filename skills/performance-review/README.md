# Step 6: performance-review

**Keep improving, one slice at a time.**

[← Back to the overview](../../README.md) · Previous: [platform-setup](../platform-setup/README.md)

| Rough time | Saves to | Shared or per slice |
| --- | --- | --- |
| About 15 minutes a week, plus a monthly review | `marketing/06-reviews/YYYY-MM-DD.md` and `marketing/06-reviews/decision-log.md` | Per slice, with shared problems flagged separately |

## Weekly health check
1. Tracking: are all events still firing? Any sudden drop to zero?
2. Ad spend: on budget, no runaway campaigns, cost per conversion in a sane range.
3. Search terms: irrelevant searches added as negative keywords; promising new phrases noted for step 2.
4. Search Console: new errors, pages dropped from the index, sudden falls in clicks.
5. Anything unusual is noted to watch. It only acts now if something is broken or wasting money.

## Monthly review
1. Read the funnel per stage and per slice, and find the biggest drop-off compared with last month.
2. Trace each problem back to the step that caused it:

   | Symptom | Go back to |
   | --- | --- |
   | Few impressions | keyword-planning, platform-setup |
   | Shown but rarely clicked | marketing-content (meta title and description) |
   | Clicked but visitors leave quickly | marketing-content |
   | Engaged but no conversions | usp-builder, marketing-content |
   | Conversions but no real sales | conversion-funnel, usp-builder |
   | Ad spend, no conversions | keyword-planning, platform-setup |

3. Re-score only the outputs linked to the biggest problems with [marketing-reviewer](../marketing-reviewer/README.md).
4. Recommend keep, drop, add or change for each item, with evidence and expected effect. You decide.

## Fix prompts
Weak slices are marked Needs fix in the register, and each gets a ready-to-paste prompt for a new session. The prompt carries the slice's page, keywords, ad group, the problem and its evidence, and says which step to start from. A fix starts where the problem began, not always at step 1, and never changes the shared foundation without flagging it. If most slices are weak at once, the problem is probably shared (USP, macro conversion or tracking) and it says so instead.

## Scheduling the reviews
After the first review, it offers to schedule the weekly check (Monday morning) and the monthly review (first Monday). It asks before creating anything and uses the best option your agent has:
1. The agent's own scheduler, if it has one. Claude Code, for example, can run prompts on a schedule.
2. The agent's command-line mode on a timer: cron, Task Scheduler or a scheduled GitHub Actions workflow.
3. A calendar reminder with the exact prompt to paste.

A scheduled run has no browser open, so it can only pull your Search Console, Analytics and Ads numbers if the agent has API or connector access to them. Without that, the run prepares the review and asks you for the numbers next time you open a session; the skill tells you which you're getting. Scheduled runs only write the review and fix prompts: they never change ads, budgets or pages by themselves. What was scheduled, and how to turn it off, is recorded in `marketing/README.md`.

## What you get
- Weekly: fixes made and things to watch.
- Monthly: funnel numbers against last month, the biggest drop-off, a decision table, the top three actions, and fix prompts for weak slices.
- A running decision log.

## Rules it follows
- Small numbers are noise: nothing is dropped or changed on a few days of data.
- One change per page or ad group at a time.
- Broken or missing tracking is fixed before anything else.
