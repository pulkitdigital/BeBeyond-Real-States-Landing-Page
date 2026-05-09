# Real Stats Landing Page

A responsive real estate landing page built with React, Vite, and Tailwind CSS. This project showcases a polished marketing experience for premium property listings, property statistics, and immersive brand messaging.

## Tech Stack

- React 19
- Vite 8
- Tailwind CSS 4 with `@tailwindcss/vite`
- Framer Motion for animations
- Lucide React icons
- Radix UI primitives for accessible UI components
- ESLint with React hooks support
- JavaScript ES modules

## Getting Started

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

Run linting:

```bash
npm run lint
```

## Scripts

- `npm run dev` — start Vite development server
- `npm run build` — build the site for production
- `npm run preview` — preview the production build
- `npm run lint` — run ESLint across the project

## Project Structure

```
.
├─ public/
│  └─ ...
├─ src/
│  ├─ assets/
│  ├─ components/
│  │  ├─ About.jsx
│  │  ├─ Amenities.jsx
│  │  ├─ ArtisticShowcase.jsx
│  │  ├─ CinematicHero.jsx
│  │  ├─ CinematicStory.jsx
│  │  ├─ ClassicHero.jsx
│  │  ├─ CreativeFeatures.jsx
│  │  ├─ CTA.jsx
│  │  ├─ DynamicGallery.jsx
│  │  ├─ EditorialAbout.jsx
│  │  ├─ EditorialTestimonials.jsx
│  │  ├─ Features.jsx
│  │  ├─ Footer.jsx
│  │  ├─ FullscreenCTA.jsx
│  │  ├─ Gallery.jsx
│  │  ├─ Hero.jsx
│  │  ├─ HorizontalProperties.jsx
│  │  ├─ ImmersiveAmenities.jsx
│  │  ├─ ImmersiveCTA.jsx
│  │  ├─ LuxuryBrandHero.jsx
│  │  ├─ MinimalNavbar.jsx
│  │  ├─ ModernAmenities.jsx
│  │  ├─ ModernFooter.jsx
│  │  ├─ Navbar.jsx
│  │  ├─ PremiumFeatures.jsx
│  │  ├─ PropertyShowcase.jsx
│  │  ├─ Testimonials.jsx
│  │  └─ ui/
│  │     └─ Radix UI-based primitives and shared UI components
│  ├─ hooks/
│  │  └─ use-toast.js
│  ├─ lib/
│  │  └─ utils.js
│  ├─ App.css
│  ├─ App.jsx
│  ├─ index.css
│  ├─ main.jsx
│  └─ mock.js
├─ .gitignore
├─ eslint.config.js
├─ index.html
├─ package.json
└─ vite.config.js
```

## Key Files

- `src/App.jsx` — main application layout
- `src/main.jsx` — Vite React entry point
- `src/index.css` — global styles
- `src/App.css` — application-specific styles
- `src/mock.js` — sample content and data for components
- `src/components/` — landing page sections and reusable UI blocks
- `src/hooks/use-toast.js` — custom toast helper
- `src/lib/utils.js` — utility functions
- `vite.config.js` — project build and alias configuration
- `eslint.config.js` — linting rules

## Notes

- Use `src/components/` to update content, layout, and page sections.
- The `src/components/ui/` folder contains shared primitive components powered by Radix UI.
- Customize styles through Tailwind classes in JSX and the global CSS files.
