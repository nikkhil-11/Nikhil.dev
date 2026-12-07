import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{ts,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        bg: '#08090D',
        surface: '#101218',
        card: '#151821',
        ink: '#F5F5F7',
        muted: '#9298A5',
        accent: '#B8FF45',
        violet: '#7865FF',
        line: 'rgba(255,255,255,0.10)',
        'line-soft': 'rgba(255,255,255,0.055)',
      },
      fontFamily: {
        display: ['var(--font-display)', 'system-ui', 'sans-serif'],
        sans: ['var(--font-body)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'ui-monospace', 'monospace'],
      },
      maxWidth: { shell: '1280px' },
      transitionTimingFunction: { smooth: 'cubic-bezier(.19,1,.22,1)' },
      keyframes: {
        rise: { from: { opacity: '0', transform: 'translateY(26px)' }, to: { opacity: '1', transform: 'none' } },
        pulseRing: {
          '0%':   { boxShadow: '0 0 0 0 rgba(184,255,69,.6)' },
          '70%':  { boxShadow: '0 0 0 9px rgba(184,255,69,0)' },
          '100%': { boxShadow: '0 0 0 0 rgba(184,255,69,0)' },
        },
        drift: { to: { transform: 'translate3d(64px,64px,0)' } },
        tape:  { to: { transform: 'translateX(-50%)' } },
        spin360: { to: { transform: 'rotate(360deg)' } },
      },
      animation: {
        rise: 'rise .85s cubic-bezier(.19,1,.22,1) both',
        'pulse-ring': 'pulseRing 2.4s cubic-bezier(.19,1,.22,1) infinite',
        drift: 'drift 26s linear infinite',
        tape: 'tape 42s linear infinite',
        'spin-slow': 'spin360 34s linear infinite',
      },
    },
  },
  plugins: [],
};

export default config;
