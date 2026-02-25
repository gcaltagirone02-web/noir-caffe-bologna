---
created: 2026-02-25T01:01:06.552Z
title: Implement UX/UI design improvements for Noir Caffè Bistrot layout
area: ui
files:
  - src/components/layout/Header.astro
  - src/pages/index.astro
  - tailwind.config.mjs
---

## Problem

The current website layout and design need optimization to better align with the "Noir" (elegant/noir) and "Pop-Chic" (vibrant/eclectic) brand identity. Specifically, improvements are needed in header animations, card transitions, and overall color/spacing consistency as defined in the UI/UX design intelligence analysis.

## Solution

Follow the implementation plan detailed in `implementation_plan.md`:

- Update Tailwind configuration with primary/secondary/accent colors and new typography (Playfair Display SC & Karla).
- Refine `Header.astro` with GPU-accelerated scaling and blur effects.
- Add smooth transitions and hover states to interactive cards.
- Ensure all icons are SVG-based and clickable elements have proper cursor feedback.
