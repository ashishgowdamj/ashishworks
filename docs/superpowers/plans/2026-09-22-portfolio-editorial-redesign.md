# Portfolio Linear-Style Redesign — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Transform the entire v2 surface into Linear.app-style: all-sans-serif typography, left-aligned dense layout, slim left nav rail, Linear-style issue-list rows for work, compact flowing sections, purposeful minimal motion. No decorative gradients, glow, bouncing, or rolling animations.

**Architecture:** Rewrite `Nav.tsx` (left rail + scroll-spy), `Masthead.tsx` (all-sans hero, left-aligned), `WorkShowcase.tsx` (Linear-style issue-list rows), `Panels.tsx` (About/Stack/Process compact), `Closing.tsx` (Contact + Footer), `Index.tsx`; clean up `index.css` (remove ambient-glow, scroll-bounce, keep flat tokens); strip serif from hero (all sans).

**Tech Stack:** React 18, Vite, TypeScript, Tailwind CSS, Framer Motion, Lucide React.

## Global Constraints
- **All-sans-serif**: `font-sans` (Inter) for EVERYTHING — hero headlines, section titles, body. NO `font-serif`. Remove serif from any component.
- **Left-aligned**: Content starts at left margin, not centered. Sections left-aligned within `max-w-3xl` or full-width.
- **Compact flowing sections**: `py-16 sm:py-20` (NOT full-viewport). Sections flow naturally.
- **Colors**: `--v2-ink:#09090b`, `--v2-panel:#0f0f12`, `--v2-accent:#f59e0b`, `--v2-accent-dim:rgba(245,158,11,0.12)`, `--v2-line:#27272a`, `--v2-text:#f4f4f5`, `--v2-muted:#a1a1aa`, `--v2-dim:#71717a`.
- **Anti-slop**: NO gradients except intentional. NO glow, glass, neon, bouncing, rolling. Hairline borders only. No continuous CSS animations.
- **Motion**: Framer-motion `Reveal` (fade-up on scroll, `viewport={{ once: true }}`). Hero headline fades in on load. Respect `prefers-reduced-motion`. NO `whileInView` slide loops, NO CSS keyframe infinite animations.
- **Left nav rail** (`lg+`): Fixed left `w-56`, logo `ashish` at top, mono section items (`01 work`, `02 stack`, `03 about`, `04 contact`) with active amber dot, scroll-spy via IntersectionObserver. Collapses to top bar on mobile.
- **Work rows**: Linear-style list — status badge, title (bold sans), domain (mono), year, tech tags, `→` arrow. Alternating subtle stripes. Compact.

---

### Task 1: CSS Cleanup — Strip Serif, Ambient, Scroll-Hint

**Files:**
- Modify: `src/index.css`
- Modify: `tailwind.config.ts`

**Interfaces:**
- Produces: Clean flat tokens, no ambient-glow/scroll-bounce keyframes, `font-sans` only (remove `serif`/`display` families), `.v2-rail` styles, tighter section padding tokens.

- [ ] **Step 1: Read `src/index.css` and `tailwind.config.ts`.**

- [ ] **Step 2: Rewrite `src/index.css` v2-token block** — Remove `@keyframes ambient-glow`, `@keyframes scroll-bounce`, `.v2-ambient-glow` rule, `.v2-scroll-hint` rule. Keep `.v2-nav`, `.v2-hairline`, `.v2-field`, `.v2-column`, `.v2-divide`, `.v2-root`, `.v2-mono`. Add `.v2-rail` styles (fixed left rail, active dot). Ensure `.v2-root` has `overflow-x: hidden`. Keep `--v2-*` tokens (update `--v2-panel` to `#0f0f12`). Remove `.font-serif-editorial` class if present (all-sans now).

- [ ] **Step 3: Update `tailwind.config.ts`** — Remove `serif` and `display` from `fontFamily`. Keep `sans` (Inter, 400/600/700/800) and `mono` (JetBrains Mono). Ensure no serif family remains.

- [ ] **Step 4: Verify `npm run build` passes.**

- [ ] **Step 5: Commit.**
```bash
git add src/index.css tailwind.config.ts
git commit -m "style: strip serif, ambient animations; set up Linear tokens"
```

---

### Task 2: Left Nav Rail + Top Bar

**Files:**
- Rewrite: `src/components/v2/Nav.tsx`
- Modify: `src/pages/Index.tsx`

**Interfaces:**
- Produces: `Nav.tsx` — fixed left rail (`lg:w-56`) with logo `ashish`, mono section index (`01 work` / `02 stack` / `03 about` / `04 contact`), active amber dot via IntersectionObserver scroll-spy. Collapses to a slim top bar on mobile (hamburger → overlay). All-sans throughout.

- [ ] **Step 1: Read current `Nav.tsx`.**

- [ ] **Step 2: Rewrite `Nav.tsx` as Linear left rail**

```tsx
import { useState, useEffect, useRef } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { profile } from '@/lib/content';

const sections = [
  { label: '01 work', href: '#work' },
  { label: '02 stack', href: '#stack' },
  { label: '03 about', href: '#about' },
  { label: '04 contact', href: '#contact' },
];

export const Nav = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState('work');
  const sectionRefs = useRef<Record<string, HTMLDivElement | null>>({});

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', on);
    return () => window.removeEventListener('scroll', on);
  }, []);

  // Scroll-spy via IntersectionObserver
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { threshold: 0.4 }
    );
    Object.values(sectionRefs.current).forEach((el) => {
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  const rail = (
    <aside className="fixed left-0 top-0 h-full w-56 bg-[var(--v2-ink)] border-r border-[var(--v2-line)] z-50 flex flex-col pt-6 px-4 hidden lg:flex">
      <a href="#home" className="font-sans font-extrabold text-xl tracking-tight mb-10" style={{ color: 'var(--v2-text)' }}>
        ashish
      </a>
      <nav className="flex flex-col gap-1">
        {sections.map((s) => (
          <a
            key={s.label}
            href={s.href}
            ref={(el) => { if (el) sectionRefs.current[s.href.replace('#', '')] = el; }}
            className={`flex items-center gap-2 px-3 py-2 rounded text-xs tracking-wider uppercase transition-colors ${
              active === s.href.replace('#', '') ? 'text-[var(--v2-accent)] bg-[var(--v2-accent-dim)]' : 'text-[var(--v2-muted)] hover:text-[var(--v2-text)]'
            }`}
          >
            {active === s.href.replace('#', '') && (
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--v2-accent)]" />
            )}
            {s.label}
          </a>
        ))}
      </nav>
    </aside>
  );

  return (
    <>
      {rail}
      {/* Top bar (mobile) / slim header */}
      <header className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-300 ${scrolled ? 'bg-[rgba(9,9,11,0.9)] backdrop-blur-md border-b border-[var(--v2-line)]' : 'bg-transparent'}`}>
        <div className="flex items-center justify-between px-6 sm:px-10 h-14">
          <a href="#home" className="font-sans font-extrabold text-lg tracking-tight lg:hidden" style={{ color: 'var(--v2-text)' }}>ashish</a>
          <div className="hidden sm:flex items-center gap-6">
            {sections.map((s) => (
              <a key={s.label} href={s.href} className="text-xs tracking-wider uppercase" style={{ color: 'var(--v2-muted)' }}>{s.label}</a>
            ))}
            <a href={profile.resumePath} download className="text-xs tracking-wider uppercase px-3 py-1 rounded border border-[var(--v2-line)]" style={{ color: 'var(--v2-muted)' }}>cv</a>
          </div>
          <button onClick={() => setMenuOpen(true)} className="sm:hidden" style={{ color: 'var(--v2-text)' }}><Menu className="w-5 h-5" /></button>
        </div>
      </header>
      <AnimatePresence>
        {menuOpen && (
          <div className="fixed inset-0 z-50 bg-[rgba(9,9,11,0.95)] flex flex-col items-center justify-center gap-6" onClick={() => setMenuOpen(false)}>
            <button onClick={() => setMenuOpen(false)} className="absolute top-6 right-6" style={{ color: 'var(--v2-text)' }}><X className="w-6 h-6" /></button>
            {sections.map((s) => (
              <a key={s.label} href={s.href} onClick={() => setMenuOpen(false)} className="font-sans text-2xl" style={{ color: 'var(--v2-text)' }}>{s.label}</a>
            ))}
            <a href={profile.resumePath} download className="mt-4 text-sm tracking-wider uppercase px-4 py-2 rounded border border-[var(--v2-line)]" style={{ color: 'var(--v2-muted)' }}>cv</a>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};
```

All-sans, no serif anywhere. `active` state via IntersectionObserver scroll-spy. `focus-visible:ring-[var(--v2-accent)]` on all interactive elements. Mobile hamburger → full overlay.

- [ ] **Step 3: Update `Index.tsx`** — Add `ref` callbacks to sections for scroll-spy, wrap sections in refs matching section IDs. Ensure `<section id="work">`, `<section id="stack">`, etc. exist and are ref-able.

- [ ] **Step 4: Verify `npm run build` passes.**

- [ ] **Step 5: Commit.**
```bash
git add src/components/v2/Nav.tsx src/pages/Index.tsx
git commit -m "feat: add Linear left nav rail with scroll-spy"
```

---

### Task 3: All-Sans Hero + About

**Files:**
- Rewrite: `src/components/v2/Masthead.tsx`
- Modify: `src/components/v2/Panels.tsx`
- Modify: `src/pages/Index.tsx`

**Interfaces:**
- Produces: `Masthead.tsx` — all-sans massive bold headline (`font-sans font-extrabold text-4xl sm:text-5xl lg:text-6xl`), left-aligned, subhead, CTA `Explore →`. Compact section (not full-viewport). `Panels.tsx` — `AboutPanel` compact one-liner statement.

- [ ] **Step 1: Rewrite `Masthead.tsx`** — All-sans hero. Left-aligned. Compact (`py-20`). Massive bold headline "I build real-time systems." with `real-time systems` in bold amber (not italic serif). Subhead in muted sans. CTA `Explore →` (amber, arrow). NO ambient glow, NO serif, NO centered layout. Left-aligned within `max-w-3xl`.

- [ ] **Step 2: Update `Panels.tsx` — `AboutPanel`** — Compact section, `py-16`, left-aligned. One bold sans statement + one muted line. No centering.

- [ ] **Step 3: Update `Index.tsx`** — Wire `<Nav />`, `<Hero />` (from Masthead), `<section id="about">` (AboutPanel). Section order: Nav, Hero, About, ...

- [ ] **Step 4: Verify `npm run build` passes.**

- [ ] **Step 5: Commit.**
```bash
git add src/components/v2/Masthead.tsx src/components/v2/Panels.tsx src/pages/Index.tsx
git commit -m "feat: add all-sans hero and compact about section"
```

---

### Task 4: Work as Linear-Style Issue List

**Files:**
- Rewrite: `src/components/v2/WorkShowcase.tsx`
- Modify: `src/pages/Index.tsx`

**Interfaces:**
- Produces: `WorkShowcase.tsx` — Linear-style issue-list rows. Each project = a compact row: status badge (`LIVE`/`INTERNAL`/`PERSONAL`), title (bold sans), domain (mono small), year, up to 3 tech tags, `→` arrow. Alternating subtle `bg-white/[0.02]` stripes. Compact `py-3` rows. Status badge uses `Tag` component (refined: `live`=amber pulse dot, `internal`=solid, `personal`=dim). No cards, no product-grid, no featured hero row — just a clean list.

- [ ] **Step 1: Read current `WorkShowcase.tsx` and `projects.ts`.**

- [ ] **Step 2: Rewrite `WorkShowcase.tsx` as Linear issue-list**

```tsx
const WorkShowcase = () => (
  <section id="work" ref={(el) => { ... }} className="py-16">
    <div className="max-w-3xl mx-auto px-6 sm:px-10 lg:px-20">
      <div className="flex items-baseline justify-between mb-6">
        <h2 className="font-sans font-extrabold text-2xl">Work</h2>
        <span className="v2-mono text-xs" style={{ color: 'var(--v2-dim)' }}>{projects.length} projects</span>
      </div>
      <div className="border-t border-[var(--v2-line)]">
        {projects.map((project, i) => (
          <Reveal key={project.title} delay={i * 0.04}>
            <a href={project.link || '#'} className="group flex items-center gap-4 px-4 py-3 hover:bg-white/[0.02] transition-colors border-b border-[var(--v2-line-soft)] focus-visible:ring-1 focus-visible:ring-[var(--v2-accent)]">
              <span className={`w-2 h-2 rounded-full shrink-0 ${project.status === 'live' ? 'bg-[var(--v2-accent)]' : project.status === 'internal' ? 'bg-[var(--v2-muted)]' : 'bg-[var(--v2-dim)]'}`} />
              <span className="font-sans font-semibold text-sm flex-1">{project.title}</span>
              <span className="v2-mono text-[10px]" style={{ color: 'var(--v2-dim)' }}>{project.domain}</span>
              <span className="v2-mono text-[10px]" style={{ color: 'var(--v2-dim)' }}>{project.year}</span>
              <ArrowUpRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" style={{ color: 'var(--v2-accent)' }} />
            </a>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);
```

- Status dot: `live` = amber pulse (animate with a subtle CSS pulse — or just solid amber), `internal` = muted, `personal` = dim.
- Alternating: `bg-white/[0.02]` on odd rows via `i % 2 === 1`.
- `Reveal` for scroll fade-in. `useReducedMotion` respected.
- Compact rows, `py-3`, hairline bottom borders.
- No cards, no images, no product grid, no featured section. Clean list.

- [ ] **Step 3: Update `Index.tsx`** — Replace previous WorkShowcase with the new issue-list. Ensure `<section id="work">` has ref for scroll-spy.

- [ ] **Step 4: Verify `npm run build` passes.**

- [ ] **Step 5: Commit.**
```bash
git add src/components/v2/WorkShowcase.tsx src/pages/Index.tsx
git commit -m "feat: convert work to Linear-style issue-list"
```

---

### Task 5: Compact Stack, Process, Footer

**Files:**
- Rewrite: `src/components/v2/Panels.tsx` (Stack, Process)
- Rewrite: `src/components/v2/Closing.tsx`
- Modify: `src/pages/Index.tsx`

**Interfaces:**
- Produces: `Panels.tsx` — `StackStrip` compact horizontal mono tags, `ProcessTimeline` compact vertical numbered steps (left-aligned, tight). `Closing.tsx` — Contact CTA (left-aligned, hairline chips) + Footer (mono minimal). All-sans, left-aligned, compact `py-16`.

- [ ] **Step 1: Rewrite `Panels.tsx`** — 
  - `StackStrip`: `border-t border-b border-[var(--v2-line)] py-6`. Mono tags (`text-xs`) evenly spaced, wrap. Compact. No `overflow-x-auto` (Linear is dense).
  - `ProcessTimeline`: Vertical numbered steps. Each row: left big mono number (`text-2xl` amber) + title (bold sans) + detail (muted). Compact `py-4` per step. Vertical line spine on left. Alternating left/right is too complex — keep all left-aligned with numbers on left. Tight.
  - Keep `FaqPanel` (accordion, left-aligned, compact).
  - Keep `EducationPanel` (compact EDU/CERT line).
  - Remove `AboutPanel` (moved to Masthead area in Task 3 — or keep if separate). Actually keep About as a compact section in Panels if not in hero. Let me keep a compact `AboutPanel` in Panels too for the "about" section. Actually, the hero IS the about. Let me make the sections: Hero (with tagline), Work, Stack, Process, FAQ, Education, Contact. The `#about` section can be the hero tagline. Let me keep `AboutPanel` as a compact section.

- [ ] **Step 2: Rewrite `Closing.tsx`** — Contact CTA left-aligned. `h2` bold sans "Open a channel", one-liner sub, hairline chips (email amber-primary, others ghost with `focus-visible:ring-[var(--v2-accent)]`). Footer: mono minimal (`© 2026 ashish gowda · session · Bengaluru · est 2022 · sign-off sep 2026`), `py-6`, hairline top. `quickStats` tally strip — keep as instrumented numbers (font-sans bold + mono labels).

- [ ] **Step 3: Update `Index.tsx`** — Wire all sections in order with refs for scroll-spy: `#home` (hero), `#work`, `#stack`, `#about`, `#process`, `#faq`, `#edu`, `#contact`.

- [ ] **Step 4: Verify `npm run build` passes.**

- [ ] **Step 5: Commit.**
```bash
git add src/components/v2/Panels.tsx src/components/v2/Closing.tsx src/pages/Index.tsx
git commit -m "feat: add Linear compact stack, process, contact, footer"
```

---

### Task 6: Index Assembly & Full Verification

**Files:**
- Finalize: `src/pages/Index.tsx`
- Read/Check: `src/App.tsx`, assets, routes

- [ ] **Step 1: Finalize `src/pages/Index.tsx`** — Assemble: `<Nav />` + `<section id="home">` (hero) + `<section id="work">` (issue-list) + `<section id="stack">` + `<section id="about">` + `<section id="process">` + `<section id="faq">` + `<section id="edu">` + `<section id="contact">` + `<FooterBar>`. All sections left-aligned, `py-16 sm:py-20`, `px-6 sm:px-10 lg:px-20`, `max-w-3xl mx-auto`. Section refs for scroll-spy. Remove any centering classes. Remove any `font-serif`. Remove `Column` wrapper (full-width).

- [ ] **Step 2: Strip ALL serif** — `grep -r "font-serif\|font-serif-editorial" src/` — must return nothing. Remove any `<em className="italic">` serif styling. Ensure `Index.tsx` and all components use only `font-sans` / `font-extrabold` / `font-semibold` / `font-normal`.

- [ ] **Step 3: Remove unused imports** — Prune `SectionBar`, `Tag` imports if no longer used in Index/Masthead. Keep `Tag` in WorkShowcase for status badges (or use inline dots). Keep `Mono` where needed.

- [ ] **Step 4: Verify assets** — `advina-hero.png`, `dhanvith-hero.png`, `/work/fleettrack-login.png` exist. But since WorkShowcase is now a list (no images), project images are NOT rendered. The hero images are no longer used. That's fine.

- [ ] **Step 5: Run full verification:**
```bash
npm run build && npm run lint && npx tsc --noEmit
```
Expect: build passes, lint 0 new errors, tsc clean.

- [ ] **Step 6: Restart dev server and confirm the site renders.**

- [ ] **Step 7: Commit.**
```bash
git add src/pages/Index.tsx
git commit -m "chore: assemble final Linear-style portfolio and verify"
```

---

### Post-Plan: Final Review
After all tasks, run the final whole-branch review, triage deferred minors, and clean up the workspace.
