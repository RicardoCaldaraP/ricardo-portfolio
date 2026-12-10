import { Character } from '@/components/character';
import { site } from '@/data/site';
import { Arrow } from '@/components/illustrations/HandDrawn';
import { MobileSection } from './MobileSection';
import { useLang } from '@/i18n';

export function MobileContact() {
  const { t } = useLang();
  return (
    <MobileSection
      id="contact-section"
      chapterId="contact"
      className="min-h-[100svh] flex flex-col justify-between py-16 px-6"
      ariaLabel={t({ en: 'Contact', pt: 'Contato' })}
    >
      <div>
        <div className="flex items-center gap-3 font-mono text-[9px] uppercase tracking-[0.3em] text-ink-mute">
          <span className="text-ink">Ch.09</span>
          <span className="h-[1px] w-10 bg-ink/25" />
          <span>{t({ en: 'end', pt: 'fim' })}</span>
        </div>

        <h2
          className="mt-5 font-display font-black leading-[0.86] tracking-tightest text-ink"
          style={{ fontSize: 'clamp(2.4rem, 12vw, 4rem)' }}
        >
          {t({
            en: <>Let's build<br />something<br /><span className="italic font-medium">together.</span></>,
            pt: <>Bora construir<br />algo<br /><span className="italic font-medium">juntos.</span></>,
          })}
        </h2>
      </div>

      <div className="flex items-end justify-between mt-8">
        <div
          className="flex-1 bg-paper-light border-[2px] border-ink p-5 mr-3"
          style={{ filter: 'url(#hand-wobble)' }}
        >
          <div className="font-mono text-[9px] uppercase tracking-[0.28em] text-ink-mute">
            {t({ en: 'reach out', pt: 'fale comigo' })}
          </div>
          <div className="mt-3 space-y-3">
            <a
              href={`mailto:${site.email}`}
              className="flex items-center justify-between border-b border-ink/40 py-2 font-display text-base text-ink transition-colors gap-3"
            >
              <span className="truncate text-sm">{site.email}</span>
              <Arrow style={{ width: 28, height: 12 }} />
            </a>
            {site.socials.github && (
              <a
                href={site.socials.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between border-b border-ink/40 py-2 font-mono text-xs uppercase tracking-[0.22em] text-ink"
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
                className="flex items-center justify-between border-b border-ink/40 py-2 font-mono text-xs uppercase tracking-[0.22em] text-ink"
              >
                <span>linkedin</span>
                <span>↗</span>
              </a>
            )}
          </div>
        </div>
        <div className="shrink-0">
          <Character state="sitting" facing="right" height={200} />
        </div>
      </div>

      <div className="mt-6 flex flex-col gap-1 font-mono text-[9px] uppercase tracking-[0.28em] text-ink-mute border-t border-ink/15 pt-4">
        <span>© {site.year} {site.fullName}</span>
        <span>{t({ en: 'designed & built by hand', pt: 'desenhado e feito à mão' })} · {t(site.location)}</span>
      </div>
    </MobileSection>
  );
}
