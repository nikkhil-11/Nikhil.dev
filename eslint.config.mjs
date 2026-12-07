import coreWebVitals from 'eslint-config-next/core-web-vitals';
import typescript from 'eslint-config-next/typescript';

const asArray = (c) => (Array.isArray(c) ? c : [c]);

/** Flat config — `next lint` was removed in Next 16, so `npm run lint` calls eslint directly. */
const config = [
  { ignores: ['.next/**', 'node_modules/**', 'out/**', 'next-env.d.ts'] },
  ...asArray(coreWebVitals),
  ...asArray(typescript),
  {
    rules: {
      // Splitting a props object with rest is how polymorphic components forward
      // only the attributes the host element understands.
      '@typescript-eslint/no-unused-vars': [
        'warn',
        { argsIgnorePattern: '^_', varsIgnorePattern: '^_', ignoreRestSiblings: true },
      ],
    },
  },
];

export default config;
