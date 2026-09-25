# Portfolio Apple-Style Dark Redesign — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Transform the entire v2 surface into a premium, Apple-style dark portfolio — cinematic hero, product-like work showcase, ambient glow, massive serif type, scroll-driven reveals, generous spacing. No slop.

**Architecture:** Rewrite `Masthead.tsx` (Nav + cinematic Hero), create `Nav.tsx`, `WorkShowcase.tsx`, `About.tsx`, `StackStrip.tsx`, `ProcessTimeline.tsx`; refactor `Panels.tsx` (About + Stack + Process), `Closing.tsx` (Contact + Footer), `Index.tsx`; add ambient glow + nav styles to `index.css`. Keep all content data (`content.ts`, `projects.ts`) and shared helpers (`motion.tsx` Reveal/CountUp, `primitives.tsx` Mono/Tag) intact.

**Tech Stack:** React 18, Vite, TypeScript, Tailwind CSS, Framer Motion, Lucide React.

## Global Constraints

- **Dark only**: `defaultTheme="dark"` already in `App.tsx`. No light mode.
- **Typography**: `Instrument Serif` (`font-serif`) for hero headlines + section titles; `Inter` (`font-sans`) for body/subheads (load weights 400, 600, 700, 800); `JetBrains Mono` (`v2-mono`) for metadata. Hero headline: `text-5xl sm:text-7xl lg:text-8xl`, tight tracking, centered, `leading-[0.95]`.
- **Colors**: `--v2-ink:#09090b`, `--v2-panel:#0f1015`, `--v2-accent:#f59e0b`, `--v2-accent-dim:rgba(245,158,11,0.12)`, `--v2-line:#27272a`, `--v2-text:#f4f4f5`, `--v2-muted:#a1a1aa`, `--v2-dim:#71717a`.
- **Anti-slop**: NO gradients except the intentional hero ambient glow. NO glow, NO glass, NO neon, NO blur cards. Hairline borders (`1px solid var(--v2-line)`) only where needed.
- **Spacing**: 8px-based generous system. Sections: `py-20 sm:py-28 lg:py-36`. Container: `px-6 sm:px-10 lg:px-20`. Max content width: `max-w-6xl` or `max-w-[1200px]`.
- **Animations**: Scroll-triggered reveals via `Reveal` (framer-motion `whileInView`). Hero headline fades up on load. Work rows alternate slide-in (left/right). Respect `prefers-reduced-motion`.
- **Apple "scenes"**: Hero fills viewport; each section is a deliberate scene with breathing room.

---

### Task 1: Theme Tokens, Apple Spacing & Ambient Glow

**Files:**
- Modify: `src/index.css`
- Modify: `tailwind.config.ts`

**Interfaces:**
- Produces: Ambient glow keyframes, nav styles, Apple spacing tokens, extended `font-sans` weights (400/600/700/800), `.v2-ambient-glow`, `.v2-nav`, `.v2-hairline`, `.v2-scroll-hint` utilities.

- [ ] **Step 1: Read `src/index.css` and `tailwind.config.ts`.**

- [ ] **Step 2: Add `font-sans` weights to `tailwind.config.ts`**

In `theme.extend.fontFamily`, ensure `sans` includes weights 400/600/700/800 (Inter already loads these). Add a `display` family mapping to `Instrument Serif` if not present. Extend:
```ts
fontFamily: {
  serif: ['"Instrument Serif"', 'Georgia', 'serif'],
  sans: ['Inter', 'sans-serif'],
  mono: ['"JetBrains Mono"', 'monospace'],
},
```

- [ ] **Step 3: Add ambient glow keyframes + nav + spacing utilities to `src/index.css`**

Add `@layer utilities` additions:
```css
/* Ambient warm glow behind hero */
@keyframes ambient-glow {
  0%, 100% { opacity: 0.6; transform: translate(0, 0) scale(1); }
  50% { opacity: 0.85; transform: translate(-2%, -1%) scale(1.04); }
}
.v2-ambient-glow {
  position: absolute;
  width: 600px; height: 600px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(245,158,11,0.12) 0%, transparent 70%);
  filter: blur(80px);
  animation: ambient-glow 8s ease-in-out infinite;
  pointer-events: none;
}
/* Nav backdrop */
.v2-nav {
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
}
/* Subtle hairline utility */
.v2-hairline {
  border: 1px solid var(--v2-line);
}
/* Scroll hint chevron */
@keyframes scroll-bounce {
  0%, 100% { transform: translateY(0); opacity: 0.5; }
  50% { transform: translateY(6px); opacity: 1; }
}
.v2-scroll-hint { animation: scroll-bounce 2s ease-in-out infinite; }
```

Also update `.v2-field` to use a subtler plotter grid (keep existing dotted pattern but ensure it's faint). Ensure `.v2-root` has `overflow-x: hidden` to prevent horizontal scroll on full-bleed sections.

- [ ] **Step 4: Verify `npm run build` passes.**

- [ ] **Step 5: Commit.**
```bash
git add src/index.css tailwind.config.ts
git commit -m "style: add Apple spacing tokens, ambient glow, and nav styles"
```

---

### Task 2: Slim Fixed Nav + Cinematic Hero

**Files:**
- Create: `src/components/v2/Nav.tsx`
- Modify: `src/components/v2/Masthead.tsx`
- Modify: `src/pages/Index.tsx`

**Interfaces:**
- Produces: `Nav.tsx` with fixed top bar (logo `ashish` serif, centered links `work · about · contact`, subtle resume link, scroll-dependent backdrop), mobile hamburger overlay; `Masthead.tsx` rewritten as full-viewport cinematic hero with gradient background + ambient amber glow, centered massive serif headline, subhead, CTA, scroll hint.

- [ ] **Step 1: Read `Nav.tsx` (create) and current `Masthead.tsx`.**

- [ ] **Step 2: Create `src/components/v2/Nav.tsx`**

```tsx
import { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const links = [
  { label: 'work', href: '#work' },
  { label: 'about', href: '#about' },
  { label: 'contact', href: '#contact' },
];

export const Nav = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', on);
    return () => window.removeEventListener('scroll', on);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-500 ${scrolled ? 'bg-[rgba(9,9,11,0.85)] v2-nav backdrop-blur-md border-b border-[var(--v2-line)]' : 'bg-transparent'}`}
      >
        <nav className="max-w-6xl mx-auto px-6 sm:px-10 lg:px-20 h-16 sm:h-20 flex items-center justify-between">
          <a href="#home" className="font-serif text-xl sm:text-2xl tracking-tight" style={{ color: 'var(--v2-text)' }}>
            ashish
          </a>
          <div className="hidden sm:flex items-center gap-8">
            {links.map((l) => (
              <a key={l.label} href={l.href} className="text-sm tracking-widest uppercase" style={{ color: 'var(--v2-muted)' }}>
                {l.label}
              </a>
            ))}
            <a href={profile.resumePath} download className="ml-2 text-xs tracking-widest uppercase px-3 py-1.5 rounded border border-[var(--v2-line)]" style={{ color: 'var(--v2-muted)' }}>
              cv
            </a>
          </div>
          <button onClick={() => setMenuOpen(true)} className="sm:hidden" style={{ color: 'var(--v2-text)' }}>
            <Menu className="w-5 h-5" />
          </button>
        </nav>
      </motion.header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[rgba(9,9,11,0.95)] flex items-center justify-center"
            onClick={() => setMenuOpen(false)}
          >
            <button onClick={() => setMenuOpen(false)} className="absolute top-6 right-6" style={{ color: 'var(--v2-text)' }}>
              <X className="w-6 h-6" />
            </button>
            <div className="flex flex-col items-center gap-8">
              {links.map((l) => (
                <a key={l.label} href={l.href} onClick={() => setMenuOpen(false)} className="font-serif text-2xl sm:text-3xl" style={{ color: 'var(--v2-text)' }}>
                  {l.label}
                </a>
              ))}
              <a href={profile.resumePath} download className="mt-4 text-sm tracking-widest uppercase px-4 py-2 rounded border border-[var(--v2-line)]" style={{ color: 'var(--v2-muted)' }}>
                cv
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
```

- [ ] **Step 3: Rewrite `Masthead.tsx` as cinematic hero**

Replace the entire file. Hero: full-viewport (`min-h-screen`), relative, gradient background (`from-[#09090b] via-[#0d0d10] to-[#09090b]`) + `.v2-ambient-glow` absolute positioned top-right, centered flex column. Content:
- Eyebrow (mono, small, spaced, amber): `ashish gowda · software developer`
- Headline (serif, massive, centered): `Real-time systems.` — with the phrase wrapped in italic serif. Actually Apple uses a single bold serif line. Let me use: `I build real-time systems.` as the headline with `real-time systems` in italic serif.
- Subhead (sans, muted, centered, max-w-md): `Interfaces people actually run them from.`
- CTA: `See the work →` (amber, inline arrow, centered link).
- Scroll hint at bottom: chevron down with `scroll` mono label, `.v2-scroll-hint`.

Use `Reveal` for the content entrance on load (stagger). Keep `useReducedMotion`. The existing Telemetry is dropped (it's Live-System Console specific).

- [ ] **Step 4: Update `src/pages/Index.tsx`**

Replace the `v2-root Column` structure with: `<> <Nav /> <section id="home"> <Hero /> </section> ...`. The `Column` wrapper is dropped (Apple uses full-bleed, not a narrow column). Each section gets full-width with `max-w-6xl mx-auto px-6 sm:px-10 lg:px-20`.

Keep `FooterBar` import and render at the end.

- [ ] **Step 5: Verify `npm run build` passes.**

- [ ] **Step 6: Commit.**
```bash
git add src/components/v2/Nav.tsx src/components/v2/Masthead.tsx src/pages/Index.tsx
git commit -m "feat: add slim fixed nav and cinematic hero"
```

---

### Task 3: Work Showcase — Featured Project + Grid

**Files:**
- Create: `src/components/v2/WorkShowcase.tsx`
- Modify: `src/components/v2/WorkList.tsx` (keep but refactor for internal use)
- Modify: `src/pages/Index.tsx`

**Interfaces:**
- Produces: `WorkShowcase.tsx` — featured project (FleetTrack) as a large product row filling ~min-h-[80vh], plus a 7-project grid (2-col lg / 1-col mobile) with alternating slide-in reveal. Each card: image frame, title, domain label, tags, `Explore →`. Missing images get refined gradient placeholder frames.

- [ ] **Step 1: Read `WorkList.tsx` and `projects.ts`.**

- [ ] **Step 2: Create `src/components/v2/WorkShowcase.tsx`**

Structure:
```tsx
// Featured project (e.g., FleetTrack) — large product row
<section id="work" className="relative min-h-[80vh] flex items-center">
  <div className="max-w-6xl mx-auto px-6 sm:px-10 lg:px-20 w-full grid lg:grid-cols-2 gap-10 items-center">
    {/* Image frame */}
    <div className="rounded-xl overflow-hidden border border-[var(--v2-line)]">
      <img src="/work/fleettrack-login.png" alt="FleetTrack" className="w-full h-auto" />
    </div>
    {/* Details */}
    <div>
      <Mono dim>REAL-TIME · 2025</Mono>
      <h2 className="font-serif text-3xl sm:text-5xl mt-3">FleetTrack</h2>
      <p className="text-[var(--v2-muted)] mt-3">Real-time tracking console for a live vehicle fleet.</p>
      {/* metrics */}
      <div className="flex gap-8 mt-4">
        <span className="font-serif text-2xl" style={{color:'var(--v2-accent)'}}><CountUp value="2,000+" /> vehicles</span>
        <span className="font-serif text-2xl" style={{color:'var(--v2-accent)'}}><CountUp value="<200ms" /> latency</span>
      </div>
      <a href="..." className="inline-flex items-center gap-1.5 mt-6 text-sm font-medium" style={{color:'var(--v2-accent)'}}>
        Explore <ArrowUpRight className="w-4 h-4" />
      </a>
    </div>
  </div>
</section>

// Grid: remaining projects
<section className="py-20 sm:py-28">
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-8">
    {projects.filter(p => p.title !== 'FleetTrack').map((project, i) => (
      <Reveal key={project.title} delay={i*0.05} className={i%2===0 ? 'sm:translate-x-0' : 'sm:translate-x-[40px]'}>
        <ProjectCard project={project} />
      </Reveal>
    ))}
  </div>
</section>
```

`ProjectCard`: image (or styled placeholder if no `project.image` — use a refined dark gradient frame `bg-gradient-to-br from-[var(--v2-panel-raised)] to-[var(--v2-panel)]` with a subtle mono label), title, domain, tech tags (2-3), `Explore →`. Hairline border. Hover: subtle `bg-white/[0.02]` lift. Alternating slide-in via `translate-x` for odd/even.

Keep `AnimatePresence`/`useReducedMotion`/`CountUp` from existing motion.tsx.

- [ ] **Step 3: Wire into `Index.tsx`** — render `<WorkShowcase />` after the hero.

- [ ] **Step 4: Verify `npm run build` passes.**

- [ ] **Step 5: Commit.**
```bash
git add src/components/v2/WorkShowcase.tsx src/pages/Index.tsx
git commit -m "feat: add Apple-style product showcase for work"
```

---

### Task 4: About, Stack Strip & Process Timeline

**Files:**
- Modify: `src/components/v2/Panels.tsx`
- Modify: `src/pages/Index.tsx`

**Interfaces:**
- Produces: `AboutPanel` (centered minimal sentence), `StackStrip` (horizontal mono spec strip), `ProcessTimeline` (horizontal 5-stage pipeline with mono codes and connectors).

- [ ] **Step 1: Read `Panels.tsx` and `content.ts`.**

- [ ] **Step 2: Add `AboutPanel`, `StackStrip`, `ProcessTimeline` to `Panels.tsx`**

Replace the existing Panel components (Now, Experience, Stack, Process, Services, Faq, Education) with the three new Apple-style ones. Keep the data from `content.ts` but restructure the rendering:

**AboutPanel**: 
```tsx
<section id="about" className="min-h-[60vh] flex items-center">
  <div className="max-w-3xl mx-auto px-6 text-center">
    <p className="font-serif text-2xl sm:text-4xl" style={{color:'var(--v2-text)'}}>
      Shipping real-time systems for teams that need them.
    </p>
    <p className="text-[var(--v2-muted)] mt-4">Currently at Dhanvith Ventures, building products that live behind a login — and running Vortex Lane on the side.</p>
  </div>
</section>
```

**StackStrip**: Horizontal strip, full-width, mono labels evenly spaced. Each item: `name` + `note` as tooltip or below. Subtle dividers. `overflow-x-auto` on mobile.
```tsx
<div className="border-t border-b border-[var(--v2-line)] py-8">
  <div className="max-w-6xl mx-auto px-6 flex flex-wrap items-center justify-center gap-x-12 gap-y-4">
    {stack.flatMap(group => group.items).map(item => (
      <div key={item.name} className="text-center">
        <p className="v2-mono text-sm font-medium" style={{color:'var(--v2-text)'}}>{item.name}</p>
        <p className="v2-mono text-[10px] mt-1" style={{color:'var(--v2-dim)'}}>{item.detail.slice(0,20)}...</p>
      </div>
    ))}
  </div>
</div>
```

**ProcessTimeline**: Horizontal pipeline (desktop), vertical on mobile. 5 stages: `01 validate requirements → 02 cut scope → 03 build thin slices → 04 harden → 05 ship`. Each stage: big serif number (`font-serif text-4xl` amber), mono code `stage:validate`, title, detail. Connected by hairline arrows. Alternating sides (even/odd) on desktop.
```tsx
<div className="relative">
  {/* vertical hairline spine */}
  <div className="absolute left-1/2 top-0 bottom-0 w-px bg-[var(--v2-line)]" />
  {process.map((step, i) => (
    <div key={step.step} className={`flex items-center gap-8 ${i%2===0 ? 'flex-row' : 'flex-row-reverse'}`}>
      <div className="w-1/2 pr-8 text-right">
        <span className="font-serif text-4xl" style={{color:'var(--v2-accent)'}}>{step.step}</span>
        <p className="v2-mono text-[10px] mt-1">stage:{step.title.split(' ')[0].toLowerCase()}</p>
        <h3 className="font-serif text-xl mt-2">{step.title}</h3>
        <p className="text-[var(--v2-muted)] mt-2">{step.detail}</p>
      </div>
      <div className="w-1/2" /> {/* spacer for alternating */}
      {/* stage marker dot on spine */}
    </div>
  ))}
</div>
```
Simplify: stack vertically for safety (avoid complex alternating logic). Each stage: row with left big number + right text. Cleaner.

**FaqPanel + Education**: Keep as compact blocks at the end of the pipeline or fold FAQ into Contact section. Simplify: keep `FaqPanel` (accordion) as `SYS FAQ` with mono questions; fold `education` into a small `CERT` block inside StackStrip area or as a tiny final line.

Actually, to keep scope manageable and Apple-like (minimal sections), let me define the final sections as: Nav · Hero · Work · About · Stack · Process · FAQ · Contact · Footer. Keep FAQ and a compact Education/CERT line. Services (channels) fold into Contact.

- [ ] **Step 3: Wire into `Index.tsx`** — add `<AboutPanel />`, `<StackStrip />`, `<ProcessTimeline />`.

- [ ] **Step 4: Verify `npm run build` passes.**

- [ ] **Step 5: Commit.**
```bash
git add src/components/v2/Panels.tsx src/pages/Index.tsx
git commit -m "feat: add About, Stack strip, and Process timeline"
```

---

### Task 5: Contact CTA + Connection Log Footer

**Files:**
- Modify: `src/components/v2/Closing.tsx`

**Interfaces:**
- Produces: `ContactPanel` — centered Uplink Request CTA with heading, hairline chips (email/LinkedIn/phone/CV), amber primary email. `FooterBar` — minimal connection log (`session · Bengaluru · est 2022 · uptime 3y+ · sign-off 2026`).

- [ ] **Step 1: Read `Closing.tsx`.**

- [ ] **Step 2: Rewrite `Closing.tsx`**

ContactPanel: centered, generous padding, serif heading `Open a channel`, one-liner sub, hairline chips (reuse `chip`/`chipPrimary`/`chipGhost` patterns from current file but refined). Keep `quickStats` tally as a premium instrumented strip (font-serif numbers + mono labels) — this is a nice Apple-like close.

FooterBar: minimal mono — `© 2026 ashish gowda` | `session · Bengaluru · est 2022 | sign-off sep 2026`. Hairline top border. No clutter.

- [ ] **Step 3: Verify `npm run build` passes.**

- [ ] **Step 4: Commit.**
```bash
git add src/components/v2/Closing.tsx
git commit -m "feat: add Uplink Request CTA and connection log footer"
```

---

### Task 6: Index Restructuring & Full Verification

**Files:**
- Modify: `src/pages/Index.tsx` (final assembly)
- Read/Check: `src/App.tsx`, assets, routes

- [ ] **Step 1: Finalize `src/pages/Index.tsx`**

Assemble all sections in order:
```tsx
const Index = () => (
  <div className="v2-root" style={{background:'var(--v2-ink)'}}>
    <Nav />
    <section id="home"><Hero /></section>
    <WorkShowcase />
    <AboutPanel />
    <StackStrip />
    <ProcessTimeline />
    <FaqPanel />
    <ContactPanel />
    <FooterBar />
  </div>
);
```
Remove the old `Column` wrapper and all old panel imports. Ensure each section has proper `id` anchors matching Nav links (`#work`, `#about`, `#contact`). Add `scroll-mt-20` to section headings for offset.

- [ ] **Step 2: Remove unused imports** — prune `Column`, old panel imports, `FooterBar` duplicate.

- [ ] **Step 3: Verify all assets** — `advina-hero.png`, `dhanvith-hero.png`, `/work/fleettrack-login.png` referenced correctly. No broken imports.

- [ ] **Step 4: Run full verification:**
```bash
npm run build && npm run lint && npx tsc --noEmit
```
Expect: build passes, lint 0 new errors (pre-existing react-refresh warnings OK), tsc clean.

- [ ] **Step 5: Smoke-test images** — confirm referenced images exist in `public/`.

- [ ] **Step 6: Commit.**
```bash
git add src/pages/Index.tsx
git commit -m "chore: assemble final Apple-style portfolio and verify"
```

- [ ] **Step 7: Restart dev server and confirm the site renders.**

---

### Post-Plan: Final Review

After all tasks, run the final whole-branch review, triage deferred minors, and clean up the workspace.
