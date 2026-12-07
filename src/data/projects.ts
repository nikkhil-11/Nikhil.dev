import type { Project, ProjectCategory } from '@/types';

const CATEGORY_LABELS: Record<ProjectCategory, string> = {
  fullstack: 'Full Stack',
  saas:      'SaaS Platforms',
  webapp:    'Web Applications',
  creative:  'Creative Experiments',
  ui:        'UI Engineering',
};

/**
 * Real work only. No placeholder scaffolding remains, so no entry carries the
 * `placeholder` flag and nothing renders a "sample" badge.
 *
 * `challenges` and `results` are intentionally empty on both: those sections
 * describe what you hit and what you measured, which nobody can write on your
 * behalf. An empty array drops the section from the page rather than printing
 * a blank heading — fill them in and the section appears.
 */
export const projects: Project[] = [
  {
    slug: 'indiaontrip',
    title: 'IndiaOnTrip',
    category: 'fullstack',
    categoryLabel: 'Travel Platform',
    art: 'a',
    hasCaseStudy: true,
    summary:
      'A tour operator\u2019s catalogue and enquiry funnel \u2014 Himalayan and weekend group ' +
      'trips, day-by-day itineraries, month-tabbed departure batches, and a form that ' +
      'arrives with the package already selected.',
    tagline:
      'A travel operator\u2019s catalogue and enquiry funnel, from 23 package listings down ' +
      'to a pre-filled form and a WhatsApp reply.',
    stack: ['Next.js', 'React', 'Tailwind CSS', 'next/image', 'Turbopack', 'JSON-LD', 'Vercel'],
    demoUrl: 'https://www.indiaontrip.com/',
    repoUrl: '',
    facts: {
      Role: 'Design & build',
      Type: 'Travel marketing & enquiry platform',
      Status: 'Live',
      Rendering: 'Prerendered on Vercel',
    },
    caseStudy: {
      screenshots: 3,
      overview: [
        'A marketing and lead-generation site for IndiaOnTrip, a Mohali-based tour operator running Himalayan group trips, 4x4 self-drive expeditions, private customised journeys and short weekend departures. Spiti Valley is the flagship \u2014 it gets its own category page and the fully built-out trip pages.',
        'The site deliberately stops short of taking money. Every package either opens a detail page or routes to the enquiry form with the trip pre-selected, and the operator picks the conversation up on WhatsApp, which is where travellers actually reply.',
      ],
      problem: [
        'Trip enquiries arrive with half the information missing. Somebody asks about \u201cSpiti in December\u201d and the operator spends three messages establishing which departure, how many travellers and what room they want before the real conversation can start.',
        'The catalogue also outgrows the page count. There are 23 packages on offer, but only the trips with confirmed departures justify a full itinerary, pricing table and FAQ \u2014 and a nav full of thin, half-written pages is worse than a nav that is honest about what exists.',
      ],
      solution: [
        'Every package card carries its own enquiry link, so the form opens with the trip already chosen and then asks only for what genuinely varies: departure batch, traveller count and room preference. Name and mobile are the only required fields; a hidden honeypot field catches the bots that fill in everything.',
        'The catalogue and the page count are decoupled. Trips with live departures get the full treatment \u2014 day-by-day itinerary, inclusions and exclusions, a month-tabbed batch picker with seat availability, and occupancy-based pricing. The rest stay as listing cards that route into the enquiry form, so the nav can advertise the full range without padding the site with stubs.',
      ],
      process: [
        { title: 'Built the catalogue as data', detail: 'Packages grouped into Spiti, Himachal, domestic and weekend trips, each card carrying its own duration, season and enquiry link, so the mega-menu, the homepage sections and the footer all read from one source.' },
        { title: 'Made the enquiry form the conversion point', detail: 'One form, deep-linked per package, with required fields kept to name and mobile and everything else optional \u2014 an abandoned form is worth less than a short one.' },
        { title: 'Fleshed out the flagship trips', detail: 'Three Spiti winter pages with itinerary, batches, occupancy pricing, a packing list and an FAQ accordion: the depth that answers questions before anyone has to ask them.' },
        { title: 'Wrote the structured data by hand', detail: 'TravelAgency on the homepage; TouristTrip, an ItemList of itinerary days and a FAQPage on the trip pages, so a search result can carry the itinerary and the answers with it.' },
        { title: 'Kept it static wherever it could be', detail: 'Pages prerender and revalidate on a short window at the Mumbai edge; imagery runs through next/image; no third-party scripts load at all.' },
      ],
      features: [
        '23 package listings across Spiti, Himachal, domestic and weekend trips',
        'Deep-linked enquiry form \u2014 the package arrives pre-selected',
        'Day-by-day itineraries with inclusions and exclusions',
        'Month-tabbed departure batches with seat availability',
        'Occupancy-based pricing with booking-amount and GST terms stated up front',
        'FAQ accordion backed by FAQPage structured data',
        'WhatsApp handoff with a pre-filled opening message',
        'Honeypot field and explicit consent checkbox on the enquiry form',
      ],
      challenges: [],
      results: [],
    },
  },
  {
    slug: 'devacademy',
    title: 'DevAcademy',
    category: 'webapp',
    categoryLabel: 'Learning Platform',
    art: 'b',
    hasCaseStudy: true,
    summary:
      'A developer learning and interview-prep platform \u2014 tutorials tagged by difficulty ' +
      'and read time, topic-wise MCQs, output-prediction drills and an interview question ' +
      'bank, all reachable from a Ctrl-K command palette.',
    tagline:
      'Learn, practice, interview: tutorials and question banks for developers, ' +
      'navigable entirely from the keyboard.',
    stack: ['Next.js', 'React', 'Tailwind CSS', 'shadcn/ui', 'Lucide', 'next/font', 'Vercel'],
    demoUrl: 'https://devacademy.dev/',
    repoUrl: '',
    facts: {
      Role: 'Design & build',
      Type: 'Learning & interview-prep platform',
      Status: 'Live',
      Rendering: 'Static with ISR on Vercel',
    },
    caseStudy: {
      screenshots: 3,
      overview: [
        'A free-to-browse learning platform built around a path the site states outright: learn the topic, practise it, then prepare for the interview. Content spans JavaScript, TypeScript, React, Next.js, Node.js, HTML, CSS, DSA and system design.',
        'The JavaScript track is the deep one \u2014 48 lessons running from variables and scope through closures, prototypes, the event loop, generators and memory management. React, Next.js and Node currently have a lesson each, so the depth is honest about where it is.',
      ],
      problem: [
        'Interview preparation is scattered across the internet. Tutorials live on one site, multiple-choice drills on another, output-prediction puzzles on a third, and company-wise question lists in a spreadsheet somebody shared once in a group chat.',
        'Content sites also get harder to navigate exactly as they get useful. A nav menu is a reasonable way to find one of eight lessons and a bad way to find one of forty-eight.',
      ],
      solution: [
        'One platform holding all four content types \u2014 tutorials, MCQs, output questions and interview questions \u2014 with the learn \u2192 practice \u2192 interview path built into the page structure rather than left for the reader to assemble.',
        'Navigation is a Ctrl-K command palette over the whole lesson index, shipped with the page so search costs a keystroke and no round trip. Lesson cards carry a difficulty tag and a read-time estimate, so choosing what to read next is a glance rather than a gamble.',
      ],
      process: [
        { title: 'Modelled lessons as routed content', detail: 'Lessons live at /learn/<technology>/<topic>, so the URL is the curriculum and adding a topic is adding a file, not editing a nav.' },
        { title: 'Built the command palette over the index', detail: 'The full lesson list ships with the document, so the palette filters instantly and works before any further request completes.' },
        { title: 'Split practice by question type', detail: 'MCQs, output prediction and interview questions as separate modes, because they test different things and each deserves its own interface.' },
        { title: 'Took the design system from tokens', detail: 'shadcn/ui primitives over CSS-variable tokens with Tailwind, so light and dark come from one set of values rather than two sets of classes.' },
        { title: 'Prerendered and cached at the edge', detail: 'Static generation with a short revalidation window on Vercel, and Geist self-hosted through next/font so no third-party font request blocks first paint.' },
      ],
      features: [
        'Tutorial library with difficulty levels and read-time estimates',
        'Ctrl-K command palette over the full lesson index',
        'A 48-lesson JavaScript track from fundamentals to the event loop',
        'Topic-wise MCQs and output-prediction drills',
        'Interview question bank, including company-wise preparation',
        'Developer blog with its own authoring route',
        'Self-hosted Geist fonts and no third-party scripts',
      ],
      challenges: [],
      results: [],
    },
  },
];

/**
 * Only categories that actually hold a project become filters — an empty
 * filter reading "00" advertises work that is not there.
 */
export const projectCategories: { id: ProjectCategory | 'all'; label: string }[] = [
  { id: 'all', label: 'All work' },
  ...(Object.keys(CATEGORY_LABELS) as ProjectCategory[])
    .filter((id) => projects.some((pr) => pr.category === id))
    .map((id) => ({ id, label: CATEGORY_LABELS[id] })),
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export const caseStudySlugs = projects.filter((p) => p.hasCaseStudy).map((p) => p.slug);
