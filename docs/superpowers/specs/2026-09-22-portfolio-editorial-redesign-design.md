# Design Spec: Portfolio Linear-Style Redesign

## 1. Overview & Objectives
Redesign `ashishworks` into **Linear.app-style**: ultra-clean, dense, engineering-tool aesthetic. All-sans-serif typography (Inter bold headlines), left-aligned content, compact sections that flow naturally (not full-viewport breathing), a slim left nav rail, Linear-style issue-list rows for work, status badges, and purposeful minimal motion. No decorative animation, no gradients, no glow.

## 2. Visual Direction & Constraints
- **Aesthetic**: Linear.app / engineering tool. Dense, efficient, fast, authoritative. Left-aligned.
- **Typography**: ALL sans-serif (`Inter`) — no serif. Hero headline `font-extrabold text-4xl sm:text-5xl lg:text-6xl` tight tracking, left-aligned. Body `font-normal`. Mono metadata `v2-mono` for dates/domains/tags.
- **Color Palette**: Deep dark `#09090b` (`--v2-ink`), `#0f0f12` (`--v2-panel`), warm amber `#f59e0b` (`--v2-accent`), `rgba(245,158,11,0.12)` (`--v2-accent-dim`), hairline `#27272a`, text `#f4f4f5`, muted `#a1a1aa`, dim `#71717a`. Linear uses bright accent; keep warm amber per user's choice.
- **Layout**: Left-aligned. Slim left nav rail (`lg:w-56`) with logo + mono section index (`01 work 02 stack 03...`). Content flows in a centered max-width column (`max-w-3xl`) or full-width with tight padding. Sections are NOT full-viewport — they flow naturally with `py-16 sm:py-20` spacing.
- **Anti-slop**: NO gradients (except intentional ambient), NO glow, NO glass, NO neon, NO bouncing/rolling animations. Hairline borders. Motion is purposeful (fades/slides) and respects reduced motion.

## 3. Structural Layout & Components
- **Left nav rail** (`Nav.tsx`): Fixed left on `lg+`, logo `ashish` + mono section index items (`01 work`, `02 stack`, `03 about`, `04 contact`) with active highlight (amber dot). Collapses to a top bar on mobile. Scroll-spy via IntersectionObserver.
- **Hero** (`Masthead.tsx`): Massive all-sans bold headline (`I build real-time systems.`) left-aligned + subhead + CTA `Explore →`. Compact. Not full-viewport hero — just a strong opening section.
- **Work** (`WorkShowcase.tsx`): Linear-style **issue-list rows**. Each project = a clean row: status badge (`LIVE`/`INTERNAL`/`PERSONAL`), title (bold), domain (mono small), year, tech tags, `→` arrow. Alternating subtle `bg-white/[0.02]` stripes. Compact padding. No cards, no product-grid — a clean list like Linear's issues.
- **About** (`Panels.tsx`): One-line statement, compact section.
- **Stack** (`Panels.tsx`): Horizontal mono spec strip — compact tags.
- **Process** (`Panels.tsx`): Vertical numbered steps — compact, tight.
- **Contact** (`Closing.tsx`): Clean CTA + hairline chips. Minimal.
- **Footer**: Mono minimal.
- **No ambient glow, no scroll-hint bounce, no continuous CSS animations.**
