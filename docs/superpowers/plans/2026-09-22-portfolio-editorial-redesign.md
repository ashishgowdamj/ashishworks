# Portfolio Editorial Swiss Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Transform Ashish's portfolio website into a high-end, editorial Swiss design style with refined serif typography, crisp structural borders, warm bronze accents, and clean layout hierarchy without any AI slop or glowing gradients.

**Architecture:** Update HTML typography imports (`Instrument Serif`, `Newsreader` or `Playfair Display`), customize CSS design tokens in `index.css` and `tailwind.config.ts`, update `primitives.tsx` for editorial section headers and badge styles, and elevate layout components (`Masthead.tsx`, `WorkList.tsx`, `Panels.tsx`, `Closing.tsx`).

**Tech Stack:** React 18, Vite, TypeScript, Tailwind CSS, Framer Motion, Lucide React icons.

## Global Constraints

- **Typography**: Headers use serif display font (`font-serif` mapped to `Instrument Serif` / `Newsreader` / Georgia fallback), body uses sans (`Inter` / `Geist`), metadata uses `v2-mono` (`JetBrains Mono`).
- **Color Tokens**:
  - Background: Obsidian `#09090b` (`--v2-ink`) and Dark Charcoal `#0f1015` (`--v2-panel`)
  - Accent: Editorial Warm Amber/Bronze `#d97706` / `#f59e0b` (`--v2-accent`), warm tint `rgba(245, 158, 11, 0.12)` (`--v2-accent-dim`)
  - Lines: Hairline borders `#27272a` (`--v2-line`), soft hairline `#18181b` (`--v2-line-soft`)
  - Text: Paper white `#f4f4f5` (`--v2-text`), slate `#a1a1aa` (`--v2-muted`), dim `#71717a` (`--v2-dim`)
- **No Glowing Gradients or Generic Slop**: Hairline crisp lines, structured grids, generous padding, elegant hover transitions (`hover:bg-white/[0.03]`).

---

### Task 1: Typography & CSS Design Tokens Setup

**Files:**
- Modify: `index.html` (add Google Fonts link for `Instrument Serif` / `Newsreader`)
- Modify: `src/index.css` (update `--v2-*` css variables and add `.font-serif-editorial` class)
- Modify: `tailwind.config.ts` (extend `fontFamily` with `serif` and `mono`)

**Interfaces:**
- Produces: CSS variables `--v2-ink`, `--v2-panel`, `--v2-line`, `--v2-text`, `--v2-accent`, `--v2-accent-dim` updated to warm amber/bronze editorial theme; font family classes `.font-serif-editorial` / `font-serif`.

- [ ] **Step 1: Inspect index.html and update Google Fonts import**

Add Google Font link for `Instrument Serif` & `Newsreader`:
```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Inter:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap" rel="stylesheet">
```

- [ ] **Step 2: Update index.css design tokens**

Update the `:root` variables in `src/index.css`:
```css
:root {
  --v2-ink: #09090b;
  --v2-panel: #0f1015;
  --v2-panel-raised: #14151f;
  --v2-line: #27272a;
  --v2-line-soft: #18181b;
  --v2-text: #f4f4f5;
  --v2-muted: #a1a1aa;
  --v2-dim: #71717a;
  --v2-accent: #f59e0b;
  --v2-accent-dim: rgba(245, 158, 11, 0.12);
}

.font-serif-editorial {
  font-family: 'Instrument Serif', Georgia, Cambria, 'Times New Roman', Times, serif;
}
```

- [ ] **Step 3: Extend tailwind.config.ts with font definitions**

Add `fontFamily` to `theme.extend` in `tailwind.config.ts`:
```ts
fontFamily: {
  serif: ['"Instrument Serif"', 'Georgia', 'serif'],
  mono: ['"JetBrains Mono"', 'monospace'],
  sans: ['Inter', 'sans-serif'],
},
```

- [ ] **Step 4: Verify build**

Run: `npm run build`
Expected: Success with no errors.

- [ ] **Step 5: Commit**

```bash
git add index.html src/index.css tailwind.config.ts
git commit -m "style: configure Swiss editorial fonts and warm bronze color tokens"
```

---

### Task 2: Redesign Primitives & Structural Headers

**Files:**
- Modify: `src/components/v2/primitives.tsx`

**Interfaces:**
- Consumes: CSS tokens `--v2-accent`, `--v2-line`, `.font-serif-editorial`
- Produces: `SectionBar`, `Mono`, `Tag`, `Badge`, `Column` with editorial layout styling.

- [ ] **Step 1: Read current primitives.tsx**

Check `src/components/v2/primitives.tsx` content.

- [ ] **Step 2: Refine primitives.tsx with Editorial typography**

Update `SectionBar` to use editorial serif headings or crisp uppercase mono section labels, refine `Tag` and `Badge` styling to look like publication taglines with thin borders, clean padding, and subtle amber accents.

- [ ] **Step 3: Run build check**

Run: `npm run build`
Expected: Success.

- [ ] **Step 4: Commit**

```bash
git add src/components/v2/primitives.tsx
git commit -m "style(primitives): elevate section headers and tags with editorial Swiss styling"
```

---

### Task 3: Redesign Hero & Masthead Header

**Files:**
- Modify: `src/components/v2/Masthead.tsx`

**Interfaces:**
- Consumes: `profile` from `@/lib/content`, `Telemetry` component, `Instrument Serif` font.
- Produces: Refined TopBar with glass effect and warm amber work status badge; Hero section with striking large editorial serif statement ("I build *real-time systems* and the interfaces people actually run them from.") and crisp location/agency badges.

- [ ] **Step 1: Read Masthead.tsx**

Inspect `src/components/v2/Masthead.tsx`.

- [ ] **Step 2: Update Hero typography & layout**

Apply `.font-serif-editorial` / `font-serif` to the main hero headline with italics for emphasized terms ("real-time systems"), refined line-height (1.1), larger headline scaling (`text-3xl sm:text-5xl md:text-6xl`), elegant subtle text selection style, and clean spacing around the telemetry bar.

- [ ] **Step 3: Run build check**

Run: `npm run build`
Expected: Success.

- [ ] **Step 4: Commit**

```bash
git add src/components/v2/Masthead.tsx
git commit -m "feat(masthead): elevate hero section with large editorial serif typography and amber indicators"
```

---

### Task 4: Redesign Work & Case Studies (WorkList)

**Files:**
- Modify: `src/components/v2/WorkList.tsx`

**Interfaces:**
- Consumes: `projects` from `@/lib/projects`, `AnimatePresence` from `framer-motion`.
- Produces: Project rows with crisp hover states, expandable publication-style case study details, metric count-ups, problem/solution cards with thin hairline borders.

- [ ] **Step 1: Read WorkList.tsx**

Inspect `src/components/v2/WorkList.tsx`.

- [ ] **Step 2: Refine WorkRow & Detail cards**

Style project rows with hairline borders (`border-b border-[var(--v2-line-soft)]`), custom chevron indicators, hover fill (`hover:bg-white/[0.02]`), expandable case studies with image frame styling (`border border-[var(--v2-line)] rounded-sm`), metric callouts styled with monospace values and clean muted labels, and problem/solution notes.

- [ ] **Step 3: Run build check**

Run: `npm run build`
Expected: Success.

- [ ] **Step 4: Commit**

```bash
git add src/components/v2/WorkList.tsx
git commit -m "feat(work): implement editorial case study rows with metric callouts and crisp borders"
```

---

### Task 5: Redesign Content Panels (Now, Experience, Stack, Process, Services, FAQs, Education)

**Files:**
- Modify: `src/components/v2/Panels.tsx`

**Interfaces:**
- Consumes: `now`, `experience`, `stack`, `process`, `services`, `faqs`, `education` from `@/lib/content`.
- Produces: Clean, readable panel blocks with editorial section headings, subtle borders, step numbers (`01`, `02`, `03`), and organized stack grids.

- [ ] **Step 1: Read Panels.tsx**

Inspect `src/components/v2/Panels.tsx`.

- [ ] **Step 2: Refine Panel components**

Update `ExperiencePanel`, `StackPanel`, `ProcessPanel`, `ServicesPanel`, `FaqPanel`, and `EducationPanel`:
- Process steps with large light serif numbers (`font-serif text-2xl text-[var(--v2-accent)]`).
- Stack groups with neat grid layout and clear rationale for each tool.
- Experience entries styled with company names in bold paper white, position, and period in muted mono.
- FAQ items with sleek disclosure toggles or structured question-answer pairs.

- [ ] **Step 3: Run build check**

Run: `npm run build`
Expected: Success.

- [ ] **Step 4: Commit**

```bash
git add src/components/v2/Panels.tsx
git commit -m "feat(panels): refine experience, stack, process, and FAQ panels with Swiss editorial structure"
```

---

### Task 6: Redesign Closing & Contact Panel

**Files:**
- Modify: `src/components/v2/Closing.tsx`

**Interfaces:**
- Consumes: `profile` from `@/lib/content`.
- Produces: Striking editorial contact callout section and clean minimalist footer.

- [ ] **Step 1: Read Closing.tsx**

Inspect `src/components/v2/Closing.tsx`.

- [ ] **Step 2: Refine ContactPanel & FooterBar**

Design a closing CTA banner using editorial serif headline ("Let's build something real together."), quick action buttons (Email, LinkedIn, Call, Download CV) with amber subtle highlights, and a clean footer with current timestamp ("September 2026").

- [ ] **Step 3: Run build check**

Run: `npm run build`
Expected: Success.

- [ ] **Step 4: Commit**

```bash
git add src/components/v2/Closing.tsx
git commit -m "feat(closing): implement editorial contact banner and refined footer"
```

---

### Task 7: Full Site Verification & Mobile Responsiveness

**Files:**
- Read/Check: `src/pages/Index.tsx`, `src/App.tsx`

- [ ] **Step 1: Run Vite Build & Linter**

Run: `npm run build && npm run lint`
Expected: 0 errors.

- [ ] **Step 2: Verify all assets and links**

Ensure all images (`/work/fleettrack-login.png`, `/advina-hero.png`, etc.) load properly and no broken imports exist.

- [ ] **Step 3: Final Commit**

```bash
git add .
git commit -m "chore: complete Swiss editorial portfolio redesign verification"
```
