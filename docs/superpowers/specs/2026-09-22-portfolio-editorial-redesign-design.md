# Design Spec: Portfolio Editorial Swiss Redesign

## 1. Overview & Objectives
Redesign Ashish Gowda M J's portfolio (`ashishworks`) into a high-end editorial Swiss-style design. The objective is to replace the current functional/sparse terminal layout with an authoritative, impeccably crafted, clean, and publication-grade portfolio that highlights real-world shipping experience (FleetTrack, Offers Unlimited, Advina, Dhanvith, etc.) without any generic AI slop or glowing gradients.

## 2. Visual Direction & Typography
- **Aesthetic**: Architectural editorial / Swiss design studio. Calm, authoritative, generous whitespace, razor-thin borders (`1px solid rgba(255,255,255,0.08)`).
- **Typography**: 
  - Headers: Editorial serif (e.g. `Instrument Serif` or Georgia/Playfair display styling via CSS) paired with clean grotesque sans-serif (`Inter` / `Geist`).
  - Metadata / Monospace: Crisp monospaced tags and indicators (`v2-mono`).
- **Color Palette**:
  - Base: Deep obsidian (`#09090b` / `#0f1015`).
  - Text: Paper white (`#f4f4f5`), Muted slate (`#a1a1aa`).
  - Accent: Sophisticated warm bronze/copper or amber (`#f59e0b` or custom editorial brass `#d4af37` / warm orange-amber).

## 3. Structural Layout & Components
- **Top Navigation / Masthead**: Fixed clean header with brand mark (`AG`), live status ping ("open to work"), and resume download.
- **Hero**: Striking editorial headline using editorial serif typography, precise professional summary, live telemetry mini-widget, and location/agency pills.
- **Projects & Case Studies (WorkList)**: Categorized or chronological project archive with editorial typography, expandable case studies with clean layout, metrics count-ups, problem statements, contribution notes, and tech stacks.
- **Now & Experience Panels**: What Ashish is currently building, chronological work history at Dhanvith Ventures and Ideafloats.
- **Stack & Process**: Pragmatic breakdown of tools and workflow steps.
- **FAQs & Closing**: Honest answers to common client questions and direct contact channels.

## 4. Implementation Plan Outline
1. Set up fonts (Google Fonts for `Instrument Serif` and `Inter` / `JetBrains Mono`), update `tailwind.config.ts` and `index.css`.
2. Refine styling tokens (`--v2-*` variables) to match the editorial Swiss aesthetic.
3. Update component layers (Masthead, Hero, WorkList, Panels, Closing) with refined typography, micro-interactions, and borders.
4. Verify build and check for type safety.
