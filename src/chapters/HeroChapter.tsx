import { Chapter } from '@/world/Chapter';
import { Underline, DashedLine, Arrow } from '@/components/illustrations/HandDrawn';
import { site } from '@/data/site';
import { useLang } from '@/i18n';

/**
 * Chapter 01 — the opening. Title huge and split across two lines, tagline
 * beneath it, a scroll cue lower-right that invites the walk.
 */
export function HeroChapter() {
  const { t } = useLang();
  return (
    <Chapter id="hero" className="relative">
      <div className="absolute inset-0 flex flex-col justify-start pt-[9vh] px-[6vw]">
        <div className="flex items-center gap-4 font-mono text-[10px] uppercase tracking-[0.3em] text-ink-mute">
          <span className="text-ink">Ch.01</span>
          <span className="h-[1px] w-16 bg-ink/25" />
          <span>{t({ en: 'open', pt: 'abertura' })}</span>
        </div>

        <div className="relative mt-[3vh] md:mt-[4vh]">
          <h1
            className="font-display font-black leading-[0.86] tracking-tightest text-ink"
            style={{ fontSize: 'clamp(3rem, 10vw, 9rem)' }}
          >
            <span className="block">Ricardo</span>
            <span className="relative inline-block">
              Caldara
              <Underline
                className="absolute -bottom-2 left-0"
                style={{ width: '100%', height: 18 }}
                strokeWidth={5}
              />
            </span>
          </h1>

          <p className="mt-4 md:mt-6 font-display text-base md:text-xl max-w-[85vw] md:max-w-sm text-ink-soft leading-snug">
            {t(site.intro)}
          </p>
        </div>

        {/* Scroll cue lower-right — hidden on mobile (space is tight) */}
        <div className="hidden md:flex absolute right-[6vw] bottom-[16vh] items-end gap-4">
          <div className="flex flex-col items-center text-center">
            <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-ink-mute">{t({ en: 'scroll', pt: 'desça' })}</span>
            <div className="mt-2 h-16 w-[1px] bg-ink/25 relative overflow-hidden">
              <span className="absolute left-1/2 -translate-x-1/2 top-0 w-[3px] h-[3px] rounded-full bg-ink animate-[cue_1.6s_var(--easing-inout)_infinite]" />
            </div>
          </div>
          <Arrow style={{ width: 120, height: 40, transform: 'rotate(6deg)' }} />
          <span className="font-hand text-3xl text-ink-soft rotate-[-2deg] leading-none">
            {t({ en: 'walk with me →', pt: 'vem comigo →' })}
          </span>
        </div>

        {/* Margin annotation — hidden on mobile */}
        <div className="hidden md:block absolute top-[52%] right-[8vw] w-[220px] rotate-[-3deg]">
          <p className="font-hand text-2xl text-ink-soft leading-tight">
            {t({
              en: <>(this is not a page.<br /> it's a walk.)</>,
              pt: <>(isto não é uma página.<br /> é uma caminhada.)</>,
            })}
          </p>
          <DashedLine className="mt-2" style={{ width: 160, height: 4 }} />
        </div>

        {/* Bottom-left technical caption */}
        <div className="absolute left-[6vw] bottom-[6vh] md:bottom-[16vh] font-mono text-[9px] md:text-[10px] uppercase tracking-[0.3em] text-ink-mute leading-relaxed">
          <div>{t(site.location)}</div>
          <div className="text-ink">{site.year} · {t({ en: 'sketchbook edition', pt: 'edição caderno' })}</div>
        </div>
      </div>

      <style>{`
        @keyframes cue { 0%, 100% { transform: translateX(-50%) translateY(-8px); opacity: 0.2; }
                       50% { transform: translateX(-50%) translateY(48px); opacity: 1; } }
      `}</style>
    </Chapter>
  );
}
