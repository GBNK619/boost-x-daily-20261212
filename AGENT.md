# AGENT.md — Boost X Daily 20261212 entry

One-page summary for the next agent picking this up.

## Task

make.fun bounty "Boost make.fun's newest posts on X"
(`boost-x-daily-20261212-2000`, $100 over 50 places). Opened
2026-12-12T20:00:00Z, entries close 2026-12-13T20:00:00Z
(14 Dec 03:00 WIB), results due 2026-12-27T23:00:00Z (28 Dec 06:00 WIB).
Repo: `GBNK619/boost-x-daily-20261212`. Posting account: @FateValentineID.
Play code for this instance: `makefun-mesa-satin-applause` (never reuse an
earlier day's code). Referral code: `7f0qee22`.

## State

Package built, **not submitted**. `POSTS.json` still holds the placeholder
`https://x.com/FateValentineID/status/0`. Submission waits on Gideon
posting the four quote posts and returning their URLs before
14 Dec 2026, 03:00 WIB. Then: fill `POSTS.json`, re-check, push, submit
with title "Boost make.fun's newest posts on X". Do not submit before the
URLs arrive and are verified.

## Files

- `main.ts` — Node 22 stdlib only; copies `POSTS.json` from
  `MAKEFUN_BOT_DIR` (default: its own directory) to `MAKEFUN_OUTPUT_DIR`
  (default `/output`), validates 1–4 non-empty strings, prints the count.
- `POSTS.json` — placeholder until the real quote-post URLs arrive.
- `POST_TEXT.md` — posting instructions for Gideon + the 4 exact quote
  texts (fresh words, bounty link, play code). Attach video to Post 1 only,
  like each pool post, keep public until 28 Dec 06:00 WIB.
- `README.md` — badges, bounty description, dates, run instructions.
- `LICENSE` — MIT, copyright 2026 Gideon.
- `.makefun/owner.json` — wallet claim file.
- `STRATEGY.md` — pool-post rationale, fresh-words rule, checklist,
  scoring (2× reposts + 2× quotes + likes), risks. No exact post texts.
- `VIDEO_SPEC.md` — render recipe for the video.
- `video/boost-x-daily-20261212.mp4` — 1080×1920 recap, title + 4 builder
  slides + official end card with referral code in its field.

## Pool posts (all @makefunai)

1. 2130763312912814529 — Eduardo Orellana, Shelf-Made Tycoon, $49,523 Steam.
2. 2130624450911736060 — Robby Houston, Heyron, $327,837 Stripe-verified.
3. 2130578511681470745 — Aaron Francis, Solo, almost $11K, no IDE.
4. 2130517402744131860 — Daniel Yakobian, Cloud Media Shrinker, $4,630/29d.
