import { Chapter } from '@/world/Chapter';
import { Door } from '@/components/door/Door';
import { Arrow } from '@/components/illustrations/HandDrawn';
import { useLang } from '@/i18n';

export function ExperimentsDoorChapter() {
  const { t } = useLang();
  return (
    <Chapter id="experiments" className="relative">
      <div className="absolute top-[9vh] left-[6vw] flex items-center gap-4 font-mono text-[10px] uppercase tracking-[0.3em] text-ink-mute">
        <span className="text-ink">Ch.06</span>
        <span className="h-[1px] w-16 bg-ink/25" />
        <span className="hidden md:inline">{t({ en: 'a small side-room', pt: 'uma salinha dos fundos' })}</span>
      </div>

      <h2
        className="absolute left-[6vw] top-[16vh] font-display font-black leading-[0.9] tracking-tightest text-ink max-w-[80vw] md:max-w-[36vw]"
        style={{ fontSize: 'clamp(2rem, 5.5vw, 4.6rem)' }}
      >
        {t({
          en: <>The <span className="italic font-medium">experiments</span> door.</>,
          pt: <>A porta dos <span className="italic font-medium">experimentos</span>.</>,
        })}
      </h2>

      <p className="hidden md:block absolute left-[6vw] top-[42vh] max-w-[26vw] font-display text-base md:text-lg text-ink-soft">
        {t({
          en: 'Half-drawn ideas, small toys, things that only exist because I wanted to see them work. Two small things live here already — more will follow.',
          pt: 'Ideias meio desenhadas, brinquedos pequenos, coisas que só existem porque eu quis ver funcionando. Duas já moram aqui — outras vão chegar.',
        })}
      </p>

      <div
        className="absolute left-1/2 -translate-x-1/2 flex items-end"
        style={{ bottom: 'calc(9vh + 12px)' }}
      >
        <Door
          chapterId="experiments"
          roomId="experiments"
          number="Sala 06"
          label={t({ en: 'Experiments', pt: 'Experimentos' })}
          hoursHint={t({ en: 'open', pt: 'aberta' })}
          hoverHint={
            <div className="w-40">
              <p className="font-hand text-2xl text-ink-soft leading-tight rotate-[-2deg]">
                {t({
                  en: <>data & automations<br /> live in here</>,
                  pt: <>dados e automações<br /> moram aqui</>,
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
