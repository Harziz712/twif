# TWIF: the way it fits

A concept shop for Nigerian menswear, where the headline is the size guide. Drag the tape to your chest size, the letters stretch to match, and every piece opens in your size.

![The headline "The way it fits" stretched above a tailor's tape set to 46 inches](docs/screenshot.png)

> **Unofficial concept.** I first designed this as a pitch. TWIF did not commission or approve it. The TWIF name and photos belong to TWIF. The prices, sizes and orders are made up, and nothing is for sale.

## What it does

- Remembers your measurements and picks your size on every product
- Shows where to hold the tape for your chest, waist, shoulders and sleeve
- Offers made to measure, with your numbers saved on that item in the bag
- Switches prices between naira and US dollars
- Runs a full demo checkout that never asks for a card, and never saves or sends what you type
- Works on phones and by keyboard, and respects reduced-motion settings

## The stretching headline

The headline uses Archivo, a variable font with a width axis. Letter widths don't grow evenly along that axis, so `lib/fit.ts` holds a small table of measured widths. It converts a spot on the tape into the exact font setting, which keeps the end of the headline on the tape's marker.

## Run it

You need Node 22 or newer.

```bash
git clone https://github.com/Harziz712/twif.git
cd twif
npm install
npm run dev
```

| Command | What it does |
| --- | --- |
| `npm test` | Tests sizing, the bag and prices |
| `npm run lint` | Checks the code style |
| `npm run build` | Builds for production |

## How it fits together

```
app/          Pages: home, shop, product, fit, bag, checkout
components/   Interface pieces
lib/          Products, sizing, bag maths and saved settings
public/photos Product photos
tests/        Unit tests
```

To use it for another brand, change `lib/products.ts` and the photos.

## Built with

Next.js 15, React 19, TypeScript, Tailwind CSS 4 and Vitest.

Designed and built by [HarziizDev](https://github.com/Harziz712).
