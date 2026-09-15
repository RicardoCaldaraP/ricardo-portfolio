import { MobileNav } from './mobile/MobileNav';
import { MobileHero } from './mobile/MobileHero';
import { MobileIntro } from './mobile/MobileIntro';
import { MobileProjects } from './mobile/MobileProjects';
import { MobileExperience } from './mobile/MobileExperience';
import { MobileSkills } from './mobile/MobileSkills';
import { MobileExperiments } from './mobile/MobileExperiments';
import { MobileJourney } from './mobile/MobileJourney';
import { MobileResume } from './mobile/MobileResume';
import { MobileContact } from './mobile/MobileContact';

/**
 * Mobile experience — the same narrative, delivered as a vertical scroll
 * of chapter-sized sections. Horizontal camera doesn't work in portrait,
 * so we tell the story linearly and let the character punctuate key beats.
 */
export function MobileApp() {
  return (
    <>
      <MobileNav />
      <main className="relative">
        <MobileHero />
        <MobileIntro />
        <MobileProjects />
        <MobileExperience />
        <MobileSkills />
        <MobileExperiments />
        <MobileJourney />
        <MobileResume />
        <MobileContact />
      </main>
    </>
  );
}
