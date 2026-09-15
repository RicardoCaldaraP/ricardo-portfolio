import { useWorld } from '@/world/WorldContext';
import { Arrow, DashedLine, Spark } from '@/components/illustrations/HandDrawn';
import { sound } from '@/lib/sound';
import { MobileSection } from './MobileSection';

/**
 * Mobile experiments — same content as the desktop room, but presented
 * directly since we've already exited the "door" metaphor on mobile.
 */
export function MobileExperiments() {
  const { openRoomById } = useWorld();
  const enter = () => {
    sound.playDoorOpen();
    openRoomById('experiments');
  };
  return (
    <MobileSection chapterId="experiments" className="py-16 px-6" ariaLabel="Experiments">
      <div className="flex items-center gap-3 font-mono text-[9px] uppercase tracking-[0.3em] text-ink-mute">
        <span className="text-ink">Ch.06</span>
        <span className="h-[1px] w-10 bg-ink/25" />
        <span>side room</span>
      </div>

      <h2
        className="mt-5 font-display font-black leading-[0.9] tracking-tightest text-ink"
        style={{ fontSize: 'clamp(2rem, 10vw, 3.2rem)' }}
      >
        The <span className="italic font-medium">experiments</span> door.
      </h2>

      <p className="mt-4 font-display text-base text-ink-mute leading-snug">
        Half-drawn ideas, small toys, things that only exist because I wanted
        to see them work.
      </p>

      <div
        className="mt-6 bg-paper-light border-[2px] border-ink p-5"
        style={{ filter: 'url(#hand-wobble)' }}
      >
        <div className="flex items-center justify-between">
          <span className="font-mono text-[9px] uppercase tracking-[0.24em] text-ink-mute">01 · data</span>
          <span className="font-mono text-[9px] uppercase tracking-[0.24em] text-ink">ongoing</span>
        </div>
        <h3 className="mt-2 font-display font-black text-2xl leading-none tracking-tightest text-ink">
          Python + Pandas
        </h3>
        <div className="mt-3 flex flex-wrap gap-2 font-mono text-[9px] uppercase tracking-[0.2em]">
          {['Python', 'Pandas', 'CSV', 'Jupyter'].map((t) => (
            <span key={t} className="border border-ink/25 px-2 py-1 rounded-[2px] text-ink-soft">
              {t}
            </span>
          ))}
        </div>
        <p className="mt-3 font-display text-sm text-ink-soft leading-snug">
          Small experiments with data cleaning, transformation and analysis
          — the quiet work that makes the interesting work possible.
        </p>
        <div className="mt-3 flex items-center gap-2 font-hand text-base text-ink-soft rotate-[-1deg]">
          <Spark style={{ width: 14, height: 14 }} />
          <span>the quiet work.</span>
        </div>
      </div>

      <button
        onClick={enter}
        className="mt-5 flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.24em] text-ink pointer-events-auto"
      >
        <span>enter the room</span>
        <Arrow style={{ width: 60, height: 20 }} />
      </button>

      <DashedLine className="mt-8" style={{ width: '100%', height: 4 }} />
    </MobileSection>
  );
}
