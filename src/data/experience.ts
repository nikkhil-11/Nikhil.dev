import type { TimelineEntry } from '@/types';
import { formatTenure, startedLabel } from '@/lib/tenure';

/**
 * Every entry here is real — no invented employers, degrees or certificates.
 * The start date of the current role comes from CAREER_START in
 * src/lib/tenure.ts, so the tenure never goes stale.
 *
 * Add a certification or milestone later by pushing another TimelineEntry with
 * kind: 'certification' | 'milestone'; the section renders whatever is in here.
 */
export const timeline: TimelineEntry[] = [
  {
    id: 'role-current',
    kind: 'experience',
    role: 'MERN Stack Developer',
    org: 'CWC Technologies Private Limited',
    url: 'https://cwctechnologies.in/',
    meta: 'Mohali, India',
    when: `${startedLabel()} — Present`,
    description:
      'My first and current role, and the whole of my professional experience to ' +
      `date — ${formatTenure()} and counting. CWC Technologies is an IT solutions ` +
      'company building custom web and mobile software for clients across ' +
      'manufacturing, logistics, healthcare and finance. I work on the web side: ' +
      'building client-facing applications end to end, from interface to API to ' +
      'database, and maintaining them once they ship.',
    stack: ['React', 'Next.js', 'TypeScript', 'Node.js', 'Express', 'MongoDB'],
    wide: true,
  },
  {
    id: 'education',
    kind: 'education',
    role: 'BCA — Bachelor of Computer Applications',
    org: 'Sri Guru Gobind Singh College, Sector 26, Chandigarh',
    url: 'https://sggscollege.ac.in/',
    meta: 'Affiliated to Panjab University',
    when: '2022 — 2025',
    description:
      'A three-year undergraduate computer applications degree: programming ' +
      'fundamentals, data structures, databases and web development. Where the ' +
      'groundwork for the stack I now build on was laid.',
    wide: true,
  },
];
