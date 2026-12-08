import { formatTenure, startedLabel } from '@/lib/tenure';

/**
 * Single source of truth for everything personal.
 * Fill these in and the whole site updates — no component edits needed.
 * Empty strings are deliberate: a blank link renders an honest
 * "not set yet" state rather than a dead button.
 */
export const site = {
  name: 'Nikhil Dev',
  wordmark: 'NIKHIL.DEV',
  role: 'MERN Stack Developer',
  stackLabel: 'Next.js · TypeScript',
  statement: "Engineering Digital Experiences. Building What's Next.",
  heroHeadline: ['I Build Digital', 'Experiences That Matter.'],
  heroIntro:
    'I design and engineer end-to-end web applications — React and Next.js on the ' +
    'front, Node and Express behind it, Postgres and MongoDB underneath. Clean ' +
    'architecture, measured performance, interfaces that feel considered.',
  available: true,
  availableLabel: 'Available for new projects',

  /** Shown in the hero meta row. Bracketed values render as placeholders. */
  meta: [
    { label: 'Focus', value: 'MERN web apps' },
    { label: 'Stack', value: 'MongoDB · Express · React · Node' },
    { label: 'Based in', value: 'Mohali, India' },
  ],

  email: '14142.nikhil@gmail.com',

  /** Digits only, for the tel: href. `phoneLabel` is what visitors read. */
  phone: '+918544993278',
  phoneLabel: '+91 85449 93278',

  /** Empty = the UI says so instead of pretending. */
  links: {
    github: 'https://github.com/nikkhil-11',
    /** TODO: needs the public URL, linkedin.com/in/<your-handle>. */
    linkedin: '',
    resume: '',
  },

  /** Read from the environment so you never commit a secret or a stale URL. */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://example.com',

  /**
   * Contact form delivery, via Web3Forms — enquiries land in the inbox the key
   * is registered to. The access key is public by design: it identifies the
   * form, not the account, so it belongs in client code. Spam filtering and
   * the recipient address are managed in the Web3Forms dashboard.
   * Both values can be overridden from the environment.
   */
  formEndpoint: process.env.NEXT_PUBLIC_FORM_ENDPOINT ?? 'https://api.web3forms.com/submit',
  formAccessKey:
    process.env.NEXT_PUBLIC_WEB3FORMS_KEY ?? 'da99a1ce-05a9-4819-bf3f-45c3459d6ff1',
  githubUser: process.env.NEXT_PUBLIC_GITHUB_USER ?? 'nikkhil-11',
} as const;

export const about = {
  heading: 'Beyond The Code.',
  intro:
    "I'm Nikhil, a MERN Stack Developer passionate about building modern, scalable, " +
    'and meaningful digital experiences. I enjoy turning complex problems into ' +
    'elegant solutions through thoughtful design and careful engineering.',
  facts: [
    { label: 'Role', value: 'MERN Stack Developer' },
    { label: 'Core stack', value: 'MERN + Next.js + TypeScript' },
    { label: 'Databases', value: 'PostgreSQL · MongoDB' },
    /** Derived from CAREER_START in src/lib/tenure.ts — never edit by hand. */
    { label: 'Experience', value: `${formatTenure()} (since ${startedLabel()})` },
  ],
  creeds: [
    {
      number: '01',
      title: 'Philosophy',
      body:
        'Software is read far more often than it is written. I optimise for the ' +
        'developer who opens the file in six months — small modules, honest names, ' +
        'boundaries that hold. Clever is a cost; clear is an asset.',
    },
    {
      number: '02',
      title: 'What drives me',
      body:
        'The gap between a product that works and a product that feels good. That gap ' +
        'is almost always made of details nobody asked for: the empty state, the focus ' +
        'ring, the 120ms that a transition should have taken.',
    },
    {
      number: '03',
      title: 'How I solve problems',
      body:
        'Reproduce before theorising. Narrow the surface until the bug has nowhere to ' +
        'hide, then fix the cause rather than the symptom. Write the test that would ' +
        'have caught it. Ship small, measure, repeat.',
    },
  ],
  exploring: [
    { n: '01', title: 'React Server Components', note: 'Rendering boundaries and data flow in the App Router.' },
    { n: '02', title: 'WebGL & shaders', note: 'Motion that runs on the GPU instead of the main thread.' },
    { n: '03', title: 'Database design depth', note: 'Indexing strategy, query plans, honest schema modelling.' },
    { n: '04', title: 'System architecture', note: 'Caching layers, queues, and where state should actually live.' },
  ],
} as const;
