import { Chapter } from '@/world/Chapter';
import { site } from '@/data/site';
import { StraightArrow } from '@/components/illustrations/HandDrawn';
import { useLang } from '@/i18n';

/**
 * Chapter 08 — clipboard with two action buttons. If site.resume.href is
 * null the buttons are non-interactive and a "still redrawing" note
 * takes their place.
 */
export function ResumeChapter() {
  const { t } = useLang();
  const href = site.resume.href ? t(site.resume.href) : null;
  const ready = href !== null;

  return (
    <Chapter id="resume" className="relative">
      <div className="absolute top-[9vh] left-[6vw] flex items-center gap-4 font-mono text-[10px] uppercase tracking-[0.3em] text-ink-mute">
        <span className="text-ink">Ch.08</span>
        <span className="h-[1px] w-16 bg-ink/25" />
        <span className="hidden md:inline">{t({ en: 'paper', pt: 'papel' })}</span>
      </div>

      <div className="absolute top-[16vh] left-1/2 -translate-x-1/2 w-full max-w-[92vw] md:max-w-[560px] px-4 md:px-6">
        <h2
          className="font-display font-black leading-[0.9] tracking-tightest text-ink text-center"
          style={{ fontSize: 'clamp(2rem, 5vw, 4rem)' }}
        >
          {t({ en: 'Read the paper version.', pt: 'Leia a versão em papel.' })}
        </h2>

        <div className="relative mt-8 md:mt-10">
          <div className="absolute inset-x-0 -top-4 flex justify-center">
            <div
              className="h-6 w-20 border-[2px] border-ink bg-paper-dark rounded-t-md"
              style={{ filter: 'url(#hand-wobble)' }}
            />
          </div>
          <div
            className="border-[2px] border-ink bg-paper-light p-5 md:p-8 space-y-4"
            style={{ filter: 'url(#hand-wobble)' }}
          >
            <div className="font-mono text-[10px] uppercase tracking-[0.28em] text-ink-mute">
              {t({ en: 'curriculum', pt: 'currículo' })}
            </div>
            <div className="font-display text-xl md:text-2xl text-ink leading-snug">
              Ricardo Caldara Pinto
            </div>
            <div className="font-mono text-[10px] md:text-[11px] text-ink-soft leading-relaxed">
              {t({ en: 'CS', pt: 'CC' })} · UVV · Vila Velha, ES
              <br />
              {t({ en: 'intern at Vale — automation & internal tooling.', pt: 'estagiário na Vale — automação e ferramentas internas.' })}
            </div>

            <div className="pt-3 grid grid-cols-1 gap-3">
              <a
                href={ready ? href : undefined}
                target={ready ? '_blank' : undefined}
                rel="noreferrer"
                aria-disabled={!ready}
                data-cursor="OPEN"
                className={`pointer-events-auto flex items-center justify-between border-[2px] border-ink px-4 md:px-5 py-3 md:py-4 font-display text-lg md:text-xl bg-paper transition-transform ${
                  ready ? 'hover:-translate-y-1' : 'opacity-60 cursor-default'
                }`}
              >
                <span>{t({ en: 'View resume', pt: 'Ver currículo' })}</span>
                <StraightArrow style={{ width: 50, height: 16 }} />
              </a>
              <a
                href={ready ? href : undefined}
                aria-disabled={!ready}
                data-cursor="OPEN"
                download={ready}
                className={`pointer-events-auto flex items-center justify-between border-[2px] border-ink px-4 md:px-5 py-3 md:py-4 font-display text-lg md:text-xl bg-ink text-paper-light transition-transform ${
                  ready ? 'hover:-translate-y-1' : 'opacity-60 cursor-default'
                }`}
              >
                <span>{t({ en: 'Download CV', pt: 'Baixar currículo' })}</span>
                <StraightArrow color="#faf6ea" style={{ width: 50, height: 16 }} />
              </a>
            </div>

            {!ready && (
              <p className="font-hand text-lg text-ink-mute rotate-[-1deg] pt-1">
                {t({ en: '(still redrawing this one.)', pt: '(ainda redesenhando este.)' })}
              </p>
            )}
          </div>
        </div>
      </div>
    </Chapter>
  );
}
