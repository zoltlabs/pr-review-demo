# pr-review-demo

Synthetic Express API used to demo the PR Review Bot.

## Layout

- `main` branch: clean baseline. `health` route only.
- `add-users-endpoint` branch (created by `scripts/setup-demo.sh`): adds the buggy `users` route. **Six planted bugs** the bot should catch.
- `.demo-payload/`: the buggy files, kept off `main` so the PR has a meaningful diff.
- `CONTRIBUTING.md`: conventions the `style-review` and `security-review` skills rely on.
- `.github/sample-ticket.json`: Linear ticket fixture (paste this into Linear when you create ENG-247).
- `.github/sample-pr-description.md`: PR description template — references the Linear ticket so the bot's `sources.ts` can parse it.

## Setup

See `scripts/setup-demo.sh` — one command pushes this to GitHub and opens the PR.
