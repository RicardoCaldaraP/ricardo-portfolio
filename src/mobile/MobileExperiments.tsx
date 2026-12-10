import { useWorld } from '@/world/WorldContext';
import { Arrow, DashedLine, Spark } from '@/components/illustrations/HandDrawn';
import { sound } from '@/lib/sound';
import { experiments } from '@/data/experiments';
import { useLang } from '@/i18n';
import { MobileSection } from './MobileSection';

/**
 * Mobile experiments — same content as the desktop room, but presented
 * directly since we've already exited the "door" metaphor on mobile.
 * Placeholder ("soon") cards stay inside the room.
 */
export function MobileExperiments() {
  const { openRoomById } = useWorld();
  const { t } = useLang();
  const enter = () => {
    sound.playDoorOpen();
    openRoomById('experiments');
  };
  const real = experiments.filter((e) => !e.muted);

  return (
    <MobileSection chapterId="experiments" className="py-16 px-6" ariaLabel={t({ en: 'Experiments', pt: 'Experimentos' })}>
      <div className="flex items-center gap-3 font-mono text-[9px] uppercase tracking-[0.3em] text-ink-mute">
        <span className="text-ink">Ch.06</span>
        <span className="h-[1px] w-10 bg-ink/25" />
        <span>{t({ en: 'side room', pt: 'sala dos fundos' })}</span>
      </div>

      <h2
        className="mt-5 font-display font-black leading-[0.9] tracking-tightest text-ink"
        style={{ fontSize: 'clamp(2rem, 10vw, 3.2rem)' }}
      >
        {t({
          en: <>The <span className="italic font-medium">experiments</span> door.</>,
          pt: <>A porta dos <span className="italic font-medium">experimentos</span>.</>,
        })}
      </h2>

      <p className="mt-4 font-display text-base text-ink-mute leading-snug">
        {t({
          en: 'Half-drawn ideas, small toys, things that only exist because I wanted to see them work.',
          pt: 'Ideias meio desenhadas, brinquedos pequenos, coisas que só existem porque eu quis ver funcionando.',
        })}
      </p>

      <div className="mt-6 space-y-4">
        {real.map((e) => (
          <div
            key={e.tag.en}
            className="bg-paper-light border-[2px] border-ink p-5"
            style={{ filter: 'url(#hand-wobble)' }}
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-[9px] uppercase tracking-[0.24em] text-ink-mute">{t(e.tag)}</span>
              <span className="font-mono text-[9px] uppercase tracking-[0.24em] text-ink">{t(e.status)}</span>
            </div>
            <h3 className="mt-2 font-display font-black text-2xl leading-none tracking-tightest text-ink">
              {t(e.title)}
            </h3>
            <div className="mt-3 flex flex-wrap gap-2 font-mono text-[9px] uppercase tracking-[0.2em]">
              {e.stack.map((s) => (
                <span key={s} className="border border-ink/25 px-2 py-1 rounded-[2px] text-ink-soft">
                  {s}
                </span>
              ))}
            </div>
            <p className="mt-3 font-display text-sm text-ink-soft leading-snug">{t(e.body)}</p>
            {e.note && (
              <div className="mt-3 flex items-center gap-2 font-hand text-base text-ink-soft rotate-[-1deg]">
                <Spark style={{ width: 14, height: 14 }} />
                <span>{t(e.note)}</span>
              </div>
            )}
          </div>
        ))}
      </div>

      <button
        onClick={enter}
        className="mt-5 flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.24em] text-ink pointer-events-auto"
      >
        <span>{t({ en: 'enter the room', pt: 'entrar na sala' })}</span>
        <Arrow style={{ width: 60, height: 20 }} />
      </button>

      <DashedLine className="mt-8" style={{ width: '100%', height: 4 }} />
    </MobileSection>
  );
}
