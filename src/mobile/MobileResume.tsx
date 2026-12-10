import { site } from '@/data/site';
import { StraightArrow, DashedLine } from '@/components/illustrations/HandDrawn';
import { MobileSection } from './MobileSection';
import { useLang } from '@/i18n';

export function MobileResume() {
  const { t } = useLang();
  const href = site.resume.href ? t(site.resume.href) : null;
  const ready = href !== null;

  return (
    <MobileSection chapterId="resume" className="py-16 px-6" ariaLabel={t({ en: 'Resume', pt: 'Currículo' })}>
      <div className="flex items-center gap-3 font-mono text-[9px] uppercase tracking-[0.3em] text-ink-mute">
        <span className="text-ink">Ch.08</span>
        <span className="h-[1px] w-10 bg-ink/25" />
        <span>{t({ en: 'paper', pt: 'papel' })}</span>
      </div>

      <h2
        className="mt-5 font-display font-black leading-[0.9] tracking-tightest text-ink text-center"
        style={{ fontSize: 'clamp(1.8rem, 8vw, 2.6rem)' }}
      >
        {t({ en: 'Read the paper version.', pt: 'Leia a versão em papel.' })}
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
            {t({ en: 'curriculum', pt: 'currículo' })}
          </div>
          <div className="font-display text-xl text-ink leading-snug">
            Ricardo Caldara Pinto
          </div>
          <div className="font-mono text-[10px] text-ink-soft leading-relaxed">
            {t({ en: 'CS', pt: 'CC' })} · UVV · Vila Velha, ES
            <br />
            {t({ en: 'intern at Vale — automation & internal tooling.', pt: 'estagiário na Vale — automação e ferramentas internas.' })}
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
              <span>{t({ en: 'View resume', pt: 'Ver currículo' })}</span>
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
              <span>{t({ en: 'Download CV', pt: 'Baixar currículo' })}</span>
              <StraightArrow color="#faf6ea" style={{ width: 44, height: 14 }} />
            </a>
          </div>

          {!ready && (
            <p className="font-hand text-base text-ink-mute rotate-[-1deg]">
              {t({ en: '(still redrawing this one.)', pt: '(ainda redesenhando este.)' })}
            </p>
          )}
        </div>
      </div>

      <DashedLine className="mt-10" style={{ width: '100%', height: 4 }} />
    </MobileSection>
  );
}
