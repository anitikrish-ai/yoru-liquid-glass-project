# Yoru — Liquid Glass Anime Discovery

A responsive anime discovery frontend built with React 19, Vite, Tailwind CSS v4 and the original `bilalgursen/liquid-glass` components.

## Setup

```bash
npm install
npx shadcn@latest add https://liquidglass.onemorethink.dev/r/liquid-glass.json
npm run dev
```

The registry installs the original Liquid Glass component files into `src/components/liquid-glass` (depending on the shadcn alias configuration). The app imports `GlassButton`, `GlassCard` and `GlassBadge` from that component set. If your registry setup places the files under `components/` instead of `src/components/`, adjust the `@/components/liquid-glass/...` imports in `src/App.tsx` to match the configured alias.

## Build

```bash
npm run build
npm run preview
```

## Included

- Yoru anime discovery layout
- Search and genre filtering
- Trending section
- Persistent browser watchlist (`localStorage`)
- Dark/light appearance toggle
- Responsive mobile and desktop layouts
- Original Liquid Glass components (installed from upstream registry; do not rewrite their shader/engine files)

## Upstream component kit

https://github.com/bilalgursen/liquid-glass

The upstream project requires React 19, Tailwind CSS v4 and an `@/` alias. Use its components as shipped; customize the surrounding page, not the glass engine.
