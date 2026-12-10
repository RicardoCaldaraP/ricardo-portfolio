import { Character } from '@/components/character';
import { Spark } from '@/components/illustrations/HandDrawn';
import { MobileSection } from './MobileSection';
import { useLang } from '@/i18n';

/**
 * Mobile intro — the "who I am" note pinned to the paper.
 */
export function MobileIntro() {
  const { t } = useLang();
  return (
    <MobileSection
      chapterId="intro"
      className="py-16 px-6"
      ariaLabel={t({ en: 'Who', pt: 'Quem' })}
    >
      <div className="flex items-center gap-3 font-mono text-[9px] uppercase tracking-[0.3em] text-ink-mute">
        <span className="text-ink">Ch.02</span>
        <span className="h-[1px] w-10 bg-ink/25" />
        <span>{t({ en: 'who', pt: 'quem' })}</span>
      </div>

      <div className="relative mt-8">
        <div
          className="relative bg-paper-light border border-ink/25 p-5"
          style={{ filter: 'url(#paper-shadow)', transform: 'rotate(-1.3deg)' }}
        >
          <div className="font-mono text-[9px] uppercase tracking-[0.28em] text-ink-mute">
            {t({ en: 'a note to the reader', pt: 'um bilhete pra quem lê' })}
          </div>
          <h2
            className="mt-3 font-display font-bold leading-[0.95] tracking-tight text-ink"
            style={{ fontSize: 'clamp(1.6rem, 6.5vw, 2.4rem)' }}
          >
            {t({ en: <>I like building<br /> things.</>, pt: <>Eu gosto de<br /> construir coisas.</> })}
          </h2>
          <p className="mt-4 font-display text-base text-ink-soft leading-snug">
            {t({
              en: "Not necessarily huge things, or things that need to change the world. Sometimes it's a small interface, a weird experiment, a script that saves someone a few minutes, or a tool that turns a frustrating routine into a simple one.",
              pt: 'Não necessariamente coisas enormes, nem que precisem mudar o mundo. Às vezes é uma interface pequena, um experimento estranho, um script que economiza alguns minutos de alguém ou uma ferramenta que transforma uma rotina chata numa simples.',
            })}
          </p>
          <p className="mt-3 font-display text-sm text-ink-soft leading-snug">
            {t({
              en: "I'm studying Computer Science and learning by building — moving between software development, automation, data and whatever problem happens to be interesting enough to solve.",
              pt: 'Estudo Ciência da Computação e aprendo construindo — passando por desenvolvimento de software, automação, dados e qualquer problema que seja interessante o bastante pra resolver.',
            })}
          </p>
          <p className="mt-3 font-display text-sm text-ink-mute leading-snug italic">
            {t({ en: 'I care about how things work, but also about how they feel to use.', pt: 'Me importo com como as coisas funcionam, mas também com como é usá-las.' })}
          </p>

          <div className="mt-5 flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.24em] text-ink">
            <Spark style={{ width: 16, height: 16 }} />
            <span>Ricardo Caldara Pinto</span>
          </div>
        </div>
      </div>

      <div className="mt-8 flex items-end justify-between">
        <div className="max-w-[180px]">
          <div className="font-mono text-[9px] uppercase tracking-[0.28em] text-ink-mute mb-1">
            {t({ en: 'outside the code', pt: 'fora do código' })}
          </div>
          <p className="font-hand text-lg text-ink-soft leading-tight rotate-[-1deg]">
            {t({ en: 'somewhere between music, games, and side projects.', pt: 'entre música, jogos e projetos paralelos.' })}
          </p>
        </div>
        <div className="shrink-0">
          <Character state="thinking" facing="right" height={160} />
        </div>
      </div>
    </MobileSection>
  );
}
