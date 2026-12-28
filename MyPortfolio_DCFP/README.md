# MyPortfolio_DCFP (React + Vite — Apple HIG Foundations)

Organized React architecture aligned with Apple HIG Foundations on desktop and mobile, with deduplicated landing-page hero copy.

## Structure
- `index.html` — Vite entry HTML
- `src/main.jsx` — React root mount & stylesheet import
- `src/App.jsx` — Layout composition connecting UI components and hooks
- `src/components/Navbar.jsx` — Translucent frosted glass bar + accessible hit targets
- `src/components/HeroVideoSection.jsx` — Edge-to-edge video hero & deduplicated copy
- `src/components/EmptyNavSections.jsx` — Empty scrollable test sections (`#about`, `#projects`, `#contact`)
- `src/hooks/useThemeToggle.js` — Light/dark appearance state & `color-scheme` sync
- `src/hooks/useVideoScrollLock.js` — 10-second scroll-lock & return-to-top reset function
- `src/styles/styles.css` — Semantic HIG tokens, materials, and reduced-motion rules
- `public/assets/video/dcfp_coding.mp4` — Place your video file here
