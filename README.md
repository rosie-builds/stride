# STRIDE

A demo sneaker store built from a design mockup (mobile app screen, 941x1672).
Next.js 15 static export, dark theme with a volt-lime accent, one codebase for mobile and desktop.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000/stride
npm run build      # static export into ./out
```

The app is served under the base path `/stride` (set in `next.config.mjs` via `NEXT_PUBLIC_BASE_PATH`).
For the deployed site, `out/` is pushed to the `gh-pages` branch as-is.

## Routes

- `/` home: greeting, search, hero carousel, category row, trending row
- `/shop` catalogue with search, category chips and sort
- `/product/[slug]` 12 product pages with size picker, colourway, add to bag
- `/saved` wishlist kept in localStorage
- `/bag` quantities, subtotal and a demo checkout
- `/profile` demo account
- `/404` not found

## What actually works

- Search from the home bar opens the shop filtered (`/shop?q=`), and the shop search box filters live.
- Category tiles and chips filter the catalogue (`/shop?c=`); sort by price.
- Hearts save products to a wishlist that persists in localStorage; the bag badge counts them.
- Product pages require a size before "Add to bag"; bag quantities, removal and subtotal work.
- Demo checkout clears the bag and shows a demo order number.
- Hero carousel advances every 5.2s, pauses on hover, and its dots switch slides.

## Imagery

All 12 images were generated for this build (hero carousel x3, 9 product shots). No stock photography,
no crops from the design screenshot, no brand marks.

## Demo notice

STRIDE, its products, brand names, prices and the "Alex" account are fictional demo data created to
demonstrate the design. No payment is taken, no order is placed, and nothing ships.
