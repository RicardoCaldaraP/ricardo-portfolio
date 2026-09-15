import { Chapter } from '@/world/Chapter';
import { Door } from '@/components/door/Door';
import { projects } from '@/data/projects';
import { Arrow } from '@/components/illustrations/HandDrawn';

export function ProjectsDoorChapter() {
  return (
    <Chapter id="projects" className="relative">
      <div className="absolute top-[9vh] left-[6vw] flex items-center gap-4 font-mono text-[10px] uppercase tracking-[0.3em] text-ink-mute">
        <span className="text-ink">Ch.03</span>
        <span className="h-[1px] w-16 bg-ink/25" />
        <span className="hidden md:inline">a room of small products</span>
      </div>

      <h2
        className="absolute left-[6vw] top-[16vh] font-display font-black leading-[0.9] tracking-tightest text-ink max-w-[80vw] md:max-w-[36vw]"
        style={{ fontSize: 'clamp(2.2rem, 6vw, 5rem)' }}
      >
        The <span className="italic font-medium">projects</span>
        <br /> room.
      </h2>

      <p className="hidden md:block absolute left-[6vw] top-[42vh] max-w-[28vw] font-display text-base md:text-lg text-ink-soft">
        Three small things I built and shipped. Open the door — the
        gallery is on the other side.
      </p>

      <div
        className="absolute left-1/2 -translate-x-1/2 flex items-end"
        style={{ bottom: 'calc(9vh + 12px)' }}
      >
        <Door
          chapterId="projects"
          roomId="projects"
          number="Sala 03"
          label="Projects"
          hoursHint="open 24/7"
          hoverHint={
            <div className="w-40">
              <p className="font-hand text-2xl text-ink-soft leading-tight rotate-[-2deg]">
                {projects.length} things
                <br /> to look at
              </p>
              <Arrow style={{ width: 80, height: 24, transform: 'rotate(160deg) translate(20px, 8px)' }} />
            </div>
          }
        />
      </div>
    </Chapter>
  );
}
