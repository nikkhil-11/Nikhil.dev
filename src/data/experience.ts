import type { TimelineEntry } from '@/types';
import { startedLabel } from '@/lib/tenure';

/**
 * Scaffolding. Every bracketed value is a blank for you to fill; no employers,
 * degrees or certificates have been invented. The one real date is the start of
 * the current role, which comes from CAREER_START in src/lib/tenure.ts.
 */
export const timeline: TimelineEntry[] = [
  {
    id: 'role-current',
    kind: 'experience',
    role: '[Your most recent role]',
    org: '[Company or client]',
    meta: '[Location / Remote]',
    when: `${startedLabel()} — Present`,
    description:
      'Describe what you owned, what you built, and what changed because you were ' +
      'there. Two or three sentences is plenty — specifics beat adjectives.',
    stack: ['Add', 'Your', 'Stack'],
    wide: true,
  },
  {
    id: 'role-previous',
    kind: 'experience',
    role: '[Previous role]',
    org: '[Company or client]',
    when: '[start] — [end]',
    description:
      'A second slot for an earlier position, internship or freelance engagement. ' +
      'Delete the entry if you do not need it.',
  },
  {
    id: 'education',
    kind: 'education',
    role: '[Degree or programme]',
    org: '[Institution]',
    when: '[years]',
    description: 'Course, specialisation, anything notable you worked on while studying.',
  },
  {
    id: 'certification',
    kind: 'certification',
    role: '[Certificate name]',
    org: '[Issuing organisation]',
    when: '[year]',
    description: 'Add the credential ID or a verification link if you have one.',
  },
  {
    id: 'milestone',
    kind: 'milestone',
    role: '[A moment worth marking]',
    org: '[Context]',
    when: '[year]',
    description:
      'First deployment, first paid project, a talk, an open-source contribution ' +
      'that got merged.',
  },
];
