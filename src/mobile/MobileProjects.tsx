import { useWorld } from '@/world/WorldContext';
import { projects } from '@/data/projects';
import { Arrow, DashedLine } from '@/components/illustrations/HandDrawn';
import { sound } from '@/lib/sound';
import { MobileSection } from './MobileSection';
import { useLang } from '@/i18n';

/**
 * Mobile projects — small preview cards that open the full room on tap.
 * Room content itself is already responsive.
 */
export function MobileProjects() {
  const { openRoomById } = useWorld();
  const { t } = useLang();

  const enter = () => {
    sound.playDoorOpen();
    openRoomById('projects');
  };

  return (
    <MobileSection id="projects-section" chapterId="projects" className="py-16 px-6" ariaLabel={t({ en: 'Projects', pt: 'Projetos' })}>
      <div className="flex items-center gap-3 font-mono text-[9px] uppercase tracking-[0.3em] text-ink-mute">
        <span className="text-ink">Ch.03</span>
        <span className="h-[1px] w-10 bg-ink/25" />
        <span>{t({ en: 'work', pt: 'trabalhos' })}</span>
      </div>

      <h2
        className="mt-5 font-display font-black leading-[0.9] tracking-tightest text-ink"
        style={{ fontSize: 'clamp(2rem, 10vw, 3.4rem)' }}
      >
        {t({
          en: <>The <span className="italic font-medium">projects</span> room.</>,
          pt: <>A sala dos <span className="italic font-medium">projetos</span>.</>,
        })}
      </h2>

      <p className="mt-4 font-display text-base text-ink-soft leading-snug">
        {t({ en: 'Four small things I built and shipped.', pt: 'Quatro coisas que eu construí e coloquei no ar.' })}
      </p>

      <div className="mt-8 space-y-4">
        {projects.map((p, i) => (
          <button
            key={p.slug}
            onClick={enter}
            className="w-full text-left bg-paper-light border-[1.5px] border-ink/60 p-4 flex gap-4 items-center transition-transform active:scale-[0.99]"
            style={{ filter: 'url(#hand-wobble)' }}
          >
            {p.image && (
              <div className="shrink-0 w-20 h-16 bg-[#0a0a0a] border border-ink/40 overflow-hidden">
                <img
                  src={p.image}
                  alt={`${p.title} thumbnail`}
                  className="w-full h-full object-cover object-top"
                  draggable={false}
                />
              </div>
            )}
            <div className="flex-1 min-w-0">
              <div className="font-mono text-[9px] uppercase tracking-[0.22em] text-ink-mute">
                0{i + 1} · {t(p.category)}
              </div>
              <div className="font-display font-black text-lg leading-tight tracking-tightest text-ink truncate">
                {p.title}
              </div>
              <div className="font-hand text-base text-ink-soft leading-tight rotate-[-1deg]">
                {t(p.tagline)}
              </div>
            </div>
            <span className="shrink-0 text-ink-mute text-xl">→</span>
          </button>
        ))}
      </div>

      <button
        onClick={enter}
        className="mt-6 flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.24em] text-ink pointer-events-auto"
      >
        <span>{t({ en: 'enter the room', pt: 'entrar na sala' })}</span>
        <Arrow style={{ width: 60, height: 20 }} />
      </button>

      <DashedLine className="mt-8" style={{ width: '100%', height: 4 }} />
    </MobileSection>
  );
}
