# Laurie's Cafe: demo redesign

Concept redesign for **Laurie's Cafe**, 612 S Main St, Georgetown, TX 78626.
Live: https://corbancarroll-1.github.io/lauries-cafe-demo/

## The pitch
Their current site (lauriescafe.com) is a reused template: a nav link labelled "Github" that goes to Instagram, logo alt text "Kaldi", specials dated "December 14th–19th" with no year, no prices. Listings around the web show two phone numbers and different dinner nights. This redesign:
- Dated specials board from `data/specials.json`. If it's more than 8 days old it hides itself and shows "call for today's soup" instead of stale specials.
- One phone and one hours table (lunch + dinner columns), live open/closed status.
- Whole-quiche / casserole / party-tray request form (demo, not wired) with pickup date.
- Story: Laurie Locke 1994, donated teapots, Don & Beth Ernest since 2016, harp music Wednesdays.

## What's real vs. guessed
| Item | Source |
|---|---|
| Hours (Mon–Sat 11–3, Thu–Fri 5–8), phone (512) 969-5089, harpists, this week's specials | lauriescafe.com + Google Maps (Dec 2026) |
| Sandwich, salad, whole quiche, casserole and dessert prices | The cafe's printed menu (Google Maps photo) |
| 4.5★ / 271 reviews; coconut cream pie and chicken salad sandwich are the most-mentioned dishes | Google Maps |
| History, owners, donated teapots | Community Impact 2018; Williamson County Sun |
| Old phone (512) 863-5875 | Still on older listings: the redesign fixes it |
| 24h lead time on orders | **Guess** |
| Photos | Customer photos on Google Maps |

Look: DM Serif Display + Karla, navy / teapot rose / mint.

## Stack & standards
- Plain HTML/CSS/JS, no build step. Preview with `python3 -m http.server` and open http://localhost:8000.
- Fonts self-hosted from Fontsource (SIL OFL, see `assets/fonts/OFL-LICENSE.txt`).
- Security: strict CSP (no inline JS/CSS, no third-party hosts), HSTS, nosniff, frame-deny, referrer and permissions policy in `_headers` and `vercel.json`. JSON data files are validated before use and rendered with `textContent` only.
- Accessibility: semantic landmarks, skip link, visible focus, keyboard tabs and menu (Escape closes), labelled form fields with inline errors, count-ups announce the final number only, all motion off under `prefers-reduced-motion`. Axe (WCAG 2 A/AA): no violations.
- Live open/closed status in Central Time from `data/hours.json`: the owner edits one file.

## Before going live
- Photos are customer/owner shots from Google Maps: swap for the business's own before launch.
- Confirm everything marked Guess / Confirm / Demo on the page.
- Wire any form to a real endpoint and add its host to `connect-src` / `form-action`.
