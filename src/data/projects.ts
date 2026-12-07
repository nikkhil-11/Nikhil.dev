import type { Project, ProjectCategory } from '@/types';

export const projectCategories: { id: ProjectCategory | 'all'; label: string }[] = [
  { id: 'all',       label: 'All work' },
  { id: 'fullstack', label: 'Full Stack' },
  { id: 'saas',      label: 'SaaS Platforms' },
  { id: 'webapp',    label: 'Web Applications' },
  { id: 'creative',  label: 'Creative Experiments' },
  { id: 'ui',        label: 'UI Engineering' },
];

/**
 * Placeholder projects with complete case-study scaffolding.
 * Replace them with your own work. The `results` block is deliberately
 * free of numbers — put real measurements there, never estimates.
 */
export const projects: Project[] = [
  {
    slug: 'atlas-commerce',
    title: 'Atlas Commerce',
    category: 'fullstack',
    categoryLabel: 'Full Stack Application',
    wide: true,
    art: 'a',
    placeholder: true,
    hasCaseStudy: true,
    summary:
      'A storefront and an admin console sharing one typed API — catalogue, cart, ' +
      'checkout, orders and inventory, with role-based access on every route.',
    tagline:
      'A storefront and an admin console sharing one typed API, from catalogue ' +
      'through to fulfilment.',
    stack: ['Next.js', 'TypeScript', 'Node.js', 'PostgreSQL', 'Tailwind CSS', 'REST APIs'],
    demoUrl: '',
    repoUrl: '',
    facts: { Role: 'Design & build', Timeline: '[duration]', Type: 'Full stack', Status: 'Placeholder' },
    caseStudy: {
      screenshots: 3,
      overview: [
        'A two-surface commerce build: a public storefront optimised for first paint and a private admin console optimised for throughput. Both consume the same typed API, so a change to the product schema surfaces as a compile error in each client rather than a runtime surprise.',
        'Written as a reference architecture — the kind of project that proves you can hold auth, money and inventory in your head at the same time.',
      ],
      problem: [
        'Commerce apps fail at the seams. The storefront needs to be fast and mostly static; the admin needs to be live and heavily interactive. Teams usually solve this by building two codebases that drift apart until the product page and the product editor disagree about what a product is.',
        'The constraint was one source of truth for the domain, two rendering strategies on top of it, and no duplicated validation.',
      ],
      solution: [
        'A single typed contract defines every entity once. The storefront renders statically where it can and streams where it must; the admin is a client-side app behind an auth boundary. Validation schemas are shared, so the same rules run on the form and on the route handler.',
        'Money is stored in minor units as integers. Inventory changes go through a transaction that cannot oversell. Both decisions are boring and both are the point.',
      ],
      process: [
        { title: 'Modelled the domain first', detail: 'Products, variants, carts and orders on paper before a line of code — variants are where commerce schemas usually go wrong.' },
        { title: 'Built the API as the contract', detail: 'Route handlers with shared validation schemas, so the types and the runtime checks cannot disagree.' },
        { title: 'Storefront as static-first', detail: 'Catalogue pages prerendered, cart and checkout dynamic, product availability revalidated on write.' },
        { title: 'Admin behind a boundary', detail: 'Role-based route protection on the server, not hidden buttons on the client.' },
        { title: 'Hardened the money paths', detail: 'Integer minor units, idempotent order creation, transactional stock decrements.' },
      ],
      features: [
        'Catalogue with variants, options and per-variant stock',
        'Persistent cart that survives sign-in and device change',
        'Checkout flow with server-validated totals',
        'Order management and fulfilment states in the admin',
        'Role-based access control enforced server-side',
        'Typed API client generated from one schema',
      ],
      challenges: [
        { title: 'Keeping two clients honest', detail: 'Early on the admin and storefront each had their own product type. Collapsing them into one shared module broke the build in nine places, which was the fastest code review the project ever got.' },
        { title: 'Stock under concurrency', detail: 'Two shoppers, one unit left. Solved with a conditional update inside a transaction rather than a read-then-write, so the database refuses the second sale instead of the app apologising for it.' },
        { title: 'Cache invalidation on write', detail: 'Static catalogue pages need to stop being stale the moment stock changes. Tag-based revalidation triggered from the write path, not a timer.' },
      ],
      results: [
        'This is a placeholder project, so there are no measured results to report. When you replace it with your own build, put the real numbers here — Lighthouse scores, response times, bundle size, anything you actually recorded. Leave it empty rather than filling it with figures you did not measure.',
      ],
    },
  },
  {
    slug: 'pulse-analytics',
    title: 'Pulse Analytics',
    category: 'saas',
    categoryLabel: 'SaaS Platform',
    art: 'b',
    placeholder: true,
    hasCaseStudy: true,
    summary:
      'Multi-tenant product analytics — event ingestion, aggregation windows, and ' +
      'dashboards that stay readable at a thousand rows.',
    tagline:
      'Multi-tenant product analytics: ingest events, aggregate them, and render ' +
      'dashboards that stay readable at scale.',
    stack: ['React', 'Express.js', 'MongoDB', 'Node.js', 'REST APIs', 'Authentication'],
    demoUrl: '',
    repoUrl: '',
    facts: { Role: 'Design & build', Timeline: '[duration]', Type: 'SaaS', Status: 'Placeholder' },
    caseStudy: {
      screenshots: 3,
      overview: [
        'An analytics platform split into three concerns: a thin ingestion endpoint that accepts events and returns immediately, a background aggregation pass that rolls raw events into time buckets, and a dashboard that only ever reads the rolled-up data.',
        "Tenancy runs through every layer — a query that forgets its tenant should fail, not return someone else's numbers.",
      ],
      problem: [
        'Dashboards get slow in a predictable way: they query raw events live. It works for a thousand rows and collapses at a million. Meanwhile multi-tenancy bolted on late is how analytics products leak data between customers.',
        'Both problems needed deciding at the schema, not patching at the query.',
      ],
      solution: [
        'Ingestion writes raw events and nothing else — no aggregation on the request path. A scheduled pass folds events into hourly and daily buckets per tenant and metric. The dashboard reads buckets, so query cost stops tracking event volume.',
        'Every table carries a tenant key, every query is scoped through a helper that cannot be bypassed by accident, and the tests assert cross-tenant reads come back empty.',
      ],
      process: [
        { title: 'Separated write from read', detail: 'Ingestion endpoint does the minimum: validate, stamp, store, return 202.' },
        { title: 'Designed the bucket schema', detail: 'Hourly and daily rollups keyed by tenant, metric and window — the shape the dashboard actually asks for.' },
        { title: 'Built the aggregation pass', detail: 'Idempotent, re-runnable, and safe to run twice over the same window.' },
        { title: 'Scoped tenancy at the data layer', detail: 'A single query helper applies the tenant filter, so no route can forget it.' },
        { title: 'Made the charts legible', detail: 'Sensible tick counts, an emphasised endpoint, and an empty state that explains itself.' },
      ],
      features: [
        'Event ingestion endpoint with schema validation',
        'Hourly and daily aggregation windows',
        'Per-tenant isolation enforced at the query layer',
        'Dashboard with date-range comparison',
        'API keys with scoped permissions',
        'Empty, loading and error states for every panel',
      ],
      challenges: [
        { title: 'Idempotent aggregation', detail: 'Re-running a window has to produce the same buckets, not double them. Upserts keyed on the window, plus a watermark so a retried job skips completed work.' },
        { title: 'Charts that stay readable', detail: 'Twelve series on one axis is a mess. Capped visible series, moved the rest into a ranked list, and let the user promote what they care about.' },
        { title: 'Clock skew from clients', detail: 'Client timestamps drift and sometimes lie. Server stamps authoritatively and keeps the client value as a separate field for debugging.' },
      ],
      results: [
        'Placeholder — no measured results. Replace with real figures from your own deployment: ingestion throughput, dashboard query latency, cost per million events. Do not estimate them.',
      ],
    },
  },
  {
    slug: 'threadline',
    title: 'Threadline',
    category: 'webapp',
    categoryLabel: 'Web Application',
    art: 'c',
    placeholder: true,
    hasCaseStudy: true,
    summary:
      'Realtime team threads with presence, typing indicators, optimistic sends and ' +
      'a message history that survives a reconnect.',
    tagline:
      'Realtime team threads with presence, typing state and a history that survives ' +
      'a dropped connection.',
    stack: ['React', 'Node.js', 'WebSockets', 'MongoDB', 'TypeScript', 'Express.js'],
    demoUrl: '',
    repoUrl: '',
    facts: { Role: 'Design & build', Timeline: '[duration]', Type: 'Realtime web app', Status: 'Placeholder' },
    caseStudy: {
      screenshots: 3,
      overview: [
        'A messaging app where the realtime layer is treated as an optimisation rather than the source of truth. Messages are persisted over HTTP and broadcast over a socket, so a lost connection costs liveness, not data.',
        'The interesting work is all in the unhappy path: reconnects, out-of-order delivery, and the message you sent while offline.',
      ],
      problem: [
        'Socket-first chat apps feel instant until the network wobbles. Then messages vanish, arrive twice, or appear in the wrong order, and the client has no way to tell which version of history is true.',
        'The goal was an interface that feels immediate and a data model that is never ambiguous about what was actually said.',
      ],
      solution: [
        'Every send writes through HTTP and returns a server-assigned sequence number. The socket carries the same message as a broadcast for everyone already connected. On reconnect the client asks for everything after its last known sequence and reconciles.',
        'Optimistic messages render immediately with a pending flag and are replaced, not duplicated, when the server echo arrives — matched on a client-generated id.',
      ],
      process: [
        { title: 'Made persistence authoritative', detail: 'HTTP write first, socket broadcast second. The socket is never the only record of a message.' },
        { title: 'Added monotonic sequencing', detail: 'Server-assigned sequence per thread gives the client an unambiguous ordering and a resume point.' },
        { title: 'Built optimistic sends', detail: 'Client id on every outgoing message so the echo reconciles instead of duplicating.' },
        { title: 'Handled reconnection properly', detail: 'Backoff with jitter, then a gap fetch from the last known sequence.' },
        { title: 'Scoped presence and typing', detail: 'Ephemeral state kept in memory with TTLs — never written to the database.' },
      ],
      features: [
        'Threaded conversations with unread tracking',
        'Presence and typing indicators with automatic expiry',
        'Optimistic sending with pending and failed states',
        'Gap-filling resync after reconnect',
        'Message editing and deletion with history',
        'Keyboard-first navigation throughout',
      ],
      challenges: [
        { title: 'Duplicate echoes', detail: 'The naive version showed every optimistic message twice. Fixed by reconciling on a client-generated id rather than content equality.' },
        { title: 'Presence that lied', detail: 'Closed tabs left ghosts online. Heartbeats with a TTL mean presence expires on its own instead of relying on a clean disconnect.' },
        { title: 'Scroll anchoring', detail: 'New messages must not yank the viewport while someone is reading history. Anchored to the nearest stable element and only auto-scrolled when already at the bottom.' },
      ],
      results: [
        'Placeholder — no measured results. Record your own reconnect times, message delivery latency and error rates once this is a real deployment.',
      ],
    },
  },
  {
    slug: 'prism-lab',
    title: 'Prism Lab',
    category: 'creative',
    categoryLabel: 'Creative Experiment',
    wide: true,
    art: 'd',
    placeholder: true,
    hasCaseStudy: true,
    summary:
      'A browser playground for generative motion — shader sketches, parameter ' +
      'sliders and a frame budget shown on screen while you push it.',
    tagline:
      'A browser playground for generative motion, with the frame budget on screen ' +
      'while you push it.',
    stack: ['Three.js', 'GLSL', 'TypeScript', 'Canvas', 'Vite'],
    demoUrl: '',
    repoUrl: '',
    facts: { Role: 'Design & build', Timeline: '[duration]', Type: 'Creative / WebGL', Status: 'Placeholder' },
    caseStudy: {
      screenshots: 4,
      overview: [
        'A sandbox for shader sketches: a set of scenes, a live parameter panel, and a visible frame budget so the cost of every slider is obvious while you drag it.',
        'Built partly as a tool and mostly as an argument that performance work is more fun when the numbers are in front of you.',
      ],
      problem: [
        'Creative coding experiments usually hide their cost. You add one more pass, it still looks fine on the machine you built it on, and then it drops to fifteen frames per second on a laptop.',
        'The aim was a harness that makes the trade-off legible: change a parameter, watch the millisecond count move.',
      ],
      solution: [
        'Each sketch declares its parameters as data, and the panel is generated from that declaration. A render loop tracks frame time with a rolling average and shows both the current cost and the headroom left in a 60fps budget.',
        'Scenes are loaded on demand so the initial page carries one sketch, not twelve. Everything degrades to a static frame when reduced motion is requested.',
      ],
      process: [
        { title: 'Declared parameters as data', detail: "Each sketch exports a parameter schema; the control panel is generated, never hand-written." },
        { title: 'Instrumented the render loop', detail: 'Rolling frame-time average, with the 16.7ms budget drawn as a line rather than a number to interpret.' },
        { title: 'Code-split every scene', detail: 'Dynamic imports so an unused sketch costs nothing on load.' },
        { title: 'Moved work to the GPU', detail: 'Per-instance attributes and vertex-shader animation instead of per-frame CPU updates.' },
        { title: 'Built the reduced-motion path', detail: 'A single rendered frame, not a disabled canvas.' },
      ],
      features: [
        "Live parameter panel generated from each sketch's schema",
        'Rolling frame-time readout against a 60fps budget',
        'On-demand scene loading',
        'Shareable parameter state in the URL',
        'Static-frame fallback for reduced motion',
        'Export the current frame as a PNG',
      ],
      challenges: [
        { title: 'Honest frame timing', detail: 'Single-frame deltas are noise. A rolling window over sixty frames plus a visible worst case made the number trustworthy enough to act on.' },
        { title: 'Shader compilation stalls', detail: 'Compiling on first interaction froze the UI. Moved to a warm-up pass during the loading state.' },
        { title: 'Mobile thermal throttling', detail: 'Looks fine for twenty seconds, then halves. Scene complexity now scales from a measured frame time rather than a device sniff.' },
      ],
      results: [
        'Placeholder — no measured results. If you build this for real, the frame-time numbers are the whole story. Put the measured ones here.',
      ],
    },
  },
  {
    slug: 'primitive-ui',
    title: 'Primitive UI',
    category: 'ui',
    categoryLabel: 'UI Engineering',
    art: 'e',
    placeholder: true,
    hasCaseStudy: true,
    summary:
      'An accessible component library built on design tokens — keyboard behaviour, ' +
      'focus management and reduced-motion handled once, in the primitives.',
    tagline:
      'An accessible component library where keyboard behaviour and focus management ' +
      'are solved once, in the primitives.',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Radix patterns', 'Vitest'],
    demoUrl: '',
    repoUrl: '',
    facts: { Role: 'Design & build', Timeline: '[duration]', Type: 'Component library', Status: 'Placeholder' },
    caseStudy: {
      screenshots: 3,
      overview: [
        'A token-driven component set built on the premise that accessibility is an architectural property, not a checklist item. Focus trapping, roving tabindex and reduced-motion handling live in the primitives, so product code inherits them by default.',
        'Every component ships with its keyboard contract documented, because an undocumented contract is one a future change will break.',
      ],
      problem: [
        'Most component libraries get accessibility approximately right and then lose it at the edges — a dialog that does not restore focus, a menu that traps a screen reader, a toast that announces nothing.',
        'Fixing those one component at a time never holds. The behaviour has to be factored out.',
      ],
      solution: [
        'A small set of behavioural primitives — focus scope, dismissable layer, roving focus, live announcer — composed into every interactive component. Visual style comes entirely from tokens, so the same primitives render in any brand.',
        'Tests assert behaviour, not markup: the dialog test checks that focus returns to the trigger, not that a particular div exists.',
      ],
      process: [
        { title: 'Factored out the behaviours', detail: 'Focus scope, dismissable layer, roving focus and announcer as standalone primitives.' },
        { title: 'Defined the token contract', detail: 'Colour, spacing, radius and motion as tokens, with no hard-coded values in any component.' },
        { title: 'Documented keyboard contracts', detail: "Each component's expected key handling written down and then tested against the document." },
        { title: 'Tested behaviour over markup', detail: 'Assertions about focus and announcements, so refactors do not break the suite for the wrong reason.' },
        { title: 'Audited with real tools', detail: 'Keyboard-only passes and a screen reader, alongside automated checks.' },
      ],
      features: [
        'Dialog, popover, menu, tabs, combobox and toast',
        'Focus restoration and scope trapping by default',
        'Roving tabindex for every composite widget',
        'Token-driven theming with light and dark parity',
        'Reduced-motion variants built into every transition',
        'Per-component keyboard contract documentation',
      ],
      challenges: [
        { title: 'Nested dismissable layers', detail: 'A popover inside a dialog: which one does Escape close? Solved with a layer stack, so the topmost layer handles the key and the rest stay put.' },
        { title: 'Announcements that fired twice', detail: 'Two live regions competing. Collapsed to a single announcer primitive with a queue.' },
        { title: 'Tokens versus escape hatches', detail: 'Strict tokens get bypassed under deadline. Added a documented override slot so the escape hatch is visible in review rather than hidden in a class name.' },
      ],
      results: [
        'Placeholder — no measured results. Once this is real, report your audit outcomes and bundle size per component. No invented scores.',
      ],
    },
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export const caseStudySlugs = projects.filter((p) => p.hasCaseStudy).map((p) => p.slug);
