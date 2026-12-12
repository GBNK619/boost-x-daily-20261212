# Video spec — video/boost-x-daily-20261212.mp4

## Output

- 1080×1920 (9:16), H.264, 30 fps, silent (no audio track).
- About 17.5 seconds total: five 3-second slides, then the 2.5-second
  official end card.

## Slides (dark background #111318, DejaVu Sans Bold, white/accent text)

1. Title: "Built with AI agents." / "Shipped. Sold." / "4 builders,
   4 receipts" (accent).
2. Eduardo Orellana — Shelf-Made Tycoon — "$49,523 gross on Steam" /
   "in the first two weeks" / "cozy warehouse game, built with Claude Code".
3. Robby Houston — Heyron — "$327,837 Stripe-verified" /
   "hosted AI agents, $49/month" / "built by a non-programmer".
4. Aaron Francis — Solo — "almost $11K in sales" /
   "desktop app for coding agents" / "never opened an IDE".
5. Daniel Yakobian — Cloud Media Shrinker — "$4,630 in 29 days" /
   "$9.99 app shrinks iCloud videos" / "tiny pain point, real money".

## End card

Official press asset downloaded from
`https://make.fun/press/referral-card/9x16/makefun-card-9x16-transparent.webm`
(1080×1920, 2.5 s, VP9 with alpha). It is composited over the dark
background for the final 2.5 seconds, and referral code `7f0qee22` is drawn
in dark text inside the card's white referral field (left-aligned at the
cursor position, x≈235, y≈1245, 64 px DejaVu Sans Bold), visible for the
whole end-card segment.

## Render recipe (ffmpeg)

Each slide is a `color` source with `drawtext` filters
(`fontfile=/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf`), the five
slides are concatenated, and the end card is overlaid with its alpha
channel (`format=yuva420p`) starting at 15 s, followed by the referral-code
`drawtext` enabled from 15 s to the end. Encoded with `libx264`,
`yuv420p`, `+faststart`.

Verification: `ffprobe` for dimensions/duration, plus extracted frames of
the title slide, a builder slide, and the end card to confirm legibility
and that the referral code sits inside the field.
