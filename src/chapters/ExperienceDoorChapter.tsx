import { Chapter } from '@/world/Chapter';
import { Door } from '@/components/door/Door';
import { Arrow } from '@/components/illustrations/HandDrawn';
import { experience } from '@/data/experience';
import { useLang } from '@/i18n';

export function ExperienceDoorChapter() {
  const { t } = useLang();
  return (
    <Chapter id="experience" className="relative">
      <div className="absolute top-[9vh] left-[6vw] flex items-center gap-4 font-mono text-[10px] uppercase tracking-[0.3em] text-ink-mute">
        <span className="text-ink">Ch.04</span>
        <span className="h-[1px] w-16 bg-ink/25" />
        <span className="hidden md:inline">{t({ en: 'the timeline', pt: 'a linha do tempo' })}</span>
      </div>

      <h2
        className="absolute left-[6vw] top-[16vh] font-display font-black leading-[0.9] tracking-tightest text-ink max-w-[80vw] md:max-w-[36vw]"
        style={{ fontSize: 'clamp(2.2rem, 6vw, 5rem)' }}
      >
        {t({
          en: <>Where <span className="italic font-medium">I've been.</span></>,
          pt: <>Por onde <span className="italic font-medium">eu passei.</span></>,
        })}
      </h2>

      <p className="hidden md:block absolute left-[6vw] top-[42vh] max-w-[28vw] font-display text-base md:text-lg text-ink-soft">
        {t({
          en: 'A short walk through three stops — from a first IT job to the Vale internship I hold today.',
          pt: 'Uma caminhada curta por três paradas — do primeiro emprego em TI ao estágio na Vale, onde estou hoje.',
        })}
      </p>

      {/* Preview trio — the three company badges pinned beside the door */}
      <div className="hidden md:flex absolute left-[6vw] top-[56vh] items-end gap-4">
        {experience.map((exp, i) => (
          <div
            key={exp.slug}
            className="relative"
            style={{ transform: `rotate(${[-3.5, 2.5, -1.5][i]}deg)` }}
          >
            <div
              className="bg-paper-light border border-ink/25 p-2 w-24 h-16 flex items-center justify-center"
              style={{ filter: 'url(#paper-shadow)' }}
            >
              {exp.logo && (
                <img
                  src={exp.logo}
                  alt={exp.company}
                  className="max-h-full w-auto object-contain"
                  draggable={false}
                />
              )}
            </div>
            {/* Tiny tape */}
            <div
              className="absolute -top-2 left-1/2 -translate-x-1/2 w-8 h-2 bg-accent-yellow/70 border border-ink/40"
              style={{ filter: 'url(#hand-wobble)' }}
              aria-hidden="true"
            />
            <div className="mt-2 text-center font-mono text-[9px] uppercase tracking-[0.22em] text-ink-mute">
              {exp.company}
            </div>
          </div>
        ))}
      </div>

      <div
        className="absolute left-1/2 -translate-x-1/2 flex items-end"
        style={{ bottom: 'calc(9vh + 12px)' }}
      >
        <Door
          chapterId="experience"
          roomId="experience"
          number="Sala 04"
          label={t({ en: 'Experience', pt: 'Experiência' })}
          hoursHint={t({ en: 'chronological', pt: 'em ordem' })}
          hoverHint={
            <div className="w-44">
              <p className="font-hand text-2xl text-ink-soft leading-tight rotate-[-2deg]">
                {t({ en: 'walk the timeline', pt: 'ande pela linha do tempo' })}
                <br /> Crea → Nexa → Vale
              </p>
              <Arrow style={{ width: 80, height: 24, transform: 'rotate(160deg) translate(20px, 8px)' }} />
            </div>
          }
        />
      </div>
    </Chapter>
  );
}
