export type Metric = {
  value: string;
  label: string;
};

export type ProjectStatus = 'live' | 'internal' | 'personal';

export type Project = {
  title: string;
  /** Four or five words. What shows in the dense list. */
  short: string;
  /** Domain label, shown as monospace metadata. */
  domain: string;
  status: ProjectStatus;
  /** One specific line. What it is, not what category it belongs to. */
  tagline: string;
  /** The situation that made the project necessary. */
  problem: string;
  /** What I personally built. First person, scoped honestly. */
  contribution: string;
  metrics?: Metric[];
  tech: string[];
  category: string;
  year: string;
  /** Real screenshot. Omitted when there is nothing truthful to show. */
  image?: string;
  link?: string;
  repo?: string;
  doc?: string;
  madeAt?: string;
  featured?: boolean;
};

export const projects: Project[] = [
  {
    title: "R45 FleetTrack",
    short: "Real-time GNSS fleet & device monitoring",
    domain: "Real-time",
    status: "internal",
    madeAt: "Dhanvith Ventures",
    featured: true,
    tagline:
      "Real-time monitoring platform for ESP32-based GNSS (DGNSS/RTK) receivers in the field, with a live web dashboard, a mobile app, and an Android firmware-update pilot.",
    problem:
      "Field operators needed live visibility into distributed GNSS receivers, reliable device health alerting, and safe remote firmware updates without manual intervention.",
    contribution:
      "Built the telemetry pipeline (MQTT validation into append-only PostgreSQL history, in-memory latest state, and Socket.IO broadcasts with HTTP fallback), firmware health rules engine with digest alerts, live Leaflet operations UI, and signed Android firmware-update commands with checksum verification.",
    metrics: [
      { value: "585", label: "commits" },
      { value: "24k+ LOC", label: "backend + dashboard" },
      { value: "v0.2.0", label: "Android OTA pilot" },
    ],
    tech: [
      "React",
      "Node.js",
      "Express",
      "Socket.IO",
      "PostgreSQL",
      "MQTT",
      "Leaflet",
      "React Native",
      "Expo",
      "Supabase",
      "Docker",
    ],
    category: "Real-time systems",
    year: "2026",
    image: "/work/fleettrack-login.png",
  },
  {
    title: "RR2 GUI (Record & Replay 2)",
    short: "Cross-platform GNSS receiver controller",
    domain: "Desktop / Embedded",
    status: "internal",
    madeAt: "Dhanvith Ventures",
    featured: true,
    tagline:
      "Cross-platform desktop application for controlling a GNSS receiver board over serial, WiFi hotspot, and SSH, with live RTCM/NTRIP correction input.",
    problem:
      "Field engineers needed a reliable desktop tool to control receiver boards, record position and provenance data, and recover from field connectivity failures on Windows and macOS.",
    contribution:
      "Built the Python GUI (~30 modules) and test suite, packaged Windows (PyInstaller + Inno Setup) and macOS (DMG) releases with an auto-updater, fixed WiFi/SSH timeouts, clock-sync and boot-slot issues, and added operator safety modals and OOXML-validated manuals.",
    metrics: [
      { value: "~30", label: "Python modules" },
      { value: "Win + macOS", label: "packaged + auto-update" },
    ],
    tech: ["Python", "PyInstaller", "SSH", "Serial", "NTRIP / RTCM", "Inno Setup", "macOS DMG"],
    category: "Desktop & embedded",
    year: "2026",
  },
  {
    title: "Offers Unlimited",
    short: "Deals discovery app + admin",
    domain: "Mobile",
    status: "internal",
    madeAt: "Dhanvith Ventures",
    featured: true,
    tagline: "Deals discovery app, plus the admin portal that feeds it.",
    problem:
      "Retail offers live in paper flyers and scattered posts. Shoppers cannot search them, and the businesses running them have no way to publish at any scale.",
    contribution:
      "I built the cross-platform mobile app and the admin portal behind it. The portal handles bulk CSV import for stores and flyers, an image pipeline for flyer pages, and full CRUD across brands, stores, categories and flyers, so a non-technical operator can load a season of promotions without touching a database.",
    metrics: [
      { value: "iOS + Android", label: "single codebase" },
      { value: "CSV bulk import", label: "operator workflow" },
      { value: "Supabase", label: "backing store" },
    ],
    tech: ["React Native", "Expo", "Supabase", "REST APIs", "PostgreSQL"],
    category: "Mobile + admin tooling",
    year: "2025",
    image: "/work/offers-unlimited-dashboard.png",
  },
  {
    title: "Analytics",
    short: "Enterprise reporting dashboard",
    domain: "Data",
    status: "internal",
    madeAt: "Dhanvith Ventures",
    tagline: "Search, filter and report across large operational datasets.",
    problem:
      "The data existed but nobody could interrogate it. Answering a routine question meant asking someone to write SQL and waiting.",
    contribution:
      "I built the reporting interface, including search, filtering and visualisation over SQL-backed workflows, so the people who needed answers could get them without going through an engineer.",
    tech: ["React", "TypeScript", "Node.js", "Express", "SQL", "Tailwind CSS"],
    category: "Data platform",
    year: "2025",
  },
  {
    title: "TraceLink",
    short: "Supply-chain asset tracking",
    domain: "Logistics",
    status: "internal",
    madeAt: "Dhanvith Ventures",
    tagline: "Asset tracking across multi-warehouse supply chains.",
    problem:
      "Warehouse floors have poor connectivity, but compliance still demands an unbroken audit trail. A scanner that only works online is a scanner that loses records.",
    contribution:
      "I worked on barcode scanning with offline-first sync, so scans queue locally and reconcile when the connection returns, and every movement lands in an audit trail that holds up under inspection.",
    tech: ["React Native", "Offline sync", "Barcode scanning", "REST APIs"],
    category: "Supply chain",
    year: "2025",
  },
  {
    title: "NavTools",
    short: "GPS simulator & record/replay",
    domain: "Tooling",
    status: "internal",
    madeAt: "Dhanvith Ventures",
    tagline: "Field-test GPS behaviour without going to the field.",
    problem:
      "Testing location features meant physically driving routes. Every code change cost hours and a tank of fuel, and a bug found at the desk could not be reproduced on demand.",
    contribution:
      "I built an Android tool to plot, record and replay custom coordinate paths, with export so a route captured once becomes a repeatable test case. QA could then reproduce a location bug at a desk instead of on a road.",
    tech: ["Java", "Android Studio", "Google Maps APIs", "NMEA"],
    category: "Developer tooling",
    year: "2024",
  },
  {
    title: "Advina",
    short: "Corporate site, live",
    domain: "Web",
    status: "live",
    madeAt: "Vortex Lane",
    featured: true,
    tagline: "Corporate site for an electronics engineering firm.",
    problem:
      "An established engineering firm had no credible web presence, which cost them enquiries they never knew about.",
    contribution:
      "I built the site end to end: responsive across devices, structured for search, and organised so a visitor understands what the firm does within one screen.",
    tech: ["React", "TypeScript", "Responsive design", "SEO"],
    category: "Web",
    year: "2025",
    image: "/advina-hero.png",
    link: "https://advina.in/",
  },
  {
    title: "Dhanvith Ventures",
    short: "Company site, live",
    domain: "Web",
    status: "live",
    madeAt: "Dhanvith Ventures",
    featured: true,
    tagline: "Company site for the firm I build with.",
    problem:
      "The company needed a front door: something that presents the work clearly to prospective clients and partners.",
    contribution:
      "I designed and built the site, covering services, positioning and client engagement paths.",
    tech: ["React", "TypeScript", "Tailwind CSS"],
    category: "Web",
    year: "2025",
    image: "/dhanvith-hero.png",
    link: "https://www.dhanvith-ventures.com",
  },
  {
    title: "Vortex Lane",
    short: "Engineering practice site, live",
    domain: "Web",
    status: "live",
    madeAt: "Vortex Lane",
    featured: true,
    tagline: "Engineering practice for full-stack web, mobile, and AI builds.",
    problem:
      "Teams needing rapid product engineering required a clear showcase of capabilities, shipped work, and direct engagement paths.",
    contribution:
      "Designed and built the web presence for my engineering practice, highlighting full-stack delivery, real-time systems, and AI-assisted product builds.",
    tech: ["React", "TypeScript", "Tailwind CSS"],
    category: "Web",
    year: "2026",
    link: "https://vortexlane.in",
  },
];
