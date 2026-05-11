# ValarFit — PRD

## Problem Statement (original)
Build a premium, ultra-modern SaaS website for "ValarFit" — an AI-powered fit intelligence platform for fashion e-commerce brands. Apple-level minimalism + luxury fashion aesthetic + modern SaaS clarity. Strict palette: #091413, #285A48, #408A71, #B0E4CC. Dark luxury + futuristic. Glassmorphism. Hero video placeholder (gradient now, video later). Sections: Hero, Problem, How It Works, Interactive Demo (AI), Trust/Differentiation, For Brands, Final CTA. Goal: investor-ready, beats Sizekick/Easysize/Prime AI.

## Architecture
- Frontend: React (CRA) + Tailwind + Framer Motion + lucide-react
- Backend: FastAPI + Motor (MongoDB) + emergentintegrations (Claude Sonnet 4.5)
- LLM: Emergent Universal LLM key (anthropic/claude-sonnet-4-5-20250929)
- Forms: frontend-only except Interactive Demo which calls backend for live AI recommendations

## User Personas
- Fashion brand executive evaluating fit SaaS (primary)
- E-commerce engineer assessing API integration
- Investor auditing product quality

## Core Requirements (static)
- Strict palette only, dark luxury aesthetic
- Hero: headline, subtext, 2 CTAs, metrics strip
- Problem section with big typography
- 3-step How It Works
- Interactive AI demo (real backend call, explainable output)
- Trust/differentiation bento grid
- B2B / brands section with API snippet + integrations marquee
- Final CTA "Stop returns. Start precision."
- Footer with massive wordmark treatment
- Fully responsive, no horizontal overflow, smooth scroll, data-testids on all interactives

## What's been implemented (2025-12)
- All sections built: Navbar, Hero, Problem, HowItWorks, InteractiveDemo, Differentiation, ForBrands, FinalCTA, Footer
- Backend endpoint `/api/size-recommendation` (Claude Sonnet 4.5 via Emergent LLM) returning {recommended_size, confidence, explanation}
- Pydantic validation on inputs (height 120-230cm, weight 30-200kg)
- Fonts: Outfit (display) + Manrope (body) via Google Fonts
- Glass panels, conic gradient border on demo, grain/grid overlays, animated orb, marquee, shine effect
- Testing: 9/9 backend pytest + full frontend Playwright pass

## Changes (2026-02-11)
- Migrated frontend from CRA + Craco to **Vite 5** (custom HMR patch in `vite.config.js` neutralises preview-proxy reload loop — DO NOT REMOVE).
- Hero: removed stock video, replaced with CSS atmospheric gradient.
- Infrastructure: smooth **7-second mobile-only horizontal auto-scroll**; survives vertical page scroll (uses `scrollLeft` divergence to detect real drag).
- Differentiation: 4 themed background images + pure-white text overlays.
- New `/early-access` page + backend `POST/GET /api/early-access` endpoints (saves to MongoDB).
- CTAs: "Get Demo" → **"Join Early Access" (12 months free for brands.)**.
- **Boot loader** (`#nf-boot` in `index.html`): inline NammaFit splash screen with animated progress bar + min 700ms dwell, removed by `src/index.jsx` once React mounts.
- **Lazy loading**: `loading="lazy" decoding="async"` on the ForBrands hero image; YouTube iframe in ActionSpeaks is mounted only when section enters viewport (IntersectionObserver, 300px rootMargin); below-fold sections (ProblemSection, Differentiation, ForBrands, ActionSpeaks) use `content-visibility:auto` + `contain-intrinsic-size`.
- **New `ActionSpeaks` section** (above Infrastructure): bold "Let action speak / instead of text." heading + cinematic 16:9 YouTube embed (currently `HGZ_6MwPyFc` at t=3763, swappable).
- **ForBrands rework**: removed the `POST /v1/fit/recommend` code block and replaced it with a styled image card (model+rack image + overlaid "One script tag. Fit, decided in milliseconds." copy).
- **SEO / OpenGraph package** added: full `<head>` meta in `frontend/index.html` (title, description, keywords, robots, canonical, OG, Twitter Card with 1200×630 Unsplash hero), JSON-LD `@graph` with Organization + WebSite + SoftwareApplication (offers=PreOrder/Early Access, areaServed=IN+Worldwide), plus `frontend/public/robots.txt` and `frontend/public/sitemap.xml`. Per-route titles for `/early-access` handled by `frontend/src/lib/seo.js` (`useDocumentMeta` hook).

## Backlog (P0 → P2)
- P1: Reconcile NammaFit vs ValarFit branding across UI, backend strings, and PRD
- P1: Replace the placeholder YouTube reel in ActionSpeaks with the brand's own production video
- P1: Update canonical/og:url + sitemap host once the real domain is live (currently `https://nammafit.com/`)
- P2: Refactor `InteractiveDemo.jsx` (~894 lines) into smaller components
- P2: Generate a custom branded OG card via nano-banana (replace Unsplash placeholder)
- P2: Add `/logo.png` asset referenced in Organization JSON-LD
- P2: Dedicated /demo page with API explorer and live code snippet
- P2: Add scroll-triggered parallax and section transitions
- P2: i18n + testimonial / logos of partner brands
