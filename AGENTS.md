# AGENTS.md

Instructions for every coding agent working in this repo. `CLAUDE.md` and `GEMINI.md` are symlinks to this file, so edit only this one.

## What this is

The marketing site for [Foodable](https://github.com/MrF1ow/foodable), a free, open-source, self-hosted kitchen app for one household. Foodable covers the fridge, groceries, recipes and nutrition, and works through an MCP server plus a small web app. The site has one job: show people why it exists and get them to self-host it. There is no hosted service, sign-up or pricing, so never add any.

It is one page: Next.js 16 (App Router, `output: "export"`), Tailwind 4, and [Magic UI](https://magicui.design) components, which come from the shadcn registry.

## Commands

Use Bun for everything. Do not use npm, pnpm, yarn or npx.

- `bun install` installs dependencies.
- `bun dev` runs the dev server at http://localhost:3000.
- `bun run build` writes the static site to `out/`. Run it before every commit; it also typechecks.
- `bun run lint` runs ESLint.
- `bunx shadcn@latest add @magicui/<name>` adds a Magic UI component to `src/components/ui/`.

There is no formatter yet. Do not add Prettier: the owner wants Bun-only tooling. `bun fmt` will be adopted once Bun 1.4.4 is stable, and until then it exists only in canary. Match the surrounding style: 2-space indent, double quotes and semicolons in `src/components/site/`.

## Layout

- `src/app/page.tsx` puts the sections together in order: Nav, Hero, Tour, Story, Loop, Chat, Tools, Features, SelfHost, Faq, FinalCta, Footer.
- `src/components/site/` holds one file per section, plus the hero's clickable app window `app-demo.tsx` and the small helpers `logo.tsx`, `themed-shot.tsx`, `theme-toggle.tsx`, `reveal.tsx`, `agent-prompt.tsx` and `github-icon.tsx`.
- `src/components/ui/` holds vendored shadcn / Magic UI components, kept as the registry ships them and excluded from lint. Two local changes: `safari.tsx` and `iphone.tsx` add a per-instance `useId()` suffix to their SVG mask and clip ids, and `magic-card.tsx` ignores touch pointers so its glow is mouse-only (marked "Local change"). Keep both if you re-pull them (see Gotchas).
- `src/lib/site.ts` holds the site, repo, docs and upstream URLs. Link through these constants and never hardcode the URLs.
- `src/lib/mcp-tools.ts` holds the MCP tool inventory (names, groups, read-only, destructive, card and flag markers). The Tools section and the tool and card counts in Chat read their numbers from it, so change a count there, not in the copy.
- `src/app/globals.css` holds the theme tokens. Besides the shadcn ones it has the design tokens `--panel`, `--raised`, `--track`, `--line`, `--text-2`, `--text-3`, `--accent-text` and `--glass`, exposed as Tailwind colours (`bg-panel`, `bg-raised`, `bg-track`, `border-line`, `text-faint`, `text-brand-text`, `bg-glass`). `--text-2` is `text-muted-foreground`.
- `public/shots/{app,phone,chat}/` hold the app screenshots, `public/brand/` the logo SVGs.

## Brand and design

- **Slogan:** "Foodable, Making Food More Doable". On the page it runs in sentence case: the hero headline is "Making food more *doable*.", and it is also the browser tab title, the link-preview title and the footer tagline. Keep the name/"doable" rhyme intact, and keep the slogan as the headline.
- **One accent:** the logo green `#28cf8b` (`--brand`, also `--primary`), the same in light and dark. Text on a green fill is `#062c1c` (`--on-brand`, `text-on-brand`), never white. Soft green backgrounds use `--brand-soft`. Do not add other accent colors.
- **Nutrition data colors:** `--protein`, `--carbs`, `--fat`, `--kcal`, `--water`, `--over` and `--warn` (`text-protein`, `bg-carbs`, …) are for nutrition data and status only: gauges, legend dots, bars, expiry labels. Never use them as a second accent.
- **Fonts:** Bricolage Grotesque for headings (`font-heading`, applied to h1–h3 automatically) and Geist for body text.
- **Themes:** `next-themes` toggles the class, and the default follows the system setting. Every section must look right in both themes, so check both.
- **Logo:** use `LogoMark` / `Logo` from `logo.tsx`. The geometry matches `public/brand/mark.svg`, which is copied from the main repo's `src/brand.ts`. Never redraw it.
- **Voice:** friendly, plain, first person from the household that built it ("My wife and I…"). Use short sentences. Leave out marketing filler and fake testimonials or user counts.

## Facts must match the product

Every claim on the page must be true of the main repo. Check there before changing any number or feature claim:

- **Tool count (100)**: `apps/api/tests/snapshots/tools-list.snapshot.json` in `MrF1ow/foodable` lists 104, less 4 `mcp-share-links` tools (off by default). On a default deploy 30 are read-only and 70 write, and 27 of those are marked destructive. The 104 split 31 / 73 / 28 (count the `readOnlyHint` and `destructiveHint` annotations in `apps/api/foodable_api`). `src/lib/mcp-tools.ts` mirrors this; re-pull it with the main repo's live `tools/list`.
- **Tool to card pairs** in the Chat scenes follow each tool's `widget_meta(...)` in `apps/api/foodable_api/domains/*/tools.py` (for example `list_usuals` returns `restock-nudge`).
- **No meal plan.** The week-plan view was retired in the main repo, so nothing here may mention planning meals.
- **In-chat card count (13)** is `WIDGET_TEMPLATES` in its `packages/widgets/build.ts`, less dev-only `component-gallery`.
- **Export files** are what `export_all_data` zips (`meals`, `water`, `weight`, `goals`, …).
- **Tool names** in the Chat section's demo conversation must be real tools.
- **Supported clients:** any MCP client over HTTP with OAuth. The owner uses Claude and Grok.
- **Self-host steps** mirror `README.md` and `docs/self-hosting.md` there.

## Screenshots

The app screenshots are captures of the real app (`MrF1ow/foodable` main `606017b1`, the seeded "Parker Household"): desktop at 1440×1000 @2x and phone at 390×844 @3x, in light and dark. Process them before committing: desktop pages lose the sidebar (the hero window draws its own) and any blank tail, phone screens are resized to 780 px wide, and chat cards are cropped to the card (the harness frame and footer text go) with transparent rounded corners.

- `public/shots/app/{today,kitchen,groceries,recipes,trends}-{light,dark}.webp` are desktop app pages, with the sidebar cropped off. `recipes` is a recipe's detail page.
- `public/shots/phone/{today,fridge,grocery,recipes,trends}-{light,dark}.webp` are single-screen phone captures at 2× (780 px wide), with the app's own tab bar baked in. The Tour lays invisible buttons over that bar. `recipes` is a recipe's detail page, which swaps the bar for Log and Cook, so it has no buttons.
- `public/shots/chat/{grocery-list,use-soon,meal-logged,nutrition-summary,restock-nudge,trends}-{light,dark}.webp` are in-chat cards. Seven more exist in the app (`attention`, `fridge`, `goal-progress`, `import-meals`, `product-score`, `recipe-card`, `weight-trends`); crop them the same way to use them.

Get the path with `shot(kind, name, theme)` from `themed-shot.tsx`. Each image ships in a light and a dark version, swapped with `<Themed light={…} dark={…} />`. `phone/grocery` and `phone/trends` have no dark capture yet, so `LIGHT_ONLY` in `themed-shot.tsx` shows the light one in dark mode. Add the `-dark.webp` and delete its entry.

To recapture from the real app, run this in the main repo:

```bash
bun run preview:app   # serves fixture pages on http://localhost:4787/<page>-<light|dark>.html
```

Then capture each page with headless Chromium at device scale factor 2. Desktop pages go at the size of their frame (1440×1000); the sidebar is the first 496 px of the 2× capture. Phone pages go at 390×844, with iPhone safe areas: rewrite `env(safe-area-inset-top)` to `59px` and `env(safe-area-inset-bottom)` to `34px` in the served CSS (e.g. a Playwright route). Otherwise the header sits under the frame's Dynamic Island.

Convert each capture to WebP before committing (PNGs are ~4× bigger and the hero shot is the page's LCP element):

```bash
magick shot.png -quality 82 -define webp:method=6 shot.webp
```

## Gotchas (each was a real bug here)

- **Duplicate SVG ids blank the device frames.** The Safari and iPhone frames mask their screens by id. With several frames on the page, and the dark twins inside `display: none`, a shared id breaks every other frame and the screenshot disappears. That is why the ids use `useId()`.
- **Swap themed content with wrapper divs.** Use `Themed` (wrapper divs) rather than `hidden dark:block` on a component that sets its own `display` (`inline-block`). Which class wins then depends on CSS order.
- **Marquees inside grid items cause horizontal overflow on mobile.** A grid item's `min-width: auto` grows to the marquee's full width, and the page was once 4364px wide at 390px. Two-column section grids use `[&>*]:min-w-0`, and `<main>` has `overflow-x-clip`. After any layout change, check the page at 390px wide.
- **Bento visuals sit at the bottom of fixed-height rows.** Rows are 310px, 310px and 132px at `lg` and up and auto below it. A visual that grows taller than its row pushes into the card's title, so check the cards at 1024px and 1280px after changing one.
- **Never hide the hero behind JavaScript.** The hero used Magic UI's `BlurFade`, which renders at `opacity: 0` until React hydrates, and that pushed mobile LCP to ~13s. Every section now uses `Reveal` (`reveal.tsx`), one CSS entrance: it plays on first paint by default, and with `inView` it waits until scrolled to. Use it for entrances so all sections move the same way, and never put `inView` on anything in the first screen. Without JavaScript an `inView` entrance would never un-pause, so a `<noscript>` style in `layout.tsx` turns off every `Reveal` animation (`data-reveal`).
- **Pointer-following effects flicker on touch.** A finger that lands on a `MagicCard` while scrolling sends pointer enter/move/leave, so the glow snapped to it and back. Hover effects are desktop-only: ignore `pointerType === "touch"` in pointer handlers. Tailwind's `hover:` already skips touch screens.
- **A ShimmerButton inside a link is two tab stops.** `ShimmerButton` renders a `<button>`, so wrapping it in `<a href>` (as every CTA here does) makes keyboard users tab twice. Give the inner button `tabIndex={-1}`; the link takes focus and Enter.
- **Static export only.** Do not add server features (route handlers, `next/image` optimization, ISR, middleware). `images.unoptimized` is on, and `<img>` is fine.

## Workflow

- Branch from `main` and open a PR. Do not push straight to `main`. CI runs `bun install --frozen-lockfile`, `bun run lint` and `bun run build`.
- Before calling a visual change done, look at it in light, dark and at 390px.
- Keep the page to one route. Smaller pieces of copy belong in the FAQ, not on new pages.
- Deploy: Cloudflare Workers static assets, serving `out/` at https://foodable.xyz (`wrangler.jsonc`). Cloudflare builds from GitHub on every push to `main` (build `bun run build`, deploy `bunx wrangler deploy`, env `BUN_VERSION`). There is no Worker script; keep it that way. `public/_headers` sets cache headers.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
