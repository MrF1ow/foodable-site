# foodable-site

The marketing site for [Foodable](https://github.com/MrF1ow/foodable), the self-hosted kitchen app for one household.

Next.js (static export) + Tailwind 4 + [Magic UI](https://magicui.design) components.

```bash
bun install
bun dev          # http://localhost:3000
bun run build    # static site in out/
bun run lint
```

`out/` is plain HTML, CSS and JS, so it can go on GitHub Pages, Cloudflare Pages, Netlify, Vercel or any bucket.

## Agent files

`AGENTS.md` is the only instructions file. Codex, Cursor, Copilot, OpenCode and Grok read it directly. `CLAUDE.md` and `GEMINI.md` are symlinks to it for Claude Code and Gemini CLI. Edit only `AGENTS.md`. Agent-specific notes go in a section headed with the agent name.

## Layout

- `src/app/page.tsx` assembles the sections in `src/components/site/`.
- `src/components/ui/` holds the shadcn / Magic UI components as the registry ships them (`bunx shadcn@latest add @magicui/<name>`). They are excluded from lint. Two local changes: `safari.tsx` and `iphone.tsx` give their SVG mask ids a per-instance `useId()` suffix, because several frames share the page, which breaks a shared id, and `magic-card.tsx` ignores touch pointers so its glow is mouse-only. Keep both when re-pulling.
- `src/lib/site.ts` holds the repo and docs URLs.

## App UI

The app windows, phone screens and in-chat cards are React and CSS (`src/components/app/` and `src/components/site/cards/`), built to match the real Foodable app in light and dark. There are no screenshots to keep up to date. AGENTS.md's "App UI in code" section has the details.

Brand assets in `public/brand/`, `public/favicon.ico` and `public/apple-touch-icon.png` are copied from the main repo (`bun run gen:icons` there). Accent is the logo green `#28cf8b`; text on it is `#062c1c`.
