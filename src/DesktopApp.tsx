import { Nav } from './components/navigation/Nav';
import { Stage } from './world/Stage';
import { WorldBackdrop } from './world/WorldBackdrop';
import { CharacterStage } from './world/CharacterStage';
import { HeroChapter } from './chapters/HeroChapter';
import { IntroChapter } from './chapters/IntroChapter';
import { ProjectsDoorChapter } from './chapters/ProjectsDoorChapter';
import { ExperienceDoorChapter } from './chapters/ExperienceDoorChapter';
import { SkillsChapter } from './chapters/SkillsChapter';
import { ExperimentsDoorChapter } from './chapters/ExperimentsDoorChapter';
import { JourneyChapter } from './chapters/JourneyChapter';
import { ResumeChapter } from './chapters/ResumeChapter';
import { ContactChapter } from './chapters/ContactChapter';

/**
 * Desktop experience — horizontal camera walk through the sketchbook.
 */
export function DesktopApp() {
  return (
    <>
      <Nav />
      <Stage backdrop={<WorldBackdrop />} foreground={<CharacterStage />}>
        <HeroChapter />
        <IntroChapter />
        <ProjectsDoorChapter />
        <ExperienceDoorChapter />
        <SkillsChapter />
        <ExperimentsDoorChapter />
        <JourneyChapter />
        <ResumeChapter />
        <ContactChapter />
      </Stage>
    </>
  );
}
