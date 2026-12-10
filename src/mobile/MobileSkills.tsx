import { skills } from '@/data/skills';
import { MobileSection } from './MobileSection';
import { useLang } from '@/i18n';

/**
 * Mobile skills — post-its wrap across viewport in groups.
 */
export function MobileSkills() {
  const { t } = useLang();
  return (
    <MobileSection id="skills-section" chapterId="skills" className="py-16 px-6" ariaLabel={t({ en: 'Skills', pt: 'Habilidades' })}>
      <div className="flex items-center gap-3 font-mono text-[9px] uppercase tracking-[0.3em] text-ink-mute">
        <span className="text-ink">Ch.05</span>
        <span className="h-[1px] w-10 bg-ink/25" />
        <span>{t({ en: 'how', pt: 'como' })}</span>
      </div>

      <h2
        className="mt-5 font-display font-black leading-[0.9] tracking-tightest text-ink"
        style={{ fontSize: 'clamp(2rem, 10vw, 3.4rem)' }}
      >
        {t({
          en: <>my <span className="italic font-medium">toolshelf</span>.</>,
          pt: <>minha <span className="italic font-medium">caixa de ferramentas</span>.</>,
        })}
      </h2>

      <div className="mt-8 space-y-6">
        {skills.map((group, gi) => (
          <div key={group.group.en} className="flex flex-col gap-3">
            <div className="font-mono text-[10px] uppercase tracking-[0.28em] text-ink-mute">
              {t(group.group)}
            </div>
            <div className="flex flex-wrap gap-2">
              {group.items.map((item, i) => (
                <span
                  key={item}
                  className="inline-block border-[1.5px] border-ink/80 bg-paper-light px-2.5 py-1 font-display text-sm text-ink"
                  style={{
                    filter: 'url(#hand-wobble)',
                    transform: `rotate(${((gi + i) % 4) - 1.5}deg)`,
                  }}
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </MobileSection>
  );
}
