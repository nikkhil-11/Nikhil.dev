# NIKHIL.DEV — portfolio

A futuristic, animated portfolio for a MERN Stack Developer.

**Next.js 16** (App Router) · **React 19** · TypeScript 5.9 · Tailwind 3.4 ·
Framer Motion 12 · GSAP 3 · Lenis · React Three Fiber 9 · Lucide

Verified before hand-off: `tsc --noEmit` clean, `eslint .` clean, `next build`
green with both case-study routes prerendered, and `npm audit` reporting
zero vulnerabilities.

## Run it

```bash
npm install
cp .env.example .env.local   # fill in what you have; blanks are handled gracefully
npm run dev                  # http://localhost:3000
```

Other scripts: `npm run build`, `npm start`, `npm run lint`, `npm run typecheck`.

> The build fetches Archivo, Inter and JetBrains Mono through `next/font/google`,
> which self-hosts them in the output. That one step needs network access. On a
> locked-down build machine, download the files and switch to `next/font/local`.

## Make it yours

Everything personal lives in `src/data/`. You should not need to touch a component
to put your own content on this site.

| File | What it holds |
| --- | --- |
| `src/data/site.ts` | Name, role, hero copy, email, social URLs, the About section |
| `src/data/projects.ts` | Projects **and** their full case studies |
| `src/data/skills.ts` | The technology list and the blurb for each one |
| `src/data/experience.ts` | Roles, education, certifications, milestones |
| `src/data/process.ts` | The five build phases |
| `src/data/navigation.ts` | Nav items and which appear on desktop |
| `src/lib/tenure.ts` | `CAREER_START` — the one date years of experience is counted from |

### Environment

| Variable | Effect when empty |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Metadata and the sitemap fall back to `example.com` |
| `NEXT_PUBLIC_WEB3FORMS_KEY` | Falls back to the Web3Forms key in `src/data/site.ts` — enquiries still deliver |
| `NEXT_PUBLIC_FORM_ENDPOINT` | Falls back to `https://api.web3forms.com/submit` |
| `NEXT_PUBLIC_GITHUB_USER` | The activity panels stay in their "awaiting API" state |

## Two rules this codebase keeps

**Nothing is invented.** Every role, date, metric and repository stat is either
blank or visibly bracketed. The GitHub panels render no contribution counts and no
star counts, and the case-study *Results* sections say outright that no results have
been measured. Replace them with figures you actually recorded — the point of these
blanks is that an empty field is better than a flattering guess.

**No dead controls.** Every link and button does something. Where a URL has not been
set yet, the control explains which data field to fill rather than pointing at `#`.

## Accessibility & motion

- `prefers-reduced-motion` is honoured in `useReducedMotion`, and every animated
  component has a static path — nothing is left at `opacity: 0` waiting on an observer.
- Smooth scrolling (Lenis) and the custom cursor are disabled on touch devices and
  under reduced motion.
- The 3D hero is `dynamic(..., { ssr: false })`, so three.js stays out of the server
  bundle and off the first-paint path.
- Keyboard navigation, visible focus rings, labelled form fields, `aria-live` status
  messages, and a skip link.

## Structure

```
src/
  app/            layout, home page, /projects/[slug], sitemap, robots, 404
  components/
    layout/       Navbar, Footer, Preloader, CustomCursor, ScrollProgress,
                  SmoothScroll, AmbientField
    sections/     Hero, About, Skills, Projects, Process, Experience,
                  GitHubActivity, Contact
    animations/   TextReveal, ScrollReveal, MagneticButton, PageTransition
    three/        OrbScene (React Three Fiber)
    ui/           Button, SectionHeading, ProjectCard, ProjectArt, Tag,
                  Toast, ExternalLink, Placeholder
  data/           all editable content
  hooks/          useReducedMotion, useActiveSection, useScrollProgress, useMediaQuery
  lib/            utils (cn, clamp, lerp, placeholder detection)
  types/          shared interfaces
```

## Notes on the toolchain

- `next lint` was removed in Next 16, so `npm run lint` calls `eslint .` against
  the flat config in `eslint.config.mjs`.
- Route params are a promise in Next 16; `src/app/projects/[slug]/page.tsx` is an
  async server component that awaits them.
- React Three Fiber 9 is the React 19-compatible line. The orb's point cloud uses a
  Fibonacci sphere rather than `Math.random`, which keeps render pure — React 19's
  purity lint rule flags randomness during render, and the even spread looks better.

## Before you ship

1. Add further projects alongside the two live ones in `src/data/projects.ts`, and fill
   in the empty `challenges` / `results` arrays once you have something measured.
2. Fill in `site.links` and the timeline brackets.
3. Add a portrait (4:5) and real project screenshots.
4. Add an Open Graph image at `public/og.png` and reference it in `layout.tsx`.
5. Confirm contact enquiries arrive: the form posts to Web3Forms with the access key
   in `src/data/site.ts`. Change the recipient address, autoresponder and spam
   settings in the Web3Forms dashboard, not in this repo.
# Nikhil.dev
