# Design Spec: Portfolio Live System Console Redesign

## 1. Overview & Objectives
Redesign Ashish Gowda M J's portfolio (`ashishworks`) into a **Live System Console** — a UI that behaves like the real-time systems he actually builds (FleetTrack, telemetry dashboards, tracking systems). The layout shifts from a static stacked single column to an operations console featuring:
- A persistent, sticky top **Live Bar** with a live UTC clock, status indicators, live vehicle counter, and streaming activity log ticker.
- A **Left Index Rail** on desktop (`lg+`) with scroll-spy section highlighting (`00/SYSTEM`, `01/SYSTEMS`, `02/LOG`, `03/STACK`, `04/OPS`, `05/CHANNELS`).
- **00/SYSTEM (Hero)**: Split layout — left editorial statement ("I build *real-time systems*..."), right **Instrument Cluster Card** with live local/UTC clocks, vehicle tally, latency meter, and signal strength visualization.
- **01/SYSTEMS (WorkList)**: Deployed Systems Registry table layout with operational status badges (`LIVE`, `INTERNAL`, `PERSONAL`) and environment tags (`PROD`, `CORP`, `LAB`), expanding into `// SPEC` detail sheets.
- **02/LOG (Panels: Now + Experience)**: Shift log time-series layout with live node markers and timestamped history entries.
- **03/STACK (Panels: Stack)**: Installed Modules grid (`[react] ✓ loaded` with rationale notes).
- **04/OPS (Panels: Process)**: Deployment Pipeline vertical workflow with staged pipeline codes (`stage:01 validate`).
- **05/CHANNELS (Panels: Services + FAQ + Contact)**: Capabilities channels, interactive system FAQ, and Uplink Request CTA banner with connection log footer (`session · Bengaluru · uptime 3y+ · sign-off 2026`).

## 2. Visual Direction & Constraints
- **Aesthetic**: Swiss-designed operations console. Hairline borders (`border-[var(--v2-line)]`), dark obsidian/charcoal surfaces, faint plotter grid pattern with coordinate markers (`12.9716°N / 77.5946°E`), monospace metadata, editorial serif headlines.
- **Anti-Slop Rules**: ABSOLUTELY NO green hacker CRT scanlines, NO purple gradients, NO floating blur glass, NO glowing neon. Quiet, precise, high-contrast, publication-grade.
- **Color Palette**:
  - Obsidian `#09090b` (`--v2-ink`), Charcoal `#0f1015` (`--v2-panel`).
  - Warm Amber `#f59e0b` (`--v2-accent`) with subtle tint `rgba(245, 158, 11, 0.12)` (`--v2-accent-dim`).
  - Hairlines `#27272a` (`--v2-line`), Soft hairlines `#18181b` (`--v2-line-soft`).
  - Text: Paper white `#f4f4f5` (`--v2-text`), Slate `#a1a1aa` (`--v2-muted`), Dim `#71717a` (`--v2-dim`).
- **Typography**: Display headers in `Instrument Serif` (`font-serif` / `.font-serif-editorial`), body in `Inter`, metadata/readouts in `JetBrains Mono` (`.v2-mono`).

## 3. Structural Layout & Components
- `src/components/v2/LiveBar.tsx`: Sticky top console header with live ticking UTC clock, `● AVAILABLE` pulse, vehicle count, latency, and log ticker.
- `src/components/v2/Rail.tsx`: Fixed left navigation rail (`00` to `05`) with IntersectionObserver section tracking.
- `src/components/v2/Masthead.tsx`: Redesigned Hero split layout + Instrument Cluster Card.
- `src/components/v2/WorkList.tsx`: Deployed Systems Registry table + detail sheet.
- `src/components/v2/Panels.tsx`: Shift Log, Installed Modules, Deployment Pipeline, Capabilities, System FAQ.
- `src/components/v2/Closing.tsx`: Uplink Request contact banner + Connection Log footer.
- `src/index.css`: Plotter grid background, pulse animation, ticker keyframes.
