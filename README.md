# Westrako Properties — Demo Website

Demo website for **Westrako Properties Limited** (Ghana — land sales in Shai Hills,
Dawhenya, Tsopoli, Afienya, Oyibi and Tema Community 25), built by Nosyra Digital to
re-engage the client after proposal NDG-2026-WPL-673 (30 March 2026) went quiet.

## Brand

No logo was found anywhere public — no website, no Facebook page; only Instagram
@westrakoproperties (business account). The demo therefore uses a clean text
wordmark and a deep-green + gold palette suited to land/property. Nothing here
pretends to be Westrako's real logo.

## What is inside

- Home — hero, 20% promo banner, featured land, locations, how it works
- Land listings — filter by location, size and status (Available / Reserved / Sold)
- Land detail — photos, facts, WhatsApp / enquiry, similar plots
- Payment plans — 50% allocation + 6-month installments, outright purchase, car-swap
- About, Contact (enquiry form + Google Maps embed), Gallery, Blog
- Admin dashboard (`/admin`) — listings, enquiries, blog and contact settings,
  persisted in localStorage

## Honesty

All listings, blog posts and photos are SAMPLES, marked as such on the site.
Every price is "Price on enquiry" — no prices, statistics, testimonials or team
members are invented. No Nosyra prices appear anywhere in the demo.

## Run locally

```bash
npm install
npm run build
npm start
```

## Demo sign-in

See `~/workspace/westrako-demo/SIGNIN.md` (kept out of this repo). Demo-only,
client-side login — replace with real authentication before production.
