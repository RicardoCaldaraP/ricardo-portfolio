import { Chapter } from '@/world/Chapter';
import { skills } from '@/data/skills';
import { useLang } from '@/i18n';

/**
 * Chapter 05 — a spread of post-its. Chapter is wide (align='start'):
 * nav lands with the "m" of "my toolshelf" against the viewport left,
 * then the four skill groups fill the rest of the pan.
 */
export function SkillsChapter() {
  const { t } = useLang();
  return (
    <Chapter id="skills" className="relative">
      <div className="absolute top-[9vh] left-[6vw] flex items-center gap-4 font-mono text-[10px] uppercase tracking-[0.3em] text-ink-mute">
        <span className="text-ink">Ch.05</span>
        <span className="h-[1px] w-16 bg-ink/25" />
        <span className="hidden md:inline">{t({ en: 'how', pt: 'como' })}</span>
      </div>

      <h2
        className="absolute top-[14vh] left-[6vw] font-display font-black leading-[0.9] tracking-tightest text-ink"
        style={{ fontSize: 'clamp(2.4rem, 6vw, 5rem)' }}
      >
        {t({
          en: <>my <span className="italic font-medium">toolshelf</span>.</>,
          pt: <>minha <span className="italic font-medium">caixa de ferramentas</span>.</>,
        })}
      </h2>

      <div
        className="absolute inset-x-[6vw]"
        style={{ top: '32vh', bottom: '14vh' }}
      >
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-10 h-full">
          {skills.map((group, gi) => (
            <div key={group.group.en} className="flex flex-col gap-4">
              <div className="font-mono text-[10px] uppercase tracking-[0.28em] text-ink-mute">
                {t(group.group)}
              </div>
              <div className="flex flex-wrap gap-2 md:gap-3">
                {group.items.map((item, i) => (
                  <SkillNote key={item} tilt={((gi + i) % 4) - 1.5}>
                    {item}
                  </SkillNote>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </Chapter>
  );
}

function SkillNote({ children, tilt = 0 }: { children: React.ReactNode; tilt?: number }) {
  return (
    <span
      data-cursor="VIEW"
      className="pointer-events-auto inline-block border-[1.5px] border-ink/80 bg-paper-light px-3 py-1.5 font-display text-base md:text-lg text-ink transition-transform duration-300 hover:-translate-y-1 hover:rotate-0"
      style={{
        filter: 'url(#hand-wobble)',
        transform: `rotate(${tilt}deg)`,
      }}
    >
      {children}
    </span>
  );
}
