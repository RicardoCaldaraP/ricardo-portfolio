import { Chapter } from '@/world/Chapter';
import { Door } from '@/components/door/Door';
import { projects } from '@/data/projects';
import { Arrow } from '@/components/illustrations/HandDrawn';
import { useLang } from '@/i18n';

export function ProjectsDoorChapter() {
  const { t } = useLang();
  return (
    <Chapter id="projects" className="relative">
      <div className="absolute top-[9vh] left-[6vw] flex items-center gap-4 font-mono text-[10px] uppercase tracking-[0.3em] text-ink-mute">
        <span className="text-ink">Ch.03</span>
        <span className="h-[1px] w-16 bg-ink/25" />
        <span className="hidden md:inline">{t({ en: 'a room of small products', pt: 'uma sala de pequenos produtos' })}</span>
      </div>

      <h2
        className="absolute left-[6vw] top-[16vh] font-display font-black leading-[0.9] tracking-tightest text-ink max-w-[80vw] md:max-w-[36vw]"
        style={{ fontSize: 'clamp(2.2rem, 6vw, 5rem)' }}
      >
        {t({
          en: <>The <span className="italic font-medium">projects</span><br /> room.</>,
          pt: <>A sala dos<br /> <span className="italic font-medium">projetos</span>.</>,
        })}
      </h2>

      <p className="hidden md:block absolute left-[6vw] top-[42vh] max-w-[28vw] font-display text-base md:text-lg text-ink-soft">
        {t({
          en: 'Four small things I built and shipped. Open the door — the gallery is on the other side.',
          pt: 'Quatro coisas que eu construí e coloquei no ar. Abra a porta — a galeria fica do outro lado.',
        })}
      </p>

      <div
        className="absolute left-1/2 -translate-x-1/2 flex items-end"
        style={{ bottom: 'calc(9vh + 12px)' }}
      >
        <Door
          chapterId="projects"
          roomId="projects"
          number="Sala 03"
          label={t({ en: 'Projects', pt: 'Projetos' })}
          hoursHint={t({ en: 'open 24/7', pt: 'aberta 24h' })}
          hoverHint={
            <div className="w-40">
              <p className="font-hand text-2xl text-ink-soft leading-tight rotate-[-2deg]">
                {t({
                  en: <>{projects.length} things<br /> to look at</>,
                  pt: <>{projects.length} coisas<br /> pra ver</>,
                })}
              </p>
              <Arrow style={{ width: 80, height: 24, transform: 'rotate(160deg) translate(20px, 8px)' }} />
            </div>
          }
        />
      </div>
    </Chapter>
  );
}
