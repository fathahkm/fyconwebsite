---
name: design-craft
description: Guidelines for ultra-high-quality UI/UX design craft inspired by Emil Kowalski, Taste Skill, Impeccable, and UI UX Pro Max.
---

# Design Craft & UI/UX Standards

## Core Philosophy
Deliver software interfaces that look and feel like world-class products. Avoid generic SaaS boilerplate, AI blobs, neon gimmicks, and excessive glassmorphism.

## Principles

### 1. Typography & Hierarchy
- Use strong editorial contrast: high-impact display typography (`Jarkanda`) paired with ultra-legible UI text (`Inter`).
- Precise optical spacing: explicit `tracking-tight` on headings, appropriate line height, readable line lengths (45-75 chars).
- Brand wordmark consistency (`Acme` for Fycon).

### 2. Micro-Interactions & Motion (Emil Kowalski Style)
- Smooth CSS spring transitions for hover states, scale-up buttons, and interactive cards (`transition-all duration-300 ease-out`).
- Tactile visual feedback on hover (`hover:-translate-y-0.5`, subtle shadow elevation).
- Restrained, purpose-driven animations that enhance usability without distraction.

### 3. Spatial System & Grid
- Generous whitespace and padding (`py-20 md:py-32` for sections).
- Restrained rounded corners (`rounded-xl` or `rounded-2xl`, avoiding exaggerated pills except on badges).
- Subtle, high-precision borders (`border border-emerald-950/10` or `border-slate-200/80`).

### 4. Color Contrast & Palette Integrity
- Refined emerald primary palette (`#064E3B`, `#065F46`, `#047857`, `#059669`).
- Warm cream / off-white background layers (`#FAF9F5`, `#F8F7F2`) for an editorial, organic aesthetic.
- Subtle pastel supporting accents for card variations.

### 5. Authentic Component Visualization
- Recreate real, interactive software visuals with code rather than static screenshots or generic vector graphics.
- Interactive code previews, dashboard widgets, and contextual UI controls.
