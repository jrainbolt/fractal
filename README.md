# Fractal Personal Site

A polished personal website built with Vite, React, TypeScript, Three.js, and `@react-three/fiber`.

The design uses a premium dark-mode theme, glassmorphism content surfaces, responsive section layouts, and a subtle ambient particle field inspired by geometric and fractal forms. The site is static and ready for GitHub Pages deployment.

## File Structure

```text
.
├── index.html
├── package.json
├── vite.config.ts
├── tsconfig.json
├── tsconfig.app.json
├── tsconfig.node.json
└── src
    ├── App.tsx
    ├── main.tsx
    ├── styles.css
    ├── vite-env.d.ts
    └── components
        ├── AmbientBackground.tsx
        ├── CapabilityGrid.tsx
        ├── ContactPanel.tsx
        ├── ProjectCard.tsx
        ├── SectionHeader.tsx
        └── VisualLab.tsx
```

## Setup

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Build

```bash
npm run build
```

The production output is generated in `dist/`.

## GitHub Pages Deployment

This project uses `base: './'` in `vite.config.ts`, which keeps generated asset paths compatible with GitHub Pages project sites.

One simple deployment path:

1. Push the repository to GitHub.
2. Run `npm run build`.
3. Deploy the `dist/` folder with your preferred GitHub Pages workflow or a package such as `gh-pages`.

Example using `gh-pages`:

```bash
npm install --save-dev gh-pages
```

Add this script to `package.json`:

```json
"deploy": "npm run build && gh-pages -d dist"
```

Then run:

```bash
npm run deploy
```

## Customization

- Replace `Your Name` in `src/App.tsx`.
- Update project cards, project links, and contact URLs in `src/App.tsx` and `src/components/ContactPanel.tsx`.
- Tune theme colors through CSS variables at the top of `src/styles.css`.
- Adjust the Three.js particle field in `src/components/AmbientBackground.tsx`.

## Accessibility And Motion

- The page uses semantic sections, headings, navigation, and an `address` block for contact links.
- Keyboard focus styles use native outlines plus hover/focus state changes.
- `prefers-reduced-motion` is respected by simplifying the Three.js animation and disabling CSS motion.
- The ambient canvas is marked `aria-hidden` so it does not interfere with assistive technology.
