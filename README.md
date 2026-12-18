# Crust Rush

Crust Rush is a playful single-page website for a stone-baked pizza kitchen delivering "fired fresh in 25 minutes, or it's free." Built in the Cobalt Diner palette (`#F6F0E4` cream, `#2446E8` cobalt, `#FFD23F` yellow, `#1E8E4E` basil green, and `#101A3A` ink), it pairs condensed Bricolage Grotesque display headlines and Geist body typography with scroll-choreographed sections, interactive menu filtering, a live order ticket, and smooth desktop scrolling.

## Tech Stack

- **React 19** & **TypeScript 7**
- **Vite 8** (`@vitejs/plugin-react`)
- **GSAP 3** (with ScrollTrigger)
- **Lenis** smooth scroll (desktop pointer devices)
- **oxlint** for linting
- Self-hosted **Bricolage Grotesque** and **Geist** variable fonts (SIL OFL)

## Features

- **Preloader** — Full-screen cobalt overlay with spinning pizza mark, progress bar, and tabular 00–100 counter gated on font and hero image loading.
- **Fixed Header** — Scribble-fill navigation pills, centered wordmark pill on scroll, hours display, and magnetic "Order now" CTA.
- **Hero** — Display headline with interactive stickers leaning away from the pointer, self-drawing SVG sauce drizzles, floating toppings, and a rotating giant pizza planet with a bobbing courier.
- **Scrolling Ribbon** — Curved cobalt marquee band whose slogan speed responds to scroll velocity.
- **About** — Sticky 300vh story section that inks text letter by letter on scroll with popping kitchen fact stickers.
- **Conveyor** — Horizontal scroll-scrubbed track of illustrated pizzas, courier art, and oven stat tiles.
- **Menu** — Six filterable pies with scroll-clipped tile reveals, FLIP grid transitions, and one-click add-to-box buttons.
- **How It Works** — Scroll-drawn delivery route linking four staggered steps, a top-down courier that rotates with the curve, waking speech bubbles, and a sticky countdown clock pill.
- **Reviews** — Interactive stacked review cards with custom directional cursor, keyboard/arrow navigation, and animated stat counters.
- **FAQ** — Chat-style accordion where one reply slides open at a time and an illustrated arrow pokes the pizza box.
- **Order Panel** — Live order ticket with quantity steppers, inline validation, a 3D swinging door triggered on CTA hover/click, and order confirmation state.
- **Footer & Floating Box** — Rising headline, address and phone details, full-width scroll-stretching `CRUST RUSH` wordmark with spring settle, and a floating cart pill.

## Running Locally

```bash
npm install
npm run dev
```

Available scripts:

- `npm run dev` — Start the Vite development server on port 3000
- `npm run build` — Run TypeScript type checking and build for production
- `npm run typecheck` — Run `tsc --noEmit`
- `npm run preview` — Preview the production build locally
- `npm run lint` — Lint the codebase with `oxlint`

## Project Structure

```
public/
  favicon.svg
  fonts/           # Self-hosted Bricolage Grotesque & Geist woff2 files + OFL licenses
  img/             # Pizza, courier, and door WebP illustrations
src/
  components/      # Section components, Preloader, Icons, and shared UI pieces
  motion/          # GSAP, ScrollTrigger, and Lenis motion modules
  styles/          # Modular CSS design system and per-section stylesheets
  App.tsx
  cart.ts          # External store for the order box
  content.ts       # All copy, menu items, delivery steps, reviews, and FAQ data
  main.tsx
  util.ts
index.html
tsconfig.json
vite.config.ts
```

## Credits

- **Bricolage Grotesque** and **Geist** fonts licensed under the SIL Open Font License (see `public/fonts/OFL-BricolageGrotesque.txt` and `public/fonts/OFL-Geist.txt`).
- Pizza, courier, and door illustrations stored locally under `public/img/`.

Designed and built by Alyan Hassan
