export type SkillCategory = 'frontend' | 'backend' | 'database' | 'tools';

export interface Skill {
  /** Display name, e.g. "TypeScript". */
  name: string;
  category: SkillCategory;
  /** One or two sentences on what this does in the stack. Avoid proficiency claims. */
  blurb: string;
  /** Renders larger in the cloud. Use for the technologies you lead with. */
  featured?: boolean;
}

export type ProjectCategory =
  | 'fullstack'
  | 'webapp'
  | 'saas'
  | 'creative'
  | 'ui';

export interface CaseStep {
  title: string;
  detail: string;
}

export interface CaseStudy {
  /** Two or three short paragraphs. */
  overview: string[];
  problem: string[];
  solution: string[];
  process: CaseStep[];
  features: string[];
  challenges: CaseStep[];
  /** Leave honest. Never put figures here that were not measured. */
  results: string[];
  /** How many screenshot slots to render. Replace with real images. */
  screenshots: number;
}

export interface Project {
  slug: string;
  title: string;
  category: ProjectCategory;
  categoryLabel: string;
  /** Card summary. */
  summary: string;
  /** Single-sentence hook shown at the top of the case study. */
  tagline: string;
  stack: string[];
  /** Empty string renders an honest "link not set" state instead of a dead button. */
  demoUrl: string;
  repoUrl: string;
  /** Wide cards span the full grid. Keep roughly one in two. */
  wide?: boolean;
  /** Preview artwork variant: a | b | c | d | e */
  art: 'a' | 'b' | 'c' | 'd' | 'e';
  facts: Record<string, string>;
  /** Set false for a card with no case study page. */
  hasCaseStudy: boolean;
  caseStudy?: CaseStudy;
  /** Marks content that is scaffolding rather than real work. */
  placeholder?: boolean;
}

export type TimelineKind = 'experience' | 'education' | 'certification' | 'milestone';

export interface TimelineEntry {
  id: string;
  kind: TimelineKind;
  /** Bracketed values render in the "fill me in" style. */
  role: string;
  org: string;
  /** Optional link for the organisation, e.g. the employer's website. */
  url?: string;
  meta?: string;
  when: string;
  description: string;
  stack?: string[];
  wide?: boolean;
}

export interface ProcessPhase {
  number: string;
  title: string;
  description: string;
  tags: string[];
}

export interface NavItem {
  label: string;
  href: string;
  /** Section id used for the active indicator. */
  id: string;
  /** Hidden from the desktop bar, shown in the mobile sheet. */
  mobileOnly?: boolean;
}
