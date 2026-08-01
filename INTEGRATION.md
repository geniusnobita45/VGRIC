# Scroll Animation Integration Summary

## Project architecture inspected

- Framework: Next.js 15 App Router
- Language: React 19 + TypeScript
- Package manager: npm
- Styling: Tailwind CSS 4 through PostCSS, plus `app/globals.css`
- Routing: one App Router page with an existing tabbed/overview component system
- Shared components: Navbar, Footer, EnquiryModal, SubpageBanner and individual page sections
- Existing image assets: remote Next Image / CSS background URLs
- Frame assets: 300 sequential WebP images, `frame_0000.webp` through `frame_0299.webp`

## Integration decisions

1. The existing website was preserved instead of rebuilt.
2. The original home hero was replaced with a reusable `ScrollFrameHero` component.
3. The Navbar, Footer, tab navigation, full-site overview, enquiry modal and all page section components remain intact.
4. Five content beats are synchronized to meaningful frame ranges across the animation.
5. The canvas is the lowest scene layer; gradients and content use separate higher z-index layers.
6. Only subtle transparent gradients are used for readability.
7. Frames are discovered through `/api/frames`, which reads and numerically sorts the frame directory.
8. Initial frames are preloaded first so the page becomes usable without downloading the complete sequence.
9. Preloading favors the current scroll direction and keeps a bounded decoded-image cache.
10. Reduced-motion users receive a static representative frame rather than the long scroll sequence.
11. The existing bottom view switcher was retained, moved to the left, and made icon-only on narrow screens to reduce overlap risk.

## Files added

- `app/api/frames/route.ts`
- `components/scroll-animation/ScrollFrameHero.tsx`
- `components/scroll-animation/useFrameSequence.ts`
- `public/frames_30fps/frame_0000.webp` through `frame_0299.webp`
- `INTEGRATION.md`

## Files changed

- `components/HomeSection.tsx`
- `app/page.tsx`
- `app/globals.css`
- `package.json`

## Dependency cleanup

The uploaded package declared several libraries that were not imported anywhere in the project. Unused dependencies were removed to avoid duplicate or unnecessary packages. Existing libraries used by source files were retained.

## Validation completed

- 300 frame files found
- First frame: `frame_0000.webp`
- Last frame: `frame_0299.webp`
- Continuous numeric sequence: yes
- Empty frame files: zero
- TypeScript/TSX syntax transpilation: passed for all application source files
- Forward mapping: progress 0 maps to frame 0; progress 1 maps to frame 299
- Reverse mapping: uses the same monotonic progress-to-index equation, so decreasing scroll progress decreases frame index
- Canvas cover rendering: preserves aspect ratio and crops without stretching
- Responsive layout: canvas uses viewport dimensions and recalculates on resize
- Reduced motion: static frame path implemented

## Local run command

```bash
npm install
npm run dev
```

Open:

```text
http://localhost:3000
```

## Sandbox limitation

The available sandbox npm mirror did not contain `@tailwindcss/postcss`, while requests to the public npm registry timed out. For that reason, a full `next dev` or `next build` process could not be launched in this environment. This is an environment package-registry limitation, not a reported successful runtime test. Run the commands above in a normal internet-connected Node.js environment to complete runtime and browser validation.
