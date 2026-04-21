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

## Backlog (P0 → P2)
- P0: none (MVP complete)
- P1: Add real hero background video once user supplies URL
- P1: Lead capture modal (email + brand) wired to MongoDB + simple admin view
- P2: Dedicated /demo page with API explorer and live code snippet
- P2: Add scroll-triggered parallax and section transitions
- P2: i18n + testimonial / logos of partner brands
- P2: SEO/meta tags, OpenGraph preview card
