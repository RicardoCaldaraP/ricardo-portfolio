import { useWorld } from '@/world/WorldContext';
import { experience } from '@/data/experience';
import { Arrow, DashedLine } from '@/components/illustrations/HandDrawn';
import { sound } from '@/lib/sound';
import { MobileSection } from './MobileSection';
import { useLang } from '@/i18n';

/**
 * Mobile experience — a compact preview list with an "open room" affordance.
 */
export function MobileExperience() {
  const { openRoomById } = useWorld();
  const { t } = useLang();

  const enter = () => {
    sound.playDoorOpen();
    openRoomById('experience');
  };

  return (
    <MobileSection id="experience-section" chapterId="experience" className="py-16 px-6" ariaLabel={t({ en: 'Experience', pt: 'Experiência' })}>
      <div className="flex items-center gap-3 font-mono text-[9px] uppercase tracking-[0.3em] text-ink-mute">
        <span className="text-ink">Ch.04</span>
        <span className="h-[1px] w-10 bg-ink/25" />
        <span>{t({ en: 'where', pt: 'onde' })}</span>
      </div>

      <h2
        className="mt-5 font-display font-black leading-[0.9] tracking-tightest text-ink"
        style={{ fontSize: 'clamp(2rem, 10vw, 3.4rem)' }}
      >
        {t({
          en: <>Where <span className="italic font-medium">I've been.</span></>,
          pt: <>Por onde <span className="italic font-medium">eu passei.</span></>,
        })}
      </h2>

      <p className="mt-4 font-display text-base text-ink-soft leading-snug">
        {t({ en: 'Crea → Nexa → Vale. Three stops.', pt: 'Crea → Nexa → Vale. Três paradas.' })}
      </p>

      <ol className="mt-8 space-y-4">
        {experience.map((exp) => (
          <li key={exp.slug} className="bg-paper-light border border-ink/40 p-4">
            <div className="flex items-start gap-4 mb-2">
              {exp.logo && (
                <div className="shrink-0 w-16 h-12 bg-paper border border-ink/20 flex items-center justify-center p-1">
                  <img
                    src={exp.logo}
                    alt={exp.company}
                    className="max-h-full w-auto object-contain"
                    draggable={false}
                  />
                </div>
              )}
              <div className="flex-1 min-w-0">
                <div className="font-display font-black text-lg text-ink leading-tight tracking-tightest">
                  {exp.company}
                </div>
                <div className="font-mono text-[9px] uppercase tracking-[0.22em] text-ink-mute">
                  {t(exp.period)}
                </div>
                <div className="font-hand text-base text-ink-soft rotate-[-1deg]">{t(exp.role)}</div>
              </div>
            </div>
            <p className="mt-2 font-mono text-[11px] leading-snug text-ink-soft">
              {t(exp.context)}
            </p>
            {exp.highlights && (
              <ul className="mt-2 space-y-1 font-mono text-[11px] leading-snug text-ink-soft">
                {t(exp.highlights).map((h) => (
                  <li key={h} className="flex gap-2">
                    <span className="text-ink">·</span>
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ol>

      <button
        onClick={enter}
        className="mt-6 flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.24em] text-ink pointer-events-auto"
      >
        <span>{t({ en: 'walk the timeline', pt: 'ande pela linha do tempo' })}</span>
        <Arrow style={{ width: 60, height: 20 }} />
      </button>

      <DashedLine className="mt-8" style={{ width: '100%', height: 4 }} />
    </MobileSection>
  );
}
