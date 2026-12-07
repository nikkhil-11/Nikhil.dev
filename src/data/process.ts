import type { ProcessPhase } from '@/types';

export const processPhases: ProcessPhase[] = [
  {
    number: '01',
    title: 'Discover',
    description:
      'Understand the problem before proposing a shape for it. Who is this for, what ' +
      'breaks today, what does success actually look like. Requirements written down, ' +
      'assumptions flagged as assumptions.',
    tags: ['Scoping', 'Requirements', 'Constraints'],
  },
  {
    number: '02',
    title: 'Design',
    description:
      'Plan the experience before the implementation. Flows, states, edge cases, the ' +
      'empty screen and the error screen. Data model sketched alongside the interface, ' +
      'because they constrain each other.',
    tags: ['User flows', 'Interface', 'Schema'],
  },
  {
    number: '03',
    title: 'Develop',
    description:
      'Build in vertical slices that each work end to end. Typed boundaries, small ' +
      'components, tests where the logic is non-obvious. Commits that read as a record ' +
      'of decisions rather than a pile of saves.',
    tags: ['TypeScript', 'API design', 'Testing'],
  },
  {
    number: '04',
    title: 'Optimize',
    description:
      'Measure, then fix the thing the measurement pointed at. Bundle size, query plans, ' +
      'render counts, layout shift. Accessibility pass with a keyboard and a screen ' +
      'reader, not just a linter.',
    tags: ['Performance', 'Accessibility', 'Reliability'],
  },
  {
    number: '05',
    title: 'Deploy',
    description:
      'Ship behind previews, with environment config kept out of the repo. Logging and ' +
      'error reporting on from day one, so the first production bug is a report rather ' +
      'than a surprise.',
    tags: ['CI/CD', 'Monitoring', 'Maintenance'],
  },
];
