import { Character } from '@/components/character';
import { Spark } from '@/components/illustrations/HandDrawn';
import { MobileSection } from './MobileSection';

/**
 * Mobile intro — the "who I am" note pinned to the paper.
 */
export function MobileIntro() {
  return (
    <MobileSection
      chapterId="intro"
      className="py-16 px-6"
      ariaLabel="Who"
    >
      <div className="flex items-center gap-3 font-mono text-[9px] uppercase tracking-[0.3em] text-ink-mute">
        <span className="text-ink">Ch.02</span>
        <span className="h-[1px] w-10 bg-ink/25" />
        <span>who</span>
      </div>

      <div className="relative mt-8">
        <div
          className="relative bg-paper-light border border-ink/25 p-5"
          style={{ filter: 'url(#paper-shadow)', transform: 'rotate(-1.3deg)' }}
        >
          <div className="font-mono text-[9px] uppercase tracking-[0.28em] text-ink-mute">
            a note to the reader
          </div>
          <h2
            className="mt-3 font-display font-bold leading-[0.95] tracking-tight text-ink"
            style={{ fontSize: 'clamp(1.6rem, 6.5vw, 2.4rem)' }}
          >
            I like building
            <br /> things.
          </h2>
          <p className="mt-4 font-display text-base text-ink-soft leading-snug">
            Not necessarily huge things, or things that need to change the world.
            Sometimes it's a small interface, a weird experiment, a script that
            saves someone a few minutes, or a tool that turns a frustrating
            routine into a simple one.
          </p>
          <p className="mt-3 font-display text-sm text-ink-soft leading-snug">
            I'm studying Computer Science and learning by building — moving
            between software development, automation, data and whatever problem
            happens to be interesting enough to solve.
          </p>
          <p className="mt-3 font-display text-sm text-ink-mute leading-snug italic">
            I care about how things work, but also about how they feel to use.
          </p>

          <div className="mt-5 flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.24em] text-ink">
            <Spark style={{ width: 16, height: 16 }} />
            <span>Ricardo Caldara Pinto</span>
          </div>
        </div>
      </div>

      <div className="mt-8 flex items-end justify-between">
        <div className="max-w-[180px]">
          <div className="font-mono text-[9px] uppercase tracking-[0.28em] text-ink-mute mb-1">
            outside the code
          </div>
          <p className="font-hand text-lg text-ink-soft leading-tight rotate-[-1deg]">
            somewhere between music, games, and side projects.
          </p>
        </div>
        <div className="shrink-0">
          <Character state="thinking" facing="right" height={160} />
        </div>
      </div>
    </MobileSection>
  );
}
