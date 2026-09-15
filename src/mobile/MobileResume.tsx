import { site } from '@/data/site';
import { StraightArrow, DashedLine } from '@/components/illustrations/HandDrawn';
import { MobileSection } from './MobileSection';

export function MobileResume() {
  const href = site.resume.href;
  const ready = href !== null;

  return (
    <MobileSection chapterId="resume" className="py-16 px-6" ariaLabel="Resume">
      <div className="flex items-center gap-3 font-mono text-[9px] uppercase tracking-[0.3em] text-ink-mute">
        <span className="text-ink">Ch.08</span>
        <span className="h-[1px] w-10 bg-ink/25" />
        <span>paper</span>
      </div>

      <h2
        className="mt-5 font-display font-black leading-[0.9] tracking-tightest text-ink text-center"
        style={{ fontSize: 'clamp(1.8rem, 8vw, 2.6rem)' }}
      >
        Read the paper version.
      </h2>

      <div className="mt-8 relative">
        <div className="absolute inset-x-0 -top-3 flex justify-center">
          <div
            className="h-5 w-16 border-[2px] border-ink bg-paper-dark rounded-t-md"
            style={{ filter: 'url(#hand-wobble)' }}
          />
        </div>
        <div
          className="border-[2px] border-ink bg-paper-light p-5 space-y-4"
          style={{ filter: 'url(#hand-wobble)' }}
        >
          <div className="font-mono text-[9px] uppercase tracking-[0.28em] text-ink-mute">
            curriculum
          </div>
          <div className="font-display text-xl text-ink leading-snug">
            Ricardo Caldara Pinto
          </div>
          <div className="font-mono text-[10px] text-ink-soft leading-relaxed">
            CS · UVV · Vila Velha, ES
            <br />
            intern at Vale — automation & internal tooling.
          </div>

          <div className="pt-2 grid grid-cols-1 gap-3">
            <a
              href={ready ? href : undefined}
              target={ready ? '_blank' : undefined}
              rel="noreferrer"
              aria-disabled={!ready}
              className={`flex items-center justify-between border-[2px] border-ink px-4 py-3 font-display text-lg bg-paper transition-transform ${
                ready ? 'active:scale-[0.98]' : 'opacity-60'
              }`}
            >
              <span>View resume</span>
              <StraightArrow style={{ width: 44, height: 14 }} />
            </a>
            <a
              href={ready ? href : undefined}
              aria-disabled={!ready}
              download={ready}
              className={`flex items-center justify-between border-[2px] border-ink px-4 py-3 font-display text-lg bg-ink text-paper-light transition-transform ${
                ready ? 'active:scale-[0.98]' : 'opacity-60'
              }`}
            >
              <span>Download CV</span>
              <StraightArrow color="#faf6ea" style={{ width: 44, height: 14 }} />
            </a>
          </div>

          {!ready && (
            <p className="font-hand text-base text-ink-mute rotate-[-1deg]">
              (still redrawing this one.)
            </p>
          )}
        </div>
      </div>

      <DashedLine className="mt-10" style={{ width: '100%', height: 4 }} />
    </MobileSection>
  );
}
