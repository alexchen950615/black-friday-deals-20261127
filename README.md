# Black Friday 2026 Deal Finder

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/alexchen950615/black-friday-deals-20261127/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/alexchen950615/black-friday-deals-20261127/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

A static deal-finder site of real Black Friday 2026 deals, built for the
[black-friday-deal-finder-01](https://make.fun/bounty/black-friday-deal-finder-01) bounty.

## What it is

25 deals across 7 categories (TVs, Audio, Laptops, Wearables, Smart home,
Home & Kitchen, Gaming & Toys) from 5 stores (Amazon, Best Buy, Walmart,
Target, Google Store). Every deal shows its product, store, sale price, usual
price, discount, a link to the product at the store, and the time its price was
checked — plus a verdict chip that says whether it is really a deal
(All-time low / Huge discount / Strong deal / Modest deal).

Search, category, store, discount and sort controls all work, and each deal
has its own page with the full facts and the source its price was read in.
The layout adapts to a phone: one column, full-width controls.

The verdict chip is a rule, not a feeling: a deal the source called an
all-time low gets "All-time low"; otherwise 50% off or more is "Huge
discount", 25% or more is "Strong deal", and anything less is "Modest deal".

## How the deals were checked

Every deal was found and checked on Black Friday itself, November 27, 2026,
in a published deals roundup or a retailer's own Black Friday release, and
each deal names that source on its page. No price is invented and none is an
earlier sale's. Prices move on Black Friday, so the site tells shoppers to
check the price at the store before buying.

Sources: 9to5Toys, MacRumors, 9to5Google, The Gadgeteer, AppleInsider,
TradingView / Benzinga, DealNews, Best Buy, Domino, Popular Science,
The Chalkboard Mag, GamesRadar, ComicBook.com.

## Run it

No build step, no network requests: the site is plain files under `app/`.

```sh
node serve.ts            # serves app/ at http://localhost:8080
```

Hand it in (copies `app/` and `screenshots/` to the output and writes the
judge's dossier):

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Files

- `app/index.html`, `app/style.css`, `app/main.js`, `app/views.js` — the site
- `app/data.js` — the 25 checked deals
- `screenshots/` — 4 real renders of the site (desktop list, desktop deal page,
  desktop TV filter, phone deal page)
- `main.ts` — the hand-in program (Node 22, standard library only)
- `vendor/makefun-frontend.ts` — the kit's dossier library, unchanged
