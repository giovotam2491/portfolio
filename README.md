# Nguyễn Tấn Tài — Personal Portfolio

Bilingual (`VI` / `EN`, defaulting to `VI`) Creative Developer dark-mode personal profile built with Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS v4, Motion (`motion/react`), and GSAP (`ScrollTrigger`).

## Features

- **Interactive Canvas & Pointer Depth**: Subtle particle constellation with click/tap ripple feedback (`InteractiveCanvas`), 3D spotlight-tilting cards (`SpotlightTiltCard`), magnetic CTAs (`MagneticButton`), and decoded status text (`ScrambleText`).
- **Interactive Personal Widgets**: 3D flip principle cards (`InteractiveFlipPrinciples`), live command-line profile explorer (`PersonalTerminal`), interactive stack explorer (`InteractiveSkillLab`), and ChốtMẫu 5-step architecture switcher (`FeaturedProject`).
- **Navigation & Accessibility**: GSAP ScrollTrigger section reveals & progress bar, floating bottom navigation dock (`FloatingDock`), `⌘K` / `Ctrl+K` Command Palette (`CommandPalette`), and full `prefers-reduced-motion` support.

## Local Development

```bash
pnpm install
pnpm dev
```

## Verification

```bash
pnpm typecheck
pnpm build
```

## Deploy to Vercel

Import `https://github.com/giovotam2491/portfolio` on Vercel (`https://vercel.com/new/import?s=https://github.com/giovotam2491/portfolio`). Vercel detects Next.js and `pnpm-lock.yaml` automatically with zero extra configuration.
