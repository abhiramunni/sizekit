# SizeKit — Shoes & Clothes That Actually Fit

**Live:** https://abhiramunni.github.io/sizekit/

Order the size that fits, first time. SizeKit converts shoe sizes between
India/UK, US, EU and foot length in centimetres, turns chest, bust and waist
measurements into letter sizes, maps a child's height to a clothing size,
converts ring diameter to Indian and US ring sizes, and keeps a family size
book on your device so gifts and sale orders never need a guessing phone call.

## Features

- **Shoe converter** — men, women and kids charts (India/UK, US, EU, foot cm);
  slide, tap a chart row, or start from whichever system you know; copy your sizes.
- **Clothes** — men's shirt/T-shirt from chest, women's top/kurti from bust,
  jeans size and belt length from waist, each with a plain-words explanation.
- **Kids** — height in cm to clothing size (6Y, 7Y, …) plus the next size up.
- **Rings** — inside diameter or finger circumference to Indian and US sizes.
- **Family size book** — save each person's shoe, top, waist and a note;
  copy the whole book, remove samples, or erase everything (two-tap guard).
- **Before-you-order checklist** — five checks that prevent most returns.
- **Six measuring guides** — feet at night, chest, waist, kids, rings, between sizes.
- Cinematic measuring-tape intro (tap to skip, quick on return), 3-step tour,
  warm editorial design, AI-generated photography with slow Ken Burns drift.

## Privacy

No signup, no backend, no tracking. Everything is stored only in your
browser's localStorage (`sizekit_v1`) on your own device.

## Accuracy note

Size conversions are indicative. Brands differ by up to half a size — when a
brand publishes its own chart, the brand's chart wins.

## Tech

One self-contained `index.html` (plus two photos), vanilla JS, Google Fonts.
QA: 52/52 headless jsdom assertions, `node --check` clean, zero uncaught errors.

## Licence

MIT — see `LICENSE`.




Built as a single self-contained HTML file; open index.html and it just works.
