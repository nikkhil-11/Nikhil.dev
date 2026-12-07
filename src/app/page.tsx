import { Hero } from '@/components/sections/Hero';
import { About } from '@/components/sections/About';
import { Skills } from '@/components/sections/Skills';
import { Projects } from '@/components/sections/Projects';
import { Process } from '@/components/sections/Process';
import { Experience } from '@/components/sections/Experience';
import { GitHubActivity } from '@/components/sections/GitHubActivity';
import { Contact } from '@/components/sections/Contact';
import { PageTransition } from '@/components/animations/PageTransition';

/**
 * The About section counts years of experience from CAREER_START, which is a
 * value that changes with the calendar rather than with the code. Revalidating
 * once a day keeps the prerendered page honest without a redeploy.
 */
export const revalidate = 86400;

export default function HomePage() {
  return (
    <PageTransition>
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Process />
      <Experience />
      <GitHubActivity />
      <Contact />
    </PageTransition>
  );
}
