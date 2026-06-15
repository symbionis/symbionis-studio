# symbionis.studio

Showcase site for **Symbionis Studio** — a high-end mural and wall-decor atelier in
Vésenaz, Geneva. Each piece is an original work. (French-language site.)

A Vite + React + TypeScript SPA, styled with Tailwind and shadcn/ui, served from a
Cloudflare Worker with static assets.

## Develop

```sh
bun install
bun run dev
bun run build
bun run test
```

## Deploy

Cloudflare Workers (`wrangler.toml`, worker name `symbionis-studio`). The Worker
serves the prebuilt `dist/` via the `ASSETS` binding.

```sh
bun run build
bunx wrangler deploy
```

Production: <https://symbionis.studio>

## Structure

Single-route site (`src/pages/Index.tsx`) composed of section components:

```
src/components/
├── HeroSection · AtelierSection · CinqRegardsSection
├── SurMesureSection · VuesDeGeneveSection · ContactSection
├── Navbar · Footer
└── ui/                shadcn/ui primitives
```
