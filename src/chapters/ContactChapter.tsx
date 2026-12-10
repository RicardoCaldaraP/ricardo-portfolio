import { Chapter } from '@/world/Chapter';
import { site } from '@/data/site';
import { Arrow } from '@/components/illustrations/HandDrawn';
import { useLang } from '@/i18n';

/**
 * Chapter 09 — the closing frame. Large statement + contact card.
 */
export function ContactChapter() {
  const { t } = useLang();
  return (
    <Chapter id="contact" className="relative">
      <div className="absolute top-[9vh] left-[6vw] flex items-center gap-4 font-mono text-[10px] uppercase tracking-[0.3em] text-ink-mute">
        <span className="text-ink">Ch.09</span>
        <span className="h-[1px] w-16 bg-ink/25" />
        <span>{t({ en: 'end', pt: 'fim' })}</span>
      </div>

      <h2
        className="absolute left-[6vw] top-[18vh] font-display font-black leading-[0.86] tracking-tightest text-ink"
        style={{ fontSize: 'clamp(2.5rem, 8vw, 7rem)' }}
      >
        {t({
          en: <>Let's build<br />something<br /><span className="italic font-medium">together.</span></>,
          pt: <>Bora construir<br />algo<br /><span className="italic font-medium">juntos.</span></>,
        })}
      </h2>

      <div
        className="absolute right-[6vw] top-[22vh] md:top-[24vh] bg-paper-light border-[2px] border-ink p-5 md:p-8 max-w-[88vw] md:max-w-[380px]"
        style={{ filter: 'url(#hand-wobble)' }}
      >
        <div className="font-mono text-[10px] uppercase tracking-[0.28em] text-ink-mute">
          {t({ en: 'reach out', pt: 'fale comigo' })}
        </div>
        <div className="mt-3 md:mt-4 space-y-3">
          <a
            href={`mailto:${site.email}`}
            data-cursor="OPEN"
            className="pointer-events-auto flex items-center justify-between border-b border-ink/40 py-2 font-display text-base md:text-xl text-ink hover:border-ink transition-colors gap-4"
          >
            <span className="truncate">{site.email}</span>
            <Arrow style={{ width: 36, height: 14 }} />
          </a>
          {site.socials.github && (
            <a
              href={site.socials.github}
              target="_blank"
              rel="noreferrer"
              data-cursor="OPEN"
              className="pointer-events-auto flex items-center justify-between border-b border-ink/40 py-2 font-mono text-sm uppercase tracking-[0.22em] text-ink hover:border-ink transition-colors"
            >
              <span>github</span>
              <span>↗</span>
            </a>
          )}
          {site.socials.linkedin && (
            <a
              href={site.socials.linkedin}
              target="_blank"
              rel="noreferrer"
              data-cursor="OPEN"
              className="pointer-events-auto flex items-center justify-between border-b border-ink/40 py-2 font-mono text-sm uppercase tracking-[0.22em] text-ink hover:border-ink transition-colors"
            >
              <span>linkedin</span>
              <span>↗</span>
            </a>
          )}
        </div>
      </div>

      <div className="absolute inset-x-[6vw] bottom-[3vh] md:bottom-[4vh] flex flex-col md:flex-row md:items-center md:justify-between gap-1 md:gap-4 font-mono text-[9px] md:text-[10px] uppercase tracking-[0.28em] text-ink-mute border-t border-ink/15 pt-3 md:pt-4">
        <span>© {site.year} {site.fullName}</span>
        <span className="hidden md:inline">{t({ en: 'designed & built by hand', pt: 'desenhado e feito à mão' })} · {t(site.location)}</span>
        <span className="hidden md:inline">{t({ en: 'end of sketchbook', pt: 'fim do caderno' })}</span>
      </div>
    </Chapter>
  );
}
