import type { Skill, SkillCategory } from '@/types';

export const skillCategories: { id: SkillCategory | 'all'; label: string }[] = [
  { id: 'all',      label: 'All layers' },
  { id: 'frontend', label: 'Frontend' },
  { id: 'backend',  label: 'Backend' },
  { id: 'database', label: 'Database' },
  { id: 'tools',    label: 'Tools & workflow' },
];

/**
 * A starting list, not a claim. Prune it to the technologies you actually use —
 * the blurbs describe what each one does here rather than asserting a skill level.
 */
export const skills: Skill[] = [
  { name: 'HTML5', category: 'frontend', blurb: 'The document itself — semantic structure, landmarks and accessible markup before any styling goes on top.' },
  { name: 'CSS3', category: 'frontend', blurb: 'Layout and visual language: grid, flexbox, custom properties, container queries, and motion that respects reduced-motion.' },
  { name: 'JavaScript', category: 'frontend', featured: true, blurb: 'The language everything else sits on. Modules, async flow, the DOM, and the event loop that explains why things happen when they do.' },
  { name: 'TypeScript', category: 'frontend', featured: true, blurb: 'Types as design. Catching shape errors at the boundary — API responses, props, form state — long before a user finds them.' },
  { name: 'React.js', category: 'frontend', featured: true, blurb: 'Component architecture, state colocation and composition. The library most of the interface work happens in.' },
  { name: 'Next.js', category: 'frontend', featured: true, blurb: 'App Router, server components, route handlers and rendering strategy — choosing static, dynamic or streaming per route.' },
  { name: 'Tailwind CSS', category: 'frontend', blurb: 'Utility-first styling with a design-token config, so spacing and colour stay consistent across every component.' },

  { name: 'Node.js', category: 'backend', featured: true, blurb: 'JavaScript on the server: file and network I/O, streams, background jobs, and the runtime the API lives in.' },
  { name: 'Express.js', category: 'backend', featured: true, blurb: 'Routing, middleware chains, error handling and request validation — the shape of the HTTP layer.' },
  { name: 'REST APIs', category: 'backend', blurb: 'Resource modelling, predictable status codes, pagination, and versioning that does not break existing clients.' },
  { name: 'Authentication', category: 'backend', blurb: 'Sessions and JWTs, password hashing, refresh-token rotation, and route protection on both client and server.' },
  { name: 'Server-side development', category: 'backend', blurb: 'Everything behind the response: business logic, service boundaries, environment config and server-side rendering.' },

  { name: 'PostgreSQL', category: 'database', featured: true, blurb: 'Relational modelling with real constraints — foreign keys, transactions, joins, and indexes chosen from query plans.' },
  { name: 'MongoDB', category: 'database', featured: true, blurb: 'Document storage for flexible shapes: aggregation pipelines, embedded versus referenced documents, and compound indexes.' },
  { name: 'Database Design', category: 'database', blurb: 'Deciding what a table or collection is for. Normalising until it hurts, denormalising until it reads fast.' },
  { name: 'Data Modeling', category: 'database', blurb: 'Translating a domain into entities and relationships, so the schema explains the product rather than fighting it.' },

  { name: 'Git', category: 'tools', blurb: 'Branching, rebasing, bisecting, and commits written so the history is readable a year later.' },
  { name: 'GitHub', category: 'tools', blurb: 'Pull requests, reviews, issues and Actions — where the work is collaborated on and automated.' },
  { name: 'VS Code', category: 'tools', blurb: 'The editor, configured: debugger over console.log, task runners, and extensions that enforce the lint rules.' },
  { name: 'Figma', category: 'tools', blurb: 'Reading design files properly — spacing, type scale, tokens — so the build matches the intent.' },
  { name: 'Postman', category: 'tools', blurb: 'Exercising an API before the UI exists: collections, environments and saved requests as living documentation.' },
  { name: 'Deployment Platforms', category: 'tools', blurb: 'Shipping it: preview deployments, environment variables, build caching and rollbacks.' },
];

export function countByCategory(id: SkillCategory | 'all'): number {
  return id === 'all' ? skills.length : skills.filter((s) => s.category === id).length;
}
