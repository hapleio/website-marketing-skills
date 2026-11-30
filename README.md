# Website Marketing Skills (v0.1, untested draft)

By Haple IO. A set of Agent Skills (SKILL.md open standard) that walk a founder from a clear USP to tested, measured marketing pages, organised in modular slices.

## Run order
1. usp-builder: evidence-backed USP (shared foundation).
2. keyword-planning: data-backed keyword clusters, each one a slice.
3. marketing-content: SEO and marketing pages, one slice at a time.
4. conversion-funnel: macro conversion and micro events.
5. platform-setup: Search Console, Analytics and Google Ads.
6. performance-review: weekly health check, monthly review, slice fix prompts.

Supporting skills:
- marketing-reviewer: scores any step 1 to 10 with suggestions. Run it in a fresh session after each step. Average 7 or higher is recommended before moving on.
- marketing-slices: the slice model, slice IDs and the slice register.

## Install
Install all skills with the open Skills CLI (interactive):

```bash
npx skills add hapleio/website-marketing-skills
```

See what is in the pack, or install specific skills:

```bash
npx skills add hapleio/website-marketing-skills --list
npx skills add hapleio/website-marketing-skills --skill usp-builder
```

Manual install: copy `skills/<name>/` into `.claude/skills/` (Claude Code) or your agent's skills folder. Keep each SKILL.md inside its folder.

Prerequisites: Node 20+ for npx, plus Google Search Console, Analytics and Ads access for steps 5–6.

## Notes
- Keep one slice register file in your project. All skills read and update it.
- Never invent customer data, numbers or testimonials. The skills will ask you for real proof.
- Google's menus change often. Confirm click paths in Google's help pages during setup.

## License
MIT. See [LICENSE](LICENSE).
