import { Chapter } from '@/world/Chapter';
import { Door } from '@/components/door/Door';
import { Arrow } from '@/components/illustrations/HandDrawn';

export function ExperimentsDoorChapter() {
  return (
    <Chapter id="experiments" className="relative">
      <div className="absolute top-[9vh] left-[6vw] flex items-center gap-4 font-mono text-[10px] uppercase tracking-[0.3em] text-ink-mute">
        <span className="text-ink">Ch.06</span>
        <span className="h-[1px] w-16 bg-ink/25" />
        <span className="hidden md:inline">a small side-room</span>
      </div>

      <h2
        className="absolute left-[6vw] top-[16vh] font-display font-black leading-[0.9] tracking-tightest text-ink max-w-[80vw] md:max-w-[36vw]"
        style={{ fontSize: 'clamp(2rem, 5.5vw, 4.6rem)' }}
      >
        The <span className="italic font-medium">experiments</span> door.
      </h2>

      <p className="hidden md:block absolute left-[6vw] top-[42vh] max-w-[26vw] font-display text-base md:text-lg text-ink-soft">
        Half-drawn ideas, small toys, things that only exist because I wanted
        to see them work. One small thing lives here already — more will follow.
      </p>

      <div
        className="absolute left-1/2 -translate-x-1/2 flex items-end"
        style={{ bottom: 'calc(9vh + 12px)' }}
      >
        <Door
          chapterId="experiments"
          roomId="experiments"
          number="Sala 06"
          label="Experiments"
          hoursHint="open"
          hoverHint={
            <div className="w-40">
              <p className="font-hand text-2xl text-ink-soft leading-tight rotate-[-2deg]">
                Python / data
                <br /> lives in here
              </p>
              <Arrow style={{ width: 80, height: 24, transform: 'rotate(160deg) translate(20px, 8px)' }} />
            </div>
          }
        />
      </div>
    </Chapter>
  );
}
