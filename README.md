# Vipata Gulab Rani Inter College — Integrated Scroll Website

This is the original Next.js school webpage integrated with the 300-frame scroll-controlled campus animation.

## Requirements

- Node.js 20 or newer
- npm

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Production build

```bash
npm run build
npm run start
```

## Animation structure

- Frame discovery API: `app/api/frames/route.ts`
- Canvas scene: `components/scroll-animation/ScrollFrameHero.tsx`
- Loading/cache logic: `components/scroll-animation/useFrameSequence.ts`
- Frames: `public/frames_30fps/`

The canvas renders with cover behavior, direction-aware preload, a bounded decoded-frame cache, forward/reverse scroll mapping and a reduced-motion static frame.

See `INTEGRATION.md` for the complete implementation and validation summary.
