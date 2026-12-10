import { Character } from '@/components/character';
import { Underline } from '@/components/illustrations/HandDrawn';
import { site } from '@/data/site';
import { useLang } from '@/i18n';
import { MobileSection } from './MobileSection';

/**
 * Mobile hero — full viewport height with the character standing beside
 * the huge name. Scroll cue at the bottom nudges the reader onward.
 */
export function MobileHero() {
  const { t } = useLang();
  return (
    <MobileSection
      chapterId="hero"
      className="min-h-[100svh] flex flex-col justify-between px-6 pt-20 pb-8"
      ariaLabel={t({ en: 'Home', pt: 'Início' })}
    >
      <div>
        <div className="flex items-center gap-3 font-mono text-[9px] uppercase tracking-[0.3em] text-ink-mute">
          <span className="text-ink">Ch.01</span>
          <span className="h-[1px] w-10 bg-ink/25" />
          <span>{t({ en: 'open', pt: 'abertura' })}</span>
        </div>

        <div className="mt-6 relative">
          <h1
            className="font-display font-black leading-[0.86] tracking-tightest text-ink"
            style={{ fontSize: 'clamp(3rem, 18vw, 6rem)' }}
          >
            <span className="block">Ricardo</span>
            <span className="relative inline-block">
              Caldara
              <Underline
                className="absolute -bottom-2 left-0"
                style={{ width: '100%', height: 14 }}
                strokeWidth={4}
              />
            </span>
          </h1>

          <p className="mt-6 font-display text-base text-ink-soft leading-snug max-w-[95%]">
            {t(site.intro)}
          </p>
        </div>
      </div>

      <div className="relative flex items-end justify-between mt-8">
        <div className="flex items-end gap-3">
          <div className="flex flex-col items-center text-center">
            <span className="font-mono text-[9px] uppercase tracking-[0.28em] text-ink-mute">{t({ en: 'scroll', pt: 'desça' })}</span>
            <div className="mt-2 h-12 w-[1px] bg-ink/25 relative overflow-hidden">
              <span className="absolute left-1/2 -translate-x-1/2 top-0 w-[3px] h-[3px] rounded-full bg-ink animate-[cue_1.6s_var(--easing-inout)_infinite]" />
            </div>
          </div>
          <span className="font-hand text-2xl text-ink-soft rotate-[-2deg] leading-none pb-1">
            {t({ en: 'walk with me', pt: 'vem comigo' })}
          </span>
        </div>
        <div className="shrink-0 -mr-4">
          <Character state="idle" facing="right" height={200} />
        </div>
      </div>

      <div className="mt-4 flex items-end justify-between gap-4">
        <div className="font-mono text-[9px] uppercase tracking-[0.3em] text-ink-mute">
          <div>{t(site.location)}</div>
          <div className="text-ink">{site.year} · {t({ en: 'sketchbook edition', pt: 'edição caderno' })}</div>
        </div>
        <div className="font-hand text-sm text-ink-mute leading-tight rotate-[-1.5deg] text-right max-w-[46%]">
          {t({
            en: <>(psst — this is<br /> better on a bigger screen.)</>,
            pt: <>(psiu — isto fica<br /> melhor numa tela maior.)</>,
          })}
        </div>
      </div>

      <style>{`
        @keyframes cue { 0%, 100% { transform: translateX(-50%) translateY(-8px); opacity: 0.2; }
                       50% { transform: translateX(-50%) translateY(36px); opacity: 1; } }
      `}</style>
    </MobileSection>
  );
}
