```
▌     ▜     ▘    ▗▘  ▌ ▘▜ ▜   ▝▖
▛▌▀▌▛▌▐ █▌  ▌▛▌  ▐ ▛▘▙▘▌▐ ▐ ▛▘ ▌
▌▌█▌▙▌▐▖▙▖▗ ▌▙▌  ▐ ▄▌▛▖▌▐▖▐▖▄▌ ▌
    ▌            ▝▖           ▗▘
     ▌   ▘▗            ▌   ▗ ▘
▌▌▌█▌▛▌▛▘▌▜▘█▌▄▖▛▛▌▀▌▛▘▙▘█▌▜▘▌▛▌▛▌
▚▚▘▙▖▙▌▄▌▌▐▖▙▖  ▌▌▌█▌▌ ▛▖▙▖▐▖▌▌▌▙▌
                                ▄▌
```

# Website Marketing Skills (v0.1, untested draft)

By Haple IO. A set of Agent Skills (SKILL.md open standard) that walk a founder from a clear USP to tested, measured marketing pages, organised in modular slices.

## The problem
Most founders market their website on guesses: a value proposition nobody tested, keywords that sound right, pages written before anyone checked what people search for, and ads switched on before a conversion was ever defined or tracked. Money gets spent and nobody can say which page, keyword or ad earned it, or what to fix first.

## What you end up with
Run the six steps in order and you have:
- One USP, in one sentence, backed by customer evidence rather than founder belief.
- A keyword-to-page map built from Keyword Planner, Search Console and live search results.
- Marketing pages written to rank and convert, each with one audience, one offer and one action.
- One macro conversion (the action that earns money) plus named micro events for every funnel stage.
- Search Console, Analytics and Google Ads set up, tested, and bidding only on the macro conversion.
- A weekly and monthly review routine that traces each problem back to the step that caused it.

The skills interview and challenge you. They never invent customer data, search volumes or testimonials; they ask you for real proof and mark what is still an assumption.

## How it works: slices
Work is split into a shared foundation (USP, macro conversion, accounts, tracking) and slices. A slice is one keyword cluster with its page, its micro events, its ad group, its performance and its scores. One slice can be added, fixed or dropped without touching the rest. A single slice register file in your project tracks them all.

## Run order
| Step | Skill | Rough time | You get |
| --- | --- | --- | --- |
| 1 | [usp-builder](skills/usp-builder/README.md) | 1–2 h | One-sentence USP backed by customer evidence |
| 2 | [keyword-planning](skills/keyword-planning/README.md) | 2–3 h | Keyword-to-page map; each cluster is a slice |
| 3 | [marketing-content](skills/marketing-content/README.md) | 1–2 h per page | Page copy, meta tags and a list of proof to fill in |
| 4 | [conversion-funnel](skills/conversion-funnel/README.md) | 30–60 min | One macro conversion and named tracking events |
| 5 | [platform-setup](skills/platform-setup/README.md) | 2–4 h | Search Console, Analytics and Google Ads, tested |
| 6 | [performance-review](skills/performance-review/README.md) | 15 min a week | What to keep, drop or fix, per slice |
| + | [marketing-reviewer](skills/marketing-reviewer/README.md) | 15 min per step | 1–10 scores and the top three fixes |
| + | [marketing-slices](skills/marketing-slices/README.md) | used by all | The slice register every step updates |

Times are rough estimates for one site and its first slice. Expect about a day of sessions to get from nothing to live tracking, spread over a few days because some steps wait on you (customer quotes, account access, DNS).

Click a skill name for what it does, what to bring and what you get.

## Install
Run the haple.io installer and pick the skills you want (all are selected by default):

```bash
npx website-marketing-skills
```

List the skills, install specific ones, or install everything without prompts:

```bash
npx website-marketing-skills list
npx website-marketing-skills --skill usp-builder keyword-planning
npx website-marketing-skills --all
```

Add `-g` to install for your user instead of the project, `-a claude-code` to target one agent, or `--help` for all options. The installer uses the open [Skills CLI](https://github.com/vercel-labs/skills) under the hood, so you can also use that directly:

```bash
npx skills add hapleio/website-marketing-skills
npx skills add hapleio/website-marketing-skills --skill usp-builder
```

Manual install: copy `skills/<name>/` into `.claude/skills/` (Claude Code) or your agent's skills folder. Keep each SKILL.md inside its folder.

Prerequisites: Node 20+ for npx, plus Google Search Console, Analytics and Ads access for steps 5–6.

## Getting started
1. Install the skills in the project that holds your website (or an empty folder if there is no site yet).
2. Gather real material first: customer reviews, emails, sales notes, your current homepage text, and why lost prospects said no.
3. Start a session and say: "Run usp-builder for my website." Answer its questions one at a time.
4. Open a fresh session and say: "Run marketing-reviewer on the USP output." Fix what scores low.
5. Continue down the run order, one step per session, reviewing after each.

Every step saves its output in `marketing/` at the project root, and later steps read from there:

```
marketing/
  README.md                index of steps done
  slice-register.md        one row per slice
  01-usp.md … 05-platform-setup.md
  03-pages/<slice-id>.md   one file per page
  06-reviews/              dated reviews and the decision log
  scores/                  marketing-reviewer scores
```

These files hold customer quotes, conversion values and ad budgets. If your project repo is public, add `marketing/` to `.gitignore`.

For agents: each skill lists its own inputs, operating rules, steps and output. Read the previous step's output and the slice register before starting, and tag everything with its slice ID.

## Give your agent a browser (recommended)
Steps 2, 5 and 6 happen inside Google's web consoles: Keyword Planner, Search Console, Analytics and Google Ads. Without browser access the agent can only tell you where to click and wait for you to paste results back. With it, the agent can open the consoles, do the setup alongside you, read the real numbers and check that events fire.

- Claude: install the Claude in Chrome extension so Claude works in your own signed-in Chrome.
- Other agents: use that agent's browser tool or a browser MCP server.

Already bought your domain? The agent is free to configure its DNS for you. Sign in to your registrar or DNS provider in that browser, and the agent adds the records that verify the domain and connect the Google accounts.

You stay in charge of the sensitive parts: sign in yourself, enter billing details yourself, accept Google's terms yourself, and set the Ads budget and daily cap. Every account should be owned by your business account.

## Notes
- Keep one slice register file in your project. All skills read and update it.
- Never invent customer data, numbers or testimonials. The skills will ask you for real proof.
- Google's menus change often. Confirm click paths in Google's help pages during setup.
- This is v0.1 and has not been tested end to end. Issues and corrections are welcome.

## License
MIT. See [LICENSE](LICENSE).
